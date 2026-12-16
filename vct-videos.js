/* VCT - section "Le village en images" (3 courtes vidéos) */
(function () {
  var VIDEOS = [
    { v: "vct-video-01.mp4", p: "vct-video-01.webp", t: "La rue du village" },
    { v: "vct-video-02.mp4", p: "vct-video-02.webp", t: "Une promenade au village" },
    { v: "vct-video-03.mp4", p: "vct-video-03.webp", t: "L'entrée du village" }
  ];

  function start() {
    if (document.getElementById("vct-videos")) return;

    var css = document.createElement("style");
    css.textContent =
      "#vct-videos{display:block!important;visibility:visible!important;opacity:1!important;height:auto!important;max-width:960px;margin:24px auto;padding:0 14px;font-family:inherit}" +
      "#vct-videos h2{font-size:1.3rem;margin:0 0 12px;text-align:center;color:#222}" +
      "#vct-videos .vv-grid{display:grid;grid-template-columns:1fr;gap:14px}" +
      "@media(min-width:700px){#vct-videos .vv-grid{grid-template-columns:repeat(3,1fr)}}" +
      "#vct-videos figure{margin:0;border-radius:12px;overflow:hidden;background:#111;position:relative}" +
      "#vct-videos video{width:100%;display:block;aspect-ratio:16/9;object-fit:cover;background:#111}" +
      "#vct-videos figcaption{position:absolute;left:0;right:0;bottom:0;padding:8px 10px;" +
      "color:#fff;font-size:.95rem;background:linear-gradient(transparent,rgba(0,0,0,.7))}";
    document.head.appendChild(css);

    var sec = document.createElement("div");
    sec.id = "vct-videos";
    var h = document.createElement("h2");
    h.textContent = "Le village en images";
    var grid = document.createElement("div");
    grid.className = "vv-grid";

    var saver = navigator.connection && navigator.connection.saveData;

    VIDEOS.forEach(function (it) {
      var fig = document.createElement("figure");
      var vid = document.createElement("video");
      vid.muted = true;
      vid.loop = true;
      vid.playsInline = true;
      vid.setAttribute("playsinline", "");
      vid.setAttribute("muted", "");
      vid.preload = "none";
      vid.poster = it.p;
      vid.src = it.v;
      var cap = document.createElement("figcaption");
      cap.textContent = it.t;
      fig.appendChild(vid);
      fig.appendChild(cap);
      grid.appendChild(fig);

      // Toucher la vidéo = lecture / pause
      vid.addEventListener("click", function () {
        if (vid.paused) { vid.play(); } else { vid.pause(); }
      });

      // Lecture automatique seulement quand la vidéo est visible
      // (et pas en mode économie de données)
      if (!saver && "IntersectionObserver" in window) {
        new IntersectionObserver(function (es) {
          es.forEach(function (e) {
            if (e.isIntersecting) { vid.play().catch(function () {}); }
            else { vid.pause(); }
          });
        }, { threshold: 0.5 }).observe(vid);
      }
    });

    sec.appendChild(h);
    sec.appendChild(grid);

    // Juste après la bannière d'accueil (visible sur l'accueil)
    var hero = document.querySelector(".hero");
    if (hero && hero.parentNode) {
      hero.parentNode.insertBefore(sec, hero.nextSibling);
    } else {
      var footer = document.querySelector("footer");
      if (footer && footer.parentNode) {
        footer.parentNode.insertBefore(sec, footer);
      } else {
        document.body.appendChild(sec);
      }
    }

    // Si la section est dans une partie cachée, la placer sous l'en-tête
    setTimeout(function () {
      if (sec.offsetParent === null) {
        var hd = document.querySelector("header");
        if (hd && hd.parentNode) {
          hd.parentNode.insertBefore(sec, hd.nextSibling);
        } else {
          document.body.insertBefore(sec, document.body.firstChild);
        }
      }
      if (location.search.indexOf("debug") > -1) {
        var b = document.createElement("div");
        b.textContent = "Vidéos VCT chargées";
        b.style.cssText = "position:fixed;left:8px;bottom:8px;z-index:99999;background:#000;color:#fff;padding:6px 10px;border-radius:8px;font:14px sans-serif";
        document.body.appendChild(b);
        setTimeout(function () { b.remove(); }, 8000);
      }
    }, 600);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
