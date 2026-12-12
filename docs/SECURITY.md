# Security Document

## Database Credentials Protection
- Store `DATABASE_URL` only in `server/.env`
- Never hardcode credentials in source code
- Never commit `.env` to version control
- Add `.env` to `.gitignore`

## .env Configuration
```
DATABASE_URL=postgresql://user:password@host/database?sslmode=require
```
- Use Neon's provided connection string
- Enable SSL mode (`sslmode=require`)
- Keep file permissions restrictive

## SQL Injection Prevention
- Use parameterized queries with `pg` package
- Example: `await pool.query('INSERT INTO contacts (name, number) VALUES ($1, $2)', [name, number])`
- Never concatenate user input into SQL strings
- Validate and sanitize all inputs before queries

## Backend Input Validation
- Validate required fields (name, number) on all mutating endpoints
- Check data types (strings only)
- Trim whitespace from inputs
- Reject empty or whitespace-only values
- Return 400 Bad Request for invalid data

## CORS Configuration
- Allow origin: `http://localhost:3000` (Next.js default)
- Allow methods: GET, POST, PUT, DELETE
- Allow headers: Content-Type
- Do not use wildcard (`*`) in production

## Error Handling
- Catch database errors and return 500 Internal Server Error
- Do not expose database error details to frontend
- Log errors server-side for debugging
- Return generic error messages to client

## No Authentication Requirement
- This project intentionally omits authentication
- All endpoints are public
- Not suitable for production use with sensitive data
- Add auth before deploying with real user data