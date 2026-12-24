/**
 * Attendance: periods and the 18 Dec 2026 college-calendar update.
 * Menu: CME392 > Attendance: fill periods from timetable   (fills only EMPTY period cells in row 1)
 *       CME392 > Attendance: apply college calendar update (moves 29 sessions to their new date and period)
 * Timetable: Monday 5, Tuesday 1, Wednesday 4, Thursday 2, Friday 6 (19 Dec 2026).
 * Working Saturdays take the period of the day order marked in the college calendar (SAT_PERIOD).
 * Session columns follow the session number: column = H + (n - 1).
 */
var PERIOD_BY_DAY = {1: 5, 2: 1, 3: 4, 4: 2, 5: 6};
var SAT_PERIOD = {'2027-01-23': 6, '2027-01-30': 1, '2027-02-20': 2, '2027-02-27': 6, '2027-03-13': 4,
                  '2027-03-20': 6, '2027-04-03': 4, '2027-04-10': 5, '2027-04-17': 4, '2027-04-24': 1};
/* [session number, new date, new period] */
var MOVED = [[4,'2026-12-28',5],[5,'2026-12-29',1],[6,'2026-12-30',4],[7,'2026-12-31',2],[8,'2027-01-18',5],[9,'2027-01-19',1],[10,'2027-01-20',4],[11,'2027-01-21',2],[12,'2027-01-23',6],[13,'2027-01-30',1],[19,'2027-02-02',1],[20,'2027-02-03',4],[21,'2027-02-04',2],[22,'2027-02-05',6],[23,'2027-02-08',5],[24,'2027-02-09',1],[28,'2027-02-15',5],[29,'2027-02-16',1],[36,'2027-03-02',1],[41,'2027-03-03',4],[42,'2027-03-04',2],[43,'2027-03-05',6],[44,'2027-03-09',1],[60,'2027-04-01',2],[61,'2027-04-06',1],[62,'2027-04-08',2],[63,'2027-03-31',4],[64,'2027-04-02',6],[65,'2027-04-05',5]];

/** Shows a message box when a screen exists; otherwise writes it to the log (e.g. when run from the editor or a trigger). */
function note_(msg) {
  try { SpreadsheetApp.getUi().alert(msg); } catch (e) { Logger.log(msg); }
}

function fillPeriodsFromTimetable() {
  var sh = SpreadsheetApp.getActive().getSheetByName('Attendance');
  if (!sh) { note_('The Attendance tab was not found.'); return; }
  var n = sh.getLastColumn() - 7;                    // session columns start at H
  if (n < 1) return;
  var dates = sh.getRange(2, 8, 1, n).getValues()[0];
  var per = sh.getRange(1, 8, 1, n).getValues()[0];
  var filled = 0, sat = 0;
  for (var i = 0; i < n; i++) {
    var d = dates[i];
    if (!(d instanceof Date) || per[i] !== '') continue;
    var p = PERIOD_BY_DAY[d.getDay()];
    if (!p && d.getDay() === 6) p = SAT_PERIOD[Utilities.formatDate(d, Session.getScriptTimeZone() || 'Asia/Kolkata', 'yyyy-MM-dd')];
    if (p) { per[i] = p; filled++; } else if (d.getDay() === 6) { sat++; }
  }
  sh.getRange(1, 8, 1, n).setValues([per]);
  note_('Periods filled: ' + filled + '.\nSaturday columns with no day order in the college calendar: ' + sat + '.');
}

function applyCalendarUpdate() {
  var sh = SpreadsheetApp.getActive().getSheetByName('Attendance'), ui = null;
  try { ui = SpreadsheetApp.getUi(); } catch (e) { ui = null; }   // no screen (editor Run or trigger): skip the question
  if (!sh) { note_('The Attendance tab was not found.'); return; }
  if (ui && ui.alert('Apply the 18 Dec college calendar update?',
      'This changes the date (row 2) and period (row 1) of ' + MOVED.length + ' session columns, and sets "counted" to 0 for session 4 (24 Dec was a holiday). Marks already typed stay in their columns.',
      ui.ButtonSet.OK_CANCEL) !== ui.Button.OK) return;
  MOVED.forEach(function (m) {
    var col = 8 + (m[0] - 1), p = m[1].split('-');
    sh.getRange(2, col).setValue(new Date(+p[0], +p[1] - 1, +p[2]));
    sh.getRange(1, col).setValue(m[2]);
  });
  sh.getRange(3, 8 + 3).setValue(0);                 // session 4 (column K): not held on 24 Dec
  fillPeriodsFromTimetable();
}

/**
 * Attendance: fill spare columns from the college calendar.
 * Extra columns take the first unused working Saturdays (date, period for the day order, counted = 0).
 * The first "IAT 1" column gets Tue 16 Feb (period 1) and the first "IAT 2" column gets Tue 13 Apr (period 1), both tentative.
 * Only columns whose date cell is EMPTY are filled. Nothing already typed is changed.
 */
var SPARE_SAT = [['2027-02-20', 2], ['2027-03-20', 6], ['2027-04-03', 4], ['2027-04-10', 5], ['2027-04-17', 4], ['2027-04-24', 1]];
var SPARE_IAT = {'IAT 1': ['2027-02-16', 1], 'IAT 2': ['2027-04-13', 1]};

function fillSpareColumns() {
  var sh = SpreadsheetApp.getActive().getSheetByName('Attendance');
  if (!sh) { note_('The Attendance tab was not found.'); return; }
  var n = sh.getLastColumn() - 7;
  var dates = sh.getRange(2, 8, 1, n).getValues()[0], types = sh.getRange(4, 8, 1, n).getValues()[0];
  var fmtFrom = sh.getRange(2, 8), put = function (col, iso, p) {
    var a = iso.split('-'), c = sh.getRange(2, col);
    fmtFrom.copyTo(c, SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false);
    c.setValue(new Date(+a[0], +a[1] - 1, +a[2]));
    sh.getRange(1, col).setValue(p); sh.getRange(3, col).setValue(0);
  };
  var sat = 0, iat = {}, skipped = 0;
  for (var i = 0; i < n; i++) {
    if (dates[i] !== '') continue;
    var col = 8 + i, t = String(types[i]);
    if (t === 'Extra' && sat < SPARE_SAT.length) { put(col, SPARE_SAT[sat][0], SPARE_SAT[sat][1]); sat++; }
    else if (SPARE_IAT[t] && !iat[t]) { put(col, SPARE_IAT[t][0], SPARE_IAT[t][1]); iat[t] = 1; }
    else if (t === 'Extra') skipped++;
  }
  note_('Extra columns filled with working Saturdays: ' + sat + '.\nIAT 1 filled: ' + (iat['IAT 1'] ? 'yes' : 'no') + '. IAT 2 filled: ' + (iat['IAT 2'] ? 'yes' : 'no') + '.\nSaturdays left without a column: ' + Math.max(0, SPARE_SAT.length - sat) + '.');
}
