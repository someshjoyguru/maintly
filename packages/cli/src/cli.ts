import { Command } from 'commander';
import { init } from './commands/init';
import { scan } from './commands/scan';
import { build } from './commands/build';
import { version } from '../package.json';

const program = new Command();

program
  .name('maintly')
  .description('Automate boring website maintenance tasks')
  .version(version);

program
  .command('init')
  .description('Initialize Maintly in your project')
  .option('-y, --yes', 'Skip prompts and use defaults')
  .option('--react', 'Include React components setup')
  .option('--next', 'Include Next.js specific setup')
  .option('--vite', 'Include Vite plugin setup')
  .action(init);

program
  .command('scan')
  .description('Scan project for Maintly opportunities')
  .option('-d, --dir <directory>', 'Directory to scan', '.')
  .option('--fix', 'Automatically fix found issues')
  .action(scan);

program
  .command('build')
  .description('Run Maintly build-time updates')
  .option('-c, --config <path>', 'Path to config file')
  .option('--dry-run', 'Show what would be updated without making changes')
  .action(build);

program.parse();
