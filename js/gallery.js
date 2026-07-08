/* ==========================================================================
   gallery.js — Filtering + Lightbox for gallery pages and previews
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Filter buttons (Gallery page) ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.masonry .g-item, .gallery-grid .g-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      galleryItems.forEach(item => {
        const cat = item.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;
        item.style.display = show ? '' : 'none';
      });
    });
  });

  /* ---------- Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const lightboxImg = lightbox.querySelector('img');
  const lightboxCaption = lightbox.querySelector('.lightbox-caption');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-nav.prev');
  const nextBtn = lightbox.querySelector('.lightbox-nav.next');

  let currentItems = [];
  let currentIndex = 0;

  function openLightbox(items, index) {
    currentItems = items;
    currentIndex = index;
    renderLightbox();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function renderLightbox() {
    const item = currentItems[currentIndex];
    const img = item.querySelector('img');
    const label = item.querySelector('.img-placeholder span')?.textContent
      || item.querySelector('.g-overlay span')?.textContent
      || '';
    if (img) {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || label;
      lightboxImg.style.display = '';
    } else {
      // No real image uploaded yet — hide the <img> and rely on the caption
      lightboxImg.style.display = 'none';
    }
    lightboxCaption.textContent = label;
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.g-item').forEach((item) => {
    item.addEventListener('click', () => {
      const visibleItems = Array.from(document.querySelectorAll('.g-item')).filter(el => el.style.display !== 'none');
      const index = visibleItems.indexOf(item);
      openLightbox(visibleItems, index >= 0 ? index : 0);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + currentItems.length) % currentItems.length;
    renderLightbox();
  });
  if (nextBtn) nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % currentItems.length;
    renderLightbox();
  });
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextBtn?.click();
    if (e.key === 'ArrowLeft') prevBtn?.click();
  });
});
