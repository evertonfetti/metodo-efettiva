import { prisma } from "@/lib/db";
import { getSetting } from "@/features/settings/service";

export type PhaseState = "DONE" | "CURRENT" | "NOT_STARTED";
export type JourneyPhase = { code: string; name: string; gate: string; window?: string; state: PhaseState };

/**
 * Situação do cliente nas 4 fases do playbook (nomes, janelas e critérios vindos de Configurações), por regras objetivas:
 * 1 Exploração: diagnóstico fechado + linha de base travada em algum projeto ·
 * 2 Lapidação: ao menos um processo Validado (execução + indicadores + evidência) ·
 * 3 Escala e 4 Extração: os critérios do playbook (CAC/conversão estáveis, metas do ciclo) dependem de indicadores
 * que o sistema ainda não mede — nunca marcadas sem dado.
 */
export async function getClientJourney(clientId: string): Promise<JourneyPhase[]> {
  const [phases, finalized, anyAssessment, baselined, piloting, validated] = await Promise.all([
    getSetting("methodPhases"),
    prisma.assessment.count({ where: { clientId, status: "FINALIZED" } }),
    prisma.assessment.count({ where: { clientId } }),
    prisma.project.count({ where: { clientId, baselineLockedAt: { not: null } } }),
    prisma.projectProcess.count({ where: { clientId, status: { in: ["PILOT", "ACTIVE", "VALIDATED", "SUSTAINED"] } } }),
    prisma.projectProcess.count({ where: { clientId, status: { in: ["VALIDATED", "SUSTAINED"] } } }),
  ]);
  return journeyStates(phases, { finalized, anyAssessment, baselined, piloting, validated });
}

export function journeyStates<T>(phases: T[], f: { finalized: number; anyAssessment: number; baselined: number; piloting: number; validated: number }): (T & { state: PhaseState })[] {
  const done = [f.finalized > 0 && f.baselined > 0, f.validated > 0, false, false];
  // fases concluídas só contam em sequência (não pular gates)
  let firstOpen = done.findIndex((d) => !d);
  if (firstOpen === -1) firstOpen = done.length;
  const started = f.anyAssessment > 0 || f.piloting > 0;
  const states: PhaseState[] = phases.map((_, i) => (i < firstOpen ? "DONE" : "NOT_STARTED"));
  if (firstOpen < phases.length && (firstOpen > 0 || started)) states[firstOpen] = "CURRENT";
  return phases.map((p, i) => ({ ...p, state: states[i]! }));
}
