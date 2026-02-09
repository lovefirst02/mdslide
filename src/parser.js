const MarkdownIt = require('markdown-it');
const hljs = require('highlight.js');
const fs = require('fs');

// Initialize markdown-it with highlight.js
const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  highlight: function (str, lang) {
    if (lang && hljs.getLanguage(lang)) {
      try {
        return `<pre class="hljs"><code class="language-${lang}">` +
               hljs.highlight(str, { language: lang, ignoreIllegals: true }).value +
               '</code></pre>';
      } catch (__) {}
    }
    return `<pre class="hljs"><code>` + md.utils.escapeHtml(str) + '</code></pre>';
  }
});

/**
 * Parse markdown content into slides
 * @param {string} content - Markdown content
 * @returns {Array<{content: string, notes: string}>} Array of slides
 */
function parseSlides(content) {
  // Split by --- (horizontal rule) as slide separator
  // But ignore --- at the very beginning (YAML frontmatter style)
  const slideContents = content
    .split(/^---$/m)
    .filter((slide, index) => {
      // Skip empty slides
      if (!slide.trim()) return false;
      return true;
    });

  return slideContents.map((slideContent, index) => {
    // Check for speaker notes (after <!--notes or ???)
    let mainContent = slideContent;
    let notes = '';
    
    // Support ???-style notes (like reveal.js)
    const notesMatch = slideContent.match(/^\?\?\?\s*$/m);
    if (notesMatch) {
      const parts = slideContent.split(/^\?\?\?\s*$/m);
      mainContent = parts[0];
      notes = parts[1] || '';
    }
    
    // Support HTML comment notes
    const commentMatch = slideContent.match(/<!--\s*notes?\s*\n([\s\S]*?)-->/i);
    if (commentMatch) {
      notes = commentMatch[1];
      mainContent = slideContent.replace(commentMatch[0], '');
    }

    return {
      content: md.render(mainContent.trim()),
      notes: notes.trim(),
      index: index
    };
  });
}

/**
 * Parse a markdown file into slides
 * @param {string} filePath - Path to markdown file
 * @returns {Array<{content: string, notes: string}>} Array of slides
 */
function parseMarkdown(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  return parseSlides(content);
}

/**
 * Get presentation metadata from content
 * @param {string} content - Markdown content
 * @returns {Object} Metadata object
 */
function getMetadata(content) {
  const metadata = {
    title: 'Presentation',
    author: '',
    date: new Date().toLocaleDateString()
  };

  // Extract from first slide's h1
  const titleMatch = content.match(/^#\s+(.+)$/m);
  if (titleMatch) {
    metadata.title = titleMatch[1];
  }

  return metadata;
}

module.exports = {
  parseMarkdown,
  parseSlides,
  getMetadata,
  md
};
