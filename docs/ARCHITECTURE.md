# Architecture Document

## Project Structure
```
contacts-app/
├── docs/
├── server/
│   ├── index.js
│   ├── .env
│   └── package.json
├── web/
│   ├── app/
│   │   └── page.tsx
│   └── package.json
└── README.md
```

## Responsibilities

### Frontend (web/)
- Single-page React component in `web/app/page.tsx`
- Manages UI state with `useState`
- Fetches data with `useEffect` and built-in `fetch()`
- Renders form and contacts list
- Handles add/edit/delete user interactions

### Backend (server/)
- Express.js server in `server/index.js`
- Four REST API endpoints for CRUD operations
- Connects to Neon PostgreSQL via `pg` package
- Validates incoming request data
- Handles errors with appropriate HTTP status codes
- Configures CORS for frontend communication

### Database (Neon PostgreSQL)
- Single `contacts` table with `id`, `name`, `number`
- Connection string stored in `server/.env`
- Parameterized queries prevent SQL injection

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | /contacts | Get all contacts |
| POST   | /contacts | Create new contact |
| PUT    | /contacts/:id | Update contact by ID |
| DELETE | /contacts/:id | Delete contact by ID |

## Database Schema
```sql
CREATE TABLE contacts (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  number TEXT NOT NULL
);
```

## Data Flow
1. Frontend loads → `useEffect` fetches GET `/contacts`
2. User submits form → POST `/contacts` → DB insert → refetch list
3. User clicks edit → form pre-fills → PUT `/contacts/:id` → DB update → refetch
4. User clicks delete → DELETE `/contacts/:id` → DB delete → refetch

## Technical Decisions
- Next.js App Router with TypeScript for frontend
- Express.js with Node.js for backend
- Neon PostgreSQL for persistence
- Bun as package manager and runtime
- No external state management or data fetching libraries
- Built-in `fetch()` for API calls