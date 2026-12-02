import type { Project } from "@/data/portfolio";
import { ArrowIcon, GitHubIcon, Tag } from "./ui";

export function FeaturedProject({ project, index }: { project: Project; index: number }) {
  return (
    <article className="group rounded-2xl border border-line bg-panel p-6 transition-colors hover:border-pass/40 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs text-muted">
          <span className="text-pass">{String(index + 1).padStart(2, "0")}</span> · {project.category}
        </p>
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs text-muted transition-colors hover:border-pass/50 hover:text-ink"
        >
          <GitHubIcon className="size-3.5" /> View repo <ArrowIcon />
        </a>
      </div>

      <h3 className="mt-4 text-2xl font-semibold tracking-tight">{project.title}</h3>
      <p className="mt-3 max-w-3xl leading-relaxed text-muted">{project.summary}</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <ul className="space-y-3">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-sm leading-relaxed text-ink/90">
              <span aria-hidden className="mt-0.5 font-mono text-pass">✓</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <dl className="grid grid-cols-2 gap-px self-start overflow-hidden rounded-xl border border-line bg-line">
          {project.metrics.map((m) => (
            <div key={m.label} className="bg-bg p-4">
              <dt className="text-xs text-muted">{m.label}</dt>
              <dd className="mt-1 font-mono text-lg font-medium text-ink">{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
      </div>
    </article>
  );
}

export function CompactProject({ project }: { project: Project }) {
  return (
    <a
      href={project.repo}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col rounded-2xl border border-line bg-panel p-6 transition-colors hover:border-pass/40"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-xs text-muted">{project.category}</p>
        {project.status && (
          <span className="rounded-full border border-accent/40 px-2 py-0.5 font-mono text-[11px] text-accent">
            {project.status}
          </span>
        )}
      </div>
      <h3 className="mt-3 flex items-center gap-2 text-lg font-semibold">
        {project.title}
        <span className="text-muted transition-colors group-hover:text-pass">
          <ArrowIcon />
        </span>
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.summary}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
      </div>
    </a>
  );
}
