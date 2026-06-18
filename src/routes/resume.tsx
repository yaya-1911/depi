import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Section, GlassCard } from "@/components/site/Shared";
import { Download, Plus, Trash2 } from "lucide-react";

export const Route = createFileRoute("/resume")({
  head: () => ({ meta: [{ title: "Resume Builder — PortfolioGenie" }, { name: "description", content: "Build and export a professional resume." }] }),
  component: Resume,
});

interface Entry { title: string; sub: string; detail: string }

function Resume() {
  const [info, setInfo] = useState({ name: "Alex Carter", title: "Full Stack Developer", email: "alex@example.com", phone: "+1 555 0100", location: "Remote" });
  const [skills, setSkills] = useState("React, TypeScript, Node.js, PostgreSQL, AWS, Tailwind");
  const [projects, setProjects] = useState<Entry[]>([{ title: "PortfolioGenie", sub: "2024", detail: "AI-powered portfolio generator" }]);
  const [experience, setExperience] = useState<Entry[]>([{ title: "Senior Engineer", sub: "Acme · 2022-Present", detail: "Led migration to TypeScript, mentored 4 engineers." }]);
  const [education, setEducation] = useState<Entry[]>([{ title: "BSc Computer Science", sub: "MIT · 2018", detail: "Graduated with honors." }]);

  const addTo = (setter: React.Dispatch<React.SetStateAction<Entry[]>>) =>
    setter(list => [...list, { title: "", sub: "", detail: "" }]);

  return (
    <Section>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Resume builder</h1>
          <p className="text-muted-foreground">Fill once, export forever.</p>
        </div>
        <Button onClick={() => window.print()} className="rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground">
          <Download className="mr-1 h-4 w-4" /> Export PDF
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <GlassCard>
            <div className="mb-3 font-semibold">Personal info</div>
            <div className="grid gap-3 sm:grid-cols-2">
              {Object.entries(info).map(([k, v]) => (
                <Input key={k} placeholder={k} value={v} onChange={e => setInfo({ ...info, [k]: e.target.value })} />
              ))}
            </div>
          </GlassCard>
          <GlassCard>
            <div className="mb-3 font-semibold">Skills</div>
            <Textarea value={skills} onChange={e => setSkills(e.target.value)} rows={3} />
          </GlassCard>
          {([["Experience", experience, setExperience], ["Projects", projects, setProjects], ["Education", education, setEducation]] as const).map(([label, list, setter]) => (
            <GlassCard key={label}>
              <div className="mb-3 flex items-center justify-between font-semibold">
                {label}
                <Button size="sm" variant="outline" onClick={() => addTo(setter)} className="rounded-lg"><Plus className="h-3 w-3" /></Button>
              </div>
              <div className="space-y-3">
                {list.map((e, i) => (
                  <div key={i} className="rounded-xl border border-border/60 p-3">
                    <div className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
                      <Input placeholder="Title" value={e.title} onChange={ev => { const n = [...list]; n[i] = { ...e, title: ev.target.value }; setter(n); }} />
                      <Input placeholder="Subtitle / dates" value={e.sub} onChange={ev => { const n = [...list]; n[i] = { ...e, sub: ev.target.value }; setter(n); }} />
                      <Button variant="ghost" size="icon" onClick={() => setter(list.filter((_, idx) => idx !== i))}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                    <Textarea className="mt-2" rows={2} placeholder="Detail" value={e.detail} onChange={ev => { const n = [...list]; n[i] = { ...e, detail: ev.target.value }; setter(n); }} />
                  </div>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>

        <GlassCard className="sticky top-24 h-fit bg-white text-zinc-900 dark:bg-white dark:text-zinc-900">
          <div className="border-b border-zinc-200 pb-3">
            <div className="text-2xl font-bold">{info.name}</div>
            <div className="text-sm text-zinc-600">{info.title}</div>
            <div className="mt-1 text-xs text-zinc-500">{info.email} · {info.phone} · {info.location}</div>
          </div>
          <Block title="Skills"><div className="flex flex-wrap gap-1.5">{skills.split(",").map(s => s.trim()).filter(Boolean).map(s => <span key={s} className="rounded bg-zinc-100 px-2 py-0.5 text-xs">{s}</span>)}</div></Block>
          <Block title="Experience">{experience.map((e, i) => <Entry key={i} e={e} />)}</Block>
          <Block title="Projects">{projects.map((e, i) => <Entry key={i} e={e} />)}</Block>
          <Block title="Education">{education.map((e, i) => <Entry key={i} e={e} />)}</Block>
        </GlassCard>
      </div>
    </Section>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-4">
      <div className="mb-2 text-xs font-bold uppercase tracking-wider text-zinc-500">{title}</div>
      {children}
    </div>
  );
}
function Entry({ e }: { e: Entry }) {
  return (
    <div className="mb-3">
      <div className="flex items-baseline justify-between gap-2">
        <div className="text-sm font-semibold">{e.title}</div>
        <div className="text-xs text-zinc-500">{e.sub}</div>
      </div>
      <div className="text-xs text-zinc-600">{e.detail}</div>
    </div>
  );
}
