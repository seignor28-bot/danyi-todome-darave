(function () {
  'use strict';

  var FOND = '#faf7ee';
  var TEXTE = '#1f2a24';
  var MARQUE = 'data-vct-couleurs';

  function rgb(c) {
    var m = /rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)(?:[ ,/]+([\d.]+))?/.exec(c || '');
    if (!m) return null;
    return { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] };
  }

  function lum(c) {
    return (0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b) / 255;
  }

  function estVertFonce(c) {
    return c && c.a > 0.5 && c.g > c.r + 15 && c.g > c.b + 5 && lum(c) < 0.5;
  }

  function ignorer(el) {
    var t = el.tagName;
    if (t === 'A' || t === 'BUTTON' || t === 'INPUT' || t === 'IMG' || t === 'SVG' ||
        t === 'VIDEO' || t === 'SCRIPT' || t === 'STYLE') return true;
    if (el.closest('footer, #vct-3blocs, [id*="pied"], [class*="pied"], [class*="footer"]')) return true;
    return false;
  }

  function corrigerTexte(bloc) {
    var enfants = bloc.querySelectorAll('*');
    for (var i = 0; i < enfants.length; i++) {
      var e = enfants[i];
      var t = e.tagName;
      if (t === 'IMG' || t === 'SVG' || t === 'VIDEO' || t === 'SCRIPT' || t === 'STYLE') continue;
      var cs = getComputedStyle(e);
      var fond = rgb(cs.backgroundColor);
      if (fond && fond.a > 0.2) continue;
      if (cs.backgroundImage && cs.backgroundImage !== 'none') continue;
      var col = rgb(cs.color);
      if (col && lum(col) > 0.7) e.style.setProperty('color', TEXTE, 'important');
    }
  }

  function passer() {
    var racine = document.body;
    if (!racine) return;
    var cibles = racine.querySelectorAll('header, #accueil, #accueil > *, section, main, body > div');
    var largeur = window.innerWidth || 360;
    for (var i = 0; i < cibles.length; i++) {
      var el = cibles[i];
      if (el.hasAttribute(MARQUE) || ignorer(el)) continue;
      var cs = getComputedStyle(el);
      if (cs.backgroundImage && cs.backgroundImage !== 'none') continue;
      if (el.classList && el.classList.contains('hero')) continue;
      if (el.offsetHeight < 48 || el.offsetWidth < largeur * 0.6) continue;
      if (!estVertFonce(rgb(cs.backgroundColor))) continue;
      el.setAttribute(MARQUE, '1');
      el.style.setProperty('background', FOND, 'important');
      el.style.setProperty('color', TEXTE, 'important');
      corrigerTexte(el);
    }
  }

  var minuterie = null;
  function planifier() {
    clearTimeout(minuterie);
    minuterie = setTimeout(passer, 300);
  }

  function demarrer() {
    passer();
    setTimeout(passer, 800);
    setTimeout(passer, 2000);
    setTimeout(passer, 4000);
    if (window.MutationObserver) {
      new MutationObserver(planifier).observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', demarrer);
  } else {
    demarrer();
  }
})();
