/* VCT - Espaces publicitaires disponibles + remplacement des mentions « Bientôt » par une invitation WhatsApp.
   À charger sur : vct-annonces.html, vct-mobilite.html, vct-hebergement.html, vct-communaute.html
   Sans effet si la page ne contient pas ces éléments. */
(function () {
  var WA = '22890198565';

  function wa(t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); }
  function norm(s) { return (s || '').replace(/\s+/g, ' ').trim(); }

  function styles() {
    if (document.getElementById('vct-espaces-css')) return;
    var st = document.createElement('style');
    st.id = 'vct-espaces-css';
    st.textContent =
      '.vc-dispo{display:inline-block;margin-top:6px;padding:3px 9px;border-radius:999px;background:#E3F4E8;color:#0B4D2C;border:1px solid #2E7D4F;font:600 11px/1.3 system-ui,sans-serif}' +
      '.vc-resa{display:inline-block;margin:6px 0 0 6px;padding:3px 9px;border-radius:999px;background:#C9A227;color:#1b1500;font:700 11px/1.3 system-ui,sans-serif;text-decoration:none}' +
      '.vc-ok{display:block}' +
      '.vc-badge{display:inline-block;margin:0 8px 0 0;padding:6px 12px;border-radius:999px;background:#E3F4E8;color:#0B4D2C;border:1px solid #2E7D4F;font:600 14px/1.2 system-ui,sans-serif}' +
      '.vc-prop{display:inline-block;padding:8px 14px;border-radius:999px;background:#C9A227;color:#1b1500;font:700 14px/1.2 system-ui,sans-serif;text-decoration:none}' +
      '.vc-tag{position:absolute;top:12px;right:10px;z-index:2;padding:3px 9px;border-radius:10px;background:rgba(11,77,44,.85);color:#F2D575;font:12px/1.2 system-ui,sans-serif}';
    document.head.appendChild(st);
  }

  function espaces() {
    var tables = document.querySelectorAll('table');
    for (var i = 0; i < tables.length; i++) {
      var th = tables[i].querySelector('th');
      if (!th || !/^espace$/i.test(norm(th.textContent))) continue;
      var rows = tables[i].querySelectorAll('tr');
      for (var r = 0; r < rows.length; r++) {
        if (rows[r].querySelector('th')) continue;
        var td = rows[r].querySelector('td');
        if (!td || td.querySelector('.vc-ok')) continue;
        var nom = norm(td.textContent);
        if (!nom) continue;
        var box = document.createElement('div');
        box.className = 'vc-ok';
        var b = document.createElement('span');
        b.className = 'vc-dispo';
        b.textContent = 'Espace à louer disponible';
        var a = document.createElement('a');
        a.className = 'vc-resa';
        a.href = wa('Bonjour, je souhaite réserver l’espace publicitaire « ' + nom + ' » sur VILLAGE CONNECT TOGO.');
        a.target = '_blank';
        a.rel = 'noopener';
        a.textContent = 'Réserver';
        box.appendChild(b);
        box.appendChild(a);
        td.appendChild(box);
      }
    }
  }

  function carteDe(el) {
    var n = el;
    for (var k = 0; k < 6 && n && n.parentNode; k++) {
      n = n.parentNode;
      if (n.querySelector && n.querySelector('img')) return n;
    }
    return null;
  }

  function bientot() {
    var els = document.querySelectorAll('span,a,button,div,p,small,em,strong');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.children.length !== 0 || !/^bient[oô]t$/i.test(norm(el.textContent))) continue;
      var carte = carteDe(el);
      var titreEl = carte && carte.querySelector('h1,h2,h3,h4');
      var titre = titreEl ? norm(titreEl.textContent) : 'un service';
      var label = /conducteur|chauffeur|taxi|moto/i.test(titre) ? 'Je suis conducteur'
        : /chambre|accueil|restaur|h[oô]tel|h[ée]berg|auberge|logement/i.test(titre) ? 'Proposer mon établissement'
        : 'Proposer mon service';

      var wrap = document.createElement('div');
      var badge = document.createElement('span');
      badge.className = 'vc-badge';
      badge.textContent = 'Place disponible';
      var a = document.createElement('a');
      a.className = 'vc-prop';
      a.href = wa('Bonjour, je souhaite figurer dans la rubrique « ' + titre + ' » de VILLAGE CONNECT TOGO.');
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = label;
      wrap.appendChild(badge);
      wrap.appendChild(a);
      el.parentNode.replaceChild(wrap, el);

      if (carte) {
        var img = carte.querySelector('img');
        if (img && !carte.querySelector('.vc-tag')) {
          if (getComputedStyle(carte).position === 'static') carte.style.position = 'relative';
          var tag = document.createElement('span');
          tag.className = 'vc-tag';
          tag.textContent = 'Image illustrative';
          carte.appendChild(tag);
        }
      }
    }
  }

  function tout() {
    try { styles(); espaces(); bientot(); } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tout);
  else tout();
  setTimeout(tout, 1200);
  setTimeout(tout, 3500);
})();
