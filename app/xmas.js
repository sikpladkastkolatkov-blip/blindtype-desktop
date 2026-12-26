// Новогоднее оформление: фон, снег, гирлянда, декорации, конфетти.
// Включается настройкой settings.xmas, анимации — settings.xmasAnim. Логику тренажёра не трогает.
const Xmas = (() => {
  const NS = "http://www.w3.org/2000/svg";
  let bg = null, snowCv = null, fxCv = null, sctx = null, fctx = null, on = false, anim = false, raf = 0, last = 0;
  let flakes = [], parts = [], sprites = null, W = 0, H = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];

  // ---------- Фоновая картинка и мерцающие огни ----------
  const IMG_W = 1713, IMG_H = 918;
  const LIGHTS = "1232,2,bc8581;1417,9,ce631a;1160,10,e78f4f;425,14,d56c20;78,18,f38017;77,19,f38017;1281,21,dc6c3e;370,25,f07b28;1031,25,ed7f23;398,28,793223;1319,30,9e5747;1485,30,d96725;285,38,662a38;1365,40,ffad58;1446,41,a5748c;320,42,e2661d;1120,42,27214b;122,43,ad5a23;1072,44,894636;205,46,863e23;1533,47,fea239;937,48,84465d;1325,49,592339;1694,50,f0762c;181,54,9e5425;969,54,df6f3f;246,56,dd671b;411,59,d28171;1592,59,d6672b;462,61,f17421;1643,61,f58a3c;851,70,e98934;899,71,ef7d3e;722,83,f7913e;793,86,e08c52;524,88,ed803a;1365,89,0c184a;591,97,dd621c;1527,97,0f1f61;658,100,faa648;1466,102,0b1a5c;1531,123,101d63;48,127,f59b34;1268,134,0a1546;1366,152,0a1553;1656,152,fa9529;138,157,150400;257,157,f78b27;111,160,f1771a;1472,163,0d1b57;1402,169,12246a;1680,170,f98b20;1539,174,0b1a5a;1649,177,fead23;1444,187,203490;1473,198,2b3a9e;1400,228,21348d;1651,231,df4d23;1679,244,ce993d;1534,247,162773;1623,257,ba0e18;1673,260,e17a32;1533,263,0f2175;1440,274,27369a;1631,284,fa8e42;1649,290,9e7641;1302,293,222f8f;1446,296,203599;1333,300,131e6e;1702,301,f08539;1657,312,9b1834;1443,313,0d185e;1681,322,2c0e04;1656,328,aa5314;1637,334,421621;1461,338,0b1a5a;1613,339,331f0a;1594,344,b45326;1558,347,243085;1689,350,6c1b27;1663,364,290809;1616,365,f38829;1315,367,172774;1710,375,ab5a39;1646,382,2f0e08;1539,390,243680;1318,396,0a103e;1568,396,da996d;1637,399,e82b1f;1460,409,0a1865;1580,412,712f1a;1493,417,1e2c85;1636,417,f1653b;1562,427,ef8834;1479,429,5a68dc;1699,429,fd9736;1610,447,eb7532;1530,454,879bf3;1696,461,2c0b02;1613,466,f4b5c0;1571,476,e6b3c6;1371,481,1e2c79;1603,485,a15427;1545,486,f08935;1700,498,990b1d;1567,511,e69b66;1621,511,e92831;1520,524,e67f36;1538,524,b48c55;1590,529,190700;1674,534,e58238;1524,542,f79630;1705,552,df813a;318,553,ee9245;1575,560,f79536;1479,567,2a193c;1494,567,1d1036;154,568,e47926;313,572,d55c09;1646,572,eda142;1608,575,ab3b37;1660,587,f4bcb9;188,595,d28328;313,609,f8a97b;331,609,f9af8c;1527,609,e0231a;1497,615,f8b165;1594,618,e2a8b4;1478,620,ef8d46;1712,639,934921;1506,644,efa95e;1537,646,813823;216,651,c04c19;1658,653,e37924;1632,658,291440;1584,659,f99631;157,660,4c241a;1494,660,ffae84;1537,670,785286;1465,673,dc262a;1441,677,cb0a1c;83,684,0b041b;186,691,e56c21;1475,696,b90a10;1384,700,dd501d;52,701,8d0e38;94,701,640116;1513,710,e7515f;1483,712,94104a;1533,713,a63d85;1547,713,872b71;86,722,6d0523;1599,730,7d0000;1622,733,f14846;1638,733,e5313b;103,734,851a4f;1415,750,371258;1495,764,1e1758;1459,765,150431;1438,767,210749;1549,789,e84162;208,794,e17e39;1603,795,e23150;1546,806,5b000c;1609,809,e22d49;1577,810,c60c31;1506,816,0c000f;1531,822,ec394d;1547,823,d82c3d;1603,826,d92732;1639,827,db6a8a;1578,834,493fa0";
  let stage = null;
  function fit() {
    if (!stage) return;
    const s = Math.max(W / IMG_W, H / IMG_H);
    stage.style.transform = `translate(${((W - IMG_W * s) / 2).toFixed(1)}px,${((H - IMG_H * s) / 2).toFixed(1)}px) scale(${s.toFixed(4)})`;
  }
  function buildStage() {
    let h = "";
    LIGHTS.split(";").forEach((t, i) => {
      const [x, y, c] = t.split(",");
      const big = +x > 1600 && +x < 1710 && +y > 150 && +y < 210;           // звезда на ёлке
      const sz = big ? 120 : 24;
      h += `<i class="xl${big ? " xl-star" : ""}" style="left:${x - sz / 2}px;top:${y - sz / 2}px;width:${sz}px;height:${sz}px;--c:#${c};animation-delay:${(Math.random() * 4).toFixed(2)}s;animation-duration:${(1.8 + Math.random() * 2.6).toFixed(1)}s"></i>`;
    });
    h += '<i class="xl xl-lantern" style="left:262px;top:500px;width:110px;height:110px;--c:#ffb347"></i>';
    let fl = "";
    for (let i = 0; i < 46; i++) { const sz = rnd(2, 5).toFixed(1); fl += `<b style="left:${rnd(0, 100).toFixed(1)}%;width:${sz}px;height:${sz}px;animation-duration:${rnd(5, 11).toFixed(1)}s;animation-delay:-${rnd(0, 11).toFixed(1)}s;--dx:${rnd(-18, 18).toFixed(0)}px;opacity:${rnd(.5, 1).toFixed(2)}"></b>`; }
    return `<img src="xmas-bg.webp" alt="" draggable="false">${h}<div class="x-win">${fl}</div>`;
  }

  // ---------- Снег и частицы ----------
  function makeSprites() {
    const mk = (r, glow) => {
      const c = document.createElement("canvas"), s = Math.ceil(r * (glow ? 6 : 2.4)); c.width = c.height = s;
      const x = c.getContext("2d"), g = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
      if (glow) { g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(.25, "rgba(210,220,255,.55)"); g.addColorStop(1, "rgba(160,170,255,0)"); }
      else { g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(.55, "rgba(235,240,255,.7)"); g.addColorStop(1, "rgba(235,240,255,0)"); }
      x.fillStyle = g; x.fillRect(0, 0, s, s); return c;
    };
    sprites = {s: mk(2, false), m: mk(3.4, false), l: mk(5.5, false), g: mk(5, true)};
  }
  function seedFlakes() {
    const n = Math.round(Math.min(140, Math.max(60, W * H / 11000)));
    flakes = Array.from({length: n}, () => newFlake(true));
  }
  function newFlake(anywhere) {
    const t = Math.random(), k = t < .55 ? "s" : t < .88 ? "m" : t < .97 ? "l" : "g";
    const base = {s: 2, m: 3.4, l: 5.5, g: 5}[k];
    return {k, x: Math.random() * W, y: anywhere ? Math.random() * H : -20, vy: {s: 22, m: 34, l: 50, g: 26}[k] * rnd(.7, 1.3), amp: rnd(8, 34), ph: Math.random() * 6.28, sp: rnd(.4, 1.1), a: rnd(.5, 1), tw: Math.random() * 6.28, d: base * (k === "g" ? 6 : 2.4)};
  }
  function resize() {
    W = innerWidth; H = innerHeight;
    for (const c of [snowCv, fxCv]) if (c) { c.width = W; c.height = H; }
    fit(); if (!flakes.length || Math.abs(flakes.length - W * H / 11000) > 40) seedFlakes();
  }
  function frame(t) {
    raf = requestAnimationFrame(frame);
    if (document.hidden) { last = t; return; }
    const dt = Math.min(.05, (t - last) / 1000 || .016); last = t;
    if (anim) {
      sctx.clearRect(0, 0, W, H);
      for (const f of flakes) {
        f.y += f.vy * dt; f.ph += f.sp * dt; f.tw += dt * 2;
        const x = f.x + Math.sin(f.ph) * f.amp;
        if (f.y > H + 20) { Object.assign(f, newFlake(false)); }
        sctx.globalAlpha = f.k === "g" ? .55 + Math.sin(f.tw) * .35 : f.a;
        sctx.drawImage(sprites[f.k], x - f.d / 2, f.y - f.d / 2, f.d, f.d);
      }
      sctx.globalAlpha = 1;
    }
    if (parts.length) {
      fctx.clearRect(0, 0, W, H);
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]; p.life -= dt; if (p.life <= 0) { parts.splice(i, 1); continue; }
        p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt;
        const a = Math.min(1, p.life / p.max * 2);
        fctx.save(); fctx.globalAlpha = a; fctx.translate(p.x, p.y); fctx.rotate(p.r);
        if (p.kind === "star") { fctx.fillStyle = p.c; fctx.shadowColor = p.c; fctx.shadowBlur = 8; drawStar(fctx, p.s); }
        else if (p.kind === "spark") { fctx.fillStyle = p.c; fctx.shadowColor = p.c; fctx.shadowBlur = 10; fctx.beginPath(); fctx.arc(0, 0, p.s, 0, 6.3); fctx.fill(); }
        else { fctx.fillStyle = p.c; fctx.fillRect(-p.s, -p.s / 2, p.s * 2, p.s); }
        fctx.restore();
      }
      if (!parts.length) fctx.clearRect(0, 0, W, H);
    }
  }
  function drawStar(c, s) { c.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? s * .4 : s; const a = i * Math.PI / 4; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fill(); }
  const COL = ["#ff6b81", "#ffd36e", "#7cc7ff", "#b58cff", "#7ef0b0", "#ffffff"];
  function burst(x, y, n = 40, opts = {}) {
    if (!on || !anim) return;
    for (let i = 0; i < n; i++) {
      const a = rnd(0, 6.28), v = rnd(60, opts.speed || 320), kind = pick(opts.kinds || ["conf", "conf", "star", "spark"]);
      parts.push({kind, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (opts.up || 120), g: kind === "conf" ? 260 : 120, r: rnd(0, 6), vr: rnd(-8, 8), s: kind === "conf" ? rnd(3, 6) : rnd(2, 5), c: pick(opts.colors || COL), life: rnd(1.1, 2.1), max: 2.1});
    }
  }
  function confettiRain() { if (!on || !anim) return; for (let i = 0; i < 90; i++) { const x = rnd(0, W); parts.push({kind: Math.random() < .25 ? "star" : "conf", x, y: rnd(-60, -5), vx: rnd(-40, 40), vy: rnd(40, 160), g: 70, r: rnd(0, 6), vr: rnd(-6, 6), s: rnd(3, 6), c: pick(COL), life: rnd(2.2, 3.6), max: 3.6}); } }

  // ---------- Сборка слоя ----------
  function build() {
    if (bg) return;
    bg = document.createElement("div"); bg.id = "xmasBg"; bg.setAttribute("aria-hidden", "true");
    bg.innerHTML = `<div class="x-stage">${buildStage()}</div><div class="x-twinkles"></div><canvas class="x-snow"></canvas>`;
    document.body.prepend(bg); stage = bg.querySelector(".x-stage");
    const tw = bg.querySelector(".x-twinkles");
    for (let i = 0; i < 18; i++) { const s = document.createElement("i"); s.style.cssText = `left:${rnd(0, 100).toFixed(1)}%;top:${rnd(4, 92).toFixed(1)}%;--s:${rnd(6, 13).toFixed(0)}px;animation-delay:${rnd(0, 6).toFixed(1)}s;animation-duration:${rnd(3, 7).toFixed(1)}s`; tw.appendChild(s); }
    snowCv = bg.querySelector(".x-snow"); sctx = snowCv.getContext("2d");
    fxCv = document.createElement("canvas"); fxCv.id = "xmasFx"; document.body.appendChild(fxCv); fctx = fxCv.getContext("2d");
    makeSprites(); resize(); addEventListener("resize", resize);
    // украшения интерфейса
    const h1 = document.querySelector("#view-train h1"); if (h1 && !h1.querySelector(".x-hat")) { const h = document.createElement("span"); h.className = "x-hat"; h1.appendChild(h); }
    const pc = document.getElementById("practiceCard"); if (pc && !pc.querySelector(".x-holly")) { const h = document.createElement("span"); h.className = "x-holly"; pc.appendChild(h); }
    // нажатия клавиш: искры
    document.addEventListener("keydown", () => {
      if (!on || !anim) return;
      requestAnimationFrame(() => {
        const k = document.querySelector(".key.pressed, .key.error"); if (!k) return;
        const r = k.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 5, {speed: 110, up: 40, kinds: ["spark", "spark", "star"], colors: ["#d9ccff", "#ffffff", "#b58cff", "#9bd3ff"]});
      });
    });
    // праздничные эффекты на события приложения
    try {
      if (typeof finish === "function") {
        const f0 = finish;
        window.finish = function () { const was = typeof finished !== "undefined" ? finished : false; const r = f0.apply(this, arguments); if (!was && typeof finished !== "undefined" && finished) burst(W / 2, H * .3, 36, {speed: 360, up: 160}); return r; };
      }
      if (typeof showStreakCelebration === "function") {
        const s0 = showStreakCelebration;
        window.showStreakCelebration = function () { const r = s0.apply(this, arguments); confettiRain(); burst(W / 2, H * .35, 60, {speed: 420, up: 200}); return r; };
      }
    } catch (e) {}
    raf = requestAnimationFrame(frame);
  }

  // ---------- Фоновая музыка (бесконечный повтор с плавным переходом) ----------
  const XF = 3;                       // длительность перехода, секунд
  let tracks = null, cur = 0, vol = .15, timer = 0, armed = false, fading = false;
  function mkTrack() { const a = new Audio("xmas-song.mp3"); a.preload = "auto"; a.volume = 0; return a; }
  function ramp(a, from, to, ms) {
    const t0 = performance.now();
    const step = () => { const k = Math.min(1, (performance.now() - t0) / ms); a.volume = Math.max(0, Math.min(1, (from + (to - from) * k) * (to > from ? 1 : 1))); if (k < 1 && !a.paused) requestAnimationFrame(step); else if (to === 0) a.pause(); };
    step();
  }
  function tick() {
    const a = tracks[cur];
    if (!a || a.paused || !isFinite(a.duration) || fading) return;
    if (a.duration - a.currentTime <= XF) {
      fading = true; const n = tracks[1 - cur];
      n.currentTime = 0; n.volume = 0; n.play().catch(() => {});
      ramp(n, 0, vol, XF * 1000); ramp(a, a.volume, 0, XF * 1000);
      cur = 1 - cur; setTimeout(() => { fading = false; }, XF * 1000 + 200);
    }
  }
  function musicStop() { clearInterval(timer); timer = 0; if (tracks) tracks.forEach(t => t.pause()); fading = false; }
  function musicSync() {
    const s = (typeof settings !== "undefined") ? settings : {};
    vol = Math.min(1, Math.max(0, (s.xmasVol ?? 15) / 100));
    const want = on && s.xmasMusic !== false && vol > 0 && !document.hidden;
    if (!want) { musicStop(); return; }
    if (!tracks) tracks = [mkTrack(), mkTrack()];
    const a = tracks[cur];
    if (a.paused) {
      a.volume = vol;
      const p = a.play(); if (p && p.catch) p.catch(() => {
        if (armed) return; armed = true;          // звук ещё не разрешён: стартуем с первого нажатия/клика
        const go = () => { armed = false; document.removeEventListener("pointerdown", go, true); document.removeEventListener("keydown", go, true); musicSync(); };
        document.addEventListener("pointerdown", go, true); document.addEventListener("keydown", go, true);
      });
    } else if (!fading) a.volume = vol;
    if (!timer) timer = setInterval(tick, 150);
  }
  document.addEventListener("visibilitychange", musicSync);

  function apply() {
    const s = (typeof settings !== "undefined") ? settings : {};
    on = s.xmas !== false && s.theme !== "light";
    anim = on && s.xmasAnim !== false && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (on) build();
    document.body.classList.toggle("xmas", on);
    document.body.classList.toggle("xmas-noanim", on && !anim);
    if (sctx && !anim) sctx.clearRect(0, 0, W, H);
    musicSync();
  }
  apply();
  return {apply, burst, confettiRain};
})();
