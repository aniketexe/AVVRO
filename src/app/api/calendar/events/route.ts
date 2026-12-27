import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { eventSchema } from "@/modules/calendar/schemas/event-schema";

export async function GET() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return NextResponse.json({ events: [], configured: false });
  const { data: user } = await supabase.auth.getUser();
  if (!user.user) return NextResponse.json({ error: "Authentication required.", configured: true }, { status: 401 });
  const { data, error } = await supabase.from("calendar_events").select("*").is("deleted_at", null).order("starts_at");
  if (error) {
    console.error("Calendar event query failed:", error);
    return NextResponse.json({ error: "Unable to load calendar events.", configured: true, details: process.env.NODE_ENV === "development" ? error.message : undefined }, { status: 500 });
  }
  return NextResponse.json({ events: data, configured: true });
}

export async function POST(request: Request) {
  const parsed = eventSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid event data.", issues: parsed.error.flatten() }, { status: 400 });
  const supabase = await createSupabaseServerClient();
  if (!supabase) return NextResponse.json({ error: "Supabase is not configured." }, { status: 503 });
  const { data: user } = await supabase.auth.getUser();
  if (!user.user) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  const { data, error } = await supabase.from("calendar_events").insert({ ...parsed.data, owner_id: user.user.id }).select().single();
  if (error) return NextResponse.json({ error: "Unable to create event." }, { status: 500 });
  return NextResponse.json({ event: data }, { status: 201 });
}
