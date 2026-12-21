# taskflow-atf

Full-stack to-do list web application built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Phosphor Icons**, and **Supabase** (Auth + Postgres with Row Level Security) for the ATF Warm-Up Exercise.

## What Was Built
- **Authentication & Session Persistence:** Email/password sign-up, login, logout, persistent sessions across refreshes, route protection for signed-out visitors, and clear inline validation/auth error states.
- **Lists Management:** Create, rename, and delete lists (with confirmation), scoped per user, showing live open-item counts.
- **Task Items:** Add, edit, toggle done/open (visually distinct and ordered cleanly), and delete items.
- **Server-Side Persistence & Isolation:** All lists and items live in Supabase Postgres with Row Level Security (RLS) so users cannot read or mutate another user's records via URLs or API calls.
- **Planned Stretch Goals (Layered After Core Verification):**
  - Due dates with overdue highlighting
  - Drag-and-drop item reordering (`@dnd-kit/core`)
  - Filters (`All`, `Open`, `Done`) and **Clear completed**
  - Password reset by email and OAuth (Google/GitHub)
  - Shared lists (`list_shares` table + RLS)
  - GitHub Actions CI (`.github/workflows/ci.yml`)
  - Full keyboard/screen-reader accessibility and dark mode

## Tech Stack & Hosting
- **Framework:** Next.js (App Router) + React + TypeScript
- **Styling & Icons:** Tailwind CSS + Phosphor Icons (`@phosphor-icons/react`) + custom SVGs
- **Backend / Database / Auth:** Supabase (Postgres + Auth + RLS)
- **Hosting:** Vercel (HTTPS)

## Local Setup
1. Clone the repository:
   ```bash
   git clone [https://github.com/payefy-developer/taskflow-atf.git](https://github.com/payefy-developer/taskflow-atf.git)
   cd taskflow-atf
