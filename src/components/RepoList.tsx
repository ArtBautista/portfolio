import { featured, hiddenRepos, moreProjects } from "@/data/portfolio";
import { getRepos } from "@/lib/github";
import { ArrowIcon } from "./ui";

const shown = new Set([...[...featured, ...moreProjects].map((p) => p.slug), ...hiddenRepos].map((s) => s.toLowerCase()));

const dateFmt = new Intl.DateTimeFormat("en", { month: "short", year: "numeric" });

export async function RepoList() {
  const repos = (await getRepos()).filter((r) => !shown.has(r.name.toLowerCase()));
  if (repos.length === 0) return null;

  return (
    <div className="mt-16">
      <h3 className="font-mono text-sm text-muted">
        <span className="text-pass">$</span> ls github.com/ArtBautista --other
      </h3>
      <ul className="mt-4 divide-y divide-line overflow-hidden rounded-xl border border-line">
        {repos.map((r) => (
          <li key={r.name}>
            <a
              href={r.html_url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 bg-panel/60 px-5 py-3 text-sm transition-colors hover:bg-panel"
            >
              <span className="flex min-w-0 items-center gap-2 font-mono text-ink/90">
                <span className="truncate">{r.name}</span>
                <span className="text-muted transition-colors group-hover:text-pass">
                  <ArrowIcon />
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-4 font-mono text-xs text-muted">
                {r.language && <span>{r.language}</span>}
                <span className="hidden sm:inline">{dateFmt.format(new Date(r.updated_at))}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
