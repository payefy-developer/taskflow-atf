# taskflow-atf

Full-stack to-do list web application built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Phosphor Icons**, and **Supabase** (Auth + Postgres with Row Level Security) for the ATF Warm-Up Exercise.

## Live Demo
- **URL:** `https://taskflow-atf.vercel.app`

## Test Account (For Reviewers)
- **Email:** `loverobotsmachines@gmail.com`
- **Password:** `UDf2HAvpPxix7hv`
- **Seeded state:** Disposable QA account—ensure at least one list has both open and completed tasks before submitting. (Rotate or remove after judging if you reuse the project.)

## What Was Built
- **Authentication & Session Persistence:** Email/password sign-up, login, logout, persistent sessions across refreshes, middleware route protection for `/lists` and `/lists/[id]`, and inline validation/auth errors (including duplicate-account detection).
- **Lists Management:** Create, rename, and delete lists (with a confirmation modal), scoped per user, showing live open-item counts and workspace summary metrics.
- **Task Items:** Add, edit, toggle done/open (visually distinct strikethrough and ordering), delete items, filter by `All` / `Open` / `Done`, clear completed items, and highlight overdue due dates.
- **Server-Side Persistence & Isolation:** All lists and items live in Supabase Postgres with Row Level Security (RLS) so users cannot read or mutate another user's records via URLs or API calls.
- **Planned Stretch Goals (Not Yet Shipped):**
  - Drag-and-drop item reordering
  - Password reset by email and OAuth (Google/GitHub)
  - Shared lists across users
  - Automated CI tests on push

## Tech Stack & Hosting
- **Framework:** Next.js (App Router) + React + TypeScript
- **Styling & Icons:** Tailwind CSS + Phosphor Icons (`@phosphor-icons/react`) + Storyset SVGs
- **Backend / Database / Auth:** Supabase (Postgres + Auth + RLS)
- **Hosting:** Vercel (HTTPS)

## Local Setup
1. Clone the repository:
   ```bash
   git clone [https://github.com/payefy-developer/taskflow-atf.git](https://github.com/payefy-developer/taskflow-atf.git)
   cd taskflow-atf
