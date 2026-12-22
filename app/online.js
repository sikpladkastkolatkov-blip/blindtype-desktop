// ===== Аккаунты, синхронизация прогресса и таблица лидеров (Supabase, без внешних библиотек) =====
// Ключ ниже публичный: он безопасен, доступ к данным ограничивают правила в базе (supabase/setup.sql).
const Online = (() => {
  const URL_ = "https://hupdkneptkzjgjeycjzc.supabase.co";
  // Запасной адрес (прокси) для регионов, где supabase.co заблокирован или тормозит. Пусто = не используется.
  const PROXY = "https://small-dawn-81cfsneis-api.sikpladkastkolatkov.workers.dev";
  const BASES = PROXY ? [PROXY, URL_] : [URL_];
  const BKEY = "sneis-base-v1";
  const CKEY = "sneis-cache-v1";
  const cacheGet = (k) => { try { return (JSON.parse(localStorage.getItem(CKEY) || "{}"))[k] || null; } catch (e) { return null; } };
  const cacheSet = (k, v) => { try { const c = JSON.parse(localStorage.getItem(CKEY) || "{}"); c[k] = v; const keys = Object.keys(c); if (keys.length > 40) delete c[keys[0]]; localStorage.setItem(CKEY, JSON.stringify(c)); } catch (e) {} };
  const KEY = "sb_publishable_x5LFU1oOVI3iQEGeEruYlA_4BIQgcYz";
  const SKEY = "sneis-auth-v1";
  const $o = (id) => document.getElementById(id);
  let session = null, syncTimer = null, mode = "login", busy = false, lastSync = "";

  try { session = JSON.parse(localStorage.getItem(SKEY) || "null"); } catch (e) {}
  const saveSession = () => { try { session ? localStorage.setItem(SKEY, JSON.stringify(session)) : localStorage.removeItem(SKEY); } catch (e) {} };

  // ---------- сеть ----------
  class ApiError extends Error { constructor(msg, status, code) { super(msg); this.status = status; this.code = code; } }
  function human(err) {
    const c = err.code || "", m = (err.message || "").toLowerCase();
    if (c === "invalid_credentials" || m.includes("invalid login")) return "Неверная почта или пароль.";
    if (c === "user_already_exists" || m.includes("already registered")) return "Эта почта уже зарегистрирована. Нажмите «Войти».";
    if (c === "weak_password" || m.includes("password should")) return "Слишком простой пароль: нужно минимум 6 символов.";
    if (c === "email_not_confirmed") return "Почта не подтверждена. Проверьте письмо от SNEIS.";
    if (c === "over_email_send_rate_limit" || c === "over_request_rate_limit" || err.status === 429) return "Слишком много попыток. Подождите немного и повторите.";
    if (c === "validation_failed" || m.includes("valid email") || m.includes("invalid email")) return "Проверьте адрес почты.";
    if (c === "signup_disabled") return "Регистрация сейчас отключена.";
    if (err.status === 0) return "Нет связи с сервером. Проверьте интернет.";
    if (err.status === 404 || c === "PGRST202" || c === "42883") return "На сервере ещё не созданы таблицы: нужно выполнить SQL-файл в Supabase (SQL Editor → Run).";
    if (err.status === 401 || err.status === 403) return "Сервер не принял запрос (" + err.status + (c ? ", " + c : "") + "): " + String(err.message).slice(0, 120);
    return "Не получилось выполнить запрос (" + (err.status || "?") + (c ? ", " + c : "") + "). Попробуйте позже.";
  }
  async function api(path, {method = "GET", body, token, prefer} = {}) {
    const headers = {apikey: KEY};
    if (body !== undefined) headers["Content-Type"] = "application/json";
    if (token) headers.Authorization = "Bearer " + token;
    if (prefer) headers.Prefer = prefer;
    let res, order = BASES.slice();
    try { const last = localStorage.getItem(BKEY); if (last && order.includes(last)) order = [last, ...order.filter(b => b !== last)]; } catch (e) {}
    for (const base of order) {
      const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), order.length > 1 ? 7000 : 15000);
      try {
        res = await fetch(base + path, {method, headers, signal: ctl.signal, body: body === undefined ? undefined : JSON.stringify(body)});
        clearTimeout(timer);
        if (base !== URL_ && !/json/i.test(res.headers.get("content-type") || "") && res.status !== 204 && !(res.status === 201 || res.headers.get("content-length") === "0")) { res = null; continue; }
        try { localStorage.setItem(BKEY, base); } catch (e) {}
        break;
      } catch (e) { clearTimeout(timer); }
    }
    if (!res) throw new ApiError("network", 0, "network");
    let json = null;
    try { json = await res.json(); } catch (e) {}
    if (!res.ok) throw new ApiError((json && (json.msg || json.message || json.error_description || json.error)) || "http " + res.status, res.status, json && (json.error_code || json.code));
    return json;
  }
  function setSession(r, nick) {
    session = {access: r.access_token, refresh: r.refresh_token, exp: Date.now() + (r.expires_in || 3600) * 1000, uid: r.user.id, email: r.user.email, nick: nick || (session && session.nick) || ""};
    saveSession();
  }
  async function token() {
    if (!session) return null;
    if (session.exp - Date.now() < 60000) {
      try {
        const r = await api("/auth/v1/token?grant_type=refresh_token", {method: "POST", body: {refresh_token: session.refresh}});
        setSession(r);
      } catch (e) {
        if (e.status === 400 || e.status === 401) { session = null; saveSession(); paint(); }
        throw e;
      }
    }
    return session.access;
  }
  async function loadNick() {
    const t = await token();
    const r = await api(`/rest/v1/profiles?select=nickname&id=eq.${session.uid}`, {token: t});
    if (r && r[0]) { session.nick = r[0].nickname; saveSession(); }
  }

  // ---------- слияние прогресса ----------
  const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
  function mergeData(a, b) {
    a = a || {}; b = b || {};
    const out = {...b, ...a};
    out.chars = {};
    for (const k of new Set([...Object.keys(a.chars || {}), ...Object.keys(b.chars || {})])) {
      const x = (a.chars || {})[k], y = (b.chars || {})[k];
      out.chars[k] = !x ? y : !y ? x : (x.a >= y.a ? x : y);
    }
    out.totals = {...(b.totals || {}), ...(a.totals || {})};
    for (const k of Object.keys(out.totals)) {
      const x = (a.totals || {})[k], y = (b.totals || {})[k];
      if (typeof x === "number" && typeof y === "number") out.totals[k] = Math.max(x, y);
    }
    out.days = {};
    for (const k of new Set([...Object.keys(a.days || {}), ...Object.keys(b.days || {})])) {
      const x = (a.days || {})[k], y = (b.days || {})[k];
      out.days[k] = !x ? y : !y ? x : ((x.ex || 0) >= (y.ex || 0) ? x : y);
    }
    out.goalDays = {...(b.goalDays || {}), ...(a.goalDays || {})};
    out.restored = {...(b.restored || {}), ...(a.restored || {})};
    out.ach = {...(b.ach || {}), ...(a.ach || {})};
    for (const k of ["frames", "banners", "quests"]) out[k] = {...(b[k] || {}), ...(a[k] || {})};
    out.flags = {...(b.flags || {}), ...(a.flags || {}), sounds: {...((b.flags || {}).sounds || {}), ...((a.flags || {}).sounds || {})}};
    out.profile = {...(b.profile || {}), ...(a.profile || {})};
    const lr = [a.lastRestore, b.lastRestore].filter(Boolean).sort();
    if (lr.length) out.lastRestore = lr[lr.length - 1];
    return out;
  }
  const hasProgress = (d) => d && d.totals && (d.totals.exercises > 0 || Object.keys(d.days || {}).length > 0);

  async function pull() {
    const t = await token();
    const r = await api(`/rest/v1/progress?select=data&user_id=eq.${session.uid}`, {token: t});
    return r && r[0] ? r[0].data : null;
  }
  async function push() {
    const t = await token();
    await api("/rest/v1/progress?on_conflict=user_id", {method: "POST", token: t, prefer: "resolution=merge-duplicates,return=minimal",
      body: {user_id: session.uid, data, updated_at: new Date().toISOString()}});
    await pushProfile();
  }
  async function pushProfile() {
    const pr = data.profile || {};
    try {
      const t = await token();
      await api(`/rest/v1/profiles?id=eq.${session.uid}`, {method: "PATCH", token: t, prefer: "return=minimal", body: {avatar: pr.avatar || null, banner: pr.banner || null, frame: pr.frame === undefined ? "f24" : pr.frame, stats: myStats()}});
    } catch (e) { profileErr = e; }
  }
  async function publicProfile(name) {
    const ck = "pf:" + name.toLowerCase();
    try {
      const r = await api(`/rest/v1/profiles?select=nickname,avatar,banner,frame,stats,created_at&nickname=ilike.${encodeURIComponent(name)}&limit=1`);
      if (r && r[0]) cacheSet(ck, r[0]);
      return r && r[0] ? r[0] : null;
    } catch (e) { const c = cacheGet(ck); if (c) return c; throw e; }
  }
  function refreshUi() {
    try { saveData(); updateGoal(); renderStreak(); if (currentView === "profile" && typeof Profile !== "undefined") Profile.render(); if (currentView === "achievements") renderAchievements(); if (typeof Profile !== "undefined") { Profile.paintTop(); if (!Profile.check() && currentView === "profile") Profile.render(); } } catch (e) {}
  }
  async function sync(manual) {
    if (!session || busy) return;
    busy = true; paint();
    try {
      const remote = await pull();
      if (remote) { data = mergeData(data, remote); data.totals = {...defaultData().totals, ...data.totals}; }
      refreshUi();
      await push();
      lastSync = new Date().toLocaleTimeString("ru-RU", {hour: "2-digit", minute: "2-digit"});
      if (manual) toast("Прогресс синхронизирован");
    } catch (e) {
      lastSync = "";
      if (manual) toast(human(e));
    }
    busy = false; paint();
  }
  let profileErr = null;
  function schedulePush() {
    if (!session) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => push().then(() => { lastSync = new Date().toLocaleTimeString("ru-RU", {hour: "2-digit", minute: "2-digit"}); paint(); }).catch(() => {}), 2500);
  }

  // ---------- вход и регистрация ----------
  const NICK_RE = /^[A-Za-zА-Яа-яЁё0-9_\-]{3,16}$/;
  async function submit() {
    const email = $o("authEmail").value.trim(), pass = $o("authPass").value, nick = $o("authNick").value.trim();
    const msg = (t, ok) => { $o("authMsg").textContent = t || ""; $o("authMsg").className = "auth-msg" + (ok ? " ok" : ""); };
    if (!email || !pass) return msg("Введите почту и пароль.");
    if (mode === "register") {
      if (!NICK_RE.test(nick)) return msg("Ник: от 3 до 16 символов, буквы, цифры, _ или -.");
      if (pass.length < 6) return msg("Пароль: минимум 6 символов.");
    }
    $o("authSubmit").disabled = true; msg("Подождите…", true);
    try {
      if (mode === "register") {
        const free = await api("/rest/v1/rpc/nickname_free", {method: "POST", body: {p_nick: nick}});
        if (free === false) { $o("authSubmit").disabled = false; return msg("Этот ник уже занят, выберите другой."); }
        const r = await api("/auth/v1/signup", {method: "POST", body: {email, password: pass, data: {nickname: nick}}});
        if (!r.access_token) { $o("authSubmit").disabled = false; return msg("Мы отправили письмо на " + email + ". Подтвердите почту и затем нажмите «Войти».", true); }
        setSession(r, nick);
      } else {
        const r = await api("/auth/v1/token?grant_type=password", {method: "POST", body: {email, password: pass}});
        setSession(r);
        await loadNick();
      }
      $o("authPass").value = "";
      msg("");
      paint(); await sync(false);
      toast("Вы вошли как " + (session ? session.nick : ""));
      closeAuth();
    } catch (e) { msg(human(e)); }
    $o("authSubmit").disabled = false;
  }
  function logout() {
    api("/auth/v1/logout", {method: "POST", token: session && session.access}).catch(() => {});
    session = null; saveSession(); paint(); closeAuth(); toast("Вы вышли из аккаунта");
    if (currentView === "leaders") renderLeaders();
  }

  // ---------- интерфейс ----------
  function setMode(m) {
    mode = m;
    document.querySelectorAll("[data-auth]").forEach(b => b.classList.toggle("on", b.dataset.auth === m));
    $o("authNickRow").classList.toggle("hidden", m !== "register");
    $o("authSubmit").textContent = m === "register" ? "Создать аккаунт" : "Войти";
    $o("authPass").autocomplete = m === "register" ? "new-password" : "current-password";
    $o("authHint").textContent = m === "register"
      ? "Аккаунт нужен, чтобы войти с другого компьютера со всем прогрессом и попасть в таблицу лидеров."
      : "Войдите, чтобы вернуть свой прогресс на этом устройстве.";
    $o("authMsg").textContent = "";
  }
  function openAuth() {
    paint(); setMode(mode);
    $o("authOverlay").classList.remove("hidden");
    (session ? $o("authLogout") : $o("authEmail")).focus();
  }
  function closeAuth() { $o("authOverlay").classList.add("hidden"); }
  const isOpen = () => !$o("authOverlay").classList.contains("hidden");
  function paint() {
    const label = session ? (session.nick || "Аккаунт") : "Войти";
    $o("accountBtn").title = session ? "Аккаунт: " + label : "Войти или зарегистрироваться";
    $o("accountBtn").classList.toggle("on", !!session);
    $o("authOut").classList.toggle("hidden", !!session);
    $o("authIn").classList.toggle("hidden", !session);
    if (session) {
      $o("authWho").textContent = session.nick || "Аккаунт";
      $o("authMail").textContent = session.email || "";
      $o("authSync").textContent = busy ? "Синхронизация…" : lastSync ? "Прогресс сохранён в аккаунте в " + lastSync + "." : "Прогресс сохраняется в аккаунте после каждого упражнения.";
    }
    if (typeof Profile !== "undefined" && currentView === "profile") Profile.render();
    const st = $o("settingsAccount"); if (st) st.textContent = session ? "Вы вошли как " + (session.nick || session.email) : "Не выполнен вход";
  }

  // ---------- таблица лидеров ----------
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  function drawLeaders(rows, body) {
    body.innerHTML = rows.length ? rows.map((r, i) => `<tr class="${session && session.nick && r.nickname.toLowerCase() === session.nick.toLowerCase() ? "me" : ""}"><td class="lb-pos">${i + 1}</td><td><button type="button" class="lb-nick" data-nick="${esc(r.nickname)}">${esc(r.nickname)}</button></td><td class="lb-num">${r.wpm}</td><td class="lb-num">${r.accuracy}%</td><td>${new Date(r.created_at).toLocaleDateString("ru-RU")}</td></tr>`).join("")
        : '<tr><td colspan="5" class="muted-text">Пока никого нет. Пройдите забег на минуту, и вы будете первым.</td></tr>';
  }
  async function renderLeaders() {
    const body = $o("lbBody"), note = $o("lbNote");
    note.textContent = "Загрузка…";
    try {
      const days = $o("lbPeriod").value === "week" ? 7 : null;
      const ck = "lb:" + $o("lbLayout").value + ":" + days, cached = cacheGet(ck);
      if (cached) drawLeaders(cached, body);
      let rows;
      try { rows = await api("/rest/v1/rpc/leaderboard", {method: "POST", body: {p_layout: $o("lbLayout").value, p_days: days}}); cacheSet(ck, rows); }
      catch (e) { if (cached) { note.textContent = "Нет связи с сервером, показан последний сохранённый список."; return; } throw e; }
      drawLeaders(rows, body);
      note.textContent = session ? "Вы вошли как " + (session.nick || session.email) + ". Результат забега попадает сюда автоматически." : "Чтобы попасть в таблицу, войдите в аккаунт.";
    } catch (e) { body.innerHTML = ""; note.textContent = human(e); }
  }

  // ---------- хуки из приложения ----------
  function afterExercise(exMode_, m) {
    const extra = $o("resultExtra");
    if (exMode_ === "timed") {
      if (!session) { extra.insertAdjacentHTML("beforeend", '<p class="muted-text">Войдите в аккаунт, чтобы попасть в таблицу лидеров.</p>'); }
      else if (m.accuracy < 85) { extra.insertAdjacentHTML("beforeend", '<p class="muted-text">В таблицу попадают забеги с точностью от 85%.</p>'); }
      else {
        const rec = {user_id: session.uid, nickname: session.nick, mode: "timed", layout: settings.layout === "en" ? "en" : "ru", wpm: Math.max(1, Math.round(m.speed / 5)), accuracy: m.accuracy};
        token().then(t => api("/rest/v1/scores", {method: "POST", token: t, prefer: "return=minimal", body: rec}))
          .then(() => extra.insertAdjacentHTML("beforeend", "<p>Результат отправлен в таблицу лидеров ✓</p>"))
          .catch(() => extra.insertAdjacentHTML("beforeend", '<p class="muted-text">Не удалось отправить результат в таблицу: нет связи.</p>'));
      }
    }
    schedulePush();
  }

  function init() {
    $o("accountBtn").addEventListener("click", () => showView("profile"));
    $o("settingsAccountBtn").addEventListener("click", openAuth);
    $o("authClose").addEventListener("click", closeAuth);
    $o("authOverlay").addEventListener("mousedown", (e) => { if (e.target === $o("authOverlay")) closeAuth(); });
    document.querySelectorAll("[data-auth]").forEach(b => b.addEventListener("click", () => setMode(b.dataset.auth)));
    $o("authOut").addEventListener("submit", (e) => { e.preventDefault(); submit(); });
    $o("authLogout").addEventListener("click", logout);
    $o("lbBody").addEventListener("click", (e) => { const b = e.target.closest("[data-nick]"); if (b && typeof Profile !== "undefined") Profile.showUser(b.dataset.nick); });
    $o("authSyncBtn").addEventListener("click", () => sync(true));
    ["lbLayout", "lbPeriod"].forEach(id => $o(id).addEventListener("change", renderLeaders));
    $o("lbRefresh").addEventListener("click", renderLeaders);
    $o("lbPlay").addEventListener("click", () => { settings.mode = "timed"; saveSettings(); showView("train"); restart(); });
    window.addEventListener("keydown", (e) => { if (isOpen() && e.key === "Escape") { e.stopImmediatePropagation(); e.preventDefault(); closeAuth(); } }, true);
    $o("lbLayout").value = settings.layout === "en" ? "en" : "ru";
    paint();
    if (session) { loadNick().catch(() => {}).then(() => { paint(); return sync(false); }); }
  }
  init();
  return {renderLeaders, afterExercise, mergeData, hasProgress, schedulePush, isLogged: () => !!session, publicProfile, nick: () => (session && session.nick) || "", open: openAuth};
})();
