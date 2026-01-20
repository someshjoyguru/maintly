import type { Plugin, ResolvedConfig } from 'vite';
import {
  autoYear,
  lastUpdated,
  generateBannerHTML,
  getEnvironment,
  loadConfigSync,
} from '@maintly/core';
import type { MaintlyConfig, EnvironmentBannerConfig, YearOptions } from '@maintly/core';

export interface MaintlyPluginOptions extends MaintlyConfig {
  /**
   * Inject the environment banner into HTML
   * @default true in development
   */
  injectBanner?: boolean;

  /**
   * Define replacements for HTML files
   */
  htmlReplacements?: Record<string, string>;
}

/**
 * Vite plugin for Maintly
 * Automatically handles year updates, timestamps, and environment banners
 *
 * @example
 * ```ts
 * // vite.config.ts
 * import { defineConfig } from 'vite';
 * import maintly from '@maintly/vite-plugin';
 *
 * export default defineConfig({
 *   plugins: [
 *     maintly({
 *       environmentBanner: true,
 *     }),
 *   ],
 * });
 * ```
 */
export default function maintlyPlugin(options: MaintlyPluginOptions = {}): Plugin {
  let config: ResolvedConfig;
  let isDev = false;

  // Merge with file config if available
  const mergedOptions: MaintlyPluginOptions = {
    ...loadConfigSync(process.cwd()),
    ...options,
  };

  return {
    name: 'vite-plugin-maintly',

    configResolved(resolvedConfig) {
      config = resolvedConfig;
      isDev = config.mode === 'development';
    },

    // Transform HTML files
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        let result = html;

        // Replace year placeholders
        const yearPatterns = [
          /\{\{maintly\.year\}\}/g,
          /\{\{year\}\}/g,
          /%MAINTLY_YEAR%/g,
        ];

        const yearOptions: YearOptions = {};
        for (const pattern of yearPatterns) {
          result = result.replace(pattern, autoYear(yearOptions));
        }

        // Replace timestamp placeholders
        const timestampPatterns = [
          /\{\{maintly\.timestamp\}\}/g,
          /\{\{lastUpdated\}\}/g,
          /%MAINTLY_TIMESTAMP%/g,
        ];

        const timestamp = lastUpdated(undefined, {
          format: mergedOptions.dateFormat,
        });

        for (const pattern of timestampPatterns) {
          result = result.replace(pattern, timestamp);
        }

        // Replace environment placeholders
        const envPatterns = [
          /\{\{maintly\.env\}\}/g,
          /\{\{environment\}\}/g,
          /%MAINTLY_ENV%/g,
        ];

        const env = getEnvironment();
        for (const pattern of envPatterns) {
          result = result.replace(pattern, env);
        }

        // Apply custom replacements
        if (mergedOptions.htmlReplacements) {
          for (const [key, value] of Object.entries(mergedOptions.htmlReplacements)) {
            result = result.replace(new RegExp(key, 'g'), value);
          }
        }

        // Inject environment banner
        const shouldInjectBanner = mergedOptions.injectBanner ?? isDev;
        if (shouldInjectBanner && mergedOptions.environmentBanner) {
          const bannerConfig = typeof mergedOptions.environmentBanner === 'boolean'
            ? { enabled: true }
            : mergedOptions.environmentBanner;

          const bannerHtml = generateBannerHTML(bannerConfig as EnvironmentBannerConfig);
          if (bannerHtml) {
            // Inject after opening body tag
            result = result.replace(
              /<body([^>]*)>/i,
              `<body$1>\n${bannerHtml}`
            );
          }
        }

        return result;
      },
    },

    // Provide virtual modules
    resolveId(id) {
      if (id === 'virtual:maintly') {
        return '\0virtual:maintly';
      }
      return null;
    },

    load(id) {
      if (id === '\0virtual:maintly') {
        const year = autoYear();
        const timestamp = lastUpdated(undefined, {
          format: mergedOptions.dateFormat,
        });
        const env = getEnvironment();

        return `
          export const year = "${year}";
          export const timestamp = "${timestamp}";
          export const environment = "${env}";
          export const isDevelopment = ${env === 'development'};
          export const isStaging = ${env === 'staging'};
          export const isProduction = ${env === 'production'};
          export const buildTime = "${new Date().toISOString()}";
        `;
      }
      return null;
    },

    // Define global constants
    config() {
      const year = autoYear();
      const timestamp = lastUpdated(undefined, {
        format: mergedOptions.dateFormat,
      });
      const env = getEnvironment();

      return {
        define: {
          __MAINTLY_YEAR__: JSON.stringify(year),
          __MAINTLY_TIMESTAMP__: JSON.stringify(timestamp),
          __MAINTLY_ENV__: JSON.stringify(env),
          __MAINTLY_BUILD_TIME__: JSON.stringify(new Date().toISOString()),
        },
      };
    },
  };
}

// Named export for explicit imports
export { maintlyPlugin };
