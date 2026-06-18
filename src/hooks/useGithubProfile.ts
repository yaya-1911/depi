import { useEffect, useState } from "react";

export interface GithubProfile {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  followers: number;
  following: number;
  public_repos: number;
  location: string | null;
  company: string | null;
  blog: string | null;
  html_url: string;
  created_at: string;
}

export function useGithubProfile(username: string | undefined) {
  const [data, setData] = useState<GithubProfile | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!username) return;
    const ctrl = new AbortController();
    setLoading(true);
    setError(null);
    setData(null);

    fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
      signal: ctrl.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then(async (r) => {
        if (!r.ok) {
          if (r.status === 404) throw new Error("User not found");
          if (r.status === 403) throw new Error("GitHub API rate limit exceeded");
          throw new Error(`GitHub error: ${r.status}`);
        }
        return r.json() as Promise<GithubProfile>;
      })
      .then((d) => setData(d))
      .catch((e: Error) => {
        if (e.name !== "AbortError") setError(e.message);
      })
      .finally(() => setLoading(false));

    return () => ctrl.abort();
  }, [username]);

  return { data, loading, error };
}
