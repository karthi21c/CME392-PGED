/**
 * Participation Passport: marks for taking part, not for being right.
 * Per unit, 16 marks: exit tickets 4, practice quizzes 3, Apply-it 3, key answers written 3,
 * map Fill-the-word 2, case reflection 1. Digital marks are counted from the logs.
 * The paper route is the existing raw mark in Assignments C:G. Final mark = higher of the two, then the slip test ceiling.
 * Paste this file as Passport.gs. In Code.gs add the two lines shown in the README. Run Passport > Set up once.
 */
var PTAB = {LOG: 'Passport Log', OUT: 'Passport'};
var PSES = [[2, 12], [14, 23], [25, 35], [37, 47], [49, 58]];   // session ranges of Units I to V
var PCAP = {E: 4, Q: 3, A: 3, K: 3, M: 2, R: 1};
var PTYPE = {key: 'K', fill: 'M', refl: 'R'};
var PMINW = {key: 20, refl: 20, fill: 0};

function unitOfSession_(n) {
  for (var i = 0; i < PSES.length; i++) if (n >= PSES[i][0] && n <= PSES[i][1]) return i + 1;
  return 0;
}

/** Website posts a list of {t: key|refl|fill, u: 1-5, i: item id, w: words}. Repeats are ignored. */
function saveAct_(ss, reg, raw, p) {
  var items = Array.isArray(p.items) ? p.items.slice(0, 60) : [];
  var sh = ss.getSheetByName(PTAB.LOG) || ss.insertSheet(PTAB.LOG);
  if (sh.getLastRow() < 1) { sh.getRange(1, 1, 1, 6).setValues([['Timestamp', 'Register number', 'Unit', 'Type', 'Item', 'Words']]).setFontWeight('bold'); sh.setFrozenRows(1); }
  var have = {}, n = sh.getLastRow();
  if (n > 1) sh.getRange(2, 1, n - 1, 6).getValues().forEach(function (r) { have[String(r[1]).trim() + '|' + r[2] + '|' + r[3] + '|' + r[4]] = 1; });
  var rows = [], t = stamp_();
  items.forEach(function (x) {
    var ty = String(x.t), u = clampInt_(x.u, 1, 5), id = cleanText_(x.i, 24), w = clampInt_(x.w, 0, 5000);
    if (!PTYPE[ty] || !id || w < PMINW[ty]) return;
    var k = reg + '|' + u + '|' + ty + '|' + id;
    if (have[k]) return;
    have[k] = 1;
    rows.push([t, raw, u, ty, id, w].map(plain_));
  });
  if (rows.length) sh.getRange(sh.getLastRow() + 1, 1, rows.length, 6).setValues(rows);
  return {ok: true, added: rows.length};
}

/** Counts per student and unit: {reg: {1: {E,Q,A,K,M,R}, ...}}. Caps are applied. */
function passportCounts_(ss) {
  var out = {};
  function slot(reg, u) {
    var o = out[reg] = out[reg] || {};
    return o[u] = o[u] || {E: 0, Q: 0, A: 0, K: 0, M: 0, R: 0, es: {}, ap: 0};
  }
  function rows(name, cols, from) {
    var sh = ss.getSheetByName(name);
    if (!sh || sh.getLastRow() < from) return [];
    return sh.getRange(from, 1, sh.getLastRow() - from + 1, cols).getValues();
  }
  rows(TAB.EXIT, 3, FIRST_ROW).forEach(function (r) {            // exit tickets: one per session
    var reg = String(r[1]).trim(), u = unitOfSession_(Number(r[2]));
    if (reg && u) slot(reg, u).es[r[2]] = 1;
  });
  rows(TAB.QUIZ, 8, FIRST_ROW).forEach(function (r) {            // quizzes and Apply-it
    var reg = String(r[1]).trim(), id = String(r[3]).trim(), mx = Number(r[6]) || 0;
    if (!reg) return;
    if (/^[1-5]$/.test(id) && mx >= 100) slot(reg, +id).Q++;     // a full 10-question attempt
    var m = /^apply([1-5])$/.exec(id);
    if (m) slot(reg, +m[1]).ap += mx;                            // problems attempted
  });
  var lg = ss.getSheetByName(PTAB.LOG);
  if (lg && lg.getLastRow() > 1) lg.getRange(2, 1, lg.getLastRow() - 1, 6).getValues().forEach(function (r) {
    var reg = String(r[1]).trim(), u = Number(r[2]), k = PTYPE[r[3]];
    if (reg && u >= 1 && u <= 5 && k) slot(reg, u)[k]++;
  });
  Object.keys(out).forEach(function (reg) {
    for (var u = 1; u <= 5; u++) {
      var o = out[reg][u]; if (!o) continue;
      o.E = Math.min(PCAP.E, Object.keys(o.es).length);
      o.Q = Math.min(PCAP.Q, o.Q);
      o.A = Math.min(PCAP.A, Math.floor(o.ap / 2));
      o.K = Math.min(PCAP.K, o.K);
      o.M = Math.min(PCAP.M, o.M);
      o.R = Math.min(PCAP.R, o.R);
    }
  });
  return out;
}
function passportTotal_(o) { return o ? o.E + o.Q + o.A + o.K + o.M + o.R : 0; }

