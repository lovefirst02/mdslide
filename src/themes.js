const themes = {
  default: {
    name: 'default',
    description: 'Clean and professional default theme',
    css: `
      :root {
        --bg-color: #ffffff;
        --text-color: #333333;
        --heading-color: #2c3e50;
        --accent-color: #3498db;
        --code-bg: #f4f4f4;
        --slide-bg: #ffffff;
      }
      body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
      h1 { font-size: 2.5em; border-bottom: 3px solid var(--accent-color); padding-bottom: 0.3em; }
      h2 { font-size: 2em; color: var(--accent-color); }
      code { background: var(--code-bg); padding: 0.2em 0.4em; border-radius: 3px; }
      pre.hljs { background: #282c34; color: #abb2bf; border-radius: 8px; padding: 1em; }
      a { color: var(--accent-color); }
      blockquote { border-left: 4px solid var(--accent-color); padding-left: 1em; color: #666; }
      ul, ol { text-align: left; }
    `
  },
  
  dark: {
    name: 'dark',
    description: 'Dark theme for low-light environments',
    css: `
      :root {
        --bg-color: #1a1a2e;
        --text-color: #eaeaea;
        --heading-color: #00d9ff;
        --accent-color: #00d9ff;
        --code-bg: #16213e;
        --slide-bg: #1a1a2e;
      }
      body { font-family: 'Fira Sans', 'Segoe UI', sans-serif; }
      h1 { font-size: 2.5em; color: var(--heading-color); text-shadow: 0 0 10px rgba(0,217,255,0.3); }
      h2 { font-size: 2em; color: #0f4c75; }
      h2 { color: #00d9ff; }
      code { background: var(--code-bg); padding: 0.2em 0.4em; border-radius: 3px; color: #00d9ff; }
      pre.hljs { background: #0f0f23; border: 1px solid #333; border-radius: 8px; padding: 1em; }
      a { color: #00d9ff; }
      blockquote { border-left: 4px solid #00d9ff; padding-left: 1em; color: #aaa; }
      .slide { background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); }
    `
  },
  
  minimal: {
    name: 'minimal',
    description: 'Minimalist black and white theme',
    css: `
      :root {
        --bg-color: #fafafa;
        --text-color: #222;
        --heading-color: #000;
        --accent-color: #000;
        --code-bg: #f0f0f0;
        --slide-bg: #fafafa;
      }
      body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; }
      h1 { font-size: 3em; font-weight: 300; letter-spacing: -0.02em; }
      h2 { font-size: 2em; font-weight: 300; }
      code { background: var(--code-bg); padding: 0.2em 0.4em; font-size: 0.9em; }
      pre.hljs { background: #2d2d2d; border-radius: 4px; padding: 1em; }
      a { color: #000; text-decoration: underline; }
      blockquote { border-left: 2px solid #000; padding-left: 1em; font-style: italic; }
      ul { list-style-type: none; }
      ul li::before { content: "—"; margin-right: 0.5em; }
    `
  },
  
  tech: {
    name: 'tech',
    description: 'Modern tech conference style',
    css: `
      :root {
        --bg-color: #0a0a0a;
        --text-color: #ffffff;
        --heading-color: #00ff88;
        --accent-color: #00ff88;
        --code-bg: #1a1a1a;
        --slide-bg: #0a0a0a;
      }
      body { font-family: 'Inter', 'SF Pro Display', -apple-system, sans-serif; }
      h1 { font-size: 3em; font-weight: 700; color: var(--heading-color); }
      h2 { font-size: 2em; color: #00ff88; }
      code { background: var(--code-bg); padding: 0.2em 0.4em; border-radius: 4px; color: #00ff88; font-family: 'JetBrains Mono', 'Fira Code', monospace; }
      pre.hljs { background: #1e1e1e; border-left: 3px solid #00ff88; border-radius: 4px; padding: 1em; }
      a { color: #00ff88; }
      blockquote { border-left: 3px solid #00ff88; padding-left: 1em; color: #888; }
      .slide { background: linear-gradient(180deg, #0a0a0a 0%, #1a1a2e 100%); }
      strong { color: #00ff88; }
    `
  },
  
  paper: {
    name: 'paper',
    description: 'Elegant paper-like theme',
    css: `
      :root {
        --bg-color: #f9f6f1;
        --text-color: #433422;
        --heading-color: #8b4513;
        --accent-color: #8b4513;
        --code-bg: #f0ebe3;
        --slide-bg: #f9f6f1;
      }
      body { font-family: 'Georgia', 'Times New Roman', serif; }
      h1 { font-size: 2.5em; font-weight: normal; border-bottom: 2px solid var(--accent-color); }
      h2 { font-size: 1.8em; font-weight: normal; color: var(--heading-color); }
      code { background: var(--code-bg); padding: 0.2em 0.4em; border-radius: 2px; font-family: 'Courier New', monospace; }
      pre.hljs { background: #2d2d2d; border-radius: 4px; padding: 1em; box-shadow: 2px 2px 8px rgba(0,0,0,0.1); }
      a { color: var(--accent-color); }
      blockquote { border-left: 3px solid #ddd; padding-left: 1em; font-style: italic; color: #666; }
      .slide { box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
    `
  }
};

function getThemeCSS(themeName) {
  const theme = themes[themeName] || themes.default;
  return theme.css;
}

function getAvailableThemes() {
  return Object.values(themes).map(t => ({
    name: t.name,
    description: t.description
  }));
}

module.exports = {
  themes,
  getThemeCSS,
  getAvailableThemes
};
