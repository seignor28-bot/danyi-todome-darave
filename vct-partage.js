(function () {
  if (/admin|taches/i.test(location.pathname)) return;
  if (document.getElementById('vct-partage')) return;

  function ajouter() {
    var message = 'Découvrez Village Connect Togo (VCT), le site de notre village : https://is.gd/vctdanyi';
    var a = document.createElement('a');
    a.id = 'vct-partage';
    a.href = 'https://wa.me/?text=' + encodeURIComponent(message);
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = 'Partager VCT';
    a.style.cssText =
      'position:fixed;left:14px;bottom:calc(90px + env(safe-area-inset-bottom,0px));' +
      'z-index:9998;background:#fff;color:#0b5d2a;border:2px solid #c9a227;' +
      'border-radius:30px;padding:10px 16px;font:bold 14px sans-serif;' +
      'text-decoration:none;box-shadow:0 3px 10px rgba(0,0,0,.25)';
    document.body.appendChild(a);
  }

  if (document.body) ajouter();
  else document.addEventListener('DOMContentLoaded', ajouter);
})();
