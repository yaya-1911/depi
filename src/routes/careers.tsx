import { createFileRoute } from "@tanstack/react-router";
import { Code, Server, Layers, Smartphone, Brain } from "lucide-react";
import { motion } from "framer-motion";
import { Section, GlassCard } from "@/components/site/Shared";

export const Route = createFileRoute("/careers")({
  head: () => ({ meta: [{ title: "Career Matches — PortfolioGenie" }, { name: "description", content: "AI career role match scores." }] }),
  component: Careers,
});

const careers = [
  { title: "Frontend Developer", match: 92, icon: Code, color: "from-violet-500 to-fuchsia-500", desc: "Strong React + TypeScript signals; great visual sense in your repos." },
  { title: "Full Stack Developer", match: 85, icon: Layers, color: "from-cyan-500 to-sky-500", desc: "Good balance across client and server work — close to senior fullstack." },
  { title: "AI Engineer", match: 71, icon: Brain, color: "from-emerald-500 to-teal-500", desc: "Foundational ML projects detected; deepen with LLM frameworks." },
  { title: "Backend Developer", match: 64, icon: Server, color: "from-amber-500 to-orange-500", desc: "Some API work; expand distributed systems and DB experience." },
  { title: "Mobile Developer", match: 38, icon: Smartphone, color: "from-rose-500 to-pink-500", desc: "Limited native or React Native repos in your history." },
];

function Careers() {
  return (
    <Section>
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Career recommendations</h1>
        <p className="text-muted-foreground">Roles ranked by how well your profile fits.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {careers.map((c, i) => (
          <motion.div key={c.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <GlassCard>
              <div className="flex items-start justify-between gap-4">
                <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${c.color} text-white`}>
                  <c.icon className="h-5 w-5" />
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-gradient">{c.match}%</div>
                  <div className="text-xs text-muted-foreground">match</div>
                </div>
              </div>
              <h3 className="mt-4 text-lg font-semibold">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.desc}</p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                <motion.div initial={{ width: 0 }} whileInView={{ width: `${c.match}%` }} viewport={{ once: true }} transition={{ duration: 1 }}
                  className={`h-full rounded-full bg-gradient-to-r ${c.color}`} />
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
