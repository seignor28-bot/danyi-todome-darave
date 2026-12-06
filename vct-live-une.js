(function(){
  if (window.__vctLiveUne) return;
  window.__vctLiveUne = true;

  var SDK = "https://www.gstatic.com/firebasejs/10.12.2/";
  var CONFIG = {
    apiKey: "AIzaSyAQDquVqKsi0ZlE5_ZpDd_OOj36JxqlMLk",
    authDomain: "danyi-todome-darave.firebaseapp.com",
    projectId: "danyi-todome-darave",
    storageBucket: "danyi-todome-darave.firebasestorage.app",
    messagingSenderId: "67769445358",
    appId: "1:67769445358:web:634e48fc3af89dd56abcff"
  };

  function village(){
    var m = /[?&]village=([a-z0-9-]+)/.exec(location.search);
    return m ? m[1] : "danyi-todome-darave";
  }

  function charger(src, suite){
    var s = document.createElement("script");
    s.src = src;
    s.onload = suite;
    s.onerror = function(){};
    document.head.appendChild(s);
  }

  function pret(suite){
    function etape2(){
      if (window.firebase && firebase.firestore) return suite();
      charger(SDK + "firebase-firestore-compat.js", suite);
    }
    if (window.firebase) etape2();
    else charger(SDK + "firebase-app-compat.js", etape2);
  }

  function el(tag, cls, txt){
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt !== undefined) e.textContent = txt;
    return e;
  }

  function dateDe(p){
    return p.datePublication && p.datePublication.toDate ? p.datePublication.toDate() : null;
  }

  function placer(bloc){
    var acc = document.getElementById("accueil");
    if (!acc) return false;
    var cible = null;
    var cands = acc.querySelectorAll('[id*="banniere"],[class*="banniere"],[id*="slider"],[class*="slider"]');
    for (var i = 0; i < cands.length; i++){
      var n = cands[i];
      while (n.parentNode && n.parentNode !== acc) n = n.parentNode;
      if (n.parentNode === acc) cible = n;
    }
    if (!cible) cible = acc.querySelector(".hero");
    if (cible && cible.parentNode === acc) acc.insertBefore(bloc, cible.nextSibling);
    else acc.appendChild(bloc);
    return true;
  }

  function construire(posts){
    var bloc = el("div", "");
    bloc.id = "vct-live-une";
    bloc.style.cssText = "margin:16px 0;padding:14px 16px;background:#fff;border-left:5px solid var(--o,#c9a227);border-radius:10px";
    var h = el("h2", "", "À la une");
    h.style.cssText = "margin:0 0 10px;font-size:22px;color:var(--v,#14452f)";
    bloc.appendChild(h);

    posts.forEach(function(p){
      var item = el("a", "");
      item.href = "vct-live.html#" + encodeURIComponent(p.id);
      item.style.cssText = "display:block;text-decoration:none;color:inherit;margin:0 0 12px;padding:0 0 10px;border-bottom:1px solid #e4dcc3";
      var d = dateDe(p);
      if (d){
        var m = el("div", "", d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }));
        m.style.cssText = "font:600 13px system-ui,sans-serif;color:var(--m,#5b665f)";
        item.appendChild(m);
      }
      var t = el("div", "", p.titre);
      t.style.cssText = "font:700 18px Georgia,serif;color:var(--v,#14452f);margin:2px 0";
      item.appendChild(t);
      if (p.resume){
        var r = el("div", "", p.resume);
        r.style.cssText = "font:15px system-ui,sans-serif";
        item.appendChild(r);
      }
      bloc.appendChild(item);
    });

    var tous = el("a", "", "Toutes les actualités →");
    tous.href = "vct-live.html";
    tous.style.cssText = "display:inline-block;font:700 15px system-ui,sans-serif;color:var(--v,#14452f)";
    bloc.appendChild(tous);
    return bloc;
  }

  function demarrer(){
    try {
      var app = firebase.apps.length ? firebase.app() : firebase.initializeApp(CONFIG);
      var db = app.firestore();
      var V = village();
      var base = db.collection("live_posts").where("villageId", "==", V).where("statut", "==", "publie");
      base.limit(10).get().catch(function(){ return base.get(); }).then(function(snap){
        var posts = [];
        var maintenant = new Date();
        snap.forEach(function(d){
          var p = d.data();
          p.id = d.id;
          var dt = dateDe(p);
          if (p.statut === "publie" && p.villageId === V && (!dt || dt <= maintenant)) posts.push(p);
        });
        posts.sort(function(a, b){
          if (!!a.aLaUne !== !!b.aLaUne) return a.aLaUne ? -1 : 1;
          var x = dateDe(a), y = dateDe(b);
          return (y ? y.getTime() : 0) - (x ? x.getTime() : 0);
        });
        posts = posts.slice(0, 3);
        if (!posts.length || document.getElementById("vct-live-une")) return;
        placer(construire(posts));
      }).catch(function(){});
    } catch (e) {}
  }

  function lancer(){ pret(demarrer); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", lancer);
  else lancer();
})();
