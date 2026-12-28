(function () {
  var remplacements = [
    ["EGBETOKE Kokoroko A Dodzi", "EGBETOKE K Anku Dodzi"],
    ["EGBETOKE kokoroko A Dodzi", "EGBETOKE K Anku Dodzi"],
    ["© Danyi Todomé Daravé", "© VILLAGE CONNECT TOGO"]
  ];

  var MOTIFS = /Directeur général|Initiative fondée par/i;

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

  // Le pied de page = le bloc qui contient le lien « Mentions légales » et les lignes à retirer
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
        if (MOTIFS.test(t)) return el;
        el = el.parentElement;
      }
    }
    return document.querySelector("footer");
  }

  function estSeparateur(n) {
    if (n.nodeType !== 1) return false;
    if (n.tagName === "BR") return true;
    var d = "";
    try { d = window.getComputedStyle(n).display; } catch (e) {}
    return d === "block" || d === "flex" || d === "grid" || d === "list-item";
  }

  function masquerSiVide(parent, pied) {
    if (!parent || parent === pied || parent === document.body) return;
    var reste = (parent.textContent || "").replace(/\s+/g, "");
    if (reste === "" && !parent.querySelector("a, img")) parent.style.display = "none";
  }

  function retirerLigne(noeudTexte, pied) {
    var parent = noeudTexte.parentNode;
    if (!parent) return;

    // Cas : la ligne est collée à « Plateforme communautaire » dans le même texte
    if (/Plateforme communautaire/i.test(noeudTexte.nodeValue || "")) {
      noeudTexte.nodeValue = noeudTexte.nodeValue.replace(/(Directeur général|Initiative fondée par)[\s\S]*$/i, "");
      return;
    }

    var ligne = [noeudTexte];
    var debut = noeudTexte;

    var p = noeudTexte.previousSibling;
    while (p) {
      if (estSeparateur(p)) break;
      if (/Plateforme communautaire/i.test(p.textContent || "")) break;
      ligne.push(p);
      debut = p;
      p = p.previousSibling;
    }

    var n = noeudTexte.nextSibling;
    while (n) {
      if (estSeparateur(n)) break;
      ligne.push(n);
      n = n.nextSibling;
    }

    // Retirer aussi le saut de ligne juste avant la ligne
    var avant = debut.previousSibling;
    if (avant && avant.nodeType === 1 && avant.tagName === "BR") {
      avant.parentNode.removeChild(avant);
    }

    for (var i = 0; i < ligne.length; i++) {
      if (ligne[i].parentNode) ligne[i].parentNode.removeChild(ligne[i]);
    }
    masquerSiVide(parent, pied);
  }

  function nettoyerPied() {
    var pied = trouverPied();
    if (!pied) return;

    var walker = document.createTreeWalker(pied, NodeFilter.SHOW_TEXT, null);
    var trouves = [];
    var noeud;
    while ((noeud = walker.nextNode())) {
      if (MOTIFS.test(noeud.nodeValue || "")) trouves.push(noeud);
    }
    for (var i = 0; i < trouves.length; i++) {
      if (trouves[i].parentNode) retirerLigne(trouves[i], pied);
    }

    // Nom resté seul dans un élément à part
    var elements = pied.querySelectorAll("*");
    for (var j = 0; j < elements.length; j++) {
      var e = elements[j];
      if (e.children.length === 0 && /^\s*EGBETOKE\s+K\s+Anku\s+Dodzi\s*$/i.test(e.textContent || "")) {
        e.style.display = "none";
      }
    }
  }

  // Ajoute un lien juste après « Mentions légales »
  function ajouterLien(id, adresse, libelle) {
    if (document.getElementById(id)) return;
    var liens = document.querySelectorAll("a");
    var ref = null;
    for (var i = 0; i < liens.length; i++) {
      if ((liens[i].textContent || "").trim() === "Mentions légales") ref = liens[i];
    }
    if (!ref || !ref.parentNode) return;
    var a = ref.cloneNode(false);
    a.id = id;
    a.setAttribute("href", adresse);
    a.removeAttribute("target");
    a.textContent = libelle;
    ref.parentNode.insertBefore(document.createTextNode(" "), ref.nextSibling);
    ref.parentNode.insertBefore(a, ref.nextSibling.nextSibling);
  }

  var enCours = false;
  function tout() {
    if (enCours) return;
    enCours = true;
    try {
      corriger();
      nettoyerPied();
      ajouterLien("vct-lien-conseil", "vct-conseil.html", "Conseil aux PME");
      ajouterLien("vct-lien-vie-privee", "vct-vie-privee.html", "Votre vie privée");
    } catch (err) {}
    enCours = false;
  }

  function demarrer() {
    tout();
    setTimeout(tout, 800);
    setTimeout(tout, 2000);

    // Si un autre script réécrit le pied de page plus tard, on nettoie à nouveau
    var minuteur;
    var obs = new MutationObserver(function () {
      clearTimeout(minuteur);
      minuteur = setTimeout(tout, 150);
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    setTimeout(function () { obs.disconnect(); }, 15000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", demarrer);
  } else {
    demarrer();
  }
})();
