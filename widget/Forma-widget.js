// Forma – widget na ekran początkowy i ekran blokady iPhone'a (aplikacja Scriptable).
// Czyta plik forma-widget.json zapisany przez Formę:
//  • natywna Forma: zakładka plików „Forma” w Scriptable (Ustawienia › File Bookmarks), wskazująca Pliki › Na iPhonie › Forma,
//  • Forma z Safari: plik zapisany w iCloud Drive › Scriptable.
// Parametr widgetu: „app” otwiera natywną Formę, puste pole otwiera wersję z Safari.

const FILE = 'forma-widget.json';
const WEB_URL = 'https://michszy1-bot.github.io/krazek/';
const APP_URL = 'forma://';

const C = {
  floor: new Color('#181c21'),
  panel: new Color('#23282f'),
  line: new Color('#3a424c'),
  ink: new Color('#f1f3f5'),
  ink2: new Color('#b7c0ca'),
  ink3: new Color('#8c96a2'),
  accent: new Color('#2f6bea'),
  green: new Color('#35b371'),
  yellow: new Color('#f6c62e'),
};

async function readData() {
  const local = FileManager.local();
  const candidates = [];
  if (local.bookmarkExists('Forma')) candidates.push([local, local.joinPath(local.bookmarkedPath('Forma'), FILE)]);
  try {
    const cloud = FileManager.iCloud();
    candidates.push([cloud, cloud.joinPath(cloud.documentsDirectory(), FILE)]);
  } catch (e) { /* iCloud wyłączony */ }
  candidates.push([local, local.joinPath(local.documentsDirectory(), FILE)]);

  for (const [fm, path] of candidates) {
    if (!fm.fileExists(path)) continue;
    try {
      if (fm.isFileStoredIniCloud(path)) await fm.downloadFileFromiCloud(path);
      const data = JSON.parse(fm.readString(path));
      if (data?.app === 'forma-widget') return data;
    } catch (e) { /* następne miejsce */ }
  }
  return null;
}

// --- Pomocnicze ---

const font = (size, weight = 'regular') => ({
  regular: Font.systemFont(size), medium: Font.mediumSystemFont(size),
  semibold: Font.semiboldSystemFont(size), bold: Font.boldSystemFont(size),
  heavy: Font.heavySystemFont(size),
}[weight]);

function text(stack, value, size, color = C.ink, weight = 'regular') {
  const t = stack.addText(String(value));
  t.font = font(size, weight);
  t.textColor = color;
  t.lineLimit = 1;
  t.minimumScaleFactor = 0.7;
  return t;
}

const num = (n) => new Intl.NumberFormat('pl-PL').format(n);
const volume = (kg) => (kg >= 10000 ? `${(kg / 1000).toFixed(1).replace('.', ',')} t` : `${num(kg)} kg`);

function weeksLabel(n) {
  if (n === 1) return 'tydzień';
  const last = n % 10, lastTwo = n % 100;
  return last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14) ? 'tygodnie' : 'tygodni';
}

function ago(ts) {
  const day = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x.getTime(); };
  const days = Math.round((day(Date.now()) - day(ts)) / 86400000);
  if (days <= 0) return 'dziś';
  if (days === 1) return 'wczoraj';
  return `${days} dni temu`;
}

function recordValue(r) {
  if (r.unit === 'kg') return `${num(r.value)} kg`;
  if (r.unit === 'reps') return `${r.value} powt.`;
  if (r.unit === 'seconds') return `${Math.floor(r.value / 60)}:${String(r.value % 60).padStart(2, '0')}`;
  return String(r.value);
}

function header(w, right) {
  const row = w.addStack();
  row.centerAlignContent();
  const dot = row.addStack();
  dot.size = new Size(8, 8);
  dot.cornerRadius = 4;
  dot.backgroundColor = C.accent;
  row.addSpacer(5);
  text(row, 'FORMA', 11, C.ink2, 'bold');
  row.addSpacer();
  if (right) text(row, right, 11, C.ink3);
}

/** Pasek tygodnia: siedem krążków, pełny = trening, obwódka = dziś. */
function weekRow(w, week, size) {
  const row = w.addStack();
  week.forEach((d, i) => {
    const col = row.addStack();
    col.layoutVertically();
    col.centerAlignContent();
    const dot = col.addStack();
    dot.size = new Size(size, size);
    dot.cornerRadius = size / 2;
    if (d.done) dot.backgroundColor = C.green;
    else dot.backgroundColor = C.line;
    if (d.today) { dot.borderColor = d.done ? C.ink : C.accent; dot.borderWidth = 2; }
    col.addSpacer(3);
    const label = col.addStack();
    label.size = new Size(size, 0);
    label.addSpacer();
    text(label, d.day, 9, d.today ? C.ink : C.ink3, d.today ? 'bold' : 'regular');
    label.addSpacer();
    if (i < week.length - 1) row.addSpacer();
  });
}

function streakBlock(stack, data, big) {
  const row = stack.addStack();
  row.bottomAlignContent();
  text(row, data.streakWeeks, big, C.ink, 'heavy');
  row.addSpacer(4);
  const unit = row.addStack();
  unit.layoutVertically();
  text(unit, weeksLabel(data.streakWeeks), 12, C.ink2, 'medium');
  text(unit, 'z rzędu', 12, C.ink3);
}

