# Rules Document

## Core Principles
- Write clean, pragmatic, beginner-friendly, maintainable code.
- Each function, component, and module should have one clear responsibility.
- Prefer simple, explicit logic.
- Repeated code is acceptable when extracting it adds unnecessary complexity.
- Avoid overengineering, premature optimization, redundant wrappers, and unnecessary architectural layers.
- Handle relevant edge cases and errors.
- Prioritize readability, reliability, and maintainability.

## Strict File-Size Rule
- No source code file may exceed 120 lines, including imports, blank lines, and comments.
- Split files before they exceed the limit.
- Keep each file focused on one responsibility.
- Do not create meaningless files or split cohesive logic unnecessarily.
- If additional files are required to follow this limit, explain why and ask for approval before creating them.

## Naming Conventions
| Item | Convention | Example |
|------|------------|---------|
| Constants | SCREAMING_SNAKE_CASE | API_BASE_URL |
| Components | PascalCase | ContactForm |
| Variables and functions | camelCase | contactList |
| Types and interfaces | PascalCase | Contact |
| Utility files | Descriptive camelCase | formatNumber.ts |

## Architecture
- Keep frontend code inside `web/`.
- Keep backend code inside `server/`.
- Use the simplest architecture that meets the requirements.
- Do not create unnecessary components, hooks, services, utilities, or folders.

## Configuration
- Keep `DATABASE_URL` inside `server/.env`.
- Never expose database credentials to frontend code.
- Use `http://localhost:4000` as the local backend URL.
- Avoid unnecessary configuration files.

## UI Standards
- Follow `DESIGN.md`.
- Keep the UI simple, clean, and responsive.
- Use clear input labels.
- Provide Add and Update states.
- Provide Edit and Delete actions.
- Show empty, success, and error states.
- Provide basic input validation.
- Use semantic HTML and accessible labels.
- Avoid unnecessary animations and complex styling.

## Functions, State, and Errors
- Each function should perform one clearly defined task.
- Prefer straightforward conditionals and early returns.
- Use `useState` for basic UI state.
- Use `useEffect` to load contacts.
- Use built-in `fetch()` for API requests.
- Use `async/await`.
- Handle API and database errors appropriately.
- Avoid unnecessary state and complicated logic.

## TypeScript
- Follow Next.js App Router conventions.
- Use TypeScript on the frontend.
- Define a simple `Contact` type containing `id`, `name`, and `number`.
- Avoid `any` wherever possible.
- Do not introduce unnecessary generic abstractions.

## Security and Scope
- Never expose database credentials.
- Never commit real credentials.
- Keep `.env` private and add it to `.gitignore`.
- Validate incoming backend data.
- Use parameterized PostgreSQL queries to prevent SQL injection.
- Use appropriate HTTP status codes.
- Handle database connection errors.
- Configure CORS.
- Do not add authentication, authorization, user roles, user profiles, or payments.
- Do not introduce unnecessary third-party services.
- Neon must be the permanent database, not frontend state.
- Understand the impact before destructive changes.
- Never claim something works unless it has been implemented and tested.

## Documentation and Workflow
- Read relevant documentation before changing established decisions.
- Work in small steps.
- Keep the application runnable.
- Reuse existing working code.
- Avoid unrelated refactoring and scope creep.
- Keep README and TASKS accurate.
- Record important decisions in MEMORY.

## Mandatory Learning Workflow
After every implementation step:
1. Show the complete updated code for every modified source file.
2. Explain important lines in simple English.
3. Explain why the code is needed.
4. Tell me how to test it.
5. Wait for my approval before proceeding.

## Definition of Done
- All Contacts Manager requirements are implemented.
- Every source code file is within 120 lines.
- Code is simple and beginner-friendly.
- All four CRUD APIs work.
- Contacts are saved in Neon.
- Contacts remain available after refreshing the page.
- Empty inputs and errors are handled.
- Add, edit, and delete work from the frontend.
- Frontend and backend communicate correctly.
- No unnecessary dependencies or files exist.
- Documentation reflects the actual implementation.
- The application runs successfully.