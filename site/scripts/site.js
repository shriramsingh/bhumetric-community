(function () {
  // Mobile navigation toggle
  const toggleBtn = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // Optional bilingual EN / HI switcher for legal & guide pages
  const langButtons = document.querySelectorAll('[data-lang-btn]');
  if (langButtons.length > 0) {
    langButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const targetLang = btn.getAttribute('data-lang-btn');
        langButtons.forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-lang-btn') === targetLang);
        });
        document.querySelectorAll('[data-lang-block]').forEach(function (block) {
          const blockLang = block.getAttribute('data-lang-block');
          block.classList.toggle('hidden', blockLang !== targetLang);
        });
      });
    });
  }
})();
