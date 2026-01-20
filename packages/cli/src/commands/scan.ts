import * as fs from 'fs';
import * as path from 'path';
import { glob } from 'fs';

interface ScanOptions {
  dir?: string;
  fix?: boolean;
}

interface ScanResult {
  file: string;
  line: number;
  type: 'year' | 'timestamp' | 'env';
  issue: string;
  suggestion: string;
  canAutoFix: boolean;
}

// Patterns to detect
const YEAR_PATTERNS = [
  /©\s*20\d{2}(?![-–])/g,  // © 2023 (not a range)
  /copyright\s*20\d{2}(?![-–])/gi,
  /\(c\)\s*20\d{2}(?![-–])/gi,
];

const HARDCODED_DATES = [
  /last\s+updated[:\s]+\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}/gi,
  /updated\s+on[:\s]+\w+\s+\d{1,2},?\s+\d{4}/gi,
];

export async function scan(options: ScanOptions): Promise<void> {
  const chalk = (await import('chalk')).default;
  const ora = (await import('ora')).default;

  const cwd = options.dir ? path.resolve(options.dir) : process.cwd();

  console.log();
  console.log(chalk.bold.cyan('🔍 Scanning for Maintly opportunities...'));
  console.log(chalk.gray(`Directory: ${cwd}`));
  console.log();

  const spinner = ora('Scanning files...').start();

  try {
    const results: ScanResult[] = [];
    const files = await getFilesToScan(cwd);

    spinner.text = `Scanning ${files.length} files...`;

    for (const file of files) {
      const fileResults = await scanFile(file, cwd);
      results.push(...fileResults);
    }

    spinner.stop();

    if (results.length === 0) {
      console.log(chalk.green('✨ No issues found! Your project looks great.'));
      console.log();
      return;
    }

    console.log(chalk.yellow(`Found ${results.length} opportunities:`));
    console.log();

    // Group by type
    const byType = groupBy(results, 'type');

    // Year issues
    if (byType.year?.length) {
      console.log(chalk.bold.yellow('📅 Hardcoded Years'));
      for (const result of byType.year) {
        const relativePath = path.relative(cwd, result.file);
        console.log(`  ${chalk.cyan(relativePath)}:${chalk.gray(result.line)}`);
        console.log(`    ${chalk.red('→')} ${result.issue}`);
        console.log(`    ${chalk.green('→')} ${result.suggestion}`);
        console.log();
      }
    }

    // Timestamp issues
    if (byType.timestamp?.length) {
      console.log(chalk.bold.yellow('🕐 Hardcoded Timestamps'));
      for (const result of byType.timestamp) {
        const relativePath = path.relative(cwd, result.file);
        console.log(`  ${chalk.cyan(relativePath)}:${chalk.gray(result.line)}`);
        console.log(`    ${chalk.red('→')} ${result.issue}`);
        console.log(`    ${chalk.green('→')} ${result.suggestion}`);
        console.log();
      }
    }

    // Summary
    console.log(chalk.bold('Summary:'));
    console.log(`  ${chalk.yellow('⚠')}  ${results.length} total opportunities found`);
    
    const autoFixable = results.filter(r => r.canAutoFix).length;
    if (autoFixable > 0) {
      console.log(`  ${chalk.green('✓')}  ${autoFixable} can be auto-fixed with --fix`);
    }

    console.log();
    console.log(chalk.gray('Run `maintly init` to set up automatic handling.'));
    console.log();

  } catch (error) {
    spinner.fail('Scan failed');
    console.error(error);
    process.exit(1);
  }
}

async function getFilesToScan(cwd: string): Promise<string[]> {
  const extensions = ['.html', '.htm', '.jsx', '.tsx', '.js', '.ts', '.vue', '.svelte', '.md', '.mdx'];
  const ignoreDirs = ['node_modules', '.git', 'dist', 'build', '.next', '.nuxt', 'coverage'];

  const files: string[] = [];

  function walkDir(dir: string): void {
    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        if (!ignoreDirs.includes(entry.name) && !entry.name.startsWith('.')) {
          walkDir(fullPath);
        }
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase();
        if (extensions.includes(ext)) {
          files.push(fullPath);
        }
      }
    }
  }

  walkDir(cwd);
  return files;
}

async function scanFile(filePath: string, _cwd: string): Promise<ScanResult[]> {
  const results: ScanResult[] = [];
  
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    const lines = content.split('\n');

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const lineNum = i + 1;

      // Check for hardcoded years
      for (const pattern of YEAR_PATTERNS) {
        pattern.lastIndex = 0;
        const match = pattern.exec(line);
        if (match) {
          results.push({
            file: filePath,
            line: lineNum,
            type: 'year',
            issue: `Hardcoded year: "${match[0]}"`,
            suggestion: 'Use <AutoYear /> or data-maintly="year"',
            canAutoFix: true,
          });
        }
      }

      // Check for hardcoded dates
      for (const pattern of HARDCODED_DATES) {
        pattern.lastIndex = 0;
        const match = pattern.exec(line);
        if (match) {
          results.push({
            file: filePath,
            line: lineNum,
            type: 'timestamp',
            issue: `Hardcoded date: "${match[0]}"`,
            suggestion: 'Use <LastUpdated /> or data-maintly="last-updated"',
            canAutoFix: false,
          });
        }
      }
    }
  } catch {
    // Skip files that can't be read
  }

  return results;
}

function groupBy<T>(array: T[], key: keyof T): Record<string, T[]> {
  return array.reduce((acc, item) => {
    const group = String(item[key]);
    if (!acc[group]) {
      acc[group] = [];
    }
    acc[group].push(item);
    return acc;
  }, {} as Record<string, T[]>);
}
