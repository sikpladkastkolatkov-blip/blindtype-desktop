// Новогоднее оформление: фон, снег, гирлянда, декорации, конфетти.
// Включается настройкой settings.xmas, анимации — settings.xmasAnim. Логику тренажёра не трогает.
const Xmas = (() => {
  const NS = "http://www.w3.org/2000/svg";
  let bg = null, snowCv = null, fxCv = null, sctx = null, fctx = null, on = false, anim = false, raf = 0, last = 0;
  let flakes = [], parts = [], sprites = null, W = 0, H = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];

  // ---------- SVG-декорации ----------
  function treeSVG() {
    const tiers = [[150, 38, 52, 116], [150, 96, 78, 142], [150, 176, 104, 170], [150, 276, 132, 200]];
    let s = `<defs><linearGradient id="xtg" x1="0" x2="1"><stop offset="0" stop-color="#0c3326"/><stop offset=".55" stop-color="#17583f"/><stop offset="1" stop-color="#0d3a2b"/></linearGradient>
      <radialGradient id="xstar"><stop offset="0" stop-color="#fff6c2"/><stop offset=".35" stop-color="#ffd35a" stop-opacity=".8"/><stop offset="1" stop-color="#ffb300" stop-opacity="0"/></radialGradient>
      <linearGradient id="xsn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#bccaf2"/></linearGradient></defs>`;
    s += `<rect x="132" y="470" width="36" height="70" rx="5" fill="#4a2c1d"/>`;
    for (const [cx, top, half, h] of tiers) {
      const base = top + h;
      s += `<path d="M${cx} ${top} L${cx - half} ${base} L${cx + half} ${base} Z" fill="url(#xtg)" stroke="#124a37" stroke-width="12" stroke-linejoin="round"/>`;
      // снежная шапка со scallop-краем
      const capH = h * .34, hw = half * .34;
      let cap = `M${cx} ${top - 3} L${cx - hw - 6} ${top + capH}`;
      const n = 4, step = (hw * 2 + 12) / n;
      for (let i = 0; i < n; i++) cap += ` q${step / 2} ${10 + (i % 2) * 5} ${step} 0`;
      cap += " Z";
      s += `<path d="${cap}" fill="url(#xsn)" opacity=".95"/>`;
      // снег по нижнему краю яруса
      let rim = `M${cx - half + 2} ${base - 2}`;
      const m = Math.round(half / 14);
      for (let i = 0; i < m; i++) rim += ` q${half / m} ${-9 - (i % 2) * 6} ${(half * 2 - 4) / m} 0`;
      s += `<path d="${rim}" fill="none" stroke="#e6eeff" stroke-width="5" stroke-linecap="round" opacity=".85"/>`;
    }
    // гирлянда на ёлке
    const zig = [[112, 138, 188, 128], [78, 222, 222, 214], [50, 330, 250, 322], [30, 440, 270, 432]];
    const lc = ["#ffd36e", "#ff6b81", "#7cc7ff", "#ffb347", "#b58cff", "#fff1a8"];
    let k = 0, bulbs = "";
    for (const [x1, y1, x2, y2] of zig) {
      s += `<path d="M${x1} ${y1} Q150 ${y1 + 46} ${x2} ${y2}" fill="none" stroke="#2a1b12" stroke-width="1.6" opacity=".8"/>`;
      for (let i = 0; i < 6; i++) {
        const t = (i + .5) / 6, x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * 150 + t * t * x2, y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (y1 + 46) + t * t * y2;
        const c = lc[k++ % lc.length];
        bulbs += `<circle class="xb" cx="${x.toFixed(1)}" cy="${(y + 4).toFixed(1)}" r="3.4" fill="${c}" style="animation-delay:${(Math.random() * 3).toFixed(2)}s"/>`;
      }
    }
    s += bulbs;
    // шары
    const orn = [[128, 98, 8, "#e23b4e"], [172, 120, 7, "#f7c948"], [108, 190, 9, "#6c63ff"], [190, 205, 8, "#e23b4e"], [150, 232, 9, "#f7c948"],
      [76, 300, 10, "#f7c948"], [128, 318, 9, "#6c63ff"], [182, 302, 10, "#e23b4e"], [226, 322, 9, "#6c63ff"], [52, 410, 11, "#e23b4e"],
      [104, 425, 10, "#f7c948"], [156, 408, 11, "#6c63ff"], [206, 430, 10, "#e23b4e"], [250, 412, 9, "#f7c948"], [130, 370, 9, "#ff8fb1"], [196, 360, 8, "#7cc7ff"]];
    orn.forEach(([x, y, r, c], i) => {
      s += `<g class="xorn" style="transform-origin:${x}px ${y - r}px;animation-delay:${(i * .37 % 3).toFixed(2)}s"><line x1="${x}" y1="${y - r - 4}" x2="${x}" y2="${y - r}" stroke="#d9c27a" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .28}" fill="#fff" opacity=".7"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#000" stroke-opacity=".25"/></g>`;
    });
    // звезда
    s += `<circle class="xstar" cx="150" cy="30" r="40" fill="url(#xstar)"/><polygon points="150,6 157,24 176,24 161,36 167,55 150,43 133,55 139,36 124,24 143,24" fill="#ffd54a" stroke="#ffb300" stroke-width="2" stroke-linejoin="round"/>`;
    return `<svg viewBox="0 0 300 545" xmlns="${NS}" aria-hidden="true">${s}</svg>`;
  }

  function snowmanSVG() {
    return `<svg viewBox="0 0 230 330" xmlns="${NS}" aria-hidden="true"><defs>
      <radialGradient id="xsm" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#dfe6ff"/><stop offset="1" stop-color="#a8b4e8"/></radialGradient>
      <radialGradient id="xlan"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs>
      <ellipse cx="115" cy="318" rx="100" ry="12" fill="#000" opacity=".25"/>
      <circle cx="115" cy="244" r="72" fill="url(#xsm)"/><circle cx="115" cy="150" r="52" fill="url(#xsm)"/>
      <g stroke="#5a3b26" stroke-width="5" stroke-linecap="round" fill="none"><path d="M64 152 L16 118 M30 128 L22 104 M30 128 L12 132"/><path d="M166 152 L214 120 M200 129 L210 106 M200 129 L219 133"/></g>
      <circle cx="115" cy="86" r="40" fill="url(#xsm)"/>
      <path d="M72 104 Q70 36 115 28 Q160 36 158 104 Z" fill="#c8283d"/><path d="M74 96 Q115 80 156 96 L158 112 Q115 98 72 112 Z" fill="#f4f6ff"/>
      <path d="M92 70 Q115 56 138 70" fill="none" stroke="#e25565" stroke-width="3" opacity=".7"/><circle cx="115" cy="24" r="12" fill="#fff"/><circle cx="111" cy="20" r="4" fill="#fff" opacity=".7"/>
      <g class="xblink" style="transform-origin:115px 96px"><circle cx="100" cy="94" r="4.6" fill="#1b1730"/><circle cx="130" cy="94" r="4.6" fill="#1b1730"/><circle cx="101.5" cy="92.5" r="1.5" fill="#fff"/><circle cx="131.5" cy="92.5" r="1.5" fill="#fff"/></g>
      <circle cx="90" cy="108" r="7" fill="#ff8aa0" opacity=".45"/><circle cx="140" cy="108" r="7" fill="#ff8aa0" opacity=".45"/>
      <path d="M115 100 L152 108 L115 114 Z" fill="#f08a24"/><path d="M115 100 L152 108 L115 106 Z" fill="#ffb457"/>
      <g fill="#1b1730"><circle cx="96" cy="118" r="2"/><circle cx="103" cy="123" r="2"/><circle cx="115" cy="125" r="2"/><circle cx="127" cy="123" r="2"/><circle cx="134" cy="118" r="2"/></g>
      <path d="M72 126 Q115 150 158 126 L162 146 Q115 172 68 146 Z" fill="#c8283d"/><path d="M78 134 Q115 156 152 134" fill="none" stroke="#f4f6ff" stroke-width="3" stroke-dasharray="6 7" opacity=".8"/>
      <path d="M138 146 L156 150 L162 222 L138 226 Z" fill="#c8283d"/><path d="M140 176 L160 180 M140 200 L161 204" stroke="#f4f6ff" stroke-width="3" opacity=".8"/>
      <g fill="#1b1730"><circle cx="115" cy="196" r="5"/><circle cx="115" cy="226" r="5"/><circle cx="115" cy="256" r="5"/></g>
      <ellipse cx="86" cy="216" rx="18" ry="8" fill="#fff" opacity=".35" transform="rotate(-25 86 216)"/>
      <g transform="translate(196 262)"><circle class="xlan" r="46" fill="url(#xlan)"/><rect x="-10" y="-16" width="20" height="30" rx="3" fill="#3a2a22"/><rect x="-7" y="-12" width="14" height="22" rx="2" fill="#ffd98a"/><path d="M-9 -16 Q0 -30 9 -16" fill="none" stroke="#3a2a22" stroke-width="3"/><rect x="-11" y="12" width="22" height="5" rx="2" fill="#3a2a22"/></g></svg>`;
  }

  function giftsSVG(side) {
    const boxes = side === "l"
      ? [[12, 150, 76, 62, "#4b3fb5", "#e9c46a"], [86, 168, 64, 44, "#b0334a", "#f4f6ff"], [60, 100, 52, 50, "#2f6f8f", "#ffd6e0"]]
      : [[10, 160, 70, 52, "#2f6f8f", "#e9c46a"], [78, 130, 84, 82, "#b0334a", "#f4f6ff"], [166, 154, 66, 58, "#4b3fb5", "#ffcf6e"], [118, 70, 56, 60, "#3d8a5f", "#ffd6e0"], [60, 108, 44, 44, "#7a49b0", "#f4f6ff"]];
    let s = "";
    for (const [x, y, w, h, c, r] of boxes) {
      const cx = x + w / 2;
      s += `<g class="xgift"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="url(#xgs)"/>
        <rect x="${cx - 6}" y="${y}" width="12" height="${h}" fill="${r}"/><rect x="${x}" y="${y + h * .32}" width="${w}" height="9" fill="${r}" opacity=".92"/>
        <rect x="${x - 3}" y="${y - 8}" width="${w + 6}" height="12" rx="3" fill="${c}"/><rect x="${x - 3}" y="${y - 8}" width="${w + 6}" height="12" rx="3" fill="url(#xgs)"/><rect x="${cx - 6}" y="${y - 8}" width="12" height="12" fill="${r}"/>
        <path d="M${cx} ${y - 8} q-22 -26 -24 -8 q4 12 24 8 M${cx} ${y - 8} q22 -26 24 -8 q-4 12 -24 8" fill="${r}" stroke="#0003" stroke-width="1"/><circle cx="${cx}" cy="${y - 8}" r="4.5" fill="${r}" stroke="#0003"/>
        <path d="M${x - 3} ${y - 6} q${(w + 6) / 8} -8 ${(w + 6) / 4} -1 q${(w + 6) / 8} -8 ${(w + 6) / 4} -1 q${(w + 6) / 8} -8 ${(w + 6) / 4} -1 q${(w + 6) / 8} -8 ${(w + 6) / 4} -1 l0 5 l${-(w + 6)} 0 Z" fill="#eef3ff" opacity=".92"/></g>`;
    }
    return `<svg viewBox="0 0 ${side === "l" ? 170 : 250} 220" xmlns="${NS}" aria-hidden="true"><defs><linearGradient id="xgs" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient></defs>${s}</svg>`;
  }

  function windowSVG() {
    let pines = "";
    [[40, 250, 1], [92, 262, .8], [168, 252, 1.1], [214, 268, .75], [130, 270, .9]].forEach(([x, y, sc]) => {
      pines += `<g transform="translate(${x} ${y}) scale(${sc})"><path d="M0 -70 L-20 -30 L-9 -30 L-28 6 L-12 6 L-34 44 L34 44 L12 6 L28 6 L9 -30 L20 -30 Z" fill="#0b2433"/><path d="M0 -70 L-9 -48 Q0 -42 9 -48 Z M-20 -30 L-14 -22 Q-9 -26 -6 -30 Z" fill="#dfe9ff" opacity=".85"/></g>`;
    });
    let stars = ""; for (let i = 0; i < 26; i++) stars += `<circle cx="${rnd(14, 244).toFixed(0)}" cy="${rnd(14, 170).toFixed(0)}" r="${rnd(.5, 1.5).toFixed(1)}" fill="#fff" opacity="${rnd(.35, .9).toFixed(2)}"/>`;
    return `<svg viewBox="0 0 258 372" xmlns="${NS}" aria-hidden="true"><defs><linearGradient id="xwp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0e33"/><stop offset=".6" stop-color="#242a78"/><stop offset="1" stop-color="#3a3f94"/></linearGradient>
      <radialGradient id="xmoon"><stop offset="0" stop-color="#fffbe6"/><stop offset=".5" stop-color="#e7ecff" stop-opacity=".9"/><stop offset="1" stop-color="#bcc8ff" stop-opacity="0"/></radialGradient></defs>
      <rect x="2" y="2" width="254" height="340" rx="10" fill="#241831"/><rect x="14" y="14" width="230" height="316" rx="4" fill="url(#xwp)"/>
      <circle cx="176" cy="66" r="46" fill="url(#xmoon)" opacity=".7"/><circle cx="176" cy="66" r="17" fill="#fffbe9"/>${stars}
      <path d="M14 270 Q70 244 130 262 T244 258 L244 330 L14 330 Z" fill="#cfd9ff" opacity=".9"/>${pines}
      <path d="M14 296 Q70 280 130 292 T244 288 L244 330 L14 330 Z" fill="#eef3ff"/>
      <rect x="123" y="14" width="12" height="316" fill="#241831"/><rect x="14" y="166" width="230" height="12" fill="#241831"/>
      <rect x="-4" y="338" width="266" height="22" rx="5" fill="#2e2038"/><path d="M-4 342 q20 -14 40 -4 q20 -14 40 -4 q20 -14 40 -4 q20 -14 40 -4 q20 -14 40 -4 q20 -14 40 -4 q16 -10 30 0 l0 12 l-270 0 Z" fill="#eef3ff"/></svg>`;
  }

  function hollySVG() {
    return `<svg viewBox="0 0 90 70" xmlns="${NS}" aria-hidden="true"><g stroke="#0b3a26" stroke-width="1.4"><path d="M8 52 Q30 30 56 40 Q38 56 8 52Z" fill="#1f7a4a"/><path d="M20 34 Q48 12 74 28 Q50 46 20 34Z" fill="#2a9a5c"/><path d="M30 58 Q56 44 84 54 Q60 70 30 58Z" fill="#17653d"/></g>
      <g fill="#d62f45" stroke="#7a1020" stroke-width=".8"><circle cx="44" cy="40" r="5"/><circle cx="53" cy="44" r="5"/><circle cx="48" cy="33" r="4.5"/></g><g fill="#fff" opacity=".7"><circle cx="42.5" cy="38.5" r="1.4"/><circle cx="51.5" cy="42.5" r="1.4"/></g>
      <path d="M10 50 L2 62 L14 58 L16 68 L22 54 Z" fill="#c8283d"/><path d="M26 52 L34 66 L38 54Z" fill="#c8283d"/><circle cx="20" cy="50" r="5" fill="#e33b52"/></svg>`;
  }
  function hatSVG() {
    return `<svg viewBox="0 0 70 58" xmlns="${NS}" aria-hidden="true"><path d="M8 46 Q14 8 44 8 Q60 10 64 34 Q40 22 8 46Z" fill="#d1283e"/><path d="M8 46 Q40 22 64 34 L66 46 Q36 36 6 52Z" fill="#f6f8ff"/><circle cx="62" cy="30" r="8" fill="#fff"/><path d="M22 18 Q36 10 48 16" stroke="#ff7b8e" stroke-width="2.5" fill="none" opacity=".6"/></svg>`;
  }

  // ---------- Гирлянда сверху ----------
  function buildGarland() {
    const g = bg.querySelector(".x-garland"); if (!g) return;
    const w = innerWidth, seg = Math.max(160, Math.round(w / Math.round(w / 230))), cols = ["#ffd36e", "#ffb347", "#ff6b6b", "#ffe9a8", "#8be9fd", "#ff9ecd", "#ffcf6e"];
    let defs = cols.map((c, i) => `<radialGradient id="xg${i}"><stop offset="0" stop-color="${c}" stop-opacity=".95"/><stop offset=".35" stop-color="${c}" stop-opacity=".45"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join("");
    let wire = "", lamps = "", i = 0;
    for (let x0 = -10; x0 < w + seg; x0 += seg) {
      const x1 = x0 + seg, y = 6, sag = 30 + (i % 2) * 8;
      wire += `<path d="M${x0} ${y} Q${(x0 + x1) / 2} ${y + sag * 2} ${x1} ${y}" fill="none" stroke="#10211a" stroke-width="2"/>`;
      const n = Math.max(4, Math.round(seg / 36));
      for (let j = 1; j < n; j++) {
        const t = j / n, bx = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1, by = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * (y + sag * 2) + t * t * y;
        const k = (i * 7 + j * 3) % cols.length, d = (Math.random() * 3.2).toFixed(2);
        lamps += `<g class="xl" style="animation-delay:${d}s;animation-duration:${(2 + Math.random() * 2).toFixed(1)}s"><circle cx="${bx.toFixed(1)}" cy="${(by + 12).toFixed(1)}" r="15" fill="url(#xg${k})"/><rect x="${(bx - 2.5).toFixed(1)}" y="${(by).toFixed(1)}" width="5" height="5" fill="#1d2a24"/><ellipse cx="${bx.toFixed(1)}" cy="${(by + 11).toFixed(1)}" rx="4" ry="6.2" fill="${cols[k]}"/><ellipse cx="${(bx - 1.2).toFixed(1)}" cy="${(by + 9).toFixed(1)}" rx="1.1" ry="2" fill="#fff" opacity=".75"/></g>`;
      }
      i++;
    }
    g.innerHTML = `<svg width="${w}" height="96" xmlns="${NS}" aria-hidden="true"><defs>${defs}</defs>${wire}${lamps}</svg>`;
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
    buildGarland(); if (!flakes.length || Math.abs(flakes.length - W * H / 11000) > 40) seedFlakes();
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
    bg.innerHTML = `<div class="x-glow x-glow-a"></div><div class="x-glow x-glow-b"></div><div class="x-window">${windowSVG()}</div><div class="x-tree">${treeSVG()}</div>
      <div class="x-snowman">${snowmanSVG()}</div><div class="x-gifts x-gifts-l">${giftsSVG("l")}</div><div class="x-gifts x-gifts-r">${giftsSVG("r")}</div>
      <div class="x-twinkles"></div><canvas class="x-snow"></canvas><div class="x-garland"></div>`;
    document.body.prepend(bg);
    const tw = bg.querySelector(".x-twinkles");
    for (let i = 0; i < 26; i++) { const s = document.createElement("i"); s.style.cssText = `left:${rnd(0, 100).toFixed(1)}%;top:${rnd(4, 92).toFixed(1)}%;--s:${rnd(6, 14).toFixed(0)}px;animation-delay:${rnd(0, 6).toFixed(1)}s;animation-duration:${rnd(3, 7).toFixed(1)}s`; tw.appendChild(s); }
    snowCv = bg.querySelector(".x-snow"); sctx = snowCv.getContext("2d");
    fxCv = document.createElement("canvas"); fxCv.id = "xmasFx"; document.body.appendChild(fxCv); fctx = fxCv.getContext("2d");
    makeSprites(); resize(); addEventListener("resize", resize);
    // украшения интерфейса
    const h1 = document.querySelector("#view-train h1"); if (h1 && !h1.querySelector(".x-hat")) { const h = document.createElement("span"); h.className = "x-hat"; h.innerHTML = hatSVG(); h1.appendChild(h); }
    const pc = document.getElementById("practiceCard"); if (pc && !pc.querySelector(".x-holly")) { const h = document.createElement("span"); h.className = "x-holly"; h.innerHTML = hollySVG(); pc.appendChild(h); }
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
