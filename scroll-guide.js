const scrollGuide = document.getElementById('scroll-guide');
const redPacketButton = document.getElementById('red-packet');

function updateScrollGuide() {
  const buttonBounds = redPacketButton.getBoundingClientRect();
  scrollGuide.hidden = window.scrollY > 48 || buttonBounds.bottom <= window.innerHeight;
}

scrollGuide.addEventListener('click', (event) => {
  event.preventDefault();
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  redPacketButton.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'center' });
  redPacketButton.focus({ preventScroll: true });
});

window.addEventListener('scroll', updateScrollGuide, { passive: true });
window.addEventListener('resize', updateScrollGuide);
updateScrollGuide();
