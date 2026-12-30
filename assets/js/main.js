/* ==========================================================================
   KAMIKAGE — Produits digitaux tech
   Catalogue, carrousel des 5 produits, 54 formations, commande WhatsApp
   ========================================================================== */
(function () {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const WHATSAPP = '22664951815';
  const EMAIL = 'sangarekevin001@gmail.com';
  const DEFAULT_PRODUCT = 'developer-bundle';

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));

  const fmtNumber = (n) => Number(n).toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g, ' ');
  const fmt = (n) => `${fmtNumber(n)} FCFA`;
  const fmtShort = (n) => `${fmtNumber(n)} F`;

  /* ======================================================================
     CATALOGUE KAMIKAGE
     ====================================================================== */
  const PRODUCTS = {
    'developer-bundle': {
      id: 'developer-bundle',
      name: 'Bundle Développeur Illimité',
      original: 'Unlimited Developer Bundle',
      price: 5000,
      badge: '1500+ RESSOURCES',
      meta: 'Plus de 1 500 fichiers · code, modèles et outils',
      tagline: 'Une immense boîte à outils pour créer des sites et des applications sans tout écrire à la main.',
      desc: "Plus de 1 500 fichiers prêts à l'emploi : morceaux de code, modèles de pages et petits programmes. Tu prends ce dont tu as besoin, tu changes les textes et les couleurs, et ton projet avance vite.",
      includes: [
        'Plus de 1 500 fichiers et ressources de développement',
        'Modèles de pages, composants et scripts prêts à adapter',
        'Dossiers rangés par thème pour retrouver vite',
        'Fichiers éditables pour tes projets et ceux de tes clients'
      ],
      image: 'assets/img/products/developer-bundle.svg',
      sheet: 'produits.html#prod-developer'
    },
    'web-app-bundle': {
      id: 'web-app-bundle',
      name: "Bundle d'Applications Web",
      original: 'Web Application Bundle',
      price: 4000,
      badge: 'CODE SOURCE COMPLET',
      meta: 'Partie 1 + Partie 2 · guide pas à pas',
      tagline: "Le code complet d'une vraie application web, livré en deux boîtes bien rangées.",
      desc: "La Partie 1 contient tout le code de l'application (ce que l'on voit et la partie cachée). La Partie 2 contient le design, les réglages et les ressources. Un guide explique comment installer, lancer et personnaliser le projet.",
      includes: [
        'Partie 1 — code source complet (avant et arrière du site)',
        'Partie 2 — fichiers de design, réglages et ressources',
        "Guide pas à pas pour installer et faire démarrer l'application",
        'Fichiers bien organisés et faciles à personnaliser'
      ],
      image: 'assets/img/products/web-application-bundle.svg',
      sheet: 'produits.html#prod-webapp'
    },
    'landing-page': {
      id: 'landing-page',
      name: 'Template de Landing Page Premium',
      original: 'Premium Landing Page Template',
      price: 3500,
      badge: '30+ MODÈLES',
      meta: '30+ pages de vente · checklists · WordPress',
      tagline: 'Plus de 30 pages de vente déjà dessinées : tu mets ton titre et ton prix, c’est prêt.',
      desc: "Une landing page présente une offre et donne envie de cliquer sur « Acheter ». Tu choisis parmi plus de 30 modèles, tu remplaces le titre, les images et le prix. Des checklists, un modèle de paiement et des extensions WordPress sont inclus.",
      includes: [
        'Plus de 30 modèles de pages de vente',
        'Listes de vérification pour ne rien oublier',
        'Modèle de page de paiement (checkout)',
        'Extensions premium pour WordPress'
      ],
      image: 'assets/img/products/landing-page.svg',
      sheet: 'produits.html#prod-landing'
    },
    'website-design': {
      id: 'website-design',
      name: 'Template de Design de Site Web Premium',
      original: 'Premium Website Design Template',
      price: 4500,
      badge: 'KITS + TUTORIELS',
      meta: 'Kit Library · Template Kits · Tutoriels',
      tagline: 'Une grande bibliothèque de modèles et de tutoriels pour dessiner de beaux sites.',
      desc: "Des modèles de pages complets, une collection d'éléments graphiques et des vidéos qui montrent comment tout assembler. Tu choisis un style, tu prends les pages qui te plaisent et tu suis les tutoriels à ton rythme.",
      includes: [
        'Kit Library — éléments graphiques et composants (6,1 Mo)',
        'Template Kits — grands kits de modèles de sites (1,37 Go)',
        'Tutoriels vidéo pas à pas (1,95 Go)',
        'Fichiers rangés pour personnaliser rapidement'
      ],
      image: 'assets/img/products/website-design.svg',
      sheet: 'produits.html#prod-website'
    },
    'ebooks-bundle': {
      id: 'ebooks-bundle',
      name: 'Bundle d\'E-books de Programmation',
      original: 'Coading Ebooks Bundle',
      price: 2500,
      badge: 'POUR APPRENDRE',
      meta: 'Livres numériques · exemples de code',
      tagline: 'Des livres simples pour apprendre la programmation à ton rythme, même depuis zéro.',
      desc: "Des livres numériques qui expliquent le code avec des mots simples et des exemples à taper soi-même. Tu lis une petite partie, tu testes, puis tu continues. Consultables sur ordinateur, tablette ou téléphone.",
      includes: [
        'Plusieurs livres numériques sur la programmation',
        'Exemples de code à tester de ton côté',
        'Explications simples, sans jargon compliqué',
        'Lisibles sur ordinateur, tablette ou téléphone'
      ],
      image: 'assets/img/products/ebooks.svg',
      sheet: 'produits.html#prod-ebooks'
    }
  };

  const BASE_PRODUCTS = [
    PRODUCTS['developer-bundle'],
    PRODUCTS['web-app-bundle'],
    PRODUCTS['landing-page'],
    PRODUCTS['website-design'],
    PRODUCTS['ebooks-bundle']
  ];

  /* ======================================================================
     FORMATIONS & BONUS (53 FICHES) — DONNÉES STATIQUES DE courses.js
     ====================================================================== */
  const COURSE_CATS = window.KAMIKAGE_CATS || {};
  const COURSE_DATA = window.KAMIKAGE_COURSES || [];

  const COURSE_PRODUCTS = COURSE_DATA.map((c) => {
    const cat = COURSE_CATS[c.cat] || {};
    const learn = Array.isArray(c.learn) ? c.learn : [];
    return {
      ...c,
      name: c.title,
      badge: c.badge || (c.num ? `FORMATION ${c.num}` : 'BONUS'),
      catName: cat.name || 'Formation',
      bg: cat.bg || '#fbf5ed',
      accent: cat.accent || '#0c0c0d',
      second: cat.second || '#ffd21f',
      motif: cat.motif || 'books',
      meta: `${cat.name || 'Formation'} · ${c.tagline}`,
      tagline: c.tagline,
      desc: Array.isArray(c.desc) ? c.desc.join(' ') : '',
      includes: [
        ...learn,
        'Accès privé envoyé après confirmation du paiement',
        'Paiement unique · aucun abonnement',
        'Support WhatsApp de Kevin'
      ],
      sheet: c.sheet || `produits.html#${c.id}`
    };
  });

  const ALL_PRODUCTS = [...BASE_PRODUCTS, ...COURSE_PRODUCTS];
  const PRODUCT_BY_ID = Object.fromEntries(ALL_PRODUCTS.map((p) => [p.id, p]));
  const getProduct = (id) => PRODUCT_BY_ID[id] || PRODUCTS[DEFAULT_PRODUCT];
  const CATALOG_MIN_PRICE = Math.min(...ALL_PRODUCTS.map((p) => p.price));

  /* ======================================================================
     RENDU DU CATALOGUE ET DES FICHES PRODUITS
     ====================================================================== */
  function renderCatalogue() {
    const grid = $('#catalogueGrid');
    if (!grid) return;
    grid.innerHTML = BASE_PRODUCTS.map((p, index) => `
      <article class="style-card cat-card reveal">
        <a class="style-card__visual cat-card__visual" href="${p.sheet}" aria-label="Voir la fiche de ${escapeHtml(p.name)}">
          <img class="cat-card__img" src="${p.image}" alt="Illustration : ${escapeHtml(p.name)}" width="800" height="560" loading="lazy">
          <span class="cat-card__badge">${escapeHtml(p.badge)}</span>
        </a>
        <div class="style-card__body">
          <span class="style-card__num">0${index + 1} · PRODUIT DIGITAL</span>
          <h3>${escapeHtml(p.name)}</h3>
          <p>${escapeHtml(p.tagline)}</p>
          <div class="cat-pack">
            <div><span>Paiement unique</span><b>${fmtShort(p.price)}</b></div>
            <a class="btn btn-dark btn-sm" href="${p.sheet}">Voir la fiche illustrée <span class="btn__dot btn__dot--yellow"><svg><use href="#i-arrow"/></svg></span></a>
          </div>
        </div>
      </article>`).join('');
  }

  /* ======================================================================
     FICHES DES 50 FORMATIONS + 4 BONUS (7 TEMPLATES PERSONNALISÉS)
     ====================================================================== */
  const csPrice = (c) => `<div class="cs__price"><small>PAIEMENT UNIQUE</small><strong>${fmtShort(c.price)}</strong></div>`;
  const csBadge = (c) => `<span class="cs__badge">${escapeHtml(c.badge)}</span>`;
  const csDrive = () => `<span class="cs__drive cs__drive--lock" aria-label="Accès réservé aux acheteurs après paiement confirmé"><svg><use href="#i-lock"/></svg> Accès après paiement confirmé</span>`;
  const csLearn = (c) => `<ul class="cs__learn">${c.learn.map((item) => `<li><svg><use href="#i-check"/></svg>${escapeHtml(item)}</li>`).join('')}</ul>`;
  const csDesc = (c) => `<div class="cs__desc">
      <p class="sheet__desc-label">En clair, c'est quoi ?</p>
      ${c.desc.split(/(?<=\.)\s+(?=[A-ZÉÈÀ])/).filter(Boolean).map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
      <button class="btn btn-dark btn-lg js-order" type="button" data-product="${escapeHtml(c.id)}">Acheter <span class="btn__dot btn__dot--yellow"><svg><use href="#i-arrow"/></svg></span></button>
    </div>`;
  const csArt = (c) => `<div class="cs__art"><img src="${escapeHtml(c.image)}" alt="Illustration de ${escapeHtml(c.name)}" width="800" height="560" loading="lazy"></div>`;
  const csCopy = (c, withCat = false) => `<div class="cs__copy">
      ${withCat ? `<span class="cs__cat">${escapeHtml(c.catName)}</span>` : ''}
      <h3>${escapeHtml(c.name)}</h3>
      <p class="cs__tagline">${escapeHtml(c.tagline)}</p>
      ${csLearn(c)}
      ${csDrive(c)}
    </div>`;

  function courseSheetMarkup(c) {
    const tpl = c.tpl || c.cat || 'tech';
    let inner = '';
    if (tpl === 'ia') {
      inner = `<div class="cs__head cs__head--chat">${csBadge(c)}<span class="cs__cat">${escapeHtml(c.catName)}</span>${csPrice(c)}</div>
        <div class="cs__body cs__body--chat">${csArt(c)}${csCopy(c)}</div>`;
    } else if (tpl === 'marketing') {
      inner = `<div class="cs__head cs__head--poster">${csBadge(c)}<span class="cs__cat">${escapeHtml(c.catName)}</span>${csPrice(c)}</div>
        <div class="cs__body cs__body--poster">${csCopy(c)}${csArt(c)}</div>`;
    } else if (tpl === 'creation') {
      inner = `<div class="cs__head cs__head--studio">${csBadge(c)}<span class="cs__cat">${escapeHtml(c.catName)}</span>${csPrice(c)}</div>
        <div class="cs__body cs__body--studio"><div class="cs__art cs__art--framed"><img src="${escapeHtml(c.image)}" alt="Illustration de ${escapeHtml(c.name)}" width="800" height="560" loading="lazy"></div>${csCopy(c)}</div>`;
    } else if (tpl === 'web') {
      inner = `<div class="cs__head cs__head--browser"><span class="cs__dots" aria-hidden="true"><i></i><i></i><i></i></span>${csBadge(c)}${csPrice(c)}</div>
        <div class="cs__body cs__body--browser">${csArt(c)}${csCopy(c, true)}</div>`;
    } else if (tpl === 'business') {
      inner = `<div class="cs__head cs__head--dossier"><span class="cs__cat">${escapeHtml(c.catName)}</span>${csPrice(c)}</div>
        <div class="cs__tab">${csBadge(c)}</div>
        <div class="cs__body cs__body--dossier">${csCopy(c)}${csArt(c)}</div>`;
    } else if (tpl === 'bonus') {
      inner = `<div class="cs__head cs__head--shelf">${csBadge(c)}<span class="cs__cat">${escapeHtml(c.catName)}</span>${csPrice(c)}</div>
        <div class="cs__body cs__body--shelf"><div class="cs__art cs__art--round"><img src="${escapeHtml(c.image)}" alt="Illustration de ${escapeHtml(c.name)}" width="800" height="560" loading="lazy"></div>${csCopy(c)}</div>`;
    } else {
      inner = `<div class="cs__head cs__head--terminal"><span class="cs__term-dots" aria-hidden="true"><i></i><i></i><i></i></span><code>~/kamikage/${escapeHtml(c.id)}</code>${csPrice(c)}</div>
        <div class="cs__body cs__body--terminal">${csCopy(c)}${csArt(c)}</div>`;
    }
    return `<article class="course-sheet cs--${escapeHtml(tpl)} reveal" id="${escapeHtml(c.id)}" data-cat="${escapeHtml(c.cat)}" data-id="${escapeHtml(c.id)}" style="--cs-bg:${c.bg};--cs-accent:${c.accent};--cs-second:${c.second}">
        ${inner}
        ${csDesc(c)}
      </article>`;
  }

  function renderCourseSections() {
    const filters = $('#courseFilters');
    const sheets = $('#courseSheets');
    if (!filters || !sheets || !COURSE_PRODUCTS.length) return;

    filters.innerHTML = `<button class="filter-chip is-active" type="button" data-course-filter="all">Tout voir <span>${COURSE_PRODUCTS.length}</span></button>` +
      Object.entries(COURSE_CATS).map(([key, cat]) => {
        const count = COURSE_PRODUCTS.filter((c) => c.cat === key).length;
        return `<button class="filter-chip" type="button" data-course-filter="${escapeHtml(key)}">${escapeHtml(cat.name)} <span>${count}</span></button>`;
      }).join('');

    sheets.innerHTML = COURSE_PRODUCTS.map(courseSheetMarkup).join('');

    filters.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-course-filter]');
      if (!btn) return;
      const key = btn.dataset.courseFilter;
      $$('[data-course-filter]', filters).forEach((el) => el.classList.toggle('is-active', el === btn));
      let shown = 0;
      $$('.course-sheet', sheets).forEach((sheet) => {
        const match = key === 'all' || sheet.dataset.cat === key;
        sheet.hidden = !match;
        if (match) { shown += 1; sheet.classList.add('in-view'); }
      });
      const status = $('#courseFilterStatus');
      if (status) {
        status.textContent = shown > 1 ? `${shown} fiches affichées` : `${shown} fiche affichée`;
        status.classList.remove('is-changing');
        void status.offsetWidth;
        status.classList.add('is-changing');
      }
    });
  }

  /* ======================================================================
     TOAST
     ====================================================================== */
  const toast = $('#toast');
  let toastTimer = null;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2800);
  }

  /* ======================================================================
     REVEAL AU SCROLL
     ====================================================================== */
  let revealObserver = null;
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });
  }
  function observeReveals(scope = document) {
    const els = $$('.reveal', scope);
    if (!revealObserver) {
      els.forEach((el) => el.classList.add('in-view'));
      return;
    }
    els.forEach((el) => {
      if (el.classList.contains('in-view')) return;
      revealObserver.observe(el);
    });
  }

  /* ======================================================================
     HERO — CARROUSEL DES 5 PRODUITS
     ====================================================================== */
  const stage = $('#heroStage');
  const stageName = $('#stageCategoryName');
  const tabs = $$('.style-tab');
  const statusBar = (dots = 3) =>
    `<div class="s-bar"><span>9:41</span><span class="s-bar__dots">${'<i></i>'.repeat(dots)}</span></div>`;

  const HERO_CATEGORIES = [
    {
      id: 'developer', name: 'Développeur 1500+',
      screens: {
        left: `
          <div class="screen ks-screen ks-software-alt">
            ${statusBar()}
            <span class="ks-chip">1500+ FICHIERS</span>
            <div class="ks-wire">
              <div class="ks-wire__nav"><i></i><span></span><span></span><b></b></div>
              <div class="ks-wire__hero"><div><strong>Ton titre ici</strong><span></span><span></span><em></em></div><i></i></div>
              <div class="ks-wire__grid"><span></span><span></span><span></span></div>
            </div>
            <div class="ks-btn ks-btn--dark">Voir les modèles <b>→</b></div>
          </div>`,
        center: `
          <div class="screen ks-screen ks-software">
            ${statusBar()}
            <div class="ks-top"><span class="ks-chip">BOÎTE À OUTILS</span><span class="ks-dots"><i></i><i></i><i></i></span></div>
            <div class="ks-title">1 500+ pièces,<br>déjà rangées.</div>
            <div class="ks-code">
              <div class="ks-code__bar"><i></i><i></i><i></i><span>mon-projet.js</span></div>
              <div class="ks-code__body">
                <span><b class="k-pink">import</b> { <b class="k-blue">Page</b> } <b class="k-pink">from</b> <b class="k-orange">"kit"</b>;</span>
                <span><b class="k-pink">import</b> { <b class="k-blue">Bouton</b> } <b class="k-pink">from</b> <b class="k-orange">"kit"</b>;</span>
                <span>&nbsp;</span>
                <span><b class="k-yellow">export default</b> <b class="k-blue">function</b> <b class="k-green">Site</b>() {</span>
                <span>&nbsp;&nbsp;<b class="k-blue">return</b> &lt;<b class="k-green">Page</b> /&gt;;</span>
                <span>}</span>
              </div>
            </div>
            <div class="ks-preview"><span class="ks-preview__tag">APERÇU</span><strong>Prêt à personnaliser.</strong><div class="ks-preview__bars"><i></i><i></i><i></i></div></div>
            <div class="ks-btn">Ouvrir la fiche <b>→</b></div>
          </div>`,
        right: `
          <div class="screen ks-screen ks-software-term">
            ${statusBar()}
            <span class="ks-chip ks-chip--dark">RANGEMENT</span>
            <div class="ks-terminal ks-terminal--plain">
              <div><span class="ks-prompt">$</span> dossier /code</div>
              <div><span class="ks-prompt">$</span> dossier /modeles</div>
              <div><span class="ks-prompt">$</span> dossier /scripts</div>
              <div><span class="ks-ok">✓</span> 1 500+ fichiers trouvés</div>
              <div><span class="ks-prompt">$</span> copier ce qu'il me faut</div>
              <div><span class="ks-ok">✓</span> Projet lancé</div>
            </div>
            <div class="ks-build"><span>BUILD</span><strong>1.2 s</strong><em>0 erreur</em></div>
          </div>`
      }
    },
    {
      id: 'webapp', name: 'Applications Web',
      screens: {
        left: `
          <div class="screen ks-screen ks-ai-alt">
            ${statusBar()}
            <span class="ks-chip">PARTIE 1 + PARTIE 2</span>
            <div class="ks-title">Deux boîtes,<br>un projet complet.</div>
            <div class="ks-flow"><span>Code</span><i>↓</i><span>Design</span><i>↓</i><span>Guide</span></div>
            <div class="ks-steps">
              <span><b>01</b>Installer</span><span><b>02</b>Lancer</span><span><b>03</b>Adapter</span>
            </div>
            <div class="ks-btn ks-btn--blue">Voir la fiche <b>→</b></div>
          </div>`,
        center: `
          <div class="screen ks-screen ks-software">
            ${statusBar()}
            <div class="ks-top"><span class="ks-chip">APPLICATION COMPLÈTE</span><span class="ks-dots"><i></i><i></i><i></i></span></div>
            <div class="ks-title">Le moteur et<br>les accessoires.</div>
            <div class="ks-code">
              <div class="ks-code__bar"><i></i><i></i><i></i><span>application/</span></div>
              <div class="ks-code__body">
                <span><b class="k-yellow">PARTIE 1</b> · Le moteur</span>
                <span>&nbsp;&nbsp;<b class="k-blue">front</b> + <b class="k-blue">back</b></span>
                <span><b class="k-orange">PARTIE 2</b> · Les accessoires</span>
                <span>&nbsp;&nbsp;<b class="k-green">design</b> + <b class="k-green">réglages</b></span>
                <span><b class="k-pink">GUIDE</b> · pas à pas en français</span>
              </div>
            </div>
            <div class="ks-preview"><span class="ks-preview__tag">LIVRÉ</span><strong>Code source complet.</strong><div class="ks-preview__bars"><i></i><i></i><i></i></div></div>
            <div class="ks-btn">Découvrir <b>→</b></div>
          </div>`,
        right: `
          <div class="screen ks-screen ks-it-alt">
            ${statusBar()}
            <span class="ks-chip">INSTALLATION</span>
            <div class="ks-title">Tu suis le guide,<br>étape par étape.</div>
            <div class="ks-doclist">
              <div><i>01</i><span>Ouvrir le dossier</span><b>✓</b></div>
              <div><i>02</i><span>Suivre le guide</span><b>✓</b></div>
              <div><i>03</i><span>Personnaliser</span><b>✓</b></div>
            </div>
          </div>`
      }
    },
    {
      id: 'landing', name: 'Landing Pages',
      screens: {
        left: `
          <div class="screen ks-screen ks-cyber-alt">
            ${statusBar()}
            <span class="ks-chip">CHECKLIST</span>
            <div class="ks-title">Rien n'est<br>oublié.</div>
            <ul class="ks-checklist">
              <li><span>✓</span>Titre clair</li>
              <li><span>✓</span>Bouton visible</li>
              <li><span>✓</span>Paiement prêt</li>
              <li><span>✓</span>Test sur mobile</li>
            </ul>
            <div class="ks-btn">Voir les modèles <b>→</b></div>
          </div>`,
        center: `
          <div class="screen ks-screen ks-cyber">
            ${statusBar()}
            <div class="ks-top"><span class="ks-chip">30+ MODÈLES</span><span class="ks-dots"><i></i><i></i><i></i></span></div>
            <div class="ks-title">Ta page de vente,<br>déjà dessinée.</div>
            <div class="ks-wire">
              <div class="ks-wire__nav"><i></i><span></span><span></span><b></b></div>
              <div class="ks-wire__hero"><div><strong>Mon offre</strong><span></span><span></span><em></em></div><i></i></div>
              <div class="ks-wire__grid"><span></span><span></span><span></span></div>
            </div>
            <div class="ks-btn ks-btn--dark">Acheter <b>→</b></div>
          </div>`,
        right: `
          <div class="screen ks-screen ks-assets-alt2">
            ${statusBar()}
            <span class="ks-chip">BONUS</span>
            <div class="ks-title">Et aussi,<br>pour publier.</div>
            <div class="ks-tags"><span>Checkout</span><span>WordPress</span><span>Checklists</span><span>Mobile</span></div>
            <div class="ks-doclist">
              <div><i>01</i><span>Choisis un modèle</span><b>✓</b></div>
              <div><i>02</i><span>Mets ton prix</span><b>✓</b></div>
            </div>
          </div>`
      }
    },
    {
      id: 'website', name: 'Design de Site',
      screens: {
        left: `
          <div class="screen ks-screen ks-assets-alt">
            ${statusBar()}
            <span class="ks-chip">KIT LIBRARY</span>
            <div class="ks-title">Des pièces<br>pour ton site.</div>
            <div class="ks-icon-grid">
              <span>⌘</span><span>⚙</span><span>◈</span><span>✦</span><span>⬡</span><span>⌂</span>
            </div>
            <div class="ks-btn">Explorer le kit <b>→</b></div>
          </div>`,
        center: `
          <div class="screen ks-screen ks-assets">
            ${statusBar()}
            <div class="ks-top"><span class="ks-chip">BUSINESS BOOSTER</span><span class="ks-dots"><i></i><i></i><i></i></span></div>
            <div class="ks-title">Dessine ton site<br>comme un pro.</div>
            <div class="ks-slide">
              <div class="ks-slide__art"><b>Aa</b><i></i></div>
              <div class="ks-slide__txt"><strong>Style &amp; couleurs</strong><span>Modèles prêts à choisir</span></div>
            </div>
            <div class="ks-slide ks-slide--alt">
              <div class="ks-slide__art"><b>▦</b><i></i></div>
              <div class="ks-slide__txt"><strong>Pages complètes</strong><span>À modifier à ton goût</span></div>
            </div>
            <div class="ks-btn ks-btn--dark">Voir la fiche <b>→</b></div>
          </div>`,
        right: `
          <div class="screen ks-screen ks-it-alt2">
            ${statusBar()}
            <span class="ks-chip">TUTORIELS</span>
            <div class="ks-title">Les vidéos<br>t'expliquent tout.</div>
            <div class="ks-doclist">
              <div><i>01</i><span>Kit Library · 6,1 Mo</span><b>✓</b></div>
              <div><i>02</i><span>Template Kits · 1,37 Go</span><b>✓</b></div>
              <div><i>03</i><span>Tutoriels · 1,95 Go</span><b>✓</b></div>
            </div>
            <div class="ks-progress"><span></span></div>
          </div>`
      }
    },
    {
      id: 'ebooks', name: 'E-books Code',
      screens: {
        left: `
          <div class="screen ks-screen ks-ctf-alt">
            ${statusBar()}
            <span class="ks-chip">LIVRES NUMÉRIQUES</span>
            <div class="ks-title">Apprends<br>à ton rythme.</div>
            <div class="ks-fiche">
              <div class="ks-fiche__head"><span>CHAPITRE 1</span><b>→</b></div>
              <div class="ks-code--mini">echo "Bonjour !";</div>
              <p>Lis, essaie, recommence.</p>
            </div>
            <div class="ks-btn">Voir la fiche <b>→</b></div>
          </div>`,
        center: `
          <div class="screen ks-screen ks-ai">
            ${statusBar()}
            <div class="ks-top"><span class="ks-chip">E-BOOKS DE CODE</span><span class="ks-dots"><i></i><i></i><i></i></span></div>
            <div class="ks-title">Un professeur<br>dans ta poche.</div>
            <div class="ks-chat">
              <span class="ks-chat__user">Je commence par quoi ?</span>
              <span class="ks-chat__ai"><b>✦</b> Par le premier chapitre, avec un exemple simple.</span>
              <span class="ks-chat__user">Et si je bloque ?</span>
              <span class="ks-chat__ai"><b>✦</b> Tu relis la page et tu réessaies tranquillement.</span>
            </div>
            <div class="ks-btn ks-btn--dark">Télécharger <b>→</b></div>
          </div>`,
        right: `
          <div class="screen ks-screen ks-cyber-alt2">
            ${statusBar()}
            <span class="ks-chip">ÉTAPE PAR ÉTAPE</span>
            <div class="ks-title">Trois gestes<br>simples.</div>
            <ul class="ks-checklist">
              <li><span>1</span>Tu lis une page</li>
              <li><span>2</span>Tu testes le code</li>
              <li><span>3</span>Tu continues</li>
            </ul>
            <div class="ks-note">Sur téléphone, tablette ou ordinateur.</div>
          </div>`
      }
    }
  ];

  let currentCategory = 0;
  let swapTimer = null;
  let rotateTimer = null;
  let carouselPaused = false;

  function paintPhones(category) {
    const phones = {
      left: $('[data-phone="left"] .phone__screen', stage),
      center: $('[data-phone="center"] .phone__screen', stage),
      right: $('[data-phone="right"] .phone__screen', stage)
    };
    Object.keys(phones).forEach((key) => {
      if (phones[key]) phones[key].innerHTML = category.screens[key];
    });
    if (stageName) stageName.textContent = category.name;
  }

  function selectCategory(index, immediate = false) {
    const next = ((index % HERO_CATEGORIES.length) + HERO_CATEGORIES.length) % HERO_CATEGORIES.length;
    const category = HERO_CATEGORIES[next];
    currentCategory = next;

    tabs.forEach((tab, i) => {
      const active = i === next;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.tabIndex = active ? 0 : -1;
    });

    if (!stage) return;
    window.clearTimeout(swapTimer);
    if (immediate) {
      paintPhones(category);
      return;
    }
    stage.classList.add('is-switching');
    swapTimer = window.setTimeout(() => {
      paintPhones(category);
      stage.classList.remove('is-switching');
    }, 180);
  }

  function startRotation() {
    window.clearInterval(rotateTimer);
    rotateTimer = window.setInterval(() => {
      if (carouselPaused || document.hidden) return;
      const modalOpen = document.querySelector('dialog[open]');
      if (modalOpen || document.body.classList.contains('is-locked')) return;
      selectCategory(currentCategory + 1);
    }, 4600);
  }

  function initHero() {
    if (!stage) return;
    paintPhones(HERO_CATEGORIES[0]);
    tabs.forEach((tab, index) => {
      tab.tabIndex = index === 0 ? 0 : -1;
      tab.addEventListener('click', () => {
        selectCategory(index);
        startRotation();
      });
      tab.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        event.preventDefault();
        const dir = event.key === 'ArrowRight' ? 1 : -1;
        const target = tabs[(index + dir + tabs.length) % tabs.length];
        target.focus();
        selectCategory(Array.from(tabs).indexOf(target));
        startRotation();
      });
    });
    stage.addEventListener('mouseenter', () => { carouselPaused = true; });
    stage.addEventListener('mouseleave', () => { carouselPaused = false; });
    stage.addEventListener('focusin', () => { carouselPaused = true; });
    stage.addEventListener('focusout', () => { carouselPaused = false; });
    startRotation();
  }

  /* ======================================================================
     MARQUEE
     ====================================================================== */
  const marqueeTrack = $('#marqueeTrack');
  if (marqueeTrack) marqueeTrack.innerHTML += marqueeTrack.innerHTML;

  /* ======================================================================
     VERROUILLAGE DU SCROLL / MENU MOBILE
     ====================================================================== */
  const mobileMenu = $('#mobileMenu');
  const menuBtn = $('#menuBtn');

  function updateOfferBar() {
    const offerBar = $('#offerBar');
    if (!offerBar) return;
    const locked = document.body.classList.contains('is-locked');
    const threshold = Math.max(560, window.innerHeight * 0.72);
    const show = !locked && window.scrollY > threshold;
    offerBar.classList.toggle('is-visible', show);
    offerBar.setAttribute('aria-hidden', show ? 'false' : 'true');
    $$('button, a', offerBar).forEach((el) => { el.tabIndex = show ? 0 : -1; });
  }

  /* Barre de progression de lecture (fine, en haut de l'écran) */
  const scrollProgress = $('#scrollProgress');
  function updateScrollProgress() {
    if (!scrollProgress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    scrollProgress.style.width = `${pct.toFixed(2)}%`;
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  window.addEventListener('resize', updateScrollProgress);

  function syncBodyLock() {
    const anyDialog = !!document.querySelector('dialog[open]');
    const menuOpen = mobileMenu && mobileMenu.classList.contains('is-open');
    document.body.classList.toggle('is-locked', anyDialog || menuOpen);
    updateOfferBar();
  }

  let lastFocusedBeforeMenu = null;
  function setMenu(open) {
    if (!mobileMenu || !menuBtn) return;
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    if (open) {
      lastFocusedBeforeMenu = document.activeElement;
      const closeBtn = $('[data-menu-close]', mobileMenu);
      if (closeBtn) window.setTimeout(() => closeBtn.focus(), 120);
    } else if (lastFocusedBeforeMenu && typeof lastFocusedBeforeMenu.focus === 'function') {
      lastFocusedBeforeMenu.focus();
    }
    syncBodyLock();
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('is-open')));
    $$('[data-menu-close]', mobileMenu).forEach((el) => el.addEventListener('click', () => setMenu(false)));
    $$('a[href^="#"]', mobileMenu).forEach((link) => link.addEventListener('click', () => setMenu(false)));
  }
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenu && mobileMenu.classList.contains('is-open')) setMenu(false);
  });

  /* ======================================================================
     ACCORDÉONS EXCLUSIFS
     ====================================================================== */
  function bindExclusive(selector) {
    const items = $$(selector);
    items.forEach((item) => {
      if (item.dataset.bound === '1') return;
      item.dataset.bound = '1';
      item.addEventListener('toggle', () => {
        if (!item.open) return;
        items.forEach((other) => {
          if (other !== item && other.open) other.open = false;
        });
      });
    });
  }

  /* ======================================================================
     BARRE D'OFFRE COLLANTE
     ====================================================================== */
  let barRaf = null;
  window.addEventListener('scroll', () => {
    if (barRaf) return;
    barRaf = window.requestAnimationFrame(() => {
      barRaf = null;
      updateOfferBar();
    });
  }, { passive: true });
  window.addEventListener('resize', updateOfferBar);

  /* ======================================================================
     MODALE DE COMMANDE
     ====================================================================== */
  const orderModal = $('#orderModal');
  const orderProduct = $('#orderProduct');
  const orderPayBtn = $('#orderPayBtn');
  const orderPayBox = $('#chariowPayBox');
  const orderStatusPill = $('#orderStatusPill');
  const orderLead = $('#orderLead');
  const orderPendingBox = $('#orderPendingBox');
  const orderSupportWa = $('#orderSupportWa');
  const summaryName = $('#summaryName');
  const summaryMeta = $('#summaryMeta');
  const summaryIncludes = $('#summaryIncludes');
  const summaryOld = $('#summaryOld');
  const summaryPrice = $('#summaryPrice');

  function chariowEnabled(id) {
    return Boolean(window.KamikageChariow && window.KamikageChariow.isEnabled(id));
  }

  function populateOrderSelect() {
    if (!orderProduct) return;
    const base = BASE_PRODUCTS.map((p) =>
      `<option value="${p.id}">${escapeHtml(p.name)} — ${fmt(p.price)}</option>`
    ).join('');
    const groups = Object.entries(COURSE_CATS).map(([key, cat]) => {
      const options = COURSE_PRODUCTS.filter((p) => p.cat === key).map((p) =>
        `<option value="${p.id}">${escapeHtml(p.num ? `${p.num} · ` : '')}${escapeHtml(p.name)} — ${fmt(p.price)}</option>`
      ).join('');
      return options ? `<optgroup label="${escapeHtml(cat.name)}">${options}</optgroup>` : '';
    }).join('');
    orderProduct.innerHTML = `<optgroup label="Les 5 produits KAMIKAGE">${base}</optgroup>${groups}`;
  }

  function updateOrderSummary(productId) {
    const product = getProduct(productId);
    if (summaryName) summaryName.textContent = product.name;
    if (summaryMeta) summaryMeta.textContent = product.meta;
    if (summaryPrice) summaryPrice.textContent = fmt(product.price);
    if (summaryOld) {
      summaryOld.textContent = product.oldPrice ? fmtShort(product.oldPrice) : '';
      summaryOld.style.display = product.oldPrice ? '' : 'none';
    }
    if (summaryIncludes) {
      summaryIncludes.innerHTML = product.includes.map((item) => `<li><svg><use href="#i-check"/></svg>${escapeHtml(item)}</li>`).join('');
    }
    const enabled = chariowEnabled(product.id);
    if (orderStatusPill) {
      orderStatusPill.textContent = enabled ? 'Paiement Chariow disponible' : 'Activation Chariow en cours';
      orderStatusPill.classList.toggle('is-pending', !enabled);
    }
    if (orderLead) {
      orderLead.textContent = enabled
        ? "Clique sur « Payer » : la fenêtre de paiement sécurisée s'ouvre directement sur la page, sans la quitter. Ton accès aux ressources est livré automatiquement par Chariow dès que le paiement est confirmé."
        : `Le paiement en ligne Chariow de « ${product.name} » est en cours d'activation sur la boutique. Aucun lien de ressource n'est distribué avant un paiement confirmé.`;
    }
    if (orderPayBtn) orderPayBtn.hidden = !enabled;
    if (orderPayBox) orderPayBox.hidden = !enabled;
    if (orderPendingBox) orderPendingBox.hidden = enabled;
    if (orderSupportWa) {
      const supportMsg = `Bonjour Kevin, j'ai une question au sujet du produit « ${product.name} » (${fmt(product.price)}) sur KAMIKAGE.`;
      orderSupportWa.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(supportMsg)}`;
    }
    [summaryName && summaryName.closest('.order-product'), summaryPrice && summaryPrice.closest('.order-total')].forEach((box) => {
      if (!box) return;
      box.classList.remove('is-updating');
      void box.offsetWidth;
      box.classList.add('is-updating');
    });
  }

  function resetOrderModal(productId = DEFAULT_PRODUCT) {
    if (orderProduct) orderProduct.value = PRODUCT_BY_ID[productId] ? productId : DEFAULT_PRODUCT;
    updateOrderSummary(orderProduct ? orderProduct.value : DEFAULT_PRODUCT);
    const card = orderModal && $('.modal__card', orderModal);
    if (card) card.scrollTop = 0;
  }

  function openOrderModal(productId = DEFAULT_PRODUCT) {
    if (!orderModal) return;
    resetOrderModal(productId);
    if (typeof orderModal.showModal === 'function') {
      if (!orderModal.open) orderModal.showModal();
    } else {
      orderModal.setAttribute('open', '');
    }
    syncBodyLock();
    window.setTimeout(() => { if (orderProduct) orderProduct.focus(); }, 80);
  }

  function closeOrderModal() {
    if (!orderModal) return;
    if (typeof orderModal.close === 'function') {
      if (orderModal.open) orderModal.close();
    } else {
      orderModal.removeAttribute('open');
    }
    syncBodyLock();
  }

  function launchChariow(productId) {
    const product = getProduct(productId);
    if (mobileMenu && mobileMenu.classList.contains('is-open')) setMenu(false);
    if (!chariowEnabled(product.id)) {
      openOrderModal(product.id);
      return;
    }
    if (orderModal && orderModal.open) closeOrderModal();
    if (window.KamikageChariow) {
      window.KamikageChariow.checkout(product.id, { priceText: fmt(product.price) });
    }
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('.js-order');
    if (!trigger) return;
    event.preventDefault();
    launchChariow(trigger.dataset.product || DEFAULT_PRODUCT);
  });

  if (orderModal) {
    $$('[data-modal-close]', orderModal).forEach((el) => el.addEventListener('click', closeOrderModal));
    orderModal.addEventListener('click', (event) => {
      if (event.target === orderModal) closeOrderModal();
    });
    orderModal.addEventListener('close', syncBodyLock);
    orderModal.addEventListener('cancel', () => { window.setTimeout(syncBodyLock, 0); });
  }

  function initOrder() {
    if (orderProduct) {
      orderProduct.addEventListener('change', () => updateOrderSummary(orderProduct.value));
    }
    if (orderPayBtn) {
      orderPayBtn.addEventListener('click', () => {
        launchChariow(orderProduct ? orderProduct.value : DEFAULT_PRODUCT);
      });
    }
    const tryTestBtn = $('#orderTryTestBtn');
    if (tryTestBtn) {
      tryTestBtn.addEventListener('click', () => launchChariow('course-10'));
    }
  }

  /* ======================================================================
     MODALE LÉGALE
     ====================================================================== */
  const legalModal = $('#legalModal');
  const legalTitle = $('#legalTitle');
  const legalContent = $('#legalContent');

  const LEGAL = {
    mentions: {
      title: 'Mentions légales',
      html: `
        <h3>Éditeur du site</h3>
        <p><strong>KAMIKAGE</strong> — activité de vente de produits digitaux portée par <strong>Kevin SANGARE</strong>, entrepreneur individuel, Burkina Faso.</p>
        <p>WhatsApp : <a href="https://wa.me/${WHATSAPP}" target="_blank" rel="noopener">+226 64 95 18 15</a><br>E-mail : <a href="mailto:${EMAIL}">${EMAIL}</a></p>
        <h3>Objet du site</h3>
        <p>Présenter les 5 produits digitaux KAMIKAGE (Bundle Développeur Illimité, Bundle d'Applications Web, Template de Landing Page Premium, Template de Design de Site Web Premium et Bundle d'E-books de Programmation) et permettre aux visiteurs de commander un produit à l'unité.</p>
        <h3>Propriété intellectuelle</h3>
        <p>La marque KAMIKAGE, les textes, les visuels, les logos et les fichiers vendus sont protégés. Toute reproduction, revente ou redistribution non autorisée est interdite. La licence commerciale attachée aux produits couvre tes projets et ceux de tes clients, selon les conditions de vente.</p>
        <h3>Hébergement</h3>
        <p>Ce site est un site vitrine statique. Les informations relatives à l'hébergeur peuvent être obtenues en écrivant à <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>`
    },
    confidentialite: {
      title: 'Politique de confidentialité',
      html: `
        <h3>Données collectées</h3>
        <p>Les informations de commande saisies sur le module de paiement Chariow (nom, e-mail, téléphone, pays) ou dans le formulaire des ressources (prénom, e-mail) sont utilisées uniquement pour traiter ta demande.</p>
        <h3>Utilisation</h3>
        <ul>
          <li>Répondre à ta commande et t'envoyer les instructions de paiement.</li>
          <li>T'envoyer le lien de téléchargement du produit ou des ressources demandées.</li>
          <li>Te contacter sur WhatsApp ou par e-mail si tu bloques.</li>
        </ul>
        <p>Je ne revends ni ne partage tes données avec des tiers à des fins publicitaires.</p>
        <h3>Stockage local</h3>
        <p>Le site utilise le stockage local de ton navigateur uniquement pour préremplir ton prénom et ton e-mail dans le formulaire des ressources. Aucune donnée n'est envoyée automatiquement à un serveur depuis ce site statique : l'envoi se fait via WhatsApp ou ta messagerie lorsque tu cliques sur le bouton correspondant.</p>
        <h3>Tes droits</h3>
        <p>Tu peux demander l'accès, la correction ou la suppression de tes informations à tout moment en écrivant à <a href="mailto:${EMAIL}">${EMAIL}</a> ou sur <a href="https://wa.me/${WHATSAPP}" target="_blank" rel="noopener">WhatsApp</a>.</p>`
    },
    conditions: {
      title: 'Conditions de vente',
      html: `
        <h3>Produits</h3>
        <p>KAMIKAGE vend cinq produits numériques indépendants : bundles de développement, application web complète, modèles de pages de vente, kits de design de sites et livres numériques sur la programmation. Chaque produit s'achète seul, à son propre prix. KAMIKAGE ne propose ni abonnement, ni pack, ni frais récurrents. Chaque fiche produit précise le contenu, le format et les prérequis.</p>
        <h3>Prix et paiement</h3>
        <p>Les produits sont vendus à l'unité, de <strong>1 500 à 5 000 FCFA</strong> selon le produit. Le règlement se fait une seule fois sur la page de paiement sécurisée de <strong>Chariow (Axa Zara)</strong> intégrée au site, par Mobile Money ou carte bancaire selon les moyens proposés par Chariow dans ton pays. Les fonds sont crédités directement sur le compte Chariow de la boutique KAMIKAGE. Aucun prélèvement automatique ni abonnement.</p>
        <h3>Livraison</h3>
        <p>La livraison est assurée automatiquement par Chariow <strong>uniquement après confirmation du paiement</strong> : page de confirmation immédiate après l'achat, accès dans ton espace client Chariow et instructions de téléchargement affichées après paiement. Aucun lien de ressource n'est accessible sur ce site avant un paiement validé.</p>
        <h3>Droit de rétractation et remboursement</h3>
        <p>Les produits sont des contenus numériques livrés immédiatement. Conformément aux usages applicables aux produits numériques, ils ne sont pas remboursables une fois l'accès transmis. En cas de blocage, une séance de déblocage est proposée pour t'aider à démarrer.</p>
        <h3>Licence d'utilisation</h3>
        <p>La licence commerciale t'autorise à utiliser les fichiers pour tes projets personnels et ceux de tes clients. Il est interdit de revendre, partager ou redistribuer les fichiers tels quels, ou de les intégrer dans un catalogue ou un kit concurrent.</p>
        <h3>Support</h3>
        <p>Le support se fait directement sur WhatsApp au <a href="https://wa.me/${WHATSAPP}" target="_blank" rel="noopener">+226 64 95 18 15</a>. Kevin répond personnellement, généralement dans la journée.</p>`
    }
  };

  function openLegal(key) {
    if (!legalModal || !LEGAL[key]) return;
    legalTitle.textContent = LEGAL[key].title;
    legalContent.innerHTML = LEGAL[key].html;
    if (typeof legalModal.showModal === 'function') {
      if (!legalModal.open) legalModal.showModal();
    } else {
      legalModal.setAttribute('open', '');
    }
    syncBodyLock();
  }
  function closeLegal() {
    if (!legalModal) return;
    if (typeof legalModal.close === 'function') legalModal.close();
    else legalModal.removeAttribute('open');
    syncBodyLock();
  }
  $$('[data-legal]').forEach((btn) => btn.addEventListener('click', () => openLegal(btn.dataset.legal)));
  if (legalModal) {
    $$('[data-legal-close]', legalModal).forEach((el) => el.addEventListener('click', closeLegal));
    legalModal.addEventListener('click', (event) => { if (event.target === legalModal) closeLegal(); });
    legalModal.addEventListener('close', syncBodyLock);
    legalModal.addEventListener('cancel', () => { window.setTimeout(syncBodyLock, 0); });
  }

  /* ======================================================================
     FORMULAIRE DES RESSOURCES GRATUITES
     ====================================================================== */
  const guidesForm = $('#guidesForm');
  const guidesSuccess = $('#guidesSuccess');
  const guidesError = $('#guidesError');
  const guideName = $('#guideName');
  const guideEmail = $('#guideEmail');
  const guidesSuccessTitle = $('#guidesSuccessTitle');
  const guidesWaLink = $('#guidesWaLink');
  const guidesMailLink = $('#guidesMailLink');
  const LEAD_KEY = 'kamikage_tech_lead';

  function clearGuideErrors() {
    if (guideName) guideName.classList.remove('is-invalid');
    if (guideEmail) guideEmail.classList.remove('is-invalid');
    if (guidesError) { guidesError.hidden = true; guidesError.textContent = ''; }
  }

  function validateGuides() {
    clearGuideErrors();
    const name = guideName.value.trim();
    const email = guideEmail.value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    const problems = [];
    if (name.length < 2) { guideName.classList.add('is-invalid'); problems.push('ton prénom'); }
    if (!emailOk) { guideEmail.classList.add('is-invalid'); problems.push('une adresse e-mail valide'); }
    if (problems.length) {
      guidesError.textContent = `Merci d'indiquer ${problems.join(' et ')} pour recevoir les ressources.`;
      guidesError.hidden = false;
      (name.length < 2 ? guideName : guideEmail).focus();
      return false;
    }
    return { name, email };
  }

  function showGuidesSuccess(name, email) {
    if (!guidesSuccess) return;
    guidesSuccessTitle.textContent = `Merci ${name} ! Tes 5 ressources sont prêtes.`;
    const message = `Bonjour Kevin,\n\nJe souhaite recevoir les 5 ressources gratuites KAMIKAGE : checklist d'audit PME, template de README, cheat sheet Git & Docker, 10 prompts pour développeurs et guide CTF en équipe.\n\nPrénom : ${name}\nE-mail : ${email}\n\nMerci !`;
    if (guidesWaLink) guidesWaLink.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
    if (guidesMailLink) guidesMailLink.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Demande des 5 ressources gratuites KAMIKAGE')}&body=${encodeURIComponent(message)}`;
    if (guidesForm) guidesForm.hidden = true;
    guidesSuccess.hidden = false;
  }

  if (guidesForm) {
    [guideName, guideEmail].forEach((input) => {
      if (!input) return;
      input.addEventListener('input', () => {
        input.classList.remove('is-invalid');
        if (guidesError) guidesError.hidden = true;
      });
    });
    guidesForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const result = validateGuides();
      if (!result) return;
      try {
        window.localStorage.setItem(LEAD_KEY, JSON.stringify({ name: result.name, email: result.email, date: new Date().toISOString() }));
      } catch (error) { /* stockage local indisponible : le PDF reste accessible */ }
      showGuidesSuccess(result.name, result.email);
      showToast('Ressources prêtes : télécharge le PDF ou demande-le sur WhatsApp');
    });
    try {
      const saved = JSON.parse(window.localStorage.getItem(LEAD_KEY) || 'null');
      if (saved && saved.name) guideName.value = saved.name;
      if (saved && saved.email) guideEmail.value = saved.email;
    } catch (error) { /* rien à préremplir */ }
  }

  /* ======================================================================
     ANCRES — défilement doux
     ====================================================================== */
  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      if (mobileMenu && mobileMenu.classList.contains('is-open')) setMenu(false);
      const top = target.getBoundingClientRect().top + window.scrollY - 16;
      window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      if (history.replaceState) history.replaceState(null, '', id);
    });
  });

  /* ======================================================================
     CERTIFICATS PUBLICS — AGRANDISSEMENT EN MODALE
     ====================================================================== */
  const certModal = $('#certModal');
  const certImage = $('#certImage');
  const certTitle = $('#certTitle');

  function closeCertModal() {
    if (!certModal) return;
    if (typeof certModal.close === 'function') certModal.close();
    else certModal.removeAttribute('open');
    syncBodyLock();
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('.js-cert');
    if (!trigger || !certModal) return;
    event.preventDefault();
    if (certImage) {
      certImage.src = trigger.dataset.cert || '';
      certImage.alt = trigger.dataset.title || 'Certificat';
    }
    if (certTitle) certTitle.textContent = trigger.dataset.title || 'Certificat';
    if (typeof certModal.showModal === 'function') {
      if (!certModal.open) certModal.showModal();
    } else {
      certModal.setAttribute('open', '');
    }
    syncBodyLock();
  });

  if (certModal) {
    $$('[data-cert-close]', certModal).forEach((el) => el.addEventListener('click', closeCertModal));
    certModal.addEventListener('click', (event) => {
      if (event.target === certModal) closeCertModal();
    });
    certModal.addEventListener('close', syncBodyLock);
    certModal.addEventListener('cancel', () => { window.setTimeout(syncBodyLock, 0); });
  }

  /* ======================================================================
     INITIALISATION
     ====================================================================== */
  renderCatalogue();
  renderCourseSections();
  populateOrderSelect();
  bindExclusive('.faq-item');
  bindExclusive('.lesson');
  observeReveals(document);
  initHero();
  initOrder();
  updateOfferBar();
  updateScrollProgress();

  // Révéler les éléments déjà visibles au chargement
  window.setTimeout(() => {
    $$('.reveal').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) el.classList.add('in-view');
    });
  }, 80);
})();
