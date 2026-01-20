/**
 * Browser-specific utilities for Maintly
 * This module contains functions that work in the browser environment
 */

// Re-export browser-safe utilities
export {
  getCurrentYear,
  autoYear,
  copyright,
  isNewYear,
} from './year';

export {
  detectEnvironment,
  getEnvironment,
  isDevelopment,
  isStaging,
  isProduction,
  isTest,
  isNonProduction,
  getEnvironmentDisplayName,
} from './environment';

export {
  formatDate,
  getCurrentDate,
  lastUpdated,
  relativeTime,
} from './timestamp';

export {
  shouldShowBanner,
  getBannerText,
  getBannerStyles,
  getBannerCSS,
  generateBannerHTML,
  injectBanner,
  removeBanner,
} from './banner';

export {
  generateTitle,
  generateMetaTags,
  createSEOData,
  injectMetaTags,
} from './seo';

export type {
  MaintlyConfig,
  Environment,
  EnvironmentBannerConfig,
  BannerStyle,
  SEOConfig,
  YearOptions,
} from './types';

export type { SEOData } from './seo';

/**
 * Initialize Maintly in the browser
 * Automatically applies configured features
 */
export function init(config?: {
  banner?: boolean;
  autoYear?: boolean;
  lastUpdated?: boolean;
}): void {
  if (typeof document === 'undefined') {
    return;
  }

  const { banner = true, autoYear: enableAutoYear = true, lastUpdated: enableLastUpdated = true } = config || {};

  // Inject environment banner
  if (banner) {
    const { injectBanner } = require('./banner');
    injectBanner(true);
  }

  // Auto-update year elements
  if (enableAutoYear) {
    const yearElements = document.querySelectorAll('[data-maintly="year"], [data-auto="year"]');
    const { autoYear: getYear } = require('./year');
    
    yearElements.forEach((el) => {
      const startYear = el.getAttribute('data-start-year');
      el.textContent = getYear(startYear ? { startYear: parseInt(startYear, 10) } : undefined);
    });
  }

  // Auto-update last updated elements
  if (enableLastUpdated) {
    const timestampElements = document.querySelectorAll('[data-maintly="last-updated"], [data-auto="last-updated"]');
    const { lastUpdated: getLastUpdated } = require('./timestamp');
    
    timestampElements.forEach((el) => {
      const format = el.getAttribute('data-format') || undefined;
      const date = el.getAttribute('data-date') || undefined;
      el.textContent = getLastUpdated(date, { format });
    });
  }
}

/**
 * Auto-initialize when DOM is ready
 */
export function autoInit(): void {
  if (typeof document === 'undefined') {
    return;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => init());
  } else {
    init();
  }
}
