(() => {
  const viewer = document.querySelector('[data-viewer]');
  const images = [...viewer.querySelectorAll('[data-scene]')];
  const counter = viewer.querySelector('[data-counter]');
  const caption = viewer.querySelector('[data-figure-title]');
  const titles = [caption.dataset.first, caption.dataset.second];
  let active = 0;

  function showScene(step) {
    active = (active + step + images.length) % images.length;
    images.forEach((img, index) => { img.hidden = index !== active; });
    caption.textContent = titles[active];
    counter.textContent = String(active + 1).padStart(2, '0') + ' / ' + String(images.length).padStart(2, '0');
  }

  viewer.querySelectorAll('[data-change]').forEach(button => {
    button.addEventListener('click', () => showScene(Number(button.dataset.change)));
  });
  viewer.querySelector('.viewer-controls').hidden = false;
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showScene(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });

  const sections = [...document.querySelectorAll('#research, #background, #contact')];
  const navLinks = [...document.querySelectorAll('.navigation a')];
  const langLinks = [...document.querySelectorAll('[data-lang-link]')];
  function updateNavigation() {
    const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    const visible = atBottom ? sections.at(-1) : sections.filter(section => section.getBoundingClientRect().top <= window.innerHeight * .37).at(-1);
    navLinks.forEach(link => {
      const current = visible && link.hash === '#' + visible.id;
      if (current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    langLinks.forEach(link => { link.hash = visible ? '#' + visible.id : ''; });
  }
  let pending = false;
  function onScroll() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { updateNavigation(); pending = false; });
  }
  window.addEventListener('scroll', onScroll, {passive: true});
  window.addEventListener('resize', onScroll);
  window.addEventListener('pageshow', updateNavigation);
  updateNavigation();
})();
