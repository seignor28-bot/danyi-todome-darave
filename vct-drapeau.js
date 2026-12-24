/* VCT : drapeau du Togo + filigrane VCT sur la carte */
(function () {
  var drapeau =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 81 50" width="52" height="32" role="img" aria-label="Drapeau du Togo">' +
    '<rect width="81" height="50" fill="#006a4e"/>' +
    '<rect y="10" width="81" height="10" fill="#ffce00"/>' +
    '<rect y="30" width="81" height="10" fill="#ffce00"/>' +
    '<rect width="30" height="30" fill="#d21034"/>' +
    '<polygon fill="#fff" points="15,5 17.25,11.91 24.51,11.91 18.63,16.18 20.88,23.09 15,18.82 9.12,23.09 11.37,16.18 5.49,11.91 12.75,11.91"/>' +
    '</svg>';

  function trouverCarte(el) {
    while (el && el !== document.body) {
      var r = el.getBoundingClientRect();
      if (parseFloat(getComputedStyle(el).borderTopLeftRadius) >= 8 &&
          r.width >= 240 && r.height >= 140 && r.height <= 420) return el;
      el = el.parentElement;
    }
    return null;
  }

  function poser(carte) {
    if (carte.querySelector('.vct-drapeau')) return;
    if (getComputedStyle(carte).position === 'static') carte.style.position = 'relative';

    var filigrane = document.createElement('div');
    filigrane.textContent = 'VCT';
    filigrane.style.cssText = 'position:absolute;left:50%;top:50%;' +
      'transform:translate(-50%,-50%) rotate(-20deg);font:900 96px Georgia,serif;' +
      'letter-spacing:6px;color:#0b5d2a;opacity:.09;pointer-events:none;white-space:nowrap';

    var d = document.createElement('div');
    d.className = 'vct-drapeau';
    d.style.cssText = 'position:absolute;right:14px;top:50%;transform:translateY(-50%);' +
      'line-height:0;pointer-events:none';
    d.innerHTML = drapeau;

    carte.appendChild(filigrane);
    carte.appendChild(d);
  }

  function ajouter() {
    var parcours = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var texte;
    var cartes = [];
    while ((texte = parcours.nextNode())) {
      var el = texte.parentElement;
      if (!el || /^(SCRIPT|STYLE|TEXTAREA|OPTION)$/.test(el.nodeName)) continue;
      if (/\bDTD\b/.test(texte.nodeValue)) {
        var carte = trouverCarte(el);
        if (carte) cartes.push(carte);
      }
    }
    cartes.forEach(poser);
  }

  ajouter();
  new MutationObserver(ajouter).observe(document.body, {
    childList: true, subtree: true, characterData: true
  });
  window.addEventListener('load', ajouter);
  setTimeout(ajouter, 1500);
})();
