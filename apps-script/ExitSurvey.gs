/**
 * End-of-course exit survey (indirect attainment) and the Read Me tab.
 * Run after the university exam. Menu: CME392 > Survey.
 * Rule agreed 18 Dec 2026: a student has "attained" a CO when they rate it 4 or 5 (Agree or Strongly agree).
 * The share of such students is turned into a level with the Settings thresholds (70 / 60 / 50 %).
 */
var SV = {RESP: 'Exit Survey Responses', AN: 'Exit Survey Analysis', RM: 'Read Me', CO_ROW: 5};
var SV_CO = [
  'CO1: I can discuss the types, layouts and working cycles of power generation equipment (Unit I)',
  'CO2: I can explain fuels, combustion and burning methods (Unit II)',
  'CO3: I can discuss boilers and the parts of a steam power plant (Unit III)',
  'CO4: I can explain nuclear fuels and reactor classification (Unit IV)',
  'CO5: I can discuss techno-economics, operating cost and safety of a power plant (Unit V)'];
var SV_UNITS = ['Unit I Introduction', 'Unit II Combustion System', 'Unit III Steam Power Plant', 'Unit IV Nuclear Power Plant', 'Unit V Techno Economics'];
var SV_TEACH = ['Clarity of explanation', 'Examples and cases', 'Slip tests and extra support sessions', 'Slides and handouts', 'Course website on mobile', 'Tamil and Thanglish support'];
var SV_SITE = ['Key answers', 'Past papers', 'Exam revision page', 'Listen (read-aloud) buttons', 'Thanglish gist', 'Practice quiz and game', 'Apply it problems', 'Animations', 'Concept map and Fill the word', 'Participation Passport', 'My journey'];
// Column order in the response sheet (1-based): A time, B register, then these blocks in order.
var SV_COLS = {co: 3, diff: 8, conf: 13, teach: 18, site: 24, prep: 35, quiz: 36, time: 37, paper: 38, miss: 39, keep: 40};

function createSurveyForm() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var form = FormApp.create('CME392 Course exit survey');
  form.setDescription('Two honest minutes about the whole course. Your answers help your faculty teach the next batch better and are used only for course improvement. There are no right or wrong answers. Be honest. ' +
    'இந்த course பற்றிய உங்கள் நேர்மையான கருத்து. சரி தவறு இல்லை.');
  form.setConfirmationMessage('Thank you. Your feedback will be used to improve the course.');
  form.addTextItem().setTitle('Register number').setRequired(true)
    .setValidation(FormApp.createTextValidation().setHelpText('Digits only').requireTextMatchesPattern('[0-9]{8,14}').build());
  var agree = ['1 Strongly disagree', '2 Disagree', '3 Not sure', '4 Agree', '5 Strongly agree'];
  form.addGridItem().setTitle('After this course, I can:').setRows(SV_CO).setColumns(agree).setRequired(true);
  form.addGridItem().setTitle('Difficulty of the exam questions by unit').setRows(SV_UNITS).setColumns(['1 Easy', '2 Medium', '3 Hard']).setRequired(true);
  form.addGridItem().setTitle('My confidence in answering, by unit').setRows(SV_UNITS).setColumns(['1 Low', '2 Medium', '3 High']).setRequired(true);
  form.addGridItem().setTitle('Teaching: rate each').setRows(SV_TEACH).setColumns(['1 Needs work', '2 Good', '3 Very good']).setRequired(true);
  form.addGridItem().setTitle('Website features: rate each you used (leave blank if you did not use it)').setRows(SV_SITE)
    .setColumns(['1 Not useful', '2 A little', '3 Useful', '4 Very useful', '5 Excellent']).setRequired(false);
  form.addScaleItem().setTitle('The website changed how I prepared (1 = not at all, 5 = a lot)').setBounds(1, 5).setRequired(true);
  form.addScaleItem().setTitle('The practice quiz matched the exam (1 = not at all, 5 = very well)').setBounds(1, 5).setRequired(true);
  form.addScaleItem().setTitle('Time was enough to finish the paper (1 = not at all, 5 = fully)').setBounds(1, 5).setRequired(true);
  form.addScaleItem().setTitle('The paper matched what I revised (1 = not at all, 5 = fully)').setBounds(1, 5).setRequired(true);
  form.addParagraphTextItem().setTitle('Which question or topic could you not answer, and why? (optional)');
  form.addParagraphTextItem().setTitle('One thing to keep or change in teaching or materials (optional)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  SpreadsheetApp.flush(); Utilities.sleep(3000);
  ss.getSheets().forEach(function (s) {
    var u = s.getFormUrl && s.getFormUrl();
    if (u && u.indexOf(form.getId()) >= 0) {
      var old = ss.getSheetByName(SV.RESP);
      if (old) old.setName(SV.RESP + ' (old ' + stamp_().replace(/[: ]/g, '') + ')');
      s.setName(SV.RESP);
    }
  });
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'refreshSurveyAnalysis') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('refreshSurveyAnalysis').forForm(form).onFormSubmit().create();
  var url = form.getPublishedUrl();
  PropertiesService.getScriptProperties().setProperty('surveyUrl', url);
  SpreadsheetApp.getUi().alert('Exit survey created. Share this link with students:\n\n' + url + '\n\nThe analysis tab updates by itself after every response. The first time, Google asks you to authorise the script.');
}

