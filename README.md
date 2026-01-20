<div align="center">

# 🔧 Maintly

**Install once. Never manually update boring website stuff again.**

[![npm version](https://img.shields.io/npm/v/@maintly/core.svg)](https://www.npmjs.com/package/@maintly/core)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue.svg)](https://www.typescriptlang.org/)

[Getting Started](#-getting-started) • [Features](#-features) • [React](#-react-components) • [Vite](#-vite-plugin) • [CLI](#-cli) • [API](#-api-reference)

</div>

---

## 🎯 The Problem

Every web project has **repetitive, low-value maintenance tasks** that are:

- ❌ Easy to forget (hello, © 2023)
- ❌ Embarrassing when outdated
- ❌ Time-consuming across multiple projects
- ❌ Not worth the mental overhead

**Maintly automates them all.**

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 📅 **Auto Year** | Copyright year that updates automatically |
| 🕐 **Last Updated** | Dynamic timestamps with multiple formats |
| 🚧 **Environment Banner** | Visual indicator for dev/staging environments |
| 🌍 **Environment Detection** | Smart detection of dev/staging/production |
| 🔌 **Framework Adapters** | Works with React, Vue, plain HTML, and more |
| ⚡ **Build-Time Updates** | Vite plugin for static generation |
| 🛠️ **CLI Tools** | Scan and fix your codebase |

---

## 📦 Getting Started

### Installation

```bash
# Core package (required)
npm install @maintly/core

# React components (optional)
npm install @maintly/react

# Vite plugin (optional)
npm install @maintly/vite-plugin -D

# Or use the CLI to set up
npx maintly init
```

### Quick Start

#### HTML / Vanilla JS

```html
<footer>
  © <span data-maintly="year"></span> Your Company
</footer>

<p>Last updated: <span data-maintly="last-updated"></span></p>

<script type="module">
  import { init } from '@maintly/core/browser';
  init();
</script>
```

#### React

```jsx
import { AutoYear, LastUpdated, EnvBanner } from '@maintly/react';

function Footer() {
  return (
    <>
      <EnvBanner />
      <footer>
        © <AutoYear startYear={2024} /> Your Company
        <LastUpdated prefix="Last updated: " />
      </footer>
    </>
  );
}
```

#### Vite

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import maintly from '@maintly/vite-plugin';

export default defineConfig({
  plugins: [
    maintly({
      environmentBanner: true,
    }),
  ],
});
```

---

## ⚛️ React Components

### AutoYear

Automatically displays the current year.

```jsx
import { AutoYear } from '@maintly/react';

// Basic usage
<AutoYear /> // "2024"

// With start year (shows range)
<AutoYear startYear={2020} /> // "2020-2024"

// Custom element
<AutoYear as="time" className="year" />
```

### Copyright

Full copyright notice with auto-updating year.

```jsx
import { Copyright } from '@maintly/react';

<Copyright holder="Acme Inc" /> // "© 2024 Acme Inc"
<Copyright holder="Acme Inc" startYear={2020} /> // "© 2020-2024 Acme Inc"
```

### LastUpdated

Formatted timestamps with multiple display options.

```jsx
import { LastUpdated } from '@maintly/react';

// Default format
<LastUpdated /> // "January 15, 2024"

// Custom format
<LastUpdated format="YYYY-MM-DD" /> // "2024-01-15"

// Relative time
<LastUpdated relative /> // "2 days ago"

// With prefix
<LastUpdated prefix="Last updated: " />
```

### EnvBanner

Environment indicator banner (hidden in production).

```jsx
import { EnvBanner } from '@maintly/react';

// Auto-shows in dev/staging
<EnvBanner />

// Custom configuration
<EnvBanner
  showIn={['development', 'staging']}
  position="bottom"
  text="⚠️ Preview Mode"
/>
```

### EnvGate

Conditional rendering based on environment.

```jsx
import { EnvGate } from '@maintly/react';

<EnvGate showIn="development">
  <DebugPanel />
</EnvGate>

<EnvGate showIn={['development', 'staging']} fallback={<span>Hidden</span>}>
  <AdminTools />
</EnvGate>
```

### useEnvironment Hook

```jsx
import { useEnvironment } from '@maintly/react';

function MyComponent() {
  const { environment, isDevelopment, isProduction } = useEnvironment();

  return <p>Current: {environment}</p>;
}
```

---

## ⚡ Vite Plugin

The Vite plugin provides build-time automation and global constants.

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import maintly from '@maintly/vite-plugin';

export default defineConfig({
  plugins: [
    maintly({
      // Inject environment banner in dev
      environmentBanner: {
        enabled: true,
        showIn: ['development', 'staging'],
      },

      // HTML template replacements
      // Use {{maintly.year}} or %MAINTLY_YEAR% in HTML
    }),
  ],
});
```

### HTML Placeholders

```html
<footer>
  © {{maintly.year}} Your Company
  <span>Built: {{maintly.timestamp}}</span>
</footer>
```

### Global Constants

```ts
// Available anywhere in your code
console.log(__MAINTLY_YEAR__);        // "2024"
console.log(__MAINTLY_TIMESTAMP__);   // "January 15, 2024"
console.log(__MAINTLY_ENV__);         // "development"
console.log(__MAINTLY_BUILD_TIME__);  // ISO timestamp
```

### Virtual Module

```ts
import { year, environment, isProduction } from 'virtual:maintly';
```

---

## 🛠️ CLI

### Initialize Project

```bash
npx maintly init
```

Creates a `maintly.config.js` file with sensible defaults.

### Scan for Opportunities

```bash
npx maintly scan
```

Finds hardcoded years and timestamps in your codebase.

### Build-Time Updates

```bash
npx maintly build
npx maintly build --dry-run
```

---

## 📖 API Reference

### Core Functions

```ts
import {
  // Year utilities
  autoYear,
  getCurrentYear,
  copyright,

  // Timestamps
  lastUpdated,
  relativeTime,
  formatDate,

  // Environment
  getEnvironment,
  isDevelopment,
  isStaging,
  isProduction,
  detectEnvironment,

  // Banner
  shouldShowBanner,
  generateBannerHTML,
  injectBanner,

  // Config
  defineConfig,
  loadConfig,
} from '@maintly/core';
```

### autoYear(options?)

```ts
autoYear() // "2024"
autoYear({ startYear: 2020 }) // "2020-2024"
autoYear({ startYear: 2024 }) // "2024" (same year)
```

### lastUpdated(date?, options?)

```ts
lastUpdated() // "January 15, 2024"
lastUpdated(new Date(), { format: 'YYYY-MM-DD' }) // "2024-01-15"
lastUpdated('2024-01-01', { format: 'MMM D, YYYY' }) // "Jan 1, 2024"
```

### Date Format Tokens

| Token | Output | Example |
|-------|--------|---------|
| `YYYY` | 4-digit year | 2024 |
| `YY` | 2-digit year | 24 |
| `MMMM` | Full month | January |
| `MMM` | Short month | Jan |
| `MM` | Month (padded) | 01 |
| `M` | Month | 1 |
| `DD` | Day (padded) | 05 |
| `D` | Day | 5 |
| `HH` | Hour (24h, padded) | 09 |
| `mm` | Minute (padded) | 05 |
| `ss` | Second (padded) | 30 |

### Environment Detection

```ts
getEnvironment() // 'development' | 'staging' | 'production' | 'test'

// Auto-detects based on:
// - NODE_ENV environment variable
// - Hostname (localhost = development)
// - URL patterns (staging.*, preview.* = staging)
// - Vercel/Netlify deploy preview URLs
```

---

## ⚙️ Configuration

Create `maintly.config.js` in your project root:

```js
/** @type {import('@maintly/core').MaintlyConfig} */
module.exports = {
  // Environment banner
  environmentBanner: {
    enabled: true,
    showIn: ['development', 'staging'],
    position: 'top', // 'top' | 'bottom'
    style: {
      backgroundColor: '#f59e0b',
      color: '#000',
    },
  },

  // Last updated timestamps
  lastUpdated: {
    enabled: true,
    format: 'MMMM D, YYYY',
    includeTime: false,
  },

  // SEO (coming in v1)
  seo: {
    enabled: false,
    defaultTitle: 'My App',
    titleTemplate: '%s | My App',
  },

  // Global settings
  timezone: 'UTC',
  dateFormat: 'YYYY-MM-DD',
  debug: false,
};
```

Or use TypeScript:

```ts
// maintly.config.ts
import { defineConfig } from '@maintly/core';

export default defineConfig({
  environmentBanner: true,
  lastUpdated: true,
});
```

---

## 🗺️ Roadmap

### MVP (Current) ✅
- [x] Auto year updates
- [x] Last updated timestamps
- [x] Environment detection
- [x] Environment banner
- [x] React components
- [x] Vite plugin
- [x] CLI tools

### V1 (Coming Soon)
- [ ] SEO meta automation
- [ ] Sitemap generator
- [ ] robots.txt automation
- [ ] Next.js adapter
- [ ] Vue components

### V2 (Future)
- [ ] Team presets
- [ ] Change analytics
- [ ] CI/CD integrations
- [ ] Visual dashboard

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

```bash
# Clone the repo
git clone https://github.com/yourusername/maintly.git

# Install dependencies
npm install

# Build all packages
npm run build

# Run the React example
cd examples/react && npm run dev
```

---

## 📄 License

MIT © [Your Name](https://github.com/yourusername)

---

<div align="center">

**Built with ❤️ for developers who have better things to do than update copyright years.**

[⭐ Star on GitHub](https://github.com/yourusername/maintly) • [🐛 Report Bug](https://github.com/yourusername/maintly/issues) • [💡 Request Feature](https://github.com/yourusername/maintly/issues)

</div>
