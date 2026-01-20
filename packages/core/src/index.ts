// Types
export type {
  MaintlyConfig,
  EnvironmentBannerConfig,
  BannerStyle,
  LastUpdatedConfig,
  SEOConfig,
  EnvironmentConfig,
  Environment,
  DateFormatOptions,
  YearOptions,
} from './types';

// Year utilities
export {
  getCurrentYear,
  autoYear,
  copyright,
  isNewYear,
} from './year';

// Environment utilities
export {
  detectEnvironment,
  getEnvironment,
  isDevelopment,
  isStaging,
  isProduction,
  isTest,
  isNonProduction,
  clearEnvironmentCache,
  getEnvironmentDisplayName,
} from './environment';

// Timestamp utilities
export {
  formatDate,
  getCurrentDate,
  lastUpdated,
  relativeTime,
  getLastUpdatedConfig,
  createTimestamp,
} from './timestamp';

// Banner utilities
export {
  shouldShowBanner,
  getBannerText,
  getBannerStyles,
  getBannerCSS,
  generateBannerHTML,
  injectBanner,
  removeBanner,
  getDefaultBannerConfig,
  parseBannerConfig,
} from './banner';

// SEO utilities
export type { SEOData } from './seo';
export {
  generateTitle,
  generateMetaTags,
  createSEOData,
  injectMetaTags,
  getDefaultSEOConfig,
  parseSEOConfig,
} from './seo';

// Config utilities
export {
  getDefaultConfig,
  loadConfig,
  loadConfigSync,
  mergeConfig,
  validateConfig,
  defineConfig,
} from './config';
