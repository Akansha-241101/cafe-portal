# Contacts Manager

A simple, one-page Contacts Manager built with Next.js, Express, and Neon PostgreSQL.

## Features
- Add contacts (name and phone number)
- View all contacts in a list
- Edit existing contacts
- Delete contacts
- Data persists in Neon PostgreSQL
- Responsive, clean UI

## Technology Stack
- **Frontend**: Next.js 14+, React, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express.js
- **Database**: Neon PostgreSQL
- **Package Manager**: Bun
- **Runtime**: Bun / Node.js LTS

## Prerequisites
- Bun installed (`curl -fsSL https://bun.sh/install | bash`)
- Neon account (free tier at https://neon.tech)
- VS Code (recommended)

## Neon Database Setup
1. Create a Neon project at https://console.neon.tech
2. Create a database named `contacts_db`
3. Run this SQL in Neon's SQL Editor:
   ```sql
   CREATE TABLE contacts (
     id SERIAL PRIMARY KEY,
     name TEXT NOT NULL,
     number TEXT NOT NULL
   );
   ```
4. Copy the connection string from Neon dashboard

## Environment Variables
Create `server/.env` with:
```env
DATABASE_URL=your_neon_connection_string_here
```

## Installation & Running

### Backend
```bash
cd server
bun init -y
bun add express pg cors dotenv
bun index.js
```
Runs on http://localhost:4000

### Frontend
```bash
cd web
bunx create-next-app@latest web
# Select: TypeScript, Tailwind, ESLint, App Router, No src/, No Turbopack
bun run dev
```
Runs on http://localhost:3000

## Project Structure
```
contacts-app/
├── docs/                 # Documentation
│   ├── PRD.md
│   ├── ARCHITECTURE.md
│   ├── DESIGN.md
│   ├── MEMORY.md
│   ├── RULES.md
│   ├── TASKS.md
│   └── SECURITY.md
├── server/               # Backend
│   ├── index.js
│   ├── .env
│   └── package.json
├── web/                  # Frontend
│   ├── app/
│   │   └── page.tsx
│   └── package.json
└── README.md
```

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | /contacts | Get all contacts |
| POST   | /contacts | Create contact |
| PUT    | /contacts/:id | Update contact |
| DELETE | /contacts/:id | Delete contact |

## Development
Use separate terminals for frontend and backend. See `docs/TASKS.md` for implementation phases.