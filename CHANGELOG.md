# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2024-XX-XX

### Added

- 🎉 Initial release
- ✨ Core package with year, timestamp, and environment utilities
- ⚛️ React components: `AutoYear`, `Copyright`, `LastUpdated`, `EnvBanner`, `EnvGate`
- ⚡ Vite plugin with HTML replacements and global constants
- 🛠️ CLI tool with `init`, `scan`, and `build` commands
- 📚 Comprehensive documentation and examples

### Core Features

- `autoYear()` - Get current year with optional range
- `copyright()` - Generate full copyright string
- `lastUpdated()` - Format dates with multiple tokens
- `relativeTime()` - Human-readable relative timestamps
- `getEnvironment()` - Smart environment detection
- `injectBanner()` - Environment banner for dev/staging

### React Components

- `<AutoYear />` - Auto-updating year display
- `<Copyright />` - Full copyright notice
- `<LastUpdated />` - Formatted timestamps
- `<EnvBanner />` - Environment indicator
- `<EnvGate />` - Conditional rendering by environment
- `useEnvironment()` - Environment hook

### Vite Plugin

- HTML template replacements (`{{maintly.year}}`, etc.)
- Global constants (`__MAINTLY_YEAR__`, etc.)
- Virtual module (`virtual:maintly`)
- Auto banner injection in development

### CLI

- `maintly init` - Initialize project configuration
- `maintly scan` - Find hardcoded years/timestamps
- `maintly build` - Run build-time updates

---

## [Unreleased]

### Planned

- SEO meta automation
- Sitemap generator
- robots.txt automation
- Next.js adapter
- Vue components
