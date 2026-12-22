(function () {
  // Chiffres validés par quartier : à mettre à jour le dimanche
  var QUARTIERS = [
    ['N’Kouvi', 0],
    ['Akpa', 0],
    ['Kossifi', 0],
    ['Nyabi', 0],
    ['Dakoukossi', 1],
    ['Akloboe', 4],
    ['Nouato', 0]
  ];
  var OBJECTIF = 50;          // pionniers pour tout le village
  var OBJECTIF_QUARTIER = 10; // premier quartier à l'atteindre

  function barre(n, max) {
    return '<div style="background:#eee6cc;border-radius:20px;height:10px;overflow:hidden">' +
      '<div style="height:10px;background:#0b5d2a;width:' + Math.min(100, n / max * 100) + '%"></div></div>';
  }

  function ajouter() {
    if (document.getElementById('vct-compteur')) return;
    var total = QUARTIERS.reduce(function (s, q) { return s + q[1]; }, 0);
    var lignes = QUARTIERS.slice().sort(function (a, b) { return b[1] - a[1]; }).map(function (q) {
      return '<div style="margin:8px 0;text-align:left">' +
        '<div style="display:flex;justify-content:space-between"><span>' + q[0] + '</span>' +
        '<strong>' + q[1] + '/' + OBJECTIF_QUARTIER + '</strong></div>' +
        barre(q[1], OBJECTIF_QUARTIER) + '</div>';
    }).join('');
    var d = document.createElement('div');
    d.id = 'vct-compteur';
    d.style.cssText = 'display:block!important;margin:16px;padding:16px;background:#fff;' +
      'border:2px solid #c9a227;border-radius:14px;text-align:center;color:#1f2a22;font-family:sans-serif';
    d.innerHTML =
      '<strong style="font-size:18px;color:#0b5d2a">Le Défi des 7 Quartiers</strong>' +
      '<div style="margin:8px 0">' + total + ' pionniers sur ' + OBJECTIF + '</div>' +
      barre(total, OBJECTIF) +
      '<p style="margin:12px 0 4px">Le premier quartier à ' + OBJECTIF_QUARTIER +
      ' inscrits devient « Quartier Pionnier de Danyi 2027 ».</p>' + lignes;
    var h = document.querySelector('.hero');
    if (h) h.parentNode.insertBefore(d, h.nextSibling);
    else document.body.appendChild(d);
  }

  if (document.body) ajouter();
  else document.addEventListener('DOMContentLoaded', ajouter);
})();
