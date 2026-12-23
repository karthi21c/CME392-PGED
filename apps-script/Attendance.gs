/**
 * Attendance grid and session list.
 * Run once: CME392 > Attendance: set up grid and sessions.
 *  - Class Log gets all planned sessions, plus 8 IAT periods and 10 extra periods.
 *  - Date (calendar picker, row 2) and period (dropdown 1 to 8, row 1) are edited above each Attendance column; the Class Log date and period follow them.
 *  - Attendance tab: one row per Roster student (register number and name come from the Roster), one column per session.
 *  - A session counts (1) automatically once its date has arrived, its "Counts for attendance" is Yes and its Status is Planned or Delivered. Type 0 or 1 over the cell to override.
 *  - OD counts as present. A blank cell in a counted session is treated as absent and is reported in "Unmarked".
 */
var SESS = [[1,"2026-12-21","Orientation","Orientation","Course orientation: Golden Circle (Why, How, What) for CME392; course outcomes; assessment plan; baseline of prerequisites (Rankine cycle, thermal basics)"],[2,"2026-12-22","Lecture","I","Golden Circle opener (Why power plants? How? What?); types of power plants and energy sources"],[3,"2026-12-23","Lecture","I","Steam power plant layout: coal and ash, air and flue gas, feed water and steam, cooling water circuits"],[4,"2026-12-28","Lecture","I","Layouts of diesel-electric and gas turbine power plants; working cycles in brief"],[5,"2026-12-29","Lecture","I","Layouts of hydro-electric and nuclear power plants (nuclear detail in Unit IV)"],[6,"2026-12-30","Lecture","I","Cogeneration, MHD and other power plants (solar thermal and geothermal in brief)"],[7,"2026-12-31","Lecture","I","Site selection for power plants: fuel, water, load centre, land, transport and environment"],[8,"2027-01-18","Lecture","I","Reheat and regenerative steam cycles: need, layout and T-s diagram"],[9,"2027-01-19","Lecture","I","Numerical on reheat and regenerative cycles: effect on efficiency (numeric extra)"],[10,"2027-01-20","Lecture","I","Binary vapour cycle, combined cycle and topping cycle"],[11,"2027-01-21","Lecture","I","Power plant instrumentation and control: air flow, furnace pressure and steam temperature control systems"],[12,"2027-01-23","Lecture","I","Governing system and steam turbine: types, working and governing methods; unit review"],[13,"2027-01-30","Slip test","I","Slip Test 1: fundamentals of Unit I (independent 45-minute period, 20 marks)"],[14,"2027-01-25","Lecture","II","Golden Circle opener (Why do fuels matter?); fuel classification: solid, liquid and gaseous"],[15,"2027-01-27","Lecture","II","Fuel composition and heating values (higher and lower calorific values)"],[16,"2027-01-28","Lecture","II","Classification and properties of coal"],[17,"2027-01-29","Lecture","II","Combustion process, atmosphere and control: air requirement, excess air and flue gas"],[18,"2027-02-01","Lecture","II","Furnace construction and stokers"],[19,"2027-02-02","Lecture","II","Suspension firing and pulverised fuel firing"],[20,"2027-02-03","Lecture","II","Oil and gas burners and systems; fuel control"],[21,"2027-02-04","Lecture","II","Burner management system and FSSS: purge, light-off and trip logic"],[22,"2027-02-05","Lecture","II","Electrostatic precipitator (ESP) and dust control"],[23,"2027-02-08","Lecture","II","Ash handling system; unit review"],[24,"2027-02-09","Slip test","II","Slip Test 2: fundamentals of Unit II (independent 45-minute period, 20 marks)"],[25,"2027-02-10","Lecture","III","Golden Circle opener (Why boilers?); steam generators: classification; fire tube boilers"],[26,"2027-02-11","Lecture","III","Water tube boilers; fire tube versus water tube"],[27,"2027-02-12","Lecture","III","Forced circulation and once-through boilers; Lamont boiler"],[28,"2027-02-15","Lecture","III","Loeffler, Schmidt-Hartmann and Velox boilers; super-charged and supercritical boilers"],[29,"2027-02-16","Lecture","III","Fluidised bed and circulating fluidised bed boilers"],[30,"2027-02-17","Lecture","III","Draughts: natural, artificial, balanced and steam jet"],[31,"2027-02-18","Lecture","III","Simple problems on draught: chimney height, draught pressure and water-column head"],[32,"2027-02-19","Lecture","III","Superheaters, economisers and air-heaters: functions and placement"],[33,"2027-02-22","Lecture","III","Deaerators, feed heaters, air ejectors, feed pumps, injectors and feed water control"],[34,"2027-02-23","Lecture","III","Condensers: jet and surface types; simple condenser problems"],[35,"2027-02-24","Lecture","III","Cooling towers; unit review"],[36,"2027-03-02","Slip test","III","Slip Test 3: fundamentals of Unit III (independent 45-minute period, 20 marks)"],[37,"2027-02-25","Lecture","IV","Golden Circle opener (Why nuclear?); nuclear power plant layout; basics of nuclear fuels (fissile and fertile)"],[38,"2027-02-26","Lecture","IV","Fission: energy release and fission products"],[39,"2027-02-27","Lecture","IV","Chain reaction: multiplication factor; critical, subcritical and supercritical states"],[40,"2027-03-01","Lecture","IV","Supporting basics (for examination, beyond the syllabus text): moderator, coolant, control rods and shielding"],[41,"2027-03-03","Lecture","IV","Reactor classification overview; pressurised water reactor (PWR)"],[42,"2027-03-04","Lecture","IV","Boiling water reactor (BWR); PWR versus BWR (first half of Unit IV ends)"],[43,"2027-03-05","Unit test","Unit Test 1","Unit Test 1 (50 marks) – period 1 of 2 (two separate dates, one period each): Unit III and first half of Unit IV (lectures IV.1 to IV.6)"],[44,"2027-03-09","Unit test","Unit Test 1","Unit Test 1 (50 marks) – period 2 of 2 (two separate dates, one period each): Unit III and first half of Unit IV (lectures IV.1 to IV.6)"],[45,"2027-03-08","Lecture","IV","Homogeneous reactors and gas-cooled reactors"],[46,"2027-03-11","Lecture","IV","Breeding (breeder) reactors and metal-cooled reactors"],[47,"2027-03-12","Lecture","IV","Reactor comparison and unit review; community perception of nuclear power"],[48,"2027-03-16","Slip test","IV","Slip Test 4: fundamentals of Unit IV (independent 45-minute period, 20 marks)"],[49,"2027-03-13","Lecture","V","Golden Circle opener (Why does power cost what it does?); economics of power generation; actual load curves and load duration curve"],[50,"2027-03-15","Lecture","V","Load curve terms and problems: demand, load factor, diversity, capacity and plant use factor"],[51,"2027-03-17","Lecture","V","Fixed and operating costs of a power plant"],[52,"2027-03-18","Lecture","V","Numerical on fixed and operating costs: cost per unit generated (numeric extra)"],[53,"2027-03-19","Lecture","V","Tariff methods for electrical energy"],[54,"2027-03-22","Lecture","V","Peak load and variable load operations; base-load and peak-load plants"],[55,"2027-03-23","Lecture","V","Selection of generation type and general equipment"],[56,"2027-03-24","Lecture","V","Introduction to safety aspects in power plants"],[57,"2027-03-25","Lecture","V","Environmental impacts and impact assessment for a thermal power plant"],[58,"2027-03-29","Lecture","V","Techno-economics of a solar thermal power plant (Reference 4); course wrap-up"],[59,"2027-03-30","Slip test","V","Slip Test 5: fundamentals of Unit V (independent 45-minute period, 20 marks)"],[60,"2027-04-01","Unit test","Unit Test 2","Unit Test 2 (50 marks) – period 1 of 2 (two separate dates, one period each): second half of Unit IV (lectures IV.7 to IV.9) and Unit V"],[61,"2027-04-06","Unit test","Unit Test 2","Unit Test 2 (50 marks) – period 2 of 2 (two separate dates, one period each): second half of Unit IV (lectures IV.7 to IV.9) and Unit V"],[62,"2027-04-08","Support","Support","Support 1: Unit Test 2 script discussion and Slip Test 5 feedback; consolidated doubt bank (Units IV–V)"],[63,"2027-03-31","Support","Support","Support 2: IAT 2 preparation 1 – Units I–II recall and flashcards"],[64,"2027-04-02","Support","Support","Support 3: IAT 2 preparation 2 – Unit III draught and condenser problems"],[65,"2027-04-05","Support","Support","Support 4: IAT 2 preparation 3 – Units IV–V diagrams, load-curve and cost problems"],[66,"2027-04-09","Support","Support","Support 5: IAT 2 preparation 4 – answer-writing workshop (ladder: diagram, keywords, sentences, paragraph)"],[67,"2027-04-12","Support","Support","Support 6: IAT 2 preparation 5 – timed mock paper"],[68,"2027-04-13","Support","Support","Support 7: mock paper review"],[69,"2027-04-15","Support","Support","Support 8: verified AI doubt-clearing session"],[70,"2027-04-16","Support","Support","Support 9: IAT 2 preparation 6 – mixed problem clinic across Units III–V"],[71,"2027-04-20","Support","Support","Support 10: IAT 2 script review and remedial (CA-II window closes today)"],[72,"2027-04-21","Support","Support","Support 11: study and practice 1 – Units I–II oral recall and 2-mark drill"],[73,"2027-04-22","Support","Support","Support 12: study and practice 2 – Unit III problems and diagrams"],[74,"2027-04-23","Support","Support","Support 13: study and practice 3 – Units IV–V maps and calculations"],[75,"2027-04-26","Support","Support","Support 14: study and practice 4 – answer-writing workshop"],[76,"2027-04-27","Support","Support","Support 15: study and practice 5 – timed model paper"],[77,"2027-04-28","Support","Support","Support 16: study and practice 6 – model paper review"],[78,"2027-04-29","Support","Support","Support 17: study and practice 7 – verified AI doubt-clearing session"],[79,"2027-04-30","Support","Support","Course closure: exit feedback and CO self-assessment (last working day)"]];   // [session no., date, type, unit, topic] from the course work plan v3
var ATT = {TAB: 'Attendance', OLD: 'Old attendance list', FIRST: 5, LAST: 74, SCOL: 8};

