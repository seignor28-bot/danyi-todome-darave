/* VCT – améliorations mobile : menu burger, en-tête compact, bouton d'action */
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

  function run() { burger(); cta(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  setTimeout(run, 800);
  setTimeout(run, 2000);
})();
var vs=document.createElement('script');vs.src='vct-videos.js?v='+Date.now();document.head.appendChild(vs);
;(function(){if(document.getElementById('vct-pub'))return;var a=document.createElement('a');a.id='vct-pub';a.href='vct-publicite.html';a.textContent='📢 Publicité : faites connaître votre activité';a.style.cssText='display:block;margin:16px;padding:14px;text-align:center;background:#0b5d2a;color:#fff;border-radius:30px;font-weight:bold;text-decoration:none';var f=document.querySelector('footer');if(f)f.parentNode.insertBefore(a,f);else document.body.appendChild(a);})();
;(function(){var a=document.getElementById('vct-pub')||document.createElement('a');a.id='vct-pub';a.href='vct-publicite.html';a.textContent='📢 Publicité : faites connaître votre activité';a.style.cssText='display:block!important;margin:16px;padding:14px;text-align:center;background:#0b5d2a;color:#fff;border-radius:30px;font-weight:bold;text-decoration:none';var h=document.querySelector('.hero');if(h)h.parentNode.insertBefore(a,h.nextSibling);else document.body.appendChild(a);})();
;(function(){var s=document.createElement('script');s.src='vct-compteur.js';document.head.appendChild(s);})();
;document.addEventListener('click',function(e){
var b=e.target.closest('a,button');
if(!b||!/rejoindre\s*la\s*communaut/i.test(b.textContent))return;
var c=[].find.call(document.querySelectorAll('a,button'),function(x){return /enr.le\s*gratuitement/i.test(x.textContent)});
if(!c)return;
e.preventDefault();e.stopImmediatePropagation();c.click();
},true);
;setTimeout(function(){
var b=[].find.call(document.querySelectorAll('a,button'),function(x){return /rejoindre\s*la\s*communaut/i.test(x.textContent)});
if(!b||document.getElementById('vct-carte'))return;
var d=document.createElement('div');
d.id='vct-carte';
d.style.cssText='max-width:320px;margin:14px auto;border:3px solid #d4a017;border-radius:14px;overflow:hidden;background:#fff;color:#1d2a23;text-align:center;font-family:sans-serif';
d.innerHTML='<div style="background:#0b5d3b;color:#fff;padding:8px;font-weight:700">VILLAGE CONNECT TOGO</div><div style="padding:10px"><b>Carte de pionnier n° 00</b> (exemple)<br>👤 Ton nom · Ton quartier<br><small>Les 50 premiers reçoivent leur carte après validation. Ce n’est pas un document officiel.</small></div>';
b.insertAdjacentElement('afterend',d);
},800);
