# AAVRO ACTIVITY HUB — AGENT DEVELOPMENT INSTRUCTIONS

## 1. PROJECT OVERVIEW

Project name: AAVRO Activity Hub

AAVRO Activity Hub is an internal company management platform.

The long-term platform will contain:

1. Calendar Management
2. Production Management
3. Task & Responsibility Management
4. Employee Management
5. Attendance Management
6. Financial Management
7. Salary & Payroll Management
8. Notifications and Reports

### Current development priority

**PHASE 1: CALENDAR APPLICATION**

Build the Calendar module first.

The calendar must be a fully functional, independently usable application. The architecture must support the addition of all other modules later without requiring a major rewrite.

Do not attempt to implement the entire platform during Phase 1.

---

## 2. TECHNOLOGY STACK

Use the following technologies:

- Next.js with App Router
- TypeScript with strict mode enabled
- Tailwind CSS
- shadcn/ui
- Supabase
- PostgreSQL
- Supabase Authentication
- Supabase Storage when required
- React Hook Form
- Zod
- Lucide React icons
- Recharts when charts are needed

Use stable versions and compatible dependencies.

Do not introduce additional libraries without a clear technical reason.

---

## 3. GENERAL DEVELOPMENT RULES

1. Always inspect the existing codebase before making changes.
2. Read this AGENTS.md before starting a task.
3. Never overwrite working functionality unnecessarily.
4. Never delete files without understanding their purpose.
5. Follow the existing architecture and naming conventions.
6. Use TypeScript strictly. Avoid `any` unless absolutely necessary and documented.
7. Build reusable and maintainable components.
8. Keep modules logically separated.
9. Use server-side validation for all important operations.
10. Use Zod for input validation.
11. Include loading, error, empty and success states.
12. Handle unexpected errors gracefully.
13. Write meaningful comments only where necessary.
14. Do not leave unfinished placeholder implementations in production workflows.
15. Do not claim functionality is complete unless it has been implemented and tested.
16. Do not introduce duplicate sources of truth.
17. Update documentation whenever important architecture or database decisions change.

---

## 4. ARCHITECTURE RULES

Use a **modular monolith architecture**.

The application should have clear boundaries between modules.

Suggested future modules:

- `calendar`
- `productions`
- `tasks`
- `employees`
- `attendance`
- `finance`
- `payroll`
- `notifications`

Each module should have its own components, services, schemas and types where appropriate.

Shared functionality should live in reusable shared directories.

### Important principles

- PostgreSQL is the source of truth for AAVRO business records.
- Business logic must not be unnecessarily duplicated between modules.
- Calendar events should have one central event system.
- Future production, task and leave records should link to calendar events rather than creating separate calendar systems.
- External services must be isolated behind service layers.
- Keep future integrations possible without implementing them prematurely.

---

## 5. PHASE 1 — CALENDAR DEVELOPMENT RULES

The Calendar module is the first fully functional module.

It must support:

- Monthly calendar view
- Weekly calendar view
- Daily calendar view
- Agenda view
- Event creation
- Event editing
- Event deletion
- Event duplication
- Event categories
- Event filtering
- Event search
- Participants
- Reminders
- All-day events
- Recurring events
- Event visibility and permissions

### Event categories

Initially support:

- Company Meeting
- Personal Meeting
- Production
- Shoot
- Editing
- Deadline
- Leave
- Holiday
- Other

Categories and their colours should be centrally configurable.

### Calendar architecture

- Use one central `calendar_events` table.
- Support both company and personal events.
- Keep event ownership and visibility explicit.
- Use timezone-aware timestamps.
- Handle all-day events separately from timed events.
- Handle recurring events carefully, including editing or deleting individual occurrences where supported.
- Prevent duplicate event creation.
- Maintain audit history for important changes.

### Future module connections

Design the calendar so that future modules can create or link events.

Examples:

- Production schedules create calendar events.
- Task deadlines appear on the calendar.
- Employee leave appears on the calendar.
- Company meetings appear on the calendar.

Do not implement these integrations until their respective modules are developed.

---

## 6. GOOGLE CALENDAR INTEGRATION

Google Calendar will eventually provide two-way synchronization.

AAVRO's native calendar remains the primary interface and source of truth for company business records.

Future integration should support:

- Shared company Google Calendars
- Individual employee Google Calendar connections
- Google OAuth
- AAVRO-to-Google synchronization
- Google-to-AAVRO synchronization
- Event ownership rules
- Synchronization status
- Conflict detection
- Retry handling
- Sync history

### Security requirements

- Never expose Google OAuth secrets in frontend code.
- Never expose refresh tokens to browser clients.
- Encrypt stored tokens.
- Request only necessary OAuth scopes.
- Validate webhook notifications.
- Use idempotent synchronization operations.
- Handle expired sync tokens and failed jobs.
- Do not allow external changes to silently bypass AAVRO permissions or approvals.

Keep Google Calendar integration separate from the core calendar event system.

Do not build a fake integration or pretend synchronization works without configured credentials.

---

## 7. DATABASE RULES

Use Supabase PostgreSQL.

All database changes must be made through version-controlled migrations.

### General database standards

- Use UUID primary keys.
- Use foreign key constraints.
- Use appropriate indexes.
- Use `created_at` and `updated_at` timestamps where appropriate.
- Use timezone-aware timestamps.
- Use unique constraints where required.
- Use soft deletion where appropriate.
- Maintain referential integrity.
- Avoid unnecessary duplicate fields.
- Document important schema decisions.

### Initial calendar tables

- `profiles`
- `user_roles`
- `calendar_events`
- `calendar_event_participants`
- `calendar_categories`
- `calendar_reminders`
- `notifications`
- `audit_logs`
- `company_settings`

