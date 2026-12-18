/**
 * Reflection Summaries: one row per session built from the Exit Tickets tab, so you can open the next class with what students found unclear.
 * No register numbers appear. No AI is used: the themes are the most frequent words in the "still unclear" box.
 * Menu: CME392 > Reflections.
 */
var RTAB = 'Reflection Summaries';
var RSTOP = {}; ('the a an and or of to in on at is are was were be been it its this that these those for with from as by not no nil none nothing but so if then than when what which who how why can could will would should do does did have has had i me my we our you your they their there here also very more most some any all just only about into over under again still unclear understand understood clear doubt need want sir madam class today topic concept ' +
  'என் நான் இல்லை').split(' ').forEach(function (w) { if (w) RSTOP[w] = 1; });

function reflectionTopWords_(texts) {
  var c = {};
  texts.forEach(function (t) {
    var seen = {};
    String(t).toLowerCase().replace(/[^a-z0-9\u0b80-\u0bff\s-]/g, ' ').split(/\s+/).forEach(function (w) {
      if (w.length < 4 || RSTOP[w] || seen[w]) return;
      seen[w] = 1; c[w] = (c[w] || 0) + 1;
    });
  });
  return Object.keys(c).filter(function (w) { return c[w] >= 2; })
    .sort(function (a, b) { return c[b] - c[a] || (a < b ? -1 : 1); }).slice(0, 5)
    .map(function (w) { return w + ' (' + c[w] + ')'; }).join(', ');
}
function reflectionUseful_(t) {
  t = cleanText_(t, 400);
  return t.length > 3 && !/^(none|nil|no|nothing|na|n\/a|-+|ok|fine)\.?$/i.test(t) ? t : '';
}

function refreshReflectionSummaries() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), ex = ss.getSheetByName(TAB.EXIT);
  var n = ex ? Math.max(0, ex.getLastRow() - FIRST_ROW + 1) : 0;
  var rows = n ? ex.getRange(FIRST_ROW, 1, n, 6).getValues() : [], by = {};
  rows.forEach(function (r) {
    var s = Number(r[2]); if (!s) return;
    var o = by[s] = by[s] || {r: [], m: [], c: []};
    var rt = Number(r[3]); if (rt >= 1 && rt <= 5) o.r.push(rt);
    var m = reflectionUseful_(r[4]), c = reflectionUseful_(r[5]);
    if (m) o.m.push(m); if (c) o.c.push(c);
  });
  var sh = ss.getSheetByName(RTAB) || ss.insertSheet(RTAB);
  sh.clear();
  var head = ['Session', 'Unit', 'Tickets', 'Mean understanding (1 to 5)', 'Rated 1 or 2', 'Words in "still unclear" (count)', 'Unclear points (anonymous)', 'Clearest ideas (anonymous)', 'Suggested opener for the next class'];
  var out = Object.keys(by).map(Number).sort(function (a, b) { return a - b; }).map(function (s) {
    var o = by[s], k = o.r.length, mean = k ? o.r.reduce(function (a, b) { return a + b; }, 0) / k : '';
    var low = k ? o.r.filter(function (x) { return x <= 2; }).length / k : '';
    var seen = {}, um = o.m.filter(function (t) { var q = t.toLowerCase(); if (seen[q]) return false; seen[q] = 1; return true; });
    var op;
    if (k < 3) op = 'Too few tickets to judge. Ask a quick show of hands at the start.';
    else if (mean < 3 || low >= 0.3) op = 'Re-teach the main idea with one worked example, then ask two quick questions.';
    else if (um.length >= 3) op = 'Start with the most repeated unclear words, one line each.';
    else op = 'A two-minute recap, then move on.';
    return [s, unitOfSession_(s) || '', o.r.length, mean, low, reflectionTopWords_(o.m),
      um.slice(0, 3).join('\n'), o.c.slice(0, 2).join('\n'), op];
  });
  sh.getRange(1, 1).setValue('Reflection summaries from exit tickets').setFontWeight('bold').setFontSize(14);
  sh.getRange(2, 1).setValue('One row per session. Counts and words are worked out by rules, not by AI. No register numbers are shown. Refreshed by CME392 > Reflections > Refresh.');
  sh.getRange(4, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#dbe5f1').setWrap(true);
  if (out.length) {
    sh.getRange(5, 1, out.length, head.length).setValues(out).setVerticalAlignment('top').setWrap(true);
    sh.getRange(5, 4, out.length, 1).setNumberFormat('0.0');
    sh.getRange(5, 5, out.length, 1).setNumberFormat('0%');
    sh.getRange(5, 1, out.length, 5).setHorizontalAlignment('center');
  } else sh.getRange(5, 1).setValue('No exit tickets yet.');
  sh.setFrozenRows(4);
  [60, 50, 60, 90, 70, 220, 320, 320, 280].forEach(function (w, i) { sh.setColumnWidth(i + 1, w); });
}
function scheduleReflections() {
  unscheduleReflections();
  ScriptApp.newTrigger('refreshReflectionSummaries').timeBased().everyDays(1).atHour(6).create();
  refreshReflectionSummaries();
}
function unscheduleReflections() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'refreshReflectionSummaries') ScriptApp.deleteTrigger(t); });
}
