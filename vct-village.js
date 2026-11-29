/* VCT - Ajoute villageId aux nouvelles données (enrolements, contributions, annonces, hebergements, reservations).
   Village = ?village=identifiant dans le lien, sinon danyi-todome-darave. Ne remplace jamais un villageId existant. */
(function () {
  var DEFAUT = 'danyi-todome-darave';
  var COLS = { enrolements: 1, contributions: 1, annonces: 1, hebergements: 1, reservations: 1 };

  function vid() {
    try {
      var v = new URLSearchParams(location.search).get('village');
      if (v && /^[a-z0-9-]{3,60}$/.test(v)) return v;
    } catch (e) {}
    return DEFAUT;
  }

  function ajoute(d) {
    if (d && typeof d === 'object' && !Array.isArray(d) && !('villageId' in d)) {
      var c = {};
      for (var k in d) { if (Object.prototype.hasOwnProperty.call(d, k)) c[k] = d[k]; }
      c.villageId = vid();
      return c;
    }
    return d;
  }

  function patch() {
    try {
      var f = window.firebase;
      if (!f || !f.firestore || !f.firestore.DocumentReference || !f.firestore.CollectionReference) return false;
      var DR = f.firestore.DocumentReference.prototype;
      var CR = f.firestore.CollectionReference.prototype;
      if (DR.__vctVillage) return true;
      var set = DR.set;
      DR.set = function (data, opts) {
        var col = this.parent && this.parent.id;
        if (COLS[col]) data = ajoute(data);
        return opts === undefined ? set.call(this, data) : set.call(this, data, opts);
      };
      var add = CR.add;
      CR.add = function (data) {
        if (COLS[this.id]) data = ajoute(data);
        return add.call(this, data);
      };
      DR.__vctVillage = true;
      return true;
    } catch (e) {
      return false;
    }
  }

  if (!patch()) {
    document.addEventListener('DOMContentLoaded', patch);
    window.addEventListener('load', patch);
  }
})();
