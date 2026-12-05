(() => {
  'use strict';
  const slides = [...document.querySelectorAll('.slide')];
  const previous = document.querySelector('#previous');
  const next = document.querySelector('#next');
  const counter = document.querySelector('#counter');
  const progress = document.querySelector('#progress-fill');
  const panel = document.querySelector('#notes-panel');
  const toggle = document.querySelector('#notes-toggle');
  const notesHeading = document.querySelector('#notes-heading');
  const notesContent = document.querySelector('#notes-content');
  const fullscreen = document.querySelector('#fullscreen');
  let current = 0;
  let touchStart = null;

  function updateNotes() {
    notesHeading.textContent = `Slide ${current + 1} of ${slides.length}`;
    const text = slides[current].querySelector('.speaker-notes').textContent;
    notesContent.replaceChildren();
    // Keep the original notes verbatim; only make their source URLs clickable.
    for (const part of text.split(/(https?:\/\/[^\s]+)/g)) {
      if (/^https?:\/\//.test(part)) {
        const link = document.createElement('a');
        link.href = part;
        link.textContent = part;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        notesContent.append(link);
      } else notesContent.append(document.createTextNode(part));
    }
    panel.scrollTop = 0;
  }

  function goTo(index, updateHash = true) {
    current = Math.max(0, Math.min(slides.length - 1, index));
    const focusWasInSlide = slides.some(slide => slide.contains(document.activeElement));
    slides.forEach((slide, i) => {
      slide.hidden = i !== current;
      slide.classList.toggle('is-active', i === current);
      if (i === current) slide.scrollTop = 0;
    });
    previous.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    counter.replaceChildren(document.createTextNode(String(current + 1).padStart(2, '0') + ' '));
    const total = document.createElement('span');
    total.textContent = `/ ${String(slides.length).padStart(2, '0')}`;
    counter.append(total);
    progress.style.width = `${((current + 1) / slides.length) * 100}%`;
    document.title = `${current + 1} / ${slides.length} — What does a PM actually do?`;
    if (updateHash) history.replaceState(null, '', `#slide-${current + 1}`);
    updateNotes();
    if (focusWasInSlide) {
      const heading = slides[current].querySelector('h1, h2');
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }

  function setNotes(open, restoreFocus = false) {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (open) document.querySelector('#notes-close').focus();
    else if (restoreFocus) toggle.focus();
  }

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
      else throw new Error('Fullscreen unavailable');
    } catch {
      document.querySelector('#announcement').textContent = 'Fullscreen is unavailable in this browser. Use your browser’s fullscreen command.';
    }
  }

  previous.addEventListener('click', () => goTo(current - 1));
  next.addEventListener('click', () => goTo(current + 1));
  toggle.addEventListener('click', () => setNotes(panel.hidden));
  document.querySelector('#notes-close').addEventListener('click', () => setNotes(false, true));
  fullscreen.addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', () => {
    fullscreen.setAttribute('aria-pressed', String(!!document.fullscreenElement));
  });
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
    if (event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    const buttonOrLink = event.target.closest('button, a');
    if ((event.key === ' ' || event.key === 'Enter') && buttonOrLink) return;
    switch (event.key) {
      case 'ArrowRight': case 'PageDown': case ' ': event.preventDefault(); goTo(current + 1); break;
      case 'ArrowLeft': case 'PageUp': event.preventDefault(); goTo(current - 1); break;
      case 'Home': event.preventDefault(); goTo(0); break;
      case 'End': event.preventDefault(); goTo(slides.length - 1); break;
      case 'n': case 'N': event.preventDefault(); setNotes(panel.hidden, true); break;
      case 'f': case 'F': event.preventDefault(); toggleFullscreen(); break;
      case 'Escape': if (!panel.hidden) setNotes(false, true); break;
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
