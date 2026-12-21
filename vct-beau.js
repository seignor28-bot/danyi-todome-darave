/* VCT - Couche visuelle : plus attractif, plus séduisant
   Pour la retirer : supprimer la ligne <script src="vct-beau.js" defer></script> de index.html (et des autres pages) */
(function () {
  'use strict';

  // Pas sur les pages d'administration
  var chemin = (location.pathname || '').toLowerCase();
  if (/admin|taches/.test(chemin)) return;

  function css() {
    if (document.getElementById('vct-beau-style')) return;
    var s = document.createElement('style');
    s.id = 'vct-beau-style';
    s.textContent =
      /* Titres : plus de présence, filet doré */
      'h1,h2{letter-spacing:.2px;line-height:1.2}' +
      'main h2,section h2,.contenu h2{position:relative;padding-bottom:8px}' +
      'main h2::after,section h2::after,.contenu h2::after{content:"";display:block;width:56px;height:3px;border-radius:3px;background:#c9a227;margin-top:8px}' +
      '.hero h1,header h1{text-wrap:balance}' +

      /* Boutons : arrondis, ombre douce, retour au toucher */
      'a.bouton,a.btn,a.cta,button.bouton,button.btn,.cta,.bouton{' +
      'border-radius:999px;box-shadow:0 3px 10px rgba(15,58,39,.18);' +
      'transition:transform .15s ease,box-shadow .15s ease;font-weight:700}' +
      'a.bouton:active,a.btn:active,a.cta:active,button.bouton:active,button.btn:active,.cta:active,.bouton:active{' +
      'transform:scale(.97);box-shadow:0 1px 4px rgba(15,58,39,.2)}' +

      /* Cartes : coins arrondis, ombre légère, léger relief */
      '.carte,.card,[class*="carte-"],[class*="card-"]{' +
      'border-radius:16px;box-shadow:0 2px 10px rgba(15,58,39,.10);' +
      'transition:transform .18s ease,box-shadow .18s ease}' +
      '.carte:active,.card:active{transform:translateY(1px);box-shadow:0 1px 5px rgba(15,58,39,.12)}' +

      /* Images : coins arrondis (sauf logos et icônes) */
      'main img:not([class*="logo"]):not([class*="icon"]):not([class*="sigle"]),' +
      'section img:not([class*="logo"]):not([class*="icon"]):not([class*="sigle"]){border-radius:14px}' +

      /* Séparateur doré entre grandes sections */
      '.vct-sep-or{height:3px;border:0;border-radius:3px;margin:22px auto;max-width:90px;' +
      'background:linear-gradient(90deg,transparent,#c9a227,transparent)}' +

      /* Apparition douce */
      '.vct-apparait{opacity:0;transform:translateY(14px);transition:opacity .5s ease,transform .5s ease}' +
      '.vct-apparait.vu{opacity:1;transform:none}' +
      '@media (prefers-reduced-motion:reduce){.vct-apparait{opacity:1;transform:none;transition:none}' +
      'a.bouton,a.btn,a.cta,.cta,.bouton,.carte,.card{transition:none}}';
    document.head.appendChild(s);
  }

  function apparition() {
    if (!('IntersectionObserver' in window)) return;
    var cibles = document.querySelectorAll('.carte,.card,[class*="carte-"],[class*="card-"],.personne,.famille');
    if (!cibles.length) return;
    var obs = new IntersectionObserver(function (entrees) {
      entrees.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('vu');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });
    cibles.forEach(function (c) {
      if (c.dataset.vctBeau) return;
      c.dataset.vctBeau = '1';
      // Déjà visible à l'écran : on ne cache rien
      var r = c.getBoundingClientRect();
      if (r.top < (window.innerHeight || 700) && r.bottom > 0) return;
      c.classList.add('vct-apparait');
      obs.observe(c);
    });
    // Sécurité : tout redevient visible après 4 s
    setTimeout(function () {
      document.querySelectorAll('.vct-apparait').forEach(function (c) { c.classList.add('vu'); });
    }, 4000);
  }

  function lancer() {
    try { css(); apparition(); } catch (e) { /* ne rien casser */ }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', lancer);
  } else {
    lancer();
  }
  // Les autres scripts VCT ajoutent des blocs après le chargement : on repasse
  setTimeout(lancer, 900);
  setTimeout(lancer, 2200);
})();
