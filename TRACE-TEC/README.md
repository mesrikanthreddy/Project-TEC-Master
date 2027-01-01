# Trace TEC — Visual Digital Forensics Course

Trace TEC is a public, browser-based digital forensics course built with
Next.js. It teaches evidence integrity, acquisition, analysis, and reporting
through short lessons, synthetic-data labs, and readiness quizzes.

The course is informational and for practice only. It does not provide
certification, validate a learner's identity, or replace legal authority,
organizational policy, or qualified forensic procedures.

## Development

```bash
npm ci
npm run dev
```

Open <http://localhost:3000>. Node.js 20.9 or newer is required. No database,
account, or environment variables are required for local development.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Generate the static site in `out/` |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript without emitting files |
| `npm test` | Run focused course and grading tests |

## Course and progress

All seven modules are available. Each includes a bundled theory lesson, guided
synthetic-data lab, and readiness quiz. The quizzes contain 29 questions.

Lesson and lab completion, lab practice results, and quiz scores are stored
only in the current browser's `localStorage`. They are not sent to a server,
shared across devices, or verified credentials. Clearing site data or using a
different browser removes or changes that local progress.

Labs use synthetic exhibits and do not execute commands against a user's
system. Lab checkpoint grading runs in the browser as part of the static site.
The answer key is included in client-delivered course content; lab and quiz
scores are practice feedback, not proof of competence.

## Routes

| Route | Description |
| --- | --- |
| `/` | Course introduction and module catalog |
| `/modules/[moduleId]/` | Module overview |
| `/modules/[moduleId]/theory/[lessonId]/` | Theory lesson and local completion |
| `/modules/[moduleId]/lab/[labId]/` | Synthetic-data guided lab |
| `/modules/[moduleId]/quiz/[quizId]/` | Readiness quiz |
| `/dashboard/` | Browser-local progress dashboard |
| `/admin/` | Public, read-only course inventory (not an admin console) |

The build statically generates the course routes using each module's stable
ID and slug, so GitHub Pages serves complete HTML without a server runtime.

## Hosting on GitHub Pages

The repository root contains a GitHub Actions workflow at
`.github/workflows/deploy-pages.yml`. It runs lint, typecheck, and tests, builds
the static export, then deploys `TRACE-TEC/out` to GitHub Pages on pushes to
`main`. The custom domain is included in `public/CNAME`.

For `trace-tec.ytt.global`, add this DNS record at the DNS provider for
`ytt.global`:

| Type | Name | Target |
| --- | --- | --- |
| CNAME | `trace-tec` | `mesrikanthreddy.github.io` |

Use DNS-only mode (no proxy) while GitHub Pages verifies the domain and issues
its TLS certificate. In the repository's **Settings → Pages**, select **GitHub
Actions** as the build and deployment source and set the custom domain to
`trace-tec.ytt.global`. Enable **Enforce HTTPS** after the certificate is
issued. DNS changes may take time to propagate.

The DNS zone is not managed by this repository. Do not add AWS Route 53
infrastructure for this hostname unless DNS hosting is intentionally migrated
from its current provider.

## Content

Course metadata, quizzes, and lab definitions live in `lib/course/catalog.ts`
and `lib/course/lab-content.ts`. Bundled lesson content lives in
`content/modules/`. The labs use synthetic evidence and are educational
simulations, not acquisition or analysis tools.

Interactive exhibits include:

- `InvestigationFlow` — a forensic workflow diagram.
- `FilesystemTree` — an illustrative filesystem exhibit.
- `MemoryMap` — an illustrative memory-region diagram.
- `TerminalSim` — a non-executing terminal simulation.
