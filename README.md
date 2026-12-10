# SiteSphere – Construction Project Management System

SiteSphere is a starter full-stack construction management application.

## Technology
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js and Express
- Database: Supabase (PostgreSQL)
- API communication: Fetch API

## Project structure
- `frontend/` – HTML pages, shared CSS and JavaScript
- `backend/server.js` – Express server
- `backend/routes/` – REST API routes
- `backend/controllers/` – Supabase CRUD operations
- `backend/config/db.js` – Supabase client
- `backend/config/schema.sql` – database tables to run in Supabase SQL Editor

## Setup

### 1. Create Supabase tables
1. Open your Supabase project.
2. Go to **SQL Editor**.
3. Open `backend/config/schema.sql` from this project.
4. Copy all SQL and run it in the SQL Editor.

### 2. Configure environment variables
1. In the SiteSphere root folder, make a copy of `.env.example`.
2. Name the copy `.env`.
3. In Supabase, open **Project Settings > API** (or API Keys).
4. Copy the Project URL into `SUPABASE_URL`.
5. Copy the **service_role / secret key** into `SUPABASE_SERVICE_ROLE_KEY`.
6. Never share `.env`, commit it to GitHub, or put the service-role key in frontend JavaScript.

The service-role key bypasses Row Level Security. This starter uses it only on the server. Do not deploy this starter publicly without adding authentication, authorization, and appropriate security controls.

### 3. Install dependencies
Open the terminal in the SiteSphere root folder:

```bash
npm install
```

### 4. Run the app
```bash
npm run dev
```

Open `http://localhost:5000`.

### Health check
Open `http://localhost:5000/api/health`. A successful connection returns `{"status":"ok","database":"connected"}`.

## API endpoints
- `GET/POST /api/projects`, `PUT/DELETE /api/projects/:id`
- `GET/POST /api/workers`, `PUT/DELETE /api/workers/:id`
- `GET/POST /api/materials`, `PUT/DELETE /api/materials/:id`
- `GET/POST /api/expenses`, `PUT/DELETE /api/expenses/:id`
- `GET/POST /api/schedules`, `PUT/DELETE /api/schedules/:id`
- `GET /api/dashboard`

## Notes
- This is an educational starter project. Login/authentication, user roles and production hardening are not implemented..
- Supabase Row Level Security policies should be designed before using a browser-side Supabase client. This version accesses Supabase through the Express backend.
