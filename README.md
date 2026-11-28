# Personal RiQS Business

React 19 + TypeScript + Tailwind CSS v4 starter that follows the RiQS project's Feature-Sliced
structure. There is no backend yet: data is kept in the browser's localStorage through a mock data layer.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Script               | What it does                                  |
| -------------------- | --------------------------------------------- |
| `npm run dev`        | Start the dev server                          |
| `npm run build`      | Type-check and build for production           |
| `npm run lint`       | Run ESLint                                    |
| `npm run format`     | Format with Prettier (sorts Tailwind classes) |
| `npm run type-check` | TypeScript only                               |
| `npm run test:run`   | Run tests once                                |

## What's included

- **Business rules pages** (English / Bangla, with a table of contents) for RiQS modules:
  Workflow-Navi (Cockpit), Day Planner (Shift Plan), Guide (Process Guide), Training, Surveys, Monitor, Reporting, Equipment, Risk-Management, ToDos (Open Items), RiQS IT, Configurator, RiQS-Pedia, Interactive Documents, AI Features, Downloads (Reports & Downloads), Organization / Units, Users, How RIQS Is Organised, Roles & Permissions, Handbook (Tutorials & Help), Interface Manager and Price Config (Subscription & Billing). The text lives in
  `docs/business/*.md` — edit those files and the pages follow.
- **Dashboard** sample (task stats from a mock data layer) with the **RIQS overview** (What is RIQS, Getting started, All modules, Glossary, How-to index, Downloads, Decisions, Contributing) and a **Users** list
- RiQS IT business rules as tested code (`src/features/riqs-it/utils`)
- Light / dark mode and English / Bangla switch, saved between visits
- Redux Toolkit, Zustand, TanStack Query, React Hook Form + Zod, React Router, i18next
- Vitest + Testing Library

See [CLAUDE.md](CLAUDE.md) for the folder structure and coding rules.
