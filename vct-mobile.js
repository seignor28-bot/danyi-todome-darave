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
;setTimeout(function(){
var d=document.getElementById('vct-carte');
if(!d)return;
d.style.cssText='position:relative;z-index:2;max-width:340px;aspect-ratio:1.586;margin:18px auto;padding:14px;box-sizing:border-box;border:2px solid #e2b93b;border-radius:18px;background:linear-gradient(135deg,#032b20,#0b5d3b 60%,#137a4e);box-shadow:0 12px 26px rgba(3,43,32,.4);color:#fff;font-family:sans-serif;text-align:left;display:flex;flex-direction:column;justify-content:space-between';
d.innerHTML='<div style="display:flex;align-items:center;gap:8px"><img src="logo.png" alt="" style="width:34px;height:34px;border-radius:8px"><div style="font-weight:800;font-size:13px;letter-spacing:.5px">VILLAGE CONNECT TOGO<br><span style="color:#f5d36b;font-weight:400">Carte de pionnier</span></div></div>'
+'<div style="display:flex;align-items:center;gap:12px"><div style="width:58px;height:68px;border:2px solid #f5d36b;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:30px;background:rgba(255,255,255,.12)">👤</div><div style="font-size:14px;line-height:1.5"><b style="font-size:17px">TON NOM</b><br>Quartier : ton quartier<br><span style="color:#f5d36b;font-weight:800;font-size:20px">N° 00</span></div><div style="margin-left:auto;width:54px;height:54px;border:2px double #ff8a80;color:#ff8a80;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;transform:rotate(-15deg)">VCT</div></div>'
+'<div style="font-size:10px;border-top:1px solid rgba(245,211,107,.5);padding-top:6px">EXEMPLE · Réservée aux 50 premiers · Document non officiel</div>';
},1500);
;setTimeout(function(){
var d=document.getElementById('vct-carte');
if(!d)return;
d.style.background='linear-gradient(135deg,#fff6d0,#e9bd45 35%,#ffe691 55%,#c48f1c)';
d.style.color='#2b1d05';
d.style.borderColor='#8a6410';
d.style.boxShadow='0 12px 26px rgba(138,100,16,.45)';
d.querySelectorAll('[style]').forEach(function(e){
e.setAttribute('style',e.getAttribute('style').replace(/#f5d36b|rgba\(245,211,107,\.5\)/g,'#6b4a08').replace(/#ff8a80/g,'#9b1c14').replace('rgba(255,255,255,.12)','rgba(255,255,255,.45)'));
});
},2200);
;setTimeout(function(){
var d=document.getElementById('vct-carte');
if(!d)return;
d.style.cssText='position:relative;z-index:9;max-width:340px;margin:20px auto;border-radius:20px;overflow:hidden;background:#fffaf0;border:1px solid #c99a2e;box-shadow:0 0 0 4px #fffaf0,0 0 0 6px #d4a017,0 16px 30px rgba(60,45,5,.25);font-family:system-ui,sans-serif;text-align:left;color:#1f2a24;line-height:1.3';
d.innerHTML='<div style="display:flex;align-items:center;gap:10px;padding:14px 16px;background:linear-gradient(120deg,#06402b,#0f6b47);border-bottom:4px solid #e2b33c"><img src="logo.png" alt="" style="width:36px;height:36px;border-radius:50%;border:2px solid #e2b33c"><div style="color:#fff;font-size:13px;font-weight:800;letter-spacing:1px">VILLAGE CONNECT TOGO<div style="color:#f6d77a;font-size:11px;font-weight:400">Danyi Todomé Daravé</div></div></div>'
+'<div style="padding:16px;display:flex;gap:14px;align-items:center"><div style="flex:none;width:72px;height:72px;border-radius:50%;background:#f3e6c4;border:3px solid #d4a017;display:flex;align-items:center;justify-content:center;font-size:34px">👤</div><div><div style="font-family:Georgia,serif;font-size:21px;font-weight:700;color:#06402b">Ton nom</div><div style="font-size:13px">Quartier : à toi</div><div style="margin-top:6px;display:inline-block;background:linear-gradient(120deg,#f6d77a,#c99a2e);border-radius:20px;padding:3px 12px;font-size:12px;font-weight:800">PIONNIER N° 00</div></div></div>'
+'<div style="display:flex;justify-content:space-between;align-items:center;padding:0 16px 14px"><div style="font-size:10px;color:#6b5a2b">Carte d’exemple<br>Document non officiel</div><div style="flex:none;width:46px;height:46px;border-radius:50%;border:3px double #a3261c;color:#a3261c;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;transform:rotate(-14deg)">VCT</div></div>';
},2800);
;(function(){
var s=document.createElement('style');
s.textContent='#vct-carte{display:none!important}';
document.head.appendChild(s);
setTimeout(function(){
var b=[].find.call(document.querySelectorAll('a,button'),function(x){return /rejoindre\s*la\s*communaut/i.test(x.textContent)});
if(!b)return;
var d=document.createElement('div');
d.style.cssText='position:relative;z-index:9;box-sizing:border-box;width:100%;max-width:340px;aspect-ratio:1.586;margin:18px auto;padding:14px 16px;border-radius:16px;border:2px solid #c99a2e;border-top:10px solid #0b5d3b;background:linear-gradient(135deg,#fffdf6,#f7ebc4 60%,#fffaf0);box-shadow:0 14px 28px rgba(80,60,10,.3);color:#2b2108;font-family:system-ui,sans-serif;text-align:left;line-height:1.25;display:flex;flex-direction:column;justify-content:space-between';
d.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:12px;letter-spacing:1px">VILLAGE CONNECT TOGO</b><img src="logo.png" alt="" style="width:30px;height:30px;border-radius:6px"></div>'
+'<div style="display:flex;justify-content:space-between;align-items:center"><div style="width:40px;height:30px;border-radius:6px;border:1px solid #8a6410;background:repeating-linear-gradient(0deg,transparent 0 8px,#8a6410 8px 9px),linear-gradient(135deg,#f9e08a,#c99a2e)"></div><span style="font-size:11px;font-weight:700;color:#8a6410">CARTE DE PIONNIER</span></div>'
+'<div style="font:700 19px monospace;letter-spacing:3px;text-shadow:1px 1px 0 #fff,-1px -1px 0 #c9b477">VCT 2026 0000</div>'
+'<div style="display:flex;justify-content:space-between;font-size:10px"><div>TITULAIRE<br><b style="font:700 13px monospace">TON NOM</b></div><div>ÉMISE LE<br><b style="font:700 13px monospace">12/2026</b></div></div>'
+'<div style="font:italic 12px Georgia,serif;color:#0b5d3b;text-align:center">Ensemble, connectons nos villages</div>'
+'<div style="font-size:8px;text-align:center">Exemple · Carte communautaire, ni bancaire ni officielle</div>';
b.insertAdjacentElement('afterend',d);
},900);
})();
;setTimeout(function(){
var p=[].find.call(document.querySelectorAll('div[style]'),function(x){return x.getAttribute('style').indexOf('repeating-linear-gradient')>-1});
if(!p)return;
p.style.cssText='width:48px;height:56px;border-radius:8px;border:2px solid #c99a2e;background:#f3e6c4;display:flex;align-items:center;justify-content:center;font-size:28px';
p.textContent='👤';
},1800);
