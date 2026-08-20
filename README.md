# Pyramid — Task Management System

A full-stack task management app built for the Full Stack Developer (Fresher) technical
assessment. Frontend in Next.js (App Router) + Tailwind CSS, backend in NestJS + TypeORM +
SQLite.

**Live app:** https://frontend-xi-vert-55.vercel.app
**Live API:** https://pyramid-task-api.onrender.com/api/health

> Note: the API runs on Render's free tier, which spins down after ~15 minutes of inactivity.
> The first request after idling can take up to 50 seconds to wake it back up — this is normal,
> not a bug.

## Stack

| Layer    | Tech                                                              |
| -------- | ------------------------------------------------------------------ |
| Frontend | Next.js 16 (App Router), TypeScript, Tailwind CSS v4               |
| Backend  | NestJS, TypeORM, SQLite (`better-sqlite3`), class-validator, JWT    |
| Auth     | Guest login (JWT-based session, no password)                       |

## Project structure

```
task-management-assessment/
  backend/     NestJS API (auth, users, tasks modules)
  frontend/    Next.js app (App Router)
```

## Running locally

### Backend

```bash
cd backend
npm install
cp .env.example .env   # defaults work out of the box
npm run start:dev      # http://localhost:3000/api
```

Uses a local SQLite file at `backend/data/db.sqlite` (auto-created, git-ignored). No external
database setup required.

### Frontend

```bash
cd frontend
npm install
cp .env.example .env.local   # points at http://localhost:3000/api by default
npm run dev -- -p 3001       # http://localhost:3001
```

Open http://localhost:3001 — you'll land on the login screen. Click **Continue as Guest** to
create a temporary session and enter the app.

## Features implemented

- **Guest login** — creates a temporary user + JWT session, no password/email required
- **Tasks** — full CRUD via a clean, validated NestJS REST API (`/api/tasks`)
  - **List view** — grouped by status (To Do / Doing / Completed), collapsible sections,
    toggleable columns (Fields dropdown), inline search, priority filter
  - **Board view** — Kanban columns with native drag-and-drop to change status
  - Create/edit modal: title, description, priority, status, due date, labels, members
- **Members** — any guest user in the workspace can be assigned to a task, shown as avatars
- **Theme** — Light/Dark, switchable from the sidebar user menu (nested flyout, matching the
  Figma interaction) and from a dedicated `/settings/theme` page. Persists via `localStorage`
  and is applied before first paint (no flash of wrong theme).
- **Color Mode** — accent color picker (Amber / Blue / Pink / Rose / Emerald / Black), also
  persisted, matching the Figma "Color Mode" submenu.
- **Profile settings** — edit full name / title, view email/username, "Leave Workspace"
- **Responsive design** — sidebar collapses to an off-canvas drawer on mobile/tablet; tables
  scroll horizontally on narrow screens; board view scrolls horizontally.

## Deviations from the Figma design

The provided Figma file is a shared/public template with view-only access for this account (no
edit/dev-mode access was grantable), so it was implemented from screenshots rather than
inspected node-by-node. Given that, and the submission deadline, the following are documented
deviations/simplifications rather than 1:1 reproductions:

1. **Login form** — the design's subtext says "Enter your email below to login" but the mockup
   has no email input, only "Continue as Guest" / "Login with Google" buttons (the design itself
   appears unfinished here — other reviewers left the same comment on the Figma file). Implemented
   exactly as shown: no email field. "Login with Google" is present and styled to match, but is
   disabled with an explanatory note, since wiring real Google OAuth requires credentials this
   assessment doesn't provide.
2. **Task detail page** — the Figma prototype includes a full task detail page with subtasks,
   threaded comments, an activity/audit log, resource attachments, and team assignment. Given the
   timeline, task detail/edit is implemented as a focused modal covering the core fields (title,
   description, status, priority, due date, labels, members). Subtasks/comments/activity feed are
   not implemented.
3. **Filter menu** — the design shows a multi-level nested filter (Status, Priority, Members, Due
   Date, Teams, Labels, Reporter, each with its own submenu). Implemented as a single-field
   priority filter to keep scope realistic; documented here rather than left half-built.
4. **Board view custom columns** — one Figma frame shows a board with many custom columns (On
   Hold, Backend Issues, Dev Testing, User Feedback, Performance, …) beyond the three core
   statuses. The Tasks board implements the three statuses used consistently elsewhere in the
   design (To Do / Doing / Completed), matching the List view's grouping. Per-project custom
   statuses are not implemented.
5. **Projects** — the sidebar nav item exists and is reachable, but is a placeholder page. The
   Figma prototype shows a full project list with drill-down into project-scoped tasks; given the
   assessment scopes core requirements to task management, this was left out rather than
   half-implemented. Noted here for transparency.
6. **Settings access** — the Figma file shows both a full-page Settings shell (Back to
   app/Search/Profile/Theme/Color in a left nav) and a compact nested flyout off the sidebar user
   avatar (Change Theme / Color Mode / Settings). Both are implemented and kept in sync via the
   same theme/accent state.

## API overview

All routes are prefixed with `/api`.

| Method | Route          | Auth | Description                          |
| ------ | -------------- | ---- | ------------------------------------- |
| POST   | `/auth/guest`  | —    | Create a guest session, returns JWT   |
| GET    | `/auth/me`     | ✓    | Current user profile                  |
| PATCH  | `/auth/me`     | ✓    | Update full name / title              |
| GET    | `/users`       | ✓    | List all users (for assignment)       |
| GET    | `/tasks`       | ✓    | List all tasks                        |
| POST   | `/tasks`       | ✓    | Create a task                         |
| PATCH  | `/tasks/:id`   | ✓    | Update a task                         |
| DELETE | `/tasks/:id`   | ✓    | Delete a task                         |

Request bodies are validated with `class-validator` (whitelisted, non-whitelisted properties
rejected). Protected routes require `Authorization: Bearer <token>`.

## Deployment

- **Backend (Render)** — a `render.yaml` blueprint is included at the repo root. In Render:
  New → Blueprint → connect this repo → it detects `render.yaml` and provisions the API as a
  free web service, auto-generating `JWT_SECRET`. After the first deploy, note the assigned
  URL (e.g. `https://pyramid-task-api.onrender.com`) and update the `FRONTEND_URL` env var to
  your Vercel URL (comma-separate multiple origins if needed) once the frontend is deployed,
  then redeploy.
  - **Note:** Render's free tier uses an ephemeral filesystem — the SQLite database resets on
    redeploys/cold restarts. Fine for demo/review purposes; swap `better-sqlite3` for a managed
    Postgres (Render offers a free Postgres instance) for persistent data.
- **Frontend (Vercel)** — Import the repo, set the **root directory** to `frontend`, and add the
  env var `NEXT_PUBLIC_API_URL` pointing at the deployed backend, e.g.
  `https://pyramid-task-api.onrender.com/api`. Vercel auto-detects Next.js — no other config
  needed.

## Part 2 — Product Understanding

Not included in this repository — the AbleSpace Caseload/Take Data workflow requires access to
that product which wasn't available while preparing this submission. See separate submission /
follow-up for that writeup.
