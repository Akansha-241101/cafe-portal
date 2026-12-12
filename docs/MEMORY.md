# Memory Document

## Project Purpose
Build a beginner-friendly Contacts Manager to learn full-stack development with Next.js, Express, and PostgreSQL.

## Technology Decisions
- **Frontend**: Next.js 14+ App Router, React, TypeScript
- **Backend**: Express.js with Node.js
- **Database**: Neon PostgreSQL
- **Package Manager**: Bun
- **Styling**: Tailwind CSS (minimal, only for basic layout)
- **API Communication**: Built-in `fetch()`, no external libraries

## Important Implementation Decisions
- Single file for frontend (`web/app/page.tsx`) - keep it simple
- Single file for backend (`server/index.js`) - all routes in one place
- No authentication - out of scope
- No state management library - `useState` is sufficient
- No data fetching library - `fetch()` + `useEffect` is sufficient
- Parameterized SQL queries for security
- CORS enabled for localhost:3000 → localhost:4000 communication

## Current Progress
- Documentation created
- Project structure defined
- Ready to begin Phase 1 (Frontend)

## Known Limitations
- No search or filtering
- No pagination (assumes small contact list)
- No data export/import
- No duplicate detection
- Single user (no multi-user support)
- Basic error handling only