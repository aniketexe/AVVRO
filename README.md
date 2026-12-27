# AAVRO Activity Hub

Phase 1 establishes the native Calendar module as the central event system for future AAVRO modules.

## Local setup

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local`, then apply the SQL migration in `supabase/migrations/` to a Supabase project. The application intentionally shows a setup state when Supabase is not configured.

## Architecture

- `src/app/` contains App Router routes and the validated calendar API.
- `src/modules/calendar/` contains calendar-specific types, schemas and UI.
- `src/lib/supabase/` isolates Supabase access.
- `supabase/migrations/` is the version-controlled database source of truth.

Google Calendar synchronization is not implemented in Phase 1. It should be added behind a separate service boundary after the native event system and permissions are stable.
