# Art Bautista: Portfolio

Personal portfolio for a QA Automation Engineer moving into AI automation. Built with
Next.js 16 (App Router, Cache Components), React 19, TypeScript and Tailwind CSS 4, and deployed on Vercel.

## Features

- Single static page: hero, featured projects with metrics, skills, approach and contact
- Project content lives in one typed file: [`src/data/portfolio.ts`](src/data/portfolio.ts)
- "Other repos" list pulled live from the GitHub API, cached for a day (`"use cache"` + `cacheLife("days")`),
  so new public repos show up without a redeploy. It hides itself if GitHub is unreachable.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint
```

## Edit content

| To change | Edit |
| --- | --- |
| Name, tagline, links | `profile` in `src/data/portfolio.ts` |
| Headline numbers | `stats` |
| Featured / more projects | `featured`, `moreProjects` |
| Hide a repo from the live list | `hiddenRepos` |
| Skills, principles | `skills`, `principles` |

## Deploy to Vercel

1. Push this folder to a GitHub repository (for example `ArtBautista/portfolio`).
2. In Vercel, **Add New → Project**, import the repository. The Next.js preset is detected automatically; no settings needed.
3. Optional: add a `GITHUB_TOKEN` environment variable (a fine-grained token with no extra scopes) to raise the GitHub API rate limit.

Every push to `main` then deploys to production, and every pull request gets a preview URL.

Or with the CLI:

```bash
npm i -g vercel
vercel        # preview
vercel --prod # production
```
