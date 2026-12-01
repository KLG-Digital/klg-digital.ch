// ======================== THÈME SOMBRE / CLAIR ========================
// Mode sombre : étoiles animées (stars.js)
// Mode clair  : surface lunaire réaliste (moon.js)
// Bouton thème : fin des liens navbar desktop + dernier item menu mobile

(function () {

  const STORAGE_KEY = 'klg-theme';

  // --------------------- Stockage ---------------------
  // Le navigateur peut bloquer localStorage

  function readTheme() {
    try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
  }

  // --------------------- Thème préféré ---------------------

  function getPreferredTheme() {
    // 404 toujours en mode sombre
    const forced = document.documentElement.dataset.forceTheme;
    if (forced) return forced;
    const saved = readTheme();
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
  }

  // --- Mémorisé uniquement quand le visiteur choisit lui-même ---
  function chooseTheme(theme) {
    try { localStorage.setItem(STORAGE_KEY, theme); } catch {}
    applyTheme(theme);
  }

  // --------------------- Rechargement ---------------------
  // Le formulaire de contact est conservé pendant le changement de thème

  const FORM_KEY = 'klg-form';
  const FIELDS   = '#contactForm input:not([type=hidden]):not([type=checkbox]), #contactForm select, #contactForm textarea';

  function reloadPage() {
    try {
      const values = {};
      document.querySelectorAll(FIELDS).forEach(f => { values[f.id] = f.value; });
      if (Object.keys(values).length) sessionStorage.setItem(FORM_KEY, JSON.stringify(values));
    } catch {}
    location.reload();
  }

  function restoreForm() {
    try {
      const values = JSON.parse(sessionStorage.getItem(FORM_KEY));
      sessionStorage.removeItem(FORM_KEY);
      document.querySelectorAll(FIELDS).forEach(f => { if (values && values[f.id]) f.value = values[f.id]; });
    } catch {}
  }

  // --------------------- Bouton thème ---------------------

  function injectToggleButton() {
    const navbar = document.querySelector('.navbar');
    if (!navbar || document.documentElement.dataset.forceTheme) return;

    const theme = getPreferredTheme();

    // --- Bouton desktop ---
    const btn = document.createElement('button');
    btn.className = 'theme-toggle';
    btn.setAttribute('aria-label', 'Changer de thème');
    btn.innerHTML = theme === 'dark'
      ? '<i class="fa-solid fa-sun"></i>'
      : '<i class="fa-solid fa-moon"></i>';

    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      chooseTheme(current === 'dark' ? 'light' : 'dark');
      reloadPage();
    });

    const navLinks = navbar.querySelector('.nav-links');
    if (navLinks) {
      navLinks.after(btn);
    } else {
      const menuToggle = navbar.querySelector('.menu-toggle');
      navbar.insertBefore(btn, menuToggle);
    }

    // --- Bouton mobile ---
    if (navLinks) {
      const li = document.createElement('li');
      li.className = 'theme-toggle-mobile';

      const mobileBtn = document.createElement('button');
      mobileBtn.className = 'theme-toggle-mobile-btn';
      mobileBtn.innerHTML = theme === 'dark'
        ? '<i class="fa-solid fa-sun"></i> Mode clair'
        : '<i class="fa-solid fa-moon"></i> Mode sombre';

      mobileBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        chooseTheme(current === 'dark' ? 'light' : 'dark');
        reloadPage();
      });

      li.appendChild(mobileBtn);
      navLinks.appendChild(li);
    }
  }

  // --------------------- Scroll (mode clair) ---------------------
  // Le script pose seulement des classes, les couleurs sont dans style.css
  //   .on-surface : la navbar est sur la lune
  //   .on-sky     : le texte est encore sur le ciel noir

  // Textes posés directement sur le fond (les cartes ont leur propre fond)
  const BARE_TEXT = [
    'main h1', 'main h2', '.back-link', '.heading-tag', '.subtitle', '.section-title', '.category-title',
    '.hero-slogan', '.hero-h1', '.hero-desc', '.planet-label', '.profile-name', '.profile-title', '.profile-bio',
    '.actor-facts dt', '.actor-facts dd', '.group-title', '.last-updated',
    '.privacy-section p', '.privacy-section li', '.inline-link',
  ].join(', ');

  function initLightScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar || typeof window.moonSurfaceY !== 'function') return;

    const logo  = navbar.querySelector('.logo-img');
    const texts = document.querySelectorAll(BARE_TEXT);
    const range = document.createRange();

    // --- Fond de la barre de défilement : ciel au-dessus, lune en dessous ---
    const scrollStyle = document.head.appendChild(document.createElement('style'));
    let scrollCut = null;

    function paintScrollbar() {
      const cut = Math.max(Math.round(window.moonSurfaceY(window.innerWidth)), 0);
      if (cut === scrollCut) return;
      scrollCut = cut;
      scrollStyle.textContent =
        `::-webkit-scrollbar-track { background: linear-gradient(#07071a ${cut}px, #c8c8d0 ${cut}px); }`;
    }

    function update() {
      paintScrollbar();

      // --- Navbar ---
      const onSurface = navbar.offsetHeight / 2 > window.moonSurfaceY(window.innerWidth / 2);
      navbar.classList.toggle('on-surface', onSurface);
      if (logo) {
        const file = onSurface ? 'KLG-Digital-noir.png' : 'KLG-Digital-blanc.png';
        const src  = logo.getAttribute('src').replace(/KLG-Digital-(noir|blanc)\.png/, file);
        if (src !== logo.getAttribute('src')) logo.setAttribute('src', src);
      }

      // --- Textes : position réelle des lettres, courbe de la lune comprise ---
      texts.forEach(el => {
        range.selectNodeContents(el);
        const rect = range.getBoundingClientRect();
        const x    = rect.left + rect.width / 2;
        const y    = rect.top + rect.height / 2;
        el.classList.toggle('on-sky', y < window.moonSurfaceY(x));
      });
    }

    // --- Au chargement, l'en-tête de la page est au-dessus de l'horizon ---
    // Fins possibles de l'en-tête : on garde la plus basse qui tient à l'écran.
    // Sur mobile, la coupure se fait ainsi entre deux blocs, pas dans un texte.
    const BREAKS = [
      'main h1', '.hero-desc', 'main .subtitle', '.last-updated',
      '.actor-hero', '.actor-facts', '.profile-hero', '.profile-title',
    ].join(', ');

    let spaced = null; // élément dont la marge a été agrandie

    function placeHorizon() {
      if (spaced) spaced.style.marginBottom = '';
      spaced = null;

      const H = window.innerHeight;
      let end = null;
      let bottom = 0;
      document.querySelectorAll(BREAKS).forEach(el => {
        const y = el.getBoundingClientRect().bottom + window.scrollY;
        if (!end || (y > bottom && y <= H * 0.82)) { end = el; bottom = y; }
      });
      if (!end) return;

      // 1% de H compense la courbe, 20px de marge
      const horizon = bottom + H * 0.01 + 20;
      window.setMoonHorizon(horizon);

      // --- La suite de la page commence nettement sous l'horizon ---
      // Pas sur l'accueil, qui tient sur un seul écran
      if (end.closest('main')) {
        end.style.marginBottom = Math.round(horizon - bottom + H * 0.02 + 44) + 'px';
        spaced = end;
      }
    }

    let lastWidth = window.innerWidth;
    const refresh = () => { placeHorizon(); update(); };

    refresh();
    window.addEventListener('scroll', update, { passive: true });
    // La barre d'adresse mobile ne change que la hauteur : l'horizon reste en place
    window.addEventListener('resize', () => {
      if (window.innerWidth === lastWidth) return update();
      lastWidth = window.innerWidth;
      refresh();
    }, { passive: true });
    window.addEventListener('load', refresh);
  }

  // --------------------- Point d'entrée ---------------------

  const theme = getPreferredTheme();
  applyTheme(theme);

  document.addEventListener('DOMContentLoaded', () => {
    injectToggleButton();
    restoreForm();
    if (theme === 'light') initLightScroll();
  });

  // --- Changement système sans override manuel ---
  window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', e => {
    if (!readTheme() && !document.documentElement.dataset.forceTheme) {
      applyTheme(e.matches ? 'light' : 'dark');
      reloadPage();
    }
  });

})();

// ================================================= //