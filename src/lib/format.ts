const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

/** Converts Latin digits in a number or string to Persian digits. */
export function toFa(value: number | string): string {
  return String(value).replace(/\d/g, (d) => FA_DIGITS[Number(d)] ?? d);
}

/** Gregorian year in Persian digits, no grouping separators. */
export function faYear(date: Date = new Date()): string {
  return toFa(date.getFullYear());
}
