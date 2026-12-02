import { cacheLife } from "next/cache";
import { GITHUB_USER } from "@/data/portfolio";

export type Repo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  updated_at: string;
  fork: boolean;
};

/**
 * Public repos for the profile, cached for a day so the page stays static
 * and the unauthenticated GitHub rate limit is never a problem.
 * Returns [] on any failure so the section simply hides itself.
 */
export async function getRepos(): Promise<Repo[]> {
  "use cache";
  cacheLife("days");

  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "portfolio-site",
    };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`,
      { headers },
    );
    if (!res.ok) return [];
    const data = (await res.json()) as Repo[];
    return data.filter((r) => !r.fork && r.name !== GITHUB_USER);
  } catch {
    return [];
  }
}
