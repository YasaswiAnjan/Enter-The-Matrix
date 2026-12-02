/**
 * Enter The Matrix — Digital Rain
 *
 * A faithful, vanilla (no dependencies) HTML5 Canvas recreation of the
 * "digital rain" effect from the movie The Matrix.
 *
 * Technique
 *   - One rain "column" per screen column.
 *   - `drops` tracks the current row of each column (in font units).
 *   - A per-column phase offset + a smooth speed wobble turns the
 *     monotonically scrolling rows into coherent vertical streams (the
 *     classic Matrix look) instead of a uniform snowfall.
 *   - A semi-transparent black backdrop acts as a fading trail.
 *   - time since the last frame feeds an accumulator so the rain scrolls
 *     at the same speed regardless of display refresh rate.
 */

(() => {
  'use strict';

  const canvas = document.getElementById('matrix');
  const ctx = canvas.getContext('2d');

  // --- Configuration (synced with the UI) ---
  const config = {
    running: true,
    speed: 8,        // 1..20
    charset: 'both', // 'both' | 'katakana' | 'ascii' | 'numbers'
    color: '#0F0',
    density: 12,     // 4..24 columns
  };

  const CHAR_SETS = {
    katakana: 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン',
    ascii: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    numbers: '0123456789',
  };

  const ALL = Object.values(CHAR_SETS).join('');

  function resolveCharset(key) {
    if (key === 'numbers') return CHAR_SETS.numbers;
    if (key === 'ascii') return CHAR_SETS.ascii;
    if (key === 'katakana') return CHAR_SETS.katakana;
    return ALL; // 'both'
  }

  // --- Sizing (retina-capable) ---
  let dpr = 1;

  function resize() {
    dpr = window.devicePixelRatio || 1;
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    initRain();
  }

  // --- Rain state ---
  let drops = null;
  let offsets = null;
  let charset = resolveCharset(config.charset);

  function initRain() {
    const cols = config.density;
    drops = new Float64Array(cols);
    offsets = new Float64Array(cols);
    for (let i = 0; i < cols; i++) {
      drops[i] = -Math.random() * 60; // start just above the top
      offsets[i] = Math.random() * 0.15; // per-column phase spread
    }
  }

  // --- Animation loop ---
  const FONT_SIZE = 18;
  const STREAM_SPREAD = 0.065; // phase gap between adjacent columns
  let lastTime = 0;
  let accumulator = 0;

  function frame(now) {
    if (!config.running) {
      requestAnimationFrame(frame); // freeze but keep the paint loop alive
      return;
    }

    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    accumulator += dt;

    const w = window.innerWidth;
    const h = window.innerHeight;

    // 1. Fading trail
    ctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
    ctx.fillRect(0, 0, w, h);

    // 2. Rain
    ctx.fillStyle = config.color;
    ctx.font = `${FONT_SIZE}px monospace`;

    const charCount = charset.length;
    for (let i = 0; i < drops.length; i++) {
      const y = drops[i] * FONT_SIZE;
      const phase = i * STREAM_SPREAD + offsets[i];
      // Wave: offset grows with column → coherent vertical streams.
      const idx = Math.floor((y / FONT_SIZE + phase) % charCount);
      const ch = charset.charAt(idx);

      ctx.fillText(ch, i * FONT_SIZE, y);

      // Slight horizontal sway per column (keeps it from looking robotic)
      drops[i] += config.speed * (1 + 0.3 * Math.sin(now / 900 + offsets[i] * 7));
      if (y > h + FONT_SIZE * 0.8) {
        drops[i] = -Math.random() * FONT_SIZE * 0.6;
      }
    }

    requestAnimationFrame(frame);
  }

  // --- Controls wiring ---
  const $ = (id) => document.getElementById(id);

  function bindPause() {
    $('pause').addEventListener('click', () => {
      config.running = !config.running;
      $('pause').textContent = config.running ? 'Pause' : 'Play';
    });
  }

  function bindSpeed() {
    $('speed').addEventListener('input', () => {
      config.speed = parseFloat($('speed').value);
    });
  }

  function bindCharset() {
    $('charset').addEventListener('change', () => {
      config.charset = $('charset').value;
      charset = resolveCharset(config.charset);
      initRain(); // re-phase streams for the new character set
    });
  }

  function bindColor() {
    $('color').addEventListener('input', () => {
      config.color = $('color').value;
    });
  }

  function bindDensity() {
    $('density').addEventListener('input', () => {
      config.density = parseInt($('density').value, 10);
      initRain();
    });
  }

  function bindKeyboard() {
    document.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
      if (e.code === 'Space') {
        e.preventDefault();
        $('pause').click();
      } else if (e.key === 'r' || e.key === 'R') {
        // Reset everything to defaults
        config.speed = 8;
        config.charset = 'both';
        config.color = '#0F0';
        config.density = 12;
        $('speed').value = 8;
        $('charset').value = 'both';
        $('color').value = '#0F0';
        $('density').value = 12;
        charset = resolveCharset(config.charset);
        initRain();
      }
    });
  }

  function bindReducedMotion() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      config.running = false; // honor the OS setting
      $('pause').textContent = 'Play';
    }
  }

  // --- Boot ---
  bindPause();
  bindSpeed();
  bindCharset();
  bindColor();
  bindDensity();
  bindKeyboard();
  bindReducedMotion();

  // Recreate streams on resize so columns always match the viewport.
  window.addEventListener('resize', resize);

  // Start the rain.
  resize();
  requestAnimationFrame(frame);
})();
