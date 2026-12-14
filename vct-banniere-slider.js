/* VCT - Bannière d'accueil défilante (4 vraies photos, change toutes les 5 secondes) */
(function () {
  var DIAPOS = [
    ['images/vct-village-04.webp', 'La rue principale du village', 'Ensemble, connectons nos villages'],
    ['images/vct-fete-02.webp', 'La foule réunie sur la crête pour la fête', 'Tout un village réuni pour la fête'],
    ['images/vct-fete-03.webp', 'Vue d\'ensemble de la fête du village', 'Nos traditions, notre fierté'],
    ['images/vct-fete-01.webp', 'Les collines autour du village', 'Nos racines, notre avenir']
  ];
  function init() {
    if (document.getElementById('vct-banniere')) return;
    var st = document.createElement('style');
    st.textContent =
      '#vct-banniere{max-width:760px;margin:16px auto;padding:0 12px;box-sizing:border-box;text-align:center}' +
      '#vct-banniere .vb-cadre{position:relative;border:3px solid #C9A227;border-radius:14px;overflow:hidden;background:#0B4D2C;box-shadow:0 4px 14px rgba(0,0,0,.25)}' +
      '#vct-banniere .vb-zone{position:relative;width:100%;aspect-ratio:3/2;background:#0B4D2C}' +
      '#vct-banniere .vb-zone img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .8s}' +
      '#vct-banniere .vb-zone img.on{opacity:1}' +
      '#vct-banniere .vb-bandeau{background:linear-gradient(135deg,#0B4D2C,#126B3B);padding:12px 14px;border-top:3px solid #C9A227}' +
      '#vct-banniere .vb-slogan{margin:0;color:#FFF8DC;font-size:1.1rem;font-weight:700;line-height:1.3;min-height:2.6em;display:flex;align-items:center;justify-content:center}' +
      '#vct-banniere .vb-points{margin:8px 0 0;display:flex;gap:7px;justify-content:center}' +
      '#vct-banniere .vb-points span{width:9px;height:9px;border-radius:50%;background:#fff;opacity:.4}' +
      '#vct-banniere .vb-points span.on{background:#F2D575;opacity:1}';
    document.head.appendChild(st);

    var imgs = '', pts = '';
    for (var i = 0; i < DIAPOS.length; i++) {
      imgs += '<img src="' + DIAPOS[i][0] + '" alt="' + DIAPOS[i][1] + '" decoding="async"' +
        (i === 0 ? ' class="on"' : ' loading="lazy"') + '>';
      pts += '<span' + (i === 0 ? ' class="on"' : '') + '></span>';
    }
    var bloc = document.createElement('div');
    bloc.id = 'vct-banniere';
    bloc.innerHTML =
      '<div class="vb-cadre"><div class="vb-zone">' + imgs + '</div>' +
      '<div class="vb-bandeau"><p class="vb-slogan">' + DIAPOS[0][2] + '</p>' +
      '<div class="vb-points">' + pts + '</div></div></div>';

    var acc = document.getElementById('accueil');
    if (acc) acc.insertBefore(bloc, acc.firstChild);
    else document.body.insertBefore(bloc, document.body.firstChild);

    var k = 0;
    var im = bloc.querySelectorAll('.vb-zone img');
    var po = bloc.querySelectorAll('.vb-points span');
    var tx = bloc.querySelector('.vb-slogan');
    setInterval(function () {
      im[k].className = ''; po[k].className = '';
      k = (k + 1) % DIAPOS.length;
      im[k].className = 'on'; po[k].className = 'on';
      tx.textContent = DIAPOS[k][2];
    }, 5000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
