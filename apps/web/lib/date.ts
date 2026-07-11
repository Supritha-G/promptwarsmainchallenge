// Local-time-safe ISO date helpers. Avoid `new Date('YYYY-MM-DD')`, which
// parses as UTC midnight and can shift a day in negative-offset timezones.
export function parseISODate(value: string | undefined): Date | undefined {
  if (!value) return undefined;
  const [year, month, day] = value.split('-').map(Number);
  if (!year || !month || !day) return undefined;
  return new Date(year, month - 1, day);
}

export function formatISODate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatDisplayDate(value: string, locale = 'en-IN'): string {
  const date = parseISODate(value);
  if (!date) return '';
  return date.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' });
}
