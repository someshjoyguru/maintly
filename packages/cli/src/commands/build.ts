import * as path from 'path';
import { loadConfigSync, autoYear, lastUpdated } from '@maintly/core';

interface BuildOptions {
  config?: string;
  dryRun?: boolean;
}

interface BuildUpdate {
  type: string;
  description: string;
  value: string;
}

export async function build(options: BuildOptions): Promise<void> {
  const chalk = (await import('chalk')).default;
  const ora = (await import('ora')).default;

  const cwd = process.cwd();

  console.log();
  console.log(chalk.bold.cyan('🔧 Maintly Build'));
  console.log();

  const spinner = ora('Loading configuration...').start();

  try {
    // Load config
    const configPath = options.config ? path.resolve(options.config) : cwd;
    const config = loadConfigSync(configPath);

    spinner.succeed('Configuration loaded');

    const updates: BuildUpdate[] = [];

    // Process year
    const year = autoYear();
    updates.push({
      type: 'Year',
      description: 'Current year value',
      value: year,
    });

    // Process timestamp
    const timestamp = lastUpdated(undefined, {
      format: config.dateFormat || 'YYYY-MM-DD',
    });
    updates.push({
      type: 'Timestamp',
      description: 'Build timestamp',
      value: timestamp,
    });

    // Display updates
    console.log();
    console.log(chalk.bold('Updates:'));
    console.log();

    for (const update of updates) {
      if (options.dryRun) {
        console.log(chalk.gray(`  [DRY RUN] ${update.type}: ${update.value}`));
      } else {
        console.log(chalk.green(`  ✓ ${update.type}: ${chalk.cyan(update.value)}`));
      }
    }

    console.log();

    // Generate build manifest
    const manifest = {
      generatedAt: new Date().toISOString(),
      year,
      timestamp,
      environment: process.env.NODE_ENV || 'development',
    };

    if (options.dryRun) {
      console.log(chalk.gray('Build manifest (dry run):'));
      console.log(chalk.gray(JSON.stringify(manifest, null, 2)));
    } else {
      console.log(chalk.green.bold('✨ Build complete!'));
    }

    console.log();

  } catch (error) {
    spinner.fail('Build failed');
    console.error(error);
    process.exit(1);
  }
}
