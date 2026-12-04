// Medidas reais do quadro vivo (as redlines mostram o tamanho atual do iframe)
const live = document.querySelector('.spec .live');
if (live && 'ResizeObserver' in window) {
  const w = document.querySelector('[data-measure="w"]'), h = document.querySelector('[data-measure="h"]');
  new ResizeObserver(([e]) => {
    w.textContent = Math.round(e.contentRect.width);
    h.textContent = Math.round(e.contentRect.height);
  }).observe(live);
}

// Camadas: destaca a seção que está na tela
const links = [...document.querySelectorAll('.layers a')];
const targets = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  targets.forEach(t => io.observe(t));
}
