import { createFileRoute } from "@tanstack/react-router";
import { Check, X, Trophy, Sparkles } from "lucide-react";
import { Section, GlassCard, CircularProgress } from "@/components/site/Shared";

export const Route = createFileRoute("/analysis")({
  head: () => ({ meta: [{ title: "Developer Analysis — PortfolioGenie" }, { name: "description", content: "Your AI-generated developer score." }] }),
  component: Analysis,
});

const score = 82;
const level = score < 40 ? "Junior" : score < 70 ? "Mid-Level" : "Senior";
const strengths = ["Consistent commit cadence", "Strong TypeScript ecosystem", "Open-source contributions", "Well-documented READMEs"];
const weaknesses = ["Limited backend/devops exposure", "Few tests across repos", "Solo collaboration history"];

function Analysis() {
  return (
    <Section>
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Developer analysis</h1>
        <p className="text-muted-foreground">AI evaluation based on your public activity.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <GlassCard className="flex flex-col items-center justify-center text-center">
          <CircularProgress value={score} label="Dev Score" />
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-muted/40 px-3 py-1 text-xs">
            <Trophy className="h-3 w-3 text-accent" /> {level} Developer
          </div>
        </GlassCard>

        <GlassCard>
          <div className="mb-3 flex items-center gap-2 font-semibold"><Sparkles className="h-4 w-4 text-accent" /> Strengths</div>
          <ul className="space-y-2 text-sm">
            {strengths.map(s => (
              <li key={s} className="flex items-start gap-2">
                <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-emerald-500/15 text-emerald-500"><Check className="h-3 w-3" /></span>
                {s}
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard>
          <div className="mb-3 flex items-center gap-2 font-semibold"><Sparkles className="h-4 w-4 text-destructive" /> Weaknesses</div>
          <ul className="space-y-2 text-sm">
            {weaknesses.map(s => (
              <li key={s} className="flex items-start gap-2">
                <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-destructive/15 text-destructive"><X className="h-3 w-3" /></span>
                {s}
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>

      <GlassCard className="mt-6">
        <div className="mb-4 font-semibold">Score breakdown</div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Code quality", v: 84 }, { label: "Activity", v: 91 },
            { label: "Diversity", v: 67 }, { label: "Impact", v: 78 },
          ].map(b => (
            <div key={b.label}>
              <div className="mb-1 flex justify-between text-xs"><span>{b.label}</span><span className="text-muted-foreground">{b.v}</span></div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: `${b.v}%` }} />
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </Section>
  );
}
