import { useEffect, useMemo, useState } from "react";

export interface GithubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  language: string | null;
  topics: string[];
  fork: boolean;
  archived: boolean;
  pushed_at: string;
  updated_at: string;
  created_at: string;
}

export interface LanguageStat {
  name: string;
  value: number; // percentage 0–100
  count: number;
}

export function useGithubRepos(username: string | undefined, perPage = 100) {
  const [data, setData] = useState<GithubRepo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!username) return;
    const ctrl = new AbortController();
    setLoading(true);
    setError(null);
    setData([]);

    fetch(
      `https://api.github.com/users/${encodeURIComponent(
        username
      )}/repos?per_page=${perPage}&sort=updated`,
      {
        signal: ctrl.signal,
        headers: { Accept: "application/vnd.github+json" },
      }
    )
      .then(async (r) => {
        if (!r.ok) {
          if (r.status === 404) throw new Error("User not found");
          if (r.status === 403) throw new Error("GitHub API rate limit exceeded");
          throw new Error(`GitHub error: ${r.status}`);
        }
        return r.json() as Promise<GithubRepo[]>;
      })
      .then((d) => setData(d))
      .catch((e: Error) => {
        if (e.name !== "AbortError") setError(e.message);
      })
      .finally(() => setLoading(false));

    return () => ctrl.abort();
  }, [username, perPage]);

  const totals = useMemo(() => {
    const stars = data.reduce((s, r) => s + r.stargazers_count, 0);
    const forks = data.reduce((s, r) => s + r.forks_count, 0);
    return { stars, forks };
  }, [data]);

  const languages = useMemo<LanguageStat[]>(() => {
    const counts = new Map<string, number>();
    data.forEach((r) => {
      if (!r.language) return;
      counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
    });
    const entries = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
    const total = entries.reduce((s, [, c]) => s + c, 0) || 1;
    const top = entries.slice(0, 5);
    const otherCount = entries.slice(5).reduce((s, [, c]) => s + c, 0);
    const result: LanguageStat[] = top.map(([name, count]) => ({
      name,
      count,
      value: Math.round((count / total) * 100),
    }));
    if (otherCount > 0) {
      result.push({
        name: "Other",
        count: otherCount,
        value: Math.round((otherCount / total) * 100),
      });
    }
    return result;
  }, [data]);

  const topRepos = useMemo(
    () =>
      [...data]
        .filter((r) => !r.fork)
        .sort((a, b) => b.stargazers_count - a.stargazers_count)
        .slice(0, 6),
    [data]
  );

  return { data, loading, error, totals, languages, topRepos };
}
