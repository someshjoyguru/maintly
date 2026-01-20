# Contributing to Maintly

First off, thank you for considering contributing to Maintly! 🎉

## Development Setup

### Prerequisites

- Node.js 18+
- npm 9+

### Getting Started

1. **Fork and clone the repository**

```bash
git clone https://github.com/YOUR_USERNAME/maintly.git
cd maintly
```

2. **Install dependencies**

```bash
npm install
```

3. **Build all packages**

```bash
npm run build
```

4. **Run the React example**

```bash
cd examples/react
npm install
npm run dev
```

## Project Structure

```
maintly/
├── packages/
│   ├── core/           # Core utilities (year, timestamp, environment)
│   ├── react/          # React components
│   ├── cli/            # CLI tool
│   └── vite-plugin/    # Vite integration
├── examples/
│   ├── html/           # Plain HTML example
│   └── react/          # React + Vite example
└── docs/               # Documentation
```

## Making Changes

### Branching Strategy

- `main` - Production-ready code
- `develop` - Development branch
- `feature/*` - New features
- `fix/*` - Bug fixes

### Commit Messages

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add new component
fix: resolve year calculation bug
docs: update README
chore: update dependencies
```

### Pull Requests

1. Create a feature branch from `main`
2. Make your changes
3. Add tests if applicable
4. Update documentation if needed
5. Submit a PR with a clear description

## Code Style

- We use TypeScript for all packages
- ESLint for linting
- Prettier for formatting (coming soon)

## Testing

```bash
# Run tests for all packages
npm run test

# Run tests in watch mode
npm run test:watch
```

## Building

```bash
# Build all packages
npm run build

# Build specific package
cd packages/core && npm run build
```

## Publishing (Maintainers Only)

```bash
# Update versions
npm version patch/minor/major --workspaces

# Publish to npm
npm publish --workspaces --access public
```

## Need Help?

- Open an issue for bugs or feature requests
- Join discussions for questions
- Check existing issues before creating new ones

## Code of Conduct

Be kind and respectful. We're all here to build something useful together.

---

Thank you for contributing! 🚀
