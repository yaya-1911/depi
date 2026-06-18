import { Link, useRouterState } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Moon, Sun, Sparkles, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";

const primaryLinks = [
  { to: "/github", label: "GitHub" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/analysis", label: "Analysis" },
  { to: "/careers", label: "Careers" },
  { to: "/skills", label: "Skills" },
];

const toolLinks = [
  { to: "/optimizer", label: "AI Tools" },
  { to: "/builder", label: "Builder" },
  { to: "/preview", label: "Preview" },
  { to: "/resume", label: "Resume" },
  { to: "/export", label: "Export" },
];

const allLinks = [...primaryLinks, ...toolLinks];

export function Navbar() {
  const { theme, toggleTheme } = useApp();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 w-full"
    >
      <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 sm:pt-4 lg:px-8">
        <div
          className={`grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-2xl border px-3 py-2 transition-all duration-300 sm:px-4 ${
            scrolled
              ? "glass-strong border-border"
              : "border-transparent bg-background/40 backdrop-blur"
          }`}
        >
          <Link to="/" className="flex min-w-0 items-center gap-2.5 font-semibold">
            <div className="btn-brand grid h-8 w-8 shrink-0 place-items-center rounded-lg">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="hidden truncate text-[15px] tracking-tight sm:inline">
              Portfolio<span className="text-gradient">Genie</span>
            </span>
          </Link>

          <nav className="hidden items-center justify-center gap-0.5 lg:flex">
            {allLinks.map((l) => {
              const active = path === l.to;
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`relative rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors ${
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-lg bg-muted/70 ring-1 ring-border"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center justify-end gap-1.5">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link to="/github" className="hidden sm:block">
              <Button size="sm" className="btn-brand h-9 rounded-lg px-3.5 text-[13px] font-medium">
                Get Started
              </Button>
            </Link>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Menu"
              className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="glass-strong mt-2 rounded-2xl p-2 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-1">
              {allLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                    path === l.to
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
