import { createFileRoute, Link } from "@tanstack/react-router";
import { Github, Mail } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Section } from "@/components/site/Shared";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { PortfolioTemplate, TemplateThumbnail, TEMPLATES } from "@/components/site/PortfolioTemplates";
import type { TemplateId } from "@/context/AppContext";

export const Route = createFileRoute("/preview")({
  head: () => ({ meta: [{ title: "Live Preview — PortfolioGenie" }, { name: "description", content: "Live portfolio preview with switchable templates." }] }),
  component: Preview,
});

function Preview() {
  const { portfolio, template, setTemplate } = useApp();

  return (
    <Section>
      <div className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
        <div className="min-w-0">
          <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Live preview · auto-updates</div>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">Your portfolio</h1>
        </div>
        <Link to="/builder"><Button variant="outline" className="shrink-0 rounded-xl">Edit content →</Button></Link>
      </div>

      {/* Template switcher */}
      <div className="surface mb-6 grid gap-3 p-3 sm:grid-cols-3">
        {TEMPLATES.map((t) => {
          const active = template === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTemplate(t.id as TemplateId)}
              className={`group relative overflow-hidden rounded-xl border text-left transition-all ${
                active
                  ? "border-primary ring-2 ring-primary/30"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <div className="aspect-[16/9] overflow-hidden">
                <TemplateThumbnail id={t.id} />
              </div>
              <div className="flex items-center justify-between border-t border-border bg-card/60 px-3 py-2 backdrop-blur">
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">{t.name}</div>
                  <div className="truncate text-[11px] text-muted-foreground">{t.tagline}</div>
                </div>
                {active && (
                  <span className="ml-2 shrink-0 rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold text-primary-foreground">Active</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Browser-chrome frame around the live template */}
      <div className="surface overflow-hidden p-0">
        <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-chart-4/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-chart-3/70" />
          <span className="ml-3 truncate font-mono text-xs text-muted-foreground">
            portfoliogenie.app/@{portfolio.github} · {TEMPLATES.find(t => t.id === template)?.name}
          </span>
          <div className="ml-auto hidden gap-3 sm:flex">
            <a href={`mailto:${portfolio.email}`} className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"><Mail className="h-3 w-3" /> Email</a>
            <a href={`https://github.com/${portfolio.github}`} className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"><Github className="h-3 w-3" /> GitHub</a>
          </div>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={template}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <PortfolioTemplate data={portfolio} template={template} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
