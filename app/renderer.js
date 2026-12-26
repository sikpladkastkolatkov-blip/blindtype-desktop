// ===== Данные упражнений =====
const wordBankRu = (
  "солнце дорога клавиша пальцы скорость точность комната время работа весна машина книга город облако система музыка природа встреча задача команда " +
  "спокойно быстро правильно сегодня каждый новый сильный интересный вместе вперед фильм фонарь фабрика форма фрукты февраль физика формула флаг фото " +
  "цветок центр цель цена цирк царь цифра целый концерт улица щека щука щит площадь товарищ овощи помощь общий щенок щель ощущение " +
  "этаж экран эхо энергия этот эпоха экзамен эстафета электричество поэт жизнь жук жара жена железо журнал должен можно важный " +
  "хлеб холод хороший художник хозяин храм хвост воздух йогурт мой твой край музей чай герой юг юбка юноша юмор люблю июль " +
  "яблоко язык ясно ягода яркий ящик январь заря зима звезда здание зеркало зебра знание объект подъезд съезд объявление субъект изъян " +
  "зубы зверь берег ветер вечер дерево друг есть живой забота игра идея камень картина лампа лето мост небо облачко окно ответ пример река рука " +
  "сад слово собака стол страна улыбка успех утро хобби цвет число читать шарик школа шляпа щётка шум эхо юмор радость история сила тишина " +
  "четверг пятница суббота вторник среда понедельник воскресенье зимний летний осенний весенний бегать прыгать думать видеть слышать писать читать " +
  "печатать учиться тренироваться стараться получать побеждать продолжать начинать заканчивать выбирать"
).split(/\s+/).filter(Boolean).filter((w, i, a) => a.indexOf(w) === i && !/ё/.test(w));
const rowsRu = [
  ["ё","1","2","3","4","5","6","7","8","9","0","-","=","Backspace"],
  ["й","ц","у","к","е","н","г","ш","щ","з","х","ъ"],
  ["ф","ы","в","а","п","р","о","л","д","ж","э"],
  ["я","ч","с","м","и","т","ь","б","ю",",","."],
  [" "]
];
const codeToCharRu = {
  Backquote:"ё",Digit1:"1",Digit2:"2",Digit3:"3",Digit4:"4",Digit5:"5",Digit6:"6",Digit7:"7",Digit8:"8",Digit9:"9",Digit0:"0",
  Minus:"-",Equal:"=",KeyQ:"й",KeyW:"ц",KeyE:"у",KeyR:"к",KeyT:"е",KeyY:"н",KeyU:"г",KeyI:"ш",KeyO:"щ",KeyP:"з",
  BracketLeft:"х",BracketRight:"ъ",KeyA:"ф",KeyS:"ы",KeyD:"в",KeyF:"а",KeyG:"п",KeyH:"р",KeyJ:"о",KeyK:"л",KeyL:"д",
  Semicolon:"ж",Quote:"э",KeyZ:"я",KeyX:"ч",KeyC:"с",KeyV:"м",KeyB:"и",KeyN:"т",KeyM:"ь",Comma:"б",Period:"ю",Slash:".",Space:" "
};
const rowsEn = [
  ["`","1","2","3","4","5","6","7","8","9","0","-","=","Backspace"],
  ["q","w","e","r","t","y","u","i","o","p","[","]"],
  ["a","s","d","f","g","h","j","k","l",";","'"],
  ["z","x","c","v","b","n","m",",",".","/"],
  [" "]
];
const codeToCharEn = {
  Backquote:"`",Digit1:"1",Digit2:"2",Digit3:"3",Digit4:"4",Digit5:"5",Digit6:"6",Digit7:"7",Digit8:"8",Digit9:"9",Digit0:"0",
  Minus:"-",Equal:"=",KeyQ:"q",KeyW:"w",KeyE:"e",KeyR:"r",KeyT:"t",KeyY:"y",KeyU:"u",KeyI:"i",KeyO:"o",KeyP:"p",
  BracketLeft:"[",BracketRight:"]",KeyA:"a",KeyS:"s",KeyD:"d",KeyF:"f",KeyG:"g",KeyH:"h",KeyJ:"j",KeyK:"k",KeyL:"l",
  Semicolon:";",Quote:"'",KeyZ:"z",KeyX:"x",KeyC:"c",KeyV:"v",KeyB:"b",KeyN:"n",KeyM:"m",Comma:",",Period:".",Slash:"/",Space:" "
};
const wordBankEn = (
  "time people year way day man thing woman life child world school state family student group country problem hand part place case week company system program question work government number night point home water room mother area money story fact month lot right study book eye job word business issue side kind head house service friend father power hour game line end member law car city community name president team minute idea kid body information back parent face others level office door health person art war history party result change morning reason research girl guy moment air teacher force education " +
  "keyboard finger speed accuracy typing practice lesson letter sentence screen window button table chair garden river mountain forest ocean island bridge market street window pocket candle blanket jacket button pillow ladder bucket basket pencil marker folder notebook camera battery charger speaker headphone cable signal engine wheel rocket planet star cloud storm thunder breeze sunrise sunset shadow mirror puzzle secret journey adventure silver golden purple orange yellow quiet gentle quick steady strong simple clever bright smooth fresh warm calm brave honest happy lucky " +
  "write read learn teach build create improve repeat focus watch listen follow choose carry bring begin finish travel gather answer explain remember imagine decide include continue happen walk talk run jump think sleep dream smile laugh cook paint draw sing dance climb swim drive cross open close"
).split(/\s+/).filter(Boolean).filter((w, i, a) => a.indexOf(w) === i);
const sentenceBankEn = [
  "Practice a little every day and your fingers will remember the keys.","The quick brown fox jumps over the lazy dog.","A good habit grows from small steps taken each morning.",
  "Keep your wrists relaxed and let your fingers do the work.","She opened the window and listened to the rain.","We walked along the river until the sun went down.",
  "Slow and steady typing beats fast and careless typing.","The old lighthouse has guided ships for over a hundred years.","Please close the door because it is getting cold outside.",
  "My brother builds bridges and enjoys playing the guitar.","Fresh bread and hot coffee made the kitchen smell wonderful.","Every expert was once a beginner who refused to quit.",
  "The train leaves from the second platform at noon.","He found a tiny hedgehog in the garden and brought it some water.","Rhythm matters more than speed, and speed will come on its own.",
  "A calm mind and relaxed shoulders help you make fewer mistakes.","The children built a sandcastle and decorated it with shells.","Thank you for your help, we could not have done it without you.",
  "Autumn leaves turn yellow and red before they fall to the ground.","The teacher explained the task so clearly that everyone understood.","Look at the screen, not at the keyboard, and trust your hands.",
  "Tomorrow I will begin again and try a little harder.","The mountains stay covered with snow even in the warmest days of summer.","Music helps me focus and forget that I am tired.",
  "A short walk in fresh air is the best cure for a long day.","Mistakes are not a reason to stop, but a reason to pay attention.","Ten minutes every day is better than one hour once a week.",
  "The cat sat quietly on the windowsill and watched the birds outside.","Stars shine brightly over the quiet night city.","Each finger has its own keys, and each key has its own place.",
  "We agreed to meet near the fountain in the center of town.","The new phone is fast and the battery lasts all day long.","Good friends make even a rainy day feel warm and cozy.",
  "The path led through the forest to a small and peaceful lake.","Patience and practice turn effort into skill.","First think, then speak, and then type it without looking."
];
const keyboard = document.getElementById("keyboard");
const promptEl = document.getElementById("promptText");
const modal = document.getElementById("resultModal");
const $ = (id) => document.getElementById(id);

// ===== Хранилище (localStorage с защитой от ошибок) =====
const DATA_KEY = "sneis-data-v1", SET_KEY = "sneis-settings-v1";
const defaultData = () => ({chars: {}, totals: {exercises: 0, chars: 0, seconds: 0, bestSpeed: 0, perfect: 0, fixer: 0, sentences: 0, weakEx: 0, bestAcc: 0, perfectRun: 0, bestPerfectRun: 0, combo: 0, records: 0, maxDayEx: 0, early: 0, owl: 0}, days: {}, goalDays: {}, ach: {}});
const defaultSettings = {theme: "dark", fontSize: 26, uiScale: 1, showKeyboard: true, showHands: true, alwaysOnTop: false, words: 24, layout: "ru", dailyExercises: 25, soundKey: false, soundType: "click", soundErr: false, mode: "normal", xmas: true, xmasAnim: true, xmasMusic: true, xmasVol: 15};
function readStore(key, def) {
  try { const raw = localStorage.getItem(key); if (raw) return {...def, ...JSON.parse(raw)}; } catch (e) {}
  return {...def};
}
function writeStore(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }
let data = readStore(DATA_KEY, defaultData());
data.totals = {...defaultData().totals, ...data.totals};
let settings = readStore(SET_KEY, defaultSettings);
const saveData = () => writeStore(DATA_KEY, data);
const saveSettings = () => writeStore(SET_KEY, settings);
const todayKey = () => new Date().toLocaleDateString("sv-SE");
function dayRecord(key = todayKey()) { return data.days[key] || (data.days[key] = {chars: 0, ex: 0}); }

// ===== Состояние упражнения =====
let rows = rowsRu, codeToChar = codeToCharRu, wordBank = wordBankRu, sentenceBank = null;
const isEn = () => settings.layout === "en";
const TIMED_SECONDS = 60;
let exMode = "normal", target = "", typed = "", startedAt = null, timerId = null, finished = false, ks = 0, ms = 0, weakActive = false, currentView = "train", unsaved = 0;

