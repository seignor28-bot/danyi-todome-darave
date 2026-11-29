/* VCT - Configuration par village : lit la fiche villages/{id} dans Firestore
   et remplit la liste des quartiers (nombre variable) et le nom du village.
   Lien d'un village : ...?village=identifiant   (sans identifiant = danyi-todome-darave)
   En cas de problème, le site garde son affichage actuel. */
(function () {
  var DEFAUT = 'danyi-todome-darave';
  var NOM_DEFAUT = 'Danyi Todomé Daravé';

  function idVillage() {
    try {
      var v = new URLSearchParams(location.search).get('village');
      if (v && /^[a-z0-9-]{3,60}$/.test(v)) return v;
    } catch (e) {}
    return DEFAUT;
  }

  function getDb() {
    try {
      if (window.db) return window.db;
      if (window.firebase && firebase.apps && firebase.apps.length) return firebase.firestore();
    } catch (e) {}
    return null;
  }

  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    n.textContent = txt;
    return n;
  }

  function appliquerQuartiers(liste) {
    var Q = window.QUARTIERS;
    if (!Q || typeof Q.length !== 'number') return;
    Q.length = 0;
    for (var i = 0; i < liste.length; i++) Q.push(liste[i]);

    var sel = document.getElementById('q');
    if (sel) {
      sel.innerHTML = '';
      var o0 = el('option', '', '-- Choisir --');
      o0.value = '';
      sel.appendChild(o0);
      for (var j = 0; j < liste.length; j++) {
        var o = el('option', '', liste[j]);
        o.value = String(j + 1);
        sel.appendChild(o);
      }
    }
    var ql = document.getElementById('qlist');
    if (ql) {
      ql.innerHTML = '';
      for (var k = 0; k < liste.length; k++) ql.appendChild(el('div', 'q', liste[k]));
    }
    var v = document.getElementById('village');
    if (v) {
      var hs = v.querySelectorAll('h2');
      for (var h = 0; h < hs.length; h++) {
        if (/^Nos \d+ quartiers?$/i.test(hs[h].textContent.trim())) {
          hs[h].textContent = 'Nos ' + liste.length + (liste.length > 1 ? ' quartiers' : ' quartier');
        }
      }
    }
  }

  function remplacerNom(nom) {
    var maj = nom.toUpperCase();
    var re1 = /Danyi Todomé Daravé/g, re2 = /DANYI TODOMÉ DARAVÉ/g;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = w.nextNode())) {
      var p = n.parentNode && n.parentNode.nodeName;
      if (p === 'SCRIPT' || p === 'STYLE' || p === 'TEXTAREA') continue;
      var t = n.nodeValue;
      if (t.indexOf('Danyi Todomé Daravé') > -1 || t.indexOf('DANYI TODOMÉ DARAVÉ') > -1) {
        n.nodeValue = t.replace(re1, nom).replace(re2, maj);
      }
    }
    if (document.title) document.title = document.title.replace(re1, nom);
  }

  function init() {
    var id = idVillage();
    var db = getDb();
    if (!db) return;
    db.collection('villages').doc(id).get().then(function (snap) {
      if (!snap.exists) return;
      var d = snap.data() || {};
      var q = d.quartiers;
      if (Array.isArray(q) && q.length > 0) {
        var propre = [];
        for (var i = 0; i < q.length; i++) {
          if (typeof q[i] === 'string' && q[i].trim()) propre.push(q[i].trim());
        }
        if (propre.length) appliquerQuartiers(propre);
      }
      if (id !== DEFAUT && typeof d.nom === 'string' && d.nom.trim() && d.nom.trim() !== NOM_DEFAUT) {
        var nom = d.nom.trim();
        remplacerNom(nom);
        try {
          var obs = new MutationObserver(function () {
            obs.disconnect();
            remplacerNom(nom);
            obs.observe(document.body, { childList: true, subtree: true });
          });
          obs.observe(document.body, { childList: true, subtree: true });
          setTimeout(function () { obs.disconnect(); }, 6000);
        } catch (e) {}
      }
    }).catch(function () {});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
