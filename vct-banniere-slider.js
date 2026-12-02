/* VCT - Bannière d'accueil défilante (7 images, change toutes les 5 secondes) */
(function () {
  var DIAPOS = [
    ['vct-danyi-panneau.webp', 'Panneau DANYI', 'Danyi : identité commune à tous nos villages'],
    ['images/image-03.jpg', 'Le village réuni sous l\'arbre', 'Le village se réunit, la parole circule'],
    ['images/image-13.jpg', 'Agriculteur avec son téléphone', 'Agriculture : rester connecté depuis le champ'],
    ['images/image-14.jpg', 'Un ancien parle aux jeunes', 'Sagesse des anciens, énergie des jeunes'],
    ['images/image-15.jpg', 'Commerçants avec une tablette', 'Commerce : vendre et se faire connaître'],
    ['images/image-16.jpg', 'Famille avec le drapeau du Togo', 'Diaspora : rester proche de la famille'],
    ['images/image-20.jpg', 'Route côtière du Togo', 'Ensemble, connectons nos villages']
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
      '#vct-banniere .vb-slogan{margin:0;color:#F2D575;font-size:1.1rem;font-weight:700;line-height:1.3;min-height:2.6em;display:flex;align-items:center;justify-content:center}' +
      '#vct-banniere .vb-points{margin:8px 0 0;display:flex;gap:7px;justify-content:center}' +
      '#vct-banniere .vb-points span{width:9px;height:9px;border-radius:50%;background:#fff;opacity:.4}' +
      '#vct-banniere .vb-points span.on{background:#F2D575;opacity:1}' +
      '#vct-banniere .vb-note{margin:6px 0 0;color:#fff;font-size:.72rem;opacity:.75}';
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
      '<div class="vb-points">' + pts + '</div>' +
      '<p class="vb-note">Images à titre illustratif</p></div></div>';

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
