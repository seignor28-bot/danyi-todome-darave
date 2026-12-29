/* VCT – alerte doublons pour admin.html (lecture seule, ne supprime rien) */
(function () {
  function nomCle(p) {
    return String((p.nom || "") + " " + (p.prenoms || ""))
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).sort().join(" ");
  }
  function doublons(i) {
    var p = D[i], n = nomCle(p), t = numero(p.tel), r = [];
    D.forEach(function (q, j) {
      if (j === i) return;
      var motifs = [];
      if (n && nomCle(q) === n) motifs.push("même nom");
      if (t && numero(q.tel) === t) motifs.push("même WhatsApp");
      if (motifs.length) r.push(motifs.join(" et ") + " que " + (q.nom || "") + " " + (q.prenoms || "") + " (" + (q.code || "sans code") + ")");
    });
    return r;
  }

  var listeAvant = window.liste;
  window.liste = function () {
    listeAvant();
    var q = $("rech").value.toLowerCase();
    var lignes = $("liste").querySelectorAll(".row"), k = 0;
    D.forEach(function (p, i) {
      var t = (p.nom + " " + p.prenoms + " " + p.quartier + " " + p.pays + " " + p.ville + " " + p.code).toLowerCase();
      if (t.indexOf(q) < 0) return;
      var ligne = lignes[k++], r = doublons(i);
      if (!ligne || !r.length) return;
      var a = document.createElement("div");
      a.className = "err";
      a.textContent = "⚠️ Doublon possible : " + r.join(" ; ");
      ligne.insertBefore(a, ligne.querySelector(".act"));
    });
  };

  var validerAvant = window.valider;
  window.valider = function (i) {
    var r = doublons(i);
    if (r.length && !confirm("Doublon possible :\n" + r.join("\n") + "\n\nValider quand même ?")) return;
    validerAvant(i);
  };

  if (D.length) window.liste();
})();
