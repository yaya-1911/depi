import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { User, Wrench, FolderGit2, Mail, Palette, Eye, LayoutTemplate, Check } from "lucide-react";
import { Section, GlassCard } from "@/components/site/Shared";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { TEMPLATES, TemplateThumbnail } from "@/components/site/PortfolioTemplates";
import type { TemplateId } from "@/context/AppContext";

export const Route = createFileRoute("/builder")({
  head: () => ({ meta: [{ title: "Portfolio Builder — PortfolioGenie" }, { name: "description", content: "Customize your portfolio in real time." }] }),
  component: Builder,
});

const sections = [
  { id: "template", label: "Template", icon: LayoutTemplate },
  { id: "about", label: "About", icon: User },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "contact", label: "Contact", icon: Mail },
  { id: "theme", label: "Theme", icon: Palette },
] as const;

const accents = ["violet", "cyan", "emerald", "amber", "rose"];

function Builder() {
  const { portfolio, setPortfolio, template, setTemplate } = useApp();
  const [active, setActive] = useState<typeof sections[number]["id"]>("template");

  return (
    <Section>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Portfolio builder</h1>
          <p className="text-muted-foreground">Edits sync instantly to your live preview.</p>
        </div>
        <Link to="/preview"><Button variant="outline" className="rounded-xl"><Eye className="mr-1 h-4 w-4" /> Open preview</Button></Link>
      </div>

      <div className="grid gap-4 lg:grid-cols-[220px_1fr]">
        <GlassCard className="h-fit p-2">
          {sections.map(s => (
            <button key={s.id} onClick={() => setActive(s.id)}
              className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm transition ${active === s.id ? "bg-primary/15 text-foreground" : "text-muted-foreground hover:bg-muted"}`}>
              <s.icon className="h-4 w-4" /> {s.label}
            </button>
          ))}
        </GlassCard>

        <GlassCard>
          {active === "template" && (
            <div className="space-y-3">
              <div className="text-sm text-muted-foreground">Pick a template — changes apply instantly to your live preview.</div>
              <div className="grid gap-3 sm:grid-cols-3">
                {TEMPLATES.map((t) => {
                  const isActive = template === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setTemplate(t.id as TemplateId)}
                      className={`group overflow-hidden rounded-xl border text-left transition-all ${
                        isActive ? "border-primary ring-2 ring-primary/30" : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className="aspect-[16/10] overflow-hidden">
                        <TemplateThumbnail id={t.id} />
                      </div>
                      <div className="flex items-center justify-between border-t border-border bg-card/60 px-3 py-2">
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold">{t.name}</div>
                          <div className="truncate text-[11px] text-muted-foreground">{t.tagline}</div>
                        </div>
                        {isActive && (
                          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                            <Check className="h-3 w-3" />
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          {active === "about" && (
            <div className="space-y-3">
              <Field label="Name"><Input value={portfolio.name} onChange={e => setPortfolio({ ...portfolio, name: e.target.value })} /></Field>
              <Field label="Title"><Input value={portfolio.title} onChange={e => setPortfolio({ ...portfolio, title: e.target.value })} /></Field>
              <Field label="Bio"><Textarea rows={5} value={portfolio.bio} onChange={e => setPortfolio({ ...portfolio, bio: e.target.value })} /></Field>
            </div>
          )}
          {active === "skills" && (
            <div className="space-y-3">
              <Field label="Skills (comma separated)">
                <Input value={portfolio.skills.join(", ")} onChange={e => setPortfolio({ ...portfolio, skills: e.target.value.split(",").map(s => s.trim()).filter(Boolean) })} />
              </Field>
              <div className="flex flex-wrap gap-2">
                {portfolio.skills.map(s => <span key={s} className="rounded-full border border-border bg-muted/40 px-3 py-1 text-xs">{s}</span>)}
              </div>
            </div>
          )}
          {active === "projects" && (
            <div className="space-y-3">
              {portfolio.projects.map((p, i) => (
                <div key={i} className="rounded-xl border border-border/60 p-3">
                  <Input className="mb-2" value={p.name} onChange={e => {
                    const next = [...portfolio.projects]; next[i] = { ...p, name: e.target.value }; setPortfolio({ ...portfolio, projects: next });
                  }} />
                  <Textarea rows={2} value={p.description} onChange={e => {
                    const next = [...portfolio.projects]; next[i] = { ...p, description: e.target.value }; setPortfolio({ ...portfolio, projects: next });
                  }} />
                </div>
              ))}
            </div>
          )}
          {active === "contact" && (
            <div className="space-y-3">
              <Field label="Email"><Input value={portfolio.email} onChange={e => setPortfolio({ ...portfolio, email: e.target.value })} /></Field>
              <Field label="GitHub"><Input value={portfolio.github} onChange={e => setPortfolio({ ...portfolio, github: e.target.value })} /></Field>
            </div>
          )}
          {active === "theme" && (
            <div>
              <div className="mb-2 text-sm text-muted-foreground">Accent color</div>
              <div className="flex gap-2">
                {accents.map(a => (
                  <button key={a} onClick={() => setPortfolio({ ...portfolio, accent: a })}
                    className={`h-10 w-10 rounded-xl border-2 ${portfolio.accent === a ? "border-foreground" : "border-transparent"}`}
                    style={{ background: `var(--${a === "violet" ? "primary" : "accent"})`, backgroundColor: a }} />
                ))}
              </div>
            </div>
          )}
        </GlassCard>
      </div>
    </Section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="mb-1 text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
      {children}
    </label>
  );
}