// ===== Проблемные буквы =====
function weakLetters(limit = 5) {
  const list = [];
  for (const [ch, s] of Object.entries(data.chars)) {
    if (!(isEn() ? /[a-z]/ : /[а-я]/).test(ch) || s.a < 6 || s.e < 2) continue;
    const rate = s.e / s.a;
    if (rate >= 0.08) list.push({ch, rate, a: s.a, e: s.e, score: rate * Math.log(2 + s.a)});
  }
  return list.sort((x, y) => y.score - x.score).slice(0, limit);
}
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
const sentenceBankRu = [
  "Жизнь прекрасна, когда рядом хорошие друзья.","Утром я пью горячий чай и читаю новости.","Мы поехали в горы, чтобы увидеть восход солнца.",
  "Хороший разговор лучше долгого молчания.","Весной в нашем городе цветут яблони и сирень.","Каждый день нужно делать маленький шаг вперед.",
  "Книга открывает перед нами целый мир.","Скорость приходит с практикой, а точность с вниманием.","На улице идет дождь, но дома тепло и уютно.",
  "Мой друг очень любит играть на гитаре по вечерам.","Река медленно течет между зеленых холмов.","Если долго тренироваться, пальцы начнут находить буквы сами.",
  "Вечером мы всей семьей собираемся за большим столом.","Старый маяк стоит на берегу уже сто лет.","Кошка тихо сидит на подоконнике и смотрит на птиц.",
  "Терпение и труд все перетрут.","Без труда не вытянешь и рыбку из пруда.","Одна голова хорошо, а две лучше.","Семь раз отмерь, один раз отрежь.",
  "Не имей сто рублей, а имей сто друзей.","Повторение мать учения.","Лучше поздно, чем никогда.","Ученье свет, а неученье тьма.","Что посеешь, то и пожнешь.",
  "Утро вечера мудренее.","Работа не волк, в лес не убежит.","Тише едешь, дальше будешь.","Красота спасет мир, а доброта согреет сердце.",
  "Завтра я начну заниматься еще усерднее.","Осенью листья на деревьях становятся желтыми и красными.","Зимой снег покрывает поля тонким белым одеялом.",
  "Летом мы купаемся в озере и жарим картошку на костре.","В библиотеке всегда тихо, и там приятно думать.","Мой брат работает инженером и строит большие мосты.",
  "Сегодня я выучил несколько новых слов и очень этому рад.","Хорошая шутка поднимает настроение всей команде.","Самолет плавно набрал высоту и скрылся в облаках.",
  "Поезд отправляется со второго пути ровно в полдень.","На рынке продают свежие овощи, фрукты и душистый мед.","Художник долго смотрел на картину и наконец улыбнулся.",
  "Музыка помогает сосредоточиться и забыть об усталости.","Дорога к успеху начинается с первого шага.","Чтобы печатать быстро, не нужно смотреть на клавиатуру.",
  "Держи спину прямо, а запястья на весу.","Каждый палец отвечает за свои клавиши.","Мягко нажимай на клавиши и не торопись.",
  "Лучше печатать медленно и без ошибок, чем быстро и с ошибками.","Ритм важнее скорости, потому что скорость придет сама.","Среднему ряду нужно уделять особое внимание.",
  "Сегодня отличный день, чтобы научиться новому.","Звезды ярко светят над тихим ночным городом.","Мальчик нашел в саду маленького ежика и принес его домой.",
  "Бабушка печет пироги с капустой и яблоками.","Мы с друзьями ходили в кино на новый фильм.","Телефон зазвонил в самый неподходящий момент.",
  "Ветер раскачивал ветки, и на землю падали шишки.","В комнате пахло свежим хлебом и кофе.","Спортсмены тренируются каждый день, чтобы стать лучше.",
  "Учитель объяснил задачу так просто, что все сразу поняли.","Врач посоветовал больше гулять на свежем воздухе.","Фермер рано утром вышел в поле проверить урожай.",
  "Электричество появилось в нашей деревне давно.","Эхо в пещере повторило каждое сказанное слово.","Этот экзамен я сдам, потому что хорошо подготовился.",
  "Щенок радостно виляет хвостом и просит поиграть.","Цветы на окне поливают каждое утро.","Ящик с инструментами стоит в гараже на нижней полке.",
  "Юноша мечтает стать капитаном и увидеть далекие страны.","Объявление о концерте повесили на дверях школы.","Подъезд нашего дома недавно покрасили в светлый цвет.",
  "Съезд делегатов начнется в понедельник утром.","Фонарь освещает дорожку, по которой мы идем домой.","Шарик улетел высоко в небо, и малыш помахал ему рукой.",
  "Чайка кричит над морем, а волны бьются о скалы.","Жираф дотянулся до самых верхних листьев на дереве.","Хозяйка накрыла стол и позвала всех к ужину.",
  "Цирк приехал в город, и афиши появились на каждом углу.","Дождь закончился, и над полями появилась радуга.","Космонавт посмотрел в иллюминатор и увидел нашу планету.",
  "Лодка тихо скользила по воде, оставляя за собой легкий след.","Мама попросила меня купить хлеб, молоко и немного сыра.",
  "Новый телефон работает быстро, а батарея держит заряд целый день.","Мы договорились встретиться возле фонтана в центре города.",
  "Горы покрыты снегом даже в самые жаркие дни лета.","Сначала подумай, а потом говори.","Маленькие победы каждый день приводят к большим результатам.",
  "Спокойный темп и ровное дыхание помогают не делать ошибок.","Ошибки это не повод останавливаться, а повод стать внимательнее.",
  "Тренировка по десять минут в день лучше, чем час раз в неделю.","Сильные руки печатают точно, когда они расслаблены.",
  "Рассвет окрасил небо в нежные розовые и золотые цвета.","Старая яблоня во дворе каждый год дает много плодов.","Птицы вернулись с юга, и в роще стало шумно.",
  "Тропинка вела через лес к небольшому озеру.","На берегу мы разожгли костер и пели песни.","Соседи подарили нам банку варенья из малины.",
  "Дети строят замок из песка и украшают его ракушками.","Спасибо за помощь, без вас мы бы не справились.","Пожалуйста, закрой окно, потому что на улице холодно.",
  "Здравствуйте, меня зовут Алексей, и я учусь печатать вслепую.","Добрый вечер, как прошел ваш день.","До встречи завтра в то же время.",
  "Погода сегодня просто замечательная, и настроение отличное.","Я люблю читать книги про путешествия и приключения.",
  "Чтобы стать мастером, нужно много терпения и желания.","Каждая буква на клавиатуре имеет свое место.",
  "Хорошая привычка формируется за несколько недель регулярных занятий.","Тишина в лесу успокаивает лучше любых слов."
];
function makeSentences() {
  const n = Math.max(12, Number(settings.words) || 24), pool = [...(isEn() ? sentenceBankEn : sentenceBankRu)].sort(() => Math.random() - 0.5), out = [];
  let words = 0;
  for (const s of pool) { out.push(s); words += s.split(" ").length; if (words >= n) break; }
  return out.join(" ");
}
function makeText(more) {
  const wordBank = isEn() ? wordBankEn : wordBankRu;
  if (settings.mode === "sentences") { weakActive = false; return makeSentences(); }
  const n = more ? 30 : settings.mode === "timed" ? 30 : Math.max(12, Number(settings.words) || 24), weak = settings.mode === "weak" && !more ? weakLetters(4).map(w => w.ch) : [];
  weakActive = weak.length > 0;
  const weighted = [];
  if (weakActive) for (const w of wordBank) { const s = [...w].filter(c => weak.includes(c)).length; for (let i = 0; i < s; i++) weighted.push(w); }
  const words = [];
  for (let i = 0; i < n; i++) {
    let w, tries = 0;
    do { w = weakActive && weighted.length && Math.random() < 0.85 ? pick(weighted) : pick(wordBank); } while (w === words[i - 1] && ++tries < 8);
    words.push(w);
  }
  return words.join(" ");
}

// ===== Клавиатура =====
function createKeyboard() {
  keyboard.innerHTML = "";
  rows.forEach((row) => {
    const rowEl = document.createElement("div");
    rowEl.className = "key-row";
    row.forEach((label) => {
      const key = document.createElement("div");
      key.className = "key";
      key.dataset.char = label;
      if (fingerOf[label]) key.dataset.finger = fingerOf[label];
      key.textContent = label === " " ? "Пробел" : label;
      if (label === "Backspace") key.classList.add("wide");
      if (label === " ") key.classList.add("space");
      rowEl.appendChild(key);
    });
    keyboard.appendChild(rowEl);
  });
}
function keyForChar(char) {
  const normalized = char?.toLowerCase();
  return [...keyboard.querySelectorAll(".key")].find(el => el.dataset.char === normalized);
}
function markWeakKeys() {
  const weak = new Set(weakLetters(5).map(w => w.ch));
  keyboard.querySelectorAll(".key").forEach(k => k.classList.toggle("weak", weak.has(k.dataset.char)));
}
function highlightNext() {
  keyboard.querySelectorAll(".key.active").forEach(k => k.classList.remove("active"));
  const next = target[typed.length];
  if (next !== undefined) keyForChar(next)?.classList.add("active");
  setActiveFinger(next);
}
function flashKey(el, cls) {
  if (!el) return;
  el.classList.remove("pressed", "error");
  void el.offsetWidth;
  el.classList.add(cls);
  setTimeout(() => el.classList.remove(cls), 170);
}

