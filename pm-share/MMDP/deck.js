(() => {
  'use strict';
  const slides = [...document.querySelectorAll('.slide')];
  const previous = document.querySelector('#previous');
  const next = document.querySelector('#next');
  const fullscreen = document.querySelector('#fullscreen');
  let current = 0;
  let touchStart = null;

  function goTo(index, updateHash = true) {
    const moveFocus = slides.some(slide => slide.contains(document.activeElement));
    current = Math.max(0, Math.min(slides.length - 1, index));
    slides.forEach((slide, i) => {
      slide.hidden = i !== current;
      slide.classList.toggle('is-active', i === current);
      if (i === current) slide.scrollTop = 0;
    });
    previous.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    document.querySelector('#counter').textContent = `${String(current + 1).padStart(2, '0')} / ${slides.length}`;
    document.querySelector('#progress-fill').style.width = `${(current + 1) / slides.length * 100}%`;
    document.title = `${current + 1} / ${slides.length} — Journey ownership — MMDP`;
    if (updateHash) history.replaceState(null, '', `#slide-${current + 1}`);
    if (moveFocus) {
      const heading = slides[current].querySelector('h1, h2');
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      document.querySelector('#announcement').textContent = 'Fullscreen is unavailable. Use your browser’s fullscreen command.';
    }
  }

  previous.addEventListener('click', () => goTo(current - 1));
  next.addEventListener('click', () => goTo(current + 1));
  fullscreen.addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', () => fullscreen.setAttribute('aria-pressed', String(!!document.fullscreenElement)));
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
    if (event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    if ((event.key === ' ' || event.key === 'Enter') && event.target.closest('button, a')) return;
    switch (event.key) {
      case 'ArrowRight': case 'PageDown': case ' ': event.preventDefault(); goTo(current + 1); break;
      case 'ArrowLeft': case 'PageUp': event.preventDefault(); goTo(current - 1); break;
      case 'Home': event.preventDefault(); goTo(0); break;
      case 'End': event.preventDefault(); goTo(slides.length - 1); break;
      case 'f': case 'F': event.preventDefault(); toggleFullscreen(); break;
    }
  });
  document.querySelector('#deck').addEventListener('touchstart', event => {
    touchStart = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
  }, { passive: true });
  document.querySelector('#deck').addEventListener('touchend', event => {
    if (!touchStart || !event.changedTouches[0]) return;
    const dx = event.changedTouches[0].clientX - touchStart.x;
    const dy = event.changedTouches[0].clientY - touchStart.y;
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.5) goTo(current + (dx < 0 ? 1 : -1));
    touchStart = null;
  }, { passive: true });
  function readHash() {
    const match = /^#slide-(\d+)$/.exec(location.hash);
    goTo(match ? Number(match[1]) - 1 : 0, false);
  }
  window.addEventListener('hashchange', readHash);
  readHash();
})();
