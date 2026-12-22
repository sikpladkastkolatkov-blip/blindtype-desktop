// ===== Профиль: аватар, баннер, рамки, квесты и статистика =====
const Profile = (() => {
  const $p = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  const P = () => data.profile || (data.profile = {});
  const curFrame = () => { const f = P().frame; return f === "" ? "" : (typeof f === "string" && /^f\d\d$/.test(f)) ? f : "f24"; };
  
  const ensure = () => { data.frames = data.frames || {}; data.banners = data.banners || {}; data.quests = data.quests || {}; data.flags = data.flags || {}; data.flags.sounds = data.flags.sounds || {}; };

  // ---------- рамки: нарисованные картинки (app/frames/fNN.webp) + анимация поверх ----------
  const FRAME_DEFS = [
    // [номер, название, эффект, тип]
    [1, "Тёмные кристаллы", "dark"], [2, "Ледяной венец", "ice"], [3, "Кровавый шип", "dark"], [4, "Лунная дорожка", "gold"], [5, "Фиолетовые ушки", "cute"],
    [6, "Рождественский венок", "xmas", "ny"], [7, "Кибер-обод", "tech"], [8, "Пурпурное пламя", "fire"], [9, "Снеговик у сугроба", "ice", "ny"], [10, "Корона шипов", "dark"],
    [11, "Рога дьявола", "fire"], [12, "Ангел-хранитель", "gold"], [13, "Подарок Деда Мороза", "xmas", "ny"], [14, "Чёрные розы", "dark"], [15, "Бирюзовое пламя", "fire"],
    [16, "Звёзды и ёлочка", "xmas", "ny"], [17, "Фиолетовый дракон", "dark"], [18, "Комета", "gold"], [19, "Морозные кристаллы", "ice", "ny"], [20, "Рождественский колокольчик", "xmas", "ny"],
    [21, "Розовые лапки", "cute"], [22, "Цепи", "dark"], [23, "Венок со звездой", "xmas", "ny"], [24, "Пурпурный огонь", "fire"], [25, "Лисья маска", "gold"],
    [26, "Орбиты", "tech"], [27, "Фиолетовые розы", "dark"], [28, "Золотой дракон", "gold"], [29, "Механизм", "tech"], [30, "Зимний вечер", "ice", "ny"],
    [31, "Снежинки и лёд", "ice", "ny"], [32, "Леденцовая трость", "xmas", "ny"], [33, "Заснеженный домик", "ice", "ny"], [34, "Звёздный бант", "xmas", "ny"], [35, "Красный венок", "xmas", "ny"],
    [36, "Снеговик в колпаке", "ice", "ny"], [37, "Оленьи рога", "xmas", "ny"], [38, "Огни гирлянды", "xmas", "ny"], [39, "Ледяные шипы", "ice"], [40, "Имбирный пряник", "xmas", "ny"]
  ];
  const FREE = {f13: "Подарок к Новому году", f36: "Подарок к Новому году", f24: "Подарок бета-тестерам"};
  const FRAMES = {};
  FRAME_DEFS.forEach(([n, name, fx, ny]) => { const id = "f" + String(n).padStart(2, "0"); FRAMES[id] = {name, fx, group: FREE[id] ? "free" : ny ? "ny" : "main", how: FREE[id] ? "Бесплатно: " + FREE[id].toLowerCase() : "", n}; });
  const DEFAULT_FRAME = "f24";
  const SPARK = {fire: "#ff9bff", ice: "#d8f2ff", xmas: "#ffe08a", gold: "#fff0b0", dark: "#d9b8ff", cute: "#ffd0ee", tech: "#8fe8ff"};
  const frameHTML = (id, lite) => {
    const f = FRAMES[id]; if (!f) return "";
    const d = "-" + (Math.random() * 6).toFixed(1) + "s", c = SPARK[f.fx] || "#fff";
    const src = "frames/" + id + ".webp";
    let sp = ""; for (let i = 0; i < 6; i++) { const a = ((f.n * 37 + i * 61) % 360) * Math.PI / 180, r = 31 + (i % 3) * 2.5; sp += `<i class="sp" style="left:${(50 + Math.cos(a) * r).toFixed(1)}%;top:${(50 + Math.sin(a) * r).toFixed(1)}%;animation-delay:${(-(i * 0.9 + f.n % 5 * .3)).toFixed(1)}s"></i>`; }
    return `<div class="av-frame fx-${f.fx}${lite ? " lite" : ""}" style="--d:${d};color:${c}"><img class="fr-base" src="${src}" alt="" draggable="false"><img class="fr-shine" src="${src}" alt="" draggable="false">${sp}</div>`;
  };
  const frameSVG = (id, lite) => frameHTML(id, lite);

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
  const dayKeys = () => Object.keys(Object.assign({}, data.days, data.goalDays, data.restored)).sort();
  const nyKeys = () => dayKeys().filter(inNY);
  const nyDays = () => nyKeys().filter(done).length;
  function runIn(keys) {
    let best = 0, run = 0, prev = null;
    for (const k of keys.filter(done)) {
      if (prev && (new Date(k + "T12:00:00") - new Date(prev + "T12:00:00")) / 864e5 === 1) run++; else run = 1;
      best = Math.max(best, run); prev = k;
    }
    return best;
  }
  const nyWords = () => Math.floor(nyKeys().reduce((s, k) => s + ((data.days[k] || {}).chars || 0), 0) / 5);
  const logged = () => typeof Online !== "undefined" && Online.isLogged();
  const T = () => data.totals;
  const Q = (id, theme, icon, title, desc, goal, cur, frame) => ({id, theme, icon, title, desc, goal, cur, frame});
  const QUESTS = [
    // Новогодний марафон
    Q("ny_d1", "ny", "❄️", "Первый снег", "Выполни цель дня 1 раз", 1, nyDays, "f31"),
    Q("ny_d3", "ny", "⛄", "Лепим снеговика", "Выполни цель дня 3 раза", 3, nyDays, "f09"),
    Q("ny_d5", "ny", "🍭", "Сладкая неделя", "Выполни цель дня 5 раз", 5, nyDays, "f32"),
    Q("ny_d8", "ny", "🍪", "Имбирная выпечка", "Выполни цель дня 8 раз", 8, nyDays, "f40"),
    Q("ny_d12", "ny", "🏠", "Домик в сугробах", "Выполни цель дня 12 раз", 12, nyDays, "f33"),
    Q("ny_d16", "ny", "🏮", "Зимний вечер", "Выполни цель дня 16 раз", 16, nyDays, "f30"),
    Q("ny_d20", "ny", "🧊", "Хозяин мороза", "Выполни цель дня 20 раз", 20, nyDays, "f19"),
    Q("ny_s3", "ny", "💡", "Включи гирлянду", "Выполняй цель дня 3 дня подряд", 3, () => runIn(nyKeys()), "f38"),
    Q("ny_s7", "ny", "🎄", "Наряжаем ёлку", "Выполняй цель дня 7 дней подряд", 7, () => runIn(nyKeys()), "f16"),
    Q("ny_s14", "ny", "🌟", "Звезда на макушку", "Выполняй цель дня 14 дней подряд", 14, () => runIn(nyKeys()), "f34"),
    Q("ny_w500", "ny", "🎀", "Праздничный венок", "Напечатай 500 слов за марафон", 500, nyWords, "f35"),
    Q("ny_w2k", "ny", "🔔", "Звон колокольчиков", "Напечатай 2000 слов за марафон", 2000, nyWords, "f20"),
    Q("ny_w5k", "ny", "🦌", "Упряжка оленей", "Напечатай 5000 слов за марафон", 5000, nyWords, "f37"),
    Q("ny_w10k", "ny", "🎁", "Мастер подарков", "Напечатай 10 000 слов за марафон", 10000, nyWords, "f23"),
    Q("ny_eve", "ny", "🎆", "Новогодняя ночь", "Выполни цель дня 31 декабря или 1 января", 1, () => (done("2026-12-31") || done("2027-01-01")) ? 1 : 0, "f06"),
    // Путь тестера
    Q("m_e1", "beta", "⌨️", "Первый шаг", "Пройди 1 упражнение", 1, () => T().exercises, "f22"),
    Q("m_e5", "beta", "🔰", "Разминка", "Пройди 5 упражнений", 5, () => T().exercises, "f01"),
    Q("m_e25", "beta", "🔁", "Набираю ритм", "Пройди 25 упражнений", 25, () => T().exercises, "f10"),
    Q("m_e100", "beta", "💪", "Сотня упражнений", "Пройди 100 упражнений", 100, () => T().exercises, "f17"),
    Q("m_e300", "beta", "🐉", "Золотой дракон", "Пройди 300 упражнений", 300, () => T().exercises, "f28"),
    Q("m_w500", "beta", "🌹", "Первые слова", "Напечатай 500 слов", 500, () => Math.floor(T().chars / 5), "f14"),
    Q("m_w3k", "beta", "💜", "Три тысячи слов", "Напечатай 3000 слов", 3000, () => Math.floor(T().chars / 5), "f27"),
    Q("m_w15k", "beta", "🩸", "Полный текст", "Напечатай 15 000 слов", 15000, () => Math.floor(T().chars / 5), "f03"),
    Q("m_w50k", "beta", "😈", "Роман в слепую", "Напечатай 50 000 слов", 50000, () => Math.floor(T().chars / 5), "f11"),
    Q("m_v30", "beta", "🐱", "Лёгкие лапки", "Достигни скорости 30 слов в минуту", 30, () => Math.round(T().bestSpeed / 5), "f05"),
    Q("m_v50", "beta", "🐾", "Быстрые лапки", "Достигни скорости 50 слов в минуту", 50, () => Math.round(T().bestSpeed / 5), "f21"),
    Q("m_v70", "beta", "🌙", "Скорость луны", "Достигни скорости 70 слов в минуту", 70, () => Math.round(T().bestSpeed / 5), "f04"),
    Q("m_v100", "beta", "☄️", "Комета", "Достигни скорости 100 слов в минуту", 100, () => Math.round(T().bestSpeed / 5), "f18"),
    Q("m_s3", "beta", "🧊", "Три дня подряд", "Выполняй цель дня 3 дня подряд", 3, () => runIn(dayKeys()), "f39"),
    Q("m_s7", "beta", "❄️", "Неделя подряд", "Выполняй цель дня 7 дней подряд", 7, () => runIn(dayKeys()), "f02"),
    Q("m_s14", "beta", "💠", "Две недели подряд", "Выполняй цель дня 14 дней подряд", 14, () => runIn(dayKeys()), "f15"),
    Q("m_s30", "beta", "🔥", "Месяц подряд", "Выполняй цель дня 30 дней подряд", 30, () => runIn(dayKeys()), "f08"),
    Q("m_t1", "beta", "⚙️", "Час практики", "Потрать на тренировки 1 час", 60, () => Math.floor(T().seconds / 60), "f29"),
    Q("m_t10", "beta", "🤖", "Десять часов", "Потрать на тренировки 10 часов", 600, () => Math.floor(T().seconds / 60), "f07"),
    Q("m_timed", "beta", "⏱️", "Минутные забеги", "Пройди режим «На время» 3 раза", 3, () => T().timed || 0, "f26"),
    Q("m_acc", "beta", "🦊", "Первопроходец", "Создай аккаунт и войди в него", 1, () => logged() ? 1 : 0, "f25"),
    Q("m_style", "beta", "👼", "Свой стиль", "Поставь свой аватар и свой баннер", 2, () => (P().avatar ? 1 : 0) + (P().banner ? 1 : 0), "f12")
  ];
  const THEMES = {ny: {title: "Новогодний марафон", sub: "С 8 декабря 2026 по 10 января 2027"}, beta: {title: "Путь тестера", sub: "Бета-тест SNEIS"}};
  const owned = (id) => !!FRAMES[id] && (!!FREE[id] || !!data.frames[id]);

  function check() {
    ensure(); let changed = false;
    for (const q of QUESTS) {
      if (data.quests[q.id]) continue;
      let cur = 0; try { cur = q.cur(); } catch (e) {}
      if (cur >= q.goal) {
        data.quests[q.id] = Date.now(); changed = true;
        if (q.frame) data.frames[q.frame] = Date.now();
        toast("Квест выполнен: " + q.title + ". Получена рамка «" + FRAMES[q.frame].name + "»");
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
  const avatarHTML = (size, frame, img, lite) => `<div class="av" style="--s:${size}px"><div class="av-img" style="background-image:${img ? "url('" + img + "')" : DEFAULT_AVATAR}"></div>${frameSVG(frame, lite)}</div>`;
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
    el.innerHTML = avatarHTML(34, owned(curFrame()) ? curFrame() : "", pr.avatar);
    b.classList.add("has-av");
  }
  function render() {
    paintTop();
    ensure(); const p = P();
    const days = Object.keys(data.days || {}).sort();
    $p("pfBanner").style.backgroundImage = bannerBg(p.banner);
    $p("pfAvatar").innerHTML = avatarHTML(190, owned(curFrame()) ? curFrame() : "", p.avatar);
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
    if (FREE[id]) return `<small>Бесплатно</small><b>🎁 ${esc(FREE[id])}</b><span>Эта рамка есть у всех игроков</span>`;
    const q = QUESTS.find(x => x.frame === id);
    if (!q) return "";
    let cur = 0; try { cur = q.cur(); } catch (e) {} cur = Math.min(cur, q.goal);
    const th = THEMES[q.theme], ok = !!data.quests[q.id], late = q.theme === "ny" && !ok && new Date().toLocaleDateString("sv-SE") > NY.end;
    return `<small>${esc(th.title)}</small><b>${q.icon} ${esc(q.title)}</b><span>${esc(q.desc)}</span><div class="q-bar"><i style="width:${Math.round(cur / q.goal * 100)}%"></i></div><small>${ok ? "Выполнено" : late ? "Событие закончилось" : cur.toLocaleString("ru-RU") + " из " + q.goal.toLocaleString("ru-RU")}</small>`;
  }
  function renderFrames() {
    const ids = Object.keys(FRAMES), have = ids.filter(owned).length;
    const card = (id) => `<button type="button" class="pf-card ${owned(id) ? "" : "lock"} ${curFrame() === id ? "on" : ""}" data-frame="${id}">${avatarHTML(112, id, P().avatar, true)}<h4>${esc(FRAMES[id].name)}</h4><p>${curFrame() === id ? "Надета" : owned(id) ? "Открыта" : "Закрыта"}</p><div class="pf-tip">${questTip(id)}</div></button>`;
    const sec = (title, g) => { const l = ids.filter(i => FRAMES[i].group === g); return `<h3 class="pf-gtitle">${title} <small>${l.filter(owned).length} из ${l.length}</small></h3><div class="pf-cards">${l.map(card).join("")}</div>`; };
    $p("pfFrameList").innerHTML = `<p class="muted-text pf-hint">Открыто ${have} из ${ids.length}. Наведи на рамку, чтобы увидеть квест. Нажми, чтобы надеть или снять.</p>` + sec("Подарки", "free") + sec("Новогодний марафон", "ny") + sec("Путь тестера", "main");
  }
  function wear(id) { P().frame = curFrame() === id ? "" : id; saveData(); render(); sync(); }

  // ---------- профиль другого игрока ----------
  async function showUser(name) {
    const ov = $p("pfViewOverlay"); ov.classList.remove("hidden");
    $p("pfvName").textContent = name; $p("pfvAvatar").innerHTML = ""; $p("pfvStats").innerHTML = ""; $p("pfvBanner").style.backgroundImage = bannerBg(null); $p("pfvSub").textContent = "Загрузка…";
    try {
      const r = await Online.publicProfile(name);
      if (!r) { $p("pfvSub").textContent = "Профиль не найден"; return; }
      $p("pfvName").textContent = r.nickname;
      $p("pfvBanner").style.backgroundImage = bannerBg(r.banner);
      $p("pfvAvatar").innerHTML = avatarHTML(150, FRAMES[r.frame] ? r.frame : "", r.avatar);
      $p("pfvStats").innerHTML = r.stats ? statCardsHTML(r.stats, "pfvFlame") : '<p class="muted-text">Статистика появится после обновления приложения у игрока.</p>';
      if (r.stats) paintStatFlame($p("pfvFlame"), r.stats);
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
  return {FRAMES_FOR_TEST: () => FRAMES, frameHTML, render, check, paintTop, noteSound, frameSVG, questsDone, showUser};
})();
