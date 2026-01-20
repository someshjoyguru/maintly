import type { DateFormatOptions, LastUpdatedConfig } from './types';

/**
 * Simple date formatting tokens
 */
const FORMAT_TOKENS: Record<string, (date: Date, locale?: string) => string> = {
  'YYYY': (d) => String(d.getFullYear()),
  'YY': (d) => String(d.getFullYear()).slice(-2),
  'MM': (d) => String(d.getMonth() + 1).padStart(2, '0'),
  'M': (d) => String(d.getMonth() + 1),
  'DD': (d) => String(d.getDate()).padStart(2, '0'),
  'D': (d) => String(d.getDate()),
  'HH': (d) => String(d.getHours()).padStart(2, '0'),
  'H': (d) => String(d.getHours()),
  'mm': (d) => String(d.getMinutes()).padStart(2, '0'),
  'm': (d) => String(d.getMinutes()),
  'ss': (d) => String(d.getSeconds()).padStart(2, '0'),
  's': (d) => String(d.getSeconds()),
  'MMMM': (d, locale = 'en-US') => d.toLocaleDateString(locale, { month: 'long' }),
  'MMM': (d, locale = 'en-US') => d.toLocaleDateString(locale, { month: 'short' }),
  'dddd': (d, locale = 'en-US') => d.toLocaleDateString(locale, { weekday: 'long' }),
  'ddd': (d, locale = 'en-US') => d.toLocaleDateString(locale, { weekday: 'short' }),
};

/**
 * Format a date using a format string
 * @param date - Date to format
 * @param format - Format string (e.g., 'YYYY-MM-DD')
 * @param locale - Locale for month/day names
 * @returns Formatted date string
 */
export function formatDate(
  date: Date,
  format: string = 'YYYY-MM-DD',
  locale: string = 'en-US'
): string {
  let result = format;

  // Sort tokens by length (longest first) to avoid partial replacements
  const sortedTokens = Object.keys(FORMAT_TOKENS).sort((a, b) => b.length - a.length);

  for (const token of sortedTokens) {
    if (result.includes(token)) {
      result = result.replace(new RegExp(token, 'g'), FORMAT_TOKENS[token](date, locale));
    }
  }

  return result;
}

/**
 * Get the current date/time
 * @param timezone - Optional timezone
 * @returns Current date
 */
export function getCurrentDate(timezone?: string): Date {
  const now = new Date();
  
  if (timezone) {
    // Convert to specified timezone
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    
    const parts = formatter.formatToParts(now);
    const values: Record<string, string> = {};
    
    for (const part of parts) {
      values[part.type] = part.value;
    }
    
    return new Date(
      Number(values.year),
      Number(values.month) - 1,
      Number(values.day),
      Number(values.hour),
      Number(values.minute),
      Number(values.second)
    );
  }
  
  return now;
}

/**
 * Get a formatted "last updated" timestamp
 * @param date - Date to format (defaults to now)
 * @param options - Formatting options
 * @returns Formatted timestamp string
 */
export function lastUpdated(
  date?: Date | string | number,
  options?: DateFormatOptions
): string {
  const { format = 'MMMM D, YYYY', timezone, locale = 'en-US' } = options || {};
  
  let dateObj: Date;
  
  if (!date) {
    dateObj = getCurrentDate(timezone);
  } else if (date instanceof Date) {
    dateObj = date;
  } else if (typeof date === 'string' || typeof date === 'number') {
    dateObj = new Date(date);
  } else {
    dateObj = new Date();
  }

  return formatDate(dateObj, format, locale);
}

/**
 * Get a relative time string (e.g., "2 days ago")
 * @param date - Date to compare
 * @param locale - Locale for formatting
 * @returns Relative time string
 */
export function relativeTime(
  date: Date | string | number,
  locale: string = 'en-US'
): string {
  const dateObj = date instanceof Date ? date : new Date(date);
  const now = new Date();
  const diffMs = now.getTime() - dateObj.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffWeeks = Math.floor(diffDays / 7);
  const diffMonths = Math.floor(diffDays / 30);
  const diffYears = Math.floor(diffDays / 365);

  // Use Intl.RelativeTimeFormat if available
  if (typeof Intl !== 'undefined' && Intl.RelativeTimeFormat) {
    const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });

    if (diffYears > 0) return rtf.format(-diffYears, 'year');
    if (diffMonths > 0) return rtf.format(-diffMonths, 'month');
    if (diffWeeks > 0) return rtf.format(-diffWeeks, 'week');
    if (diffDays > 0) return rtf.format(-diffDays, 'day');
    if (diffHours > 0) return rtf.format(-diffHours, 'hour');
    if (diffMins > 0) return rtf.format(-diffMins, 'minute');
    return rtf.format(-diffSecs, 'second');
  }

  // Fallback for environments without Intl.RelativeTimeFormat
  if (diffYears > 0) return `${diffYears} year${diffYears > 1 ? 's' : ''} ago`;
  if (diffMonths > 0) return `${diffMonths} month${diffMonths > 1 ? 's' : ''} ago`;
  if (diffWeeks > 0) return `${diffWeeks} week${diffWeeks > 1 ? 's' : ''} ago`;
  if (diffDays > 0) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  if (diffHours > 0) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  if (diffMins > 0) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
  return 'just now';
}

/**
 * Get last updated config with defaults
 */
export function getLastUpdatedConfig(config?: boolean | LastUpdatedConfig): LastUpdatedConfig {
  if (typeof config === 'boolean') {
    return { enabled: config };
  }
  
  return {
    enabled: true,
    scope: 'site',
    format: 'MMMM D, YYYY',
    includeTime: false,
    ...config,
  };
}

/**
 * Create a formatted timestamp string based on config
 */
export function createTimestamp(
  date?: Date | string | number,
  config?: LastUpdatedConfig
): string {
  const { format = 'MMMM D, YYYY', includeTime = false } = config || {};
  
  let finalFormat = format;
  if (includeTime && !format.includes('H') && !format.includes('h')) {
    finalFormat = `${format} HH:mm`;
  }
  
  return lastUpdated(date, { format: finalFormat });
}
