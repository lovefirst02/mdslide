const express = require('express');
const path = require('path');
const fs = require('fs');
const { WebSocketServer } = require('ws');
const chokidar = require('chokidar');
const chalk = require('chalk');
const open = require('open');

const { parseMarkdown, getMetadata } = require('./parser');
const { getThemeCSS } = require('./themes');
const { generateHTML } = require('./template');

function startServer(filePath, options = {}) {
  const {
    port = 3000,
    theme = 'default',
    watch = false,
    open: autoOpen = true
  } = options;

  const app = express();
  
  // Serve static files
  app.use('/static', express.static(path.join(__dirname, '../static')));

  // Main route
  app.get('/', (req, res) => {
    try {
      const content = fs.readFileSync(filePath, 'utf-8');
      const slides = parseMarkdown(filePath);
      const metadata = getMetadata(content);
      const themeCSS = getThemeCSS(theme);
      
      const html = generateHTML(slides, {
        title: metadata.title,
        theme: themeCSS,
        themeName: theme,
        watch: watch
      });
      
      res.send(html);
    } catch (error) {
      res.status(500).send(`Error: ${error.message}`);
    }
  });

  // API to get slides as JSON (for live reload)
  app.get('/api/slides', (req, res) => {
    try {
      const slides = parseMarkdown(filePath);
      res.json({ slides });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  const server = app.listen(port, () => {
    const url = `http://localhost:${port}`;
    console.log(chalk.green(`\n🎯 mdslide server running!\n`));
    console.log(chalk.white(`   File:  ${chalk.cyan(filePath)}`));
    console.log(chalk.white(`   Theme: ${chalk.cyan(theme)}`));
    console.log(chalk.white(`   URL:   ${chalk.cyan(url)}\n`));
    
    if (watch) {
      console.log(chalk.yellow(`   👀 Watching for changes...\n`));
    }
    
    console.log(chalk.gray(`   Press Ctrl+C to stop\n`));
    
    if (autoOpen) {
      open(url);
    }
  });

  // WebSocket for live reload
  if (watch) {
    const wss = new WebSocketServer({ server });
    const clients = new Set();

    wss.on('connection', (ws) => {
      clients.add(ws);
      ws.on('close', () => clients.delete(ws));
    });

    // Watch file for changes
    const watcher = chokidar.watch(filePath, {
      persistent: true,
      ignoreInitial: true
    });

    watcher.on('change', () => {
      console.log(chalk.yellow(`   📝 File changed, reloading...`));
      clients.forEach(client => {
        if (client.readyState === 1) {
          client.send('reload');
        }
      });
    });

    process.on('SIGINT', () => {
      watcher.close();
      server.close();
      process.exit();
    });
  }

  return server;
}

module.exports = { startServer };
