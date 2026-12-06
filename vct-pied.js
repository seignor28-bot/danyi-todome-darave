(function () {
  var remplacements = [
    ["EGBETOKE Kokoroko A Dodzi", "EGBETOKE K Anku Dodzi"],
    ["EGBETOKE kokoroko A Dodzi", "EGBETOKE K Anku Dodzi"],
    ["© Danyi Todomé Daravé", "© VILLAGE CONNECT TOGO"]
  ];

  // Lignes à retirer du pied de page uniquement (présentation institutionnelle)
  var retraits = [
    /Directeur général\s*:\s*EGBETOKE\s+K\s+Anku\s+Dodzi/gi,
    /(©\s*)?(VILLAGE CONNECT TOGO\s*[—–-]\s*)?Initiative fondée par\s+Charles\s+kokoroko/gi
  ];

  function corriger() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var noeud;
    while ((noeud = walker.nextNode())) {
      var texte = noeud.nodeValue;
      var nouveau = texte;
      for (var i = 0; i < remplacements.length; i++) {
        nouveau = nouveau.split(remplacements[i][0]).join(remplacements[i][1]);
      }
      if (nouveau !== texte) noeud.nodeValue = nouveau;
    }
  }

  // Trouve le pied de page : le bloc qui contient le lien « Mentions légales »
  function trouverPied() {
    var liens = document.querySelectorAll("a");
    var lien = null;
    for (var i = 0; i < liens.length; i++) {
      if ((liens[i].textContent || "").trim() === "Mentions légales") lien = liens[i];
    }
    if (lien) {
      var el = lien.parentElement;
      while (el && el !== document.body) {
        var t = el.textContent || "";
        if (t.length > 1500) break;
        if (/Initiative fondée par|Directeur général/i.test(t)) return el;
        el = el.parentElement;
      }
    }
    return document.querySelector("footer");
  }

  function nettoyerPied() {
    var pied = trouverPied();
    if (!pied) return;
    var walker = document.createTreeWalker(pied, NodeFilter.SHOW_TEXT, null);
    var noeud;
    var vides = [];
    while ((noeud = walker.nextNode())) {
      var texte = noeud.nodeValue;
      var nouveau = texte;
      for (var i = 0; i < retraits.length; i++) {
        nouveau = nouveau.replace(retraits[i], "");
      }
      if (nouveau !== texte) {
        noeud.nodeValue = nouveau;
        if (nouveau.trim() === "" && noeud.parentElement && noeud.parentElement !== pied && noeud.parentElement.children.length === 0) {
          vides.push(noeud.parentElement);
        }
      }
    }
    for (var j = 0; j < vides.length; j++) vides[j].style.display = "none";
  }

  function tout() {
    corriger();
    nettoyerPied();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      tout();
      setTimeout(tout, 800);
      setTimeout(tout, 2000);
    });
  } else {
    tout();
    setTimeout(tout, 800);
    setTimeout(tout, 2000);
  }
})();
