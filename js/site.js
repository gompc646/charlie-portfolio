/* ============================================================
   ENGINE  —  you should not need to open this file.
   It reads js/content.js and draws the site.
   ============================================================ */

/* the site's top folder, worked out from where this file lives (js/site.js),
   so "media/..." paths in content.js work from the About page too */
var SITE_ROOT = new URL("..", document.currentScript.src).href;

(function (run) {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})(function () {
  /* ---------- boot ---------- */
  var isAbout = document.documentElement.dataset.page === "about";

  WORKS = WORKS.filter(function (w) { return w.src; });
  function fromRoot(src) { return src ? new URL(src, SITE_ROOT).href : src; }
  LOGO = fromRoot(LOGO);
  ABOUT.gif = fromRoot(ABOUT.gif);
  WORKS.forEach(function (w) { w.src = fromRoot(w.src); w.env = fromRoot(w.env); });
  Object.keys(PROJECTS).forEach(function (id) {
    (PROJECTS[id].images || []).forEach(function (m) { m.src = fromRoot(m.src); });
  });
  var om = OVERLAY_MAX.split(" ");

  /* hand the settings above to the stylesheet */
  var R = document.documentElement.style;
  R.setProperty("--bg", BG);
  R.setProperty("--fg", FG);
  R.setProperty("--line", LINE);
  R.setProperty("--t", TOP + "px");
  R.setProperty("--b", BOT + "px");
  R.setProperty("--fit", FIT);
  R.setProperty("--pad", FIT === "cover" ? "0" : PAD);
  R.setProperty("--ow-max", om[0]);
  R.setProperty("--oh-max", om[1]);
  document.documentElement.style.background = BG;
  document.body.style.background = BG;

  /* ---------- helpers ---------- */
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  /* quiet = a video that loads nothing and waits to be told to play */
  function media(src, alt, quiet) {
    var m;
    if (/\.(mp4|webm|mov)(\?|$)/i.test(src)) {
      m = document.createElement("video");
      if (quiet) m.preload = "none";
      m.src = src;
      m.muted = true; m.loop = true; m.autoplay = !quiet; m.playsInline = true;
      m.setAttribute("aria-label", alt || "");
    } else { m = new Image(); m.src = src; m.alt = alt || ""; }
    m.draggable = false; return m;
  }
  function topBar(root) {
    var top = el("div", "top");
    var nm = el("a", "nm", LOGO ? "" : NAME); nm.href = "/";
    if (LOGO) {
      var lg = new Image(); lg.src = LOGO; lg.alt = NAME; lg.draggable = false;
      lg.style.cssText = "display:block;height:" + LOGO_H + "px;width:auto;mix-blend-mode:multiply";
      nm.appendChild(lg);
    }
    top.appendChild(nm); root.appendChild(top);
    return nm;
  }

  /* ---------- about page ---------- */
  if (isAbout) {
    var aroot = el("div", "lp"); aroot.id = "ap";
    topBar(aroot);
    var astage = el("div", "stage");
    var ain = el("div", "in");
    var atx = el("div", "tx");
    if (ABOUT.role) atx.appendChild(el("p", "role", ABOUT.role));
    ABOUT.text.forEach(function (t) { atx.appendChild(el("p", "", t)); });
    var aim = el("div", "im");
    if (ABOUT.gif) { var ag = new Image(); ag.src = ABOUT.gif; ag.alt = NAME; aim.appendChild(ag); }
    ain.appendChild(atx); ain.appendChild(aim);
    astage.appendChild(ain); aroot.appendChild(astage);
    var abot = el("div", "bot");
    var ahome = el("a", "", "← Back to work"); ahome.href = "/";
    var act = el("div", "ct");
    if (ABOUT.email) { var aem = el("a", "", ABOUT.email); aem.href = "mailto:" + ABOUT.email; act.appendChild(aem); }
    ABOUT.links.forEach(function (l) {
      var a = el("a", "", l.text); a.href = l.href; a.target = "_blank"; a.rel = "noopener"; act.appendChild(a);
    });
    abot.appendChild(ahome); abot.appendChild(act); aroot.appendChild(abot);

    /* colour swatches: click one, then draw with it */
    var cur = TRAIL_COLORS[0];
    var sw = el("div", "sw"); sw.setAttribute("role", "group"); sw.setAttribute("aria-label", "Drawing colour");
    TRAIL_COLORS.forEach(function (c, k) {
      var b = el("button", k === 0 ? "sel" : ""); b.type = "button"; b.style.background = c;
      b.setAttribute("aria-label", "Draw in " + c);
      b.addEventListener("click", function () {
        cur = c;
        [].forEach.call(sw.children, function (x) { x.classList.remove("sel"); });
        b.classList.add("sel");
      });
      sw.appendChild(b);
    });
    aroot.appendChild(sw);
    document.body.appendChild(aroot);

    /* blue drawing trail that fades away (mouse and touch) */
    if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
      var cv = document.createElement("canvas");
      cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:100000;pointer-events:none";
      document.body.appendChild(cv);
      var cx = cv.getContext("2d"), pts = [], dpr = window.devicePixelRatio || 1, running = false;
      var fit = function () {
        cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
        cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      fit(); addEventListener("resize", fit);
      var add = function (x, y) {
        pts.push({ x: x, y: y, t: performance.now(), c: cur });
        if (!running) { running = true; requestAnimationFrame(draw); }
      };
      var draw = function (now) {
        cx.clearRect(0, 0, innerWidth, innerHeight);
        pts = pts.filter(function (p) { return now - p.t < TRAIL_MS; });
        cx.lineCap = "butt"; cx.lineJoin = "round";
        /* each piece is a curve between the midpoints of neighbouring points, so the line flows smoothly with no dots */
        for (var i = 1; i < pts.length - 1; i++) {
          var a = pts[i - 1], b = pts[i], c = pts[i + 1];
          if (b.t - a.t > 120 || c.t - b.t > 120) continue;   /* gap in movement: lift the pen */
          var al = Math.max(0, 1 - (now - b.t) / TRAIL_MS);
          cx.globalAlpha = al * al;
          cx.strokeStyle = b.c;
          cx.lineWidth = 2 + 5 * al;
          cx.beginPath();
          cx.moveTo((a.x + b.x) / 2, (a.y + b.y) / 2);
          cx.quadraticCurveTo(b.x, b.y, (b.x + c.x) / 2, (b.y + c.y) / 2);
          cx.stroke();
        }
        if (pts.length) requestAnimationFrame(draw); else running = false;
      };
      addEventListener("mousemove", function (e) { add(e.clientX, e.clientY); });
      addEventListener("touchmove", function (e) {
        var t = e.touches[0]; if (t) add(t.clientX, t.clientY);
      }, { passive: true });
    }
    return;
  }

  /* ---------- home page ---------- */
  /* Phones get a scrolling feed instead of the click-through collage.
     Keep this test identical to the @media line above "PHONES" in css/site.css. */
  var MOBILE_MQ = "(max-width:760px), (pointer:coarse) and (max-height:500px)";
  var mq = matchMedia(MOBILE_MQ);
  /* crossing the line (e.g. dragging a desktop window narrow) rebuilds the page in the other layout */
  var relayout = function () { location.reload(); };
  if (mq.addEventListener) mq.addEventListener("change", relayout); else mq.addListener(relayout);

  var introOn = false;
  function play(v) { v.play().catch(function () {}); }

  /* enlarged image view: click an image on a project page to see it big, click again (or press Esc) to close */
  function lightbox(host) {
    var lb = el("div", "lb"); lb.tabIndex = -1;
    lb.setAttribute("role", "dialog"); lb.setAttribute("aria-label", "Enlarged image");
    host.appendChild(lb);
    var on = false, cur = null, timer = null;
    function open(src, alt) {
      clearTimeout(timer);
      lb.innerHTML = ""; cur = src;
      var g = media(src, alt);
      lb.appendChild(g);
      /* swap in the full-size file once it has loaded (skips phone .HEIC photos, which only work in their resized form) */
      var hi = /\.heic(\?|$)/i.test(src) ? src : src.replace(/\/w\/\d+\/q\/\d+\/i\//, "/t/original/i/");
      if (hi !== src && g.tagName === "IMG") {
        var pre = new Image();
        pre.onload = function () { if (cur === src) g.src = hi; };
        pre.src = hi;
      }
      on = true; lb.classList.add("open");
      lb.focus({ preventScroll: true });
    }
    function close() {
      if (!on) return;
      on = false; cur = null; lb.classList.remove("open");
      timer = setTimeout(function () { lb.innerHTML = ""; }, 300);
    }
    lb.addEventListener("click", close);
    return { open: open, close: close, isOpen: function () { return on; } };
  }

  /* one scrolling page per project; quiet = videos wait until their page is opened */
  function projectPages(host, lbx, onBack, quiet, backText) {
    var pages = {};
    Object.keys(PROJECTS).forEach(function (id) {
      var pr = PROJECTS[id];
      var pj = el("div", "pj"); pj.setAttribute("role", "dialog");
      pj.setAttribute("aria-label", pr.title);
      var bar = el("div", "bar");
      var back = el("button", "lnk", backText); back.type = "button";
      back.addEventListener("click", onBack); bar.appendChild(back);
      var inn = el("div", "in");
      var tx = el("div", "tx"); tx.appendChild(el("h2", "", pr.title));
      if (pr.meta) tx.appendChild(el("p", "meta", pr.meta));
      (pr.text || []).forEach(function (t) { tx.appendChild(el("p", "", t)); });
      if (pr.links && pr.links.length) {
        var pl = el("div", "pl");
        pr.links.forEach(function (l) {
          var a = el("a", "", l.text); a.href = l.href; a.target = "_blank"; a.rel = "noopener"; pl.appendChild(a);
        });
        tx.appendChild(pl);
      }
      var im = el("div", "im");
      (pr.images || []).forEach(function (m) {
        var f = el("figure", m.size === "h" ? "h" : "f");
        var g = media(m.src, m.alt || pr.title, quiet);
        if (g.tagName === "IMG") g.loading = "lazy";
        f.tabIndex = 0; f.setAttribute("role", "button"); f.setAttribute("aria-label", "Enlarge image");
        f.addEventListener("click", function () { lbx.open(m.src, m.alt || pr.title); });
        f.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); lbx.open(m.src, m.alt || pr.title); }
        });
        f.appendChild(g); im.appendChild(f);
      });
      inn.appendChild(tx); inn.appendChild(im);
      pj.appendChild(bar); pj.appendChild(inn);
      pj.addEventListener("click", function (e) { e.stopPropagation(); });
      host.appendChild(pj); pages[id] = { el: pj, back: back };
    });
    return pages;
  }

  /* ---------- phone layout: a scrolling feed ---------- */
  if (mq.matches) {
    var mroot = el("div", "lp mb"); mroot.id = "mp";
    var mnm = topBar(mroot);
    var mab = el("a", "", "About"); mab.href = LINK.href; mnm.parentNode.appendChild(mab);
    var feed = el("main", "feed");
    var firstMedia = [], openPg = null, pushed = false;
    var two = function (k) { return (k < 10 ? "0" : "") + k; };

    WORKS.forEach(function (w, i) {
      var pr = PROJECTS[w.project];
      var card = el("article", "card" + (w.env ? " has-env" : "") + (w.mode === "full" ? " full" : ""));
      var fr = el("div", "fr");
      if (w.env) {
        var ev = el("div", "env");
        ev.style.opacity = w.envOp != null ? w.envOp : 0.5;
        var em = media(w.env, "", i > 0);
        if (em.tagName === "IMG" && i > 0) em.loading = "lazy";
        ev.appendChild(em); fr.appendChild(ev);
        if (i === 0) firstMedia.push(em);
      }
      var art = el("div", "art");
      var m = media(w.src, w.alt, i > 0);
      if (m.tagName === "IMG" && i > 0) m.loading = "lazy";
      /* keep the desktop tilt, but gentler: a narrow screen exaggerates it */
      var rot = Math.max(-4, Math.min(4, (w.at && w.at.rot) || w.rot || 0));
      if (rot) m.style.transform = "rotate(" + rot + "deg)";
      art.appendChild(m); fr.appendChild(art); card.appendChild(fr);
      if (i === 0) firstMedia.push(m);

      var cap = el("div", "cap");
      cap.appendChild(el("span", "no", two(i + 1) + " / " + two(WORKS.length)));
      cap.appendChild(el("span", "tt", pr ? pr.title : (w.alt || "")));
      if (pr) {
        var go = el("button", "lnk", "View project"); go.type = "button";
        go.addEventListener("click", function () { openP(w.project); });
        cap.appendChild(go);
        fr.classList.add("tap");
        fr.addEventListener("click", function () { openP(w.project); });
      }
      card.appendChild(cap); feed.appendChild(card);
    });
    mroot.appendChild(feed);

    var foot = el("footer", "foot");
    var fa = el("a", "", LINK.text); fa.href = LINK.href; foot.appendChild(fa);
    if (ABOUT.email) { var fem = el("a", "", ABOUT.email); fem.href = "mailto:" + ABOUT.email; foot.appendChild(fem); }
    ABOUT.links.forEach(function (l) {
      var a = el("a", "", l.text); a.href = l.href; a.target = "_blank"; a.rel = "noopener"; foot.appendChild(a);
    });
    mroot.appendChild(foot);

    var mlb = lightbox(mroot);
    var mpages = projectPages(mroot, mlb, backP, true, "← Back to work");
    document.body.appendChild(mroot);

    /* feed videos only play while they are on screen */
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) play(e.target); else e.target.pause(); });
    }, { rootMargin: "150px 0px" });
    [].forEach.call(feed.querySelectorAll("video"), function (v) { io.observe(v); });

    function openP(id) {
      var pg = mpages[id]; if (!pg || openPg) return;
      openPg = pg; pg.el.scrollTop = 0; pg.el.classList.add("open");
      document.documentElement.classList.add("lock");
      [].forEach.call(pg.el.querySelectorAll("video"), play);
      pg.back.focus({ preventScroll: true });
      /* so the phone's own back button/swipe closes the project instead of leaving the site */
      history.pushState({ pj: id }, "", "#" + id); pushed = true;
    }
    function closeP() {
      if (!openPg) return;
      mlb.close();
      [].forEach.call(openPg.el.querySelectorAll("video"), function (v) { v.pause(); });
      openPg.el.classList.remove("open"); openPg = null;
      document.documentElement.classList.remove("lock");
    }
    function backP() { if (pushed) history.back(); else closeP(); }
    addEventListener("popstate", function () { pushed = false; closeP(); });

    mnm.addEventListener("click", function (e) {
      e.preventDefault();
      if (openPg) backP(); else scrollTo({ top: 0, behavior: "smooth" });
    });
    addEventListener("keydown", function (e) {
      if (introOn || e.key !== "Escape") return;
      if (mlb.isOpen()) mlb.close(); else if (openPg) backP();
    });

    if (INTRO) intro(firstMedia);
    return;
  }

  /* ---------- desktop layout: the click-through collage ---------- */
  var root = el("div", "lp"); root.id = "sp";
  var nm = topBar(root);
  var stage = el("div", "stage"); root.appendChild(stage);

  var field = el("div", "field"); root.appendChild(field);
  var lgl = el("div", "lgl");
  if (LOGO) {
    var lgi = new Image(); lgi.src = LOGO; lgi.alt = ""; lgi.draggable = false;
    lgi.style.cssText = "display:block;height:" + LOGO_H + "px;width:auto";
    lgl.appendChild(lgi);
  } else lgl.appendChild(el("span", "nm", NAME));
  field.appendChild(lgl);
  var envs = [];
  var halfCount = 0;
  var items = WORKS.map(function (w, i) {
    var mode = w.mode || "half", cls;
    if (mode === "full") { cls = "full"; halfCount = 0; }
    else if (mode === "overlay") cls = "over";
    else if (w.center) { cls = "half c"; halfCount = 0; }
    else {
      var side = w.side ? (w.side === "right" ? 1 : 0) : halfCount % 2;
      cls = "half " + (side ? "r" : "l");
      halfCount = side + 1;
    }
    if (w.clear) cls += " clr";
    var a = w.at;
    if (a) cls = "free";
    var p = el("div", "pn " + cls);
    var wrap = el("div", "pw" + (a ? " up" : "") + (w.vis ? " vis" : ""));
    wrap.style.zIndex = (i + 1) * 2;
    if (w.env) {
      var ev = el("div", "env" + (w.envUp ? " up" : "")); ev.style.zIndex = (i + 1) * 2 - 1;
      ev.style.setProperty("--eo", w.envOp != null ? w.envOp : 0.5);
      ev.appendChild(media(w.env, "")); field.appendChild(ev); envs[i] = ev;
    }
    var m = media(w.src, w.alt);
    if (a) {
      ["left", "right", "top"].forEach(function (k) { if (a[k] != null) p.style[k] = a[k]; });
      if (a.width) m.style.width = a.width;
      if (a.height) m.style.height = a.height;
      if (a.fit) m.style.objectFit = a.fit;
      if (a.pos) m.style.objectPosition = a.pos;
      if (a.bg) p.style.background = BG;
      p.style.setProperty("--r", (a.rot || 0) + "deg");
    }
    var t = "";
    if (w.shift) t += "translateX(" + w.shift + "px) ";
    if (w.lift) t += "translateY(" + (-w.lift) + "px) ";
    if (w.rot && !a) t += "rotate(" + w.rot + "deg) ";
    if (w.zoom) t += "scale(" + w.zoom + ")";
    if (t) m.style.transform = t;
    if (w.crop) m.style.clipPath = "inset(" + w.crop + "px)";
    if (w.maxw) p.style.setProperty("--ow", w.maxw);
    if (w.maxh) p.style.setProperty("--oh", w.maxh);
    if (w.right != null && cls.indexOf("over") === 0) {
      /* the cropped-off strip counts as part of the box, so pull it in by the crop amount */
      p.classList.add("rt");
      var pr = w.right - (w.crop || 0);
      p.style.setProperty("--pr", Math.max(0, pr) + "px");
      /* a negative distance pushes the image past the right edge of the screen */
      if (pr < 0) p.style.setProperty("--sx", (-pr) + "px");
    }
    if (!a && w.fit) { m.style.objectFit = w.fit; p.style.background = BG; }
    p.appendChild(m);
    wrap.appendChild(p); field.appendChild(wrap); return p;
  });

  var bot = el("div", "bot");
  var count = el("span");
  var mid = el("div", "mid");
  var ttl = el("span", "ttl");
  var more = el("button", "lnk", "View project");
  more.type = "button";
  mid.appendChild(ttl); mid.appendChild(more);
  var link = el("a", "", LINK.text); link.href = LINK.href;
  bot.appendChild(count); bot.appendChild(mid); bot.appendChild(link);
  root.appendChild(bot);

  var cdot = el("div", "cdot", "next");
  root.appendChild(cdot);
  if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
    root.classList.add("cx");
    var lastLab = "next";
    root.addEventListener("mousemove", function (e) {
      var inStage = e.target.closest && e.target.closest(".stage");
      var on = !openPage && inStage;
      cdot.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)";
      cdot.style.opacity = on ? 1 : 0;
      var r = stage.getBoundingClientRect();
      var w = (e.clientX - r.left) < r.width * 0.5 ? "back" : "next";
      if (w !== lastLab) { cdot.textContent = w; lastLab = w; cdot.classList.toggle("bk", w === "back"); }
    });
    root.addEventListener("mouseleave", function () { cdot.style.opacity = 0; });
  }

  var lbx = lightbox(root);
  var openPage = null;
  var pages = projectPages(stage, lbx, close, false, "Back to collage");
  document.body.appendChild(root);

  function open(id) {
    var pg = pages[id]; if (!pg) return;
    openPage = pg; pg.el.scrollTop = 0; pg.el.classList.add("open");
    root.classList.add("po"); cdot.style.opacity = 0;
    pg.back.focus({ preventScroll: true });
  }
  function close() {
    if (!openPage) return;
    openPage.el.classList.remove("open"); openPage = null;
    root.classList.remove("po");
    more.focus({ preventScroll: true });
  }
  more.addEventListener("click", function () { open(WORKS[n - 1].project); });
  nm.addEventListener("click", function (e) { e.preventDefault(); close(); });

  var n = 1;
  function show() {
    var logoAt = -1;
    items.forEach(function (p, i) {
      var on = i < n && i >= n - STACK;
      p.classList.toggle("on", on);
      if (envs[i]) {
        envs[i].classList.toggle("on", on);
        /* background videos only play while their project is showing */
        var ev2 = envs[i].querySelector("video");
        if (ev2) { if (on) play(ev2); else ev2.pause(); }
      }
      if (on && WORKS[i].logo) logoAt = i;
      var v = p.querySelector("video");
      if (v) { if (on) play(v); else v.pause(); }
    });
    /* the logo copy sits just above the latest logo:true image on screen, so later images can still cover it */
    lgl.style.visibility = logoAt >= 0 ? "visible" : "hidden";
    if (logoAt >= 0) lgl.style.zIndex = (logoAt + 1) * 2 + 1;
    count.textContent = n + " / " + items.length;
    var id = WORKS[n - 1].project, pr = PROJECTS[id];
    mid.style.visibility = pr ? "visible" : "hidden";
    ttl.textContent = pr ? pr.title : "";
  }
  function next() { n = n >= items.length ? 1 : n + 1; show(); }
  function prev() { n = n <= 1 ? items.length : n - 1; show(); }

  stage.addEventListener("click", function (e) {
    if (openPage) return;
    var r = stage.getBoundingClientRect();
    ((e.clientX - r.left) < r.width * 0.5 ? prev : next)();
  });
  window.addEventListener("keydown", function (e) {
    if (introOn) return;
    if (lbx.isOpen()) { if (e.key === "Escape") lbx.close(); return; }
    if (openPage) { if (e.key === "Escape") close(); return; }
    if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); next(); }
    if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
  });

  var sx = null;
  stage.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener("touchend", function (e) {
    if (sx === null || openPage) { sx = null; return; }
    var d = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(d) > 40) (d < 0 ? next : prev)();
  });
  show();

  var firstDesk = [items[0].querySelector("img,video")];
  if (envs[0]) firstDesk.push(envs[0].querySelector("img,video"));
  if (INTRO) intro(firstDesk);

  /* ---------- opening screen ---------- */
  /* first = the media it waits for before fading out */
  function intro(first) {
    try {
      if (INTRO_ONCE && sessionStorage.getItem("introSeen")) return;
      sessionStorage.setItem("introSeen", "1");
    } catch (err) {}
    introOn = true;
    var iv = el("div", "intro"), box = el("div", "ib");
    if (LOGO) {
      var il = new Image(); il.src = LOGO; il.alt = NAME; il.draggable = false;
      il.style.cssText = "display:block;height:" + Math.round(LOGO_H * 1.7) + "px;width:auto;mix-blend-mode:multiply";
      box.appendChild(il);
    } else box.appendChild(el("div", "nm", NAME));
    var NS = "http://www.w3.org/2000/svg";
    var sv = document.createElementNS(NS, "svg"); sv.setAttribute("viewBox", "0 0 240 28"); sv.setAttribute("aria-hidden", "true");
    var pa = document.createElementNS(NS, "path");
    pa.setAttribute("d", "M3 17 C 26 6, 44 25, 72 15 S 118 5, 146 16 S 196 24, 220 11 S 232 14, 237 12");
    pa.setAttribute("pathLength", "1");
    sv.appendChild(pa); box.appendChild(sv); iv.appendChild(box);
    document.body.appendChild(iv);

    var t0 = performance.now(), done = false;
    function finish() {
      if (done) return; done = true; introOn = false;
      iv.classList.add("out");
      setTimeout(function () { if (iv.parentNode) iv.parentNode.removeChild(iv); }, 700);
    }
    /* leave once the line has finished drawing AND the first project (and its background) has loaded */
    var left = first.length;
    function got() {
      if (--left > 0) return;
      setTimeout(finish, Math.max(0, INTRO_MIN - (performance.now() - t0)));
    }
    first.forEach(function (m) {
      var isV = m.tagName === "VIDEO", ev = isV ? "loadeddata" : "load";
      if (isV ? m.readyState >= 2 : m.complete) got();
      else { m.addEventListener(ev, got, { once: true }); m.addEventListener("error", got, { once: true }); }
    });
    setTimeout(finish, INTRO_MAX);
  }
});
