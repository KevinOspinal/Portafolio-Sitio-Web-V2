import { DEFAULT_LOCALE, type Locale } from "@/types";

const MONTHS: Record<Locale, readonly string[]> = {
  es: [
    "ene",
    "feb",
    "mar",
    "abr",
    "may",
    "jun",
    "jul",
    "ago",
    "sep",
    "oct",
    "nov",
    "dic",
  ],
  en: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ],
};

const PRESENT: Record<Locale, string> = {
  es: "Presente",
  en: "Present",
};

/** Convierte "YYYY-MM" a "mmm YYYY" (ej. "2025-03" -> "mar 2025"). */
export function formatMonthYear(
  value: string,
  locale: Locale = DEFAULT_LOCALE,
): string {
  const [year, month] = value.split("-");
  const monthIndex = Number(month) - 1;
  const monthLabel = MONTHS[locale][monthIndex] ?? month;
  return `${monthLabel} ${year}`;
}

export function formatDateRange(
  start: string,
  end: string | null,
  locale: Locale = DEFAULT_LOCALE,
): string {
  const startLabel = formatMonthYear(start, locale);
  const endLabel = end ? formatMonthYear(end, locale) : PRESENT[locale];
  return `${startLabel} — ${endLabel}`;
}
