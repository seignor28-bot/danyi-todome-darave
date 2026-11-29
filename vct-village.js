/* VCT : rattache chaque nouvelle donnée au village courant (villageId).
   Ne remplace jamais un villageId déjà présent. Sans danger : en cas de souci, rien n'est modifié. */
(function () {
  var VID = "danyi-todome-darave";
  var COLS = { enrolements: 1, contributions: 1, annonces: 1, hebergements: 1, reservations: 1 };
  window.VCT_VILLAGE_ID = window.VCT_VILLAGE_ID || VID;

  function ajoute(d) {
    try {
      if (d && typeof d === "object" && !Array.isArray(d) && !d.villageId) {
        var c = {}, k;
        for (k in d) { if (Object.prototype.hasOwnProperty.call(d, k)) c[k] = d[k]; }
        c.villageId = window.VCT_VILLAGE_ID;
        return c;
      }
    } catch (e) {}
    return d;
  }

  function patch() {
    try {
      var F = window.firebase;
      if (!F || !F.firestore || !F.firestore.DocumentReference || !F.firestore.CollectionReference) return false;
      var D = F.firestore.DocumentReference.prototype;
      var C = F.firestore.CollectionReference.prototype;
      if (D.__vct) return true;
      var s = D.set, a = C.add;
      D.set = function (d, o) {
        try { if (this.parent && COLS[this.parent.id]) d = ajoute(d); } catch (e) {}
        return s.call(this, d, o);
      };
      C.add = function (d) {
        try { if (COLS[this.id]) d = ajoute(d); } catch (e) {}
        return a.call(this, d);
      };
      D.__vct = true;
      return true;
    } catch (e) { return false; }
  }

  if (!patch()) {
    var n = 0, t = setInterval(function () { n++; if (patch() || n > 40) clearInterval(t); }, 250);
  }
})();
