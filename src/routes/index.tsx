import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Github, Sparkles, Zap, BarChart3, FileCode2, Palette, Rocket, Brain, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section, GlassCard } from "@/components/site/Shared";
import { mockTestimonials, mockTemplates } from "@/data/mock";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PortfolioGenie AI — Build Your Professional Portfolio Using AI" },
      { name: "description", content: "Generate a developer portfolio from your GitHub profile with AI-powered insights." },
    ],
  }),
  component: Home,
});

const features = [
  { icon: Github, title: "GitHub Analysis", desc: "Deep insights from your repos, languages, and activity." },
  { icon: Brain, title: "AI About-Me", desc: "Professionally written bios that sound like you." },
  { icon: BarChart3, title: "Developer Score", desc: "Benchmark your skills with a 0–100 rating." },
  { icon: Rocket, title: "Career Matching", desc: "See which roles fit your profile best." },
  { icon: FileCode2, title: "Project Optimizer", desc: "AI rewrites repo descriptions that convert." },
  { icon: Palette, title: "Live Builder", desc: "Drag, edit, theme — preview updates in real time." },
];

const easeOut = [0.22, 1, 0.36, 1] as const;

function Home() {
  return (
    <>
      {/* Hero */}
      <Section className="pt-8 pb-16 text-center sm:pt-12 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeOut }}
        >
          <a
            href="#features"
            className="group mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur transition-colors hover:text-foreground"
          >
            <span className="grid h-4 w-4 place-items-center rounded-full btn-brand">
              <Sparkles className="h-2.5 w-2.5" />
            </span>
            New · AI portfolios for developers
            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
          </a>

          <h1 className="mx-auto max-w-4xl text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Build your professional <br className="hidden sm:block" />
            portfolio with <span className="text-gradient">AI</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-balance text-base text-muted-foreground sm:text-lg">
            Turn your GitHub profile into a polished portfolio in minutes. Get insights, match roles, and close skill gaps — automatically.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link to="/github">
              <Button size="lg" className="btn-brand h-11 rounded-xl px-5 text-sm font-medium">
                Get Started <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/preview">
              <Button
                size="lg"
                variant="outline"
                className="h-11 rounded-xl border-border bg-card/40 px-5 text-sm font-medium backdrop-blur hover:bg-card"
              >
                View Demo
              </Button>
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs text-muted-foreground">
            {["No credit card", "GitHub OAuth", "Export anywhere"].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5">
                <Check className="h-3 w-3 text-accent" /> {t}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Hero showcase */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7, ease: easeOut }}
          className="mx-auto mt-16 max-w-5xl"
        >
          <div className="relative">
            <div className="absolute -inset-x-12 -inset-y-8 -z-10 rounded-[3rem] bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--primary)_22%,transparent),transparent_70%)] blur-2xl" />
            <div className="glass-strong rounded-3xl p-2 ring-glow">
              <div className="overflow-hidden rounded-2xl border border-border bg-background/40">
                <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-chart-4/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-chart-3/70" />
                  <span className="ml-3 truncate font-mono text-xs text-muted-foreground">portfoliogenie.app/@octocat</span>
                </div>
                <div className="grid gap-4 p-6 sm:grid-cols-3">
                  {[
                    { k: "Repos analyzed", v: "12,480+" },
                    { k: "Portfolios built", v: "3,210+" },
                    { k: "Dev score avg.", v: "78 / 100" },
                  ].map((s) => (
                    <div key={s.k} className="surface p-4 text-left">
                      <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{s.k}</div>
                      <div className="mt-2 text-3xl font-semibold tracking-tight text-gradient tabular-nums">{s.v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Section>

      {/* Features */}
      <Section className="pt-4" >
        <div id="features" className="mb-12 text-center">
          <div className="mx-auto mb-3 inline-flex rounded-full border border-border bg-card/60 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Features
          </div>
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Everything you need to ship a portfolio
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-balance text-muted-foreground">
            Built on top of your real GitHub work — no fluff, no templates that everyone else uses.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.05, duration: 0.45, ease: easeOut }}
            >
              <div className="surface hover-lift group relative h-full overflow-hidden p-6">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/15 to-transparent" />
                <div className="btn-brand grid h-10 w-10 place-items-center rounded-xl">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-base font-semibold tracking-tight">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Templates */}
      <Section>
        <div className="mb-10 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
          <div className="min-w-0">
            <div className="mb-3 inline-flex rounded-full border border-border bg-card/60 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
              Templates
            </div>
            <h2 className="truncate text-3xl font-semibold tracking-tight sm:text-4xl">Pick a starting point</h2>
            <p className="mt-2 text-muted-foreground">Hand-crafted, fully responsive.</p>
          </div>
          <Link to="/builder" className="shrink-0 text-sm font-medium text-accent hover:underline">
            Browse all →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {mockTemplates.map((t, i) => (
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              key={t.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              animate={undefined}
              className="surface group overflow-hidden p-0"
              style={{ transitionDelay: `${i * 30}ms` }}
            >
              <div className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br ${t.accent}`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,oklch(1_0_0/0.25),transparent_50%)]" />
                <div className="absolute inset-0 flex items-end p-4">
                  <div className="w-full rounded-xl border border-white/15 bg-background/70 p-3 backdrop-blur">
                    <div className="h-2 w-1/2 rounded-full bg-foreground/40" />
                    <div className="mt-2 h-2 w-3/4 rounded-full bg-foreground/20" />
                    <div className="mt-2 h-2 w-2/5 rounded-full bg-foreground/15" />
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between px-4 py-3.5">
                <span className="text-sm font-medium">{t.name}</span>
                <Zap className="h-4 w-4 text-accent transition-transform group-hover:scale-110" />
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section>
        <div className="mb-10 text-center">
          <div className="mx-auto mb-3 inline-flex rounded-full border border-border bg-card/60 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Testimonials
          </div>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Loved by developers</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {mockTestimonials.map((t) => (
            <GlassCard key={t.name}>
              <p className="text-[15px] leading-relaxed text-foreground/90">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="btn-brand grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-semibold">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium">{t.name}</div>
                  <div className="truncate text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section className="pb-24">
        <div className="surface relative overflow-hidden p-10 text-center sm:p-16">
          <div className="pointer-events-none absolute inset-0 bg-mesh opacity-70" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
          <div className="relative">
            <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
              Ship your portfolio <span className="text-gradient">tonight</span>.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-balance text-muted-foreground">
              Connect GitHub, pick a template, publish. The whole flow takes less than 10 minutes.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/github">
                <Button size="lg" className="btn-brand h-11 rounded-xl px-6 text-sm font-medium">
                  Start free <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button size="lg" variant="outline" className="h-11 rounded-xl border-border bg-card/40 px-6 text-sm font-medium backdrop-blur hover:bg-card">
                  See dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
