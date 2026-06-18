import { Github, Mail, ArrowUpRight, Terminal, Star } from "lucide-react";
import { motion } from "framer-motion";
import type { PortfolioData, TemplateId } from "@/context/AppContext";

export interface TemplateMeta {
  id: TemplateId;
  name: string;
  tagline: string;
  accent: string; // tailwind gradient classes for thumbnail
}

export const TEMPLATES: TemplateMeta[] = [
  { id: "minimal", name: "Minimal", tagline: "Editorial · serif · airy whitespace", accent: "from-zinc-200 to-zinc-400" },
  { id: "modern", name: "Modern", tagline: "Glassmorphism · gradients · motion", accent: "from-violet-500 to-fuchsia-500" },
  { id: "dev-dark", name: "Developer Dark", tagline: "Terminal · monospace · neon green", accent: "from-emerald-500 to-teal-600" },
];

interface Props {
  data: PortfolioData;
}

/* ============================================================
   MINIMAL — Swiss / editorial. Serif headings, generous whitespace.
   ============================================================ */
function MinimalTemplate({ data }: Props) {
  return (
    <div className="bg-[oklch(0.99_0.003_90)] text-[oklch(0.18_0.01_60)]">
      <div className="mx-auto max-w-3xl px-8 py-20 sm:py-28" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="mb-8 flex items-center justify-between border-b border-[oklch(0.85_0.01_60)] pb-4 text-xs uppercase tracking-[0.3em]" style={{ fontFamily: "ui-sans-serif, system-ui" }}>
            <span>{data.name.split(" ").map(n => n[0]).join("")}.</span>
            <span className="text-[oklch(0.5_0.01_60)]">Portfolio · 2026</span>
          </div>

          <h1 className="text-6xl font-normal leading-[1.05] tracking-tight sm:text-7xl">{data.name}</h1>
          <div className="mt-3 text-xl italic text-[oklch(0.45_0.02_30)]">{data.title}</div>
          <p className="mt-8 max-w-xl text-lg leading-relaxed">{data.bio}</p>

          <div className="mt-10 flex flex-wrap gap-6 text-sm" style={{ fontFamily: "ui-sans-serif, system-ui" }}>
            <a href={`mailto:${data.email}`} className="border-b border-[oklch(0.18_0.01_60)] pb-0.5 hover:opacity-60">{data.email}</a>
            <a href={`https://github.com/${data.github}`} className="border-b border-[oklch(0.18_0.01_60)] pb-0.5 hover:opacity-60">github.com/{data.github}</a>
          </div>
        </motion.div>

        <hr className="my-16 border-[oklch(0.85_0.01_60)]" />

        <section>
          <div className="mb-6 text-xs uppercase tracking-[0.3em] text-[oklch(0.5_0.01_60)]" style={{ fontFamily: "ui-sans-serif, system-ui" }}>Selected work</div>
          <div className="space-y-8">
            {data.projects.map((p, i) => (
              <motion.article key={p.name} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="grid grid-cols-[3rem_1fr] gap-6 border-b border-[oklch(0.9_0.01_60)] pb-8 last:border-0">
                <div className="text-2xl text-[oklch(0.6_0.02_60)]">{String(i + 1).padStart(2, "0")}</div>
                <div>
                  <h3 className="text-3xl font-normal">{p.name}</h3>
                  <p className="mt-2 text-base text-[oklch(0.35_0.01_60)]">{p.description}</p>
                  <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs uppercase tracking-wider text-[oklch(0.5_0.01_60)]" style={{ fontFamily: "ui-sans-serif, system-ui" }}>
                    {p.tech.map(t => <span key={t}>{t}</span>)}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <hr className="my-16 border-[oklch(0.85_0.01_60)]" />

        <section>
          <div className="mb-4 text-xs uppercase tracking-[0.3em] text-[oklch(0.5_0.01_60)]" style={{ fontFamily: "ui-sans-serif, system-ui" }}>Skills</div>
          <p className="text-lg leading-relaxed">{data.skills.join(" · ")}</p>
        </section>
      </div>
    </div>
  );
}

/* ============================================================
   MODERN — SaaS / glassmorphism, gradients, motion.
   ============================================================ */
function ModernTemplate({ data }: Props) {
  return (
    <div className="bg-background text-foreground">
      <div className="relative bg-mesh px-8 py-20 sm:px-16 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" />
            Available for new projects
          </div>
          <div className="mt-6 text-sm text-muted-foreground">Hi, I'm</div>
          <h1 className="mt-2 text-balance text-5xl font-semibold tracking-tight sm:text-7xl">{data.name}</h1>
          <div className="mt-2 text-2xl font-medium text-gradient">{data.title}</div>
          <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">{data.bio}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${data.email}`} className="btn-brand inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium">
              <Mail className="h-4 w-4" /> Get in touch
            </a>
            <a href={`https://github.com/${data.github}`} className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/60 px-5 py-2.5 text-sm font-medium backdrop-blur hover:bg-card">
              <Github className="h-4 w-4" /> GitHub
            </a>
          </div>
        </motion.div>
      </div>

      <div className="space-y-16 px-8 py-16 sm:px-16">
        <section>
          <h2 className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map(s => (
              <span key={s} className="rounded-full border border-border bg-card/60 px-3 py-1.5 text-sm backdrop-blur">{s}</span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Projects</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.projects.map((p, i) => (
              <motion.a
                key={p.name}
                href={p.url ?? "#"}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                className="surface group block p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 font-semibold tracking-tight">{p.name}</div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                </div>
                <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tech.map(t => (
                    <span key={t} className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">{t}</span>
                  ))}
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Contact</h2>
          <div className="text-sm text-muted-foreground">{data.email} · github.com/{data.github}</div>
        </section>
      </div>
    </div>
  );
}

/* ============================================================
   DEVELOPER DARK — Terminal aesthetic, monospace, neon green.
   ============================================================ */
function DevDarkTemplate({ data }: Props) {
  const green = "oklch(0.82 0.18 145)";
  return (
    <div className="bg-[oklch(0.12_0.01_160)] text-[oklch(0.92_0.02_160)]" style={{ fontFamily: "'JetBrains Mono', ui-monospace, Menlo, monospace" }}>
      <div className="mx-auto max-w-4xl px-6 py-12 sm:px-10 sm:py-16">
        {/* Terminal window */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          className="overflow-hidden rounded-xl border border-[oklch(0.3_0.03_160)] bg-[oklch(0.16_0.01_160)] shadow-[0_30px_80px_-20px_oklch(0_0_0/0.6)]">
          <div className="flex items-center gap-1.5 border-b border-[oklch(0.25_0.02_160)] bg-[oklch(0.14_0.01_160)] px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.65_0.2_25)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.8_0.15_85)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.75_0.17_145)]" />
            <span className="ml-3 text-xs text-[oklch(0.6_0.02_160)]">~/{data.github} — zsh</span>
          </div>
          <div className="space-y-1.5 p-6 text-sm leading-relaxed">
            <Line prompt user={data.github}>whoami</Line>
            <Out>{data.name} — <span style={{ color: green }}>{data.title}</span></Out>
            <Line prompt user={data.github}>cat about.md</Line>
            <Out className="whitespace-pre-wrap">{data.bio}</Out>
            <Line prompt user={data.github}>ls --skills</Line>
            <Out>
              <span className="flex flex-wrap gap-x-3 gap-y-1">
                {data.skills.map(s => <span key={s} style={{ color: green }}>{s}</span>)}
              </span>
            </Out>
            <Line prompt user={data.github}>
              <span className="inline-block w-2 animate-pulse bg-[oklch(0.82_0.18_145)]">&nbsp;</span>
            </Line>
          </div>
        </motion.div>

        {/* Projects as repo cards */}
        <section className="mt-12">
          <div className="mb-5 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[oklch(0.6_0.02_160)]">
            <Terminal className="h-3.5 w-3.5" style={{ color: green }} /> ./projects
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {data.projects.map((p, i) => (
              <motion.a
                key={p.name}
                href={p.url ?? "#"}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group block rounded-lg border border-[oklch(0.28_0.02_160)] bg-[oklch(0.16_0.01_160)] p-4 transition-colors hover:border-[oklch(0.6_0.18_145)]"
              >
                <div className="flex items-center justify-between">
                  <div className="font-medium" style={{ color: green }}>{data.github}/{p.name}</div>
                  <Star className="h-3.5 w-3.5 text-[oklch(0.6_0.02_160)] transition-colors group-hover:text-[oklch(0.85_0.15_85)]" />
                </div>
                <p className="mt-2 text-xs text-[oklch(0.75_0.02_160)]">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-[10px]">
                  {p.tech.map(t => (
                    <span key={t} className="rounded border border-[oklch(0.3_0.02_160)] px-1.5 py-0.5 text-[oklch(0.7_0.02_160)]">{t}</span>
                  ))}
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-lg border border-[oklch(0.28_0.02_160)] bg-[oklch(0.16_0.01_160)] p-5 text-sm">
          <div className="mb-3 text-xs uppercase tracking-[0.2em] text-[oklch(0.6_0.02_160)]">./contact</div>
          <div className="space-y-1.5">
            <div><span style={{ color: green }}>email</span> = <a href={`mailto:${data.email}`} className="underline decoration-dotted">"{data.email}"</a></div>
            <div><span style={{ color: green }}>github</span> = <a href={`https://github.com/${data.github}`} className="underline decoration-dotted">"github.com/{data.github}"</a></div>
          </div>
        </section>
      </div>
    </div>
  );
}

function Line({ children, prompt, user }: { children: React.ReactNode; prompt?: boolean; user?: string }) {
  return (
    <div className="flex gap-2">
      {prompt && (
        <span className="shrink-0 text-[oklch(0.6_0.02_160)]">
          <span style={{ color: "oklch(0.82 0.18 145)" }}>{user}</span>
          <span className="text-[oklch(0.5_0.02_160)]">@portfolio</span>
          <span className="text-[oklch(0.5_0.02_160)]">:</span>
          <span style={{ color: "oklch(0.7 0.15 240)" }}>~</span>
          <span className="text-[oklch(0.5_0.02_160)]">$</span>
        </span>
      )}
      <span className="min-w-0">{children}</span>
    </div>
  );
}
function Out({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`pl-0 text-[oklch(0.88_0.02_160)] ${className}`}>{children}</div>;
}

/* ============================================================
   Template router
   ============================================================ */
export function PortfolioTemplate({ data, template }: { data: PortfolioData; template: TemplateId }) {
  switch (template) {
    case "minimal": return <MinimalTemplate data={data} />;
    case "dev-dark": return <DevDarkTemplate data={data} />;
    case "modern":
    default: return <ModernTemplate data={data} />;
  }
}

/* ============================================================
   Mini thumbnail preview (used in template picker)
   ============================================================ */
export function TemplateThumbnail({ id }: { id: TemplateId }) {
  if (id === "minimal") {
    return (
      <div className="h-full w-full bg-[oklch(0.97_0.005_90)] p-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
        <div className="mb-3 flex justify-between text-[6px] uppercase tracking-[0.3em] text-[oklch(0.5_0.01_60)]">
          <span>AC.</span><span>2026</span>
        </div>
        <div className="text-xl leading-none text-[oklch(0.18_0.01_60)]">Alex Carter</div>
        <div className="mt-0.5 text-[8px] italic text-[oklch(0.45_0.02_30)]">Full Stack Developer</div>
        <div className="mt-3 h-px bg-[oklch(0.85_0.01_60)]" />
        <div className="mt-3 space-y-1">
          <div className="h-1 w-3/4 rounded bg-[oklch(0.85_0.01_60)]" />
          <div className="h-1 w-2/3 rounded bg-[oklch(0.85_0.01_60)]" />
        </div>
      </div>
    );
  }
  if (id === "dev-dark") {
    return (
      <div className="h-full w-full bg-[oklch(0.12_0.01_160)] p-3" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
        <div className="rounded border border-[oklch(0.28_0.02_160)] bg-[oklch(0.16_0.01_160)] p-2">
          <div className="mb-1.5 flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.65_0.2_25)]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.8_0.15_85)]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.75_0.17_145)]" />
          </div>
          <div className="text-[7px] text-[oklch(0.82_0.18_145)]">$ whoami</div>
          <div className="text-[7px] text-[oklch(0.88_0.02_160)]">Alex Carter</div>
          <div className="mt-1 text-[7px] text-[oklch(0.82_0.18_145)]">$ ls --skills</div>
          <div className="text-[7px] text-[oklch(0.7_0.02_160)]">react · ts · node</div>
        </div>
      </div>
    );
  }
  // modern
  return (
    <div className="relative h-full w-full overflow-hidden bg-[oklch(0.16_0.01_265)] p-3">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,oklch(0.66_0.2_274/0.5),transparent_50%),radial-gradient(circle_at_80%_80%,oklch(0.72_0.15_215/0.4),transparent_50%)]" />
      <div className="relative">
        <div className="inline-block rounded-full border border-white/15 bg-white/5 px-1.5 py-0.5 text-[5px] text-white/70 backdrop-blur">Available</div>
        <div className="mt-2 text-sm font-semibold text-white">Alex Carter</div>
        <div className="text-[8px] font-medium" style={{ background: "linear-gradient(90deg,#a78bfa,#67e8f9)", WebkitBackgroundClip: "text", color: "transparent" }}>Full Stack Developer</div>
        <div className="mt-2 grid grid-cols-3 gap-1">
          <div className="h-3 rounded border border-white/10 bg-white/5" />
          <div className="h-3 rounded border border-white/10 bg-white/5" />
          <div className="h-3 rounded border border-white/10 bg-white/5" />
        </div>
      </div>
    </div>
  );
}
