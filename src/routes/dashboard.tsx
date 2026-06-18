import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Users, Star, GitFork, Activity, AlertCircle, Loader2, ExternalLink } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Section, GlassCard, StatCard } from "@/components/site/Shared";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { useGithubProfile } from "@/hooks/useGithubProfile";
import { useGithubRepos } from "@/hooks/useGithubRepos";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — PortfolioGenie" }, { name: "description", content: "Your GitHub developer dashboard." }] }),
  component: Dashboard,
});

const COLORS = ["oklch(0.72 0.2 285)", "oklch(0.7 0.18 200)", "oklch(0.75 0.2 150)", "oklch(0.8 0.18 60)", "oklch(0.7 0.24 20)", "oklch(0.5 0.05 270)"];

function formatRelative(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d}d ago`;
  const mo = Math.floor(d / 30);
  if (mo < 12) return `${mo}mo ago`;
  return `${Math.floor(mo / 12)}y ago`;
}

function Dashboard() {
  const { githubUser } = useApp();
  const profile = useGithubProfile(githubUser);
  const repos = useGithubRepos(githubUser);

  const loading = profile.loading || repos.loading;
  const error = profile.error ?? repos.error;

  if (loading) {
    return (
      <Section>
        <div className="flex items-center gap-3 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" /> Loading GitHub data for @{githubUser}…
        </div>
      </Section>
    );
  }

  if (error || !profile.data) {
    return (
      <Section>
        <GlassCard className="flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-destructive" />
          <div className="flex-1">
            <div className="font-semibold">Couldn't load dashboard</div>
            <div className="text-sm text-muted-foreground">{error ?? "No profile loaded."}</div>
            <Link to="/github"><Button variant="outline" className="mt-3 rounded-xl">Try a different username</Button></Link>
          </div>
        </GlassCard>
      </Section>
    );
  }

  const recent = [...repos.data]
    .sort((a, b) => new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime())
    .slice(0, 5);

  return (
    <Section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Overview for @{profile.data.login}</p>
        </div>
        <Link to="/github"><Button variant="outline" className="rounded-xl">Analyze another</Button></Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Repos" value={profile.data.public_repos} icon={<BookOpen className="h-4 w-4" />} accent />
        <StatCard label="Followers" value={profile.data.followers.toLocaleString()} icon={<Users className="h-4 w-4" />} />
        <StatCard label="Stars" value={repos.totals.stars.toLocaleString()} icon={<Star className="h-4 w-4" />} />
        <StatCard label="Forks" value={repos.totals.forks.toLocaleString()} icon={<GitFork className="h-4 w-4" />} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <GlassCard className="lg:col-span-2">
          <div className="mb-3 font-semibold">Top repositories</div>
          {repos.topRepos.length === 0 ? (
            <div className="text-sm text-muted-foreground">No public repositories.</div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {repos.topRepos.map((r) => (
                <a key={r.id} href={r.html_url} target="_blank" rel="noreferrer"
                  className="block rounded-xl border border-border/60 p-4 transition hover:border-primary/40">
                  <div className="flex items-center justify-between">
                    <div className="truncate font-medium">{r.name}</div>
                    <span className="text-xs text-muted-foreground">{r.language ?? "—"}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{r.description ?? "No description."}</p>
                  <div className="mt-3 flex gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Star className="h-3 w-3" />{r.stargazers_count.toLocaleString()}</span>
                    <span className="flex items-center gap-1"><GitFork className="h-3 w-3" />{r.forks_count.toLocaleString()}</span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </GlassCard>

        <GlassCard>
          <div className="mb-3 font-semibold">Language distribution</div>
          {repos.languages.length === 0 ? (
            <div className="text-sm text-muted-foreground">No language data.</div>
          ) : (
            <>
              <div className="h-64">
                <ResponsiveContainer>
                  <PieChart>
                    <Pie data={repos.languages} dataKey="value" nameKey="name" innerRadius={50} outerRadius={85} paddingAngle={2}>
                      {repos.languages.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                {repos.languages.map((l, i) => (
                  <div key={l.name} className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />{l.name}
                  </div>
                ))}
              </div>
            </>
          )}
        </GlassCard>
      </div>

      <GlassCard className="mt-6">
        <div className="mb-3 flex items-center gap-2 font-semibold"><Activity className="h-4 w-4" /> Recent activity</div>
        {recent.length === 0 ? (
          <div className="text-sm text-muted-foreground">No recent pushes.</div>
        ) : (
          <ul className="space-y-3">
            {recent.map((r) => (
              <li key={r.id} className="flex items-start gap-3 text-sm">
                <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">
                  <GitFork className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate">
                    Pushed to <a href={r.html_url} target="_blank" rel="noreferrer" className="font-medium hover:underline">{r.full_name}</a>
                  </div>
                  <div className="text-xs text-muted-foreground">{formatRelative(r.pushed_at)}</div>
                </div>
                <a href={r.html_url} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground">
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </GlassCard>
    </Section>
  );
}
