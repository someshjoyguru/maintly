import type { YearOptions } from './types';

/**
 * Get the current year
 * @returns Current year as a number
 */
export function getCurrentYear(): number {
  return new Date().getFullYear();
}

/**
 * Get the current year as a string, optionally with a range
 * @param options - Year formatting options
 * @returns Year string (e.g., "2024" or "2020-2024")
 */
export function autoYear(options?: YearOptions): string {
  const currentYear = getCurrentYear();
  const { startYear, showRange = true } = options || {};

  if (startYear && showRange && startYear < currentYear) {
    return `${startYear}-${currentYear}`;
  }

  return String(currentYear);
}

/**
 * Get copyright text with auto-updating year
 * @param holder - Copyright holder name
 * @param options - Year options
 * @returns Full copyright string
 */
export function copyright(holder: string, options?: YearOptions): string {
  return `© ${autoYear(options)} ${holder}`;
}

/**
 * Check if we're in a new year compared to a stored year
 * @param storedYear - Previously stored year
 * @returns True if current year is different from stored
 */
export function isNewYear(storedYear: number): boolean {
  return getCurrentYear() !== storedYear;
}
