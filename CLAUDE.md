# CLAUDE.md

Guidance for Claude Code in this repository. The architecture mirrors the RiQS React project
(Feature-Sliced Design, hybrid). The differences: **Tailwind CSS instead of MUI**, and **no backend yet**
(data lives in localStorage through a mock data layer).

## Commands

```bash
npm run dev           # Vite dev server on http://localhost:3000
npm run build         # tsc -b && vite build
npm run preview       # preview the built bundle
npm run lint          # eslint ./src
npm run lint:fix
npm run format        # prettier --write (also sorts Tailwind classes)
npm run format:check
npm run type-check
npm test              # vitest watch
npm run test:run      # one-shot
npx vitest run src/tests/<path>.test.ts   # single test
```

## Tech stack

| Concern                    | Tool                                                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| UI                         | React 19 + Tailwind CSS v4 (tokens in `src/theme/tokens.css`)                                                      |
| Icons                      | HugeIcon only — `<HugeIcon icon={XxxIcon} />` from `@/shared/components`, glyphs from `@hugeicons/core-free-icons` |
| Reads / writes             | TanStack Query via `useDataQuery` / `useDataMutation` (`src/app/hooks/`)                                           |
| Data source                | `createMockCollection` (`src/app/services/mock/`) — localStorage, simulated latency                                |
| Forms                      | React Hook Form + Zod                                                                                              |
| Global state               | Redux Toolkit (`src/store/`)                                                                                       |
| Preferences / client state | Zustand (`src/state/store/{config,client}/`)                                                                       |
| Routing                    | React Router v7 `useRoutes`, lazy pages                                                                            |
| i18n                       | i18next, static `en` / `bn` resources in `src/i18n/locales/`                                                       |
| Compiler                   | React Compiler (babel plugin) is on                                                                                |

## Structure

```
src/
├── app/            # Bootstrap: App, providers, router, config, app-wide hooks, mock services
├── store/          # Redux: store.ts, root-reducer.ts, features/<name>/<name>.slice.ts
├── state/store/    # Zustand: client/, config/
├── features/       # One folder per domain feature
├── shared/         # Domain-agnostic: components, layouts, hooks, types, utils
├── entity-models/  # Domain models used by 2+ features
├── constants/      # App-wide constants (storage keys, etc.)
├── i18n/           # i18next setup + locales
├── theme/          # Tailwind design tokens
└── tests/          # Vitest + Testing Library, mirrors src/
```

Dependency flow is one-way: `app` → `features` → `shared`. `shared/` knows nothing about domains.
Always import with the `@/` alias — never `../../`.

### Feature shape (only create what you need)

```
features/<feature>/
├── components/   # Recursive slice: each component folder can have components/ hooks/ …
├── hooks/
├── pages/        # Route pages, no index.ts — router uses lazy()
├── services/
│   ├── <feature>.service.ts   # Service object: { useGetX, useCreateX, … }
│   ├── hooks/                 # one data hook per file
│   ├── constants/query-keys.ts
│   └── utils/
├── types/        # <name>.types.ts + <name>.dto.ts (never interfaces/)
├── utils/
├── constants/    # one file per owning component, at feature root only
└── index.ts      # public API
```

`index.ts` is required in a component folder that has sub-folders; a flat component file has none.
Use a service through its object: `TaskService.useGetTasks()` imported from
`@/features/<feature>/services/<feature>.service`.

### Adding a backend later

Only the service hooks change: replace `tasksCollection.list` etc. with real API calls.
Components, pages and query keys stay the same.

## Naming

- Component file → `PascalCase.tsx`; hook file → `useCamelCase.ts` (never `.tsx`); everything else → `kebab-case.ts`
  (`*.service.ts`, `*.slice.ts`, `*.types.ts`, `*.dto.ts`, `*.utils.ts`, `*.constants.ts`, `schema.ts`).
- Components are arrow functions; hooks and utils are named function declarations.
- Props are `type`, never `interface`, and not exported unless extended.

## Styling rules (Tailwind)

- Use theme tokens only: `bg-brand-500`, `text-text-primary`, `bg-bg-2`, `border-border`,
  `rounded-xxs | md | xxl | round`, `shadow-card | dropdown | dialog`.
- Colours match RiQS: primary = `brand-500` (#2A9F7A, scale 50–900), secondary = `secondary-main`
  (#032F48) with `secondary-contrast` for text on it.
- Never hardcode colors (`bg-[#fff]`), px sizes, radii or shadows. Add a token to `tokens.css` instead.
- Dark mode: `dark:` variant, driven by the `dark` class on `<html>`; surface/text tokens switch automatically.
- Merge classes with `cn()` from `@/shared/utils/cn.utils`.
- Use the wrappers in `@/shared/components` (`Button` with `intent` + `size`, `TextField`, `Card`, …).

## React rules

- `useEffect` only to sync with external systems (DOM, i18next, timers) — always clean up subscriptions.
- No `useMemo`/`useCallback` for general performance — the React Compiler handles it.
- Form data lives in React Hook Form, never `useState`. Validation (incl. cross-field) lives in the Zod schema.
- Read live form values with `useWatch({ control, name })`, never `form.watch()` — `watch()` does not re-render under the React Compiler.
- i18n keys are namespaced per feature (`APP_TASKS.TITLE`). Add every key to both `en.ts` and `bn.ts`.
- The sidebar (menu labels, section titles, organisation block) is always English, whatever the app language — `AppLayout` translates it with `i18n.getFixedT('en')`. The header and page content follow the selected language.
- `no-console` is an error outside tests.
