import React from 'react';
import { generateMetaTags, createSEOData } from '@maintly/core';
import type { SEOConfig } from '@maintly/core';
import type { SEOData } from '@maintly/core';

export interface SEOProps extends Partial<SEOData> {
  /**
   * Global SEO configuration
   */
  config?: SEOConfig;
}

/**
 * SEO Component
 * Renders SEO meta tags in a React-friendly way
 * Note: For Next.js, use the next/head or app router metadata instead
 *
 * @example
 * ```tsx
 * // In a framework without built-in head management
 * <SEO
 *   title="My Page"
 *   description="Page description"
 *   ogImage="/og-image.png"
 * />
 * ```
 */
export function SEO({
  config: _config,
  ..._data
}: SEOProps): React.ReactElement | null {
  // This component is meant to be used with a head manager
  // It returns null but can be used with helmet, etc.
  // For frameworks with built-in head, use their native approach
  // Use useSEO hook or getMetaTags function instead

  return null;
}

/**
 * Hook to generate SEO data
 *
 * @example
 * ```tsx
 * const seoData = useSEO({
 *   title: "My Page",
 *   description: "Description",
 * });
 *
 * // Use with your framework's head management
 * ```
 */
export function useSEO(data: Partial<SEOData>, config?: SEOConfig): SEOData {
  return createSEOData(data, config);
}

/**
 * Generate meta tags as a string
 * Useful for SSR or static generation
 *
 * @example
 * ```tsx
 * const metaTags = getMetaTags({
 *   title: "My Page",
 *   description: "Description",
 * });
 * ```
 */
export function getMetaTags(data: Partial<SEOData>, config?: SEOConfig): string {
  const seoData = createSEOData(data, config);
  return generateMetaTags(seoData, config);
}

// Re-export types for convenience
export type { SEOData, SEOConfig };
