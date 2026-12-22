// Booking slots are offered in India Standard Time (UTC+05:30). Edit the hours here to change availability.
export const SLOT_HOURS = [10, 11, 12, 14, 15, 16, 17, 18, 19, 20];
export const BOOKING_DAYS_AHEAD = 45;

/** ISO instant for a calendar day (YYYY-MM-DD) and an IST hour. */
export function slotIso(day: string, hour: number): string {
  return `${day}T${String(hour).padStart(2, "0")}:00:00+05:30`;
}