// ===== Отрисовка упражнения =====
function renderPrompt() {
  promptEl.innerHTML = "";
  for (let i = 0; i < target.length; i++) {
    const span = document.createElement("span");
    const isSpace = target[i] === " ";
    const state = i < typed.length ? (typed[i] === target[i] ? "correct" : "incorrect") : i === typed.length ? "current" : "";
    // Текущий/ошибочный пробел рисуем видимым (два неразрывных), иначе подчёркивание в конце слова пропадает.
    // \u200b после них сохраняет возможность переноса строки.
    span.textContent = isSpace && state !== "correct" ? "\u00a0\u00a0\u200b" : target[i];
    if (state) span.className = state;
    promptEl.appendChild(span);
  }
  const progress = Math.min(100, Math.round(typed.length / target.length * 100));
  $("progressText").textContent = progress + "%";
  $("progressBar").style.width = progress + "%";
  promptEl.querySelector(".current")?.scrollIntoView({block: "nearest"});
}
function getMetrics() {
  let correct = 0;
  for (let i = 0; i < typed.length; i++) if (typed[i] === target[i]) correct++;
  let elapsed = startedAt ? Math.max(1, (Date.now() - startedAt) / 1000) : 0;
  if (exMode === "timed") elapsed = Math.min(elapsed, TIMED_SECONDS);
  return {correct, errors: ms, accuracy: ks ? Math.max(0, Math.round((ks - ms) / ks * 100)) : 100, speed: elapsed ? Math.round(correct / elapsed * 60) : 0, elapsed};
}
const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s) % 60).padStart(2, "0")}`;
function updateStats() {
  const m = getMetrics();
  $("speedStat").textContent = Math.round(m.speed / 5);
  $("speedSub").textContent = "слов в минуту";
  $("accuracyStat").textContent = m.accuracy + "%";
  $("errorsStat").textContent = m.errors;
  if (exMode === "timed") {
    $("timeStat").textContent = formatTime(Math.max(0, Math.ceil(TIMED_SECONDS - m.elapsed)));
    const pr = Math.min(100, Math.round(m.elapsed / TIMED_SECONDS * 100));
    $("progressText").textContent = pr + "%"; $("progressBar").style.width = pr + "%";
    if (startedAt && !finished && Date.now() - startedAt >= TIMED_SECONDS * 1000) finish();
  } else $("timeStat").textContent = formatTime(m.elapsed);
}
const dailyGoal = () => Math.max(25, Math.min(500, Math.round(Number(settings.dailyExercises)) || 25));
function updateGoal() {
  const goal = todayGoal(), done = dayRecord().ex, dim = flameState().state === "dim";
  $("goalStat").textContent = done;
  $("goalOf").textContent = done >= goal && !dim ? "цель выполнена ✓" : dim ? `/ ${goal} упр. · вернуть огонёк` : `/ ${goal} упр.`;
  $("goalBar").style.width = Math.min(100, done / goal * 100) + "%";
  $("goalBar").parentElement.classList.toggle("done", done >= goal);
}
function renderWeakStrip() {
  const weak = weakLetters(5), el = $("weakStrip");
  if (!weak.length) { el.innerHTML = '<span class="muted-text">Проблемные буквы появятся здесь, когда накопится статистика ошибок.</span>'; return; }
  el.innerHTML = '<span class="muted-text">Проблемные буквы:</span>' + weak.map(w => `<span class="chip"><b>${w.ch}</b> ${Math.round(w.rate * 100)}%</span>`).join("");
}
function updateModeTitle() {
  $("modeTitle").textContent = settings.mode === "timed" ? "На время — 1 минута" : settings.mode === "sentences" ? "Предложения"
    : settings.mode === "weak" ? (weakActive ? "Проблемные буквы" : "Проблемные буквы (пока нет данных — обычный текст)") : "Случайный текст";
  $("modeSelect").value = settings.mode;
}

// ===== Звук =====
let audioCtx = null, noiseBuf = null, master = null;
const ctx_ = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    master = audioCtx.createGain(); master.gain.value = 0.9;
    const comp = audioCtx.createDynamicsCompressor(); master.connect(comp); comp.connect(audioCtx.destination);
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
};
// Мягкий тон: плавное нарастание (без щелчка), экспоненциальное затухание, необязательный фильтр
function tone(freq, dur, vol, type = "sine", o = {}) {
  try {
    const c = ctx_(), t = c.currentTime + (o.delay || 0), osc = c.createOscillator(), g = c.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + dur);
    const att = o.attack || 0.004;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let out = osc;
    if (o.lp) { const f = c.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = o.lp; osc.connect(f); out = f; }
    out.connect(g); g.connect(master); osc.start(t); osc.stop(t + dur + 0.02);
  } catch (e) {}
}
function noise(dur, vol, freq, q = 0.8, kind = "bandpass", delay = 0) {
  try {
    const c = ctx_(), t = c.currentTime + delay;
    if (!noiseBuf) { noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    src.buffer = noiseBuf; f.type = kind; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(master); src.start(t, Math.random() * 0.5, dur + 0.02);
  } catch (e) {}
}
const jit = (v, p = 0.06) => v * (1 + (Math.random() * 2 - 1) * p);
const PENTA = [262, 294, 330, 392, 440, 523, 587];
// Звуки нажатия: тихие, округлые, без резких высоких частот
const KEY_SOUNDS = {
  click: ["Мягкий клик", () => { noise(0.035, 0.12, jit(1500), 0.6, "lowpass"); tone(jit(520), 0.06, 0.03, "sine", {to: 330}); }],
  mech: ["Тихая механика", () => { noise(0.04, 0.14, jit(1100), 0.7, "lowpass"); tone(jit(160), 0.08, 0.05, "sine", {to: 100}); noise(0.03, 0.05, 2400, 0.8, "bandpass", 0.035); }],
  wood: ["Дерево", () => { tone(jit(420), 0.07, 0.07, "triangle", {to: 260, lp: 1400}); noise(0.03, 0.08, jit(800), 1.2); }],
  typewriter: ["Печатная машинка", () => { noise(0.04, 0.16, jit(1800), 0.7, "lowpass"); tone(jit(120), 0.09, 0.06, "sine", {to: 80}); tone(jit(1900), 0.05, 0.012, "sine", {delay: 0.02}); }],
  bubble: ["Пузырёк", () => tone(jit(440, 0.15), 0.1, 0.06, "sine", {to: 880, attack: 0.008})],
  drop: ["Капля", () => tone(jit(820, 0.08), 0.16, 0.06, "sine", {to: 420, attack: 0.006})],
  bell: ["Колокольчик", () => { const n = PENTA[Math.floor(Math.random() * 5) + 2]; tone(n, 0.45, 0.045, "sine"); tone(n * 2.76, 0.25, 0.01, "sine"); }],
  piano: ["Пианино", () => { const n = PENTA[Math.floor(Math.random() * 5)]; tone(n, 0.42, 0.06, "triangle", {lp: 2400}); tone(n * 2, 0.25, 0.015, "sine"); }],
  marimba: ["Маримба", () => { const n = PENTA[Math.floor(Math.random() * 7)]; tone(n, 0.22, 0.07, "sine", {attack: 0.002}); tone(n * 4, 0.05, 0.02, "sine"); }]
};
const errorSound = () => { tone(150, 0.16, 0.06, "sine", {to: 105, attack: 0.006}); };
function playKeySound() { (KEY_SOUNDS[settings.soundType] || KEY_SOUNDS.click)[1](); }

// ===== Достижения =====
const dayKey = (off = 0) => { const d = new Date(); d.setDate(d.getDate() + off); return d.toLocaleDateString("sv-SE"); };
const isDone = k => !!(data.goalDays[k] || (data.restored && data.restored[k]));
const chainEnding = off => { let n = 0; while (isDone(dayKey(off - n))) n++; return n; };
const plural = (n, a, b, c) => { const m = n % 100, k = n % 10; return m > 10 && m < 20 ? c : k === 1 ? a : k >= 2 && k <= 4 ? b : c; };
const daysWord = n => plural(n, "день", "дня", "дней");
// Состояние огонька: lit — цель сегодня выполнена, alive — серия жива, цель ещё впереди,
// dim — пропущен ровно один день (можно вернуть, выполнив две цели), out — серия прервалась.
// Вернуть огонёк можно не чаще раза в 7 дней. Сколько дней ждать до следующего возврата (0 — можно сейчас).
function restoreWait() {
  const last = data.lastRestore; if (!last) return 0;
  const days = Math.round((new Date(dayKey(0) + "T00:00:00") - new Date(last + "T00:00:00")) / 86400000);
  return Math.max(0, 7 - days);
}
function flameState() {
  if (isDone(dayKey(0))) return {state: "lit", n: chainEnding(0), prev: 0, last: dayKey(0)};
  if (isDone(dayKey(-1))) return {state: "alive", n: chainEnding(-1), prev: 0, last: dayKey(-1)};
  for (let i = 2; i <= 400; i++) if (isDone(dayKey(-i))) {
    const prev = chainEnding(-i);
    if (i === 2 && restoreWait() === 0) return {state: "dim", n: prev, prev, last: dayKey(-i)};
    return {state: "out", n: 0, prev, last: dayKey(-i), locked: i === 2};
  }
  return {state: "out", n: 0, prev: 0, last: ""};
}
const streakDays = () => flameState().n;
const todayGoal = () => flameState().state === "dim" ? dailyGoal() * 2 : dailyGoal();

// ===== Пламя: чем длиннее серия, тем оно больше, ярче и жарче =====
const flameLevel = n => n >= 100 ? 6 : n >= 30 ? 5 : n >= 14 ? 4 : n >= 7 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0;
const FLAME_SVG = '<svg class="flame-svg" viewBox="0 0 64 64"><path class="fl-l" d="M12 47c-4-9 0-17 5-22 0 7 5 10 5 18 0 6-3 10-6 10s-3-3-4-6z"/><path class="fl-r" d="M52 47c4-9 0-17-5-22 0 7-5 10-5 18 0 6 3 10 6 10s3-3 4-6z"/><path class="fl-out" d="M32 4c2 10 12 14 16 26 4 12-3 28-16 28S12 44 16 32c2-6 6-8 8-14 4 4 4 8 6 8 2-6 0-14 2-22z"/><path class="fl-in" d="M32 30c1 6 8 8 8 15 0 6-4 10-8 10s-8-4-8-10c0-4 3-6 4-10 2 2 3 3 4 5z"/><path class="fl-core" d="M32 38c1 4 5 6 5 10 0 3-2 5-5 5s-5-2-5-5c0-3 2-5 3-7 1 1 2 1 2 2z"/></svg>';
function paintFlame(el, n, mode) {
  const lvl = mode === "lit" || mode === "pending" ? flameLevel(n) : 0;
  el.className = `flame lv${lvl} ${mode}`;
  if (!el.firstChild) el.innerHTML = FLAME_SVG + '<span class="fl-sparks"></span>';
  const sp = el.querySelector(".fl-sparks"), count = mode === "lit" ? [0, 0, 2, 4, 7, 11, 16][lvl] : 0;
  if (sp.dataset.count !== String(count)) {
    sp.dataset.count = count;
    sp.innerHTML = Array.from({length: count}, () => `<i style="--x:${(Math.random() * 60 - 30).toFixed(0)}%;--s:${(3 + Math.random() * 5).toFixed(1)}px;--d:${(1.2 + Math.random() * 1.6).toFixed(2)}s;--dl:${(Math.random() * 2).toFixed(2)}s"></i>`).join("");
  }
  el.style.setProperty("--spd", (1.8 - lvl * 0.2).toFixed(2) + "s");
}
function renderStreak() {
  const st = flameState(), ex = dayRecord().ex, goal = todayGoal();
  const mode = st.state === "lit" ? "lit" : st.state === "alive" ? "pending" : st.state;
  paintFlame($("streakFlame"), st.n, mode);
  $("streakNum").textContent = st.state === "dim" ? st.prev : st.n;
  $("streakSub").textContent = st.state === "lit" ? plural(st.n, "день в ударе", "дня в ударе", "дней в ударе")
    : st.state === "alive" ? `сегодня ${Math.min(ex, goal)} / ${goal} упр.`
    : st.state === "dim" ? `притух · ${Math.min(ex, goal)} / ${goal} упр.` : `начни серию · ${Math.min(ex, goal)} / ${goal}`;
  $("streakBadge").className = "streak " + mode;
}
// kind: lit | restored | dim | out
function showStreakCelebration(kind = "lit") {
  const st = flameState(), g = dailyGoal(), ov = $("streakOverlay");
  const n = kind === "dim" || kind === "out" ? st.prev : st.n;
  const lvl = kind === "lit" || kind === "restored" ? flameLevel(n) : 0;
  ov.className = `streak-overlay so-${kind} so-lv${lvl}`;
  $("soNum").textContent = n;
  const w = daysWord(n);
  $("soLabel").textContent = kind === "dim" ? "Огонёк притух" : kind === "out" ? "Огонёк погас" : kind === "restored" ? "Огонёк вернулся!" : plural(n, "день в ударе", "дня в ударе", "дней в ударе");
  $("soSub").textContent = kind === "dim" ? `Вчера цель не выполнена, но серия из ${n} ${plural(n, "дня", "дней", "дней")} ещё жива. Выполни сегодня две цели — ${g * 2} упражнений, и огонёк вернётся. Вернуть огонёк можно раз в неделю.`
    : kind === "out" && st.locked ? `Вчера цель не выполнена, а огонёк уже возвращали на этой неделе — вернуть можно раз в 7 дней (ещё ${restoreWait()} ${daysWord(restoreWait())}). Серия из ${n} ${plural(n, "дня", "дней", "дней")} прервалась. Начни новую: выполни цель на день — ${g} упражнений.`
    : kind === "out" ? `Серия из ${n} ${w === "день" ? "дня" : "дней"} прервалась. Начни новую: выполни цель на день — ${g} упражнений.`
    : kind === "restored" ? "Две цели за один день — серия продолжается. Не дай ему погаснуть снова!"
    : n === 1 ? "Огонёк зажжён! Возвращайся завтра, чтобы не дать ему погаснуть." : "Цель на день выполнена. Приходи завтра и продолжай серию!";
  $("soBtn").textContent = kind === "dim" ? "Вернуть огонёк" : kind === "out" ? "Начать заново" : "Продолжить";
  paintFlame($("soFlame"), n, kind === "dim" ? "dim" : kind === "out" ? "out" : "lit");
  const days = [];
  for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push({k: d.toLocaleDateString("sv-SE"), l: d.toLocaleDateString("ru-RU", {weekday: "short"})}); }
  $("soWeek").innerHTML = days.map(d => `<span class="${isDone(d.k) ? "on" : ""}"><i>${isDone(d.k) ? "✓" : ""}</i>${d.l}</span>`).join("");
  const sp = ov.querySelector(".so-spark"), pieces = kind === "lit" || kind === "restored" ? 26 + lvl * 8 : 0;
  sp.innerHTML = Array.from({length: pieces}, () => `<i style="left:${Math.round(Math.random() * 100)}%;animation-delay:${(Math.random() * 2.4).toFixed(2)}s;animation-duration:${(3 + Math.random() * 2.5).toFixed(2)}s;--s:${(6 + Math.random() * 10).toFixed(0)}px"></i>`).join("");
  ov.classList.remove("hidden");
  $("soBtn").focus();
}
function closeStreak() { $("streakOverlay").classList.add("hidden"); if (!modal.classList.contains("hidden")) $("againBtn").focus(); }
// при входе в приложение: сообщить, что огонёк потух (один раз)
function checkFlameAlert() {
  const st = flameState(), mark = st.state === "dim" ? dayKey(0) + ":dim" : st.state === "out" && st.prev > 0 ? st.last + ":out" : "";
  if (!mark || data.alertSeen === mark) return;
  data.alertSeen = mark; saveData();
  showStreakCelebration(st.state);
}
function bestGoalStreak() {
  const keys = Object.keys(data.goalDays).sort();
  let best = 0, run = 0, prev = null;
  for (const k of keys) {
    const t = new Date(k + "T00:00:00").getTime();
    run = prev !== null && Math.round((t - prev) / 86400000) === 1 ? run + 1 : 1;
    best = Math.max(best, run); prev = t;
  }
  return best;
}
const okCount = (ch) => { const s = data.chars[ch]; return s ? s.a - s.e : 0; };
const sumOk = (letters) => [...letters].reduce((n, ch) => n + okCount(ch), 0);
const masteredLetters = () => Object.entries(data.chars).filter(([ch, s]) => /[а-я]/.test(ch) && s.a >= 30 && s.e / s.a <= 0.03).length;
const totalAttempts = () => Object.values(data.chars).reduce((n, s) => n + s.a, 0);
const wpm = () => Math.round(data.totals.bestSpeed / 5);
const T = () => data.totals;
const words = () => Math.floor(T().chars / 5);
const ACHIEVEMENTS = [
  // Упражнения
  {cat: "Упражнения", id: "first", icon: "🌱", title: "Первый шаг", desc: "Заверши первое упражнение", max: 1, cur: () => T().exercises},
  {cat: "Упражнения", id: "ex10", icon: "🔟", title: "Разогрев", desc: "Заверши 10 упражнений", max: 10, cur: () => T().exercises},
  {cat: "Упражнения", id: "ex25", icon: "🥉", title: "Четверть сотни", desc: "Заверши 25 упражнений", max: 25, cur: () => T().exercises},
  {cat: "Упражнения", id: "ex100", icon: "💯", title: "Сотня", desc: "Заверши 100 упражнений", max: 100, cur: () => T().exercises},
  {cat: "Упражнения", id: "ex250", icon: "🏋️", title: "Закалка", desc: "Заверши 250 упражнений", max: 250, cur: () => T().exercises},
  {cat: "Упражнения", id: "ex500", icon: "🏛️", title: "Легенда клавиатуры", desc: "Заверши 500 упражнений", max: 500, cur: () => T().exercises},
  // Скорость (слов в минуту)
  {cat: "Скорость", id: "wpm20", icon: "🐢", title: "Уверенный старт", desc: "Достигни 20 слов в минуту", max: 20, cur: wpm},
  {cat: "Скорость", id: "wpm30", icon: "🚶", title: "Бодрый шаг", desc: "Достигни 30 слов в минуту", max: 30, cur: wpm},
  {cat: "Скорость", id: "wpm40", icon: "🏃", title: "Лёгкий бег", desc: "Достигни 40 слов в минуту", max: 40, cur: wpm},
  {cat: "Скорость", id: "wpm50", icon: "⚡", title: "Полсотни", desc: "Достигни 50 слов в минуту", max: 50, cur: wpm},
  {cat: "Скорость", id: "wpm60", icon: "🚀", title: "Реактивный", desc: "Достигни 60 слов в минуту", max: 60, cur: wpm},
  {cat: "Скорость", id: "wpm80", icon: "🔥", title: "Скорость звука", desc: "Достигни 80 слов в минуту", max: 80, cur: wpm},
  // Точность
  {cat: "Точность", id: "acc95", icon: "🎯", title: "На прицеле", desc: "Заверши упражнение с точностью от 95%", max: 95, cur: () => T().bestAcc},
  {cat: "Точность", id: "acc98", icon: "🏹", title: "Снайпер", desc: "Заверши упражнение с точностью от 98%", max: 98, cur: () => T().bestAcc},
  {cat: "Точность", id: "perfect", icon: "💎", title: "Ни одной ошибки", desc: "Пройди упражнение со 100% точностью", max: 1, cur: () => T().perfect},
  {cat: "Точность", id: "perfect3", icon: "🔗", title: "Тройная чистота", desc: "Пройди 3 упражнения подряд без единой ошибки", max: 3, cur: () => T().bestPerfectRun},
  {cat: "Точность", id: "combo", icon: "⚔️", title: "Быстро и чисто", desc: "От 40 слов/мин и точность от 97% в одном упражнении", max: 1, cur: () => T().combo},
  // Объём
  {cat: "Объём", id: "chars1k", icon: "📝", title: "Двести слов", desc: "Напечатай верно 200 слов", max: 200, cur: words},
  {cat: "Объём", id: "chars5k", icon: "📄", title: "Тысяча слов", desc: "Напечатай верно 1 000 слов", max: 1000, cur: words},
  {cat: "Объём", id: "chars10k", icon: "📚", title: "Две тысячи слов", desc: "Напечатай верно 2 000 слов", max: 2000, cur: words},
  {cat: "Объём", id: "chars50k", icon: "📖", title: "Роман в кармане", desc: "Напечатай верно 10 000 слов", max: 10000, cur: words},
  {cat: "Объём", id: "chars100k", icon: "🏔️", title: "Двадцать тысяч слов", desc: "Напечатай верно 20 000 слов", max: 20000, cur: words},
  // Время
  {cat: "Время", id: "min10", icon: "⏳", title: "Десять минут", desc: "Суммарно потренируйся 10 минут", max: 600, cur: () => Math.round(T().seconds)},
  {cat: "Время", id: "hour1", icon: "⏱️", title: "Час практики", desc: "Суммарно потренируйся 1 час", max: 3600, cur: () => Math.round(T().seconds)},
  {cat: "Время", id: "hour5", icon: "🕰️", title: "Пять часов", desc: "Суммарно потренируйся 5 часов", max: 18000, cur: () => Math.round(T().seconds)},
  {cat: "Время", id: "hour10", icon: "⌛", title: "Десять часов", desc: "Суммарно потренируйся 10 часов", max: 36000, cur: () => Math.round(T().seconds)},
  // Серии и цели
  {cat: "Серии и цели", id: "streak3", icon: "📅", title: "Три дня подряд", desc: "Серия из 3 дня подряд с выполненной целью", max: 3, cur: streakDays},
  {cat: "Серии и цели", id: "streak7", icon: "🗓️", title: "Неделя подряд", desc: "Серия из 7 дней подряд с выполненной целью", max: 7, cur: streakDays},
  {cat: "Серии и цели", id: "streak14", icon: "🌗", title: "Две недели подряд", desc: "Серия из 14 дней подряд с выполненной целью", max: 14, cur: streakDays},
  {cat: "Серии и цели", id: "streak30", icon: "🌕", title: "Месяц без пропусков", desc: "Серия из 30 дней подряд с выполненной целью", max: 30, cur: streakDays},
  {cat: "Серии и цели", id: "goal1", icon: "✅", title: "Цель достигнута", desc: "Выполни цель на день", max: 1, cur: () => Object.keys(data.goalDays).length},
  {cat: "Серии и цели", id: "goal7", icon: "🏆", title: "Неделя целей", desc: "Выполни цель на день 7 раз", max: 7, cur: () => Object.keys(data.goalDays).length},
  {cat: "Серии и цели", id: "goal14", icon: "🎖️", title: "Две недели целей", desc: "Выполни цель на день 14 раз", max: 14, cur: () => Object.keys(data.goalDays).length},
  // Режимы
  {cat: "Режимы", id: "sent1", icon: "💬", title: "Целые фразы", desc: "Заверши упражнение в режиме «Предложения»", max: 1, cur: () => T().sentences},
  {cat: "Режимы", id: "sent25", icon: "✍️", title: "Писатель", desc: "Заверши 25 упражнений в режиме «Предложения»", max: 25, cur: () => T().sentences},
  {cat: "Режимы", id: "weak1", icon: "🔍", title: "Взгляд на слабости", desc: "Заверши упражнение на проблемные буквы", max: 1, cur: () => T().weakEx},
  {cat: "Режимы", id: "weak10", icon: "🧗", title: "Упорство", desc: "Заверши 10 упражнений на проблемные буквы", max: 10, cur: () => T().weakEx},
  {cat: "Режимы", id: "fixer", icon: "🛠️", title: "Работа над ошибками", desc: "Пройди упражнение на проблемные буквы с точностью от 95%", max: 1, cur: () => T().fixer},
  // Буквы
  {cat: "Буквы", id: "alphabet", icon: "🔤", title: "Весь алфавит", desc: "Верно напечатай каждую из 32 букв (без Ё)", max: 32, cur: () => [..."абвгдежзийклмнопрстуфхцчшщъыьэюя"].filter(c => okCount(c) >= 1).length},
  {cat: "Буквы", id: "master5", icon: "⭐", title: "Пять отличников", desc: "Освой 5 букв: от 30 нажатий и не более 3% ошибок", max: 5, cur: masteredLetters},
  {cat: "Буквы", id: "master15", icon: "🌟", title: "Пятнадцать отличников", desc: "Освой 15 букв: от 30 нажатий и не более 3% ошибок", max: 15, cur: masteredLetters},
  {cat: "Буквы", id: "rowHome", icon: "🏠", title: "Домашний ряд", desc: "Верно напечатай 500 букв среднего ряда (ФЫВАПРОЛДЖЭ)", max: 500, cur: () => sumOk("фывапролджэ")},
  {cat: "Буквы", id: "rowTop", icon: "🗼", title: "Верхний этаж", desc: "Верно напечатай 300 букв верхнего ряда (ЙЦУКЕНГШЩЗХЪ)", max: 300, cur: () => sumOk("йцукенгшщзхъ")},
  {cat: "Буквы", id: "rowBottom", icon: "⚓", title: "Нижний ряд", desc: "Верно напечатай 300 букв нижнего ряда (ЯЧСМИТЬБЮ)", max: 300, cur: () => sumOk("ячсмитьбю")},
  {cat: "Буквы", id: "rare", icon: "💠", title: "Редкие буквы", desc: "Напечатай верно по 5 раз каждую из букв Ъ, Ф, Щ, Э, Ц", max: 5, cur: () => [..."ъфщэц"].filter(c => okCount(c) >= 5).length},
  {cat: "Буквы", id: "clean", icon: "🧼", title: "Чистый лист", desc: "Набери 300 нажатий, и чтобы проблемных букв не осталось", max: 1, cur: () => totalAttempts() >= 300 && weakLetters().length === 0 ? 1 : 0},
  // Привычки
  {cat: "Привычки", id: "early", icon: "🌅", title: "Ранняя пташка", desc: "Заверши упражнение до 8 утра", max: 1, cur: () => T().early},
  {cat: "Привычки", id: "owl", icon: "🦉", title: "Ночная сова", desc: "Заверши упражнение после 23:00 или до 5 утра", max: 1, cur: () => T().owl},
  {cat: "Привычки", id: "busy", icon: "🔋", title: "Насыщенный день", desc: "Заверши 10 упражнений за один день", max: 10, cur: () => T().maxDayEx},
  {cat: "Привычки", id: "records", icon: "📈", title: "Рекордсмен", desc: "Побей свой рекорд скорости 5 раз", max: 5, cur: () => T().records}
];
function toast(text) {
  const el = document.createElement("div");
  el.className = "toast"; el.textContent = text;
  $("toasts").appendChild(el);
  setTimeout(() => el.classList.add("out"), 3600);
  setTimeout(() => el.remove(), 4100);
}
function checkAchievements() {
  const fresh = [];
  for (const a of ACHIEVEMENTS) if (!data.ach[a.id] && a.cur() >= a.max) { data.ach[a.id] = Date.now(); fresh.push(a); toast(`${a.icon} Достижение: ${a.title}`); }
  if (fresh.length) saveData();
  return fresh;
}
function renderAchievements() {
  const got = ACHIEVEMENTS.filter(a => data.ach[a.id]).length;
  $("achSummary").textContent = `Открыто ${got} из ${ACHIEVEMENTS.length}`;
  const card = (a) => {
    const ok = !!data.ach[a.id], cur = Math.min(a.cur(), a.max);
    return `<article class="ach ${ok ? "unlocked" : "locked"}"><div class="ach-icon">${a.icon}</div><div class="ach-body"><h3>${a.title}</h3><p>${a.desc}</p>` +
      `<div class="ach-bar"><div style="width:${Math.round(cur / a.max * 100)}%"></div></div><small>${ok ? "Получено" : `${cur.toLocaleString("ru-RU")} / ${a.max.toLocaleString("ru-RU")}`}</small></div></article>`;
  };
  const cats = [...new Set(ACHIEVEMENTS.map(a => a.cat))];
  $("achGrid").innerHTML = cats.map(c => {
    const list = ACHIEVEMENTS.filter(a => a.cat === c);
    return `<h2 class="ach-cat">${c} <span>${list.filter(a => data.ach[a.id]).length}/${list.length}</span></h2><div class="ach-row">${list.map(card).join("")}</div>`;
  }).join("");
}

// ===== Статистика =====
function myStats() {
  const t = data.totals;
  let a = 0, e = 0;
  for (const s of Object.values(data.chars)) { a += s.a; e += s.e; }
  const fs = flameState();
  return {ex: t.exercises, words: Math.floor(t.chars / 5), sec: t.seconds, rec: Math.round(t.bestSpeed / 5), acc: a ? Math.round((a - e) / a * 100) : null, streak: fs.state === "dim" ? fs.prev : fs.n, fl: fs.state === "alive" ? "lit" : fs.state};
}
function statCardsHTML(s, flameId) {
  const mins = Math.floor((s.sec || 0) / 60);
  const cards = [["УПРАЖНЕНИЙ", s.ex || 0, "завершено"], ["СЛОВ", (s.words || 0).toLocaleString("ru-RU"), "напечатано верно"], ["ВРЕМЯ", mins >= 60 ? `${Math.floor(mins / 60)}ч ${mins % 60}м` : `${mins} мин`, "в тренировках"],
    ["РЕКОРД", s.rec || 0, "слов/мин"], ["ТОЧНОСТЬ", s.acc != null ? s.acc + "%" : "—", "за всё время"], ["СЕРИЯ", "", "дней подряд с целью"]];
  return cards.map(([l, v, sm]) => l === "СЕРИЯ"
    ? `<article class="stat-card stat-streak"><span class="stat-label">${l}</span><div class="ss-row"><span class="ss-flame"><span class="flame" id="${flameId}"></span></span><strong>${s.streak || 0}</strong></div><small>${sm}</small></article>`
    : `<article class="stat-card"><span class="stat-label">${l}</span><strong>${v}</strong><small>${sm}</small></article>`).join("");
}
function paintStatFlame(el, s) { if (el) paintFlame(el, s.streak || 0, s.fl === "dim" || s.fl === "out" ? s.fl : "lit"); }
function renderStats() {
  const st0 = myStats();
  $("totalsGrid").innerHTML = statCardsHTML(st0, "statFlame");
  paintStatFlame($("statFlame"), st0);
  const rowsData = Object.entries(data.chars).filter(([ch, s]) => ch !== " " && s.a >= 3 && s.e > 0).map(([ch, s]) => ({ch, a: s.a, e: s.e, rate: s.e / s.a})).sort((x, y) => y.rate - x.rate).slice(0, 10);
  $("weakList").innerHTML = rowsData.length ? rowsData.map(r => `<div class="weak-row"><span class="weak-letter">${r.ch}</span><div class="weak-bar"><div style="width:${Math.min(100, Math.round(r.rate * 100) * 2)}%"></div></div><span class="weak-num">${Math.round(r.rate * 100)}% · ${r.e} из ${r.a}</span></div>`).join("")
    : '<p class="muted-text">Пока нет ошибок для анализа. Потренируйся, и здесь появятся буквы, которые стоит подтянуть.</p>';
  const days = [];
  for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push({k: d.toLocaleDateString("sv-SE"), l: d.toLocaleDateString("ru-RU", {weekday: "short"})}); }
  const max = Math.max(1, dailyGoal(), ...days.map(d => data.days[d.k]?.ex || 0));
  $("weekChart").innerHTML = days.map(d => { const c = data.days[d.k]?.ex || 0; return `<div class="wk"><div class="wk-bar ${data.goalDays[d.k] ? "goal" : ""}" style="height:${Math.max(3, Math.round(c / max * 100))}%" title="${c} упр."></div><span>${d.l}</span><small>${c}</small></div>`; }).join("");
}

// ===== Ход упражнения =====
function finish() {
  if (finished) return;
  finished = true;
  clearInterval(timerId);
  const m = getMetrics(), t = data.totals, now = new Date(), prevBest = t.bestSpeed;
  t.exercises++; t.seconds += m.elapsed;
  if (m.speed > t.bestSpeed) { if (prevBest > 0) t.records++; t.bestSpeed = m.speed; }
  t.bestAcc = Math.max(t.bestAcc, m.accuracy);
  if (ms === 0) { t.perfect++; t.perfectRun++; t.bestPerfectRun = Math.max(t.bestPerfectRun, t.perfectRun); } else t.perfectRun = 0;
  if (m.speed / 5 >= 40 && m.accuracy >= 97) t.combo = 1;
  if (exMode === "sentences") t.sentences++;
  if (exMode === "weak") { t.weakEx++; if (m.accuracy >= 95) t.fixer++; }
  if (now.getHours() < 8) t.early = 1;
  if (now.getHours() >= 23 || now.getHours() < 5) t.owl = 1;
  const goal = todayGoal(), wasDim = flameState().state === "dim", rec = dayRecord();
  rec.ex++; t.maxDayEx = Math.max(t.maxDayEx, rec.ex);
  let celebrate = "";
  if (rec.ex >= goal && !data.goalDays[todayKey()]) {
    if (wasDim) { data.restored = data.restored || {}; data.restored[dayKey(-1)] = true; data.lastRestore = dayKey(0); }
    data.goalDays[todayKey()] = true; celebrate = wasDim ? "restored" : "lit";
  }
  saveData(); unsaved = 0; updateGoal();
  const fresh = checkAchievements();
  $("finalSpeed").textContent = Math.round(m.speed / 5); $("finalAccuracy").textContent = m.accuracy + "%";
  $("finalTime").textContent = formatTime(m.elapsed); $("finalErrors").textContent = m.errors;
  if (settings.layout === "en") t.enEx = (t.enEx || 0) + 1;
  if (exMode === "timed") { t.timed = (t.timed || 0) + 1; t.timedBest = Math.max(t.timedBest || 0, m.speed); }
  const weak = weakLetters(3);
  let extra = exMode === "timed" ? `<p>Лучший результат за минуту: <b>${Math.round((t.timedBest || 0) / 5)} слов/мин</b></p>` : "";
  extra += `<p>Рекорд скорости: <b>${Math.round(t.bestSpeed / 5)} слов/мин</b></p>`;
  extra += `<p>Цель на день: <b>${Math.min(rec.ex, goal)} / ${goal}</b> упражнений${rec.ex >= goal ? " — выполнена ✓" : ""}</p>`;
  if (weak.length) extra += `<p>Проблемные буквы: ${weak.map(w => `<b>${w.ch}</b> (${Math.round(w.rate * 100)}%)`).join(", ")}</p>`;
  if (fresh.length) extra += `<div class="ach-new"><span>Новые достижения:</span>${fresh.map(a => `<button type="button" class="ach-chip" tabindex="0">${a.icon} ${a.title}<em class="tip"><b>${a.title}</b>${a.desc}</em></button>`).join("")}</div>`;
  $("resultExtra").innerHTML = extra;
  modal.classList.remove("hidden");
  $("againBtn").focus();
  markWeakKeys(); renderWeakStrip(); renderStreak();
  if (typeof Online !== "undefined") Online.afterExercise(exMode, m);
  if (typeof Profile !== "undefined") Profile.check();
  if (celebrate) showStreakCelebration(celebrate);
}
function restart() {
  clearInterval(timerId);
  timerId = null; startedAt = null; finished = false; typed = ""; ks = 0; ms = 0;
  target = makeText();
  exMode = settings.mode === "timed" ? "timed" : settings.mode === "sentences" ? "sentences" : weakActive ? "weak" : "normal";
  modal.classList.add("hidden");
  promptEl.classList.toggle("timed", exMode === "timed");
  $("hintText").textContent = settings.mode === "timed" ? "Печатай одну минуту — время пойдёт с первой клавиши" : "Нажми любую клавишу, чтобы начать";
  renderPrompt(); updateStats(); updateGoal(); renderStreak(); updateModeTitle(); renderWeakStrip(); markWeakKeys(); highlightNext();
  if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
}
function resolveChar(e) {
  if (e.key.length !== 1) return null;
  const k = e.key.toLowerCase();
  if (isEn()) {
    if (/[a-z0-9 ;',.\-=`\[\]\/]/.test(k)) return k;
    if (codeToChar[e.code]) return codeToChar[e.code];               // включена русская раскладка: берём клавишу по положению
    return k;
  }
  if (/[а-яё0-9 ]/.test(k)) return k;
  if (e.code === "Slash" && (k === "." || k === ",")) return k;     // русская раскладка: «.» и «,»
  if (codeToChar[e.code]) return codeToChar[e.code];                  // латинская раскладка: берём букву по положению клавиши
  return k;
}
function handleTyping(e) {
  if (e.key === "Backspace") { if (typed.length) { typed = typed.slice(0, -1); renderPrompt(); highlightNext(); } return; }
  const ch = resolveChar(e);
  if (ch === null || typed.length >= target.length) return;
  if (!startedAt) {
    startedAt = Date.now();
    timerId = setInterval(updateStats, 250);
    $("hintText").textContent = "Отлично! Продолжай в своём темпе";
  }
  const expected = target[typed.length], low = expected.toLowerCase(), ok = ch === low;   // заглавные принимаются и без Shift
  const st = data.chars[low] || (data.chars[low] = {a: 0, e: 0});
  st.a++; ks++;
  if (ok) { data.totals.chars++; dayRecord().chars++; } else { st.e++; ms++; }
  if (settings.soundKey && ok) playKeySound();
  if (settings.soundErr && !ok) errorSound();
  flashKey(keyForChar(ch), ok ? "pressed" : "error");
  if (ok) tapHands();
  typed += ok ? expected : ch;
  if (++unsaved >= 25) { saveData(); unsaved = 0; }
  if (exMode === "timed" && typed.length > target.length - 40) target += " " + makeText(true);
  renderPrompt(); updateStats(); highlightNext();
  if (exMode !== "timed" && typed.length >= target.length) finish();
}