function goalLine(stack, data) {
  const goal = data.goal;
  const label = goal ? `${data.doneThisWeek}/${goal} w tym tyg.` : `${data.doneThisWeek} w tym tyg.`;
  const met = goal && data.doneThisWeek >= goal;
  text(stack, met ? `Cel wykonany · ${label}` : label, 12, met ? C.green : C.ink2, 'semibold');
}

function panel(parent) {
  const p = parent.addStack();
  p.layoutVertically();
  p.backgroundColor = C.panel;
  p.cornerRadius = 12;
  p.setPadding(8, 10, 8, 10);
  return p;
}

// --- Rozmiary ---

function small(w, data) {
  header(w);
  w.addSpacer(6);
  streakBlock(w, data, 40);
  w.addSpacer(2);
  goalLine(w, data);
  w.addSpacer();
  weekRow(w, data.week, 14);
}

function lastWorkout(stack, data) {
  if (!data.last) { text(stack, 'Brak treningów', 13, C.ink2); return; }
  text(stack, 'Ostatni trening', 11, C.ink3);
  text(stack, data.last.name, 15, C.ink, 'bold');
  text(stack, `${ago(data.last.date)} · ${data.last.minutes} min`, 12, C.ink2);
  text(stack, `${data.last.sets} serii · ${volume(data.last.volume)}`, 12, C.ink2);
}

function medium(w, data) {
  header(w, `${data.doneThisWeek}${data.goal ? '/' + data.goal : ''} w tym tyg.`);
  w.addSpacer(8);
  const row = w.addStack();
  const left = row.addStack();
  left.layoutVertically();
  streakBlock(left, data, 34);
  left.addSpacer();
  weekRow(left, data.week, 13);
  row.addSpacer(12);
  const right = panel(row);
  right.size = new Size(150, 0);
  lastWorkout(right, data);
  right.addSpacer();
}

function large(w, data) {
  small(w, data);
  w.addSpacer(12);
  const p = panel(w);
  lastWorkout(p, data);
  w.addSpacer(10);
  text(w, 'Ostatnie rekordy', 11, C.ink3);
  w.addSpacer(4);
  if (!data.records.length) text(w, 'Jeszcze bez rekordów', 13, C.ink2);
  data.records.forEach((r) => {
    const row = w.addStack();
    row.centerAlignContent();
    const dot = row.addStack();
    dot.size = new Size(8, 8);
    dot.cornerRadius = 4;
    dot.backgroundColor = C.yellow;
    row.addSpacer(6);
    text(row, r.exercise, 13, C.ink, 'medium');
    row.addSpacer();
    text(row, recordValue(r), 13, C.yellow, 'bold');
    w.addSpacer(4);
  });
  w.addSpacer();
}

function lockScreen(w, data, family) {
  if (family === 'accessoryCircular') {
    const s = w.addStack();
    s.layoutVertically();
    s.centerAlignContent();
    text(s, data.streakWeeks, 22, Color.white(), 'heavy').centerAlignText();
    text(s, 'tyg.', 10, Color.white()).centerAlignText();
    return;
  }
  if (family === 'accessoryInline') {
    text(w, `Forma · seria ${data.streakWeeks} ${weeksLabel(data.streakWeeks)}`, 12, Color.white());
    return;
  }
  text(w, `Forma · ${data.streakWeeks} ${weeksLabel(data.streakWeeks)} z rzędu`, 13, Color.white(), 'bold');
  text(w, `${data.doneThisWeek}${data.goal ? '/' + data.goal : ''} treningi w tym tyg.`, 12, Color.white());
  text(w, data.last ? `Ostatnio: ${data.last.name}, ${ago(data.last.date)}` : 'Brak treningów', 12, Color.white());
}

function empty(w) {
  header(w);
  w.addSpacer();
  text(w, 'Brak danych', 15, C.ink, 'bold');
  const t = text(w, 'Otwórz Formę › Ustawienia › Zapisz dane widgetu', 12, C.ink2);
  t.lineLimit = 3;
  w.addSpacer();
}

// --- Start ---

const family = config.widgetFamily ?? 'medium';
const data = await readData();
const w = new ListWidget();
w.url = (args.widgetParameter ?? '').trim().toLowerCase() === 'app' ? APP_URL : WEB_URL;
w.refreshAfterDate = new Date(Date.now() + 30 * 60000);

if (family.startsWith('accessory')) {
  if (data) lockScreen(w, data, family);
  else text(w, 'Forma: brak danych', 12, Color.white());
} else {
  w.backgroundColor = C.floor;
  w.setPadding(14, 14, 14, 14);
  if (!data) empty(w);
  else if (family === 'small') small(w, data);
  else if (family === 'large' || family === 'extraLarge') large(w, data);
  else medium(w, data);
}

if (config.runsInWidget) Script.setWidget(w);
else if (family === 'small') await w.presentSmall();
else if (family === 'large') await w.presentLarge();
else await w.presentMedium();
Script.complete();
