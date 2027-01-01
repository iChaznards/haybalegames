{
  const S = window.SITE || {};
  const games = (S.games || []).filter(g => g && g.id && g.name);
  games.forEach(g => { g.tab = g.tab || g.id; });
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const $ = id => document.getElementById(id);
  const ext = h => /^https?:/.test(h || "");
  const link = (a, cls) => a ? '<a class="' + cls + '" href="' + esc(a.href) + '"' + (ext(a.href) ? ' target="_blank" rel="noopener"' : "") + ">" + esc(a.label) + "</a>" : "";
  const img = (g, f) => "images/" + esc(g.folder) + "/" + esc(f);
  const fmtDate = d => { const t = new Date(d + "T12:00:00"); return isNaN(t) ? esc(d) : t.toLocaleDateString(undefined, {day: "numeric", month: "long", year: "numeric"}); };

  // ---------- home cards ----------
  $("cards").innerHTML = games.map(g =>
    '<a class="card" href="#' + esc(g.tab) + '" style="--ac:' + esc(g.accent) + '">' +
      '<img src="' + img(g, g.hero) + '" alt="" loading="lazy">' +
      '<span class="card-body"><b>' + esc(g.name) + "</b><span>" + esc(g.tagline) + '</span><em>' + esc(g.status) + "</em></span>" + (g.trailer ? '<span class="has-film">&#9654; Trailer</span>' : "") + "</a>"
  ).join("") + (S.soon || []).map(s =>
    '<div class="card soon" style="--ac:' + esc(s.accent) + '"><span class="card-art" aria-hidden="true"><svg viewBox="0 0 220 170"><use href="#bale"/></svg></span>' +
      '<span class="card-body"><b>' + esc(s.name) + "</b><span>" + esc(s.tagline) + "</span><em>Coming soon</em></span></div>"
  ).join("");

  // ---------- game panels ----------
  $("gamepanels").innerHTML = games.map(g => {
    const pics = (g.pictures || []).filter(p => p && p.file);
    const news = (g.news || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
    return '<div class="panel game" id="' + esc(g.tab) + '" data-panel="' + esc(g.tab) + '" style="--ac:' + esc(g.accent) + '" hidden>' +
      '<section class="ghero"><picture>' + (g.heroPhone ? '<source media="(max-width:600px)" srcset="' + img(g, g.heroPhone) + '">' : "") +
        '<img class="ghero-img' + (g.heroPhone ? " people" : "") + '" src="' + img(g, g.hero) + '"' + (g.heroPosition ? ' style="object-position:' + esc(g.heroPosition) + '"' : "") + ' alt=""></picture>' +
        '<div class="ghero-copy"><h1 class="logo">' + esc(g.name) + '</h1><p class="tag">' + esc(g.tagline) + "</p>" + (g.ages ? '<p class="ages">' + esc(g.ages) + "</p>" : "") +
        '<span class="badge">' + esc(g.status) + "</span>" +
        '<p class="cta">' + link(g.play, "btn") + link(g.more, "btn ghost") + "</p></div></section>" +
      (g.trailer ? '<section class="band film-band" id="' + esc(g.tab) + '-trailer"><div class="wrap"><div class="film">' +
        '<video src="video/' + esc(g.trailer) + '.mp4" poster="video/' + esc(g.trailer) + '.jpg" preload="none" playsinline aria-label="' + esc(g.name) + ' trailer"></video>' +
        '<button type="button" aria-label="Play the ' + esc(g.name) + ' trailer, with music"><span aria-hidden="true">&#9654;</span></button></div></div></section>' : "") +
      '<section class="band acc"><div class="wrap trio">' + (g.about || []).map(a =>
        '<div class="pillar"><h2>' + esc(a.head) + "</h2><p>" + esc(a.line) + "</p></div>").join("") + "</div></section>" +
      ((g.cast || []).length ? '<section class="band cast-band"><div class="wrap"><h2 class="head">Meet the folks</h2><ul class="cast">' +
        g.cast.map(c => '<li><img src="images/cast/' + esc(g.castFolder) + "/" + esc(c.file) + '" alt="" loading="lazy"><span>' + esc(c.name) + "</span></li>").join("") +
        "</ul></div></section>" : "") +
      (pics.length ? '<section class="band"><div class="wrap"><h2 class="head">Pictures</h2>' +
        '<figure class="viewer"><div class="stage" tabindex="0" aria-label="' + esc(g.name) + ' pictures, use the arrow keys">' +
        '<img class="gmain" src="' + img(g, pics[0].file) + '" alt="' + esc(pics[0].caption) + '">' +
        '<button type="button" class="nav prev" aria-label="Previous picture">&#8249;</button>' +
        '<button type="button" class="nav next" aria-label="Next picture">&#8250;</button></div>' +
        '<figcaption><span class="gcap">' + esc(pics[0].caption) + '</span><span class="gcount">1 of ' + pics.length + "</span></figcaption></figure>" +
        '<div class="strip">' + pics.map((p, i) =>
          '<button type="button" data-i="' + i + '" aria-current="' + (i === 0) + '" aria-label="' + esc(p.caption) + '"><img src="' + img(g, p.file) + '" alt="" loading="lazy"></button>').join("") +
        "</div></div></section>" : "") +
      '<section class="band hay"><div class="wrap' + ((g.how || []).length ? ' two' : "") + '">' + (!(g.how || []).length ? "" : '<div><h2 class="head">How to play</h2><ol class="how">' +
        (g.how || []).map(h => "<li>" + esc(h) + "</li>").join("") + '</ol><p class="plats">' +
        (g.platforms || []).map(p => "<span>" + esc(p) + "</span>").join("") + "</p>" + link(g.play, "btn") + "</div>") +
        "<div><h2 class=\"head\">What's new</h2>" + (news.length ? '<ul class="news">' + news.map(n =>
          "<li><em>" + esc(n.tag) + " · " + fmtDate(n.date) + "</em><b>" + esc(n.title) + "</b><span>" + esc(n.body) + "</span></li>").join("") + "</ul>"
          : '<p class="quiet">News for testers shows up in the launcher, next to the Play button.</p>') +
      "</div></div></section>" +
      (g.support && S.donate ? '<section class="band"><div class="wrap support"><div><h2 class="head">Support ' + esc(g.name) + '</h2><p class="lead">' + esc(g.support) + "</p>" +
        '<p class="fine soft">Donating is optional and doesn\'t unlock anything in the game.</p></div>' +
        '<a class="btn" data-donate href="' + esc(S.donate) + '">Donate with PayPal</a></div></section>' : "") +
      "</div>";
  }).join("");

  // ---------- donations ----------
  if (S.donate) document.querySelectorAll("[data-donate]").forEach(a => { a.href = S.donate; });
  // PayPal sends donors back to /?thanks=1. Say thank you, then tidy the address (PayPal can add payment details to it).
  if (new URLSearchParams(location.search).has("thanks")) {
    $("thanks").hidden = false;
    $("thanksx").addEventListener("click", () => { $("thanks").hidden = true; });
    history.replaceState(null, "", location.pathname + location.hash);
  }

  // ---------- launcher tab ----------
  const L = S.launcher || {};
  if (L.setup) $("dl").href = L.setup;
  if (L.size) $("dlsize").textContent = L.size;
  if (L.version) $("dlver").textContent = L.version;
  $("inlist").innerHTML = games.filter(g => g.launcher).map(g =>
    '<li style="--ac:' + esc(g.accent) + '"><a href="#' + esc(g.tab) + '"><b>' + esc(g.name) + "</b><span>" + esc(g.status) + "</span></a></li>").join("");
  $("upd").textContent = S.updated || "";

  // ---------- trailers (nothing loads or plays until someone presses play, and only one plays at a time) ----------
  const films = [...document.querySelectorAll(".film video")];
  films.forEach(v => {
    const b = v.nextElementSibling;
    v.volume = .6;
    b.addEventListener("click", () => { v.controls = true; v.focus(); v.play().catch(() => {}); });
    v.addEventListener("play", () => { b.hidden = true; films.forEach(o => { if (o !== v) o.pause(); }); });
    v.addEventListener("ended", () => { if (!document.fullscreenElement) { v.controls = false; v.load(); b.hidden = false; } });
  });

  // ---------- galleries ----------
  document.querySelectorAll(".game").forEach(panel => {
    const g = games.find(x => x.tab === panel.dataset.panel);
    const pics = (g.pictures || []).filter(p => p && p.file);
    const stage = panel.querySelector(".stage");
    if (!stage) return;
    const main = panel.querySelector(".gmain"), cap = panel.querySelector(".gcap"), count = panel.querySelector(".gcount"), strip = panel.querySelector(".strip");
    let cur = 0;
    const show = i => {
      cur = (i + pics.length) % pics.length;
      main.src = img(g, pics[cur].file);
      main.alt = pics[cur].caption || "";
      cap.textContent = pics[cur].caption || "";
      count.textContent = (cur + 1) + " of " + pics.length;
      [...strip.children].forEach((b, j) => b.setAttribute("aria-current", j === cur));
      strip.children[cur]?.scrollIntoView({block: "nearest", inline: "nearest"});
    };
    strip.addEventListener("click", e => { const b = e.target.closest("button"); if (b) show(+b.dataset.i); });
    panel.querySelector(".prev").addEventListener("click", () => show(cur - 1));
    panel.querySelector(".next").addEventListener("click", () => show(cur + 1));
    stage.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") { show(cur - 1); e.preventDefault(); }
      if (e.key === "ArrowRight") { show(cur + 1); e.preventDefault(); }
    });
    let sx = null;
    main.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, {passive: true});
    main.addEventListener("touchend", e => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
    });
  });

  // ---------- tabs (the address bar remembers which one is open) ----------
  const panels = [...document.querySelectorAll(".panel")];
  const tabs = [...document.querySelectorAll("#tabs a")];
  const route = () => {
    let h = "";
    try { h = decodeURIComponent(location.hash.slice(1)); } catch { /* a broken link: show Home */ }
    const renamed = games.find(g => (g.oldTabs || []).includes(h));    // a link from before a game got a new name
    if (renamed) { h = renamed.tab; history.replaceState(null, "", "#" + h); }
    let target = panels.find(p => p.id === h);
    let anchor = null;
    if (!target) {
      anchor = h && document.getElementById(h);
      target = (anchor && anchor.closest(".panel")) || panels[0];
    }
    panels.forEach(p => { p.hidden = p !== target; });
    films.forEach(v => { if (!target.contains(v)) v.pause(); });
    tabs.forEach(a => { if (a.dataset.tab === target.id) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    const g = games.find(x => x.tab === target.id);
    document.title = g ? g.name + " · Haybale Games" : target.id === "launcher" ? "Launcher · Haybale Games" : "Haybale Games";
    if (anchor && anchor !== target) anchor.scrollIntoView();
    else window.scrollTo(0, 0);
    document.querySelector("#tabs [aria-current]")?.scrollIntoView({block: "nearest", inline: "nearest"});
  };
  addEventListener("hashchange", route);
  $("totop").addEventListener("click", e => { e.preventDefault(); window.scrollTo(0, 0); });
  route();

  // ---------- home banner motion (off for reduced motion and while hidden) ----------
  const hero = document.querySelector(".hero2");
  if (hero) {
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const motes = [...Array(32)].map(() => ({x: rnd(), y: rnd(), z: 1.5 + rnd() * 3.5, sp: .012 + rnd() * .03, sw: 8 + rnd() * 22, ph: rnd() * 6.28, tw: .6 + rnd() * 1.4}));
    const box = $("motes");
    box.innerHTML = motes.map(m => '<i style="width:' + m.z.toFixed(1) + 'px;height:' + m.z.toFixed(1) + 'px"></i>').join("");
    // each half plays its game's scenes in turn (at least MIN ms each), crossfading between two videos
    const MIN = 4500;
    const reels = [...hero.querySelectorAll("[data-reel]")].map(pan => {
      const names = pan.dataset.reel.split(" ");
      const a = pan.querySelector("video.bg");
      const b = a.cloneNode(false);
      ["poster", "src"].forEach(k => b.removeAttribute(k));
      b.style.opacity = 0;
      a.after(b);
      const r = {i: 0, step: 1, cur: a, next: b, started: performance.now(), busy: false, ready: false};
      // step: how far ahead the next clip is; more than 1 when clips in between wouldn't load
      const prep = () => { r.next.preload = "auto"; r.next.src = "video/" + names[(r.i + r.step) % names.length] + ".mp4"; r.next.load(); };
      r.start = () => { if (!r.ready && names.length > 1) { r.ready = true; prep(); } };
      const advance = () => {
        if (r.busy) return;
        r.busy = true;
        const n = r.next;
        n.currentTime = 0;
        n.play().then(() => {
          n.style.opacity = 1; r.cur.style.opacity = 0;
          r.next = r.cur; r.cur = n; r.i += r.step; r.step = 1; r.started = performance.now(); r.busy = false;
          setTimeout(prep, 900);
        }).catch(() => { r.busy = false; r.cur.currentTime = 0; r.cur.play().catch(() => {}); });
      };
      [a, b].forEach(v => v.addEventListener("ended", () => {
        if (v !== r.cur) return;
        if (performance.now() - r.started < MIN) { v.currentTime = 0; v.play().catch(() => {}); } else advance();
      }));
      [a, b].forEach(v => v.addEventListener("error", () => {
        if (v === r.cur) advance();
        else if (r.step < names.length - 1) { r.step++; prep(); }
      }));
      return r;
    });
    const dots = [...box.children], bgs = [...hero.querySelectorAll(".bg")], rays = [...hero.querySelectorAll(".rays")], chs = [...hero.querySelectorAll(".ch")];
    const frame = t => {
      const W = hero.clientWidth, H = hero.clientHeight;
      bgs.forEach(b => { const i = b.closest(".r") ? 1 : 0, e = .5 - .5 * Math.cos(((t / 14 + i * .5) % 1) * 2 * Math.PI); b.style.transform = "scale(" + (1.04 + .05 * e) + ") translate(" + ((i ? -1 : 1) * e * 1.2) + "%," + (-e * .8) + "%)"; });
      rays.forEach((r, i) => { r.style.transform = "translateX(" + Math.sin(t * .25 + i) * 30 + "px)"; r.style.opacity = .75 + .25 * Math.sin(t * .6 + i * 2); });
      chs.forEach((c, i) => { const p = t * 2 * Math.PI / (2.6 + (i % 3) * .35) + i * 1.3; c.style.transform = "translateY(" + (Math.sin(p) * -3) + "px) scaleY(" + (1 + .012 * Math.sin(p)) + ") rotate(" + (Math.sin(p * .5) * .6) + "deg)"; });
      dots.forEach((d, i) => { const m = motes[i]; const y = ((m.y - t * m.sp) % 1 + 1) % 1;
        d.style.transform = "translate(" + (m.x * W + Math.sin(t * .7 + m.ph) * m.sw) + "px," + (y * H) + "px)"; d.style.opacity = (.35 + .55 * (.5 + .5 * Math.sin(t * m.tw + m.ph))).toFixed(2); });
    };
    window.setBannerT = frame;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0, visible = true;
    const t0 = performance.now();
    const loop = n => { frame((n - t0) / 1000); raf = requestAnimationFrame(loop); };
    const run = () => {
      cancelAnimationFrame(raf);
      const on = !still.matches && visible && !hero.closest("[hidden]");
      reels.forEach(r => { r.next.pause(); if (on) { r.start(); r.cur.play().catch(() => {}); } else r.cur.pause(); });
      if (on) raf = requestAnimationFrame(loop); else frame(0);
    };
    new IntersectionObserver(es => { visible = es[0].isIntersecting; run(); }).observe(hero);
    addEventListener("hashchange", run);
    still.addEventListener?.("change", run);
    run();
  }
}
