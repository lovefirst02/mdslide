# mdslide 🎯

A simple CLI tool to convert Markdown files into beautiful HTML presentations.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen.svg)

## Features

- 📝 **Markdown-based** - Write slides in familiar Markdown syntax
- 🎨 **Multiple themes** - 5 built-in themes (default, dark, minimal, tech, paper)
- 💻 **Code highlighting** - Syntax highlighting for 100+ languages via highlight.js
- 🔄 **Live reload** - Auto-refresh on file changes with `--watch`
- 📄 **PDF export** - Generate PDF presentations with `--pdf`
- ⌨️ **Keyboard navigation** - Arrow keys, space, and more
- 📱 **Touch support** - Swipe to navigate on mobile
- 🖥️ **Fullscreen mode** - Press F for fullscreen

## Installation

```bash
# Clone the repository
git clone https://github.com/lovefirst02/mdslide.git
cd mdslide

# Install dependencies
npm install

# Link for global usage
npm link
```

## Usage

### Create a Sample Presentation

```bash
mdslide init
# Creates slides.md with a sample presentation

mdslide init -o my-talk.md
# Create with custom filename
```

### Start Presentation Server

```bash
mdslide slides.md
# Opens browser at http://localhost:3000
```

### Use Different Themes

```bash
mdslide slides.md --theme dark
mdslide slides.md --theme minimal
mdslide slides.md --theme tech
mdslide slides.md --theme paper
```

### Live Reload (Watch Mode)

```bash
mdslide slides.md --watch
# Auto-refreshes browser when file changes
```

### Export to PDF

```bash
mdslide slides.md --pdf
# Creates slides.pdf

mdslide slides.md --pdf output.pdf
# Creates output.pdf
```

### List Available Themes

```bash
mdslide themes
```

## Writing Slides

### Slide Separator

Use `---` (three dashes on a line by itself) to separate slides:

```markdown
# First Slide

Content here

---

# Second Slide

More content

---

# Third Slide

Even more content
```

### Code Blocks

Use fenced code blocks with language hints:

````markdown
```javascript
function hello(name) {
  console.log(`Hello, ${name}!`);
}
```

```python
def greet(name):
    print(f"Hello, {name}!")
```
````

### Speaker Notes

Add speaker notes (not shown in presentation) using `???`:

```markdown
# My Slide

Visible content

???

These are speaker notes.
Only you can see them!
```

Or use HTML comments:

```markdown
# My Slide

Visible content

<!-- notes
Speaker notes here
-->
```

### Images

```markdown
![Alt text](path/to/image.png)
```

### Tables

```markdown
| Feature | Status |
|---------|--------|
| Markdown | ✅ |
| Themes | ✅ |
| PDF | ✅ |
```

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| → / ↓ / Space / PageDown | Next slide |
| ← / ↑ / PageUp | Previous slide |
| Home | First slide |
| End | Last slide |
| F | Toggle fullscreen |

## Available Themes

| Theme | Description |
|-------|-------------|
| `default` | Clean and professional |
| `dark` | Dark theme for low-light environments |
| `minimal` | Minimalist black and white |
| `tech` | Modern tech conference style |
| `paper` | Elegant paper-like theme |

## CLI Options

```
Usage: mdslide [options] [command] [file]

Commands:
  init              Create a sample presentation file
  themes            List available themes

Arguments:
  file              Markdown file to present

Options:
  -V, --version     Output version number
  -t, --theme       Presentation theme (default: "default")
  -p, --port        Server port (default: "3000")
  -w, --watch       Watch for file changes
  --pdf [output]    Export to PDF
  --no-open         Do not open browser automatically
  -h, --help        Display help
```

## Project Structure

```
mdslide/
├── bin/
│   └── mdslide.js      # CLI entry point
├── src/
│   ├── index.js        # Main exports
│   ├── parser.js       # Markdown parser
│   ├── server.js       # Express server
│   ├── template.js     # HTML template generator
│   ├── themes.js       # Theme definitions
│   ├── pdf.js          # PDF export
│   └── init.js         # Sample file creator
├── package.json
└── README.md
```

## Dependencies

- [markdown-it](https://github.com/markdown-it/markdown-it) - Markdown parser
- [highlight.js](https://highlightjs.org/) - Syntax highlighting
- [express](https://expressjs.com/) - Web server
- [ws](https://github.com/websockets/ws) - WebSocket for live reload
- [chokidar](https://github.com/paulmillr/chokidar) - File watching
- [puppeteer](https://pptr.dev/) - PDF generation
- [commander](https://github.com/tj/commander.js/) - CLI framework
- [chalk](https://github.com/chalk/chalk) - Terminal colors

## License

MIT License - see [LICENSE](LICENSE) for details.

## Author

Hao0x0

---

Made with ❤️ and Markdown
