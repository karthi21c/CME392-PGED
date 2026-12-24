/** Menu, first-time setup and a health check. Run "Check setup" after every change. */

function onOpen() {
  var ui;
  try { ui = SpreadsheetApp.getUi(); } catch (e) { return; }   // opened without a screen (preview, API, trigger): no menu needed
  ui.createMenu('CME392')
    .addItem('1. Add web connection settings', 'ensureSettings')
    .addItem('2. Check setup', 'checkSetup')
    .addSeparator()
    .addItem('Attendance: set up grid and sessions', 'setupAttendance')
    .addItem('Attendance: mark all present in this column', 'markAllPresent')
    .addItem('Attendance: fill periods from timetable', 'fillPeriodsFromTimetable')
    .addItem('Attendance: apply college calendar update', 'applyCalendarUpdate')
    .addItem('Attendance: fill spare columns (Saturdays, IAT)', 'fillSpareColumns')
    .addSeparator()
    .addItem('Teams: add Team column and suggest mixed teams', 'setupTeams')
    .addSeparator()
    .addItem('Passport: refresh participation tab', 'rebuildPassport')
    .addItem('Passport: refresh every hour', 'schedulePassport')
    .addItem('Passport: use in Assignments (one time)', 'applyPassportToAssignments')
    .addItem('Passport: check setup', 'passportCheck')
    .addSeparator()
    .addItem('Survey: create exit survey form (after the exam)', 'createSurveyForm')
    .addItem('Survey: refresh analysis', 'refreshSurveyAnalysis')
    .addItem('Survey: use in CO Attainment (one time)', 'useSurveyInCoAttainment')
    .addItem('Read Me: build or refresh the tab', 'buildReadMe')
    .addSeparator()
    .addItem('Usage: refresh summary', 'refreshUsageSummary')
    .addItem('Reflections: refresh summaries', 'refreshReflectionSummaries')
    .addItem('Reflections: refresh every morning', 'scheduleReflections')
    .addSeparator()
    .addItem('Create exit ticket form', 'createExitForm')
    .addItem('Refresh question analysis', 'refreshItemAnalysis')
    .addItem('Send weekly summary now', 'sendDigest')
    .addItem('Schedule weekly summary (Monday 7 am)', 'scheduleDigest')
    .addItem('Stop the weekly summary', 'unscheduleDigest')
    .addToUi();
}

/** Adds the web connection rows at the bottom of the Settings tab if they are missing. */
function ensureSettings() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB.SETTINGS);
  var want = [
    ['Class code', 'KCET' + Math.floor(1000 + Math.random() * 9000), 'Tell students in class. They type it once on the website. Change it to lock out old copies.'],
    ['Digest email', Session.getEffectiveUser().getEmail(), 'Where the weekly summary is sent.'],
    ['Leaderboard size', 10, 'Rows shown on the class leaderboard.'],
    ['Exit form link', '', 'Filled in when you create the exit ticket form.']
  ];
  var have = {}, vals = sh.getRange(1, 1, Math.max(sh.getLastRow(), 1), 1).getValues();
  vals.forEach(function (r) { have[String(r[0]).trim()] = true; });
  var row = sh.getLastRow() + 1, added = 0;
  if (!have['Web connection (Apps Script)']) {
    row++;
    sh.getRange(row, 1).setValue('Web connection (Apps Script)').setFontWeight('bold');
    row++;
  }
  want.forEach(function (w) {
    if (have[w[0]]) return;
    sh.getRange(row, 1, 1, 3).setValues([w]);
    sh.getRange(row, 2).setFontColor('#0000ff');
    row++; added++;
  });
  SpreadsheetApp.getUi().alert(added ? 'Added ' + added + ' setting(s) at the bottom of the Settings tab. Note the Class code and announce it in class.' : 'The web connection settings are already there.');
}

function checkSetup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), out = [];
  ['Roster', 'Attendance', 'Quiz Log', 'Exit Tickets', 'Settings', 'CA Portal'].forEach(function (n) {
    out.push((ss.getSheetByName(n) ? 'OK   ' : 'MISSING ') + 'tab: ' + n);
  });
  var r = ss.getSheetByName(TAB.ROSTER), count = 0, seen = {}, dup = 0;
  if (r) r.getRange(FIRST_ROW, 1, ROSTER_LAST - FIRST_ROW + 1, 1).getValues().forEach(function (x) {
    var k = String(x[0]).trim();
    if (k) { count++; if (seen[k]) dup++; seen[k] = true; }
  });
  out.push((count ? 'OK   ' : 'TODO ') + 'Roster has ' + count + ' student(s)' + (dup ? ', ' + dup + ' duplicate register number(s)' : ''));
  var code = String(getSetting_('Class code') || '');
  out.push((code ? 'OK   ' : 'TODO ') + 'Class code ' + (code ? 'is set' : 'is empty: run "1. Add web connection settings"'));
  var url = '';
  try { url = ScriptApp.getService().getUrl(); } catch (e) {}
  out.push((url ? 'OK   ' : 'TODO ') + 'Web app ' + (url ? 'deployed: ' + url : 'not deployed yet: Deploy > New deployment > Web app (Execute as Me, Anyone)'));
  out.push((getSetting_('Digest email') ? 'OK   ' : 'TODO ') + 'Digest email');
  SpreadsheetApp.getUi().alert('CME392 setup check\n\n' + out.join('\n'));
}
