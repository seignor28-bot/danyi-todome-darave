/* VCT - Rubriques en images (images illustratives) */
(function () {
  var R = [
    ['vct-rub-diaspora.webp', 'Diaspora', 'Restez connectés avec Danyi', 'Famille de la diaspora regardant un téléphone'],
    ['vct-rub-jeunesse.webp', 'Jeunesse', 'Ensemble pour un avenir meilleur', 'Jeunes réunis autour d’un téléphone'],
    ['vct-rub-developpement.webp', 'Développement local', 'Développons ensemble', 'Commerçants locaux utilisant une tablette'],
    ['vct-rub-agriculture.webp', 'Agriculture', 'Valorisons notre terroir', 'Agriculteur dans un champ de maïs'],
    ['vct-rub-communaute.webp', 'Vie communautaire', 'Restons unis', 'Habitants réunis sous un arbre'],
    ['vct-rub-projets.webp', 'Projets', 'Construisons Danyi ensemble', 'Ingénieur devant un chantier de construction']
  ];
  function init() {
    if (document.getElementById('vct-rubriques')) return;
    var st = document.createElement('style');
    st.textContent =
      '#vct-rubriques{max-width:980px;margin:22px auto;padding:0 12px;box-sizing:border-box}' +
      '#vct-rubriques h2{margin:0 0 4px;text-align:center;color:#0B4D2C;font-size:1.35rem}' +
      '#vct-rubriques .vr-note{margin:0 0 14px;text-align:center;color:#555;font-size:.8rem}' +
      '#vct-rubriques .vr-grille{display:grid;grid-template-columns:1fr;gap:14px}' +
      '@media(min-width:600px){#vct-rubriques .vr-grille{grid-template-columns:1fr 1fr}}' +
      '@media(min-width:900px){#vct-rubriques .vr-grille{grid-template-columns:1fr 1fr 1fr}}' +
      '#vct-rubriques .vr-carte{position:relative;border:2px solid #C9A227;border-radius:12px;overflow:hidden;background:#0B4D2C;box-shadow:0 3px 10px rgba(0,0,0,.2)}' +
      '#vct-rubriques img{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover}' +
      '#vct-rubriques .vr-tag{position:absolute;top:8px;right:8px;background:rgba(11,77,44,.85);color:#F2D575;font-size:.68rem;padding:3px 8px;border-radius:10px}' +
      '#vct-rubriques .vr-txt{padding:10px 12px;border-top:3px solid #C9A227}' +
      '#vct-rubriques h3{margin:0;color:#F2D575;font-size:1.05rem}' +
      '#vct-rubriques p.vr-l{margin:3px 0 0;color:#fff;font-size:.85rem}';
    document.head.appendChild(st);

    var s = document.createElement('section');
    s.id = 'vct-rubriques';
    var h = '<h2>Nos rubriques</h2><p class="vr-note">Images illustratives créées pour VILLAGE CONNECT TOGO, non documentaires.</p><div class="vr-grille">';
    for (var i = 0; i < R.length; i++) {
      h += '<div class="vr-carte"><img src="' + R[i][0] + '" alt="Image illustrative : ' + R[i][3] + '" width="600" height="400" loading="lazy" decoding="async">' +
        '<span class="vr-tag">Image illustrative</span>' +
        '<div class="vr-txt"><h3>' + R[i][1] + '</h3><p class="vr-l">' + R[i][2] + '</p></div></div>';
    }
    h += '</div>';
    s.innerHTML = h;
    var f = document.querySelector('footer');
    if (f && f.parentNode) f.parentNode.insertBefore(s, f);
    else document.body.appendChild(s);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
