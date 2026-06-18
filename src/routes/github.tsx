import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Loader2, Search, Star, Users, BookOpen, Code2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Section, GlassCard, StatCard } from "@/components/site/Shared";
import { useApp } from "@/context/AppContext";
import { useGithubProfile } from "@/hooks/useGithubProfile";
import { useGithubRepos } from "@/hooks/useGithubRepos";

export const Route = createFileRoute("/github")({
  head: () => ({ meta: [{ title: "GitHub Analysis — PortfolioGenie" }, { name: "description", content: "Analyze any GitHub profile." }] }),
  component: GithubPage,
});

function GithubPage() {
  const { githubUser, setGithubUser } = useApp();
  const [input, setInput] = useState(githubUser);
  const [query, setQuery] = useState<string | undefined>(undefined);

  const profile = useGithubProfile(query);
  const repos = useGithubRepos(query);

  const loading = profile.loading || repos.loading;
  const error = profile.error ?? repos.error;
  const shown = !!profile.data && !loading && !error;

  const analyze = () => {
    if (!input.trim()) return;
    const u = input.trim();
    setGithubUser(u);
    setQuery(u);
  };

  return (
    <Section>
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-bold tracking-tight">Analyze a GitHub profile</h1>
        <p className="mt-2 text-muted-foreground">Enter a username — we'll fetch repos, stars, and languages.</p>
        <div className="glass mt-8 flex items-center gap-2 rounded-2xl p-2">
          <Github className="ml-2 h-5 w-5 text-muted-foreground" />
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") analyze(); }}
            placeholder="octocat"
            className="border-0 bg-transparent shadow-none focus-visible:ring-0"
          />
          <Button onClick={analyze} disabled={loading || !input.trim()}
            className="rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Search className="mr-1 h-4 w-4" /> Analyze</>}
          </Button>
        </div>
      </div>

      {loading && (
        <div className="mx-auto mt-12 max-w-xl text-center">
          <div className="mx-auto h-16 w-16 animate-pulse rounded-full bg-gradient-to-br from-primary to-accent opacity-70" />
          <p className="mt-4 text-sm text-muted-foreground">Fetching from GitHub…</p>
        </div>
      )}

      {error && !loading && (
        <div className="mx-auto mt-12 max-w-xl">
          <GlassCard className="flex items-center gap-3 text-sm">
            <AlertCircle className="h-5 w-5 text-destructive" />
            <div>
              <div className="font-semibold">Couldn't analyze profile</div>
              <div className="text-muted-foreground">{error}</div>
            </div>
          </GlassCard>
        </div>
      )}

      {shown && profile.data && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mt-12">
          <GlassCard className="flex flex-wrap items-center gap-6">
            <img src={profile.data.avatar_url} alt={profile.data.login} className="h-20 w-20 rounded-2xl border border-border" />
            <div className="min-w-0 flex-1">
              <h2 className="text-xl font-bold">{profile.data.name ?? profile.data.login}</h2>
              <div className="text-sm text-muted-foreground">@{profile.data.login}</div>
              <p className="mt-1 text-sm">{profile.data.bio ?? "No bio available."}</p>
            </div>
            <Link to="/dashboard"><Button variant="outline" className="rounded-xl">Open dashboard →</Button></Link>
          </GlassCard>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Repositories" value={profile.data.public_repos} icon={<BookOpen className="h-4 w-4" />} accent />
            <StatCard label="Followers" value={profile.data.followers.toLocaleString()} icon={<Users className="h-4 w-4" />} />
            <StatCard label="Total stars" value={repos.totals.stars.toLocaleString()} icon={<Star className="h-4 w-4" />} />
            <StatCard label="Top language" value={repos.languages[0]?.name ?? "—"} icon={<Code2 className="h-4 w-4" />} />
          </div>

          <GlassCard className="mt-6">
            <div className="mb-3 text-sm font-semibold">Languages</div>
            {repos.languages.length === 0 ? (
              <div className="text-sm text-muted-foreground">No language data available.</div>
            ) : (
              <div className="space-y-3">
                {repos.languages.map((l) => (
                  <div key={l.name}>
                    <div className="mb-1 flex justify-between text-xs"><span>{l.name}</span><span className="text-muted-foreground">{l.value}%</span></div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${l.value}%` }} transition={{ duration: 0.8 }}
                        className="h-full rounded-full bg-gradient-to-r from-primary to-accent" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </GlassCard>
        </motion.div>
      )}
    </Section>
  );
}
