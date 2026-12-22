(function () {
  var INSCRITS = 5;   // vrai nombre d'enrôlés validés : à mettre à jour
  var OBJECTIF = 50;

  function ajouter() {
    if (document.getElementById('vct-compteur')) return;
    var reste = OBJECTIF - INSCRITS;
    var d = document.createElement('div');
    d.id = 'vct-compteur';
    d.style.cssText = 'display:block!important;margin:16px;padding:16px;background:#fff;' +
      'border:2px solid #c9a227;border-radius:14px;text-align:center;color:#1f2a22;font-family:sans-serif';
    d.innerHTML =
      '<strong style="font-size:18px;color:#0b5d2a">Devenez l’un des ' + OBJECTIF + ' pionniers de VCT</strong>' +
      '<div style="margin:10px 0;background:#eee6cc;border-radius:20px;height:14px;overflow:hidden">' +
      '<div style="height:14px;background:#0b5d2a;width:' + Math.min(100, INSCRITS / OBJECTIF * 100) + '%"></div></div>' +
      '<div>' + INSCRITS + ' inscrits' +
      (reste > 0 ? ', encore ' + reste + ' places de pionnier' : ', objectif atteint, merci !') + '</div>';
    var h = document.querySelector('.hero');
    if (h) h.parentNode.insertBefore(d, h.nextSibling);
    else document.body.appendChild(d);
  }

  if (document.body) ajouter();
  else document.addEventListener('DOMContentLoaded', ajouter);
})();
