// Planches : chaque <img class="board" data-page="NN"> charge img/pNN-*.webp
const boards = [...document.querySelectorAll('.board')];
boards.forEach((img) => {
  const p = img.dataset.page;
  img.src = `img/p${p}-m.webp`;
  img.srcset = `img/p${p}-s.webp 640w, img/p${p}-m.webp 1300w, img/p${p}.webp 2600w`;
  img.sizes = '(max-width: 1400px) 100vw, 1400px';
  img.loading = 'lazy';
  img.decoding = 'async';
  img.width = 1300;
  img.height = 919;
});

// Visionneuse plein écran
const box = document.querySelector('.lightbox');
const big = box.querySelector('img');
let current = 0;

function show(i) {
  current = (i + boards.length) % boards.length;
  big.src = `img/p${boards[current].dataset.page}.webp`;
  big.alt = boards[current].alt;
}

boards.forEach((img, i) => img.addEventListener('click', () => { show(i); box.showModal(); }));
box.querySelector('.lb-close').addEventListener('click', () => box.close());
box.querySelector('.lb-prev').addEventListener('click', () => show(current - 1));
box.querySelector('.lb-next').addEventListener('click', () => show(current + 1));
big.addEventListener('click', () => box.close());
box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
document.addEventListener('keydown', (e) => {
  if (!box.open) return;
  if (e.key === 'ArrowRight') show(current + 1);
  if (e.key === 'ArrowLeft') show(current - 1);
});

// Balayage gauche/droite sur mobile
let x0 = null;
box.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
box.addEventListener('touchend', (e) => {
  if (x0 === null) return;
  const dx = e.changedTouches[0].clientX - x0;
  if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
  x0 = null;
});
