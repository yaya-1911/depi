import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Plus, BookOpen, MapPin } from "lucide-react";
import { Section, GlassCard } from "@/components/site/Shared";
import { mockSkillGap } from "@/data/mock";
import { motion } from "framer-motion";

export const Route = createFileRoute("/skills")({
  head: () => ({ meta: [{ title: "Skill Gap Analysis — PortfolioGenie" }, { name: "description", content: "Close the gap between your skills and your dream role." }] }),
  component: Skills,
});

function Skills() {
  const { current, recommended, roadmap } = mockSkillGap;
  return (
    <Section>
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Skill gap analysis</h1>
        <p className="text-muted-foreground">What you have, what to learn, and how to get there.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <GlassCard>
          <div className="mb-3 flex items-center gap-2 font-semibold"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Current skills</div>
          <div className="flex flex-wrap gap-2">
            {current.map(s => <span key={s} className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-500">{s}</span>)}
          </div>
        </GlassCard>
        <GlassCard>
          <div className="mb-3 flex items-center gap-2 font-semibold"><Plus className="h-4 w-4 text-accent" /> Recommended next</div>
          <div className="flex flex-wrap gap-2">
            {recommended.map(s => <span key={s} className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs text-accent">{s}</span>)}
          </div>
        </GlassCard>
      </div>

      <div className="mt-6">
        <div className="mb-3 flex items-center gap-2 font-semibold"><MapPin className="h-4 w-4 text-accent" /> Learning roadmap</div>
        <div className="grid gap-4 md:grid-cols-3">
          {roadmap.map((r, i) => (
            <motion.div key={r.phase} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <GlassCard>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">Phase {i + 1}</div>
                    <div className="font-semibold">{r.phase}</div>
                  </div>
                  <span className="text-xs text-muted-foreground">{r.weeks}w</span>
                </div>
                <div className="mt-4 mb-2 h-2 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: `${r.progress}%` }} />
                </div>
                <div className="text-xs text-muted-foreground">{r.progress}% complete</div>
                <ul className="mt-4 space-y-2 text-sm">
                  {r.topics.map(t => <li key={t} className="flex items-center gap-2"><BookOpen className="h-3.5 w-3.5 text-muted-foreground" /> {t}</li>)}
                </ul>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