function svNum_(v) { var m = /^\s*([1-5])/.exec(String(v == null ? '' : v)); return m ? +m[1] : null; }

/** Builds the Exit Survey Analysis tab: one response per rostered register number (the latest), ratings, unit view and CO levels. */
function refreshSurveyAnalysis() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), rs = ss.getSheetByName(SV.RESP);
  var an = ss.getSheetByName(SV.AN) || ss.insertSheet(SV.AN);
  var rows = (rs && rs.getLastRow() > 1) ? rs.getRange(2, 1, rs.getLastRow() - 1, Math.max(rs.getLastColumn(), 40)).getValues() : [];
  var roster = {};
  ss.getSheetByName(TAB.ROSTER).getRange(FIRST_ROW, 1, ROSTER_LAST - FIRST_ROW + 1, 1).getValues().forEach(function (r) { var k = String(r[0]).trim(); if (k) roster[k] = 1; });
  var last = {}, raw = rows.length, off = 0;
  rows.forEach(function (r) {
    var k = String(r[1]).trim();
    if (!roster[k]) { off++; return; }
    last[k] = r;
  });
  var R = Object.keys(last).map(function (k) { return last[k]; }), n = R.length;
  function col(c) { return R.map(function (r) { return svNum_(r[c - 1]); }).filter(function (x) { return x !== null; }); }
  function mean(a) { return a.length ? a.reduce(function (s, x) { return s + x; }, 0) / a.length : ''; }
  function cnt(a, m) { var o = []; for (var i = 1; i <= m; i++) o.push(a.filter(function (x) { return x === i; }).length); return o; }
  an.clear();
  var out = [];
  out.push(['CME392 Course exit survey: analysis', '', '', '', '', '']);
  out.push(['Responses used (one per rostered register number)', n, 'Raw submissions', raw, 'Not on Roster or duplicates removed', raw - n]);
  out.push(['', '', '', '', '', '']);
  out.push(['COURSE OUTCOME', 'Statement', 'Mean (1 to 5)', 'n', 'Share rating 4 or 5', 'Indirect level (0-3)']);
  SV_CO.forEach(function (s, i) {
    var a = col(SV_COLS.co + i), share = a.length ? a.filter(function (x) { return x >= 4; }).length / a.length : '';
    out.push([s.slice(0, 3), s.slice(5), mean(a), a.length, share, '']);
  });
  out.push(['A student attains a CO when they rate it 4 or 5. The level uses the Settings thresholds. Use CME392 > Survey > Use in CO Attainment to feed CO Attainment column G.', '', '', '', '', '']);
  out.push(['', '', '', '', '', '']);
  out.push(['RATINGS', 'Group', 'Mean', 'n', '1', '2', '3', '4', '5']);
  function add(label, group, c, m) { var a = col(c); out.push([label, group, mean(a), a.length].concat(cnt(a, m))); }
  SV_UNITS.forEach(function (u, i) { add(u, 'Difficulty (1 easy, 3 hard)', SV_COLS.diff + i, 3); });
  SV_UNITS.forEach(function (u, i) { add(u, 'Confidence (1 low, 3 high)', SV_COLS.conf + i, 3); });
  SV_TEACH.forEach(function (u, i) { add(u, 'Teaching (1 to 3)', SV_COLS.teach + i, 3); });
  SV_SITE.forEach(function (u, i) { add(u, 'Website feature (1 to 5, blank = not used)', SV_COLS.site + i, 5); });
  add('The website changed how I prepared', 'Overall (1 to 5)', SV_COLS.prep, 5);
  add('The practice quiz matched the exam', 'Overall (1 to 5)', SV_COLS.quiz, 5);
  add('Time was enough to finish the paper', 'Exam (1 to 5)', SV_COLS.time, 5);
  add('The paper matched what I revised', 'Exam (1 to 5)', SV_COLS.paper, 5);
  out.push(['', '', '', '', '', '']);
  out.push(['UNIT VIEW', 'Mean difficulty (1 easy, 3 hard)', 'Mean confidence (1 low, 3 high)', 'Priority score 0 to 100']);
  SV_UNITS.forEach(function (u, i) {
    var d = mean(col(SV_COLS.diff + i)), c = mean(col(SV_COLS.conf + i));
    out.push([u, d, c, (d === '' || c === '') ? '' : Math.round(((d - 1) / 2 + (3 - c) / 2) / 2 * 100)]);
  });
  out.push(['Priority: higher means harder and less confident. Use it to plan the emphasis for the next batch.', '', '', '']);
  out.push(['', '', '', '']);
  out.push(['COMMENTS (anonymous, newest last)', '', '', '']);
  R.forEach(function (r) {
    [r[SV_COLS.miss - 1], r[SV_COLS.keep - 1]].forEach(function (t, j) { if (t) out.push([(j ? 'Keep or change: ' : 'Could not answer: ') + cleanText_(t, 400), '', '', '']); });
  });
  var w = 9;
  out = out.map(function (r) { while (r.length < w) r.push(''); return r; });
  an.getRange(1, 1, out.length, w).setValues(out);
  an.getRange(1, 1).setFontWeight('bold').setFontSize(14);
  [4, 8].forEach(function (r) { an.getRange(r, 1, 1, w).setFontWeight('bold').setBackground('#dbe5f1'); });
  an.getRange(SV.CO_ROW, 5, 5, 1).setNumberFormat('0%');
  an.getRange(SV.CO_ROW, 3, 5, 1).setNumberFormat('0.00');
  var f = [];
  for (var i = 0; i < 5; i++) {
    var r = SV.CO_ROW + i;
    f.push(['=IF(D' + r + '=0,"",IF(E' + r + '>=Settings!$B$14,3,IF(E' + r + '>=Settings!$B$15,2,IF(E' + r + '>=Settings!$B$16,1,0))))']);
  }
  an.getRange(SV.CO_ROW, 6, 5, 1).setFormulas(f).setFontWeight('bold').setBackground('#f1f6ee');
  an.setColumnWidth(1, 330); an.setColumnWidth(2, 260);
  an.getRange(3, 3, out.length, 7).setHorizontalAlignment('center');
  an.setFrozenRows(2);
}

