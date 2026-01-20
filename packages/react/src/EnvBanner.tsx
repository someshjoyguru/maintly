import React, { useEffect, useState } from 'react';
import {
  shouldShowBanner,
  getBannerText,
  getBannerStyles,
  getEnvironment,
} from '@maintly/core';
import type { EnvironmentBannerConfig, BannerStyle, Environment } from '@maintly/core';

export interface EnvBannerProps {
  /**
   * Banner configuration
   */
  config?: boolean | EnvironmentBannerConfig;

  /**
   * Custom banner text
   */
  text?: string;

  /**
   * Banner position
   * @default 'top'
   */
  position?: 'top' | 'bottom';

  /**
   * Custom styles to override defaults
   */
  style?: React.CSSProperties;

  /**
   * Additional CSS class name
   */
  className?: string;

  /**
   * Show in specific environments only
   * @default ['development', 'staging']
   */
  showIn?: Environment[];

  /**
   * Render children inside the banner
   */
  children?: React.ReactNode;
}

/**
 * EnvBanner Component
 * Displays an environment indicator banner for non-production environments
 *
 * @example
 * ```tsx
 * <EnvBanner /> // Shows "Development Environment" or "Staging Environment"
 * <EnvBanner text="⚠️ Preview Mode" showIn={['staging']} />
 * ```
 */
export function EnvBanner({
  config,
  text,
  position = 'top',
  style: customStyle,
  className,
  showIn = ['development', 'staging'],
  children,
}: EnvBannerProps): React.ReactElement | null {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Don't render during SSR to avoid hydration mismatch
  if (!mounted) {
    return null;
  }

  const effectiveConfig: EnvironmentBannerConfig = {
    enabled: true,
    showIn,
    position,
    text,
    ...(typeof config === 'object' ? config : {}),
  };

  if (!shouldShowBanner(effectiveConfig)) {
    return null;
  }

  const bannerText = children || text || getBannerText(effectiveConfig);
  const defaultStyles = getBannerStyles(effectiveConfig);

  const baseStyle: React.CSSProperties = {
    position: 'fixed',
    left: 0,
    right: 0,
    backgroundColor: defaultStyles.backgroundColor,
    color: defaultStyles.color,
    fontSize: defaultStyles.fontSize,
    padding: defaultStyles.padding,
    zIndex: defaultStyles.zIndex,
    textAlign: 'center',
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    fontWeight: 500,
    ...(position === 'top' ? { top: 0 } : { bottom: 0 }),
    ...customStyle,
  };

  return React.createElement(
    'div',
    {
      className,
      style: baseStyle,
      'data-maintly': 'env-banner',
      'data-environment': getEnvironment(),
    },
    bannerText
  );
}

export interface EnvGateProps {
  /**
   * Environments where children should be rendered
   */
  showIn: Environment | Environment[];

  /**
   * Content to render when in the specified environment(s)
   */
  children: React.ReactNode;

  /**
   * Fallback content to render when not in specified environment(s)
   */
  fallback?: React.ReactNode;
}

/**
 * EnvGate Component
 * Conditionally renders children based on the current environment
 *
 * @example
 * ```tsx
 * <EnvGate showIn="development">
 *   <DebugPanel />
 * </EnvGate>
 *
 * <EnvGate showIn={['development', 'staging']} fallback={<span>Hidden</span>}>
 *   <AdminTools />
 * </EnvGate>
 * ```
 */
export function EnvGate({
  showIn,
  children,
  fallback = null,
}: EnvGateProps): React.ReactElement | null {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Don't render during SSR to avoid hydration mismatch
  if (!mounted) {
    return fallback as React.ReactElement | null;
  }

  const environments = Array.isArray(showIn) ? showIn : [showIn];
  const currentEnv = getEnvironment();

  if (environments.includes(currentEnv)) {
    return children as React.ReactElement;
  }

  return fallback as React.ReactElement | null;
}

export interface UseEnvironmentResult {
  environment: Environment;
  isDevelopment: boolean;
  isStaging: boolean;
  isProduction: boolean;
  isTest: boolean;
}

/**
 * useEnvironment Hook
 * Returns the current environment and helper booleans
 *
 * @example
 * ```tsx
 * const { environment, isDevelopment, isProduction } = useEnvironment();
 *
 * if (isDevelopment) {
 *   console.log('Debug mode enabled');
 * }
 * ```
 */
export function useEnvironment(): UseEnvironmentResult {
  const [env, setEnv] = useState<Environment>('production');

  useEffect(() => {
    setEnv(getEnvironment());
  }, []);

  return {
    environment: env,
    isDevelopment: env === 'development',
    isStaging: env === 'staging',
    isProduction: env === 'production',
    isTest: env === 'test',
  };
}
