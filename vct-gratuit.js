/* VCT - Annonces gratuites jusqu'au 31 décembre 2026
   Après cette date, ce script s'arrête tout seul et les prix réapparaissent.
   Pour remettre les prix plus tôt : retirer la ligne <script src="vct-gratuit.js" defer></script> de vct-annonces.html */
(function () {
  'use strict';

  // Fin de la gratuité : le 1er janvier 2027 à 00h00, les prix reviennent
  if (new Date() >= new Date(2027, 0, 1)) return;

  var PRIX = /(\d[\d\s.\u00a0\u202f]*\s*(?:FCFA|F\s?CFA|CFA))/gi;
  var PAIEMENT = /paiement[^.<]*Mobile Money[^.<]*/i;

  function style() {
    if (document.getElementById('vct-gratuit-style')) return;
    var s = document.createElement('style');
    s.id = 'vct-gratuit-style';
    s.textContent =
      '.vct-prix-barre{text-decoration:line-through;opacity:.55}' +
      '.vct-gratuit-badge{display:inline-block;background:#1b7a3d;color:#fff;font-weight:700;' +
      'font-size:.8em;padding:2px 8px;border-radius:6px;margin-left:6px;white-space:nowrap}' +
      '.vct-gratuit-bandeau{background:#e8f5ec;border:2px solid #1b7a3d;color:#14532d;' +
      'padding:12px 14px;border-radius:10px;margin:14px 0;font-weight:600;text-align:center;line-height:1.4}';
    document.head.appendChild(s);
  }

  function bandeau() {
    if (document.querySelector('.vct-gratuit-bandeau')) return;
    var b = document.createElement('div');
    b.className = 'vct-gratuit-bandeau';
    b.textContent = 'Publicités, avis et communiqués : GRATUITS jusqu’au 31 décembre 2026. Aucun paiement demandé.';
    var cible = document.querySelector('main h1, main h2, h1, h2');
    if (cible && cible.parentNode) {
      cible.parentNode.insertBefore(b, cible.nextSibling);
    } else {
      var conteneur = document.querySelector('main') || document.body;
      conteneur.insertBefore(b, conteneur.firstChild);
    }
  }

  function traiter() {
    style();
    bandeau();
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var noeuds = [];
    while (walker.nextNode()) noeuds.push(walker.currentNode);

    noeuds.forEach(function (n) {
      var p = n.parentNode;
      if (!p) return;
      var tag = (p.nodeName || '').toLowerCase();
      if (tag === 'script' || tag === 'style' || tag === 'textarea') return;
      if (p.closest && (p.closest('.vct-gratuit-bandeau') || p.closest('.vct-prix-barre'))) return;
      var txt = n.nodeValue;
      if (!txt || !txt.trim()) return;

      // Phrase de paiement Mobile Money
      if (PAIEMENT.test(txt)) {
        n.nodeValue = txt.replace(PAIEMENT, 'aucun paiement demandé jusqu’au 31 décembre 2026');
        return;
      }

      // Prix en FCFA : barrés
      PRIX.lastIndex = 0;
      if (!PRIX.test(txt)) return;
      PRIX.lastIndex = 0;

      var frag = document.createDocumentFragment();
      var dernier = 0, m, trouve = false;
      while ((m = PRIX.exec(txt)) !== null) {
        trouve = true;
        if (m.index > dernier) frag.appendChild(document.createTextNode(txt.slice(dernier, m.index)));
        var sp = document.createElement('span');
        sp.className = 'vct-prix-barre';
        sp.textContent = m[0];
        frag.appendChild(sp);
        dernier = m.index + m[0].length;
      }
      if (!trouve) return;
      if (dernier < txt.length) frag.appendChild(document.createTextNode(txt.slice(dernier)));
      p.replaceChild(frag, n);
    });

    // Une seule mention « Gratuit jusqu'au 31 décembre » par ligne de tableau ou carte
    var lignes = document.querySelectorAll('tr, .carte, .card, li');
    lignes.forEach(function (l) {
      if (l.querySelector('.vct-gratuit-badge')) return;
      if (l.querySelector('table')) return;
      var dernierPrix = l.querySelectorAll('.vct-prix-barre');
      if (!dernierPrix.length) return;
      var badge = document.createElement('span');
      badge.className = 'vct-gratuit-badge';
      badge.textContent = 'Gratuit jusqu’au 31 déc.';
      var last = dernierPrix[dernierPrix.length - 1];
      last.parentNode.insertBefore(badge, last.nextSibling);
    });
  }

  function lancer() {
    try { traiter(); } catch (e) { /* ne rien casser */ }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', lancer);
  } else {
    lancer();
  }
  // vct-espaces.js ajoute des éléments après le chargement : on repasse
  setTimeout(lancer, 800);
  setTimeout(lancer, 2000);
})();
