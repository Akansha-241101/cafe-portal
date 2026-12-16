# Rules

Standards for every agent and developer on this project.

- **Simple first.** Write the simplest clear solution that is correct and production-ready, readable by a beginner. Add abstractions, helpers, custom hooks, layers or dependencies only when something genuinely needs them. Repetition is fine when it reads better.

- **Small, focused files.** Source files stay under 120 lines, split by real responsibility rather than to hit the number. Exempt: generated shadcn files in `client/components/ui/`, and `server/index.js`, which holds every API route by design.

- **Predictable structure.** Client code lives in `app/`, `components/`, `hooks/`, `services/`, `store/`, `utils/` and `constants/`. Code used by one page stays beside that page. Components are PascalCase, functions and hooks camelCase, constants SCREAMING_SNAKE_CASE.

- **One source of truth.**
  - Brand values: `client/brand_manifest.js` (colours and fonts mirrored in `app/globals.css`).
  - API URLs and methods: `constants/API.js`, called only from `services/` with the existing axios pattern.
  - Routes and query keys: `constants/`. Styling: `globals.css` tokens, no hard-coded colours.
  - Environment values: env vars. Only `NEXT_PUBLIC_*` values reach the browser; `DATABASE_URL` stays in `server/`.

- **Considered UI.** Mobile-first, light and dark themes, shadcn/ui components throughout (a shadcn `Select`, never a native `<select>`), accessible, respects reduced motion. Loading, empty, error and disabled states are all handled.

- **Strict data shapes.** The app is JavaScript by decision, so be explicit instead: use API field names exactly as `server/index.js` returns them, convert form values with `Number()` or `String()` before sending, and validate every request body on the server. No new `.ts` files outside `components/ui/`.

- **Secure by default.** Parameterized SQL only, server-side validation, no raw database errors in responses, CORS limited to `CLIENT_ORIGIN`. There is no auth yet (out of scope). When it arrives, sensitive actions are authorized on the server by user id and role, never by email or UI alone, and sessions live in the provider's cookies, not `localStorage`.

- **Stay in scope.** Build only what `docs/PRD.md` covers. Check the impact before anything destructive. Schema changes are new files in `migrations/`, run by the owner.

- **Done means verified.** Lint, typecheck and build pass (tests too, once they exist), you have seen the actual result running, and `docs/` and `docs/TASKS.md` match the code.
