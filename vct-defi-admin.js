/* VCT - Défi des 7 Quartiers : calcul automatique (page admin) */
(function () {
  if (!window.firebase || !firebase.apps.length) return;

  var VILLAGE = "danyi-todome-darave";
  var NOMS = ["N'KOUVI", "AKPA", "KOSSIFI", "NYABI", "DAKOUKOSSI", "AKLOBOE", "NOUATO"];
  var db = firebase.firestore();
  var arret = null;
  var dernier = "";

  function cle(t) {
    return String(t || "").normalize("NFD").toUpperCase().replace(/[^A-Z]/g, "");
  }

  function info(texte) {
    var app = document.getElementById("app") || document.getElementById("espace");
    if (!app) return;
    var p = document.getElementById("defiInfo");
    if (!p) {
      p = document.createElement("div");
      p.id = "defiInfo";
      p.className = "c boite";
      app.insertBefore(p, app.firstChild);
    }
    p.textContent = texte;
  }

  firebase.auth().onAuthStateChanged(function (u) {
    if (arret) { arret(); arret = null; }
    dernier = "";
    if (!u) return;

    arret = db.collection("enrolements").onSnapshot(
      { includeMetadataChanges: true },
      function (s) {
        if (s.metadata.fromCache) return;

        var quartiers = {}, parCle = {}, total = 0;
        NOMS.forEach(function (n) { quartiers[n] = 0; parCle[cle(n)] = n; });

        s.forEach(function (doc) {
          var p = doc.data();
          if (p.statut !== "valide") return;
          if (p.villageId && p.villageId !== VILLAGE) return;
          total++;
          var n = parCle[cle(p.quartier)];
          if (n) quartiers[n]++;
        });

        var resume = JSON.stringify([quartiers, total]);
        if (resume === dernier) return;
        dernier = resume;

        db.collection("defi_quartiers").doc(VILLAGE).set({
          quartiers: quartiers,
          total: total,
          maj: firebase.firestore.FieldValue.serverTimestamp()
        }).then(function () {
          info("✔ Défi mis à jour : " + total + " inscrits validés");
        }).catch(function () {
          dernier = "";
          info("Défi non mis à jour (accès refusé ou réseau)");
        });
      },
      function () { info("Défi non mis à jour (lecture refusée)"); }
    );
  });
})();
