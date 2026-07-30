const MONTHS = [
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
] as const;

/** Convierte "YYYY-MM" a "mmm YYYY" (ej. "2025-03" -> "mar 2025"). */
export function formatMonthYear(value: string): string {
  const [year, month] = value.split("-");
  const monthIndex = Number(month) - 1;
  const monthLabel = MONTHS[monthIndex] ?? month;
  return `${monthLabel} ${year}`;
}

export function formatDateRange(start: string, end: string | null): string {
  const startLabel = formatMonthYear(start);
  const endLabel = end ? formatMonthYear(end) : "Presente";
  return `${startLabel} — ${endLabel}`;
}
