/* Vœux de fin d'année – disparaît tout seul après le 15 janvier 2027 */
;(function () {
  if (new Date() > new Date(2027, 0, 16)) return;
  function voeux() {
    var acc = document.getElementById('accueil');
    if (!acc || document.getElementById('vct-voeux')) return;
    var d = document.createElement('div');
    d.id = 'vct-voeux';
    d.style.cssText = 'margin:12px 16px;padding:18px 16px;border-radius:16px;border:2px solid #c99a2e;background:linear-gradient(135deg,#fffdf6,#f7ebc4 60%,#fffaf0);color:#2b2108;text-align:center;line-height:1.5';
    d.innerHTML = '<div style="font:700 21px Georgia,serif;color:#0b5d3b">🎄 Joyeuses fêtes et bonne année 2027 ! ✨</div>' +
      '<div style="margin-top:8px;font-size:15px">Village Connect Togo souhaite à toutes les familles du village et de la diaspora la santé, la paix et la réussite.</div>' +
      '<div style="margin-top:8px;font:italic 14px Georgia,serif;color:#8a6410">Ensemble, connectons nos villages</div>';
    acc.insertBefore(d, acc.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', voeux);
  else voeux();
})();
