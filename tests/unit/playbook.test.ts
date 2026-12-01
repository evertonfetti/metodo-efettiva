import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { PLAYBOOK_PROCESSES, PLAYBOOK_PHASES, SEGMENT_QUICK_WINS, PILLARS } from "@/features/playbook/data";
import { journeyStates } from "@/features/clients/journey";
import { DEFAULT_METHOD_PHASES, methodPhasesSchema } from "@/features/settings/defaults";

describe("playbook", () => {
  const catalog = new Set((JSON.parse(readFileSync("catalogo_processos_seed.json", "utf8")).processes as { code: string }[]).map((p) => p.code));
  it("tem os 87 processos do PDF, sem código repetido, em pilares existentes", () => {
    expect(PLAYBOOK_PROCESSES).toHaveLength(87);
    expect(new Set(PLAYBOOK_PROCESSES.map((p) => p.code)).size).toBe(87);
    for (const p of PLAYBOOK_PROCESSES) expect(PILLARS.some((x) => x.n === p.pillar)).toBe(true);
  });
  it("vínculos com o catálogo apontam para processos existentes", () => {
    for (const p of PLAYBOOK_PROCESSES) for (const c of p.catalog) expect(catalog.has(c), `${p.code} → ${c}`).toBe(true);
  });
  it("quick wins de segmento existem e fases têm processos", () => {
    const codes = new Set(PLAYBOOK_PROCESSES.map((p) => p.code));
    for (const s of SEGMENT_QUICK_WINS) for (const w of s.wins) expect(codes.has(w)).toBe(true);
    for (const ph of PLAYBOOK_PHASES) expect(PLAYBOOK_PROCESSES.some((p) => p.phase === ph.code)).toBe(true);
  });
  it("configuração padrão tem 4 fases e rejeita 5", () => {
    expect(methodPhasesSchema.safeParse(DEFAULT_METHOD_PHASES).success).toBe(true);
    expect(methodPhasesSchema.safeParse([...DEFAULT_METHOD_PHASES, DEFAULT_METHOD_PHASES[0]]).success).toBe(false);
  });
  it("jornada: só avança com critérios objetivos e nunca marca Escala/Extração", () => {
    const st = (f: Partial<Parameters<typeof journeyStates>[1]>) => journeyStates(DEFAULT_METHOD_PHASES, { finalized: 0, anyAssessment: 0, baselined: 0, piloting: 0, validated: 0, ...f }).map((p) => p.state);
    expect(st({})).toEqual(["NOT_STARTED", "NOT_STARTED", "NOT_STARTED", "NOT_STARTED"]);
    expect(st({ anyAssessment: 1 })[0]).toBe("CURRENT");
    expect(st({ finalized: 1, anyAssessment: 1 })[0]).toBe("CURRENT"); // sem linha de base travada
    expect(st({ finalized: 1, anyAssessment: 1, baselined: 1 })).toEqual(["DONE", "CURRENT", "NOT_STARTED", "NOT_STARTED"]);
    expect(st({ finalized: 1, anyAssessment: 1, baselined: 1, validated: 1, piloting: 1 })).toEqual(["DONE", "DONE", "CURRENT", "NOT_STARTED"]);
  });
});
