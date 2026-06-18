import type { ReactNode } from "react";
import { motion } from "framer-motion";

export function PageHeader({ kicker, title, subtitle }: { kicker?: string; title: string; subtitle?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-3xl text-center"
    >
      {kicker && (
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" />
          {kicker}
        </div>
      )}
      <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
      {subtitle && <p className="mt-4 text-balance text-base text-muted-foreground sm:text-lg">{subtitle}</p>}
    </motion.div>
  );
}

export function GlassCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`surface hover-lift relative overflow-hidden p-6 ${className}`}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/15 to-transparent" />
      {children}
    </motion.div>
  );
}

export function StatCard({ label, value, icon, accent = false }: { label: string; value: ReactNode; icon?: ReactNode; accent?: boolean }) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className="surface hover-lift relative overflow-hidden p-5"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/15 to-transparent" />
      <div className="flex items-center justify-between gap-3">
        <span className="truncate text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{label}</span>
        {icon && (
          <div
            className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-border ${
              accent
                ? "btn-brand"
                : "bg-muted/60 text-muted-foreground"
            }`}
          >
            {icon}
          </div>
        )}
      </div>
      <div className="mt-3 font-sans text-3xl font-semibold tracking-tight tabular-nums">{value}</div>
    </motion.div>
  );
}

export function CircularProgress({ value, label, size = 168 }: { value: number; label?: string; size?: number }) {
  const r = (size - 18) / 2;
  const c = 2 * Math.PI * r;
  const dash = c * (value / 100);
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth="10" className="stroke-muted" />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth="10"
          strokeLinecap="round"
          stroke="url(#cp)"
          strokeDasharray={`${dash} ${c}`}
          initial={{ strokeDasharray: `0 ${c}` }}
          animate={{ strokeDasharray: `${dash} ${c}` }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <defs>
          <linearGradient id="cp" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--primary)" />
            <stop offset="100%" stopColor="var(--accent)" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute text-center">
        <div className="text-4xl font-semibold tracking-tight tabular-nums">{value}</div>
        {label && <div className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{label}</div>}
      </div>
    </div>
  );
}

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 ${className}`}>
      {children}
    </section>
  );
}
