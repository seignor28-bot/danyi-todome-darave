/* VILLAGE CONNECT TOGO – rend le site installable (icône d'écran d'accueil avec le logo).
   Ne supprime ni ne modifie aucune fonction existante.
   Mise à jour automatique : le site cherche une nouvelle version à l'ouverture et au retour sur l'application,
   puis se recharge seul (sauf si un champ de saisie est en cours d'utilisation).
   Ajout : bouton « Installer VCT » toujours visible (avec aide si l'installation directe n'est pas possible). */
(function(){
  try{
    var h=document.head;
    function add(tag,attrs){var el=document.createElement(tag);for(var k in attrs)el.setAttribute(k,attrs[k]);h.appendChild(el)}
    if(!document.querySelector('link[rel="manifest"]'))add('link',{rel:'manifest',href:'manifest.json'});
    if(!document.querySelector('link[rel="apple-touch-icon"]'))add('link',{rel:'apple-touch-icon',href:'vct-icon-192.png'});
    if(!document.querySelector('meta[name="theme-color"]'))add('meta',{name:'theme-color',content:'#073F3A'});

    function champActif(){
      var a=document.activeElement;
      return !!(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName));
    }
    function recharger(){
      if(champActif())return;
      try{
        var t=+sessionStorage.getItem('vct-maj')||0;
        if(Date.now()-t<30000)return;
        sessionStorage.setItem('vct-maj',String(Date.now()));
      }catch(x){}
      location.reload();
    }

    if('serviceWorker' in navigator){
      var avait=!!navigator.serviceWorker.controller;
      navigator.serviceWorker.addEventListener('controllerchange',function(){
        if(avait)recharger();
        avait=true;
      });
      window.addEventListener('load',function(){
        navigator.serviceWorker.register('sw.js').then(function(reg){
          function verifier(){try{reg.update()}catch(x){}}
          verifier();
          var cache=Date.now();
          document.addEventListener('visibilitychange',function(){
            if(document.hidden){cache=Date.now();return}
            verifier();
            if(Date.now()-cache>1800000)recharger();
          });
        }).catch(function(){});
      });
    }

    var ev=null;
    window.addEventListener('beforeinstallprompt',function(e){
      e.preventDefault();ev=e;
      if(document.getElementById('vct-install')||sessionStorage.getItem('vct-install-non'))return;
      var d=document.createElement('div');d.id='vct-install';
      d.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:9999;background:#052C28;border:2px solid #D7AD55;border-radius:16px;padding:12px;display:flex;align-items:center;gap:10px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#fff';
      d.innerHTML='<img src="vct-icon-192.png" alt="" style="width:44px;height:44px;border-radius:10px"><span style="flex:1;font-size:14px;line-height:1.3"><b>Installer VCT</b><br>Ajoutez l’application à votre écran d’accueil.</span><button id="vct-oui" style="background:#D7AD55;color:#052C28;border:0;border-radius:999px;padding:0 16px;min-height:44px;font-weight:700;font-size:14px">Installer</button><button id="vct-non" aria-label="Fermer" style="background:none;border:0;color:#EBD08F;font-size:22px;min-width:36px;min-height:44px">×</button>';
      document.body.appendChild(d);
      document.getElementById('vct-oui').onclick=function(){d.remove();if(ev){ev.prompt();ev=null}};
      document.getElementById('vct-non').onclick=function(){d.remove();try{sessionStorage.setItem('vct-install-non','1')}catch(x){}};
    });
    window.addEventListener('appinstalled',function(){var d=document.getElementById('vct-install');if(d)d.remove()});

    /* ===== AJOUT : bouton « Installer VCT » toujours visible ===== */
    var dejaInstalle=false;
    try{dejaInstalle=(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true}catch(x){}
    if(!dejaInstalle){
      var fond='font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;';
      var aide=function(){
        if(document.getElementById('vct-aide-install'))return;
        var ua=navigator.userAgent||'';
        var dansApp=/WhatsApp|FBAN|FBAV|Instagram|; wv\)/.test(ua);
        var ios=/iPhone|iPad|iPod/.test(ua);
        var txt;
        if(dansApp){
          txt='Vous êtes dans WhatsApp. Appuyez sur <b>⋮</b> (3 points) puis sur <b>« Ouvrir dans Chrome »</b>. Ensuite, appuyez de nouveau sur « Installer VCT ».';
        }else if(ios){
          txt='Appuyez sur le bouton <b>Partager</b>, puis sur <b>« Sur l’écran d’accueil »</b>.';
        }else{
          txt='Dans Chrome, appuyez sur <b>⋮</b> (3 points) en haut à droite, puis sur <b>« Installer l’application »</b> ou <b>« Ajouter à l’écran d’accueil »</b>.';
        }
        var p=document.createElement('div');p.id='vct-aide-install';
        p.style.cssText=fond+'position:fixed;left:12px;right:12px;bottom:calc(70px + env(safe-area-inset-bottom,0px));z-index:10000;background:#052C28;border:2px solid #D7AD55;border-radius:16px;padding:14px;color:#fff;font-size:15px;line-height:1.4';
        p.innerHTML='<div style="margin-bottom:10px"><b>Installer VCT</b></div><div>'+txt+'</div><button type="button" id="vct-aide-ok" style="margin-top:12px;background:#D7AD55;color:#052C28;border:0;border-radius:999px;padding:0 20px;min-height:44px;font-weight:700;font-size:14px">OK</button>';
        document.body.appendChild(p);
        document.getElementById('vct-aide-ok').onclick=function(){p.remove()};
      };
      var creerBouton=function(){
        if(document.getElementById('vct-btn-installer'))return;
        var b=document.createElement('button');b.id='vct-btn-installer';b.type='button';
        b.textContent='📲 Installer VCT';
        b.style.cssText=fond+'position:fixed;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:9998;background:#D7AD55;color:#052C28;border:0;border-radius:999px;padding:0 16px;min-height:44px;font-weight:700;font-size:14px;box-shadow:0 2px 8px rgba(0,0,0,.3)';
        b.onclick=function(){
          if(ev){var e2=ev;ev=null;e2.prompt();return}
          aide();
        };
        document.body.appendChild(b);
      };
      if(document.body)creerBouton();else document.addEventListener('DOMContentLoaded',creerBouton);
      window.addEventListener('appinstalled',function(){
        var b=document.getElementById('vct-btn-installer');if(b)b.remove();
        var p=document.getElementById('vct-aide-install');if(p)p.remove();
      });
    }
  }catch(e){}
})();