/** A student's own Passport, for the website (register number and class code are checked in doPost). */
function myPassport_(ss, reg) {
  var c = passportCounts_(ss)[reg] || {}, units = [];
  for (var u = 1; u <= 5; u++) {
    var o = c[u] || {E: 0, Q: 0, A: 0, K: 0, M: 0, R: 0};
    units.push({u: u, E: o.E, Q: o.Q, A: o.A, K: o.K, M: o.M, R: o.R, total: passportTotal_(o)});
  }
  return {ok: true, units: units, cap: PCAP, hidden: !!hiddenSet_(ss)[reg]};
}

/** Writes the Passport tab: one row per rostered student, E Q A K M R and the digital total for each unit. */
function rebuildPassport() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(PTAB.OUT) || ss.insertSheet(PTAB.OUT);
  var counts = passportCounts_(ss);
  var ro = ss.getSheetByName(TAB.ROSTER).getRange(FIRST_ROW, 1, ROSTER_LAST - FIRST_ROW + 1, 2).getValues();
  var head = ['Register number', 'Name'];
  for (var u = 1; u <= 5; u++) ['E', 'Q', 'A', 'K', 'M', 'R', 'Total'].forEach(function (k) { head.push('U' + u + ' ' + k); });
  var data = [];
  ro.forEach(function (r) {
    var reg = String(r[0]).trim();
    if (!reg) { data.push(null); return; }
    var row = [r[0], r[1]], c = counts[reg] || {};
    for (var u = 1; u <= 5; u++) {
      var o = c[u] || {E: 0, Q: 0, A: 0, K: 0, M: 0, R: 0};
      row.push(o.E, o.Q, o.A, o.K, o.M, o.R, passportTotal_(o));
    }
    data.push(row);
  });
  sh.clear();
  sh.getRange(1, 1).setValue('Participation Passport (digital route)').setFontWeight('bold').setFontSize(14);
  sh.getRange(2, 1).setValue('E exit tickets (4), Q quizzes (3), A Apply-it (3), K key answers (3), M map Fill (2), R reflection (1). Total is out of 16. Refreshed by CME392 > Passport > Refresh. Marks are for taking part, not for being right.');
  sh.getRange(4, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#dbe5f1');
  var vals = data.map(function (r) { return r || new Array(head.length).fill(''); });
  sh.getRange(FIRST_ROW, 1, vals.length, head.length).setValues(vals);
  sh.setFrozenRows(4); sh.setFrozenColumns(2);
  sh.getRange(FIRST_ROW, 3, vals.length, head.length - 2).setHorizontalAlignment('center');
  for (var k = 1; k <= 5; k++) sh.getRange(FIRST_ROW, 2 + k * 7, vals.length, 1).setFontWeight('bold').setBackground('#f1f6ee');
  sh.autoResizeColumn(1); sh.autoResizeColumn(2);
}

