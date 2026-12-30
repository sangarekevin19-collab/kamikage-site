/* ==========================================================================
   KAMIKAGE — Liens uniques partageables par produit
   Additif uniquement : ne déplace aucun bouton « Acheter » et ne modifie ni prix
   ni structure des fiches. Le bloc de partage est inséré AU-DESSUS de la
   description pour laisser « Acheter » en tout dernier sous la description.
   ========================================================================== */
(function () {
  'use strict';

  const $ = (s, scope = document) => scope.querySelector(s);
  const $$ = (s, scope = document) => Array.from(scope.querySelectorAll(s));

  const FLAGSHIP = [
    { id: 'developer-bundle', name: 'Bundle Développeur Illimité', price: 5000 },
    { id: 'web-app-bundle', name: "Bundle d'Applications Web", price: 4000 },
    { id: 'landing-page', name: 'Template de Landing Page Premium', price: 3500 },
    { id: 'website-design', name: 'Template de Design de Site Web Premium', price: 4500 },
    { id: 'ebooks-bundle', name: "Bundle d'E-books de Programmation", price: 2500 }
  ];

  const fmtPrice = (n) => `${Number(n || 0).toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g, ' ')} FCFA`;

  const CATALOG = {};
  FLAGSHIP.forEach((p) => { CATALOG[p.id] = p; });
  (window.KAMIKAGE_COURSES || []).forEach((c) => {
    CATALOG[c.id] = { id: c.id, name: c.title || c.name || c.id, price: c.price };
  });

  const KNOWN_ANCHORS = {
    'prod-developer': 'developer-bundle',
    'prod-webapp': 'web-app-bundle',
    'prod-landing': 'landing-page',
    'prod-website': 'website-design',
    'prod-ebooks': 'ebooks-bundle'
  };

  function urlFor(id) {
    const base = new URL('produits.html', window.location.href);
    base.hash = '';
    base.searchParams.set('produit', id);
    return base.toString();
  }

  function chariowUrlFor(id) {
    const cfg = window.KAMIKAGE_CHARIOW;
    const entry = cfg && cfg.products && cfg.products[id];
    const domain = (cfg && cfg.storeDomain) || 'digittools.mychariow.shop';
    if (entry && entry.productId && entry.enabled) return `https://${domain}/${entry.productId}`;
    return '';
  }

  function shareTextFor(id) {
    const p = CATALOG[id];
    if (!p) return 'Découvre ce produit digital sur KAMIKAGE';
    return `Regarde ce produit KAMIKAGE : ${p.name} — ${fmtPrice(p.price)} (paiement unique). La fiche complète ici :`;
  }

  function icon(name) {
    if (name === 'whatsapp') return '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-whatsapp"/></svg>';
    if (name === 'copy') return '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-copy"/></svg>';
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  function shareBoxMarkup(id, compact = false) {
    const p = CATALOG[id];
    if (!p) return '';
    const url = urlFor(id);
    const waHref = `https://wa.me/?text=${encodeURIComponent(shareTextFor(id) + ' ' + url)}`;
    return `<div class="share-box${compact ? ' share-box--compact' : ''}" data-share-for="${id}" data-share-url="${url}">
      <span class="share-box__label">Lien unique de ce produit</span>
      <div class="share-box__actions">
        <button class="share-btn share-btn--main js-share-native" type="button" data-product-id="${id}" title="Partager ce produit avec tes amis">${icon('share')}<span>Partager</span></button>
        <a class="share-btn share-btn--wa" href="${waHref}" target="_blank" rel="noopener" title="Envoyer ce produit à un ami sur WhatsApp">${icon('whatsapp')}<span>WhatsApp</span></a>
        <button class="share-btn js-share-copy" type="button" data-copy="${url}" data-product-id="${id}" aria-label="Copier le lien unique de ${p.name}">${icon('copy')}<span>Copier le lien</span></button>
      </div>
      ${compact ? '' : `<code class="share-box__url" title="${url}">${url.replace(/^https?:\/\//, '')}</code>`}
    </div>`;
  }

  function showSiteToast(message) {
    const toast = $('#toast');
    if (toast) {
      toast.textContent = message;
      toast.classList.add('is-visible');
      window.clearTimeout(showSiteToast._t);
      showSiteToast._t = window.setTimeout(() => toast.classList.remove('is-visible'), 2800);
      return;
    }
    const el = document.createElement('div');
    el.className = 'chariow-local-toast is-visible';
    el.setAttribute('role', 'status');
    el.textContent = message;
    document.body.appendChild(el);
    window.setTimeout(() => { el.classList.remove('is-visible'); window.setTimeout(() => el.remove(), 300); }, 2600);
  }

  function legacyCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-9999px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }

  async function copyLink(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) { /* fallback ci-dessous */ }
    return legacyCopy(text);
  }

  async function handleNativeShare(id) {
    const p = CATALOG[id];
    const url = urlFor(id);
    if (navigator.share) {
      try {
        await navigator.share({ title: `${p ? p.name : 'Produit'} — KAMIKAGE`, text: shareTextFor(id), url });
        return 'shared';
      } catch (err) {
        if (err && err.name === 'AbortError') return 'cancelled';
      }
    }
    const ok = await copyLink(url);
    showSiteToast(ok ? 'Lien unique copié ! Colle-le à tes amis sur WhatsApp ou ailleurs.' : 'Copie ce lien : ' + url);
    return ok ? 'copied' : 'failed';
  }

  /* 1. Les 57 fiches formations + bonus : bloc placé AVANT .cs__desc (Acheter reste tout en bas) */
  function mountCourseSheets() {
    $$('.course-sheet[data-id]').forEach((article) => {
      const id = article.dataset.id;
      if (!CATALOG[id]) return;
      article.setAttribute('data-share-url', urlFor(id));
      if ($(`.share-box`, article)) return;
      const desc = $('.cs__desc', article);
      const wrapper = document.createElement('div');
      wrapper.innerHTML = shareBoxMarkup(id);
      const box = wrapper.firstElementChild;
      if (desc) article.insertBefore(box, desc);
      else article.appendChild(box);
    });
  }

  /* 2. Les 5 fiches phares statiques de produits.html */
  function mountFlagshipSheets() {
    $$('.product-sheet').forEach((article) => {
      const btn = $('.js-order', article);
      const id = (btn && btn.dataset.product) || KNOWN_ANCHORS[article.id];
      if (!id || !CATALOG[id]) return;
      article.setAttribute('data-share-url', urlFor(id));
      if ($(`.share-box`, article)) return;
      const desc = $('.sheet__desc', article);
      const wrapper = document.createElement('div');
      wrapper.innerHTML = shareBoxMarkup(id);
      const box = wrapper.firstElementChild;
      if (desc) article.insertBefore(box, desc);
      else article.appendChild(box);
    });
  }

  /* 3. Les 5 cartes de la page d'accueil (catalogueGrid) */
  function mountHomeCards() {
    const grid = $('#catalogueGrid');
    if (!grid) return;
    $$('.cat-card', grid).forEach((card) => {
      const link = $('.cat-card__visual', card);
      const orderOrSheet = $('a[href*="#prod-"]', card);
      const href = (link && link.getAttribute('href')) || (orderOrSheet && orderOrSheet.getAttribute('href')) || '';
      const hashId = href.split('#')[1];
      const id = KNOWN_ANCHORS[hashId] || Object.keys(KNOWN_ANCHORS).find((k) => href.includes(k));
      const productId = id || KNOWN_ANCHORS[hashId];
      const resolved = productId && CATALOG[productId] ? productId : (CATALOG[hashId] ? hashId : null);
      if (!resolved || $('.share-box', card)) return;
      const body = $('.style-card__body', card) || card;
      const wrapper = document.createElement('div');
      wrapper.innerHTML = shareBoxMarkup(resolved, true);
      body.appendChild(wrapper.firstElementChild);
    });
  }

  /* 4. Dans la fenêtre de commande / paiement (se met à jour avec le produit choisi) */
  let modalBoxId = '';
  function mountModalShare() {
    const modal = $('#orderModal');
    const card = modal && $('.modal__card', modal);
    if (!card || $('.share-box', modal)) return;
    const holder = document.createElement('div');
    holder.id = 'orderShareHolder';
    card.appendChild(holder);

    function sync() {
      const select = $('#orderProduct');
      const id = (select && select.value && CATALOG[select.value]) ? select.value : 'developer-bundle';
      if (id === modalBoxId && $('#orderShareHolder .share-box')) return;
      modalBoxId = id;
      $('#orderShareHolder').innerHTML = shareBoxMarkup(id, true);
    }
    sync();
    const select = $('#orderProduct');
    if (select) select.addEventListener('change', sync);
    const summaryName = $('#summaryName');
    if (summaryName && window.MutationObserver) {
      new MutationObserver(sync).observe(summaryName, { childList: true, characterData: true, subtree: true });
    }
    document.addEventListener('click', (event) => {
      if (event.target.closest('.js-order')) window.setTimeout(sync, 0);
    });
  }

  /* 5. Délégation de clic pour copier / partager */
  document.addEventListener('click', (event) => {
    const copyBtn = event.target.closest('.js-share-copy');
    if (copyBtn) {
      event.preventDefault();
      const url = copyBtn.dataset.copy || urlFor(copyBtn.dataset.productId);
      copyLink(url).then((ok) => {
        const span = $('span', copyBtn);
        if (span) {
          const old = 'Copier le lien';
          span.textContent = ok ? 'Lien copié !' : 'À copier manuellement';
          copyBtn.classList.toggle('is-copied', ok);
          window.clearTimeout(copyBtn._resetTimer);
          copyBtn._resetTimer = window.setTimeout(() => { span.textContent = old; copyBtn.classList.remove('is-copied'); }, 2400);
        }
        showSiteToast(ok
          ? 'Lien unique copié ! Colle-le à tes amis sur WhatsApp, Facebook ou par message.'
          : 'Impossible de copier automatiquement : sélectionne l’adresse affichée sous le bouton.');
      });
      return;
    }
    const nativeBtn = event.target.closest('.js-share-native');
    if (nativeBtn) {
      event.preventDefault();
      handleNativeShare(nativeBtn.dataset.productId);
    }
  });

  /* 6. Ouverture d'un lien partagé : produits.html?produit=<id> ou #<id> */
  function revealAndFocusProduct(id, smooth = true) {
    if (!CATALOG[id]) return false;
    // S'assurer que le filtre actif ne masque pas la fiche
    const allChip = $('[data-course-filter="all"]');
    if (allChip && !allChip.classList.contains('is-active')) allChip.click();
    $$('.course-sheet').forEach((s) => { if (s.dataset.id === id) s.hidden = false; });

    let target = document.getElementById(id);
    if (!target) {
      const anchorEntry = Object.entries(KNOWN_ANCHORS).find(([, v]) => v === id);
      if (anchorEntry) target = document.getElementById(anchorEntry[0]);
    }
    if (!target) return false;

    target.classList.add('in-view');
    target.classList.remove('is-share-highlight');
    void target.offsetWidth;
    target.classList.add('is-share-highlight');
    window.clearTimeout(revealAndFocusProduct._hlTimer);
    revealAndFocusProduct._hlTimer = window.setTimeout(() => target.classList.remove('is-share-highlight'), 6000);

    const scrollToTarget = () => {
      const top = target.getBoundingClientRect().top + window.scrollY - 18;
      window.scrollTo({ top, behavior: smooth ? 'smooth' : 'auto' });
    };
    scrollToTarget();
    window.setTimeout(scrollToTarget, 450);

    showSiteToast(`Fiche partagée : ${CATALOG[id].name} (${fmtPrice(CATALOG[id].price)})`);
    return true;
  }

  function handleInitialDeepLink() {
    let id = null;
    try {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('produit') || params.get('p');
      if (q && CATALOG[q]) id = q;
    } catch (e) { /* ignore */ }
    if (!id && window.location.hash) {
      const h = decodeURIComponent(window.location.hash.slice(1));
      if (CATALOG[h]) id = h;
      else if (KNOWN_ANCHORS[h]) id = KNOWN_ANCHORS[h];
    }
    if (id) window.setTimeout(() => revealAndFocusProduct(id, true), 150);
  }

  window.addEventListener('hashchange', () => {
    const h = decodeURIComponent(window.location.hash.slice(1));
    if (CATALOG[h]) revealAndFocusProduct(h, true);
    else if (KNOWN_ANCHORS[h]) revealAndFocusProduct(KNOWN_ANCHORS[h], true);
  });

  mountCourseSheets();
  mountFlagshipSheets();
  mountHomeCards();
  mountModalShare();
  handleInitialDeepLink();

  window.KamikageShare = {
    catalog: CATALOG,
    urlFor,
    chariowUrlFor,
    revealAndFocusProduct,
    count: () => Object.keys(CATALOG).length
  };
})();
