export type CalendarView = "month" | "week" | "day" | "agenda";
export type EventVisibility = "company" | "private" | "participants";

export type CalendarEvent = {
  id: string;
  title: string;
  description: string | null;
  starts_at: string;
  ends_at: string;
  all_day: boolean;
  category_id: string | null;
  location: string | null;
  visibility: EventVisibility;
};
