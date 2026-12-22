/* VCT - Bouton WhatsApp flottant (en bas à gauche)
   Pour le retirer : supprimer la ligne <script src="vct-whatsapp.js" defer></script> des pages */
(function () {
  'use strict';

  var NUMERO = '22890198565';

  // Pas sur les pages d'administration
  var chemin = (location.pathname || '').toLowerCase();
  if (/admin|taches/.test(chemin)) return;

  function creer() {
    if (document.getElementById('vct-wa-bouton')) return;

    var titre = (document.title || 'le site VCT').replace(/\s+/g, ' ').trim();
    var texte = 'Bonjour VCT, je vous écris depuis la page « ' + titre + ' ».';
    var lien = 'https://wa.me/' + NUMERO + '?text=' + encodeURIComponent(texte);

    var s = document.createElement('style');
    s.textContent =
      '#vct-wa-bouton{position:fixed;left:14px;bottom:calc(16px + env(safe-area-inset-bottom,0px));' +
      'z-index:9990;width:56px;height:56px;border-radius:50%;background:#25d366;display:flex;' +
      'align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,.28);' +
      'text-decoration:none;transition:transform .15s ease}' +
      '#vct-wa-bouton:active{transform:scale(.92)}' +
      '#vct-wa-bouton:focus-visible{outline:3px solid #c9a227;outline-offset:3px}' +
      '#vct-wa-bouton svg{width:32px;height:32px;fill:#fff}' +
      '@media print{#vct-wa-bouton{display:none}}';
    document.head.appendChild(s);

    var a = document.createElement('a');
    a.id = 'vct-wa-bouton';
    a.href = lien;
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', 'Écrire à VCT sur WhatsApp');
    a.innerHTML =
      '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.04 3C9.4 3 4 8.4 4 15.04c0 2.12.55 4.18 1.6 6L4 29l8.14-1.56a12 12 0 0 0 3.9.66h.01C22.7 28.1 28 22.7 28 16.06 28 9.4 22.7 3 16.04 3Zm0 22.1h-.01c-1.2 0-2.38-.33-3.4-.93l-.24-.15-4.83.93.96-4.7-.16-.25a9.97 9.97 0 0 1-1.54-5.3c0-5.5 4.5-10 10.03-10 5.53 0 10.03 4.5 10.03 10.02 0 5.53-4.5 10.38-10.84 10.38Zm5.5-7.5c-.3-.15-1.78-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.22-.65.08-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.64-.93-2.25-.25-.58-.5-.5-.68-.5h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.5 0 1.48 1.07 2.9 1.22 3.1.15.2 2.1 3.2 5.1 4.5.72.3 1.28.5 1.7.63.72.23 1.37.2 1.88.12.57-.08 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35Z"/></svg>';
    document.body.appendChild(a);
  }

  function lancer() {
    try { creer(); } catch (e) { /* ne rien casser */ }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', lancer);
  } else {
    lancer();
  }
})();
;(function(){var s=document.createElement('script');s.src='vct-partage.js';document.head.appendChild(s);})();
