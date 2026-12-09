// ===== Профиль: аватар, баннер, рамки, квесты и статистика =====
const Profile = (() => {
  const $p = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  const P = () => data.profile || (data.profile = {});
  const curFrame = () => { const f = P().frame; return f === undefined ? "thorns" : f; };
  
  const ensure = () => { data.frames = data.frames || {}; data.banners = data.banners || {}; data.quests = data.quests || {}; data.flags = data.flags || {}; data.flags.sounds = data.flags.sounds || {}; };

  // ---------- рамки (SVG, viewBox -64..64; аватар занимает круг радиусом 48; анимация через SMIL) ----------
  let UID = 0;
  const n1 = (n) => Math.round(n * 10) / 10;
  const pt = (r, deg) => { const a = deg * Math.PI / 180; return [n1(Math.cos(a) * r), n1(Math.sin(a) * r)]; };
  const arc = (r, a0, a1) => { const [x0, y0] = pt(r, a0), [x1, y1] = pt(r, a1); return `M${x0} ${y0}A${r} ${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} 1 ${x1} ${y1}`; };
  const glowS = (c, r = 3) => `style="filter:drop-shadow(0 0 ${r}px ${c})"`;
  const spin = (sec, dir = 1) => `<animateTransform attributeName="transform" type="rotate" from="0" to="${360 * dir}" dur="${sec}s" repeatCount="indefinite"/>`;
  const blink = (vals, dur, begin = 0) => `<animate attributeName="opacity" values="${vals}" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>`;
  const spark = (x, y, s, c, begin = 0, dur = 2.4) => `<g transform="translate(${x} ${y})"><path d="M0 -${s}Q.7 -.7 ${s} 0Q.7 .7 0 ${s}Q-.7 .7 -${s} 0Q-.7 -.7 0 -${s}z" fill="${c}" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="scale" values=".3;1;.3" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/></path></g>`;
  const flake = (x, y, s, c, op = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${c}" stroke-width="1.1" stroke-linecap="round" fill="none" opacity="${op}">${[0, 60, 120].map(a => `<path transform="rotate(${a})" d="M0 -6V6M0 -3.6l-2.2 -1.7M0 -3.6l2.2 -1.7M0 3.6l-2.2 1.7M0 3.6l2.2 1.7"/>`).join("")}</g>`;
  const around = (n, r, fn, off = -90) => Array.from({length: n}, (_, i) => { const d = off + i * 360 / n, [x, y] = pt(r, d); return fn(x, y, d, i); }).join("");
  const star5 = (R, r) => Array.from({length: 10}, (_, i) => { const [x, y] = pt(i % 2 ? r : R, -90 + i * 36); return x + "," + y; }).join(" ");
  const lin = (id, c0, c1, c2) => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c0}"/>${c2 ? `<stop offset=".5" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/>` : `<stop offset="1" stop-color="${c1}"/>`}</linearGradient>`;

  const FRAMES = {
    thorns: {name: "Шипы SNEIS", how: "Есть у всех", svg: (u) => {
      let t = ""; for (let i = 0; i < 18; i++) { const L = i % 2 ? 9 : 15, [x, y] = pt(50, i * 20 - 90); t += `<path transform="translate(${x} ${y}) rotate(${i * 20 + 14})" d="M-3.4 0Q-.8 ${-L * .55} 2.4 ${-L}Q2.7 ${-L * .4} 3.4 0z" fill="url(#th${u})"/>`; }
      return `<defs>${lin("th" + u, "#e6d0ff", "#7a3cf0")}</defs>` +
        `<circle r="51" fill="none" stroke="#8f4dff" stroke-width="7" opacity=".25">${blink(".15;.45;.15", 3)}</circle>` +
        `<circle r="50" fill="none" stroke="#1c0b36" stroke-width="4.6"/><circle r="50" fill="none" stroke="#b57cff" stroke-width="1.3" ${glowS("#8f4dff", 3)}/>` +
        `<g ${glowS("#a066ff", 3)}>${t}</g>` +
        `<circle r="58" fill="none" stroke="#c9a2ff" stroke-width="1.4" stroke-dasharray="1.5 7" opacity=".55"><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="30s" repeatCount="indefinite"/></circle>`;
    }},
    snow: {name: "Метель", how: "Квест «Снежный старт»", svg: () =>
      `<circle r="52" fill="none" stroke="#bfe6ff" stroke-width="6" opacity=".18">${blink(".1;.3;.1", 3.4)}</circle>` +
      `<circle r="50" fill="none" stroke="#e4f6ff" stroke-width="2.2" ${glowS("#7fd0ff", 4)}/><circle r="47" fill="none" stroke="#cfeeff" stroke-width="1" opacity=".4"/>` +
      around(8, 56, (x, y, d, i) => flake(x, y, i % 2 ? .8 : 1.15, "#ffffff", .95), -80) +
      `<g>${spin(40)}${around(12, 59, (x, y, d, i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1 : 1.5}" fill="#dff4ff" opacity=".3">${blink(".1;1;.1", 2.2, i * .3)}</circle>`)}</g>` +
      spark(-30, -44, 4, "#fff", .2) + spark(36, -38, 3.4, "#cfeeff", 1.1) + spark(0, 56, 3.6, "#fff", 1.8)},
    lights: {name: "Гирлянда", how: "Квест «Огни гирлянды»", svg: () => {
      const col = ["#ff4b5c", "#ffd45a", "#4bb3ff", "#5dffa0"], rr = (a) => 51 + 3 * Math.sin(a * Math.PI / 180 * 9);
      let w = "M"; for (let a = 0; a <= 360; a += 4) { const [x, y] = pt(rr(a), a); w += (a ? "L" : "") + x + " " + y; }
      return `<path d="${w}Z" fill="none" stroke="#0e3a24" stroke-width="2.4"/><path d="${w}Z" fill="none" stroke="#2f9d5c" stroke-width="1"/>` +
        around(16, 0, (x, y, d, i) => { const a = d + 90, [bx, by] = pt(rr(a), a), c = col[i % 4]; return `<g transform="translate(${bx} ${by}) rotate(${a + 90}) scale(1.3)"><g>${blink("1;.3;1", 1.8, (i % 2) * .9)}<circle cy="-5.5" r="6.4" fill="${c}" opacity=".28"/><g ${glowS(c, 2)}><rect x="-1.5" y="-2.4" width="3" height="2.6" rx=".6" fill="#2d2f36"/><ellipse cy="-5.8" rx="2.9" ry="4.1" fill="${c}"/><ellipse cx="-.9" cy="-7" rx=".8" ry="1.4" fill="#fff" opacity=".7"/></g></g></g>`; }, 0);
    }},
    baubles: {name: "Ёлочные шары", how: "Квест «Ёлочные шары»", svg: (u) => {
      const cols = [["#ff8a98", "#e63950", "#7a1020"], ["#9cc8ff", "#3b82f6", "#143a82"], ["#fff0b0", "#e8b94a", "#8a5c12"], ["#9ff0c0", "#2fae6a", "#0d5a30"]];
      const defs = cols.map((c, k) => `<radialGradient id="bb${u}${k}" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="${c[0]}"/><stop offset=".55" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient>`).join("");
      return `<defs>${defs}</defs><circle r="50" fill="none" stroke="#f2c35a" stroke-width="2.8" stroke-dasharray="3 2" ${glowS("#f2c35a", 3)}/><circle r="50" fill="none" stroke="#fff2b8" stroke-width=".8" opacity=".7"/>` +
        around(8, 51, (x, y, d, i) => { const R = i % 3 === 0 ? 6.4 : 5.2, k = i % 4; return `<g transform="translate(${x} ${y}) rotate(${d + 90})"><g><animateTransform attributeName="transform" type="rotate" values="-6;6;-6" dur="${3 + (i % 3) * .5}s" begin="${i * .3}s" repeatCount="indefinite"/><rect x="-1.6" y="${-3.6}" width="3.2" height="3" rx=".6" fill="#e8c872"/><circle cy="${-3.8 - R}" r="${R}" fill="url(#bb${u}${k})" ${glowS(cols[k][1], 2)}/><path d="M${-R + .6} ${-3.8 - R + 1}Q0 ${-3.8 - R + 3.2} ${R - .6} ${-3.8 - R + 1}" fill="none" stroke="#f6e3a0" stroke-width=".9" opacity=".8"/><ellipse cx="${-R * .35}" cy="${-3.8 - R * 1.35}" rx="1.5" ry="1" fill="#fff" opacity=".75"/></g></g>`; }, -80) +
        spark(0, -58, 4, "#fff6c8", 0) + spark(-44, 38, 3.4, "#fff6c8", 1.2) + spark(44, 36, 3.4, "#fff6c8", 2);
    }},
    wreath: {name: "Новогодний венок", how: "Квест «Новогодняя ночь»", svg: () => {
      let l = ""; const sh = ["#175a30", "#1f6b3a", "#2c8a4a"], sh2 = ["#2f9a52", "#3aa15c", "#46b56a"];
      l += around(40, 50, (x, y, d, i) => `<ellipse rx="10" ry="4.6" transform="translate(${x} ${y}) rotate(${d + 90 + (i % 2 ? 32 : -32)})" fill="${sh[i % 3]}"/>`, 0);
      l += around(36, 53, (x, y, d, i) => `<ellipse rx="8" ry="3.4" transform="translate(${x} ${y}) rotate(${d + 90 + (i % 2 ? -34 : 34)})" fill="${sh2[i % 3]}"/><path d="M0 0" />`, 6);
      const berries = around(9, 51, (x, y, d, i) => `<g transform="translate(${x} ${y})"><circle cx="-2" cy="1" r="2.6" fill="#e63950"/><circle cx="2.2" cy="1.4" r="2.6" fill="#d12a42"/><circle cx="0" cy="-2" r="2.6" fill="#ee4a60"/><circle cx="-.8" cy="-2.8" r=".8" fill="#fff" opacity=".8"/></g>`, 20);
      const lights = around(8, 54, (x, y, d, i) => `<g>${blink("1;.35;1", 1.6, (i % 2) * .8)}<circle cx="${x}" cy="${y}" r="4.2" fill="#ffd45a" opacity=".3"/><circle cx="${x}" cy="${y}" r="1.7" fill="#fff3b0" ${glowS("#ffcf4a", 2)}/></g>`, 10);
      const bow = `<g transform="translate(0 -52)"><path d="M0 0C-6 -10 -19 -9 -17 0C-15 8 -5 5 0 0z" fill="#d92f45" stroke="#8e1426" stroke-width=".8"/><path d="M0 0C6 -10 19 -9 17 0C15 8 5 5 0 0z" fill="#d92f45" stroke="#8e1426" stroke-width=".8"/><path d="M-2 2L-9 15L-4.5 12.5L-1 16z" fill="#b8213a"/><path d="M2 2L9 15L4.5 12.5L1 16z" fill="#b8213a"/><circle r="3.6" fill="#ee4a60" stroke="#8e1426" stroke-width=".8"/></g>`;
      return l + berries + lights + bow;
    }},
    star: {name: "Рождественская звезда", how: "Квест «Мастер зимы»", svg: (u) =>
      `<defs>${lin("st" + u, "#fff6c0", "#f0b93a", "#b87a14")}</defs><circle r="51" fill="none" stroke="#ffd45a" stroke-width="7" opacity=".2">${blink(".12;.38;.12", 2.6)}</circle>` +
      `<circle r="50" fill="none" stroke="url(#st${u})" stroke-width="3" ${glowS("#ffcf4a", 4)}/><circle r="47" fill="none" stroke="#ffe9a0" stroke-width=".7" opacity=".5"/>` +
      `<g transform="translate(0 -55)"><g>${`<animateTransform attributeName="transform" type="scale" values="1;1.14;1" dur="2.6s" repeatCount="indefinite"/>`}${around(8, 0, () => "")}${Array.from({length: 8}, (_, i) => { const [a, b] = pt(11, i * 45), [c, d] = pt(17, i * 45); return `<path d="M${a} ${b}L${c} ${d}" stroke="#fff3b0" stroke-width="1" stroke-linecap="round" opacity=".7"/>`; }).join("")}<polygon points="${star5(10, 4.4)}" fill="url(#st${u})" stroke="#fff6c8" stroke-width=".8" stroke-linejoin="round" ${glowS("#ffd45a", 4)}/></g></g>` +
      `<g>${spin(32)}${around(7, 58, (x, y, d, i) => `<circle cx="${x}" cy="${y}" r="1.2" fill="#ffe08a" opacity=".8">${blink(".2;1;.2", 2, i * .35)}</circle>`)}</g>` +
      spark(-40, -30, 4, "#fff", .3) + spark(42, -26, 3.6, "#ffe9a0", 1.2) + spark(-46, 24, 3.4, "#ffe9a0", 2) + spark(40, 42, 4, "#fff", .8)},
    beta: {name: "Бета-тестер", how: "Квест «Первопроходец»", svg: () =>
      `<circle r="50" fill="none" stroke="#0f3d28" stroke-width="4.4"/><circle r="50" fill="none" stroke="#35e08a" stroke-width="1.4" ${glowS("#35e08a", 3)} opacity=".9"/>` +
      `<g ${glowS("#35e08a", 3)}>${spin(3.6)}${[[-72, -50, .12], [-50, -28, .25], [-28, -10, .5], [-10, 0, .95]].map(([a, b, o]) => `<path d="${arc(50, a, b)}" fill="none" stroke="#35e08a" stroke-width="4" opacity="${o}"/>`).join("")}<circle cx="50" cy="0" r="2.8" fill="#c8ffe0"/></g>` +
      `<circle r="57" fill="none" stroke="#35e08a" stroke-width="1.4" stroke-dasharray="1.5 4.5" opacity=".5"><animateTransform attributeName="transform" type="rotate" from="360" to="0" dur="25s" repeatCount="indefinite"/></circle>` +
      [45, 135, 225, 315].map(a => `<path d="${arc(55, a - 9, a + 9)}" fill="none" stroke="#7dffbc" stroke-width="2" stroke-linecap="round" opacity=".8"/>`).join("") +
      `<g transform="translate(0 -57)" ${glowS("#35e08a", 2)}><rect x="-12" y="-5.6" width="24" height="11" rx="3" fill="#06180f" stroke="#35e08a" stroke-width="1.2"/><text y="2.6" text-anchor="middle" font-size="7.4" font-weight="800" fill="#7dffbc" font-family="Segoe UI,Arial,sans-serif" letter-spacing=".5">BETA</text></g>`},
    clock: {name: "Хронометр", how: "Квест «Минутный забег»", svg: () =>
      `<circle r="52" fill="none" stroke="#ff6a1a" stroke-width="6" opacity=".2">${blink(".12;.34;.12", 2.4)}</circle>` +
      `<circle r="50" fill="none" stroke="#ffb13a" stroke-width="3.2" ${glowS("#ff8a1f", 5)}/><path d="${arc(50, 195, 290)}" fill="none" stroke="#fff0c8" stroke-width="1.5" stroke-linecap="round" opacity=".9"/>` +
      Array.from({length: 60}, (_, i) => { const L = i % 5 ? 2.6 : 5.4, [x0, y0] = pt(55, i * 6 - 90), [x1, y1] = pt(55 + L, i * 6 - 90); return `<path d="M${x0} ${y0}L${x1} ${y1}" stroke="${i % 5 ? "#c98a2b" : "#ffd27a"}" stroke-width="${i % 5 ? .9 : 1.7}" stroke-linecap="round"/>`; }).join("") +
      `<g ${glowS("#ff7a2a", 3)}>${spin(6)}${[[-70, -45, .12], [-45, -22, .3], [-22, -6, .6]].map(([a, b, o]) => `<path d="${arc(50, a, b)}" fill="none" stroke="#ffcf6a" stroke-width="5" opacity="${o}"/>`).join("")}<path d="M46 0L61 0" stroke="#ff5a1f" stroke-width="2.2" stroke-linecap="round"/><circle cx="61" r="2" fill="#ffe0a0"/></g>`},
    polyglot: {name: "Полиглот", how: "Квест «Полиглот»", svg: () =>
      `<circle r="46.6" fill="none" stroke="#fff" stroke-width="1" opacity=".15"/>` +
      `<g>${spin(14)}<path d="${arc(50, 90, 270)}" fill="none" stroke="#ff5b8a" stroke-width="9" opacity=".2"/><path d="${arc(50, -90, 90)}" fill="none" stroke="#4aa8ff" stroke-width="9" opacity=".2"/><path d="${arc(50, 90, 270)}" fill="none" stroke="#ff5b8a" stroke-width="3.6" stroke-linecap="round" ${glowS("#ff3d7a", 4)}/><path d="${arc(50, -90, 90)}" fill="none" stroke="#4aa8ff" stroke-width="3.6" stroke-linecap="round" ${glowS("#2f8cff", 4)}/><circle cx="0" cy="50" r="2.6" fill="#fff0f6"/><circle cx="0" cy="-50" r="2.6" fill="#eaf4ff"/></g>` +
      `<g transform="translate(-40 -40)"><circle r="7" fill="#1b1d25" stroke="#ff5b8a" stroke-width="1.6" ${glowS("#ff3d7a", 2)}/><text y="3.4" text-anchor="middle" font-size="9" font-weight="800" fill="#ff9ab8" font-family="Segoe UI,Arial,sans-serif">Я</text></g>` +
      `<g transform="translate(40 -40)"><circle r="7" fill="#1b1d25" stroke="#4aa8ff" stroke-width="1.6" ${glowS("#2f8cff", 2)}/><text y="3.4" text-anchor="middle" font-size="9" font-weight="800" fill="#9cceff" font-family="Segoe UI,Arial,sans-serif">A</text></g>`},
    waves: {name: "Звуковая волна", how: "Квест «Звукорежиссёр»", svg: () =>
      `<circle r="47.4" fill="none" stroke="#8f7bff" stroke-width="1" opacity=".5"/><g ${glowS("rgba(120,220,255,.7)", 3)}>` +
      Array.from({length: 40}, (_, i) => { const a = i * 9, h = (k) => n1(3.5 + Math.abs(Math.sin(i * 1.7 + k) * 5.5 + Math.cos(i * .6 + k * 2) * 4)), v = [h(0), h(1.3), h(2.6), h(0)], c = `hsl(${Math.round(190 + 130 * Math.abs(Math.sin(i / 40 * Math.PI)))} 90% 62%)`; return `<rect transform="rotate(${a})" x="49" y="-1.1" width="${v[0]}" height="2.2" rx="1.1" fill="${c}"><animate attributeName="width" values="${v.join(";")}" dur="${(1.1 + (i % 5) * .17).toFixed(2)}s" repeatCount="indefinite"/></rect>`; }).join("") + `</g>`},
    golden: {name: "Золотой тестер", how: "Квест «Золотой тестер»", svg: (u) => {
      const hx = (R) => Array.from({length: 6}, (_, i) => pt(R, -90 + i * 60).join(",")).join(" "), path = "M" + Array.from({length: 6}, (_, i) => pt(57, -90 + i * 60).join(" ")).join("L") + "Z";
      return `<defs>${lin("gd" + u, "#fff1b0", "#d6a13a", "#8a5a12")}</defs><polygon points="${hx(57)}" fill="none" stroke="#ffd45a" stroke-width="10" stroke-linejoin="round" opacity=".2">${blink(".12;.38;.12", 2.8)}</polygon>` +
        `<polygon points="${hx(57)}" fill="none" stroke="url(#gd${u})" stroke-width="5" stroke-linejoin="round" ${glowS("#ffcf4a", 3)}/><polygon points="${hx(54.6)}" fill="none" stroke="#5a3a08" stroke-width="1" opacity=".8"/><polygon points="${hx(59.2)}" fill="none" stroke="#fff0b0" stroke-width=".8" opacity=".7" stroke-linejoin="round"/>` +
        around(6, 57, (x, y) => `<circle cx="${x}" cy="${y}" r="2.7" fill="#fff6c8" stroke="#a8741a" stroke-width="1" ${glowS("#ffd45a", 2)}/>`) +
        `<g><animateMotion dur="5s" repeatCount="indefinite" path="${path}"/>${spark(0, 0, 6, "#fff", 0, 1.6)}</g>` + spark(-48, -34, 3.6, "#fff6c8", .4) + spark(50, 30, 3.6, "#fff6c8", 1.6);
    }},
    brush: {name: "Радужное кольцо", how: "Квест «Свой стиль»", svg: () =>
      `<g ${glowS("rgba(255,255,255,.4)", 4)}>${spin(8)}${Array.from({length: 72}, (_, i) => `<path d="${arc(50, i * 5, i * 5 + 5.8)}" fill="none" stroke="hsl(${i * 5} 90% 62%)" stroke-width="4"/>`).join("")}</g>` +
      `<circle r="46" fill="none" stroke="#fff" stroke-width="1" opacity=".14"/><circle r="57" fill="none" stroke="#fff" stroke-width="1.2" stroke-dasharray="1 7" opacity=".6"><animateTransform attributeName="transform" type="rotate" from="360" to="0" dur="12s" repeatCount="indefinite"/></circle>` +
      spark(-42, -36, 3.6, "#fff", .2) + spark(44, 34, 3.6, "#fff", 1.4) + spark(-6, 58, 3, "#fff", 2.2)}
  };
  const frameSVG = (id) => FRAMES[id] ? `<svg class="av-frame" viewBox="-64 -64 128 128" aria-hidden="true"><g transform="scale(.85)">${FRAMES[id].svg(++UID)}</g></svg>` : "";

  // ---------- баннеры (SVG 1200x300) ----------
  function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  const svgURI = (body, defs = "") => "url('data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMid slice"><defs>${defs}</defs>${body}</svg>`) + "')";
  const blur = (id, n) => `<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${n}"/></filter>`;
  const BANNERS = {
    rain: {name: "Ночной дождь", how: "Есть у всех", make: () => { const r = rng(7); let b = ""; for (let i = 0; i < 16; i++) b += `<circle cx="${r() * 1200}" cy="${r() * 300}" r="${18 + r() * 40}" fill="${["#7fd4ff", "#ffd9a0", "#ffffff"][i % 3]}" opacity="${.08 + r() * .14}" filter="url(#b)"/>`; for (let i = 0; i < 90; i++) { const x = r() * 1200, y = r() * 300; b += `<path d="M${x} ${y}l-6 26" stroke="#bfe6ff" stroke-width="1" opacity="${.05 + r() * .12}"/>`; } return svgURI(`<rect width="1200" height="300" fill="url(#g)"/>${b}`, `<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#07131b"/><stop offset="1" stop-color="#10303a"/></linearGradient>${blur("b", 14)}`); }},
  };
  const bannerCache = {};
  const bannerCSS = (id) => bannerCache[id] || (bannerCache[id] = (BANNERS[id] || BANNERS.rain).make());

  const DEFAULT_AVATAR = "url('data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#2b2f3a"/><circle cx="50" cy="38" r="17" fill="#8d96a8"/><path d="M16 92c4-22 18-32 34-32s30 10 34 32z" fill="#8d96a8"/></svg>') + "')";

  // ---------- квесты ----------
  const NY = {start: "2026-12-08", end: "2027-01-10"};
  const inNY = (k) => k >= NY.start && k <= NY.end;
  const done = (k) => !!(data.goalDays && data.goalDays[k]) || !!(data.restored && data.restored[k]);
  const nyKeys = () => Object.keys(Object.assign({}, data.days, data.goalDays)).filter(inNY);
  function nyRun() {
    let best = 0, run = 0; const d = new Date(NY.start + "T12:00:00"), end = new Date(Math.min(Date.now(), new Date(NY.end + "T12:00:00")));
    for (; d <= end; d.setDate(d.getDate() + 1)) { if (done(d.toLocaleDateString("sv-SE"))) { run++; best = Math.max(best, run); } else run = 0; }
    return best;
  }
  const logged = () => typeof Online !== "undefined" && Online.isLogged();
  const QUESTS = [
    {id: "ny_snow", theme: "ny", icon: "❄️", title: "Снежный старт", desc: "Выполни цель дня 3 раза", goal: 3, cur: () => nyKeys().filter(done).length, frame: "snow"},
    {id: "ny_lights", theme: "ny", icon: "🎄", title: "Огни гирлянды", desc: "Выполняй цель дня 7 дней подряд", goal: 7, cur: () => nyRun(), frame: "lights"},
    {id: "ny_words", theme: "ny", icon: "🎁", title: "Ёлочные шары", desc: "Напечатай 1000 слов за марафон", goal: 1000, cur: () => Math.floor(nyKeys().reduce((s, k) => s + ((data.days[k] || {}).chars || 0), 0) / 5), frame: "baubles"},
    {id: "ny_eve", theme: "ny", icon: "🎆", title: "Новогодняя ночь", desc: "Выполни цель дня 31 декабря или 1 января", goal: 1, cur: () => (done("2026-12-31") || done("2027-01-01")) ? 1 : 0, frame: "wreath"},
    {id: "ny_all", theme: "ny", icon: "☃️", title: "Мастер зимы", desc: "Выполни все четыре новогодних квеста", goal: 4, cur: () => ["ny_snow", "ny_lights", "ny_words", "ny_eve"].filter(id => data.quests[id]).length, frame: "star"},
    {id: "beta_start", theme: "beta", icon: "🚀", title: "Первопроходец", desc: "Создай аккаунт и войди в него", goal: 1, cur: () => logged() ? 1 : 0, frame: "beta"},
    {id: "beta_run", theme: "beta", icon: "⏱️", title: "Минутный забег", desc: "Пройди режим «На время — 1 минута»", goal: 1, cur: () => data.totals.timed || 0, frame: "clock"},
    {id: "beta_en", theme: "beta", icon: "🔤", title: "Полиглот", desc: "Сделай 3 упражнения на английской раскладке", goal: 3, cur: () => data.totals.enEx || 0, frame: "polyglot"},
    {id: "beta_sound", theme: "beta", icon: "🎧", title: "Звукорежиссёр", desc: "Попробуй 4 разных звука нажатия клавиш", goal: 4, cur: () => Object.keys(data.flags.sounds || {}).length, frame: "waves"},
    {id: "beta_profile", theme: "beta", icon: "🎨", title: "Свой стиль", desc: "Поставь свой аватар и свой баннер", goal: 2, cur: () => (P().avatar ? 1 : 0) + (P().banner ? 1 : 0), frame: "brush"},
    {id: "beta_all", theme: "beta", icon: "🏆", title: "Золотой тестер", desc: "Выполни все квесты бета-теста", goal: 5, cur: () => ["beta_start", "beta_run", "beta_en", "beta_sound", "beta_profile"].filter(id => data.quests[id]).length, frame: "golden"}
  ];
  const THEMES = {ny: {title: "Новогодний марафон", sub: "С 8 декабря 2026 по 10 января 2027"}, beta: {title: "Бета-тест приложения", sub: "Помогаешь нам делать SNEIS лучше"}};
  const owned = (id) => id === "thorns" || !!data.frames[id];
  
  function check() {
    ensure(); let changed = false;
    for (let pass = 0; pass < 2; pass++) for (const q of QUESTS) {
      if (data.quests[q.id]) continue;
      let cur = 0; try { cur = q.cur(); } catch (e) {}
      if (cur >= q.goal) {
        data.quests[q.id] = Date.now(); changed = true;
        if (q.frame) data.frames[q.frame] = Date.now();
        if (q.banner) data.banners[q.banner] = Date.now();
        const what = q.frame ? "рамка «" + FRAMES[q.frame].name + "»" : "баннер";
        toast("Квест выполнен: " + q.title + ". Получена " + what);
      }
    }
    if (changed) { saveData(); if (typeof Online !== "undefined") Online.schedulePush(); if (currentView === "profile") render(); }
    return changed;
  }

  // ---------- картинки с компьютера ----------
  function loadImage(file) {
    return new Promise((res, rej) => { const fr = new FileReader(); fr.onerror = () => rej(new Error("read")); fr.onload = () => { const img = new Image(); img.onload = () => res(img); img.onerror = () => rej(new Error("bad")); img.src = fr.result; }; fr.readAsDataURL(file); });
  }
  async function fitImage(file, w, h, type) {
    const img = await loadImage(file), c = document.createElement("canvas"); c.width = w; c.height = h;
    const k = Math.max(w / img.width, h / img.height), sw = w / k, sh = h / k, g = c.getContext("2d");
    g.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, 0, 0, w, h);
    return c.toDataURL(type, 0.85);
  }
  function pick(cb) { const i = document.createElement("input"); i.type = "file"; i.accept = "image/*"; i.onchange = () => { if (i.files[0]) cb(i.files[0]); }; i.click(); }
  async function setImage(kind, file) {
    try {
      P()[kind] = kind === "avatar" ? await fitImage(file, 256, 256, "image/webp") : await fitImage(file, 1200, 300, "image/webp");
            saveData(); render(); check(); if (typeof Online !== "undefined") Online.schedulePush(true);
      toast(kind === "avatar" ? "Аватар обновлён" : "Баннер обновлён");
    } catch (e) { toast("Не удалось открыть картинку: " + (e && e.message || e)); }
  }

  // ---------- отрисовка ----------
  const avatarHTML = (size, frame, img) => `<div class="av" style="--s:${size}px"><div class="av-img" style="background-image:${img ? "url('" + img + "')" : DEFAULT_AVATAR}"></div>${frameSVG(frame)}</div>`;
  let tab = "stats";
  const sync = () => { if (typeof Online !== "undefined") Online.schedulePush(); };
  function nick() { return (typeof Online !== "undefined" && Online.nick()) || "Гость"; }
  const bannerBg = (b) => b ? "url('" + b + "')" : bannerCSS("rain");
  function paintTop() {
    const b = document.getElementById("accountBtn"); if (!b) return;
    ensure(); const pr = P();
    let el = b.querySelector(".pb-av");
    if (!pr.avatar) { if (el) el.remove(); b.classList.remove("has-av"); return; }
    if (!el) { el = document.createElement("span"); el.className = "pb-av"; b.appendChild(el); }
    el.innerHTML = avatarHTML(40, owned(curFrame()) ? curFrame() : "", pr.avatar);
    b.classList.add("has-av");
  }
  function render() {
    paintTop();
    ensure(); const p = P();
    const days = Object.keys(data.days || {}).sort();
    $p("pfBanner").style.backgroundImage = bannerBg(p.banner);
    $p("pfAvatar").innerHTML = avatarHTML(136, owned(curFrame()) ? curFrame() : "", p.avatar);
    $p("pfName").textContent = nick();
    const t = data.totals, st = flameState();
    $p("pfSub").innerHTML = [logged() ? "Профиль виден другим игрокам" : "Войдите, чтобы профиль увидели другие", days.length ? "тренируется с " + new Date(days[0] + "T12:00:00").toLocaleDateString("ru-RU", {day: "numeric", month: "long", year: "numeric"}) : "", "рекорд " + Math.round(t.bestSpeed / 5) + " слов/мин"].filter(Boolean).map(x => `<span class="chip">${esc(x)}</span>`).join("");
    $p("pfLoginBtn").textContent = logged() ? "Аккаунт" : "Войти";
    const mins = Math.floor(t.seconds / 60);
    $p("pfMini").innerHTML = [[Math.floor(t.chars / 5).toLocaleString("ru-RU"), "слов всего"], [t.exercises, "упражнений"], [(mins / 60).toFixed(1), "часов"], [(st.state === "dim" ? st.prev : st.n) + "", "дней серия"]].map(([v, l]) => `<div class="pf-m"><b>${v}</b><span>${l}</span></div>`).join("");
    document.querySelectorAll(".pf-tabs button").forEach(b => b.classList.toggle("on", b.dataset.pt === tab));
    document.querySelectorAll(".pf-pane").forEach(el => el.classList.toggle("hidden", el.dataset.pane !== tab));
    if (tab === "stats") renderStats();
    if (tab === "frames") renderFrames();
  }
  const questsDone = () => QUESTS.filter(q => data.quests[q.id]).length;
  function questTip(id) {
    const q = QUESTS.find(x => x.frame === id);
    if (!q) return "<b>Выдаётся всем</b>";
    let cur = 0; try { cur = q.cur(); } catch (e) {} cur = Math.min(cur, q.goal);
    const th = THEMES[q.theme], ok = !!data.quests[q.id], late = q.theme === "ny" && !ok && new Date().toLocaleDateString("sv-SE") > NY.end;
    return `<small>${esc(th.title)}</small><b>${q.icon} ${esc(q.title)}</b><span>${esc(q.desc)}</span><div class="q-bar"><i style="width:${Math.round(cur / q.goal * 100)}%"></i></div><small>${ok ? "Выполнено" : late ? "Событие закончилось" : cur.toLocaleString("ru-RU") + " из " + q.goal.toLocaleString("ru-RU")}</small>`;
  }
  function renderFrames() {
    const have = Object.keys(FRAMES).filter(owned).length;
    $p("pfFrameList").innerHTML = `<p class="muted-text pf-hint">Открыто ${have} из ${Object.keys(FRAMES).length}. Наведи на рамку, чтобы увидеть квест. Нажми, чтобы надеть или снять.</p><div class="pf-cards">` + Object.entries(FRAMES).map(([id, f]) =>
      `<button type="button" class="pf-card ${owned(id) ? "" : "lock"} ${curFrame() === id ? "on" : ""}" data-frame="${id}">${avatarHTML(84, id, P().avatar)}<h4>${esc(f.name)}</h4><p>${curFrame() === id ? "Надета" : owned(id) ? "Открыта" : "Закрыта"}</p><div class="pf-tip">${questTip(id)}</div></button>`).join("") + `</div>`;
  }
  function wear(id) { P().frame = curFrame() === id ? "" : id; saveData(); render(); sync(); }

  // ---------- профиль другого игрока ----------
  async function showUser(name) {
    const ov = $p("pfViewOverlay"); ov.classList.remove("hidden");
    $p("pfvName").textContent = name; $p("pfvAvatar").innerHTML = ""; $p("pfvBanner").style.backgroundImage = bannerBg(null); $p("pfvSub").textContent = "Загрузка…";
    try {
      const r = await Online.publicProfile(name);
      if (!r) { $p("pfvSub").textContent = "Профиль не найден"; return; }
      $p("pfvName").textContent = r.nickname;
      $p("pfvBanner").style.backgroundImage = bannerBg(r.banner);
      $p("pfvAvatar").innerHTML = avatarHTML(120, FRAMES[r.frame] ? r.frame : "", r.avatar);
      $p("pfvSub").textContent = "На SNEIS с " + new Date(r.created_at).toLocaleDateString("ru-RU", {day: "numeric", month: "long", year: "numeric"});
    } catch (e) { $p("pfvSub").textContent = "Не удалось загрузить профиль"; }
  }

  function init() {
    $p("pfAvatarBtn").addEventListener("click", () => pick(f => setImage("avatar", f)));
    $p("pfBanner").addEventListener("click", () => pick(f => setImage("banner", f)));
    $p("pfLoginBtn").addEventListener("click", () => Online.open());
    $p("pfvClose").addEventListener("click", () => $p("pfViewOverlay").classList.add("hidden"));
    $p("pfViewOverlay").addEventListener("click", (e) => { if (e.target.id === "pfViewOverlay") e.target.classList.add("hidden"); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") $p("pfViewOverlay").classList.add("hidden"); });
    document.querySelectorAll(".pf-tabs button").forEach(b => b.addEventListener("click", () => { tab = b.dataset.pt; render(); }));
    $p("view-profile").addEventListener("click", (e) => {
      const f = e.target.closest("[data-frame]"); if (!f) return;
      const id = f.dataset.frame; if (owned(id)) wear(id); else toast("Рамка закрыта: выполни квест, наведи на неё, чтобы увидеть какой");
    });
    ensure(); paintTop(); setTimeout(check, 1500);
  }
  function noteSound(type) {
    ensure(); if (!data.flags.sounds[type]) { data.flags.sounds[type] = 1; saveData(); check(); }
  }
  init();
  return {FRAMES_FOR_TEST: () => FRAMES, render, check, paintTop, noteSound, frameSVG, questsDone, showUser};
})();
