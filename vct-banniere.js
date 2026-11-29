/* VCT - Bannière d'accueil : panneau DANYI (identité commune de Danyi) */
(function () {
  function init() {
    if (document.getElementById('vct-banniere')) return;
    var st = document.createElement('style');
    st.textContent =
      '#vct-banniere{max-width:760px;margin:16px auto;padding:0 12px;box-sizing:border-box;text-align:center}' +
      '#vct-banniere .vb-cadre{border:3px solid #C9A227;border-radius:14px;overflow:hidden;background:#0B4D2C;box-shadow:0 4px 14px rgba(0,0,0,.25)}' +
      '#vct-banniere img{display:block;width:100%;height:auto}' +
      '#vct-banniere .vb-bandeau{background:linear-gradient(135deg,#0B4D2C,#126B3B);padding:12px 14px;border-top:3px solid #C9A227}' +
      '#vct-banniere .vb-slogan{margin:0;color:#F2D575;font-size:1.15rem;font-weight:700;line-height:1.3}' +
      '#vct-banniere .vb-ligne{margin:6px 0 0;color:#fff;font-size:.85rem;opacity:.92}';
    document.head.appendChild(st);

    var bloc = document.createElement('section');
    bloc.id = 'vct-banniere';
    bloc.innerHTML =
      '<div class="vb-cadre">' +
      '<img src="vct-danyi-panneau.webp" alt="Panneau DANYI" width="900" height="745" decoding="async">' +
      '<div class="vb-bandeau">' +
      '<p class="vb-slogan">Ensemble, connectons nos villages</p>' +
      '<p class="vb-ligne">Danyi · identité commune à tous nos villages</p>' +
      '</div></div>';

    var nav = document.getElementById('nav');
    var ancre = nav ? (nav.closest('header') || nav) : null;
    if (ancre && ancre.parentNode) {
      ancre.parentNode.insertBefore(bloc, ancre.nextSibling);
    } else {
      document.body.insertBefore(bloc, document.body.firstChild);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