// ===== Вкладки и настройки =====
function showView(name) {
  currentView = name;
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("hidden", v.id !== "view-" + name));
  document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.dataset.view === name));
  if (name === "profile" && typeof Profile !== "undefined") Profile.render();
  if (name === "achievements") renderAchievements();
  if (name === "leaders" && typeof Online !== "undefined") Online.renderLeaders();
  if (name === "train") { applyKeyboardVisibility(); requestAnimationFrame(layoutHands); }
}
function applyKeyboardVisibility() {
  $("keyboardSection").classList.toggle("hidden", !settings.showKeyboard);
  handsSvg.style.display = settings.showHands ? "" : "none";
}
function applySettings() {
  document.body.classList.toggle("light", settings.theme === "light");
  if (typeof Xmas !== "undefined") Xmas.apply();
  { const v = $("xmasVolVal"); if (v) v.textContent = (settings.xmasVol ?? 15) + "%"; }
  document.documentElement.style.setProperty("--prompt-size", settings.fontSize + "px");
  $("fontSizeVal").textContent = settings.fontSize + " px";
  applyKeyboardVisibility();
  window.desktop?.setZoom?.(Number(settings.uiScale) || 1);
  window.desktop?.setAlwaysOnTop?.(!!settings.alwaysOnTop);
  updateGoal();
  requestAnimationFrame(layoutHands);
}
let prevWords = 24;
function setLayout(v) {
  settings.layout = v === "en" ? "en" : "ru"; saveSettings();
  applyLayout(); createKeyboard(); $("layoutSelect").value = settings.layout;
  const st = document.querySelector('[data-setting="layout"]'); if (st) st.value = settings.layout;
  restart(); requestAnimationFrame(layoutHands);
}
function bindSettings() {
  if (!KEY_SOUNDS[settings.soundType]) settings.soundType = "click";
  $("soundType").innerHTML = Object.entries(KEY_SOUNDS).map(([k, v]) => `<option value="${k}">${v[0]}</option>`).join("");
  document.querySelectorAll("[data-setting]").forEach(el => {
    const key = el.dataset.setting;
    if (el.type === "checkbox") el.checked = !!settings[key]; else el.value = settings[key];
    if (el.type === "number") {
      const min = Number(el.min), max = Number(el.max);
      el.addEventListener("input", () => {          // применяем сразу, как только введено допустимое число
        const v = Number(el.value);
        if (Number.isInteger(v) && v >= min && v <= max) { settings[key] = v; saveSettings(); applySettings(); }
      });
      el.addEventListener("change", () => {          // при уходе из поля исправляем недопустимое значение
        const v = Math.min(max, Math.max(min, Math.round(Number(el.value)) || min));
        el.value = v; settings[key] = v; saveSettings(); applySettings();
        if (key === "words" && v !== prevWords) restart();
      });
      el.addEventListener("focus", () => { prevWords = Number(settings.words); });
      return;
    }
    el.addEventListener("input", () => {
      const prev = settings[key];
      settings[key] = el.type === "checkbox" ? el.checked : el.type === "range" ? Number(el.value) : (isNaN(Number(el.value)) ? el.value : Number(el.value));
      saveSettings(); applySettings();
      if (key === "words" && prev !== settings[key]) restart();
      if (key === "layout") setLayout(settings.layout);
      if (key === "soundType" || (key === "soundKey" && settings.soundKey)) playKeySound();
      if (key === "soundType" && typeof Profile !== "undefined") Profile.noteSound(settings.soundType);
    });
  });
}

