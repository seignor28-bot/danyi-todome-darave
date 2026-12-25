/* VCT – améliorations mobile : menu burger, en-tête compact, boutons, carte de pionnier */
(function () {
  var css = '\
@media (max-width:768px){\
 header{padding-top:6px!important;padding-bottom:6px!important;min-height:0!important;position:sticky;top:0;z-index:50}\
 header img{max-height:38px!important;width:auto}\
 header h1,header .brand{font-size:15px!important;line-height:1.2!important;margin:0!important}\
 header p,header small{font-size:11px!important;margin:0!important}\
 #vct-burger{display:flex!important}\
 #nav{display:none!important;position:fixed;left:0;right:0;top:54px;bottom:0;background:#166534;overflow-y:auto;z-index:49;flex-direction:column;padding:8px 0;margin:0}\
 #nav.vct-open{display:flex!important}\
 #nav a,#nav button{display:block!important;width:100%;text-align:left;padding:16px 22px!important;font-size:18px!important;color:#fff8dc!important;background:none;border:0;border-bottom:1px solid rgba(255,255,255,.15)!important;border-radius:0!important;text-decoration:none}\
}\
#vct-burger{display:none;margin-left:auto;background:none;border:0;width:44px;height:44px;flex-direction:column;justify-content:center;align-items:center;gap:5px;cursor:pointer}\
#vct-burger span{display:block;width:24px;height:3px;background:#fff;border-radius:2px;transition:.25s}\
#vct-burger.x span:nth-child(1){transform:translateY(8px) rotate(45deg)}\
#vct-burger.x span:nth-child(2){opacity:0}\
#vct-burger.x span:nth-child(3){transform:translateY(-8px) rotate(-45deg)}\
.vct-cta{padding:16px;text-align:center}\
.vct-cta a{display:block;padding:16px;border-radius:12px;font-weight:800;font-size:17px;text-decoration:none}\
.vct-cta .p{background:#f5c542;color:#1c1c1c;box-shadow:0 3px 0 rgba(0,0,0,.2)}\
.vct-cta .s{margin-top:10px;padding:13px;border:2px solid #166534;color:#166534;font-weight:700}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  function burger() {
    var h = document.querySelector('header'), n = document.getElementById('nav');
    if (!h || !n || document.getElementById('vct-burger')) return;
    var b = document.createElement('button');
    b.id = 'vct-burger';
    b.setAttribute('aria-label', 'Menu');
    b.innerHTML = '<span></span><span></span><span></span>';
    h.style.display = h.style.display || 'flex';
    h.style.alignItems = 'center';
    h.appendChild(b);
    function toggle(o) {
      var open = (typeof o === 'boolean') ? o : !n.classList.contains('vct-open');
      n.classList.toggle('vct-open', open);
      b.classList.toggle('x', open);
    }
    b.addEventListener('click', function () { toggle(); });
    n.addEventListener('click', function (e) {
      if (e.target.closest('a,button')) toggle(false);
    });
  }

  function cta() {
    var acc = document.getElementById('accueil');
    if (!acc || document.getElementById('vct-cta')) return;
    var d = document.createElement('div');
    d.id = 'vct-cta';
    d.className = 'vct-cta';
    d.innerHTML = '<a class="p" href="vct-communaute.html">Découvrir mon village</a>' +
      '<a class="s" href="https://wa.me/22890198565?text=Bonjour%2C%20je%20veux%20rejoindre%20la%20communaut%C3%A9%20VCT">Rejoindre la communauté</a>';
    var ref = acc.querySelector('[id*="banniere"], [class*="banniere"], .hero');
    if (ref && ref.parentNode) ref.parentNode.insertBefore(d, ref.nextSibling);
    else acc.insertBefore(d, acc.firstChild);
  }

  function carte() {
    var b = document.querySelector('#vct-cta .s');
    if (!b || document.getElementById('vct-carte')) return;
    var d = document.createElement('div');
    d.id = 'vct-carte';
    d.style.cssText = 'position:relative;z-index:9;box-sizing:border-box;width:100%;max-width:340px;aspect-ratio:1.586;margin:18px auto;padding:14px 16px;border-radius:16px;border:2px solid #c99a2e;border-top:10px solid #0b5d3b;background:linear-gradient(135deg,#fffdf6,#f7ebc4 60%,#fffaf0);box-shadow:0 14px 28px rgba(80,60,10,.3);color:#2b2108;font-family:system-ui,sans-serif;text-align:left;line-height:1.25;display:flex;flex-direction:column;justify-content:space-between';
    d.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:12px;letter-spacing:1px">VILLAGE CONNECT TOGO</b><img src="logo.png" alt="" style="width:30px;height:30px;border-radius:6px"></div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center"><div style="width:48px;height:56px;border-radius:8px;border:2px solid #c99a2e;background:#f3e6c4;display:flex;align-items:center;justify-content:center;font-size:28px">👤</div><span style="font-size:11px;font-weight:700;color:#8a6410">CARTE DE PIONNIER</span></div>' +
      '<div style="font:700 19px monospace;letter-spacing:3px;text-shadow:1px 1px 0 #fff,-1px -1px 0 #c9b477">DTD 2026 0000</div>' +
      '<div style="display:flex;justify-content:space-between;gap:8px;font-size:10px"><div>TITULAIRE<br><b style="font:700 13px monospace">TON NOM</b></div><div>PROFESSION / RÔLE<br><b style="font:700 13px monospace;color:#0b5d3b">TON RÔLE</b></div><div>ÉMISE LE<br><b style="font:700 13px monospace">12/2026</b></div></div>' +
      '<div style="font:italic 12px Georgia,serif;color:#0b5d3b;text-align:center">Ensemble, connectons nos villages</div>' +
      '<div style="font-size:8px;text-align:center">Exemple · Carte communautaire, ni bancaire ni officielle</div>';
    b.insertAdjacentElement('afterend', d);
  }

  function run() { burger(); cta(); carte(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  setTimeout(run, 800);
  setTimeout(run, 2000);
})();

/* Vidéos */
var vs = document.createElement('script'); vs.src = 'vct-videos.js?v=' + Date.now(); document.head.appendChild(vs);

/* Bouton Publicité sous la bannière */
;(function () {
  var a = document.getElementById('vct-pub') || document.createElement('a');
  a.id = 'vct-pub';
  a.href = 'vct-publicite.html';
  a.textContent = '📢 Publicité : faites connaître votre activité';
  a.style.cssText = 'display:block!important;margin:16px;padding:14px;text-align:center;background:#0b5d2a;color:#fff;border-radius:30px;font-weight:bold;text-decoration:none';
  var h = document.querySelector('.hero');
  if (h) h.parentNode.insertBefore(a, h.nextSibling);
  else document.body.appendChild(a);
})();

/* Compteur */
;(function () { var s = document.createElement('script'); s.src = 'vct-compteur.js'; document.head.appendChild(s); })();

/* « Rejoindre la communauté » ouvre l'enrôlement */
;document.addEventListener('click', function (e) {
  var b = e.target.closest('a,button');
  if (!b || !/rejoindre\s*la\s*communaut/i.test(b.textContent)) return;
  var c = [].find.call(document.querySelectorAll('a,button'), function (x) { return /enr.le\s*gratuitement/i.test(x.textContent); });
  if (!c) return;
  e.preventDefault(); e.stopImmediatePropagation(); c.click();
}, true);

/* Vœux de fin d'année */
;(function () { var s = document.createElement('script'); s.src = 'vct-voeux.js'; document.head.appendChild(s); })();
