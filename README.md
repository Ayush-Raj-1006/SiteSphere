# SiteSphere – Construction Project Management System

SiteSphere is a starter full-stack web app for managing construction sites. It tracks projects, workers, materials, expenses and schedules, and shows a summary dashboard. It is built for learning and local development: simple to read and easy to run.

---

## Features

- **Projects** – create and manage construction projects
- **Workers** – maintain a worker directory
- **Materials** – track materials used on site
- **Expenses** – record project spending
- **Schedules** – plan and track work schedules
- **Dashboard** – one endpoint that summarizes the data
- **REST API** with full create / read / update / delete for each module

## Tech stack


| Layer | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript (Fetch API for requests) |
| Backend | Node.js, Express |
| Database | Supabase (PostgreSQL) |

The browser never talks to Supabase directly. All database access goes through the Express backend.

## Project structure

```
SiteSphere/
├── frontend/              HTML pages, shared CSS and JavaScript
├── backend/
│   ├── server.js          Express server entry point
│   ├── routes/            REST API routes
│   ├── controllers/       Supabase CRUD operations
│   └── config/
│       ├── db.js          Supabase client
│       └── schema.sql     Database tables (run once in Supabase)
├── .env.example           Template for your environment variables
└── package.json
```

---

## Quick start

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer (LTS recommended)
- A free [Supabase](https://supabase.com/) account and project

### 1. Create the database tables

1. Open your Supabase project.
2. Go to **SQL Editor**.
3. Open `backend/config/schema.sql` from this project and copy all of it.
4. Paste it into the SQL Editor and click **Run**.

### 2. Configure environment variables

1. In the project root, copy `.env.example` to `.env`:

   ```bash
   # macOS / Linux / Git Bash
   cp .env.example .env

   # Windows Command Prompt
   copy .env.example .env
   ```

2. In Supabase, open **Project Settings → API** (or **API Keys**).
3. Copy the **Project URL** into `SUPABASE_URL`.
4. Copy the **service_role / secret key** into `SUPABASE_SERVICE_ROLE_KEY`.

Your `.env` should end up looking like this:

```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

> ⚠️ **Never** share `.env`, commit it to GitHub, or put the service-role key in frontend JavaScript. Make sure `.env` is listed in your `.gitignore`.

### 3. Install dependencies

From the project root:

```bash
npm install
```

### 4. Run the app

```bash
npm run dev
```

Open **http://localhost:5000** in your browser.

### 5. Verify the connection

Open **http://localhost:5000/api/health**. A working setup returns:

```json
{"status":"ok","database":"connected"}
```

---

## API reference

Base URL: `http://localhost:5000/api`

Each module below supports the same four operations:

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/<module>` | List all records |
| `POST` | `/<module>` | Create a record |
| `PUT` | `/<module>/:id` | Update a record |
| `DELETE` | `/<module>/:id` | Delete a record |

Available modules: `projects`, `workers`, `materials`, `expenses`, `schedules`.

Additional endpoints:

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/dashboard` | Summary data for the dashboard |
| `GET` | `/health` | Server and database connection check |

Quick test from the terminal:

```bash
curl http://localhost:5000/api/projects
```

---

## Troubleshooting

| Symptom | Likely cause and fix |
|---|---|
| `/api/health` does not say `connected` | Check that `.env` exists in the project root and that `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are correct, with no extra spaces or quotes. Restart the server after editing `.env`. |
| "relation does not exist" or table errors | `schema.sql` has not been run. Repeat step 1. |
| `Invalid API key` | You may have copied the `anon` key. Use the `service_role` / secret key instead. |
| Port 5000 is already in use | Stop the other process using that port, then run `npm run dev` again. |
| `npm run dev` fails immediately | Run `npm install` first and confirm your Node.js version with `node -v`. |
| Pages load but show no data | Open the browser console and the terminal running the server. The error there usually points to the failing API call. |

---

## Security notes

SiteSphere is designed for learning and local development.

- The backend uses the Supabase **service-role key**, which stays on the server only.
- Keep the key out of frontend JavaScript and out of any public repository.
- Keep `.env` private and listed in `.gitignore`.
