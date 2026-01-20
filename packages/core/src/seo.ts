import type { SEOConfig } from './types';

export interface SEOData {
  title?: string;
  description?: string;
  canonical?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: string;
  ogUrl?: string;
  twitterCard?: 'summary' | 'summary_large_image' | 'app' | 'player';
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  twitterSite?: string;
  robots?: string;
  keywords?: string[];
}

/**
 * Get default SEO config
 */
export function getDefaultSEOConfig(): SEOConfig {
  return {
    enabled: true,
    titleTemplate: '%s',
  };
}

/**
 * Parse SEO config from boolean or object
 */
export function parseSEOConfig(config?: boolean | SEOConfig): SEOConfig {
  if (typeof config === 'boolean') {
    return { ...getDefaultSEOConfig(), enabled: config };
  }
  return { ...getDefaultSEOConfig(), ...config };
}

/**
 * Generate a page title using the template
 */
export function generateTitle(pageTitle: string, config?: SEOConfig): string {
  const { titleTemplate = '%s', defaultTitle } = config || {};
  
  const title = pageTitle || defaultTitle || '';
  if (!title) return '';
  
  return titleTemplate.replace('%s', title);
}

/**
 * Generate meta tags HTML
 */
export function generateMetaTags(data: SEOData, config?: SEOConfig): string {
  const parsedConfig = parseSEOConfig(config);
  const tags: string[] = [];

  // Title
  const title = data.title
    ? generateTitle(data.title, parsedConfig)
    : parsedConfig.defaultTitle
      ? generateTitle(parsedConfig.defaultTitle, parsedConfig)
      : '';
  
  if (title) {
    tags.push(`<title>${escapeHtml(title)}</title>`);
  }

  // Description
  const description = data.description || parsedConfig.defaultDescription;
  if (description) {
    tags.push(`<meta name="description" content="${escapeHtml(description)}">`);
  }

  // Canonical
  if (data.canonical) {
    tags.push(`<link rel="canonical" href="${escapeHtml(data.canonical)}">`);
  }

  // Robots
  if (data.robots) {
    tags.push(`<meta name="robots" content="${escapeHtml(data.robots)}">`);
  }

  // Keywords
  if (data.keywords?.length) {
    tags.push(`<meta name="keywords" content="${escapeHtml(data.keywords.join(', '))}">`);
  }

  // Open Graph
  const ogTitle = data.ogTitle || title;
  if (ogTitle) {
    tags.push(`<meta property="og:title" content="${escapeHtml(ogTitle)}">`);
  }

  const ogDescription = data.ogDescription || description;
  if (ogDescription) {
    tags.push(`<meta property="og:description" content="${escapeHtml(ogDescription)}">`);
  }

  const ogImage = data.ogImage || parsedConfig.defaultOgImage;
  if (ogImage) {
    tags.push(`<meta property="og:image" content="${escapeHtml(ogImage)}">`);
  }

  if (data.ogType) {
    tags.push(`<meta property="og:type" content="${escapeHtml(data.ogType)}">`);
  }

  if (data.ogUrl) {
    tags.push(`<meta property="og:url" content="${escapeHtml(data.ogUrl)}">`);
  }

  if (parsedConfig.siteName) {
    tags.push(`<meta property="og:site_name" content="${escapeHtml(parsedConfig.siteName)}">`);
  }

  // Twitter Card
  if (data.twitterCard) {
    tags.push(`<meta name="twitter:card" content="${escapeHtml(data.twitterCard)}">`);
  }

  const twitterTitle = data.twitterTitle || ogTitle;
  if (twitterTitle) {
    tags.push(`<meta name="twitter:title" content="${escapeHtml(twitterTitle)}">`);
  }

  const twitterDescription = data.twitterDescription || ogDescription;
  if (twitterDescription) {
    tags.push(`<meta name="twitter:description" content="${escapeHtml(twitterDescription)}">`);
  }

  const twitterImage = data.twitterImage || ogImage;
  if (twitterImage) {
    tags.push(`<meta name="twitter:image" content="${escapeHtml(twitterImage)}">`);
  }

  const twitterSite = data.twitterSite || parsedConfig.twitterHandle;
  if (twitterSite) {
    const handle = twitterSite.startsWith('@') ? twitterSite : `@${twitterSite}`;
    tags.push(`<meta name="twitter:site" content="${escapeHtml(handle)}">`);
  }

  return tags.join('\n');
}

/**
 * Generate SEO data object for a page
 */
export function createSEOData(overrides: Partial<SEOData>, config?: SEOConfig): SEOData {
  const parsedConfig = parseSEOConfig(config);
  
  return {
    title: overrides.title || parsedConfig.defaultTitle,
    description: overrides.description || parsedConfig.defaultDescription,
    ogImage: overrides.ogImage || parsedConfig.defaultOgImage,
    twitterCard: overrides.twitterCard || 'summary_large_image',
    ...overrides,
  };
}

/**
 * Escape HTML special characters
 */
function escapeHtml(str: string): string {
  const htmlEscapes: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };
  
  return str.replace(/[&<>"']/g, (char) => htmlEscapes[char]);
}

/**
 * Inject meta tags into document head (browser only)
 */
export function injectMetaTags(data: SEOData, config?: SEOConfig): void {
  if (typeof document === 'undefined') {
    return;
  }

  const parsedConfig = parseSEOConfig(config);
  
  // Update title
  const title = data.title
    ? generateTitle(data.title, parsedConfig)
    : parsedConfig.defaultTitle
      ? generateTitle(parsedConfig.defaultTitle, parsedConfig)
      : '';
  
  if (title) {
    document.title = title;
  }

  // Helper to update or create meta tag
  const setMeta = (name: string, content: string, isProperty = false) => {
    const attr = isProperty ? 'property' : 'name';
    let meta = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
    
    if (content) {
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attr, name);
        document.head.appendChild(meta);
      }
      meta.content = content;
    } else if (meta) {
      meta.remove();
    }
  };

  // Set meta tags
  const description = data.description || parsedConfig.defaultDescription || '';
  setMeta('description', description);

  if (data.robots) setMeta('robots', data.robots);
  if (data.keywords?.length) setMeta('keywords', data.keywords.join(', '));

  // Open Graph
  setMeta('og:title', data.ogTitle || title, true);
  setMeta('og:description', data.ogDescription || description, true);
  setMeta('og:image', data.ogImage || parsedConfig.defaultOgImage || '', true);
  if (data.ogType) setMeta('og:type', data.ogType, true);
  if (data.ogUrl) setMeta('og:url', data.ogUrl, true);
  if (parsedConfig.siteName) setMeta('og:site_name', parsedConfig.siteName, true);

  // Twitter
  if (data.twitterCard) setMeta('twitter:card', data.twitterCard);
  setMeta('twitter:title', data.twitterTitle || data.ogTitle || title);
  setMeta('twitter:description', data.twitterDescription || data.ogDescription || description);
  setMeta('twitter:image', data.twitterImage || data.ogImage || parsedConfig.defaultOgImage || '');
  
  const twitterSite = data.twitterSite || parsedConfig.twitterHandle;
  if (twitterSite) {
    const handle = twitterSite.startsWith('@') ? twitterSite : `@${twitterSite}`;
    setMeta('twitter:site', handle);
  }
}