// ===== Обработчики =====
window.addEventListener("keydown", (e) => {
  if (e.key === "F11") { e.preventDefault(); window.desktop?.toggleFullscreen?.(); return; }
  if (!$("streakOverlay").classList.contains("hidden")) { if (e.key === "Enter" || e.key === "Escape" || e.key === " ") { e.preventDefault(); closeStreak(); } return; }
  if (!modal.classList.contains("hidden")) { if (e.key === "Enter" || e.key === "Escape") { e.preventDefault(); restart(); } return; }
  if (currentView !== "train") return;
  if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "Escape") { e.preventDefault(); restart(); return; }
  if (e.key === "Tab") { e.preventDefault(); return; }
  if (e.key === "Backspace" || e.key.length === 1) { e.preventDefault(); handleTyping(e); }
});
window.addEventListener("beforeunload", saveData);
document.addEventListener("click", (e) => { e.target.closest?.("button")?.blur(); });
document.querySelectorAll(".tab").forEach(t => t.addEventListener("click", () => showView(t.dataset.view)));
$("restartBtn").addEventListener("click", restart);
$("againBtn").addEventListener("click", restart);
$("soBtn").addEventListener("click", closeStreak);
$("layoutSelect").addEventListener("change", (e) => setLayout(e.target.value));
$("modeSelect").addEventListener("change", (e) => { settings.mode = e.target.value; saveSettings(); restart(); });
$("trainWeakBtn").addEventListener("click", () => { settings.mode = "weak"; saveSettings(); showView("train"); restart(); });
$("fullscreenBtn").addEventListener("click", () => window.desktop?.toggleFullscreen?.());
$("resetBtn").addEventListener("click", () => {
  if (!confirm("Удалить всю статистику, достижения и прогресс дня? Это нельзя отменить.")) return;
  data = defaultData(); saveData(); restart(); renderStats(); renderAchievements(); renderStreak(); if (typeof Profile !== "undefined") Profile.render(); toast("Прогресс сброшен");
});
$("minimizeBtn").addEventListener("click", () => window.desktop?.minimize());
$("maximizeBtn").addEventListener("click", () => window.desktop?.toggleMaximize());
$("closeBtn").addEventListener("click", () => window.desktop?.close());

