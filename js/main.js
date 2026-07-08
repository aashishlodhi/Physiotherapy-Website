/* ==========================================================================
   Dr. Dhananjay Physiotherapy — main.js
   Shared interactions: loader, nav, scroll fx, reveal, counters,
   ripple buttons, FAQ accordion, appointment modal, dark mode, BMI tool
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Loading screen ---------- */
  const loader = document.getElementById('loading-screen');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 300);
    });
    // fail-safe
    setTimeout(() => loader.classList.add('hidden'), 2000);
  }

  /* ---------- Scroll progress bar ---------- */
  const progressBar = document.getElementById('scroll-progress');
  function updateProgress() {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + '%';
  }

  /* ---------- Header scroll state ---------- */
  const header = document.getElementById('site-header');
  function updateHeader() {
    if (!header) return;
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }

  /* ---------- Back to top button ---------- */
  const fabTop = document.getElementById('fab-top');
  function updateFabTop() {
    if (!fabTop) return;
    if (window.scrollY > 500) fabTop.classList.add('visible');
    else fabTop.classList.remove('visible');
  }
  if (fabTop) {
    fabTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  window.addEventListener('scroll', () => {
    updateProgress();
    updateHeader();
    updateFabTop();
  }, { passive: true });
  updateProgress(); updateHeader(); updateFabTop();

  /* ---------- Mobile menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- Scroll reveal animations ---------- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach((el, i) => {
      el.style.setProperty('--i', i % 6);
      io.observe(el);
    });
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length) {
    const counterIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-counter'), 10);
        const suffix = el.getAttribute('data-suffix') || '';
        const duration = 1600;
        const start = performance.now();
        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(eased * target).toLocaleString() + suffix;
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        counterIO.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(el => counterIO.observe(el));
  }

  /* ---------- Ripple buttons ---------- */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      this.style.position = this.style.position || 'relative';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    if (!q || !a) return;
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(openItem => {
        if (openItem !== item) {
          openItem.classList.remove('open');
          openItem.querySelector('.faq-a').style.maxHeight = null;
        }
      });
      item.classList.toggle('open', !isOpen);
      a.style.maxHeight = !isOpen ? a.scrollHeight + 'px' : null;
    });
  });

  /* ---------- Modals (Appointment + Service "Read More" popups) ---------- */
  const modalOverlay = document.getElementById('appointment-modal');
  const allModals = document.querySelectorAll('.modal-overlay');
  const openModalBtns = document.querySelectorAll('[data-open-modal]');
  const closeModalBtns = document.querySelectorAll('[data-close-modal]');

  function openModal(target) {
    const el = target || modalOverlay;
    if (!el) return;
    el.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(target) {
    const el = target || document.querySelector('.modal-overlay.open') || modalOverlay;
    if (!el) return;
    el.classList.remove('open');
    document.body.style.overflow = '';
  }
  openModalBtns.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = btn.getAttribute('data-open-modal');
    const targetEl = targetId ? document.getElementById(targetId) : modalOverlay;
    openModal(targetEl);
  }));
  closeModalBtns.forEach(btn => btn.addEventListener('click', () => closeModal(btn.closest('.modal-overlay'))));
  allModals.forEach(overlay => {
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(overlay); });
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  /* ---------- Appointment + Contact form (demo submit) ---------- */
  document.querySelectorAll('form[data-demo-form]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const successBox = form.parentElement.querySelector('.form-success');
      form.style.display = 'none';
      if (successBox) successBox.classList.add('show');
      setTimeout(() => { closeModal(); }, 2200);
    });
  });

  /* ---------- Dark mode toggle ---------- */
  const darkToggle = document.getElementById('dark-toggle');
  if (darkToggle) {
    darkToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      darkToggle.querySelector('i')?.classList.toggle('fa-moon');
      darkToggle.querySelector('i')?.classList.toggle('fa-sun');
    });
  }

  /* ---------- BMI Calculator ---------- */
  const bmiForm = document.getElementById('bmi-form');
  if (bmiForm) {
    const heightInput = document.getElementById('bmi-height');
    const weightInput = document.getElementById('bmi-weight');
    const resultBox = document.getElementById('bmi-result');
    bmiForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const h = parseFloat(heightInput.value) / 100;
      const w = parseFloat(weightInput.value);
      if (!h || !w) return;
      const bmi = (w / (h * h)).toFixed(1);
      let category = 'Normal weight';
      if (bmi < 18.5) category = 'Underweight';
      else if (bmi >= 25 && bmi < 30) category = 'Overweight';
      else if (bmi >= 30) category = 'Obese';
      resultBox.innerHTML = `<strong>${bmi}</strong><br><span>${category} &mdash; talk to us about a personalised plan.</span>`;
      resultBox.style.display = 'block';
    });
  }

  /* ---------- Pain assessment form (demo) ---------- */
  const painForm = document.getElementById('pain-form');
  if (painForm) {
    const rangeInput = document.getElementById('pain-range');
    const rangeVal = document.getElementById('pain-range-value');
    if (rangeInput && rangeVal) {
      rangeInput.addEventListener('input', () => rangeVal.textContent = rangeInput.value);
    }
    painForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const out = document.getElementById('pain-result');
      if (out) {
        out.style.display = 'block';
        out.textContent = 'Thank you. Our team will review your responses and call you to schedule an assessment.';
      }
    });
  }

  /* ---------- Active nav link by page ---------- */
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) link.classList.add('active');
  });

});
