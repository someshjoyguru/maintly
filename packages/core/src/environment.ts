import type { Environment, EnvironmentConfig } from './types';

// Cache the detected environment
let cachedEnvironment: Environment | null = null;

/**
 * Default environment detection logic
 */
function defaultDetect(): Environment {
  // Check for common environment variables
  const nodeEnv = typeof process !== 'undefined' 
    ? process.env?.NODE_ENV 
    : undefined;

  // Check for browser-based detection
  if (typeof window !== 'undefined') {
    const hostname = window.location?.hostname || '';
    
    // Localhost detection
    if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname.startsWith('192.168.')) {
      return 'development';
    }
    
    // Common staging patterns
    if (
      hostname.includes('staging') ||
      hostname.includes('stage') ||
      hostname.includes('preview') ||
      hostname.includes('dev.') ||
      hostname.includes('-dev') ||
      hostname.includes('.dev.')
    ) {
      return 'staging';
    }
    
    // Vercel preview deployments
    if (hostname.includes('vercel.app') && !hostname.includes('production')) {
      return 'staging';
    }
    
    // Netlify deploy previews
    if (hostname.includes('netlify.app') && hostname.includes('deploy-preview')) {
      return 'staging';
    }
  }

  // Node.js environment
  if (nodeEnv) {
    if (nodeEnv === 'development' || nodeEnv === 'dev') {
      return 'development';
    }
    if (nodeEnv === 'staging' || nodeEnv === 'stage' || nodeEnv === 'preview') {
      return 'staging';
    }
    if (nodeEnv === 'test') {
      return 'test';
    }
    if (nodeEnv === 'production' || nodeEnv === 'prod') {
      return 'production';
    }
  }

  // Default to production for safety
  return 'production';
}

/**
 * Detect the current environment
 * @param config - Optional environment configuration
 * @returns Detected environment
 */
export function detectEnvironment(config?: EnvironmentConfig): Environment {
  // Return forced environment if specified
  if (config?.force) {
    return config.force;
  }

  // Use custom detection if provided
  if (config?.detect) {
    return config.detect();
  }

  // Check custom env var
  if (config?.envVar && typeof process !== 'undefined') {
    const envValue = process.env?.[config.envVar]?.toLowerCase();
    if (envValue) {
      if (['development', 'dev'].includes(envValue)) return 'development';
      if (['staging', 'stage', 'preview'].includes(envValue)) return 'staging';
      if (['production', 'prod'].includes(envValue)) return 'production';
      if (envValue === 'test') return 'test';
    }
  }

  // Use cached value if available
  if (cachedEnvironment) {
    return cachedEnvironment;
  }

  // Detect and cache
  cachedEnvironment = defaultDetect();
  return cachedEnvironment;
}

/**
 * Get the current environment (cached)
 * @returns Current environment
 */
export function getEnvironment(): Environment {
  return detectEnvironment();
}

/**
 * Check if we're in development mode
 */
export function isDevelopment(): boolean {
  return getEnvironment() === 'development';
}

/**
 * Check if we're in staging mode
 */
export function isStaging(): boolean {
  return getEnvironment() === 'staging';
}

/**
 * Check if we're in production mode
 */
export function isProduction(): boolean {
  return getEnvironment() === 'production';
}

/**
 * Check if we're in test mode
 */
export function isTest(): boolean {
  return getEnvironment() === 'test';
}

/**
 * Check if we're in a non-production environment
 */
export function isNonProduction(): boolean {
  return !isProduction();
}

/**
 * Clear the cached environment (useful for testing)
 */
export function clearEnvironmentCache(): void {
  cachedEnvironment = null;
}

/**
 * Get environment display name
 * @param env - Environment to get display name for
 * @returns Human-readable environment name
 */
export function getEnvironmentDisplayName(env?: Environment): string {
  const environment = env || getEnvironment();
  
  const names: Record<Environment, string> = {
    development: 'Development',
    staging: 'Staging',
    production: 'Production',
    test: 'Test',
  };

  return names[environment];
}