// ---------- Руки в стиле рентгена: кости фиксированной длины ----------
// Палец не растягивается: если клавиша далеко, смещается вся кисть; вблизи палец «сгибается» (становится короче в проекции).
const FINGERS = {
  lp:{name:"левый мизинец",color:"#b48cf2",L:150,fw:26,bw:5,br:6.5,home:"ф"}, lr:{name:"левый безымянный",color:"#5aa9f2",L:184,fw:31,bw:6,br:7.5,home:"ы"},
  lm:{name:"левый средний",color:"#5fd6a0",L:198,fw:33,bw:6,br:7.5,home:"в"}, li:{name:"левый указательный",color:"#f2c35a",L:188,fw:32,bw:6,br:7.5,home:"а"},
  lt:{name:"левый большой",color:"#f08a7a",L:120,fw:36,bw:7,br:8.5,home:" ",thumb:true}, rt:{name:"большой палец",color:"#f08a7a",L:120,fw:36,bw:7,br:8.5,home:" ",thumb:true},
  ri:{name:"правый указательный",color:"#f2c35a",L:188,fw:32,bw:6,br:7.5,home:"о"}, rm:{name:"правый средний",color:"#5fd6a0",L:198,fw:33,bw:6,br:7.5,home:"л"},
  rr:{name:"правый безымянный",color:"#5aa9f2",L:184,fw:31,bw:6,br:7.5,home:"д"}, rp:{name:"правый мизинец",color:"#b48cf2",L:150,fw:26,bw:5,br:6.5,home:"ж"}
};
const fingerCharsRu = {lp:"ё1йфя", lr:"2цыч", lm:"3увс", li:"45кепами", ri:"67нгроть", rm:"8шлб", rr:"9щдю", rp:"0-=зхъжэ,."};
const fingerCharsEn = {lp:"`1qaz", lr:"2wsx", lm:"3edc", li:"45rtfgvb", ri:"67yuhjnm", rm:"8ik,", rr:"9ol.", rp:"0-=p[];'/"};
const HOMES = {ru: {lp:"ф", lr:"ы", lm:"в", li:"а", ri:"о", rm:"л", rr:"д", rp:"ж"}, en: {lp:"a", lr:"s", lm:"d", li:"f", ri:"j", rm:"k", rr:"l", rp:";"}};
let fingerOf = {};
function applyLayout() {
  const en = isEn();
  rows = en ? rowsEn : rowsRu; codeToChar = en ? codeToCharEn : codeToCharRu;
  fingerOf = {Backspace:"rp", " ":"rt"};
  for (const [f, chars] of Object.entries(en ? fingerCharsEn : fingerCharsRu)) for (const ch of chars) fingerOf[ch] = f;
  for (const [id, h] of Object.entries(HOMES[en ? "en" : "ru"])) FINGERS[id].home = h;
  for (const k of Object.keys(geo)) delete geo[k];
  const note = document.getElementById("kbNote"); if (note) note.textContent = en ? "English layout · QWERTY" : "Русская раскладка · ЙЦУКЕН";
}

