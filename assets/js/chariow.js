/* ========================================================================
   KAMIKAGE × CHARIOW (Axa Zara) — Widget officiel Snap
   Paiement directement sur le compte Chariow de la boutique KAMIKAGE.
   Aucune clé secrète (sk_live) n'est utilisée côté navigateur.
   Les ressources ne sont livrées par Chariow qu'après paiement confirmé.
   ======================================================================== */
(function () {
  'use strict';

  const CONFIG = {
    storeDomain: 'digittools.mychariow.shop',
    storeUrl: 'https://digittools.mychariow.shop',
    widgetJs: 'https://js.chariowcdn.com/v1/widget.min.js',
    widgetCss: 'https://js.chariowcdn.com/v1/widget.min.css',
    products: {
      "course-10": { productId: "prd_9iwb6c8g", enabled: true }, // publié
      "developer-bundle": { productId: "prd_otq7ybr3", enabled: true }, // publié
      "web-app-bundle": { productId: "prd_uuweovja", enabled: true }, // publié
      "landing-page": { productId: "prd_qsg7yk1l", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "website-design": { productId: "prd_hcrzryt7", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "ebooks-bundle": { productId: "prd_ib4ektcv", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-02": { productId: "prd_nub3ju3p", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-03": { productId: "prd_4v4n09do", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-04": { productId: "prd_wk9ukxn5", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-05": { productId: "prd_01070qf7", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-06": { productId: "prd_n16krhge", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-07": { productId: "prd_pnd7n1g5", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-08": { productId: "prd_bpdjth8j", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-09": { productId: "prd_siqubbea", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-11": { productId: "prd_0voesgf9", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-12": { productId: "prd_57e6uz0y", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-13": { productId: "prd_neibq9e8", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-14": { productId: "prd_q0tqzm22", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-15": { productId: "prd_npsdw3jc", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-16": { productId: "prd_lfewe82c", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-17": { productId: "prd_yafxg6ae", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-18": { productId: "prd_uioea20t", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-19": { productId: "prd_rihj2dm2", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-20": { productId: "prd_jvvkjo8e", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-21": { productId: "prd_6i2nc8nw", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-22": { productId: "prd_azvfgke3", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-23": { productId: "prd_mlx9crld", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-24": { productId: "prd_uvb8xlmw", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-25": { productId: "prd_iezbzpnv", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-26": { productId: "prd_j7k8il7c", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-27": { productId: "prd_9t4eftwr", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-28": { productId: "prd_p4tjqbbm", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-29": { productId: "prd_z81pzslq", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-31": { productId: "prd_lhj93y3f", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-35": { productId: "prd_4alsuexw", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-36": { productId: "prd_qrpy6uku", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-38": { productId: "prd_5hvx841j", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-39": { productId: "prd_rid0ht3t", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-40": { productId: "prd_ldzwgrqi", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-41": { productId: "prd_xy9adzhh", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-42": { productId: "prd_5no0434e", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-43": { productId: "prd_7zen888a", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-44": { productId: "prd_k4g3d7mh", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-46": { productId: "prd_0rv9i58e", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-47": { productId: "prd_pdxqesog", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-48": { productId: "prd_9o2lt8th", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-49": { productId: "prd_jth3vfrg", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "course-50": { productId: "prd_6y38iqeq", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "b-blender": { productId: "prd_hmgvtxb0", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "b-ebooks-1": { productId: "prd_679bvjbv", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "b-ebooks-2": { productId: "prd_0e1n2qqx", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "b-audio": { productId: "prd_zk6g108c", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "new-ia-guide": { productId: "prd_fk0zg963", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "new-des-islamique": { productId: "prd_8mjbx58f", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "new-pack-anime-biblique": { productId: "prd_ct83tf8m", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "new-copy-part1": { productId: "prd_d7qlfvxu", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "new-copy-part2": { productId: "prd_840zbm5f", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "new-crypto": { productId: "prd_62br4yut", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "new-marketing-digital": { productId: "prd_o8toqvm2", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "new-free-digital-marketing": { productId: "prd_9ecoyhf1", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "new-copy-gregory": { productId: "prd_mj1vn6up", enabled: true }, // brouillon Chariow — passer enabled à true après publication
      "new-achat-chine": { productId: "prd_wb3o33jy", enabled: true }  // brouillon Chariow — passer enabled à true après publication
    }
  };

  window.KAMIKAGE_CHARIOW = CONFIG;

  let loaderPromise = null;
  let activeProduct = null;

  function notify(message) {
    if (typeof window.showToast === 'function') {
      window.showToast(message);
      return;
    }
    document.querySelectorAll('.chariow-local-toast').forEach((el) => el.remove());
    const toast = document.createElement('div');
    toast.className = 'chariow-local-toast';
    toast.setAttribute('role', 'status');
    toast.textContent = message;
    document.body.appendChild(toast);
    window.setTimeout(() => toast.classList.add('is-visible'), 20);
    window.setTimeout(() => {
      toast.classList.remove('is-visible');
      window.setTimeout(() => toast.remove(), 300);
    }, 3400);
  }

  function getMapping(internalId) {
    return CONFIG.products[internalId] || null;
  }

  function isEnabled(internalId) {
    const map = getMapping(internalId);
    return Boolean(map && map.enabled && map.productId);
  }

  function ensureCss() {
    if (document.querySelector('link[data-chariow-snap-css]')) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = CONFIG.widgetCss;
    link.setAttribute('data-chariow-snap-css', '1');
    document.head.appendChild(link);
  }

  function ensureHost() {
    let host = document.getElementById('chariowSnapHost');
    if (!host) {
      host = document.createElement('div');
      host.id = 'chariowSnapHost';
      host.className = 'chariow-snap-host';
      host.setAttribute('aria-hidden', 'false');
      // Attaché directement à <body> : aucun ancêtre avec transform, sinon la modale Snap perd son positionnement fixed
      document.body.appendChild(host);
    }
    return host;
  }

  function loadSnapScript() {
    if (window.Chariow && typeof window.Chariow.initializeWidget === 'function') {
      return Promise.resolve(window.Chariow);
    }
    if (loaderPromise) return loaderPromise;

    loaderPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = CONFIG.widgetJs;
      script.async = true;
      script.setAttribute('data-chariow-snap-js', '1');
      script.onload = () => {
        if (window.Chariow && typeof window.Chariow.initializeWidget === 'function') {
          resolve(window.Chariow);
        } else {
          loaderPromise = null;
          reject(new Error('Script Snap Chariow chargé sans API initializeWidget.'));
        }
      };
      script.onerror = () => {
        loaderPromise = null;
        reject(new Error('Impossible de charger le module de paiement Chariow. Vérifie ta connexion internet.'));
      };
      document.head.appendChild(script);
    });

    return loaderPromise;
  }

  async function checkout(internalId, details) {
    if (!isEnabled(internalId)) return false;

    const map = getMapping(internalId);
    const priceText = (details && details.priceText) ? details.priceText : '';
    const ctaLabel = priceText ? `Acheter — ${priceText}` : 'Acheter maintenant';

    try {
      notify('Ouverture du paiement sécurisé Chariow…');
      ensureCss();
      await loadSnapScript();

      const host = ensureHost();
      host.innerHTML = '';
      const mount = document.createElement('div');
      mount.id = 'chariow-widget';
      host.appendChild(mount);

      activeProduct = { internalId, productId: map.productId };

      window.Chariow.initializeWidget({
        productId: map.productId,
        storeDomain: CONFIG.storeDomain,
        style: 'tap',
        ctaWidth: 'md',
        primaryColor: '#e6502c',
        backgroundColor: '#ffffff',
        borderStyle: 'rounded',
        customCtaText: ctaLabel,
        locale: 'fr'
      });

      // Le runtime officiel rend le bouton de façon synchrone : on déclenche sa modale de paiement intégrée
      const tryClick = (attempt) => {
        const btn = mount.querySelector('button');
        if (btn) {
          btn.click();
          return;
        }
        if (attempt < 10) window.setTimeout(() => tryClick(attempt + 1), 60);
      };
      tryClick(0);
      return true;
    } catch (error) {
      console.error('[Chariow Snap]', error);
      notify('Paiement Chariow indisponible pour le moment. Réessaie dans un instant.');
      return false;
    }
  }

  window.KamikageChariow = {
    isEnabled,
    getMapping,
    checkout,
    getActive: () => activeProduct
  };
})();
