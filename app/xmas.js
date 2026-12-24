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
  const LIGHTS = "437,6,8c4b28;436,7,7d3e20;1423,16,c68257;1321,20,caa48e;1283,25,291c3c;372,29,edb664;1489,29,c6794d;1156,37,33325a;1376,37,cca281;290,39,613854;1036,42,e4a564;318,44,dd9b60;1541,46,daa057;324,52,ebb172;1585,59,d6975d;243,60,e1a14f;1595,60,e8ad64;1684,61,de9f5d;1641,69,d28c56;246,70,edb86c;266,139,c17439;1653,154,d08c57;1681,168,c5875b;1657,169,de9560;1642,180,d8925a;1652,183,d59053;1661,190,d08951;1645,197,d78a63;1649,212,7e4134;1645,228,e8b473;1667,260,b16b4d;1625,270,8f4e2e;1631,285,b96c47;1696,296,c46d79;1692,304,994f5e;1655,313,903163;1594,315,412346;1661,330,cf9b67;1595,345,e1a27a;1562,347,2c276b;1585,347,7f493c;1630,353,21120b;1566,357,4f3672;1615,369,eeaa77;1706,374,8c4e57;1578,387,4d2622;1569,396,8b664e;1578,396,f2d7ea;1637,401,cf3d2d;1635,415,652512;1526,420,6a61b8;1547,422,9287d6;1548,422,9287d6;1492,424,5c5abe;1693,429,d18950;1556,432,ce9065;1566,433,d89066;1533,436,887ad3;1497,442,5c58b8;1609,442,e09b6d;1672,447,f0ccbd;1477,452,5e5bbc;1493,457,7e72cf;1525,458,897fcb;1613,464,dcaab0;1578,473,d7a5b7;1579,473,d7a5b7;1593,473,d2a5b4;1546,485,e1a664;1700,487,481527;1623,510,c4332e;1569,512,dba37c;1612,524,e6584e;1520,527,b95e40;1667,539,edaa75;1522,548,e5a461;1532,549,eaa169;1696,555,8e5456;1569,562,cc7d3e;1495,565,baace2;1592,570,603b25;1642,576,b07b4e;367,579,d3925d;1657,587,e4b3b0;263,599,cd8b51;1533,601,ce3f48;1490,610,d29a73;1531,613,cb5143;1499,615,aa6954;1594,618,c18697;1501,625,af7454;1478,627,ce8447;1519,631,ecbbb1;1706,634,a05133;1531,639,ce92a1;1506,645,c58a60;285,653,e6b88e;1643,654,eeb96b;1495,658,b87d68;1629,658,2f1d4e;1665,661,422817;226,663,d8b0a0;1585,665,f8c16c;1562,668,46311e;1538,669,98668e;1665,671,241511;1440,675,c5344e;1458,677,9d1b2c;1444,683,b0213d;1432,684,a0262d;1453,686,8e1525;1469,686,951825;1421,692,621536;1435,694,600c19;1492,694,a7293c;1467,695,750f1d;1479,697,bd3444;248,700,fbd17e;1478,711,7e1b26;1496,711,67273a;1550,713,566b99;1551,713,566b99;1560,713,170a1e;1601,713,760e19;1627,714,5d0f17;1538,715,572c59;1510,717,9785c5;1595,731,9a2526;1631,733,46050c;1607,734,d8554f;1617,735,49080f;145,736,3c3772;1427,738,3e0e2a;105,740,6f2d5f;1455,740,3a112b;1437,750,3b1a4b;1460,752,361d4c;1458,766,190f32;1440,767,2b215f;1418,768,40377c;197,775,04000e;1614,784,3c0d23;1558,790,ab2133;196,792,0b0410;1589,793,83182a;1602,797,601024;236,798,f5d49b;1535,805,61122c;1569,809,6b0917;1593,815,420410;1499,817,1f0a24;1509,818,8f4e5e;1526,823,641a32;1535,825,5d122f;1606,829,90263e";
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
      const sz = big ? 120 : (+y < 100 ? 30 : 26);
      h += `<i class="xl${big ? " xl-star" : ""}" style="left:${x - sz / 2}px;top:${y - sz / 2}px;width:${sz}px;height:${sz}px;--c:#${c};animation-delay:${(Math.random() * 4).toFixed(2)}s;animation-duration:${(1.8 + Math.random() * 2.6).toFixed(1)}s"></i>`;
    });
    h += '<i class="xl xl-lantern" style="left:335px;top:525px;width:110px;height:110px;--c:#ffb347"></i>';
    return `<img src="xmas-bg.webp" alt="" draggable="false">${h}`;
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

  function apply() {
    const s = (typeof settings !== "undefined") ? settings : {};
    on = s.xmas !== false && s.theme !== "light";
    anim = on && s.xmasAnim !== false && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (on) build();
    document.body.classList.toggle("xmas", on);
    document.body.classList.toggle("xmas-noanim", on && !anim);
    if (sctx && !anim) sctx.clearRect(0, 0, W, H);
  }
  apply();
  return {apply, burst, confettiRain};
})();
