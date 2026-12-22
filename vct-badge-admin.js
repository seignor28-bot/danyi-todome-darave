(function () {
  function ajouter() {
    var els = document.querySelectorAll('button, a');
    Array.prototype.forEach.call(els, function (b) {
      if (b.getAttribute('data-badge') || !/Prévenir/.test(b.textContent)) return;
      var carte = b.parentNode;
      while (carte && !/DTD-/.test(carte.textContent)) carte = carte.parentNode;
      if (!carte) return;
      b.setAttribute('data-badge', '1');
      var texte = carte.textContent;
      var nom = texte.split(/[✔✓✅]/)[0].trim();
      var q = (texte.match(/AKPA|KOSSIFI|NYABI|DAKOUKOSSI|AKLOBOE|NOUATO|N.KOUVI/i) || [''])[0];
      var n = document.createElement('button');
      n.type = 'button';
      n.textContent = 'Badge';
      n.className = b.className;
      n.style.cssText = 'background:#c9a227;color:#1f2a22;border:0;border-radius:10px;' +
        'padding:12px 16px;margin:4px;font-weight:bold';
      n.onclick = function (e) {
        e.stopPropagation();
        window.open('vct-badge.html#nom=' + encodeURIComponent(nom) + '&q=' + encodeURIComponent(q), '_blank');
      };
      b.parentNode.insertBefore(n, b.nextSibling);
    });
  }
  new MutationObserver(ajouter).observe(document.documentElement, { childList: true, subtree: true });
  ajouter();
})();
