const fs = require('fs');
const path = require('path');
const chalk = require('chalk');

const sampleContent = `# Welcome to mdslide 🎯

A simple Markdown presentation tool

---

## Features

- 📝 Write slides in Markdown
- 🎨 Multiple themes available
- 💻 Syntax highlighting for code
- 👀 Live reload with --watch
- 📄 Export to PDF

---

## Slide Separator

Use \`---\` (three dashes) to separate slides

\`\`\`markdown
# Slide 1

Content here

---

# Slide 2

More content
\`\`\`

---

## Code Highlighting

Supports 100+ languages!

\`\`\`javascript
function greet(name) {
  console.log(\`Hello, \${name}!\`);
}

greet('World');
\`\`\`

---

## Python Example

\`\`\`python
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

print([fibonacci(i) for i in range(10)])
\`\`\`

---

## Available Themes

| Theme | Description |
|-------|-------------|
| default | Clean and professional |
| dark | Dark mode for presentations |
| minimal | Minimalist black and white |
| tech | Modern tech conference style |
| paper | Elegant paper-like theme |

---

## Navigation

- **Arrow keys** → Navigate slides
- **Space** → Next slide  
- **F** → Toggle fullscreen
- **Home/End** → First/Last slide

Touch and click navigation also supported!

---

## CLI Commands

\`\`\`bash
# Create sample presentation
mdslide init

# Start presentation server
mdslide slides.md

# Use a different theme
mdslide slides.md --theme dark

# Watch for changes (live reload)
mdslide slides.md --watch

# Export to PDF
mdslide slides.md --pdf output.pdf
\`\`\`

---

## Speaker Notes

Add notes with \`???\` marker:

\`\`\`markdown
# My Slide

Content visible to audience

???

These are speaker notes
(not shown in presentation)
\`\`\`

---

# Thank You! 🙏

Start creating your presentation:

\`\`\`bash
mdslide init -o my-talk.md
\`\`\`

Happy presenting! 🎉
`;

function createSamplePresentation(filename = 'slides.md') {
  const outputPath = path.resolve(filename);
  
  if (fs.existsSync(outputPath)) {
    console.log(chalk.yellow(`⚠️  File already exists: ${outputPath}`));
    console.log(chalk.yellow(`   Use a different filename with: mdslide init -o <filename>`));
    return;
  }
  
  fs.writeFileSync(outputPath, sampleContent, 'utf-8');
  
  console.log(chalk.green(`\n✅ Created sample presentation: ${chalk.cyan(filename)}\n`));
  console.log(chalk.white(`   Start presenting with:\n`));
  console.log(chalk.cyan(`   mdslide ${filename}\n`));
  console.log(chalk.white(`   Or with live reload:\n`));
  console.log(chalk.cyan(`   mdslide ${filename} --watch\n`));
}

module.exports = { createSamplePresentation };
