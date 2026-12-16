/* CME392 uniform unit pages: UNIFORM(n) renders the concept map card, Period plan (Unit I), worked example, Case 1 and Reflect (Unit I).
   Data: window.UNI (uniform-data.js). Numbers in worked examples are illustrative; formulas are those already on the site. */
(function(){
var E=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var PAL=[['#c43d52','#fbe9ec'],['#2f7d46','#e6f3ea'],['#6a4c93','#efe9f6'],['#14877c','#e0f3f1'],['#c98512','#fbf0da'],['#1f3864','#e6ebf5'],['#b5651d','#f7ece0'],['#5b6f8a','#e8edf3']];
var EX={
2:{h:'Worked example: air, heating value and excess air of a coal',p:'Formulas are the standard textbook ones used in this unit (Dulong). <i>The coal analysis is illustrative, chosen to be easy to follow.</i>',
 c1:'<b>Given:</b> coal by mass: C 60 %, H 4 %, O 8 %, S 1 %, moisture 5 %.<br><b>Find:</b> stoichiometric air, gross and net calorific value.<br>1. Air = 11.5 C + 34.5 (H − O/8) + 4.31 S = 6.90 + 34.5 (0.04 − 0.01) + 0.043 = 6.90 + 1.035 + 0.043 = <b>7.98 kg air per kg coal</b>.<br>2. GCV = 33 800 C + 144 200 (H − O/8) + 9 400 S = 20 280 + 4 326 + 94 = <b>24 700 kJ/kg = 24.7 MJ/kg</b>.<br>3. NCV = GCV − 2442 (9H + W) = 24 700 − 2442 (0.36 + 0.05) = 24 700 − 1001 = <b>23 699 kJ/kg = 23.7 MJ/kg</b>.<br><b>Check:</b> NCV is lower than GCV, because the latent heat of the water vapour is not counted.',
 c2:'The flue gas analysis shows 3 % oxygen by volume. Find the excess air.',s2:'Excess air = O₂ ÷ (21 − O₂) = 3 ÷ 18 = 0.167 = <b>16.7 %</b>. Actual air = 7.98 × 1.167 = 9.31 kg per kg coal.'},
3:{h:'Worked example: natural draught of a chimney',p:'Formula: h = 353 H [1/Ta − (m + 1)/(m Tg)] mm of water, with temperatures in kelvin and m kg of air per kg of fuel. <i>The numbers are illustrative.</i>',
 c1:'<b>Given:</b> chimney height H = 60 m, outside air 30 °C (Ta = 303 K), flue gas 200 °C (Tg = 473 K), m = 18 kg air per kg fuel.<br><b>Find:</b> the draught in mm of water and in pascals.<br>1. 1/Ta = 1/303 = 0.003300.<br>2. (m + 1)/(m Tg) = 19 ÷ (18 × 473) = 0.002232.<br>3. Difference = 0.001069.<br>4. h = 353 × 60 × 0.001069 = <b>22.6 mm of water</b>.<br>5. In pascals: 22.6 × 9.81 = <b>222 Pa</b> (1 mm of water = 9.81 Pa).<br><b>Check:</b> the draught is small, a few hundred pascals, which is why a tall chimney is needed.',
 c2:'The chimney is raised to 80 m with the same temperatures. Find the new draught.',s2:'Draught is proportional to the height: 22.6 × 80 ÷ 60 = <b>30.2 mm of water</b> (about 296 Pa).'},
4:{h:'Worked example: energy from fission, in joules and in fuel',p:'Constants used in this unit: 200 MeV per fission, 1 MeV = 1.602 × 10⁻¹³ J, NA = 6.022 × 10²³ per mol, U-235 molar mass 235 g/mol. <i>200 MeV is a typical value.</i>',
 c1:'<b>Given:</b> one fission of U-235 releases 200 MeV.<br><b>Find:</b> the energy per fission, and the energy from 1 g of U-235.<br>1. Energy per fission = 200 × 1.602 × 10⁻¹³ = <b>3.204 × 10⁻¹¹ J</b>.<br>2. Atoms in 1 g = 6.022 × 10²³ ÷ 235 = 2.563 × 10²¹.<br>3. Energy = 2.563 × 10²¹ × 3.204 × 10⁻¹¹ = 8.21 × 10¹⁰ J = <b>82.1 GJ per gram</b>.<br><b>Check:</b> a gram of fuel gives about as much heat as three tonnes of coal at 27 MJ/kg, which is why nuclear fuel is so compact.',
 c2:'A reactor produces 1000 MW of thermal power. Find the mass of U-235 fissioned per day.',s2:'Fissions per second = 1000 × 10⁶ ÷ 3.204 × 10⁻¹¹ = 3.12 × 10¹⁹. Per day: × 86 400 = 2.70 × 10²⁴ fissions = 4.48 mol = 4.48 × 235 = 1052 g, about <b>1.05 kg per day</b>.'}};
var CK={2:'#2f7d46',3:'#6a4c93',4:'#14877c'};
window.UNIFORM=function(n){var U=window.UNI||{cm:{},cs:{}},$=function(i){return document.getElementById(i)};
 /* concept map card (II to IV) */
 if($('cmu')&&U.cm[n]){var gs=[];U.cm[n].forEach(function(x){if(gs.indexOf(x[1])<0)gs.push(x[1])});
  $('cmu').innerHTML=U.cm[n].map(function(x){var p=PAL[gs.indexOf(x[1])%PAL.length];return '<details class="b" style="--c:'+p[0]+';--t:'+p[1]+'"><summary style="font-weight:700;cursor:pointer">'+E(x[0])+'</summary><p>'+E(x[2])+'</p><p class="ta">'+E(x[3])+'</p></details>'}).join('')}
 /* period plan (Unit I, from the schedule) */
 if($('pp1')&&window.SCHEDULE){var L=SCHEDULE.filter(function(s){return s.u==='I'&&s.t==='Lecture'});
  $('pp1').innerHTML='<h2>Period plan: 9 periods plus 2 extra</h2><p class="note">Each period matches one session card below. Numericals and recap use the extra periods.</p><div class="tw"><table><thead><tr><th>Period</th><th>Topics (syllabus order)</th></tr></thead><tbody>'+L.map(function(s,i){return '<tr><td>P'+(i+1)+'</td><td>'+E(s.topic.replace(/ \(numeric extra\)/,''))+'</td></tr>'}).join('')+'</tbody></table></div>'}
 /* worked example (II to IV) */
 if($('exu')&&EX[n]){var e=EX[n];$('exu').innerHTML='<h2>'+e.h+'</h2><p>'+e.p+'</p><div class="card"><h3>Example 1: full solution</h3><p>'+e.c1+'</p></div><div class="card"><h3>Example 2: your turn</h3><p>'+e.c2+'</p><details><summary>Check your answer</summary><p>'+e.s2+'</p></details></div><p><a class="btn" href="apply'+n+'.html">🧩 Apply it: more problems with fresh numbers</a></p>'}
 /* Case 1 (II to IV) */
 if($('csu')&&U.cs[n]){var c=U.cs[n];$('csu').innerHTML='<h2>Case 1: '+E(c.t)+'</h2><div class="card"><div class="gc"><div class="why"><h3>Why</h3><p>'+E(c.gc.why)+'</p></div><div class="how"><h3>How</h3><p>'+E(c.gc.how)+'</p></div><div class="what"><h3>What</h3><p>'+E(c.gc.what)+'</p></div></div><p class="ta">'+E(c.ta)+'</p><p>'+E(c.story)+'</p><h3>Guiding questions</h3><ol>'+c.guide.map(function(g){return '<li>'+E(g)+'</li>'}).join('')+'</ol><h3>Reflect</h3><p>'+E(c.rq)+'</p><textarea id="rc" rows="3" style="width:100%;font:inherit" aria-label="Reflection on Case 1"></textarea><p class="note">Saved on this device as you type.</p><p><a class="btn" href="cases'+n+'.html">💬 Full case with questions and model responses</a></p></div>';
  var K='cme_rc'+n;$('rc').value=CME.rd(K,'');$('rc').oninput=function(){CME.wr(K,this.value)}}
 /* Reflect (Unit I) */
 if($('rf1')){$('rf1').innerHTML='<h2>Reflect</h2><p>Pick one type of power plant from the concept map. Say what energy it uses, how it makes electricity, and one place near you where it could work. Write one line.</p><textarea id="rf" rows="3" style="width:100%;font:inherit" aria-label="Reflection"></textarea><p class="note">Saved on this device only.</p>';
  $('rf').value=CME.rd('cme_rf1','');$('rf').oninput=function(){CME.wr('cme_rf1',this.value)}}
};
})();
