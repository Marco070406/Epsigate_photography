/** Dates of the booking calendar, handled as local "YYYY-MM-DD" text. */

const DAYS_IN_WEEK = 7;

export const WEEKDAYS = [
  { short: "lu", long: "lundi" },
  { short: "ma", long: "mardi" },
  { short: "me", long: "mercredi" },
  { short: "je", long: "jeudi" },
  { short: "ve", long: "vendredi" },
  { short: "sa", long: "samedi" },
  { short: "di", long: "dimanche" },
] as const;

export function toIso(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function fromIso(iso: string): Date {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function addDays(iso: string, days: number): string {
  const date = fromIso(iso);
  return toIso(new Date(date.getFullYear(), date.getMonth(), date.getDate() + days));
}

/** Same day in another month, or that month's last day when it is shorter. */
export function addMonths(iso: string, months: number): string {
  const date = fromIso(iso);
  const lastDay = new Date(date.getFullYear(), date.getMonth() + months + 1, 0);
  return toIso(
    new Date(lastDay.getFullYear(), lastDay.getMonth(), Math.min(date.getDate(), lastDay.getDate()))
  );
}

/** 0 for Monday … 6 for Sunday. */
export function weekdayIndex(iso: string): number {
  return (fromIso(iso).getDay() + DAYS_IN_WEEK - 1) % DAYS_IN_WEEK;
}

/** Weeks of the month holding `iso`, Monday first; null outside the month. */
export function monthWeeks(iso: string): (string | null)[][] {
  const first = `${iso.slice(0, 7)}-01`;
  const date = fromIso(first);
  const dayCount = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const offset = weekdayIndex(first);
  const weekCount = Math.ceil((offset + dayCount) / DAYS_IN_WEEK);
  return Array.from({ length: weekCount }, (_, week) =>
    Array.from({ length: DAYS_IN_WEEK }, (_, weekday) => {
      const day = week * DAYS_IN_WEEK + weekday - offset;
      return day >= 0 && day < dayCount ? addDays(first, day) : null;
    })
  );
}

export function formatDate(iso: string, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat("fr-FR", options).format(fromIso(iso));
}
