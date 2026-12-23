/**
 * CME392 Power Generation Equipment Design: course register web app.
 * Receives quiz results and exit tickets from the course website and serves the class leaderboard.
 * Bound to the Google Sheet made from CME392_PGED_Course_Register_2026-27.xlsx.
 * Deploy: Deploy > New deployment > Web app > Execute as: Me; Who has access: Anyone. Paste the web app URL into site-config.js.
 */
var TAB = {QUIZ: 'Quiz Log', EXIT: 'Exit Tickets', ROSTER: 'Roster', SETTINGS: 'Settings', ITEM: 'Item Log', ITEM_AN: 'Item Analysis', CA: 'CA Portal'};
var FIRST_ROW = 5;          // first data row on every log tab (rows 1 to 4 are title, note, example, header)
var ROSTER_LAST = 74;       // Roster holds up to 70 students in rows 5 to 74
var LIMIT_PER_HOUR = 40;    // posts accepted per register number per hour

function doGet(e) {
  var p = (e && e.parameter) || {};
  try {
    if (p.action === 'lb') return json_(leaderboard_(p.set || ''));
    if (p.action === 'board') return json_(board_());
    return json_({ok: true, service: 'CME392 register', time: new Date().toISOString()});
  } catch (err) {
    return json_({ok: false, error: String(err && err.message || err)});
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    var p = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var code = String(getSetting_('Class code') || '').trim();
    if (code && String(p.code || '').trim() !== code) return json_({ok: false, error: 'code'});
    var reg = String(p.reg || '').trim();
    var raw = /^[0-9]{8,14}$/.test(reg) ? rosterRaw_(ss, reg) : null;
    if (raw === null) return json_({ok: false, error: 'reg'});
    if (p.action === 'use') return json_(saveUse_(ss, p));
    if (!underLimit_(reg)) return json_({ok: false, error: 'limit'});
    if (p.action === 'lbhide') return json_(setHidden_(ss, reg, raw, !!p.hide));
    if (p.action === 'quiz') return json_(saveQuiz_(ss, reg, raw, p));
    if (p.action === 'exit') return json_(saveExit_(ss, reg, raw, p));
    if (p.action === 'ask') return json_(saveAsk_(ss, p));
    if (p.action === 'act') return json_(saveAct_(ss, reg, raw, p));
    if (p.action === 'mypassport') return json_(myPassport_(ss, reg));
    return json_({ok: false, error: 'action'});
  } catch (err) {
    return json_({ok: false, error: String(err && err.message || err)});
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

/** raw is the register number exactly as typed in the Roster (number or text), so the register formulas match it. */
function saveQuiz_(ss, reg, raw, p) {
  var max = clampInt_(p.max, 1, 2000), score = clampInt_(p.score, 0, max);
  var secs = clampInt_(p.seconds, 0, 36000);
  var nick = cleanText_(p.nick, 16) || rosterNick_(ss, reg) || 'Student';
  var mode = p.mode === 'Game' ? 'Game' : 'Practice';
  var quizId = cleanText_(p.quizId, 12);
  var sh = ss.getSheetByName(TAB.QUIZ);
  var row = nextRow_(sh, 1);
  sh.getRange(row, 1, 1, 8).setValues([[stamp_(), raw, nick, quizId, mode, score, max, secs].map(plain_)]);
  var items = Array.isArray(p.items) ? p.items.slice(0, 60) : [];
  if (items.length) {
    var it = ensureTab_(ss, TAB.ITEM, ['Timestamp', 'Quiz ID', 'Question ID', 'Correct (1/0)']);
    var rows = [], t = stamp_();
    items.forEach(function (x) {
      var id = clampInt_(x && x[0], 0, 99999);
      if (id) rows.push([t, quizId, id, x[1] ? 1 : 0]);
    });
    if (rows.length) it.getRange(it.getLastRow() + 1, 1, rows.length, 4).setValues(rows);
  }
  CacheService.getScriptCache().removeAll(['lb_', 'lb_' + quizId, 'board']);
  return {ok: true, row: row};
}

function saveExit_(ss, reg, raw, p) {
  var session = clampInt_(p.session, 1, 99), rating = clampInt_(p.rating, 1, 5);
  var sh = ss.getSheetByName(TAB.EXIT);
  var row = nextRow_(sh, 1);
  sh.getRange(row, 1, 1, 6).setValues([[stamp_(), raw, session, rating, cleanText_(p.muddy, 300), cleanText_(p.comment, 500)].map(plain_)]);
  return {ok: true, row: row};
}

/** Class leaderboard: best Game score per student (optionally for one quiz set), nickname only. */
function leaderboard_(set) {
  var cache = CacheService.getScriptCache(), key = 'lb_' + set;
  var hit = cache.get(key);
  if (hit) return JSON.parse(hit);
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(TAB.QUIZ), hid = hiddenSet_(ss);
  var n = Math.max(0, sh.getLastRow() - FIRST_ROW + 1), best = {}, rk = passportRanks_(ss);
  if (n) {
    sh.getRange(FIRST_ROW, 1, n, 8).getValues().forEach(function (r) {
      if (r[4] !== 'Game' || !r[1] || hid[String(r[1]).trim()]) return;
      if (set && String(r[3]) !== String(set)) return;
      var k = String(r[1]), sc = Number(r[5]) || 0;
      if (!best[k]) best[k] = {n: String(r[2]), p: sc, a: 0, k: rk[k.trim()] || 'Trainee'};
      best[k].a++;
      if (sc > best[k].p) best[k].p = sc;
      best[k].n = String(r[2]);
    });
  }
  var top = Number(getSetting_('Leaderboard size')) || 10;
  var rows = Object.keys(best).map(function (k) { return best[k]; })
    .sort(function (a, b) { return b.p - a.p || a.a - b.a; }).slice(0, top);
  var out = {ok: true, set: set, rows: rows, updated: stamp_()};
  cache.put(key, JSON.stringify(out), 60);
  return out;
}

/* ---------- helpers ---------- */
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function stamp_() {
  return Utilities.formatDate(new Date(), Session.getScriptTimeZone() || 'Asia/Kolkata', 'yyyy-MM-dd HH:mm');
}
function clampInt_(v, lo, hi) {
  var n = Math.round(Number(v));
  if (isNaN(n)) n = lo;
  return Math.min(hi, Math.max(lo, n));
}
/** Keep text plain: strip control characters and angle brackets, trim, cut to length. */
function cleanText_(v, len) {
  return String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, len);
}
/** A cell must never start a formula. */
function plain_(v) {
  if (typeof v === 'string' && /^[=+\-@]/.test(v)) return "'" + v;
  return v;
}
/** First empty row at or after FIRST_ROW in the given column (formula columns to the right are ignored). */
function nextRow_(sh, col) {
  var last = sh.getMaxRows(), n = last - FIRST_ROW + 1;
  var vals = sh.getRange(FIRST_ROW, col, n, 1).getValues();
  for (var i = 0; i < vals.length; i++) if (vals[i][0] === '' || vals[i][0] === null) return FIRST_ROW + i;
  sh.insertRowsAfter(last, 50);
  return last + 1;
}
/** Returns the Roster cell value for this register number, or null if the student is not on the Roster. */
function rosterRaw_(ss, reg) {
  var sh = ss.getSheetByName(TAB.ROSTER);
  var vals = sh.getRange(FIRST_ROW, 1, ROSTER_LAST - FIRST_ROW + 1, 1).getValues();
  for (var i = 0; i < vals.length; i++) if (String(vals[i][0]).trim() === reg) return vals[i][0];
  return null;
}
function rosterNick_(ss, reg) {
  var sh = ss.getSheetByName(TAB.ROSTER);
  var vals = sh.getRange(FIRST_ROW, 1, ROSTER_LAST - FIRST_ROW + 1, 3).getValues();
  for (var i = 0; i < vals.length; i++) if (String(vals[i][0]).trim() === reg) return cleanText_(vals[i][2], 16);
  return '';
}
function underLimit_(reg) {
  var c = CacheService.getScriptCache(), k = 'rate_' + reg;
  var n = Number(c.get(k)) || 0;
  if (n >= LIMIT_PER_HOUR) return false;
  c.put(k, String(n + 1), 3600);
  return true;
}
/** Read a value from the Settings tab by its label in column A. */
function getSetting_(label) {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB.SETTINGS);
  if (!sh) return '';
  var vals = sh.getRange(1, 1, Math.max(sh.getLastRow(), 1), 2).getValues();
  for (var i = 0; i < vals.length; i++) if (String(vals[i][0]).trim() === label) return vals[i][1];
  return '';
}
function ensureTab_(ss, name, header) {
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, header.length).setValues([header]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}
