import { CalendarWorkspace } from "@/modules/calendar/components/calendar-workspace";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function CalendarPage() {
  const supabase = await createSupabaseServerClient();
  if (supabase) {
    const { data: user } = await supabase.auth.getUser();
    if (!user.user) redirect("/login?next=/calendar");
  }
  return <CalendarWorkspace />;
}
