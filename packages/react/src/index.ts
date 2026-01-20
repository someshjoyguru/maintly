// Components
export { AutoYear, Copyright } from './AutoYear';
export type { AutoYearProps, CopyrightProps } from './AutoYear';

export { LastUpdated, Timestamp } from './LastUpdated';
export type { LastUpdatedProps, TimestampProps } from './LastUpdated';

export { EnvBanner, EnvGate, useEnvironment } from './EnvBanner';
export type { EnvBannerProps, EnvGateProps, UseEnvironmentResult } from './EnvBanner';

export { SEO, useSEO, getMetaTags } from './SEO';
export type { SEOProps, SEOData, SEOConfig } from './SEO';

// Re-export core utilities for convenience
export {
  autoYear,
  copyright,
  getCurrentYear,
  lastUpdated,
  relativeTime,
  getEnvironment,
  isDevelopment,
  isStaging,
  isProduction,
  isTest,
} from '@maintly/core';

// Re-export types
export type {
  Environment,
  EnvironmentBannerConfig,
  YearOptions,
  DateFormatOptions,
  MaintlyConfig,
} from '@maintly/core';
