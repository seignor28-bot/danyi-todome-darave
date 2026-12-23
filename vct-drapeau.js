/* VCT : drapeau du Togo sur la carte d'habitant */
(function () {
  var numero = /[A-Z]{2,4}-Q\d+-\d{4}-\d+/; // ex. DTD-Q3-2026-87080

  var drapeau =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 81 50" width="65" height="40" role="img" aria-label="Drapeau du Togo">' +
    '<rect width="81" height="50" fill="#006a4e"/>' +
    '<rect y="10" width="81" height="10" fill="#ffce00"/>' +
    '<rect y="30" width="81" height="10" fill="#ffce00"/>' +
    '<rect width="30" height="30" fill="#d21034"/>' +
    '<polygon fill="#fff" points="15,5 17.25,11.91 24.51,11.91 18.63,16.18 20.88,23.09 15,18.82 9.12,23.09 11.37,16.18 5.49,11.91 12.75,11.91"/>' +
    '</svg>';

  function ajouter() {
    var parcours = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var trouves = [], texte;
    while ((texte = parcours.nextNode())) {
      var el = texte.parentNode;
      if (/^(SCRIPT|STYLE|TEXTAREA|OPTION)$/.test(el.nodeName)) continue;
      if (numero.test(texte.nodeValue)) trouves.push(el);
    }
    trouves.forEach(function (el) {
      var carte = el.parentNode;
      if (carte.querySelector('.vct-drapeau')) return;
      var bloc = document.createElement('div');
      bloc.className = 'vct-drapeau';
      bloc.style.cssText = 'text-align:center;margin:8px 0;line-height:0';
      bloc.innerHTML = drapeau;
      carte.insertBefore(bloc, el);
    });
  }

  ajouter();
  new MutationObserver(ajouter).observe(document.body, {
    childList: true, subtree: true, characterData: true
  });
})();
