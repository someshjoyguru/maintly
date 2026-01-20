import type { Environment, EnvironmentBannerConfig, BannerStyle } from './types';
import { getEnvironment, getEnvironmentDisplayName } from './environment';

/**
 * Default banner styles per environment
 */
const DEFAULT_STYLES: Record<Environment, BannerStyle> = {
  development: {
    backgroundColor: '#10b981',
    color: '#ffffff',
    fontSize: '12px',
    padding: '4px 12px',
    zIndex: 9999,
  },
  staging: {
    backgroundColor: '#f59e0b',
    color: '#000000',
    fontSize: '12px',
    padding: '4px 12px',
    zIndex: 9999,
  },
  production: {
    backgroundColor: '#ef4444',
    color: '#ffffff',
    fontSize: '12px',
    padding: '4px 12px',
    zIndex: 9999,
  },
  test: {
    backgroundColor: '#8b5cf6',
    color: '#ffffff',
    fontSize: '12px',
    padding: '4px 12px',
    zIndex: 9999,
  },
};

/**
 * Get default banner config
 */
export function getDefaultBannerConfig(): Required<EnvironmentBannerConfig> {
  return {
    enabled: true,
    showIn: ['development', 'staging'],
    position: 'top',
    text: '',
    style: {},
  };
}

/**
 * Parse banner config from boolean or object
 */
export function parseBannerConfig(
  config?: boolean | EnvironmentBannerConfig
): EnvironmentBannerConfig {
  if (typeof config === 'boolean') {
    return { ...getDefaultBannerConfig(), enabled: config };
  }
  return { ...getDefaultBannerConfig(), ...config };
}

/**
 * Check if banner should be shown for current environment
 */
export function shouldShowBanner(config?: boolean | EnvironmentBannerConfig): boolean {
  const parsedConfig = parseBannerConfig(config);
  
  if (!parsedConfig.enabled) {
    return false;
  }

  const currentEnv = getEnvironment();
  const showIn = parsedConfig.showIn || ['development', 'staging'];
  
  return showIn.includes(currentEnv);
}

/**
 * Get banner text for current environment
 */
export function getBannerText(config?: boolean | EnvironmentBannerConfig): string {
  const parsedConfig = parseBannerConfig(config);
  
  if (parsedConfig.text) {
    return parsedConfig.text;
  }

  const env = getEnvironment();
  return `${getEnvironmentDisplayName(env)} Environment`;
}

/**
 * Get banner styles for current environment
 */
export function getBannerStyles(config?: boolean | EnvironmentBannerConfig): BannerStyle {
  const parsedConfig = parseBannerConfig(config);
  const env = getEnvironment();
  const defaultStyle = DEFAULT_STYLES[env];
  
  return {
    ...defaultStyle,
    ...parsedConfig.style,
  };
}

/**
 * Get CSS string for banner
 */
export function getBannerCSS(config?: boolean | EnvironmentBannerConfig): string {
  const parsedConfig = parseBannerConfig(config);
  const styles = getBannerStyles(config);
  
  const position = parsedConfig.position || 'top';
  const positionStyles = position === 'top'
    ? 'top: 0; left: 0; right: 0;'
    : 'bottom: 0; left: 0; right: 0;';

  return `
    position: fixed;
    ${positionStyles}
    background-color: ${styles.backgroundColor};
    color: ${styles.color};
    font-size: ${styles.fontSize};
    padding: ${styles.padding};
    z-index: ${styles.zIndex};
    text-align: center;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    font-weight: 500;
  `.trim().replace(/\s+/g, ' ');
}

/**
 * Generate banner HTML
 */
export function generateBannerHTML(config?: boolean | EnvironmentBannerConfig): string {
  if (!shouldShowBanner(config)) {
    return '';
  }

  const text = getBannerText(config);
  const css = getBannerCSS(config);

  return `<div data-maintly-banner style="${css}">${text}</div>`;
}

/**
 * Inject banner into DOM (browser only)
 */
export function injectBanner(config?: boolean | EnvironmentBannerConfig): void {
  if (typeof document === 'undefined') {
    return;
  }

  if (!shouldShowBanner(config)) {
    return;
  }

  // Remove existing banner if present
  const existing = document.querySelector('[data-maintly-banner]');
  if (existing) {
    existing.remove();
  }

  const html = generateBannerHTML(config);
  if (html) {
    document.body.insertAdjacentHTML('afterbegin', html);
  }
}

/**
 * Remove banner from DOM (browser only)
 */
export function removeBanner(): void {
  if (typeof document === 'undefined') {
    return;
  }

  const existing = document.querySelector('[data-maintly-banner]');
  if (existing) {
    existing.remove();
  }
}
