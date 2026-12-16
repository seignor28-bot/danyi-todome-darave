(function () {
  'use strict';

  var ID = 'vct-3blocs';

  var CSS =
    '#' + ID + '{margin:14px 12px;font-family:inherit}' +
    '#' + ID + ' .v3-titre{margin:0 0 10px;font-size:18px;font-weight:700;color:#1f2a24}' +
    '#' + ID + ' .v3-liste{display:flex;flex-direction:column;gap:10px}' +
    '#' + ID + ' a.v3-carte{display:flex;align-items:center;gap:14px;padding:16px;' +
    'background:#fff;color:#1f2a24;text-decoration:none;border:1px solid #e3dccb;' +
    'border-left:6px solid #c9a227;border-radius:12px;min-height:72px}' +
    '#' + ID + ' a.v3-carte:active{background:#faf6e8}' +
    '#' + ID + ' a.v3-carte:focus-visible{outline:3px solid #1f6f43;outline-offset:2px}' +
    '#' + ID + ' .v3-ico{font-size:30px;line-height:1;flex:0 0 auto}' +
    '#' + ID + ' .v3-nom{display:block;font-size:17px;font-weight:700}' +
    '#' + ID + ' .v3-desc{display:block;margin-top:2px;font-size:14px;color:#4a554e;line-height:1.35}';

  function construire() {
    var d = document.createElement('div');
    d.id = ID;
    d.innerHTML =
      '<h2 class="v3-titre">Que cherchez-vous ?</h2>' +
      '<div class="v3-liste">' +
      '<a class="v3-carte" href="vct-memoire.html">' +
      '<span class="v3-ico" aria-hidden="true">🌳</span>' +
      '<span><span class="v3-nom">Mémoire de nos ancêtres</span>' +
      '<span class="v3-desc">Retrouvez les familles et les arbres généalogiques du village.</span></span></a>' +
      '<a class="v3-carte" href="vct-annonces.html">' +
      '<span class="v3-ico" aria-hidden="true">📢</span>' +
      '<span><span class="v3-nom">Annonces</span>' +
      '<span class="v3-desc">Publiez ou lisez les annonces et avis du village.</span></span></a>' +
      '<a class="v3-carte" href="vct-live.html">' +
      '<span class="v3-ico" aria-hidden="true">📰</span>' +
      '<span><span class="v3-nom">Actualités</span>' +
      '<span class="v3-desc">Les dernières nouvelles de votre village.</span></span></a>' +
      '</div>';
    return d;
  }

  function placer() {
    var accueil = document.getElementById('accueil');
    if (!accueil) return;
    var bloc = document.getElementById(ID);
    if (!bloc) bloc = construire();
    var hero = accueil.querySelector('.hero');
    if (hero) {
      if (hero.nextElementSibling !== bloc) hero.insertAdjacentElement('afterend', bloc);
    } else if (accueil.firstElementChild !== bloc) {
      accueil.insertBefore(bloc, accueil.firstChild);
    }
  }

  function demarrer() {
    if (!document.getElementById(ID + '-css')) {
      var s = document.createElement('style');
      s.id = ID + '-css';
      s.textContent = CSS;
      document.head.appendChild(s);
    }
    placer();
    setTimeout(placer, 800);
    setTimeout(placer, 2000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', demarrer);
  } else {
    demarrer();
  }
})();
