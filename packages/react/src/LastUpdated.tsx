import React from 'react';
import { lastUpdated as getLastUpdated, relativeTime as getRelativeTime } from '@maintly/core';
import type { DateFormatOptions } from '@maintly/core';

export interface LastUpdatedProps extends DateFormatOptions {
  /**
   * Date to display (defaults to current date)
   */
  date?: Date | string | number;

  /**
   * HTML element to render
   * @default 'time'
   */
  as?: keyof JSX.IntrinsicElements;

  /**
   * Use relative time (e.g., "2 days ago")
   * @default false
   */
  relative?: boolean;

  /**
   * Prefix text before the date
   */
  prefix?: string;

  /**
   * Additional CSS class name
   */
  className?: string;

  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;

  /**
   * Additional HTML attributes
   */
  [key: string]: unknown;
}

/**
 * LastUpdated Component
 * Displays a formatted "last updated" timestamp
 *
 * @example
 * ```tsx
 * <LastUpdated /> // "January 15, 2024"
 * <LastUpdated format="YYYY-MM-DD" /> // "2024-01-15"
 * <LastUpdated relative /> // "2 days ago"
 * <LastUpdated prefix="Last updated: " /> // "Last updated: January 15, 2024"
 * ```
 */
export function LastUpdated({
  date,
  as: Component = 'time',
  format = 'MMMM D, YYYY',
  timezone,
  locale,
  relative = false,
  prefix = '',
  className,
  style,
  ...props
}: LastUpdatedProps): React.ReactElement {
  const dateObj = date ? (date instanceof Date ? date : new Date(date)) : new Date();
  
  const displayText = relative
    ? getRelativeTime(dateObj, locale)
    : getLastUpdated(date, { format, timezone, locale });

  const isoDate = dateObj.toISOString();

  return React.createElement(
    Component,
    {
      className,
      style,
      dateTime: Component === 'time' ? isoDate : undefined,
      'data-maintly': 'last-updated',
      ...props,
    },
    prefix + displayText
  );
}

export interface TimestampProps extends DateFormatOptions {
  /**
   * Date to display
   */
  date: Date | string | number;

  /**
   * HTML element to render
   * @default 'time'
   */
  as?: keyof JSX.IntrinsicElements;

  /**
   * Additional CSS class name
   */
  className?: string;

  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
}

/**
 * Timestamp Component
 * Displays a formatted date/time
 *
 * @example
 * ```tsx
 * <Timestamp date="2024-01-15" format="MMMM D, YYYY" />
 * ```
 */
export function Timestamp({
  date,
  as: Component = 'time',
  format = 'MMMM D, YYYY',
  timezone,
  locale,
  className,
  style,
  ...props
}: TimestampProps): React.ReactElement {
  const dateObj = date instanceof Date ? date : new Date(date);
  const displayText = getLastUpdated(date, { format, timezone, locale });
  const isoDate = dateObj.toISOString();

  return React.createElement(
    Component,
    {
      className,
      style,
      dateTime: Component === 'time' ? isoDate : undefined,
      'data-maintly': 'timestamp',
      ...props,
    },
    displayText
  );
}
