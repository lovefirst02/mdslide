#!/usr/bin/env node

const { program } = require('commander');
const path = require('path');
const fs = require('fs');
const chalk = require('chalk');

const { startServer } = require('../src/server');
const { parseMarkdown } = require('../src/parser');
const { exportPDF } = require('../src/pdf');
const { createSamplePresentation } = require('../src/init');
const { getAvailableThemes } = require('../src/themes');

const packageJson = require('../package.json');

program
  .name('mdslide')
  .description('Convert Markdown files into beautiful HTML presentations')
  .version(packageJson.version);

program
  .command('init')
  .description('Create a sample presentation file')
  .option('-o, --output <file>', 'Output filename', 'slides.md')
  .action((options) => {
    createSamplePresentation(options.output);
  });

program
  .command('themes')
  .description('List available themes')
  .action(() => {
    const themes = getAvailableThemes();
    console.log(chalk.bold('\n📎 Available themes:\n'));
    themes.forEach(theme => {
      console.log(`  • ${chalk.cyan(theme.name)} - ${theme.description}`);
    });
    console.log();
  });

program
  .argument('[file]', 'Markdown file to present')
  .option('-t, --theme <theme>', 'Presentation theme', 'default')
  .option('-p, --port <port>', 'Server port', '3000')
  .option('-w, --watch', 'Watch for file changes')
  .option('--pdf [output]', 'Export to PDF')
  .option('--no-open', 'Do not open browser automatically')
  .action(async (file, options) => {
    if (!file) {
      program.help();
      return;
    }

    const filePath = path.resolve(file);
    
    if (!fs.existsSync(filePath)) {
      console.error(chalk.red(`Error: File not found: ${filePath}`));
      process.exit(1);
    }

    const themes = getAvailableThemes().map(t => t.name);
    if (!themes.includes(options.theme)) {
      console.error(chalk.red(`Error: Unknown theme "${options.theme}"`));
      console.log(chalk.yellow(`Available themes: ${themes.join(', ')}`));
      process.exit(1);
    }

    if (options.pdf) {
      const outputPath = typeof options.pdf === 'string' 
        ? options.pdf 
        : filePath.replace(/\.md$/, '.pdf');
      
      console.log(chalk.blue(`📄 Exporting PDF to: ${outputPath}`));
      await exportPDF(filePath, outputPath, options.theme);
      console.log(chalk.green(`✅ PDF exported successfully!`));
    } else {
      startServer(filePath, {
        port: parseInt(options.port),
        theme: options.theme,
        watch: options.watch,
        open: options.open
      });
    }
  });

program.parse();
