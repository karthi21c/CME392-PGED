/**
 * Attendance: fill periods from the timetable.
 * Run from the menu: CME392 > Attendance: fill periods from timetable.
 * Monday 5, Tuesday 1, Wednesday 4, Thursday 2, Friday 6 (timetable of 19 Dec 2026).
 * Fills only EMPTY period cells (row 1) above columns that have a date (row 2).
 * Saturdays are left blank: pick the period from the day order announced by the college.
 * Existing entries are never overwritten, so you can change any period by hand afterwards.
 */
var PERIOD_BY_DAY = {1: 5, 2: 1, 3: 4, 4: 2, 5: 6};

function fillPeriodsFromTimetable() {
  var sh = SpreadsheetApp.getActive().getSheetByName('Attendance');
  if (!sh) { SpreadsheetApp.getUi().alert('The Attendance tab was not found.'); return; }
  var n = sh.getLastColumn() - 7;                    // session columns start at H
  if (n < 1) return;
  var dates = sh.getRange(2, 8, 1, n).getValues()[0];
  var per = sh.getRange(1, 8, 1, n).getValues()[0];
  var filled = 0, sat = 0;
  for (var i = 0; i < n; i++) {
    var d = dates[i];
    if (!(d instanceof Date) || per[i] !== '') continue;
    var p = PERIOD_BY_DAY[d.getDay()];
    if (p) { per[i] = p; filled++; } else if (d.getDay() === 6) { sat++; }
  }
  sh.getRange(1, 8, 1, n).setValues([per]);
  SpreadsheetApp.getUi().alert('Periods filled: ' + filled + '.\nSaturday columns left blank for you: ' + sat + '.');
}