function buildSessions_() {
  var out = [], maxNo = 0;
  SESS.forEach(function (s) {
    // ISO text such as 2026-12-21: Google Sheets reads it as a date in the Sheet's own time zone
    out.push({no: s[0], date: s[1], type: s[2], unit: s[3], topic: s[4], counts: s[2] === 'Support' ? 'No' : 'Yes'});
    if (s[0] > maxNo) maxNo = s[0];
  });
  var no = maxNo;
  [['IAT 1', 'I-II'], ['IAT 2', 'I-V']].forEach(function (t) {
    for (var k = 1; k <= 4; k++) out.push({no: ++no, date: '', type: t[0], unit: t[1], topic: t[0] + ': period ' + k + ' of 4 (set the date)', counts: 'Yes'});
  });
  for (var e = 1; e <= 10; e++) out.push({no: ++no, date: '', type: 'Extra', unit: '', topic: 'Additional period ' + e + ' (optional)', counts: 'Yes'});
  return out;
}

function colLetter_(n) {
  var s = '';
  while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); }
  return s;
}

function setupAttendance() {
  var ui = SpreadsheetApp.getUi(), ss = SpreadsheetApp.getActiveSpreadsheet();
  var cl = ss.getSheetByName('Class Log');
  if (!cl || !ss.getSheetByName(TAB.ROSTER) || !ss.getSheetByName(TAB.CA)) { ui.alert('The Class Log, Roster and CA Portal tabs must exist.'); return; }
  if (String(cl.getRange('A5').getValue()).trim() !== '') {
    var r = ui.alert('Sessions already set up',
      'Running this again replaces the sessions, dates and periods in the Class Log and clears the Attendance grid. Continue?', ui.ButtonSet.YES_NO);
    if (r !== ui.Button.YES) return;
  }
  var list = buildSessions_();
  writeClassLog_(cl, list);
  buildGrid_(ss, list.length, list);
  rewire_(ss, list.length);
  ui.alert('Done.\n\n' + list.length + ' sessions are in the Class Log (the Class Log date and period follow the Attendance sheet).\n' +
    'The Attendance tab lists every Roster student. Pick the date and period above each session column, click the column and use CME392 > Attendance: mark all present in this column.');
}

