/**
 * LB_Hidden and the anonymous Usage Summary.
 * LB_Hidden: register numbers whose nickname must not appear on the class leaderboard or the most-improved list.
 * A student can hide or show themselves from the Passport page. You can also type a register number in column A.
 * Usage: opt-in only. The website sends a random device code and a page group, never a register number or a name into the log.
 */
var HID = 'LB_Hidden', ULOG = 'Usage Log', USUM = 'Usage Summary';

function hiddenSet_(ss) {
  var sh = ss.getSheetByName(HID), s = {};
  if (!sh || sh.getLastRow() < 2) return s;
  sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().forEach(function (r) { var k = String(r[0]).trim(); if (k) s[k] = 1; });
  return s;
}
function setHidden_(ss, reg, raw, hide) {
  var sh = ss.getSheetByName(HID);
  if (!sh) {
    sh = ss.insertSheet(HID);
    sh.getRange(1, 1, 1, 3).setValues([['Register number', 'Hidden since', 'Note']]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  var n = sh.getLastRow(), vals = n > 1 ? sh.getRange(2, 1, n - 1, 1).getValues() : [], at = -1;
  vals.forEach(function (r, i) { if (String(r[0]).trim() === reg) at = i + 2; });
  if (hide && at < 0) sh.getRange(n + 1, 1, 1, 3).setValues([[raw, stamp_(), 'Hidden by the student']]);
  if (!hide && at > 0) sh.deleteRow(at);
  var c = CacheService.getScriptCache();
  c.removeAll(['board', 'lb_', 'lb_1', 'lb_2', 'lb_3', 'lb_4', 'lb_5', 'lb_mock', 'lb_diag']);
  return {ok: true, hidden: hide};
}

/** Anonymous page-group visit from a device that chose to share. One row per device, page group and day at most (the site limits it). */
function saveUse_(ss, p) {
  var dev = cleanText_(p.dev, 16), grp = cleanText_(p.grp, 16);
  if (!/^[a-z0-9]{6,16}$/i.test(dev) || !/^[a-z0-9_-]{2,16}$/i.test(grp)) return {ok: false, error: 'use'};
  var sh = ss.getSheetByName(ULOG);
  if (!sh) {
    sh = ss.insertSheet(ULOG);
    sh.getRange(1, 1, 1, 3).setValues([['Timestamp', 'Device', 'Page group']]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  sh.getRange(sh.getLastRow() + 1, 1, 1, 3).setValues([[stamp_(), dev, grp]]);
  return {ok: true};
}

/** Menu: rebuild the Usage Summary from the Usage Log. */
function refreshUsageSummary() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), lg = ss.getSheetByName(ULOG);
  var rows = (lg && lg.getLastRow() > 1) ? lg.getRange(2, 1, lg.getLastRow() - 1, 3).getValues() : [];
  var days = {}, dev = {}, grp = {}, perDay = {};
  rows.forEach(function (r) {
    var d = String(r[0]).slice(0, 10), v = String(r[1]), g = String(r[2]);
    (dev[v] = dev[v] || {})[d] = 1;
    grp[g] = (grp[g] || 0) + 1;
    (perDay[d] = perDay[d] || {})[v] = 1;
  });
  var ids = Object.keys(dev), ret = ids.filter(function (v) { return Object.keys(dev[v]).length > 1; }).length;
  var sh = ss.getSheetByName(USUM) || ss.insertSheet(USUM);
  sh.clear();
  var out = [['Usage summary (devices that chose to share)', ''], ['Counts only students who switched on "send my participation". No names or register numbers are stored here.', ''], ['', ''],
    ['Unique devices', ids.length], ['Page visits logged', rows.length], ['Returning devices (more than one day)', ret],
    ['Share of devices that returned', ids.length ? ret / ids.length : ''], ['', ''], ['PAGE GROUP', 'Visits']];
  Object.keys(grp).sort(function (a, b) { return grp[b] - grp[a]; }).forEach(function (g) { out.push([g, grp[g]]); });
  out.push(['', ''], ['DAY (last 14 with visits)', 'Active devices']);
  Object.keys(perDay).sort().slice(-14).forEach(function (d) { out.push([d, Object.keys(perDay[d]).length]); });
  sh.getRange(1, 1, out.length, 2).setValues(out);
  sh.getRange(1, 1).setFontWeight('bold').setFontSize(14);
  [9].concat([out.length - Math.min(14, Object.keys(perDay).length)]).forEach(function (r) { if (r > 0) sh.getRange(r, 1, 1, 2).setFontWeight('bold').setBackground('#dbe5f1'); });
  sh.getRange(7, 2).setNumberFormat('0%');
  sh.getRange(4, 2, out.length, 1).setHorizontalAlignment('center');
  sh.setColumnWidth(1, 330);
}
