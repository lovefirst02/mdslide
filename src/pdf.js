const chalk = require('chalk');

async function exportPDF(filePath, outputPath, theme = 'default') {
  console.log(chalk.yellow('\n⚠️  PDF export requires Puppeteer.'));
  console.log(chalk.white('\n   To enable PDF export, install Puppeteer:\n'));
  console.log(chalk.cyan('   npm install puppeteer\n'));
  console.log(chalk.white('   Then run:\n'));
  console.log(chalk.cyan(`   mdslide ${filePath} --pdf ${outputPath}\n`));
  console.log(chalk.gray('   Tip: You can also use your browser\'s print function (Ctrl/Cmd+P)'));
  console.log(chalk.gray('   and save as PDF for a quick solution.\n'));
  
  process.exit(1);
}

// Check if puppeteer is available and use it
let puppeteerAvailable = false;
try {
  require.resolve('puppeteer');
  puppeteerAvailable = true;
} catch (e) {
  // puppeteer not installed
}

if (puppeteerAvailable) {
  const puppeteer = require('puppeteer');
  const { startServer } = require('./server');
  
  module.exports.exportPDF = async function(filePath, outputPath, theme = 'default') {
    let server = null;
    let browser = null;
    
    try {
      // Start a temporary server
      const port = 9876 + Math.floor(Math.random() * 1000);
      
      server = await new Promise((resolve) => {
        const srv = startServer(filePath, {
          port,
          theme,
          watch: false,
          open: false
        });
        
        // Give server time to start
        setTimeout(() => resolve(srv), 1000);
      });

      // Launch puppeteer
      browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      });
      
      const page = await browser.newPage();
      
      // Set viewport to 16:9 aspect ratio
      await page.setViewport({
        width: 1920,
        height: 1080
      });

      await page.goto(`http://localhost:${port}`, {
        waitUntil: 'networkidle0'
      });

      // Get total slides count
      const slidesCount = await page.evaluate(() => {
        return document.querySelectorAll('.slide').length;
      });

      console.log(chalk.blue(`   📊 Found ${slidesCount} slides`));

      // Generate PDF
      await page.pdf({
        path: outputPath,
        format: 'A4',
        landscape: true,
        printBackground: true,
        margin: { top: 0, bottom: 0, left: 0, right: 0 }
      });

    } catch (error) {
      console.error(chalk.red(`Error generating PDF: ${error.message}`));
      throw error;
    } finally {
      if (browser) {
        await browser.close();
      }
      if (server) {
        server.close();
      }
    }
  };
} else {
  module.exports = { exportPDF };
}
