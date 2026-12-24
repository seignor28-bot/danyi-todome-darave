(function () {
  // Chiffres lus automatiquement (calculés par la page admin).
  // Les nombres ci-dessous ne servent que si la lecture échoue.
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
  var SOURCE = 'https://firestore.googleapis.com/v1/projects/danyi-todome-darave' +
    '/databases/(default)/documents/defi_quartiers/danyi-todome-darave' +
    '?key=AIzaSyAQDquVqKsi0ZlE5_ZpDd_OOj36JxqlMLk';
  var totalLu = null;

  function cle(t) {
    return String(t).toUpperCase().replace(/[^A-Z]/g, '');
  }

  function barre(n, max) {
    return '<div style="background:#eee6cc;border-radius:20px;height:10px;overflow:hidden">' +
      '<div style="height:10px;background:#0b5d2a;width:' + Math.min(100, n / max * 100) + '%"></div></div>';
  }

  function contenu() {
    var total = totalLu !== null ? totalLu :
      QUARTIERS.reduce(function (s, q) { return s + q[1]; }, 0);
    var lignes = QUARTIERS.slice().sort(function (a, b) { return b[1] - a[1]; }).map(function (q) {
      return '<div style="margin:8px 0;text-align:left">' +
        '<div style="display:flex;justify-content:space-between"><span>' + q[0] + '</span>' +
        '<strong>' + q[1] + '/' + OBJECTIF_QUARTIER + '</strong></div>' +
        barre(q[1], OBJECTIF_QUARTIER) + '</div>';
    }).join('');
    return '<strong style="font-size:18px;color:#0b5d2a">Le Défi des 7 Quartiers</strong>' +
      '<div style="margin:8px 0">' + total + ' pionniers sur ' + OBJECTIF + '</div>' +
      barre(total, OBJECTIF) +
      '<p style="margin:12px 0 4px">Le premier quartier à ' + OBJECTIF_QUARTIER +
      ' inscrits devient « Quartier Pionnier de Danyi 2027 ».</p>' + lignes;
  }

  function lire() {
    fetch(SOURCE, { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (doc) {
        var champs = doc.fields.quartiers.mapValue.fields, valeurs = {};
        Object.keys(champs).forEach(function (k) {
          valeurs[cle(k)] = Number(champs[k].integerValue || 0);
        });
        QUARTIERS.forEach(function (q) { q[1] = valeurs[cle(q[0])] || 0; });
        totalLu = Number(doc.fields.total.integerValue || 0);
        var d = document.getElementById('vct-compteur');
        if (d) d.innerHTML = contenu();
      })
      .catch(function () {});
  }

  function ajouter() {
    if (document.getElementById('vct-compteur')) return;
    var d = document.createElement('div');
    d.id = 'vct-compteur';
    d.style.cssText = 'display:block!important;margin:16px;padding:16px;background:#fff;' +
      'border:2px solid #c9a227;border-radius:14px;text-align:center;color:#1f2a22;font-family:sans-serif';
    d.innerHTML = contenu();
    var h = document.querySelector('.hero');
    if (h) h.parentNode.insertBefore(d, h.nextSibling);
    else document.body.appendChild(d);
    lire();
  }

  if (document.body) ajouter();
  else document.addEventListener('DOMContentLoaded', ajouter);
})();
