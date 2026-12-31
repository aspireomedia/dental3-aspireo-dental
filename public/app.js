// Before/after slider drag interaction for the braces results demo
(function () {
  const range = document.getElementById('ba-range');
  const after = document.getElementById('ba-after');
  const handle = document.getElementById('ba-handle');
  if (!range || !after || !handle) return;

  function update(value) {
    after.style.clipPath = `inset(0 ${100 - value}% 0 0)`;
    handle.style.left = value + '%';
  }

  range.addEventListener('input', (e) => update(e.target.value));
  update(range.value);
})();

// Scroll-triggered section reveal
(function () {
  const revealEls = document.querySelectorAll('.reveal, .reveal-item');
  if (!revealEls.length) return;

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach((el) => observer.observe(el));

  const signGrid = document.querySelector('.sign-grid');
  if (signGrid) {
    signGrid.querySelectorAll('.reveal-item').forEach((item, i) => {
      item.style.transitionDelay = (i * 90) + 'ms';
    });
  }
})();
