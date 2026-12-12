# Tasks Document

## Phase 1 — Frontend
- [x] Set up Next.js using Bun (`bunx create-next-app@latest web`)
- [x] Build the one-page Contacts Manager UI in `web/app/page.tsx`
- [x] Add basic form state and validation
- [x] Implement the contacts list and edit/delete UI states

## Phase 2 — Backend
- [x] Set up Node.js and Express using Bun (`bun init` in server/)
- [x] Install required backend packages using Bun (`bun add express pg cors dotenv`)
- [x] Create the four CRUD API routes (GET, POST, PUT, DELETE /contacts)
- [x] Add basic validation and error handling

## Phase 3 — Database
- [x] Create the Neon PostgreSQL database
- [x] Create the `contacts` table with schema
- [x] Configure `DATABASE_URL` in `server/.env`
- [x] Connect Express to Neon using `pg` package
- [x] Verify database operations work

## Phase 4 — Integration and Testing
- [x] Connect the frontend to the backend using `fetch()`
- [x] Test adding contacts
- [x] Test viewing contacts
- [x] Test editing contacts
- [x] Test deleting contacts
- [x] Test empty inputs and error handling
- [x] Verify data remains after refreshing the page

---
*Update checkboxes only when tasks are actually completed and tested.*