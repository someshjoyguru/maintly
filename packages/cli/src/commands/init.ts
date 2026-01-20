import * as fs from 'fs';
import * as path from 'path';
import prompts from 'prompts';

interface InitOptions {
  yes?: boolean;
  react?: boolean;
  next?: boolean;
  vite?: boolean;
}

const CONFIG_TEMPLATE = `/** @type {import('@maintly/core').MaintlyConfig} */
module.exports = {
  // Show environment banner in development and staging
  environmentBanner: {
    enabled: true,
    showIn: ['development', 'staging'],
    position: 'top',
  },

  // Enable last updated timestamps
  lastUpdated: {
    enabled: true,
    format: 'MMMM D, YYYY',
  },

  // SEO automation (V1 feature)
  seo: {
    enabled: false,
    // defaultTitle: 'My App',
    // titleTemplate: '%s | My App',
  },

  // Debug mode (only logs in development)
  debug: false,
};
`;

const CONFIG_TEMPLATE_TS = `import { defineConfig } from '@maintly/core';

export default defineConfig({
  // Show environment banner in development and staging
  environmentBanner: {
    enabled: true,
    showIn: ['development', 'staging'],
    position: 'top',
  },

  // Enable last updated timestamps
  lastUpdated: {
    enabled: true,
    format: 'MMMM D, YYYY',
  },

  // SEO automation (V1 feature)
  seo: {
    enabled: false,
    // defaultTitle: 'My App',
    // titleTemplate: '%s | My App',
  },

  // Debug mode (only logs in development)
  debug: false,
});
`;

export async function init(options: InitOptions): Promise<void> {
  const chalk = (await import('chalk')).default;
  const ora = (await import('ora')).default;

  console.log();
  console.log(chalk.bold.cyan('🔧 Maintly Setup'));
  console.log(chalk.gray('Automate boring website maintenance tasks'));
  console.log();

  const cwd = process.cwd();

  // Check if already initialized
  const existingConfig = findExistingConfig(cwd);
  if (existingConfig) {
    console.log(chalk.yellow(`⚠️  Config file already exists: ${existingConfig}`));
    
    if (!options.yes) {
      const { overwrite } = await prompts({
        type: 'confirm',
        name: 'overwrite',
        message: 'Do you want to overwrite it?',
        initial: false,
      });

      if (!overwrite) {
        console.log(chalk.gray('Setup cancelled.'));
        return;
      }
    }
  }

  // Detect project type
  const projectInfo = detectProjectType(cwd);
  console.log(chalk.gray(`Detected: ${projectInfo.type}`));

  let config = {
    useTypeScript: projectInfo.hasTypeScript,
    includeReact: options.react || projectInfo.hasReact,
    includeNext: options.next || projectInfo.hasNext,
    includeVite: options.vite || projectInfo.hasVite,
  };

  if (!options.yes) {
    const responses = await prompts([
      {
        type: 'confirm',
        name: 'useTypeScript',
        message: 'Use TypeScript config?',
        initial: projectInfo.hasTypeScript,
      },
      {
        type: 'confirm',
        name: 'includeReact',
        message: 'Include React components setup?',
        initial: projectInfo.hasReact,
      },
    ]);

    if (responses.useTypeScript === undefined) {
      console.log(chalk.gray('\nSetup cancelled.'));
      return;
    }

    config = { ...config, ...responses };
  }

  const spinner = ora('Creating config file...').start();

  try {
    // Create config file
    const configFileName = config.useTypeScript ? 'maintly.config.ts' : 'maintly.config.js';
    const configContent = config.useTypeScript ? CONFIG_TEMPLATE_TS : CONFIG_TEMPLATE;
    const configPath = path.join(cwd, configFileName);

    fs.writeFileSync(configPath, configContent);
    spinner.succeed(`Created ${chalk.cyan(configFileName)}`);

    // Show installation commands
    console.log();
    console.log(chalk.bold('📦 Next steps:'));
    console.log();
    console.log(chalk.gray('1. Install dependencies:'));
    
    const packages = ['@maintly/core'];
    if (config.includeReact) packages.push('@maintly/react');
    
    console.log(chalk.cyan(`   npm install ${packages.join(' ')}`));
    console.log();

    if (config.includeReact) {
      console.log(chalk.gray('2. Use in your components:'));
      console.log();
      console.log(chalk.cyan(`   import { AutoYear, EnvBanner } from '@maintly/react';`));
      console.log();
      console.log(chalk.cyan(`   <footer>`));
      console.log(chalk.cyan(`     © <AutoYear /> Your Company`));
      console.log(chalk.cyan(`   </footer>`));
      console.log();
    } else {
      console.log(chalk.gray('2. Use in your HTML:'));
      console.log();
      console.log(chalk.cyan(`   <script src="https://unpkg.com/@maintly/core/dist/browser.js"></script>`));
      console.log(chalk.cyan(`   <footer>`));
      console.log(chalk.cyan(`     © <span data-maintly="year"></span> Your Company`));
      console.log(chalk.cyan(`   </footer>`));
      console.log();
    }

    console.log(chalk.gray('3. Read the docs:'));
    console.log(chalk.cyan('   https://github.com/yourusername/maintly'));
    console.log();
    console.log(chalk.green.bold('✨ Maintly is ready!'));
    console.log();

  } catch (error) {
    spinner.fail('Failed to create config');
    console.error(error);
    process.exit(1);
  }
}

function findExistingConfig(cwd: string): string | null {
  const configFiles = [
    'maintly.config.js',
    'maintly.config.mjs',
    'maintly.config.cjs',
    'maintly.config.ts',
    '.maintlyrc',
    '.maintlyrc.json',
  ];

  for (const file of configFiles) {
    if (fs.existsSync(path.join(cwd, file))) {
      return file;
    }
  }

  return null;
}

interface ProjectInfo {
  type: string;
  hasTypeScript: boolean;
  hasReact: boolean;
  hasNext: boolean;
  hasVite: boolean;
}

function detectProjectType(cwd: string): ProjectInfo {
  const info: ProjectInfo = {
    type: 'Unknown',
    hasTypeScript: false,
    hasReact: false,
    hasNext: false,
    hasVite: false,
  };

  const packageJsonPath = path.join(cwd, 'package.json');
  if (!fs.existsSync(packageJsonPath)) {
    return info;
  }

  try {
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
    const deps = {
      ...packageJson.dependencies,
      ...packageJson.devDependencies,
    };

    info.hasTypeScript = !!deps.typescript || fs.existsSync(path.join(cwd, 'tsconfig.json'));
    info.hasReact = !!deps.react;
    info.hasNext = !!deps.next;
    info.hasVite = !!deps.vite;

    if (info.hasNext) {
      info.type = 'Next.js';
    } else if (info.hasVite && info.hasReact) {
      info.type = 'Vite + React';
    } else if (info.hasVite) {
      info.type = 'Vite';
    } else if (info.hasReact) {
      info.type = 'React';
    } else if (info.hasTypeScript) {
      info.type = 'TypeScript';
    } else {
      info.type = 'JavaScript';
    }

  } catch {
    // Ignore errors reading package.json
  }

  return info;
}
