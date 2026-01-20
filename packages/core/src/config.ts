import type { MaintlyConfig } from './types';
import * as fs from 'fs';
import * as path from 'path';

const CONFIG_FILES = [
  'maintly.config.js',
  'maintly.config.mjs',
  'maintly.config.cjs',
  'maintly.config.ts',
  '.maintlyrc',
  '.maintlyrc.json',
  '.maintlyrc.js',
];

/**
 * Default configuration
 */
export function getDefaultConfig(): MaintlyConfig {
  return {
    environmentBanner: false,
    lastUpdated: false,
    seo: false,
    timezone: 'UTC',
    dateFormat: 'YYYY-MM-DD',
    debug: false,
  };
}

/**
 * Load configuration from file
 * @param cwd - Working directory to search from
 * @returns Loaded configuration or default
 */
export async function loadConfig(cwd: string = process.cwd()): Promise<MaintlyConfig> {
  for (const filename of CONFIG_FILES) {
    const filepath = path.join(cwd, filename);
    
    if (!fs.existsSync(filepath)) {
      continue;
    }

    try {
      if (filename.endsWith('.json') || filename === '.maintlyrc') {
        const content = fs.readFileSync(filepath, 'utf-8');
        const parsed = JSON.parse(content);
        return mergeConfig(getDefaultConfig(), parsed);
      }

      if (filename.endsWith('.ts')) {
        // TypeScript configs need special handling
        // For now, skip .ts files in runtime
        continue;
      }

      // JavaScript configs
      const configModule = await import(filepath);
      const config = configModule.default || configModule;
      return mergeConfig(getDefaultConfig(), config);
    } catch (error) {
      console.warn(`[maintly] Failed to load config from ${filepath}:`, error);
    }
  }

  return getDefaultConfig();
}

/**
 * Load configuration synchronously
 */
export function loadConfigSync(cwd: string = process.cwd()): MaintlyConfig {
  for (const filename of CONFIG_FILES) {
    const filepath = path.join(cwd, filename);
    
    if (!fs.existsSync(filepath)) {
      continue;
    }

    try {
      if (filename.endsWith('.json') || filename === '.maintlyrc') {
        const content = fs.readFileSync(filepath, 'utf-8');
        const parsed = JSON.parse(content);
        return mergeConfig(getDefaultConfig(), parsed);
      }

      // JavaScript configs - use require for sync loading
      if (filename.endsWith('.js') || filename.endsWith('.cjs')) {
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        const configModule = require(filepath);
        const config = configModule.default || configModule;
        return mergeConfig(getDefaultConfig(), config);
      }
    } catch (error) {
      console.warn(`[maintly] Failed to load config from ${filepath}:`, error);
    }
  }

  return getDefaultConfig();
}

/**
 * Merge user config with defaults
 */
export function mergeConfig(defaults: MaintlyConfig, overrides: Partial<MaintlyConfig>): MaintlyConfig {
  return {
    ...defaults,
    ...overrides,
  };
}

/**
 * Validate configuration
 */
export function validateConfig(config: MaintlyConfig): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (config.timezone) {
    try {
      new Intl.DateTimeFormat('en-US', { timeZone: config.timezone });
    } catch {
      errors.push(`Invalid timezone: ${config.timezone}`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Create a configuration object
 */
export function defineConfig(config: MaintlyConfig): MaintlyConfig {
  return config;
}
