function generateHTML(slides, options = {}) {
  const {
    title = 'Presentation',
    theme = '',
    themeName = 'default',
    watch = false
  } = options;

  const slidesHTML = slides.map((slide, index) => `
    <section class="slide" data-index="${index}">
      <div class="slide-content">
        ${slide.content}
      </div>
      ${slide.notes ? `<aside class="notes">${slide.notes}</aside>` : ''}
    </section>
  `).join('\n');

  const watchScript = watch ? `
    <script>
      const ws = new WebSocket('ws://' + window.location.host);
      ws.onmessage = function(event) {
        if (event.data === 'reload') {
          // Fetch new slides and update
          fetch('/api/slides')
            .then(res => res.json())
            .then(data => {
              location.reload();
            });
        }
      };
      ws.onclose = function() {
        console.log('WebSocket closed, attempting reconnect...');
        setTimeout(() => location.reload(), 1000);
      };
    </script>
  ` : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-dark.min.css">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      background: var(--bg-color, #ffffff);
      color: var(--text-color, #333333);
      overflow: hidden;
      font-size: 24px;
      line-height: 1.6;
    }
    
    .presentation {
      width: 100vw;
      height: 100vh;
      position: relative;
    }
    
    .slide {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      display: none;
      background: var(--slide-bg, #ffffff);
      padding: 60px 80px;
      overflow: auto;
    }
    
    .slide.active {
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    
    .slide-content {
      max-width: 1200px;
      margin: 0 auto;
      width: 100%;
    }
    
    .slide-content h1 {
      color: var(--heading-color, #2c3e50);
      margin-bottom: 0.5em;
    }
    
    .slide-content h2,
    .slide-content h3 {
      color: var(--heading-color, #2c3e50);
      margin-top: 0.8em;
      margin-bottom: 0.4em;
    }
    
    .slide-content p {
      margin: 0.5em 0;
    }
    
    .slide-content ul,
    .slide-content ol {
      margin: 0.5em 0 0.5em 1.5em;
    }
    
    .slide-content li {
      margin: 0.3em 0;
    }
    
    .slide-content img {
      max-width: 100%;
      max-height: 60vh;
      display: block;
      margin: 1em auto;
    }
    
    .slide-content pre {
      margin: 1em 0;
      overflow-x: auto;
      font-size: 0.8em;
    }
    
    .slide-content table {
      border-collapse: collapse;
      margin: 1em 0;
      width: 100%;
    }
    
    .slide-content th,
    .slide-content td {
      border: 1px solid var(--text-color, #333);
      padding: 0.5em 1em;
      text-align: left;
    }
    
    .slide-content th {
      background: var(--code-bg, #f4f4f4);
    }
    
    .notes {
      display: none;
    }
    
    /* Progress bar */
    .progress {
      position: fixed;
      bottom: 0;
      left: 0;
      height: 4px;
      background: var(--accent-color, #3498db);
      transition: width 0.3s ease;
      z-index: 100;
    }
    
    /* Slide number */
    .slide-number {
      position: fixed;
      bottom: 20px;
      right: 20px;
      font-size: 14px;
      color: var(--text-color, #333);
      opacity: 0.6;
      z-index: 100;
    }
    
    /* Controls hint */
    .controls-hint {
      position: fixed;
      bottom: 20px;
      left: 20px;
      font-size: 12px;
      color: var(--text-color, #333);
      opacity: 0.4;
      z-index: 100;
    }
    
    /* Theme overrides */
    ${theme}
  </style>
</head>
<body>
  <div class="presentation">
    ${slidesHTML}
  </div>
  
  <div class="progress"></div>
  <div class="slide-number"></div>
  <div class="controls-hint">← → Arrow keys to navigate | F for fullscreen</div>
  
  ${watchScript}
  
  <script>
    const slides = document.querySelectorAll('.slide');
    const progress = document.querySelector('.progress');
    const slideNumber = document.querySelector('.slide-number');
    let currentSlide = 0;
    
    // Load saved position
    const savedSlide = sessionStorage.getItem('mdslide-current');
    if (savedSlide !== null) {
      currentSlide = parseInt(savedSlide, 10);
      if (currentSlide >= slides.length) currentSlide = 0;
    }
    
    function showSlide(index) {
      if (index < 0) index = 0;
      if (index >= slides.length) index = slides.length - 1;
      
      slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
      });
      
      currentSlide = index;
      sessionStorage.setItem('mdslide-current', index);
      
      // Update progress
      const progressWidth = ((index + 1) / slides.length) * 100;
      progress.style.width = progressWidth + '%';
      
      // Update slide number
      slideNumber.textContent = (index + 1) + ' / ' + slides.length;
    }
    
    function nextSlide() {
      showSlide(currentSlide + 1);
    }
    
    function prevSlide() {
      showSlide(currentSlide - 1);
    }
    
    function toggleFullscreen() {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
      } else {
        document.exitFullscreen();
      }
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      switch(e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ':
        case 'PageDown':
          e.preventDefault();
          nextSlide();
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
          e.preventDefault();
          prevSlide();
          break;
        case 'Home':
          e.preventDefault();
          showSlide(0);
          break;
        case 'End':
          e.preventDefault();
          showSlide(slides.length - 1);
          break;
        case 'f':
        case 'F':
          toggleFullscreen();
          break;
      }
    });
    
    // Touch navigation
    let touchStartX = 0;
    document.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
    });
    
    document.addEventListener('touchend', (e) => {
      const touchEndX = e.changedTouches[0].clientX;
      const diff = touchStartX - touchEndX;
      
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          nextSlide();
        } else {
          prevSlide();
        }
      }
    });
    
    // Click navigation (left/right halves)
    document.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') return; // Don't interfere with links
      
      const x = e.clientX;
      const width = window.innerWidth;
      
      if (x < width * 0.3) {
        prevSlide();
      } else if (x > width * 0.7) {
        nextSlide();
      }
    });
    
    // Initialize
    showSlide(currentSlide);
  </script>
</body>
</html>`;
}

module.exports = { generateHTML };
