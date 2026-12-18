/**
 * Team game: team board and most-improved board. Teams live in Roster column E ("Team"); column D stays "Remarks".
 * Team points = the average of every team member's points, so a member who has not played counts as zero.
 * A team gets +10% when every member has played at least one Game. A member's points = the sum of best Game scores over the quiz sets played.
 * Most improved = the rise in percentage between a student's first attempt and the average of the latest two (at least 3 attempts).
 * Only team names and nicknames leave the Sheet.
 */
var TEAM_COL = 5;

function board_() {
  var cache = CacheService.getScriptCache(), hit = cache.get('board');
  if (hit) return JSON.parse(hit);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var rv = ss.getSheetByName(TAB.ROSTER).getRange(FIRST_ROW, 1, ROSTER_LAST - FIRST_ROW + 1, TEAM_COL).getValues();
  var team = {}, size = {};
  rv.forEach(function (r) {
    var k = String(r[0]).trim(), t = cleanText_(r[TEAM_COL - 1], 24);
    if (!k || !t) return;
    team[k] = t;
    size[t] = (size[t] || 0) + 1;
  });
  var qs = ss.getSheetByName(TAB.QUIZ), n = Math.max(0, qs.getLastRow() - FIRST_ROW + 1);
  var best = {}, hist = {}, nick = {}, hid = hiddenSet_(ss);
  if (n) qs.getRange(FIRST_ROW, 1, n, 8).getValues().forEach(function (r) {
    var k = String(r[1]).trim();
    if (!k) return;
    var sc = Number(r[5]) || 0, mx = Number(r[6]) || 0, id = String(r[3]);
    nick[k] = String(r[2]);
    (hist[k] = hist[k] || []).push(mx ? sc / mx : 0);
    if (r[4] === 'Game') {
      best[k] = best[k] || {};
      if (!(id in best[k]) || sc > best[k][id]) best[k][id] = sc;
    }
  });
  var pts = {}, sum = {}, played = {};
  Object.keys(team).forEach(function (k) {
    var p = 0;
    if (best[k]) Object.keys(best[k]).forEach(function (id) { p += best[k][id]; });
    var t = team[k];
    sum[t] = (sum[t] || 0) + p;
    if (p > 0) played[t] = (played[t] || 0) + 1;
  });
  var teams = Object.keys(size).map(function (t) {
    var all = size[t] > 1 && (played[t] || 0) === size[t];
    return {t: t, p: Math.round(sum[t] / size[t] * (all ? 1.1 : 1)), m: size[t], a: played[t] || 0, all: all};
  }).sort(function (a, b) { return b.p - a.p || b.a - a.a; });
  var improved = [];
  Object.keys(hist).forEach(function (k) {
    var h = hist[k];
    if (h.length < 3) return;
    var d = Math.round(((h[h.length - 1] + h[h.length - 2]) / 2 - h[0]) * 100);
    if (d > 0 && !hid[k]) improved.push({n: nick[k], d: d, g: h.length});
  });
  improved.sort(function (a, b) { return b.d - a.d; });
  var out = {ok: true, teams: teams, improved: improved.slice(0, 5), updated: stamp_()};
  cache.put('board', JSON.stringify(out), 60);
  return out;
}

/** Menu: add the Team column and, if you wish, fill EMPTY cells with mixed-ability teams of about 4 to 5. */
function setupTeams() {
  var ui = SpreadsheetApp.getUi(), ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(TAB.ROSTER);
  if (!sh) { ui.alert('The Roster tab was not found.'); return; }
  var h = sh.getRange(FIRST_ROW - 1, TEAM_COL);
  if (!String(h.getValue()).trim()) h.setValue('Team').setFontWeight('bold');
  var vals = sh.getRange(FIRST_ROW, 1, ROSTER_LAST - FIRST_ROW + 1, TEAM_COL).getValues();
  var idx = [];
  vals.forEach(function (r, i) { if (String(r[0]).trim()) idx.push(i); });
  if (!idx.length) { ui.alert('Add students to the Roster first.'); return; }
  var empty = idx.filter(function (i) { return !String(vals[i][TEAM_COL - 1]).trim(); });
  if (!empty.length) { ui.alert('Every student already has a team. Edit column E to change any team.'); return; }
  var r = ui.alert('Suggest mixed-ability teams?',
    'This fills only EMPTY cells in the Team column (' + empty.length + ' students). It mixes stronger and weaker students using the best quiz percentage so far, or at random if there are no quiz results. Teams have about 4 to 5 students. You can edit any name afterwards.',
    ui.ButtonSet.YES_NO);
  if (r !== ui.Button.YES) return;
  var qs = ss.getSheetByName(TAB.QUIZ), n = Math.max(0, qs.getLastRow() - FIRST_ROW + 1), pct = {};
  if (n) qs.getRange(FIRST_ROW, 1, n, 8).getValues().forEach(function (q) {
    var k = String(q[1]).trim(), mx = Number(q[6]) || 0;
    if (k && mx) pct[k] = Math.max(pct[k] || 0, (Number(q[5]) || 0) / mx);
  });
  var names = ['Boilers', 'Turbines', 'Condensers', 'Generators', 'Pumps', 'Governors', 'Reactors', 'Penstocks', 'Chimneys', 'Heaters', 'Nozzles', 'Blades'];
  var T = Math.max(2, Math.round(idx.length / 4.5)), used = {};
  vals.forEach(function (r2) { var t = String(r2[TEAM_COL - 1]).trim(); if (t) used[t] = 1; });
  var tn = [];
  for (var i = 0; tn.length < T; i++) {
    var nm = 'Team ' + names[i % names.length] + (i >= names.length ? ' ' + (Math.floor(i / names.length) + 1) : '');
    if (!used[nm]) tn.push(nm);
  }
  var order = empty.map(function (i) { return {i: i, s: (pct[String(vals[i][0]).trim()] || 0) + Math.random() * 0.001}; })
    .sort(function (a, b) { return b.s - a.s; });
  order.forEach(function (o, j) {
    var round = Math.floor(j / T), pos = j % T, t = round % 2 === 0 ? pos : T - 1 - pos;
    sh.getRange(FIRST_ROW + o.i, TEAM_COL).setValue(tn[t]);
  });
  ui.alert('Done. Team names were added to column E of the Roster. Read them out in class, then students type their team name once on the Team arena page.');
}
