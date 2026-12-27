grant usage on schema public to authenticated;

grant select on public.profiles to authenticated;
grant select on public.user_roles to authenticated;
grant select on public.calendar_categories to authenticated;
grant select, insert, update on public.calendar_events to authenticated;
grant select, insert, update, delete on public.calendar_event_participants to authenticated;
grant select, insert, update, delete on public.calendar_reminders to authenticated;
grant select, insert, update on public.notifications to authenticated;
grant select, insert on public.audit_logs to authenticated;
grant select on public.company_settings to authenticated;
