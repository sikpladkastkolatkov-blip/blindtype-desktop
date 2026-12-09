// ===== Профиль: аватар, баннер, рамки, квесты и статистика =====
const Profile = (() => {
  const $p = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  const P = () => data.profile || (data.profile = {});
  const curFrame = () => { const f = P().frame; return f === undefined ? "thorns" : f; };
  
  const ensure = () => { data.frames = data.frames || {}; data.banners = data.banners || {}; data.quests = data.quests || {}; data.flags = data.flags || {}; data.flags.sounds = data.flags.sounds || {}; };

  // ---------- рисунки рамок (SVG, viewBox -64..64, аватар внутри круга радиуса ~48) ----------
  const around = (n, r, fn, off = 0) => Array.from({length: n}, (_, i) => { const a = off + i * 2 * Math.PI / n; return fn(Math.cos(a) * r, Math.sin(a) * r, a * 180 / Math.PI, i); }).join("");
  const ring = (r, w, stroke, extra = "") => `<circle r="${r}" fill="none" stroke="${stroke}" stroke-width="${w}" ${extra}/>`;
  const outward = (x, y, deg) => `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(deg + 90).toFixed(1)})`;
  const flake = (x, y, s, c) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})" stroke="${c}" stroke-width="1.4" stroke-linecap="round" fill="none">${[0, 60, 120].map(a => `<path d="M0 -5V5" transform="rotate(${a})"/>`).join("")}<circle r="1.3" fill="${c}" stroke="none"/></g>`;
  const FRAMES = {
    thorns: {name: "Шипы SNEIS", how: "Есть у всех", svg: () =>
      ring(50.5, 3, "#3a2160") + ring(50.5, 1.2, "#b57cff", 'opacity=".9"') +
      around(16, 51, (x, y, d, i) => `<path d="M-4.200 0L0 ${i % 2 ? -11 : -15}L4.200 0z" transform="${outward(x, y, d)}" fill="#b57cff"/>`)},
    snow: {name: "Снежинки", how: "Квест «Снежный старт»", svg: () =>
      `<circle r="51" fill="none" stroke="#bfe6ff" stroke-opacity=".25" stroke-width="9"/>` + ring(50.5, 2.4, "#d8f1ff") +
      around(10, 53, (x, y, d, i) => flake(x * 1.03, y * 1.03, i % 2 ? .95 : 1.35, "#ffffff"), 0.2)},
    lights: {name: "Гирлянда", how: "Квест «Огни гирлянды»", cls: "tw", svg: () =>
      ring(51, 1.6, "#1d5a3a") + around(20, 51, (x, y, d, i) => { const c = ["#ff4b5c", "#ffd45a", "#4bb3ff", "#5dffa0"][i % 4]; return `<circle class="bulb" style="animation-delay:${(i % 5) * .25}s" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.300" fill="${c}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="${c}" opacity=".18"/>`; })},
    baubles: {name: "Ёлочные шары", how: "Квест «Ёлочные шары»", svg: () =>
      ring(51, 1.8, "#e8c872") + around(7, 53, (x, y, d, i) => { const c = ["#e63950", "#3b82f6", "#f2c35a"][i % 3]; return `<g><path d="M${x.toFixed(1)} ${(y - 5.500).toFixed(1)}v-2.500" stroke="#e8c872" stroke-width="1"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="${c}"/><circle cx="${(x - 1.800).toFixed(1)}" cy="${(y - 1.800).toFixed(1)}" r="1.700" fill="#fff" opacity=".7"/></g>`; }, 0.4)},
    wreath: {name: "Новогодний венок", how: "Квест «Новогодняя ночь»", svg: () =>
      ring(50, 3, "#1c5a30") + around(26, 51, (x, y, d, i) => `<ellipse rx="8" ry="3.800" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(d + 90 + (i % 2 ? 28 : -28)).toFixed(1)})" fill="${i % 2 ? "#2f8f4d" : "#237a3f"}"/>`) +
      around(9, 52, (x, y, d, i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="#e63950"/><circle cx="${(x - .8).toFixed(1)}" cy="${(y - .8).toFixed(1)}" r=".8" fill="#fff" opacity=".7"/>`, 0.3) +
      `<path d="M-9 -52l9 7 9 -7-4 11h-10z" fill="#e63950" transform="translate(0 -4)"/>`},
    beta: {name: "Бета-тестер", how: "Квест «Первопроходец»", svg: () =>
      ring(50.5, 2.6, "#35e08a", 'stroke-dasharray="7 4"') + ring(46.500, 1, "#35e08a", 'opacity=".5"') +
      around(4, 51, (x, y) => `<rect x="${(x - 4).toFixed(1)}" y="${(y - 4).toFixed(1)}" width="8" height="8" rx="2" fill="#0d1f17" stroke="#35e08a" stroke-width="1.600"/>`) +
      `<text x="0" y="-47.500" text-anchor="middle" font-size="9" font-weight="800" fill="#35e08a" font-family="Segoe UI,Arial">&#946;</text>`},
    polyglot: {name: "Полиглот", how: "Квест «Полиглот»", svg: () =>
      `<path d="M0 -50.500A50.500 50.500 0 0 0 0 50.500" fill="none" stroke="#ff5b6e" stroke-width="3.200"/><path d="M0 -50.500A50.500 50.500 0 0 1 0 50.500" fill="none" stroke="#4aa8ff" stroke-width="3.200"/>` +
      `<circle cx="-50.500" cy="0" r="7" fill="#1b1d25" stroke="#ff5b6e" stroke-width="1.600"/><text x="-50.500" y="3.400" text-anchor="middle" font-size="9" font-weight="800" fill="#ff8a98" font-family="Segoe UI,Arial">Я</text>` +
      `<circle cx="50.500" cy="0" r="7" fill="#1b1d25" stroke="#4aa8ff" stroke-width="1.600"/><text x="50.500" y="3.400" text-anchor="middle" font-size="9" font-weight="800" fill="#8cc6ff" font-family="Segoe UI,Arial">A</text>`},
    clock: {name: "Хронометр", how: "Квест «Минутный забег»", svg: () =>
      ring(51, 2, "#f2a33a") + around(60, 48, (x, y, d, i) => `<path d="M0 0v${i % 5 ? 3 : 6}" stroke="${i % 5 ? "#c98a2b" : "#ffd27a"}" stroke-width="${i % 5 ? 1 : 1.800}" transform="translate(${(x * 1.07).toFixed(1)} ${(y * 1.07).toFixed(1)}) rotate(${(d + 90).toFixed(1)})"/>`, -Math.PI / 2) +
      `<path d="M0 -58l0 -3" stroke="#ff6b3a" stroke-width="3" stroke-linecap="round"/>`},
    waves: {name: "Звуковая волна", how: "Квест «Звукорежиссёр»", svg: () =>
      around(48, 49.500, (x, y, d, i) => { const h = 4 + Math.abs(Math.sin(i * 1.7) * 6 + Math.cos(i * .6) * 5); const c = i % 2 ? "#48e0ff" : "#ff5fd0"; return `<path d="M0 0v${h.toFixed(1)}" stroke="${c}" stroke-width="2" stroke-linecap="round" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(d - 90).toFixed(1)})"/>`; }) + ring(49, 1, "#8f7bff", 'opacity=".6"')},
    golden: {name: "Золотой тестер", how: "Квест «Золотой тестер»", cls: "tw", svg: () =>
      ring(51, 4, "#c8932a") + ring(51, 1.600, "#ffe08a") + ring(47, .8, "#ffe08a", 'opacity=".6"') +
      around(8, 53, (x, y, d, i) => `<path class="bulb" style="animation-delay:${(i % 4) * .3}s" d="M0 -6L1.800 -1.800L6 0L1.800 1.800L0 6L-1.800 1.800L-6 0L-1.800 -1.800z" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${i * 11})" fill="#fff1b8"/>`, 0.2)}
  };
  FRAMES.star = {name: "Рождественская звезда", how: "Квест «Мастер зимы»", cls: "tw", svg: () =>
      ring(51, 2, "#ffd45a") + `<path class="bulb" d="M0 -64l4 9h10l-8 6 3 10-9-6-9 6 3-10-8-6h10z" fill="#ffd45a" transform="translate(0 4) scale(.9)"/>` +
      around(12, 51, (x, y, d, i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i % 2 ? 1.600 : 2.600}" fill="#fff4c2"/>`, 0.1)};
  FRAMES.brush = {name: "Радужное кольцо", how: "Квест «Свой стиль»", svg: () =>
      around(36, 50.500, (x, y, d, i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.200" fill="hsl(${i * 10} 90% 62%)"/>`)};
  const frameSVG = (id) => FRAMES[id] ? `<svg class="av-frame ${FRAMES[id].cls || ""}" viewBox="-64 -64 128 128" aria-hidden="true">${FRAMES[id].svg()}</svg>` : "";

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
  return {render, check, paintTop, noteSound, frameSVG, questsDone, showUser};
})();
