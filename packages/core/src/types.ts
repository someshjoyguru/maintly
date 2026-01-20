/**
 * Maintly Configuration Types
 */

export interface MaintlyConfig {
  /**
   * Enable environment banner injection
   * @default false
   */
  environmentBanner?: boolean | EnvironmentBannerConfig;

  /**
   * Enable last updated timestamp tracking
   * @default false
   */
  lastUpdated?: boolean | LastUpdatedConfig;

  /**
   * SEO automation configuration
   * @default false
   */
  seo?: boolean | SEOConfig;

  /**
   * Custom environment detection
   */
  environment?: EnvironmentConfig;

  /**
   * Timezone for date operations
   * @default 'UTC'
   */
  timezone?: string;

  /**
   * Date format for timestamps
   * @default 'YYYY-MM-DD'
   */
  dateFormat?: string;

  /**
   * Enable debug logging (only in development)
   * @default false
   */
  debug?: boolean;
}

export interface EnvironmentBannerConfig {
  /**
   * Enable/disable the banner
   * @default true
   */
  enabled?: boolean;

  /**
   * Show banner in these environments
   * @default ['development', 'staging']
   */
  showIn?: Environment[];

  /**
   * Banner position
   * @default 'top'
   */
  position?: 'top' | 'bottom';

  /**
   * Custom banner text (uses environment name by default)
   */
  text?: string;

  /**
   * Custom styles for the banner
   */
  style?: BannerStyle;
}

export interface BannerStyle {
  backgroundColor?: string;
  color?: string;
  fontSize?: string;
  padding?: string;
  zIndex?: number;
}

export interface LastUpdatedConfig {
  /**
   * Enable/disable last updated tracking
   * @default true
   */
  enabled?: boolean;

  /**
   * Track at page level or site level
   * @default 'site'
   */
  scope?: 'page' | 'site';

  /**
   * Date format for display
   * @default 'MMMM D, YYYY'
   */
  format?: string;

  /**
   * Include time in the timestamp
   * @default false
   */
  includeTime?: boolean;
}

export interface SEOConfig {
  /**
   * Enable SEO automation
   * @default true
   */
  enabled?: boolean;

  /**
   * Default page title
   */
  defaultTitle?: string;

  /**
   * Title template (use %s for page title)
   * @default '%s | Site Name'
   */
  titleTemplate?: string;

  /**
   * Default meta description
   */
  defaultDescription?: string;

  /**
   * Default Open Graph image URL
   */
  defaultOgImage?: string;

  /**
   * Site name for OG tags
   */
  siteName?: string;

  /**
   * Twitter handle (without @)
   */
  twitterHandle?: string;
}

export interface EnvironmentConfig {
  /**
   * Force a specific environment
   */
  force?: Environment;

  /**
   * Custom detection function
   */
  detect?: () => Environment;

  /**
   * Environment variable name to check
   * @default 'NODE_ENV'
   */
  envVar?: string;
}

export type Environment = 'development' | 'staging' | 'production' | 'test';

export interface DateFormatOptions {
  format?: string;
  timezone?: string;
  locale?: string;
}

export interface YearOptions {
  /**
   * Start year for copyright range (e.g., "2020-2024")
   */
  startYear?: number;

  /**
   * Show range format if start year differs from current
   * @default true
   */
  showRange?: boolean;
}
