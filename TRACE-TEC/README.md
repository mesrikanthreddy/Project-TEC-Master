# Trace TEC — Visual Digital Forensics Course

Trace TEC is a public, browser-based digital forensics course built with
Next.js. It teaches evidence integrity, acquisition, analysis, and reporting
through short lessons, synthetic-data labs, and readiness quizzes.

The course is informational and for practice only. It does not provide
certification, validate a learner's identity, or replace legal authority,
organizational policy, or qualified forensic procedures.

## Quick start

```bash
npm ci
cp .env.example .env
npm run dev
```

Open <http://localhost:3000>. Node.js 20.9 or newer is required. No database,
account, or secret environment variable is required. `NEXT_PUBLIC_SITE_URL` is
optional and can be set to the canonical public origin for production metadata.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` / `npm start` | Build and run the production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript without emitting files |
| `npm test` | Run focused course and API tests |

## Course and progress

All seven modules are publicly available. Each includes a bundled theory
lesson, guided synthetic-data lab, and readiness quiz. The seven quizzes
contain 29 questions in total.

Lesson and lab completion, lab practice results, and quiz scores are stored
only in the current browser's `localStorage`. They are not sent to a server,
shared across devices, or verified credentials. Clearing site data or using a
different browser removes or changes that local progress.

Labs use synthetic exhibits and do not execute commands against a user's
system. Lab answers are graded statelessly by the API; the browser stores the
result locally. Lab/quiz scores are practice feedback, not proof of competence.

## Routes

| Route | Description |
| --- | --- |
| `/` | Course introduction and module catalog |
| `/modules/[moduleId]` | Module overview |
| `/modules/[moduleId]/theory/[lessonId]` | Theory lesson and local completion |
| `/modules/[moduleId]/lab/[labId]` | Synthetic-data guided lab |
| `/modules/[moduleId]/quiz/[quizId]` | Readiness quiz |
| `/dashboard` | Browser-local progress dashboard |
| `/admin` | Public, read-only course inventory (not an admin console) |
| `GET /api/modules` | Public catalog |
| `GET /api/progress` | Empty response indicating browser-local progress |
| `POST /api/progress` | Retired; returns `410 Gone` because progress is not server-stored |
| `POST /api/labs/[labId]/submit` | Stateless grading of known lab checkpoints |

Module, lesson, lab, and quiz routes accept their stable ID or slug where
applicable. The API does not require authentication because it stores no
learner data.

### API examples

```bash
curl http://localhost:3000/api/modules
curl http://localhost:3000/api/progress
curl -X POST http://localhost:3000/api/labs/lab-01-first-acquisition/submit \
  -H 'content-type: application/json' \
  -d '{"answers":{"integrity-checkpoint":"integrity"}}'
```

## Content

Course metadata, quizzes, and lab definitions live in `lib/course/catalog.ts`
and `lib/course/lab-content.ts`. Bundled lesson content lives in
`content/modules/`. The labs use synthetic evidence; they are educational
simulations, not acquisition or analysis tools.

Interactive exhibits include:

- `InvestigationFlow` — a forensic workflow diagram.
- `FilesystemTree` — an illustrative filesystem exhibit.
- `MemoryMap` — an illustrative memory-region diagram.
- `TerminalSim` — a non-executing terminal simulation.

## Production deployment

1. Use Node.js 20.9 or newer and install from the lockfile with `npm ci`.
2. Set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS origin if desired.
3. Run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build`.
4. Deploy the app using the platform's standard Next.js production workflow.

There is no database setup or server-side learner state. Do not add secrets to
`NEXT_PUBLIC_*` variables; those values are exposed to browsers.
