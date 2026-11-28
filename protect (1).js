/* Protection de dissuasion - VCT
   Ne s'applique pas aux champs de saisie ni à la page vct-admin.html */
(function () {
  if (location.pathname.indexOf('admin') !== -1) return;

  var st = document.createElement('style');
  st.textContent =
    'body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}' +
    'img{-webkit-user-drag:none;user-drag:none;pointer-events:none}' +
    'input,textarea,select{-webkit-user-select:text;user-select:text}' +
    '@media print{body{display:none!important}}';
  document.head.appendChild(st);

  function bloque(e) {
    var t = e.target;
    if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    e.preventDefault();
  }
  ['contextmenu', 'copy', 'cut', 'dragstart', 'selectstart'].forEach(function (n) {
    document.addEventListener(n, bloque);
  });

  document.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase();
    var ctrl = e.ctrlKey || e.metaKey;
    if (k === 'f12' ||
        (ctrl && ['c', 'x', 'u', 's', 'p', 'a'].indexOf(k) !== -1) ||
        (ctrl && e.shiftKey && ['i', 'j', 'c'].indexOf(k) !== -1)) {
      var t = e.target;
      if (t && /^(INPUT|TEXTAREA)$/.test(t.tagName) && ctrl && ['c', 'x', 'a'].indexOf(k) !== -1) return;
      e.preventDefault();
    }
    if (k === 'printscreen') {
      try { navigator.clipboard.writeText(''); } catch (x) {}
    }
  });

  /* Filigrane : sigle VCT fixe au centre de l'ecran */
  function filigrane() {
    if (document.getElementById('vct-filigrane')) return;
    var d = document.createElement('div');
    d.id = 'vct-filigrane';
    d.setAttribute('aria-hidden', 'true');
    d.style.cssText =
      'position:fixed;inset:0;z-index:2147483000;pointer-events:none;' +
      'background:url(vct-filigrane.webp) center center / min(80vw,520px) auto no-repeat;' +
      'opacity:.55;';
    document.body.appendChild(d);
  }
  if (document.body) filigrane();
  else document.addEventListener('DOMContentLoaded', filigrane);

  /* Masque le contenu quand l'onglet perd le focus (dissuade certains outils de capture) */
  document.addEventListener('visibilitychange', function () {
    document.body.style.filter = document.hidden ? 'blur(14px)' : '';
  });
})();
