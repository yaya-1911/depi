import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Theme = "light" | "dark";
export type TemplateId = "minimal" | "modern" | "dev-dark";

export interface PortfolioData {
  name: string;
  title: string;
  bio: string;
  email: string;
  github: string;
  skills: string[];
  projects: { name: string; description: string; tech: string[]; url?: string }[];
  accent: string;
  template: TemplateId;
}

interface AppCtx {
  theme: Theme;
  toggleTheme: () => void;
  portfolio: PortfolioData;
  setPortfolio: (p: PortfolioData) => void;
  template: TemplateId;
  setTemplate: (t: TemplateId) => void;
  githubUser: string;
  setGithubUser: (u: string) => void;
}

const defaultPortfolio: PortfolioData = {
  name: "Alex Carter",
  title: "Full Stack Developer",
  bio: "I craft delightful web experiences with React, TypeScript, and a love for clean architecture.",
  email: "alex@example.com",
  github: "alexcarter",
  skills: ["React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind", "AWS"],
  projects: [
    { name: "PortfolioGenie", description: "AI portfolio generator", tech: ["React", "AI"] },
    { name: "DevMetrics", description: "Analytics dashboard for devs", tech: ["Next.js", "Charts"] },
    { name: "CloudNotes", description: "Realtime collaborative notes", tech: ["WebSockets", "Redis"] },
  ],
  accent: "violet",
  template: "modern",
};

const Ctx = createContext<AppCtx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [portfolio, setPortfolio] = useState<PortfolioData>(defaultPortfolio);
  const [githubUser, setGithubUser] = useState("octocat");

  useEffect(() => {
    const saved = (typeof window !== "undefined" && localStorage.getItem("theme")) as Theme | null;
    if (saved) setTheme(saved);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("dark", theme === "dark");
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);

  return (
    <Ctx.Provider value={{
      theme,
      toggleTheme: () => setTheme(t => t === "dark" ? "light" : "dark"),
      portfolio, setPortfolio,
      template: portfolio.template,
      setTemplate: (t) => setPortfolio({ ...portfolio, template: t }),
      githubUser, setGithubUser,
    }}>
      {children}
    </Ctx.Provider>
  );
}

export function useApp() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useApp outside AppProvider");
  return c;
}