/** Rank title per register number from the Passport tab (total out of 80). Same cut-offs as the website. */
function passportRanks_(ss) {
  var out = {}, sh = ss.getSheetByName(PTAB.OUT);
  if (!sh || sh.getLastRow() < FIRST_ROW) return out;
  sh.getRange(FIRST_ROW, 1, sh.getLastRow() - FIRST_ROW + 1, 37).getValues().forEach(function (r) {
    var reg = String(r[0]).trim(); if (!reg) return;
    var t = 0; for (var u = 1; u <= 5; u++) t += Number(r[1 + u * 7]) || 0;   // each unit's Total column
    out[reg] = t >= 70 ? 'Plant Manager' : t >= 40 ? 'Shift Engineer' : 'Trainee';
  });
  return out;
}

/** Assignments H:L become: the higher of the paper mark (C:G) and the Passport total, then the slip test ceiling. */
function applyPassportToAssignments() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName('Assignments');
  if (!ss.getSheetByName(PTAB.OUT)) rebuildPassport();
  var ui = SpreadsheetApp.getUi();
  if (ui.alert('Replace Assignments H:L with the Passport rule?', 'Final = MIN( MAX(paper mark, Passport total), slip test cap ). Paper marks in C:G are not changed.', ui.ButtonSet.OK_CANCEL) !== ui.Button.OK) return;
  var f = [];
  for (var r = FIRST_ROW; r <= ROSTER_LAST; r++) {
    var row = [];
    for (var u = 1; u <= 5; u++) {
      var raw = String.fromCharCode(66 + u) + r;                     // C..G
      var cap = "'Slip Tests'!" + String.fromCharCode(71 + u) + r;   // H..L
      var dg = "IFERROR(INDEX(Passport!" + colName_(2 + u * 7) + ":" + colName_(2 + u * 7) + ",MATCH($A" + r + ",Passport!$A:$A,0)),0)";
      var best = "MAX(N(" + raw + ")," + dg + ")";
      row.push('=IF($A' + r + '="","",IF(' + cap + '="",' + best + ',MIN(' + best + ',' + cap + ')))');
    }
    f.push(row);
  }
  sh.getRange(FIRST_ROW, 8, f.length, 5).setFormulas(f);
  sh.getRange(2, 1).setValue('Enter paper marks out of 16 in C:G (blue). H:L = the higher of the paper mark and the digital Participation Passport total, then the slip test ceiling. Refresh the Passport tab from the CME392 menu.');
}
function colName_(n) { var s = ''; while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; }

function passportMenu_(ui) {
  return ui.createMenu('Passport')
    .addItem('Refresh Passport tab', 'rebuildPassport')
    .addItem('Use Passport marks in Assignments', 'applyPassportToAssignments');
}

/** Run this from the Apps Script editor (Run > passportCheck) if the Passport menu or tab does not appear. It reports what is in place. */
function passportCheck() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), out = [];
  out.push('Code.gs handles act: ' + (String(doPost).indexOf("'act'") >= 0 ? 'yes' : 'NO, paste the updated Code.gs'));
  out.push('Code.gs handles mypassport: ' + (String(doPost).indexOf('mypassport') >= 0 ? 'yes' : 'NO, paste the updated Code.gs'));
  out.push('Menu has Passport items: ' + (String(onOpen).indexOf('rebuildPassport') >= 0 ? 'yes' : 'NO, paste the updated Setup.gs, then reload the Sheet'));
  out.push('Passport tab: ' + (ss.getSheetByName(PTAB.OUT) ? 'present' : 'not yet, run Passport: refresh participation tab'));
  out.push('Passport Log tab: ' + (ss.getSheetByName(PTAB.LOG) ? 'present' : 'appears after the first student sends an activity'));
  SpreadsheetApp.getUi().alert('Passport check', out.join('\n'), SpreadsheetApp.getUi().ButtonSet.OK);
}
/** Refresh the Passport tab every hour so nothing has to be run by hand. */
function schedulePassport() {
  unschedulePassport();
  ScriptApp.newTrigger('rebuildPassport').timeBased().everyHours(1).create();
  rebuildPassport();
}
function unschedulePassport() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'rebuildPassport') ScriptApp.deleteTrigger(t); });
}
