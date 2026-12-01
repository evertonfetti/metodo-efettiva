import type { Metadata } from "next";
import Link from "next/link";
import { z } from "zod";
import { Topbar, PageContent } from "@/components/shell/topbar";
import { PageHeader } from "@/components/page-header";
import { Card, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/status-badge";
import { requirePageUser } from "@/lib/security/session";
import { PAGE_HELP } from "@/lib/help";
import { cn } from "@/lib/utils";
import {
  FORMULA, FORMULA_NOTE, GOLDEN_RULE, PILLARS, PLAYBOOK_INDICATORS, PLAYBOOK_PHASES, PLAYBOOK_PROCESSES,
  SEGMENT_QUICK_WINS, SEGMENT_TIP, type PhaseCode,
} from "@/features/playbook/data";

export const metadata: Metadata = { title: "Playbook de resultado" };

const filterSchema = z.object({
  pilar: z.coerce.number().int().min(0).max(7).optional().catch(undefined),
  fase: z.enum(["EXPLORACAO", "LAPIDACAO", "ESCALA", "EXTRACAO"]).optional().catch(undefined),
  qw: z.literal("1").optional().catch(undefined),
});

const byCode = new Map(PLAYBOOK_PROCESSES.map((p) => [p.code, p]));
const num = (c: string) => c.split(".").map(Number);

export default async function PlaybookPage({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  await requirePageUser();
  const f = filterSchema.parse(await searchParams);
  const href = (patch: Record<string, string | number | undefined>) => {
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries({ ...f, ...patch })) if (v !== undefined) p.set(k, String(v));
    const s = p.toString();
    return `/playbook${s ? `?${s}` : ""}`;
  };
  const items = PLAYBOOK_PROCESSES.filter((p) => (f.pilar === undefined || p.pillar === f.pilar) && (!f.fase || p.phase === f.fase) && (!f.qw || p.quickWin));
  const pillars = PILLARS.filter((pl) => items.some((p) => p.pillar === pl.n));
  const phaseName = (c: PhaseCode | null) => PLAYBOOK_PHASES.find((x) => x.code === c)?.name;
  const tag = (code: string) => {
    const p = byCode.get(code);
    return p ? `${code} ${p.name}` : code;
  };

  return (
    <>
      <Topbar crumbs={[{ label: "Playbook de resultado" }]} />
      <PageContent wide>
        <PageHeader
          help={PAGE_HELP.playbook}
          title="Playbook de resultado"
          subtitle={`${PLAYBOOK_PROCESSES.length} processos em 8 pilares, com a ordem de implantação por fase. Conteúdo do playbook da Efettiva (19/11/2026).`}
        />

        <Card aria-label="Como usar">
          <div className="flex flex-col gap-2 px-6 py-5">
            <p className="text-lg font-extrabold text-navy">{FORMULA}</p>
            <p className="text-sm text-text-muted">{FORMULA_NOTE}</p>
            <p className="border-l-4 border-amber bg-amber-50 px-4 py-2 text-sm font-semibold">Regra de ouro: {GOLDEN_RULE}</p>
          </div>
        </Card>

        <Card aria-labelledby="fases">
          <CardHeader id="fases" title="As 4 fases (0–180 dias)" />
          <div className="grid gap-3 p-5 md:grid-cols-2 xl:grid-cols-4">
            {PLAYBOOK_PHASES.map((ph, i) => (
              <div key={ph.code} className="flex flex-col gap-1.5 rounded-[12px] border border-border p-4 text-sm">
                <span className="text-xs font-extrabold tracking-[0.5px] text-text-subtle">{i + 1} · {ph.window.toUpperCase()}</span>
                <Link href={href({ fase: ph.code })} className="text-base font-extrabold text-navy hover:underline">{ph.name}</Link>
                <span className="text-text-muted">{ph.focus}</span>
                <span className="mt-1 font-semibold"><span className="text-xs tracking-[0.5px] text-text-subtle uppercase">Para avançar: </span>{ph.criteria}</span>
              </div>
            ))}
          </div>
        </Card>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtros">
          <Button asChild size="sm" variant={f.pilar === undefined ? "primary" : "secondary"}><Link href={href({ pilar: undefined })}>Todos os pilares</Link></Button>
          {PILLARS.filter((p) => p.n <= 7).map((p) => (
            <Button key={p.n} asChild size="sm" variant={f.pilar === p.n ? "primary" : "secondary"}><Link href={href({ pilar: p.n })}>{p.n} · {p.name.split(",")[0]!.split(" e ")[0]}</Link></Button>
          ))}
          <span className="mx-1 h-5 w-px bg-border" aria-hidden="true" />
          <Button asChild size="sm" variant={f.qw ? "primary" : "secondary"}><Link href={href({ qw: f.qw ? undefined : "1" })}>Só quick wins</Link></Button>
          {f.fase ? <Button asChild size="sm" variant="primary"><Link href={href({ fase: undefined })}>Fase: {phaseName(f.fase)} ✕</Link></Button> : null}
        </div>

        {items.length === 0 ? (
          <p className="rounded-[8px] bg-surface-sunken px-4 py-3 text-sm text-text-muted">Nenhum processo com esses filtros.</p>
        ) : (
          pillars.map((pl) => (
            <Card key={pl.n} aria-labelledby={`pilar-${pl.n}`}>
              <CardHeader id={`pilar-${pl.n}`} title={`Pilar ${pl.n} — ${pl.name}`} />
              <p className="px-5 pt-3 text-sm text-text-muted"><span className="font-bold text-text">Alavanca: {pl.lever}.</span> {pl.intro}</p>
              <ul className="divide-y divide-border">
                {items.filter((p) => p.pillar === pl.n).sort((a, b) => num(a.code)[1]! - num(b.code)[1]!).map((p) => (
                  <li key={p.code}>
                    <details className="group px-5 py-3">
                      <summary className="flex cursor-pointer flex-wrap items-center gap-2 text-sm font-semibold marker:content-none">
                        <span className="font-mono text-xs font-bold text-text-subtle">{p.code}</span>
                        <span className="min-w-0 flex-1">{p.name}</span>
                        {p.quickWin ? <Chip tone="ok" symbol="★">Quick win</Chip> : null}
                        <Chip tone={p.impact === "Alto" ? "navy" : "neutral"}>Impacto {p.impact}</Chip>
                        <Chip tone="neutral">Esforço {p.effort}</Chip>
                        {p.phase ? <Chip tone="warn">{phaseName(p.phase)}</Chip> : null}
                      </summary>
                      <div className="mt-3 flex flex-col gap-2 pl-1 text-sm">
                        <p className="leading-relaxed"><span className="text-xs font-bold tracking-[0.5px] text-text-muted uppercase">Como implantar · </span>{p.howTo}</p>
                        <p className="text-text-muted">
                          <span className="text-xs font-bold tracking-[0.5px] uppercase">Na biblioteca · </span>
                          {p.catalog.length ? p.catalog.map((c, i) => <span key={c}>{i ? ", " : ""}<Link href={`/biblioteca/${c}`} className="font-mono font-bold text-navy hover:underline">{c}</Link></span>) : "sem processo equivalente no catálogo (aproximado)"}
                        </p>
                      </div>
                    </details>
                  </li>
                ))}
              </ul>
            </Card>
          ))
        )}

        <Card aria-labelledby="segmentos">
          <CardHeader id="segmentos" title="Quick wins por segmento (30 dias)" />
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs tracking-[0.5px] text-text-muted uppercase"><tr><th className="px-5 py-2">Segmento</th><th className="px-3 py-2">Vazamento típico</th><th className="px-3 py-2">Quick wins</th></tr></thead>
              <tbody className="divide-y divide-border">
                {SEGMENT_QUICK_WINS.map((s) => (
                  <tr key={s.segment} className="align-top">
                    <td className="px-5 py-2.5 font-bold">{s.segment}</td>
                    <td className="px-3 py-2.5 text-text-muted">{s.leak}</td>
                    <td className="px-3 py-2.5"><ul className="flex flex-col gap-0.5">{s.wins.map((w) => <li key={w}><span className="font-mono text-xs font-bold text-text-subtle">{w}</span> {tag(w).slice(w.length + 1)}</li>)}</ul></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="px-5 py-3 text-sm text-text-muted">{SEGMENT_TIP}</p>
        </Card>

        <Card aria-labelledby="indicadores">
          <CardHeader id="indicadores" title="Pilar 8 — Painel de 12 indicadores" />
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs tracking-[0.5px] text-text-muted uppercase"><tr><th className="px-5 py-2">Etapa</th><th className="px-3 py-2">Indicador</th><th className="px-3 py-2">Como calcular</th><th className="px-3 py-2">Frequência</th><th className="px-3 py-2">Sinal de alerta</th><th className="px-3 py-2">No sistema</th></tr></thead>
              <tbody className="divide-y divide-border">
                {PLAYBOOK_INDICATORS.map((i) => (
                  <tr key={i.name} className="align-top">
                    <td className="px-5 py-2.5 text-text-muted">{i.stage}</td>
                    <td className="px-3 py-2.5 font-bold">{i.name}</td>
                    <td className="px-3 py-2.5">{i.how}</td>
                    <td className="px-3 py-2.5">{i.freq}</td>
                    <td className="px-3 py-2.5">{i.alert}</td>
                    <td className={cn("px-3 py-2.5", i.system ? "text-ok" : "text-text-subtle")}>{i.system ? `✓ calculado${i.note ? ` (${i.note})` : ""}` : i.note ?? "Ainda não calculado"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="px-5 py-3 text-sm text-text-muted">Regra de leitura: o primeiro indicador fora da faixa, do topo do funil para baixo, é onde o esforço da semana vai. As referências são aproximadas; a meta real sai da linha de base de cada cliente.</p>
        </Card>
      </PageContent>
    </>
  );
}