Add future Google synchronization tables only when the integration is implemented.

### Future database groups

Keep the architecture ready for:

- Productions
- Production teams
- Tasks and task assignments
- Employees and departments
- Attendance and leave
- Budgets and expenses
- Invoices and payments
- Salary and payroll

Do not create unnecessary tables for features that have not been implemented.

---

## 8. AUTHENTICATION AND SECURITY

Use Supabase Authentication.

Initial roles:

- Founder
- Manager
- Employee

Future roles may include:

- HR
- Accounts

### Security requirements

1. Implement permissions at the database level using Supabase Row Level Security.
2. Never rely exclusively on frontend permission checks.
3. Validate user identity on the server.
4. Protect private personal events.
5. Restrict company event modifications according to role.
6. Prevent unauthorised access to other employees' private information.
7. Keep secrets in environment variables or secure server-side secret storage.
8. Never commit `.env` files containing real credentials.
9. Provide a safe `.env.example` file.
10. Record important changes in audit logs.

Do not expose sensitive salary, personal or financial data through public queries.

---

## 9. USER INTERFACE RULES

AAVRO should have a consistent, professional SaaS interface.

### Design principles

- Clean and modern.
- Minimal and professional.
- Consistent spacing and typography.
- Clear visual hierarchy.
- Responsive layouts.
- Accessible components.
- Subtle transitions.
- Consistent iconography.
- Avoid excessive animations and decorative effects.

### Application navigation

Prepare navigation for:

- Overview
- Calendar
- Productions
- Tasks & Activities
- Team & Employees
- Attendance
- Finance
- Salary & Payroll
- Settings

During Phase 1:

- Calendar must be functional.
- Overview may contain a simple dashboard placeholder.
- Other modules should be marked Coming Soon.
- Do not create fake data or fake workflows for future modules.

---

## 10. CODE QUALITY AND TESTING

Before considering a feature complete:

1. Run the relevant lint checks.
2. Run TypeScript checks.
3. Run relevant automated tests.
4. Test important user workflows.
5. Test permissions.
6. Test error and empty states.
7. Check responsive layouts.
8. Review database migrations.
9. Fix issues before declaring completion.

Do not ignore warnings or errors without explaining why.

Never disable TypeScript, linting or security checks just to make a build pass.

---

## 11. GIT AND GITHUB RULES

GitHub is the single source of truth for the project.

### Branch strategy

- `main` — stable application
- `develop` — integration branch, if needed
- `feature/*` — new features
- `fix/*` — bug fixes

### Rules

1. Never commit directly to `main`.
2. Never force-push.
3. Never overwrite unrelated user changes.
4. Never delete existing branches without permission.
5. Create a feature branch for significant work.
6. Use focused, descriptive commits.
7. Run relevant tests before committing.
8. Never commit secrets or credentials.
9. Explain database migrations before publishing them.
10. Push completed feature branches only after approval.
11. Keep the stable branch working.

### Commit examples

- `feat: create calendar application shell`
- `feat: implement monthly calendar view`
- `feat: add calendar event management`
- `feat: implement event permissions`
- `fix: correct recurring event handling`

Do not automatically publish incomplete work.

---

## 12. AI AGENT WORKFLOW

For every development task, follow this workflow:

### Step 1 — Inspect

- Inspect the repository.
- Read this AGENTS.md.
- Check the current branch.
- Check the Git working tree.
- Identify relevant existing files.

### Step 2 — Plan

Before making significant changes, explain:

- What will be implemented.
- Which files will change.
- Which database tables are affected.
- Whether migrations are needed.
- Any dependencies or risks.

### Step 3 — Implement

- Work incrementally.
- Follow the existing architecture.
- Preserve working functionality.
- Avoid unnecessary refactoring.
- Keep changes focused.

### Step 4 — Verify

- Run linting.
- Run TypeScript checks.
- Run tests.
- Fix errors.
- Review the final changes.

### Step 5 — Document

Update relevant documentation.

### Step 6 — Report

Provide a summary containing:

- Features implemented.
- Files changed.
- Database changes.
- Tests performed.
- Remaining issues.
- Suggested next development task.

### Step 7 — Wait for approval

Do not push to the stable branch or publish changes without explicit approval.

---

## 13. DEVELOPMENT PRIORITIES

Follow this order unless explicitly instructed otherwise:

### Phase 1 — Calendar
- Application foundation
- Authentication
- Dashboard shell
- Native calendar UI
- Event management
- Categories and filters
- Permissions
- Database integration
- Testing

### Phase 2 — Tasks
- Independent tasks
- Production-linked tasks
- Assignment and collaboration
- Review and approval workflows

### Phase 3 — Productions
- Production creation
- Production stages
- Production teams
- Shoot schedules
- Deliverables

### Phase 4 — Google Calendar
- OAuth connections
- Shared calendars
- Personal calendars
- Two-way synchronization
- Conflict handling

### Phase 5 — HR and Attendance
- Employee management
- Attendance
- Leave
- Manual and authorised automated capture

### Phase 6 — Finance and Payroll
- Project budgets
- Expenses
- Revenue
- Profitability
- Salary and payroll

### Phase 7 — Integration and refinement
- Unified dashboard
- Notifications
- Reports
- Cross-module workflows
- Performance and security review

---

## 14. MOST IMPORTANT INSTRUCTION

Build AAVRO incrementally.

**The current priority is the Calendar application, not the entire ERP.**

Do not prematurely implement future modules.

Do not sacrifice code quality for speed.

Do not replace working code unnecessarily.

Every feature must be functional, secure, maintainable and properly integrated.

The objective is to build a strong foundation that can grow into the complete AAVRO Activity Hub over time.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
