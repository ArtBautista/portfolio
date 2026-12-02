import { Suspense } from "react";
import { CompactProject, FeaturedProject } from "@/components/ProjectCard";
import { RepoList } from "@/components/RepoList";
import { GitHubIcon, LinkedInIcon, MailIcon, Section } from "@/components/ui";
import { featured, moreProjects, principles, profile, skills, stats } from "@/data/portfolio";

const nav = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#approach", label: "Approach" },
  { href: "#contact", label: "Contact" },
];

const runLog = [
  { suite: "rag-agent / retrieval", result: "Top-1 100%" },
  { suite: "parabank / ui", result: "21 passed, 2 xfail" },
  { suite: "parabank / api (newman)", result: "50 assertions" },
  { suite: "portal / security (zap)", result: "0 FAIL" },
  { suite: "portal / perf p95", result: "53 ms < 500 ms" },
];

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-line/70 bg-bg/80 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <a href="#top" className="font-mono text-sm font-medium">
            <span className="text-pass">~/</span>art-bautista
          </a>
          <nav className="flex items-center gap-1 text-sm text-muted">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="hidden rounded-md px-3 py-1.5 hover:text-ink sm:block">
                {n.label}
              </a>
            ))}
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-md p-2 hover:text-ink"
            >
              <GitHubIcon />
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <div className="relative overflow-hidden">
          <div aria-hidden className="grid-bg pointer-events-none absolute inset-0" />
          <div className="relative mx-auto grid max-w-6xl gap-12 px-6 pt-20 pb-16 sm:pt-28 grid-cols-1 lg:grid-cols-[1.25fr_1fr] lg:items-center">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 font-mono text-xs text-muted">
                <span className="size-1.5 rounded-full bg-pass" /> {profile.transition}
              </p>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl">
                {profile.name}
                <span className="mt-2 block text-2xl font-normal text-muted sm:text-3xl">{profile.role}</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/90">{profile.tagline}</p>
              <p className="mt-4 max-w-xl leading-relaxed text-muted">{profile.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="rounded-lg bg-pass px-5 py-2.5 text-sm font-semibold text-bg transition-opacity hover:opacity-90"
                >
                  View projects
                </a>
                <a
                  href={`mailto:${profile.links.email}`}
                  className="rounded-lg border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-pass/50"
                >
                  Get in touch
                </a>
              </div>
            </div>

            <div className="min-w-0 rounded-2xl border border-line bg-panel/90 font-mono text-sm shadow-2xl shadow-black/40">
              <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
                <span className="size-2.5 rounded-full bg-line" />
                <span className="size-2.5 rounded-full bg-line" />
                <span className="size-2.5 rounded-full bg-line" />
                <span className="ml-3 text-xs text-muted">ci / portfolio-pipeline</span>
              </div>
              <div className="space-y-2 p-5">
                <p className="text-muted">
                  <span className="text-pass">$</span> run --all-suites
                </p>
                {runLog.map((r) => (
                  <p key={r.suite} className="flex justify-between gap-4">
                    <span className="truncate">
                      <span className="text-pass">✓</span> {r.suite}
                    </span>
                    <span className="shrink-0 text-muted">{r.result}</span>
                  </p>
                ))}
                <p className="border-t border-line pt-3 text-pass">PIPELINE PASSED · main is green</p>
              </div>
            </div>
          </div>

          <dl className="relative mx-auto grid max-w-6xl grid-cols-2 gap-px px-6 pb-8 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="border-l border-line py-2 pl-4">
                <dd className="font-mono text-2xl font-medium text-ink sm:text-3xl">{s.value}</dd>
                <dt className="mt-1 text-xs text-muted sm:text-sm">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <Section id="projects" label="01 · Work" title="Featured projects">
          <div className="space-y-6">
            {featured.map((p, i) => (
              <FeaturedProject key={p.slug} project={p} index={i} />
            ))}
          </div>

          <h3 className="mt-16 text-xl font-semibold">More projects</h3>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {moreProjects.map((p) => (
              <CompactProject key={p.slug} project={p} />
            ))}
          </div>

          <Suspense fallback={null}>
            <RepoList />
          </Suspense>
        </Section>

        <Section id="skills" label="02 · Toolkit" title="Technical skills">
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <div key={s.area} className="bg-panel p-6">
                <h3 className="font-mono text-sm text-pass">{s.area}</h3>
                <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-sm text-ink/90">
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="approach" label="03 · Approach" title="How I work">
          <div className="grid gap-6 md:grid-cols-3">
            {principles.map((p, i) => (
              <div key={p.title} className="rounded-2xl border border-line p-6">
                <p className="font-mono text-xs text-muted">step_{i + 1}</p>
                <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="contact" label="04 · Contact" title="Let's build something reliable">
          <div className="rounded-2xl border border-line bg-panel p-8 sm:p-10">
            <p className="max-w-2xl text-lg leading-relaxed text-muted">
              Open to QA automation and AI automation engineering roles. If you need test coverage you can trust or
              AI workflows that are tested like software, I&apos;d like to hear from you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.links.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-pass px-5 py-2.5 text-sm font-semibold text-bg hover:opacity-90"
              >
                <MailIcon /> {profile.links.email}
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-2.5 text-sm font-medium hover:border-pass/50"
              >
                <LinkedInIcon /> LinkedIn
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-2.5 text-sm font-medium hover:border-pass/50"
              >
                <GitHubIcon /> GitHub
              </a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-muted sm:flex-row sm:justify-between">
          <p>{profile.name}</p>
          <p className="font-mono text-xs">{profile.motto}</p>
        </div>
      </footer>
    </>
  );
}
