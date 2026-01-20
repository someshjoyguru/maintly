import React from 'react';
import { autoYear as getAutoYear, copyright as getCopyright } from '@maintly/core';
import type { YearOptions } from '@maintly/core';

export interface AutoYearProps extends YearOptions {
  /**
   * HTML element to render
   * @default 'span'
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

  /**
   * Additional HTML attributes
   */
  [key: string]: unknown;
}

/**
 * AutoYear Component
 * Automatically displays the current year, with optional range from start year
 *
 * @example
 * ```tsx
 * <AutoYear /> // "2024"
 * <AutoYear startYear={2020} /> // "2020-2024"
 * ```
 */
export function AutoYear({
  as: Component = 'span',
  startYear,
  showRange = true,
  className,
  style,
  ...props
}: AutoYearProps): React.ReactElement {
  const year = getAutoYear({ startYear, showRange });

  return React.createElement(
    Component,
    {
      className,
      style,
      'data-maintly': 'year',
      ...props,
    },
    year
  );
}

export interface CopyrightProps extends YearOptions {
  /**
   * Copyright holder name
   */
  holder: string;

  /**
   * HTML element to render
   * @default 'span'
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

  /**
   * Additional HTML attributes
   */
  [key: string]: unknown;
}

/**
 * Copyright Component
 * Displays a full copyright notice with auto-updating year
 *
 * @example
 * ```tsx
 * <Copyright holder="Acme Inc" /> // "© 2024 Acme Inc"
 * <Copyright holder="Acme Inc" startYear={2020} /> // "© 2020-2024 Acme Inc"
 * ```
 */
export function Copyright({
  holder,
  as: Component = 'span',
  startYear,
  showRange = true,
  className,
  style,
  ...props
}: CopyrightProps): React.ReactElement {
  const copyrightText = getCopyright(holder, { startYear, showRange });

  return React.createElement(
    Component,
    {
      className,
      style,
      'data-maintly': 'copyright',
      ...props,
    },
    copyrightText
  );
}
