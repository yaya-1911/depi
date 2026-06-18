import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Wand2, Loader2, Copy, Check, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Section, GlassCard } from "@/components/site/Shared";
import { useApp } from "@/context/AppContext";
import { useGithubRepos } from "@/hooks/useGithubRepos";

export const Route = createFileRoute("/optimizer")({
  head: () => ({ meta: [{ title: "AI Tools — PortfolioGenie" }, { name: "description", content: "AI About-Me writer and project description optimizer." }] }),
  component: Tools,
});

function optimizeDescription(name: string, description: string | null, language: string | null) {
  const base = description?.trim() || `A ${language ?? "code"} project exploring ${name.replace(/[-_]/g, " ")}.`;
  const langClause = language ? ` Built with ${language},` : "";
  return `${base}${base.endsWith(".") ? "" : "."}${langClause} engineered for clarity, performance, and developer experience — with thoughtful documentation and a clean public API.`;
}

function Tools() {
  const { githubUser } = useApp();
  const { topRepos, loading, error } = useGithubRepos(githubUser);

  const [bio, setBio] = useState("");
  const [loadingBio, setLoadingBio] = useState(false);
  const [optimized, setOptimized] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  const generate = () => {
    setLoadingBio(true);
    setTimeout(() => {
      setBio("Full-stack engineer with 6+ years shipping production React and Node systems. I obsess over developer experience, ship clean APIs, and care deeply about accessibility. Currently exploring AI-augmented tooling and serverless architectures. Always happy to pair on a hard problem.");
      setLoadingBio(false);
    }, 1100);
  };

  return (
    <Section>
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">AI writing tools</h1>
        <p className="text-muted-foreground">Polish your bio and project descriptions in one click.</p>
      </div>

      <GlassCard>
        <div className="mb-3 flex items-center justify-between">
          <div className="font-semibold">About-Me generator</div>
          <Button onClick={generate} disabled={loadingBio}
            className="rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90">
            {loadingBio ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Wand2 className="mr-1 h-4 w-4" /> Generate</>}
          </Button>
        </div>
        <Textarea value={bio} onChange={e => setBio(e.target.value)} rows={6}
          placeholder="Click Generate to draft a professional bio…" className="rounded-xl" />
        {bio && (
          <Button variant="outline" size="sm" className="mt-3 rounded-lg"
            onClick={() => { navigator.clipboard.writeText(bio); setCopied(true); setTimeout(() => setCopied(false), 1500); }}>
            {copied ? <><Check className="mr-1 h-3 w-3" /> Copied</> : <><Copy className="mr-1 h-3 w-3" /> Copy</>}
          </Button>
        )}
      </GlassCard>

      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <div className="font-semibold">Project description optimizer</div>
          <span className="text-xs text-muted-foreground">Repos from @{githubUser}</span>
        </div>

        {loading && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading repositories…
          </div>
        )}

        {error && !loading && (
          <GlassCard className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-destructive" />
            <div className="flex-1 text-sm">
              <div className="font-semibold">Couldn't load repositories</div>
              <div className="text-muted-foreground">{error}</div>
              <Link to="/github"><Button variant="outline" className="mt-3 rounded-xl">Pick a different user</Button></Link>
            </div>
          </GlassCard>
        )}

        {!loading && !error && (
          <div className="grid gap-4 md:grid-cols-2">
            {topRepos.map(r => (
              <GlassCard key={r.id}>
                <div className="flex items-start justify-between">
                  <div className="font-medium">{r.name}</div>
                  <Button size="sm" variant={optimized[r.name] ? "secondary" : "default"}
                    onClick={() => setOptimized(o => ({ ...o, [r.name]: true }))}
                    className={optimized[r.name] ? "rounded-lg" : "rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground"}>
                    {optimized[r.name] ? "Improved" : <><Wand2 className="mr-1 h-3 w-3" /> Improve</>}
                  </Button>
                </div>
                <div className="mt-3 rounded-lg border border-border/60 bg-muted/30 p-3 text-sm">
                  <div className="mb-1 text-xs uppercase tracking-wider text-muted-foreground">Current</div>
                  {r.description ?? <span className="text-muted-foreground italic">No description.</span>}
                </div>
                {optimized[r.name] && (
                  <div className="mt-2 rounded-lg border border-accent/40 bg-accent/5 p-3 text-sm">
                    <div className="mb-1 text-xs uppercase tracking-wider text-accent">Optimized</div>
                    {optimizeDescription(r.name, r.description, r.language)}
                  </div>
                )}
              </GlassCard>
            ))}
            {topRepos.length === 0 && (
              <div className="text-sm text-muted-foreground">No public repositories found.</div>
            )}
          </div>
        )}
      </div>
    </Section>
  );
}
