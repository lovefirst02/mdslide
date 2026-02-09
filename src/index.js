// Main entry point for mdslide

const { parseMarkdown, parseSlides, getMetadata } = require('./parser');
const { startServer } = require('./server');
const { exportPDF } = require('./pdf');
const { createSamplePresentation } = require('./init');
const { getThemeCSS, getAvailableThemes, themes } = require('./themes');
const { generateHTML } = require('./template');

module.exports = {
  // Parser
  parseMarkdown,
  parseSlides,
  getMetadata,
  
  // Server
  startServer,
  
  // PDF
  exportPDF,
  
  // Init
  createSamplePresentation,
  
  // Themes
  getThemeCSS,
  getAvailableThemes,
  themes,
  
  // Template
  generateHTML
};
