// GitHub data is now fetched live via the useGithubProfile and useGithubRepos hooks.
// The remaining mock exports below are content fixtures unrelated to GitHub.

export const mockSkillGap = {
  current: ["React", "TypeScript", "Node.js", "Git", "REST APIs", "Tailwind"],
  recommended: ["GraphQL", "Docker", "Kubernetes", "System Design", "Rust", "AWS Lambda"],
  roadmap: [
    { phase: "Foundation", weeks: "0-4", topics: ["Docker basics", "GraphQL queries"], progress: 100 },
    { phase: "Intermediate", weeks: "4-10", topics: ["GraphQL servers", "AWS Lambda", "CI/CD"], progress: 60 },
    { phase: "Advanced", weeks: "10-20", topics: ["Kubernetes", "System design", "Rust"], progress: 15 },
  ],
};

export const mockTestimonials = [
  { name: "Sara Lin", role: "Senior Engineer @ Stripe", quote: "PortfolioGenie turned my messy GitHub into a portfolio I was actually proud to share." },
  { name: "Marcus Reed", role: "Frontend Dev @ Vercel", quote: "The AI About Me writer nailed my voice on the first try. Saved me hours." },
  { name: "Priya Shah", role: "Tech Lead @ Linear", quote: "Skill gap analysis pointed me toward the exact roles I was targeting." },
];

export const mockTemplates = [
  { name: "Minimal", accent: "from-violet-500 to-fuchsia-500" },
  { name: "Editorial", accent: "from-emerald-500 to-cyan-500" },
  { name: "Brutalist", accent: "from-amber-500 to-rose-500" },
  { name: "Mono", accent: "from-zinc-400 to-zinc-700" },
];