function writeClassLog_(cl, list) {
  var n = list.length, last = 4 + n;
  cl.getRange('A5:I105').clearContent();
  cl.getRange('G4:I4').setValues([['Period (1-8)', 'Type', 'Counts for attendance']]);
  cl.getRange('F4').copyTo(cl.getRange('G4:I4'), SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false);
  var rows = list.map(function (s) { return [s.no, '', s.unit, s.topic, 'Planned', '', '', s.type, s.counts]; });
  var lc = colLetter_(ATT.SCOL + n - 1);
  cl.getRange(5, 1, n, 9).setValues(rows);
  cl.getRange(5, 2, n, 1).setNumberFormat('dd-mmm-yyyy ddd');
  cl.getRange(5, 5, 101, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Planned', 'Delivered', 'Missed', 'Rescheduled', 'Holiday'], true).build());
  cl.getRange(5, 7, 101, 1).clearDataValidations();
  cl.getRange(5, 2, n, 1).setFormula("=IF(INDEX(Attendance!$H$2:$" + lc + "$2,ROW()-4)=\"\",\"\",INDEX(Attendance!$H$2:$" + lc + "$2,ROW()-4))");
  cl.getRange(5, 7, n, 1).setFormula("=IF(INDEX(Attendance!$H$1:$" + lc + "$1,ROW()-4)=\"\",\"\",INDEX(Attendance!$H$1:$" + lc + "$1,ROW()-4))");
  cl.getRange(5, 9, 101, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Yes', 'No'], true).build());
  cl.getRange(5, 2, 101, 1).setFontColor('#666666');
  cl.getRange(5, 5, 101, 1).setFontColor('#0000ff');
  cl.getRange(5, 7, 101, 1).setFontColor('#666666');
  cl.getRange(5, 9, 101, 1).setFontColor('#0000ff');
  cl.getRange('A2').setValue('One row per planned or held session. Date and period are set in the Attendance tab (pick them above each session column) and shown here. Blue cells are editable: set Status and Counts for attendance. Support sessions are No. IAT and extra rows have no date until you pick one in the Attendance tab.');
}

function buildGrid_(ss, n, list) {
  var old = ss.getSheetByName('Attendance Log');
  if (old) { old.setName(ATT.OLD); old.hideSheet(); }
  var sh = ss.getSheetByName(ATT.TAB);
  if (sh) { sh.clear(); sh.clearConditionalFormatRules(); } else sh = ss.insertSheet(ATT.TAB, 3);
  var lastCol = ATT.SCOL + n - 1, lc = colLetter_(lastCol), f = ATT.FIRST, l = ATT.LAST;
  if (sh.getMaxColumns() < lastCol) sh.insertColumnsAfter(sh.getMaxColumns(), lastCol - sh.getMaxColumns());
  sh.getRange('A1').setValue('Attendance').setFontSize(16).setFontWeight('bold');
  sh.getRange('A2').setValue('Pick the date and period above each column. Then mark P, A or OD. ');
  sh.getRange('B3').setValue('Session counted (1 = yes; type 0 to exclude)').setFontColor('#666666');
  var hdr = ['Register number', 'Name', 'Sessions counted', 'Present (P + OD)', 'Attendance %', 'Unmarked', 'Flag'];
  sh.getRange(4, 1, 1, 7).setValues([hdr]);
  var head = [], held = [];
  for (var i = 1; i <= n; i++) {
    var r = 4 + i, c = colLetter_(ATT.SCOL + i - 1);
    head.push('=IF(\'Class Log\'!H' + r + '="","",\'Class Log\'!H' + r + ')');
    held.push('=IF(AND(\'Class Log\'!I' + r + '="Yes",' + c + '$2<>"",' + c + '$2<=TODAY(),OR(\'Class Log\'!E' + r + '="Planned",\'Class Log\'!E' + r + '="Delivered")),1,0)');
  }
  sh.getRange(4, ATT.SCOL, 1, n).setFormulas([head]);
  // Date (calendar picker) in row 2 and period (dropdown 1 to 8) in row 1, above every session column
  sh.getRange('G1').setValue('Period (1-8) \u25b8'); sh.getRange('G2').setValue('Date (calendar) \u25b8');
  // whole-day serial numbers: no time of day and no time-zone shift
  var dv = list.map(function (x) { var p = x.date.split('-'); return x.date ? Math.round((Date.UTC(+p[0], +p[1] - 1, +p[2]) - Date.UTC(1899, 11, 30)) / 86400000) : ''; });
  var dr = sh.getRange(2, ATT.SCOL, 1, n);
  dr.setValues([dv]).setNumberFormat('dd-mmm ddd').setDataValidation(SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(false).setHelpText('Double-click to pick the date from the calendar').build());
  var pr = sh.getRange(1, ATT.SCOL, 1, n);
  pr.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['1', '2', '3', '4', '5', '6', '7', '8'], true).setAllowInvalid(false).setHelpText('Timetable period of the day, 1 to 8').build());
  sh.getRange(1, ATT.SCOL, 2, n).setFontColor('#0000ff').setFontWeight('bold').setHorizontalAlignment('center').setWrap(true);
  sh.getRange(3, ATT.SCOL, 1, n).setFormulas([held]).setFontColor('#666666').setHorizontalAlignment('center');
  var S = colLetter_(ATT.SCOL), rows = [];
  for (var k = f; k <= l; k++) {
    var rg = S + k + ':' + lc + k;
    rows.push([
      '=IF(Roster!A' + k + '="","",Roster!A' + k + ')',
      '=IF(Roster!A' + k + '="","",Roster!B' + k + ')',
      '=IF($A' + k + '="","",SUM($' + S + '$3:$' + lc + '$3))',
      '=IF($A' + k + '="","",SUMPRODUCT($' + S + '$3:$' + lc + '$3*((' + rg + '="P")+(' + rg + '="OD"))))',
      '=IF(OR($A' + k + '="",N($C' + k + ')=0),"",$D' + k + '/$C' + k + ')',
      '=IF($A' + k + '="","",SUMPRODUCT($' + S + '$3:$' + lc + '$3*(' + rg + '="")))',
      '=IF($E' + k + '="","",IF($E' + k + '<Settings!$B$12,"Below minimum","OK"))'
    ]);
  }
  sh.getRange(f, 1, l - f + 1, 7).setFormulas(rows);
  sh.getRange(f, 5, l - f + 1, 1).setNumberFormat('0%');
  var grid = sh.getRange(f, ATT.SCOL, l - f + 1, n);
  grid.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['P', 'A', 'OD'], true).build());
  grid.setHorizontalAlignment('center').setFontColor('#0000ff');
  var hr = sh.getRange(4, 1, 1, lastCol);
  hr.setBackground('#1f4e79').setFontColor('#ffffff').setFontWeight('bold').setWrap(true).setHorizontalAlignment('center').setVerticalAlignment('middle');
  sh.setRowHeight(4, 64);
  sh.setFrozenRows(4); sh.setFrozenColumns(2);
  sh.setColumnWidth(1, 120); sh.setColumnWidth(2, 170);
  for (var w = 3; w <= 7; w++) sh.setColumnWidth(w, 82);
  sh.setColumnWidths(ATT.SCOL, n, 58);
  var rules = [
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('A').setBackground('#f4c7c3').setRanges([grid]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('OD').setBackground('#fff2cc').setRanges([grid]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=AND(' + S + '$2<>"",' + S + '$1<>"",COUNTIFS($' + S + '$2:$' + lc + '$2,' + S + '$2,$' + S + '$1:$' + lc + '$1,' + S + '$1)>1)').setBackground('#f4cccc').setRanges([sh.getRange(1, ATT.SCOL, 2, n)]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo('Below minimum').setFontColor('#b00020').setBold(true).setRanges([sh.getRange(f, 7, l - f + 1, 1)]).build()
  ];
  sh.setConditionalFormatRules(rules);
  sh.activate();
}

/** CA Portal attendance and the Dashboard session count now read the new grid. */
function rewire_(ss, n) {
  var ca = ss.getSheetByName(TAB.CA), f = [];
  for (var k = ATT.FIRST; k <= ATT.LAST; k++) f.push(['=IF($A' + k + '="","",IFERROR(Attendance!E' + k + ',""))']);
  ca.getRange(ATT.FIRST, 13, ATT.LAST - ATT.FIRST + 1, 1).setFormulas(f);
  var db = ss.getSheetByName('Dashboard');
  if (db) {
    var a = db.getRange(1, 1, db.getLastRow(), 1).getValues();
    for (var i = 0; i < a.length; i++) if (String(a[i][0]).trim() === 'Sessions logged as delivered' || String(a[i][0]).trim() === 'Sessions with attendance recorded') {
      db.getRange(i + 1, 1).setValue('Sessions with attendance recorded');
      db.getRange(i + 1, 2).setFormula('=SUM(Attendance!' + colLetter_(ATT.SCOL) + '3:' + colLetter_(ATT.SCOL + n - 1) + '3)');
    }
  }
}

/** Fills P for every rostered student who is still blank in the clicked session column. Existing A or OD entries stay. */
function markAllPresent() {
  var ui = SpreadsheetApp.getUi(), sh = SpreadsheetApp.getActiveSheet();
  if (sh.getName() !== ATT.TAB) { ui.alert('Open the Attendance tab, click any cell in the session column, then run this again.'); return; }
  var col = sh.getActiveRange().getColumn();
  if (col < ATT.SCOL) { ui.alert('Click a cell inside a session column (column H onwards).'); return; }
  var hdr = (sh.getRange(4, col).getDisplayValue() + ' ' + sh.getRange(2, col).getDisplayValue()).trim();
  if (!hdr) { ui.alert('That column has no session. Click a column with a session heading.'); return; }
  var cnt = ATT.LAST - ATT.FIRST + 1;
  var reg = sh.getRange(ATT.FIRST, 1, cnt, 1).getValues(), cur = sh.getRange(ATT.FIRST, col, cnt, 1).getValues(), n = 0;
  for (var i = 0; i < cnt; i++) if (String(reg[i][0]) !== '' && cur[i][0] === '') { cur[i][0] = 'P'; n++; }
  sh.getRange(ATT.FIRST, col, cnt, 1).setValues(cur);
  ui.alert(n + ' student(s) marked P for ' + hdr + '.\nNow change absentees to A and on-duty students to OD.');
}
