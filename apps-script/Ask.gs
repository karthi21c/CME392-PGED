/**
 * "Ask the class" (ask.html): stores a question that the FAQ could not answer.
 * Only the question text and the time are stored. The register number and class code are checked in doPost
 * (so only rostered students can send) but are NOT written to this tab.
 * Paste this file into the Apps Script project, add the one "ask" line to doPost in Code.gs, then Deploy > Manage deployments > New version.
 */
function saveAsk_(ss, p) {
  var q = cleanText_(p.q, 300);
  if (!q) return {ok: false, error: 'empty'};
  var sh = ensureTab_(ss, 'Not Answered', ['Timestamp', 'Question', 'Added to FAQ? (Y/N)']);
  sh.appendRow([stamp_(), plain_(q)]);
  return {ok: true};
}
