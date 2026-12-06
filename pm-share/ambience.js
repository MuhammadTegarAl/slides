/*
 * Ambient-only interpretation of the live Built by Tegar hero's pixel arcade.
 * No gameplay, inputs, scores, focus targets, storage, or external dependencies.
 */
(() => {
  'use strict';
  const deck = document.querySelector('#deck');
  if (!deck) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'deck-ambience';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.setAttribute('role', 'presentation');
  const context = canvas.getContext('2d');
  if (!context) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const modes = ['snake', 'pong', 'tetris', 'invaders', 'pacman'];
  const slides = [...deck.querySelectorAll('.slide')];
  const invader = ['0011100', '0111110', '1101011', '1111111', '0010100', '0100010'];
  const ghost = ['0011100', '0111110', '1101011', '1111111', '1111111', '1010101'];
  const ship = ['0001000', '0011100', '0111110', '1111111', '1011101'];
  const tetrominoes = [[[0, 0], [1, 0], [2, 0], [1, 1]], [[0, 0], [1, 0], [0, 1], [1, 1]], [[0, 0], [0, 1], [0, 2], [1, 2]]];
  let active = null;
  let mode = modes[0];
  let width = 0;
  let height = 0;
  let protectedAreas = [];
  let palette = [];
  let frame = null;
  let lastFrame = 0;
  let elapsed = 0;
  let previousTime = null;

  function sprite(pattern, x, y, size, color) {
    context.fillStyle = color;
    pattern.forEach((row, rowIndex) => [...row].forEach((pixel, columnIndex) => {
      if (pixel === '1') context.fillRect(Math.round(x + columnIndex * size), Math.round(y + rowIndex * size), size, size);
    }));
  }

  function perimeterPoint(distance, inset = width < 760 ? 6 : 25) {
    const w = Math.max(1, width - inset * 2);
    const h = Math.max(1, height - inset * 2);
    const length = (w + h) * 2;
    let position = ((distance % length) + length) % length;
    if (position < w) return [inset + position, inset];
    position -= w;
    if (position < h) return [width - inset, inset + position];
    position -= h;
    if (position < w) return [width - inset - position, height - inset];
    return [inset, height - inset - (position - w)];
  }

  function drawSnake(t) {
    const perimeter = Math.max(1, 2 * (width + height - (width < 760 ? 24 : 100)));
    for (let snake = 0; snake < 2; snake++) {
      for (let cell = 11; cell >= 0; cell--) {
        const [x, y] = perimeterPoint(t * 22 + snake * perimeter / 2 - cell * 11);
        context.fillStyle = cell === 0 ? palette[1] : palette[snake ? 2 : 0];
        context.globalAlpha = .5 + (1 - cell / 12) * .4;
        context.fillRect(Math.round(x), Math.round(y), 6, 6);
      }
    }
    const [x, y] = perimeterPoint(perimeter * .31, width < 760 ? 8 : 29);
    context.fillStyle = palette[2];
    context.globalAlpha = .65;
    context.fillRect(Math.round(x), Math.round(y), 5, 5);
  }

  function drawPong(t) {
    const travel = Math.max(1, width - 80);
    const cycle = (t * 24) % (travel * 2);
    const x = 40 + (cycle < travel ? cycle : travel * 2 - cycle);
    const y = width < 760 ? 7 + (Math.sin(t * .48) + 1) * 3 : 28 + (Math.sin(t * .48) + 1) * 12;
    const paddle = width < 760 ? 4 : 24;
    context.fillStyle = palette[0];
    context.fillRect(paddle, Math.round(y - 10), 5, 30);
    context.fillStyle = palette[1];
    context.fillRect(width - paddle - 5, Math.round(y - 10), 5, 30);
    context.fillStyle = palette[2];
    context.fillRect(Math.round(x), Math.round(y), 6, 6);
    // A second quiet rally follows the opposite edge.
    context.fillStyle = palette[1];
    context.fillRect(Math.round(width - x), Math.round(height - y), 5, 5);
    context.fillStyle = palette[0];
    context.fillRect(paddle, Math.round(height - y - 10), 5, 30);
    context.fillRect(width - paddle - 5, Math.round(height - y - 10), 5, 30);
  }

  function drawTetris(t) {
    for (let i = 0; i < 6; i++) {
      const shape = tetrominoes[i % tetrominoes.length];
      const x = i % 2 ? width - (width < 760 ? 18 : 42) : width < 760 ? 4 : 22;
      const span = height + 100;
      const y = ((t * 11 + i * span / 6) % span) - 50;
      context.fillStyle = palette[i % palette.length];
      shape.forEach(([column, row]) => context.fillRect(x + column * 7, Math.round(y) + row * 7, 5, 5));
    }
  }

  function drawInvaders(t) {
    const spacing = width < 760 ? 100 : 175;
    const offset = Math.sin(t * .22) * 18;
    for (let i = 0; i < Math.max(2, Math.floor(width / spacing)); i++) {
      sprite(invader, 40 + i * spacing + offset, width < 760 ? 3 : 24, 2, palette[i % palette.length]);
    }
    sprite(ship, width * .72 + Math.sin(t * .28) * width * .12, height - (width < 760 ? 16 : 42), 2, palette[0]);
  }

  function drawPacman(t) {
    const path = Math.max(1, width - 80);
    const x = 30 + (t * 16) % path;
    const y = height - (width < 760 ? 10 : 30);
    const open = .18 + (Math.sin(t * 3) + 1) * .14;
    context.fillStyle = palette[0];
    context.beginPath();
    context.moveTo(x, y);
    context.arc(x, y, 8, open, Math.PI * 2 - open);
    context.closePath();
    context.fill();
    for (let dot = x + 22; dot < Math.min(width - 30, x + 140); dot += 23) {
      context.fillStyle = palette[2];
      context.fillRect(Math.round(dot), y - 1, 2, 2);
    }
    sprite(ghost, ((x - 45 + path) % path) + 20, y - 7, 2, palette[1]);
    sprite(ghost, width - (width < 760 ? 16 : 38), 30 + (Math.sin(t * .25) + 1) * height * .12, 2, palette[2]);
  }

  function measure() {
    if (!active) return;
    const bounds = active.getBoundingClientRect();
    width = active.clientWidth;
    height = active.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    const pixelWidth = Math.round(width * ratio);
    const pixelHeight = Math.round(height * ratio);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    // Keep one viewport-sized canvas in place as a mobile slide scrolls.
    canvas.style.top = `${active.scrollTop}px`;
    canvas.style.height = `${height}px`;
    const padding = width < 760 ? 12 : 18;
    const light = active.classList.contains('light');
    palette = light ? ['#8a713b', '#68713f', '#b66d38'] : ['#d49a3a', '#8aac55', '#c66a32'];
    // Never draw under text, images, tables, links, or their immediate margins.
    protectedAreas = [...active.querySelectorAll('.slide-header,h1,h2,h3,h4,p,li,dt,dd,table,img,a,.partner-logos')]
      .filter(element => !element.closest('[hidden]'))
      .map(element => {
        const rect = element.getBoundingClientRect();
        return { x: rect.left - bounds.left - padding, y: rect.top - bounds.top - padding, width: rect.width + padding * 2, height: rect.height + padding * 2 };
      });
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    context.globalAlpha = .8;
    const t = elapsed / 1000;
    if (mode === 'snake') drawSnake(t);
    else if (mode === 'pong') drawPong(t);
    else if (mode === 'tetris') drawTetris(t);
    else if (mode === 'invaders') drawInvaders(t);
    else drawPacman(t);
    context.globalAlpha = 1;
    protectedAreas.forEach(rect => context.clearRect(rect.x, rect.y, rect.width, rect.height));
  }

  function stop() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    previousTime = null;
    lastFrame = 0;
  }

  function tick(time) {
    frame = null;
    if (document.hidden || reducedMotion.matches || !active) return;
    if (previousTime !== null) elapsed += Math.min(100, time - previousTime);
    previousTime = time;
    if (time - lastFrame >= 1000 / 24) {
      draw();
      lastFrame = time;
    }
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    const slide = slides.find(element => !element.hidden);
    if (!slide) { stop(); return; }
    if (slide !== active) {
      if (active) active.removeEventListener('scroll', measure);
      active = slide;
      mode = modes[slides.indexOf(active) % modes.length];
      active.prepend(canvas);
      active.addEventListener('scroll', measure, { passive: true });
      resize.disconnect();
      resize.observe(active);
    }
    measure();
    if (reducedMotion.matches || document.hidden) {
      stop();
      context.clearRect(0, 0, width, height);
    } else if (frame === null) {
      frame = requestAnimationFrame(tick);
    }
  }

  const resize = new ResizeObserver(measure);
  const observer = new MutationObserver(sync);
  observer.observe(deck, { subtree: true, attributes: true, attributeFilter: ['hidden', 'class'] });
  reducedMotion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('resize', measure, { passive: true });
  window.addEventListener('load', measure);
  document.fonts?.ready.then(measure);
  sync();
})();