const stage = document.querySelector(".keyboard-stage");
const handsSvg = document.getElementById("hands");
const SVGNS = "http://www.w3.org/2000/svg";
const TH = 0.86, TIP_DY = 14, GAP = 5, REST_K = 0.7, MAX_K = 0.97, MIN_K = 0.34;
const geo = {}, rest = {}, hand = {}, side = {l:{ox:0,oy:0}, r:{ox:0,oy:0}};
let stageW = 0, stageH = 0, activeFinger = null, activeChar = null, tapUntil = 0, ready = false;

function mk(tag, attrs, parent) {
  const el = document.createElementNS(SVGNS, tag);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  parent.appendChild(el);
  return el;
}
function makeBone(parent) {
  const g = mk("g", {}, parent);
  return {g, shaft: mk("line", {"stroke-linecap": "round"}, g), a: mk("circle", {}, g), b: mk("circle", {}, g)};
}
function setBone(bn, x0, y0, x1, y1, w, r, color, op) {
  bn.shaft.setAttribute("x1", x0); bn.shaft.setAttribute("y1", y0); bn.shaft.setAttribute("x2", x1); bn.shaft.setAttribute("y2", y1);
  bn.shaft.setAttribute("stroke-width", w); bn.shaft.style.stroke = color;
  for (const [c, x, y] of [[bn.a, x0, y0], [bn.b, x1, y1]]) { c.setAttribute("cx", x); c.setAttribute("cy", y); c.setAttribute("r", r); c.style.fill = color; }
  bn.g.setAttribute("opacity", op);
}
function buildHands() {
  handsSvg.innerHTML = "";
  for (const s of ["l", "r"]) {
    const g = mk("g", {}, handsSvg);
    side[s].tissue = mk("g", {}, g);                       // мягкие ткани (подложка)
    side[s].edges = mk("g", {class: "hand-edge"}, side[s].tissue);   // контур кисти
    side[s].fills = mk("g", {class: "hand-fill"}, side[s].tissue);   // серая «плоть»
    side[s].palmE = mk("ellipse", {}, side[s].edges); side[s].wristE = mk("rect", {rx: 42}, side[s].edges);
    side[s].palm = mk("ellipse", {}, side[s].fills);
    side[s].wrist = mk("rect", {rx: 40}, side[s].fills);
    side[s].carpal = mk("g", {}, g);                       // запястье
    side[s].carpals = [[-30,0],[-10,-6],[12,-6],[32,0],[-22,24],[0,22],[22,24]].map(([x, y]) => mk("ellipse", {rx: 12, ry: 10, cx: x, cy: y}, side[s].carpal));
    side[s].forearm = [-24, 6].map(x => mk("rect", {x, y: 50, width: 18, height: 260, rx: 9}, side[s].carpal));
    side[s].layer = g;
    [side[s].palm, side[s].wrist].forEach(e => { e.style.fill = "var(--tissue)"; });
    [...side[s].carpals, ...side[s].forearm].forEach(e => { e.style.fill = "var(--bone)"; e.setAttribute("opacity", ".5"); });
  }
  for (const [id, f] of Object.entries(FINGERS)) {
    const g = side[id[0]].layer;
    hand[id] = {
      x: 0, y: 0, ready: false,
      medge: mk("line", {"stroke-linecap": "round", "stroke-width": f.fw * TH + 8}, side[id[0]].edges),
      edge: mk("line", {"stroke-linecap": "round", "stroke-width": f.fw * TH + 3}, side[id[0]].edges),
      mflesh: mk("line", {"stroke-linecap": "round", "stroke-width": f.fw * TH + 5}, side[id[0]].fills),
      flesh: mk("line", {"stroke-linecap": "round", "stroke-width": f.fw * TH}, side[id[0]].fills),
      meta: makeBone(g), ph: [makeBone(g), makeBone(g), makeBone(g)].slice(0, f.thumb ? 2 : 3),
      pad: mk("circle", {r: f.fw * TH / 2 - 1.5}, g)
    };
  }
}
function layoutHands() {
  const sr = stage.getBoundingClientRect();
  stageW = stage.clientWidth; stageH = stage.clientHeight;
  handsSvg.setAttribute("viewBox", `0 0 ${stageW} ${stageH}`);
  keyboard.querySelectorAll(".key").forEach(k => {
    const r = k.getBoundingClientRect();
    geo[k.dataset.char] = {x: r.left - sr.left - stage.clientLeft, y: r.top - sr.top - stage.clientTop, w: r.width, h: r.height};
  });
  if (!geo[" "]) return;
  const tips = {};
  for (const id of Object.keys(FINGERS)) tips[id] = restPoint(id);
  for (const s of ["l", "r"]) {
    const ids = s === "l" ? ["lp","lr","lm","li"] : ["ri","rm","rr","rp"];
    const c = (tips[ids[0]].x + tips[ids[3]].x) / 2;
    side[s].c = c;
    let ky = 0;
    for (const id of ids) {
      const f = FINGERS[id], t = tips[id], d = f.L * REST_K, dx = (c - t.x) * 0.33;
      const K0 = {x: t.x + dx, y: t.y + Math.sqrt(Math.max(d * d - dx * dx, 100))};
      rest[id] = {tip: t, K0}; ky += K0.y;
    }
    ky /= 4; side[s].ky = ky; side[s].by = ky + 100;
    for (const id of ids) rest[id].P0 = {x: c + (rest[id].K0.x - c) * 0.5, y: side[s].by};
    const th = s === "l" ? "lt" : "rt", f = FINGERS[th], t = tips[th], d = f.L * 0.6;
    rest[th] = {tip: t, K0: {x: t.x + (c - t.x) * 0.2, y: t.y + d}, P0: {x: c + (s === "l" ? 30 : -30), y: side[s].by - 8}};
    const span = Math.abs(tips[ids[3]].x - tips[ids[0]].x);
    side[s].palm.setAttribute("cx", c); side[s].palm.setAttribute("cy", ky + 40);
    side[s].palm.setAttribute("rx", span * 0.38 + 14); side[s].palm.setAttribute("ry", 48);
    side[s].palmE.setAttribute("cx", c); side[s].palmE.setAttribute("cy", ky + 40); side[s].palmE.setAttribute("rx", span * 0.38 + 17); side[s].palmE.setAttribute("ry", 51);
    side[s].wristE.setAttribute("x", c - 38); side[s].wristE.setAttribute("y", side[s].by); side[s].wristE.setAttribute("width", 76); side[s].wristE.setAttribute("height", 320);
    side[s].wrist.setAttribute("x", c - 35); side[s].wrist.setAttribute("y", side[s].by); side[s].wrist.setAttribute("width", 70); side[s].wrist.setAttribute("height", 320);
    side[s].carpals.forEach(e => { e.setAttribute("transform", `translate(${c} ${side[s].by})`); });
    side[s].forearm.forEach(e => { e.setAttribute("transform", `translate(${c} ${side[s].by})`); });
  }
}
function restPoint(id) {
  const sp = geo[" "];
  if (id === "lt") return {x: sp.x + sp.w * 0.33, y: sp.y + sp.h / 2 + TIP_DY};
  if (id === "rt") return {x: sp.x + sp.w * 0.67, y: sp.y + sp.h / 2 + TIP_DY};
  const g = geo[FINGERS[id].home];
  return {x: g.x + g.w / 2, y: g.y + g.h / 2 + TIP_DY};
}
function targetPoint(id) {
  if (id === activeFinger && activeChar !== null && activeChar !== " " && geo[activeChar]) {
    const g = geo[activeChar];
    return {x: g.x + g.w / 2, y: g.y + g.h / 2 + TIP_DY};
  }
  return rest[id].tip;
}
function setActiveFinger(ch) {
  activeChar = ch === undefined ? null : ch.toLowerCase();
  activeFinger = activeChar !== null ? (fingerOf[activeChar] || null) : null;
  const label = document.getElementById("fingerName");
  if (!label) return;
  if (!activeFinger) { label.textContent = "Подсказка следующей клавиши"; return; }
  const shown = (activeChar === " " ? "Пробел" : "«" + activeChar + "»") + (ch !== ch.toLowerCase() ? " + Shift" : "");
  label.textContent = `${shown} — ${FINGERS[activeFinger].name}`;
}
function tapHands() { tapUntil = performance.now() + 150; }
const lerp = (a, b, k) => a + (b - a) * k;
function handsFrame(now) {
  if (stageW && geo[" "] && rest.lp) {
    // 1) смещение кисти: только если палец не дотягивается без растяжения
    for (const s of ["l", "r"]) {
      let want = {x: 0, y: 0};
      const id = activeFinger && activeFinger[0] === s && !FINGERS[activeFinger].thumb ? activeFinger : null;
      if (id) {
        const t = targetPoint(id), K = rest[id].K0, vx = t.x - K.x, vy = t.y - K.y, d = Math.hypot(vx, vy), m = FINGERS[id].L * MAX_K * 0.96;
        if (d > m) { const k = 1 - m / d; want = {x: vx * k, y: vy * k}; }
      }
      side[s].ox = lerp(side[s].ox, want.x, 0.2); side[s].oy = lerp(side[s].oy, want.y, 0.2);
      side[s].layer.setAttribute("transform", "translate(0 0)");
      side[s].carpal.setAttribute("transform", `translate(${side[s].ox} ${side[s].oy})`);
      side[s].tissue.setAttribute("transform", `translate(${side[s].ox} ${side[s].oy})`);
    }
    // 2) пальцы
    for (const id of Object.keys(FINGERS)) {
      const f = FINGERS[id], h = hand[id], s = side[id[0]], R = rest[id], isA = id === activeFinger;
      if (!h.ready) { h.x = R.tip.x; h.y = R.tip.y; h.ready = true; }
      const t = targetPoint(id);
      h.x = lerp(h.x, t.x, 0.3); h.y = lerp(h.y, t.y, 0.3);
      const K = {x: R.K0.x + s.ox, y: R.K0.y + s.oy}, P = {x: R.P0.x + s.ox, y: R.P0.y + s.oy};
      let vx = h.x - K.x, vy = h.y - K.y, d = Math.hypot(vx, vy) || 1;
      const ux = vx / d, uy = vy / d;
      d = Math.min(f.L * MAX_K, Math.max(f.L * MIN_K, d));            // длина кости не растягивается
      if (isA && now < tapUntil) d *= 0.94;                            // «нажатие»
      const tipX = K.x + ux * d, tipY = K.y + uy * d;
      const col = isA ? f.color : "var(--bone)", op = isA ? 1 : 0.8;
      const ratios = f.thumb ? [0.56, 1] : [0.46, 0.76, 1], end = d - 6;
      let px = K.x, py = K.y, prev = 0;
      h.ph.forEach((bn, i) => {
        const a = prev * end + (i === 0 ? GAP : GAP), b = ratios[i] * end - GAP;
        setBone(bn, K.x + ux * a, K.y + uy * a, K.x + ux * Math.max(a + 2, b), K.y + uy * Math.max(a + 2, b), f.bw, f.br, col, op);
        prev = ratios[i];
      });
      setBone(h.meta, P.x, P.y, K.x, K.y, f.bw + 0.5, f.br + 0.5, col, isA ? 0.8 : 0.5);
      h.flesh.setAttribute("x1", K.x - s.ox); h.flesh.setAttribute("y1", K.y - s.oy); h.flesh.setAttribute("x2", tipX - s.ox); h.flesh.setAttribute("y2", tipY - s.oy);
      for (const ln of [h.medge, h.mflesh]) { ln.setAttribute("x1", K.x - s.ox); ln.setAttribute("y1", K.y - s.oy); ln.setAttribute("x2", P.x - s.ox); ln.setAttribute("y2", P.y - s.oy); }
      h.mflesh.style.stroke = "var(--tissue)";
      for (const [k, v] of [["x1", K.x - s.ox], ["y1", K.y - s.oy], ["x2", tipX - s.ox], ["y2", tipY - s.oy]]) h.edge.setAttribute(k, v);
      h.flesh.style.stroke = isA ? "color-mix(in srgb, " + f.color + " 38%, var(--tissue))" : "var(--tissue)";
      h.pad.setAttribute("cx", tipX); h.pad.setAttribute("cy", tipY); h.pad.style.fill = f.color; h.pad.setAttribute("fill-opacity", isA ? ".45" : "0");
    }
  }
  requestAnimationFrame(handsFrame);
}
applyLayout();
buildHands();
window.addEventListener("resize", layoutHands);
if (window.ResizeObserver) new ResizeObserver(layoutHands).observe(stage);

