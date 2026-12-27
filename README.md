# AAVRO Activity Hub

Phase 1 establishes the native Calendar module as the central event system for future AAVRO modules.

## Local setup

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env.local`, then apply the SQL migration in `supabase/migrations/` to a Supabase project. The application intentionally shows a setup state when Supabase is not configured.

## Google sign-in setup

1. In Supabase, open **Authentication → Providers → Google**, enable Google, and enter the Google OAuth Client ID and Client Secret.
2. In Google Cloud Console, add the Supabase callback URL shown in the provider settings as an authorised redirect URI.
3. In Supabase **Authentication → URL Configuration**, add `http://localhost:3000/auth/callback` to the allowed redirect URLs for local development. Add the production callback URL before deploying.
4. Apply `supabase/migrations/202612270002_auth_profile_trigger.sql` after the calendar foundation migration. It creates a profile and default employee role for new Google users and backfills existing users.

The app uses Supabase's PKCE OAuth callback flow; Google client secrets remain in Supabase/Google configuration and are never stored in the frontend or repository.

## Architecture

- `src/app/` contains App Router routes and the validated calendar API.
- `src/modules/calendar/` contains calendar-specific types, schemas and UI.
- `src/lib/supabase/` isolates Supabase access.
- `supabase/migrations/` is the version-controlled database source of truth.

Google Calendar synchronization is not implemented in Phase 1. It should be added behind a separate service boundary after the native event system and permissions are stable.