/** One time: CO Attainment column G (Indirect level) reads the survey levels, so Final = 0.8 x direct + 0.2 x indirect. */
function useSurveyInCoAttainment() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), ui = SpreadsheetApp.getUi();
  if (!ss.getSheetByName(SV.AN)) refreshSurveyAnalysis();
  if (ui.alert('Fill CO Attainment column G from the exit survey?', "Sets G5:G9 to read 'Exit Survey Analysis'!F5:F9. Direct levels are not changed.", ui.ButtonSet.OK_CANCEL) !== ui.Button.OK) return;
  var f = [];
  for (var i = 0; i < 5; i++) f.push(["='" + SV.AN + "'!F" + (SV.CO_ROW + i)]);
  ss.getSheetByName('CO Attainment').getRange(5, 7, 5, 1).setFormulas(f);
}

/** Read Me tab (first tab): how the register and the website work. Safe to run again; it rewrites only this tab. */
function buildReadMe() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(SV.RM);
  if (!sh) sh = ss.insertSheet(SV.RM, 0); else sh.clear();
  var P = [
    ['Purpose', 'One register for CME392 Power Generation Equipment Design: attendance, classroom record, slip tests, assignments, continuous assessment and CO attainment, with the data coming from the course website. Keep it in Google Sheets so the Apps Script can do the routine work.'],
    ['Step 1: Roster', 'Enter the register number and name of each student on the Roster tab (rows 5 to 74). The Team column holds the mixed-ability teams. Other tabs fill themselves from the Roster. Students who are not on the Roster cannot send data from the website.'],
    ['Step 2: Settings', 'Check the blue values on Settings: slip test cap rules, CA weights, attendance limit, CO thresholds, direct and indirect weights and the class code. Unit test maximum (50 each) is still an assumption: confirm or change it.'],
    ['Step 3: Script', 'Extensions > Apps Script. Paste Code.gs, Setup.gs, Analytics.gs, Attendance.gs, Teams.gs, Ask.gs, ExitForm.gs, Passport.gs and ExitSurvey.gs. Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone). Put the web app URL in site-config.js. After every change: save, reload the Sheet and run CME392 > 2. Check setup.'],
    ['Step 4: Website', 'Students type their register number and the class code once on the website. Their register number is seen only here. Classmates see only a nickname on the leaderboard.'],
    ['Daily: attendance', 'Attendance tab: pick the date and period above each session column, then CME392 > Attendance: mark all present in this column, and change absentees to A and on-duty to OD. A session counts once its date arrives. Class Log follows the Attendance tab.'],
    ['Daily: exit tickets and questions', 'Exit Tickets fill from the website (or from the optional Google Form). Read the muddiest points before the next class. Questions students could not find in the FAQ arrive on the Not Answered tab: answer them in class and add useful ones to the FAQ.'],
    ['Slip tests', 'Enter slip test marks out of 20 on Slip Tests (C to G). Type A for absent. The cap on the matching assignment appears in H to L: absent 14, below 10 of 20 gives 15, otherwise 16.'],
    ['Assignments and the Participation Passport', 'Each assignment is out of 16 and the digital Passport gives up to 16 marks for taking part (exit tickets 4, quizzes 3, Apply it 3, key answers 3, concept map Fill the word 2, case reflection 1). Enter paper marks in Assignments C to G for students who could not use the website. The final mark is the higher of the two, then the slip test cap. CME392 > Passport > Refresh every hour keeps the Passport tab current.'],
    ['CA Portal', 'CA-I = 0.6 x IAT 1 + A1 + A2 + half of A3. CA-II = 0.6 x the better of (UT1 + UT2) and IAT 2 + half of A3 + A4 + A5. Both are out of 100. Enter test marks on the Tests tab.'],
    ['Quiz Log, leaderboard and teams', 'Every quiz result a student sends is one row on Quiz Log. The class leaderboard shows nicknames only. Team points are the average of all members, with a bonus when every member has played.'],
    ['After the exam: exit survey', 'CME392 > Survey > Create exit survey form. Share the link right after the exam. The Exit Survey Analysis tab updates by itself. A student attains a CO when they rate it 4 or 5. Then use CME392 > Survey > Use in CO Attainment (one time) to feed column G of CO Attainment.'],
    ['CO attainment', 'Direct attainment comes from the five slip tests (one per CO). The indirect level comes from the exit survey. Final = 0.8 x direct + 0.2 x indirect. Levels 3, 2, 1 need 70, 60 and 50 percent of students to attain.'],
    ['Colour code', 'Blue text = input. Do not type over formula cells. Rows 1 to 4 on the log tabs are title, note, example and header; data starts on row 5.'],
    ['Assumptions confirmed on 17 Dec 2026', 'CA pass mark 50; minimum attendance 75 percent; a CO is attained on a slip test at 60 percent of the maximum; direct 80 : indirect 20; Level 3, 2, 1 at 70, 60, 50 percent of students. Dates of slip tests and tests are tentative until the timetable is fixed.'],
    ['Privacy', 'The Roster, logs and survey contain student data. Keep the Sheet private to you and the department. The website sends data only when the student chooses to, and never sends names.']];
  sh.getRange(1, 1).setValue('READ ME: HOW THIS REGISTER WORKS').setFontWeight('bold').setFontSize(16);
  sh.getRange(2, 1).setValue('CME392 Power Generation Equipment Design | B.E. Mechanical Engineering, Semester VI | A.Y. 2026-2027 | Continuous Assessment Register');
  sh.getRange(4, 1, P.length, 2).setValues(P);
  sh.getRange(4, 1, P.length, 1).setFontWeight('bold').setVerticalAlignment('top').setBackground('#dbe5f1');
  sh.getRange(4, 2, P.length, 1).setWrap(true).setVerticalAlignment('top');
  sh.setColumnWidth(1, 220); sh.setColumnWidth(2, 760);
  sh.setTabColor('#1f3864');
}