if (window.desktop?.platform === "darwin") document.body.classList.add("mac");
createKeyboard();
bindSettings();
$("layoutSelect").value = settings.layout;
applySettings();
layoutHands();
restart();
requestAnimationFrame(handsFrame);
checkFlameAlert();


// ===== Обновление приложения =====
(function () {
  const d = window.desktop;
  if (!d || !d.checkUpdate) { const b = $("checkUpdBtn"); if (b) b.closest(".panel").style.display = "none"; return; }
  const ov = $("updateOverlay"), mac = d.platform === "darwin";
  let found = null, busy = false;
  d.getVersion().then(v => { $("appVersion").textContent = "v" + v; }).catch(() => {});
  function show(info) {
    if (busy && !ov.classList.contains("hidden")) return;
    found = info;
    $("updVer").textContent = `Сейчас у тебя ${info.current || ""} → новая версия ${info.version}`;
    $("updNotes").textContent = info.notes || "";
    $("updNotes").style.display = info.notes ? "" : "none";
    $("updStatus").textContent = mac ? "Откроется загрузка: скачай файл и перетащи приложение в «Программы» поверх старого." : "Приложение скачает обновление, само установится и перезапустится.";
    $("updGo").textContent = mac ? "Скачать обновление" : "Обновить";
    $("updGo").disabled = false; $("updLater").disabled = false; $("updBar").classList.add("hidden");
    ov.classList.remove("hidden"); $("updGo").focus();
  }
  d.onUpdateAvailable(info => { if (!found || found.version !== info.version) show(info); });
  d.onUpdateProgress(p => { $("updBarFill").style.width = p + "%"; $("updStatus").textContent = p < 100 ? `Скачиваю… ${p}%` : "Устанавливаю, приложение перезапустится…"; });
  $("updLater").addEventListener("click", () => ov.classList.add("hidden"));
  $("updGo").addEventListener("click", async () => {
    if (busy) return; busy = true;
    $("updGo").disabled = true; $("updLater").disabled = !mac;
    if (!mac) { $("updBar").classList.remove("hidden"); $("updBarFill").style.width = "0%"; $("updStatus").textContent = "Скачиваю…"; }
    const r = await d.installUpdate();
    if (!r.ok) { busy = false; $("updGo").disabled = false; $("updLater").disabled = false; $("updStatus").textContent = "Не получилось обновить: " + (r.error || "ошибка") + ". Попробуй ещё раз."; $("updBar").classList.add("hidden"); }
    else if (r.manual) { busy = false; $("updGo").disabled = false; $("updStatus").textContent = "Загрузка открыта в браузере."; }
  });
  $("checkUpdBtn").addEventListener("click", async () => {
    const msg = $("updMsg"); msg.textContent = "Проверяю…"; $("checkUpdBtn").disabled = true;
    const r = await d.checkUpdate();
    $("checkUpdBtn").disabled = false;
    if (r.error) msg.textContent = "Не удалось проверить: нет связи с сервером.";
    else if (r.available) { msg.textContent = "Есть новая версия " + r.version; show(r); }
    else msg.textContent = "Установлена последняя версия.";
  });
  document.addEventListener("keydown", (e) => {
    if (!ov.classList.contains("hidden") && e.key === "Escape" && !busy) { ov.classList.add("hidden"); e.stopPropagation(); }
  }, true);
})();
