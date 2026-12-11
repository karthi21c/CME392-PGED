/* CME392 Unit II Apply it: Combustion System problems with fresh numbers (ids 9101 to 9115).
   Load AFTER apply-core.js. Formulas are standard textbook results marked Supporting in the Unit II Teacher's Pack:
   stoichiometric air = 11.5 C + 34.5 (H - O/8) + 4.31 S kg/kg; Dulong GCV = 33,800 C + 144,200 (H - O/8) + 9,400 S kJ/kg;
   NCV = GCV - 2442 (9H + W) kJ/kg; excess air = O2/(21 - O2); Deutsch eta = 1 - exp(-wA/Q). All units are SI.
   Each generator has tag: 'core', 'extension' or 'challenge'. Generators are listed in window.APPLYU2 (array of keys, in order). */
(function(){
var G=window.APPLYGEN,R=Math.random;
function pick(a){return a[Math.floor(R()*a.length)]}
function rn(a,b,s){s=s||1;return a+Math.floor(R()*Math.round((b-a)/s+1))*s}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(R()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function f(v,d){return (+v).toFixed(d==null?1:d)}
function N(q,steps,formula,why,extra){var o={kind:'num',q:q,steps:steps,formula:formula,why:why};if(extra)for(var k in extra)o[k]=extra[k];return o}
var LH=2442;
function air(c){return 11.5*c.C+34.5*(c.H-c.O/8)+4.31*c.S}
function gcv(c){return 33800*c.C+144200*(c.H-c.O/8)+9400*c.S}
function coal(){var C=rn(380,600,5)/1000,H=rn(25,45)/1000,O=rn(60,120,5)/1000,S=rn(3,15)/1000,W=rn(40,120,5)/1000,N_=.012,A=1-C-H-O-S-W-N_;
 return{C:C,H:H,O:O,S:S,W:W,N:N_,A:A}}
function cstr(c){return 'C '+f(c.C*100,1)+' %, H '+f(c.H*100,2)+' %, O '+f(c.O*100,2)+' %, S '+f(c.S*100,2)+' %, moisture '+f(c.W*100,1)+' %, ash '+f(c.A*100,2)+' % (all by mass)'}
function reg(key,id,tag,t,make){G[key]={id:id,lvl:3,tag:tag,t:t,make:make};LIST.push(key)}
var LIST=[];window.APPLYU2=LIST;

/* ---- core ---- */
reg('U-ncv',9101,'core','A1 · Net from gross',function(){
 var g=rn(17000,26000,500),H=rn(30,60)/1000,W=rn(50,120,5)/1000,wat=9*H+W,loss=wat*LH,n=g-loss;
 return N('A fuel has GCV '+g.toLocaleString('en-US')+' kJ/kg, '+f(H*100,1)+' % hydrogen and '+f(W*100,1)+' % moisture by mass. Take latent heat as '+LH+' kJ per kg of water. Find its NCV.',
 [{l:'Water per kg fuel',u:'kg/kg',v:wat,d:3,f:'9 × H + moisture = 9 × '+f(H,3)+' + '+f(W,3)},{l:'Latent heat lost',u:'kJ/kg',v:loss,d:0,f:'water × '+LH+' = '+f(wat,3)+' × '+LH},{l:'Net calorific value',u:'kJ/kg',v:n,d:0,f:'GCV − latent heat lost = '+g+' − '+f(loss,0)}],
 'NCV = GCV − 2442 × (9H + W)','Check: NCV must be a little below GCV (about 5 to 10 % lower here). A common slip is to forget the factor 9, because 1 kg of hydrogen makes 9 kg of water.')});
reg('U-air',9102,'core','A2 · Air for a coal',function(){
 var c=coal(),h=c.H-c.O/8,a=air(c);
 return N('A coal has '+cstr(c)+'. Find the stoichiometric air per kg of coal.',
 [{l:'Available hydrogen H − O/8',u:'kg/kg',v:h,d:4,f:f(c.H,4)+' − '+f(c.O,4)+'/8'},{l:'Stoichiometric air',u:'kg air per kg coal',v:a,d:2,f:'11.5 × '+f(c.C,4)+' + 34.5 × '+f(h,4)+' + 4.31 × '+f(c.S,4)}],
 'A = 11.5 C + 34.5 (H − O/8) + 4.31 S','Check: coal usually needs 5 to 10 kg air per kg. Use H − O/8, not H, because part of the hydrogen is already bound to the fuel oxygen.')});
reg('U-air2',9103,'core','A3 · Oil and gas compared',function(){
 var o={C:rn(83,86)/100,H:rn(110,130,5)/1000,O:.01,S:rn(5,35,5)/1000},g={C:rn(70,78)/100,H:0,O:0,S:0};g.H=.99-g.C;
 var ao=air(o),ag=air(g);
 return N('Fuel oil has C '+f(o.C*100,0)+' %, H '+f(o.H*100,1)+' %, O '+f(o.O*100,1)+' %, S '+f(o.S*100,1)+' %. Natural gas has C '+f(g.C*100,0)+' % and H '+f(g.H*100,0)+ ' % (no O or S). Find the stoichiometric air per kg for each, and how much more air the gas needs than the oil.',
 [{l:'Air for fuel oil',u:'kg/kg',v:ao,d:2,f:'11.5 × '+f(o.C,3)+' + 34.5 × ('+f(o.H,4)+' − '+f(o.O,3)+'/8) + 4.31 × '+f(o.S,3)},{l:'Air for natural gas',u:'kg/kg',v:ag,d:2,f:'11.5 × '+f(g.C,3)+' + 34.5 × '+f(g.H,3)},{l:'Extra air the gas needs',u:'kg/kg',v:ag-ao,d:2,f:f(ag,2)+' − '+f(ao,2)}],
 'A = 11.5 C + 34.5 (H − O/8) + 4.31 S','Check: gas needs more air per kg because of its high hydrogen share (34.5 kg air per kg H against 11.5 per kg C). Coal needs the least air per kg because ash and water do not burn.')});
reg('U-act',9104,'core','A4 · Air at excess',function(){
 var c=coal(),a=air(c),ex=rn(10,40,5),act=a*(1+ex/100);
 return N('The coal with '+cstr(c)+' is burned with '+ex+' % excess air. Find the stoichiometric air, the actual air per kg of coal, and the air needed for 1 tonne of coal.',
 [{l:'Stoichiometric air',u:'kg/kg',v:a,d:3,f:'11.5 C + 34.5 (H − O/8) + 4.31 S'},{l:'Actual air',u:'kg/kg',v:act,d:3,f:f(a,3)+' × (1 + '+ex+'/100)'},{l:'Air for 1 tonne of coal',u:'tonne',v:act,d:2,f:'actual air in kg per kg equals tonnes per tonne = '+f(act,3)}],
 'Actual air = (1 + excess fraction) × stoichiometric air','Check: excess is added to the air, not to the coal mass. 1 kg per kg is the same number as 1 tonne per tonne.')});
reg('U-co',9105,'core','A5 · Cost of carbon monoxide',function(){
 var c=coal(),G_=gcv(c),sh=rn(1,5),cco=c.C*sh/100,lp=23670,loss=cco*lp,pc=loss/G_*100;
 return N('In the coal with '+cstr(c)+', '+sh+' % of the carbon burns only to CO. Use 33.85 MJ/kg C for CO₂ and 10.17 MJ/kg C for CO. The Dulong GCV of this coal is '+f(G_,0)+' kJ/kg. Find the heat lost per kg of coal and as a share of the GCV.',
 [{l:'Carbon burnt to CO',u:'kg/kg coal',v:cco,d:5,f:f(c.C,4)+' × '+sh+'/100'},{l:'Loss per kg carbon',u:'kJ/kg C',v:lp,d:0,f:'33.85 − 10.17 ≈ 23.67 MJ (from 5654 kcal)'},{l:'Heat lost',u:'kJ/kg coal',v:loss,d:1,f:f(cco,5)+' × 23,670'},{l:'Share of GCV',u:'%',v:pc,d:2,f:f(loss,1)+' ÷ '+f(G_,0)+' × 100'}],
 'Loss = carbon to CO × (33.85 − 10.17) MJ/kg C','Check: the loss is the heat not released, 23.67 MJ per kg of carbon. Using 10.17 as the loss is the common slip; that is the heat released.',{tol:.03})});
reg('U-ea',9106,'core','Excess air from oxygen',function(){
 var o=rn(20,60)/10,ea=o/(21-o)*100;
 return N('A flue gas analysis shows '+f(o,1)+' % oxygen by volume (dry). Assuming complete combustion, find the excess air.',
 [{l:'Excess air',u:'%',v:ea,d:1,f:f(o,1)+' ÷ (21 − '+f(o,1)+') × 100'}],
 'Excess air = O₂ ÷ (21 − O₂)','Check: 21 is the oxygen percentage of air. The oxygen reading alone is not the excess air.',{tol:.03})});

/* ---- extension ---- */
reg('U-dul',9107,'extension','B1 · Dulong GCV and NCV',function(){
 var c=coal(),h=c.H-c.O/8,tc=33800*c.C,th=144200*h,ts=9400*c.S,g=tc+th+ts,w=9*c.H+c.W,n=g-LH*w;
 return N('Use the Dulong relation for the coal with '+cstr(c)+'. Find the GCV and the NCV. Water = 9H + moisture; latent heat '+LH+' kJ/kg.',
 [{l:'Carbon term',u:'kJ/kg',v:tc,d:0,f:'33,800 × '+f(c.C,4)},{l:'Hydrogen term',u:'kJ/kg',v:th,d:0,f:'144,200 × ('+f(c.H,4)+' − '+f(c.O,4)+'/8)'},{l:'Sulphur term',u:'kJ/kg',v:ts,d:1,f:'9,400 × '+f(c.S,4)},{l:'GCV',u:'kJ/kg',v:g,d:0,f:'sum of the three terms'},{l:'Water formed and present',u:'kg/kg',v:w,d:3,f:'9 × '+f(c.H,4)+' + '+f(c.W,3)},{l:'NCV',u:'kJ/kg',v:n,d:0,f:f(g,0)+' − '+LH+' × '+f(w,3)}],
 'GCV = 33,800 C + 144,200 (H − O/8) + 9,400 S;  NCV = GCV − 2442 (9H + W)','Check: high-ash Indian coal gives a GCV well below the 29.3 to 33.5 MJ/kg of good coal. Ash and water add no heat.',{tol:.03})});
reg('U-500',9108,'extension','B2 · Coal rate of a unit',function(){
 var c=coal(),G_=gcv(c),MW=pick([200,250,300,400,500,600,660]),e=rn(34,42),q=MW/(e/100),kgs=q*1000/G_,th=kgs*3.6,nm=rn(4,6),pm=th/nm;
 return N('A '+MW+' MW unit has an overall thermal efficiency of '+e+' % (illustrative). It burns coal with Dulong GCV '+f(G_,0)+' kJ/kg. Find the heat input, the coal rate in kg/s and t/h, and the load per mill if '+nm+' mills run.',
 [{l:'Heat input',u:'MW',v:q,d:1,f:MW+' ÷ '+f(e/100,2)},{l:'Coal rate',u:'kg/s',v:kgs,d:1,f:f(q,1)+' MW = '+f(q*1000,0)+' kW ÷ '+f(G_,0)+' kJ/kg'},{l:'Coal rate',u:'t/h',v:th,d:1,f:f(kgs,1)+' × 3.6'},{l:'Load per mill',u:'t/h',v:pm,d:1,f:f(th,1)+' ÷ '+nm}],
 'Coal rate = (MW ÷ efficiency) × 1000 ÷ GCV','Check: 1 MW = 1000 kW = 1000 kJ/s. Convert MW to kW before dividing by kJ/kg.',{tol:.02})});
reg('U-ash',9109,'extension','B3 · Ash tonnage',function(){
 var rate=rn(150,350,10),ash=rn(30,42)/100,fly=rn(75,85,5),eta=pick([98,98.5,99,99.5]),day=rate*24,a=day*ash,fl=a*fly/100,ch=fl*(1-eta/100);
 return N('A boiler burns '+rate+' t/h of coal containing '+f(ash*100,0)+' % ash. Of the ash, '+fly+' % is fly ash (illustrative) and the rest is bottom ash. The ESP collects '+f(eta,1)+' % of the fly ash. Find the ash per day and the fly ash reaching the chimney per day.',
 [{l:'Coal per day',u:'t/day',v:day,d:0,f:rate+' × 24'},{l:'Ash per day',u:'t/day',v:a,d:0,f:f(day,0)+' × '+f(ash,2)},{l:'Fly ash per day',u:'t/day',v:fl,d:0,f:f(a,0)+' × '+fly+'/100'},{l:'Fly ash to the chimney',u:'t/day',v:ch,d:2,f:f(fl,0)+' × (1 − '+f(eta/100,3)+')'}],
 'Chimney dust = fly ash × (1 − ESP efficiency)','Check: apply the ESP efficiency to the fly ash only, not to the total ash. Bottom ash never goes to the ESP.',{tol:.03})});
reg('U-esp',9110,'extension','B4 · ESP with Deutsch',function(){
 var w=rn(6,12)/100,A=rn(3000,6000,500),Q=rn(80,150,10),t=pick([99,99.5,99.7]),x=w*A/Q,e1=(1-Math.exp(-x))*100,e2=(1-Math.exp(-2*x))*100,Ar=-Math.log(1-t/100)*Q/w;
 return N('An ESP has migration velocity w = '+f(w,2)+' m/s, collecting area A = '+A+' m² and gas flow Q = '+Q+' m³/s (illustrative). Find (a) the efficiency, (b) the efficiency if the flow halves, and (c) the area needed for '+f(t,1)+' % at the original flow.',
 [{l:'wA/Q',u:'',v:x,d:3,f:f(w,2)+' × '+A+' ÷ '+Q},{l:'(a) Efficiency',u:'%',v:e1,d:2,f:'1 − exp(−'+f(x,3)+')'},{l:'(b) Efficiency, flow halved',u:'%',v:e2,d:2,f:'1 − exp(−'+f(2*x,3)+')'},{l:'(c) Area for '+f(t,1)+' %',u:'m²',v:Ar,d:0,f:'−ln(1 − '+f(t/100,3)+') × '+Q+' ÷ '+f(w,2)}],
 'η = 1 − exp(−wA/Q);  A = −ln(1 − η) × Q ÷ w','Check: halving the flow doubles wA/Q, so the efficiency rises but cannot reach 100 %. The relation is exponential, so doubling the area does not double the efficiency.',{tol:.02})});

/* ---- challenge ---- */
reg('U-mill',9111,'challenge','C1 · Mills for a boiler',function(){
 var d=rn(110,260,10),r=rn(40,70,5),run=Math.ceil(d/r-1e-9),tot=run+1,ld=d/run/r*100;
 return N('A boiler needs '+d+' t/h of coal at full load. Each mill delivers '+r+' t/h at its rated capacity. Decide how many mills must run, how many to install with one standby mill, and the load on each running mill as a percentage of its rating.',
 [{l:'Mills that must run',u:'mills',v:run,d:0,f:'round '+f(d/r,2)+' UP to the next whole number'},{l:'Mills to install (one standby)',u:'mills',v:tot,d:0,f:run+' + 1'},{l:'Load per running mill',u:'% of rating',v:ld,d:1,f:f(d,0)+' ÷ '+run+' ÷ '+r+' × 100'}],
 'Mills running = demand ÷ rating, rounded up','Check: never round down; 2.5 mills means three must run. Unit or bin system: the unit system is simpler for a steady coal supply, the bin system rides through a mill outage but adds a cyclone, bunker and explosion precautions. Give the reason tied to the plant.',{tol:.02})});
var MFT=[['Drum level very low','t','Drum level very high or very low is an MFT condition.'],['One of two FD fans stopped, the other running','n','The MFT is on all FD fans stopped; one running fan does not trip it.'],['Total air flow has fallen to 25 %','t','Total air flow below 30 % is an MFT condition.'],['A soot blower is not retracted before the purge','p','Soot blowers retracted is a purge permissive: it blocks the purge, it is not a trip.'],['Both manual MFT buttons pressed together','t','Pressing the two buttons together is the manual MFT.'],['Both scanner air fans lost','t','Loss of both scanner air fans is an MFT condition.'],['All ID fans stopped','t','Loss of all ID fans removes furnace draft control and is an MFT condition.'],['All flame lost in the furnace','t','Loss of flame is an MFT condition.'],['One of two ID fans stopped, the other running','n','The MFT is on all ID fans stopped; one running fan does not trip it.']];
reg('U-mft',9112,'challenge','C2 · Reading the MFT logic',function(){
 var L=shuf(MFT).slice(0,5),O=['Trips the MFT','Blocks the purge only','Neither'],K={t:0,p:1,n:2};
 return{kind:'whatif',q:'Decide for each plant state whether it trips the MFT, only blocks the purge, or does neither. Use the two lists in your FSSS note: MFT conditions and purge permissives.',preds:L.map(function(x){return{l:x[0],opts:O,ans:K[x[1]]}}),
  test:'<ul>'+L.map(function(x){return '<li><b>'+x[0]+':</b> '+O[K[x[1]]]+'. '+x[2]+'</li>'}).join('')+'</ul>',
  hint:'A missing permissive stops the purge from completing. An MFT condition cuts all fuel. One of two fans running is not the same as all fans stopped.',why:'Not every missing permissive is a trip. Trips are the listed MFT conditions; permissives only allow the purge to complete.'}});
reg('U-gas',9113,'challenge','C3 · Flue gas and dust loading',function(){
 var rate=rn(60,100,5),A=rn(500,600,5)/100,ex=rn(10,30,5),ash=rn(30,42)/100,fly=rn(75,85,5),eta=pick([99,99.5,99.7]),act=A*(1+ex/100),gm=act+1-ash,gf=rate*gm,dust=fly/100*ash/gm*1000,after=dust*(1-eta/100);
 return N('A boiler burns '+rate+' kg/s of coal with '+ex+' % excess air. Its stoichiometric air is '+f(A,2)+' kg per kg coal and the ash is '+f(ash*100,0)+' %, of which '+fly+' % is fly ash. Find the flue gas flow, and the dust in the gas before and after an ESP of '+f(eta,1)+' % efficiency.',
 [{l:'Actual air',u:'kg/kg coal',v:act,d:3,f:f(A,2)+' × (1 + '+ex+'/100)'},{l:'Gas per kg coal',u:'kg/kg coal',v:gm,d:3,f:'air + coal − ash = '+f(act,3)+' + 1 − '+f(ash,2)},{l:'Gas flow',u:'kg/s',v:gf,d:0,f:rate+' × '+f(gm,3)},{l:'Dust before the ESP',u:'g per kg gas',v:dust,d:1,f:f(fly/100,2)+' × '+f(ash,2)+' ÷ '+f(gm,3)+' × 1000'},{l:'Dust after the ESP',u:'g per kg gas',v:after,d:2,f:f(dust,1)+' × (1 − '+f(eta/100,3)+')'}],
 'Gas = air + coal − ash;  dust = fly ash ÷ gas','Check: ash does not leave as gas, so subtract it from the gas mass. Dust is a small fraction of the gas, in grams per kg.',{tol:.03})});

/* ---- extra concept checks ---- */
reg('U-esp2',9114,'extension','What if? ESP',function(){
 var w=rn(6,12)/100,A=rn(3000,6000,500),Q=rn(80,150,10),e=function(a,q){return 1-Math.exp(-w*a/q)},e0=e(A,Q),e1=e(A,Q/2),e2=e(2*A,Q);
 return{kind:'whatif',q:'Predict first. An ESP has w = '+f(w,2)+' m/s, A = '+A+' m² and Q = '+Q+' m³/s. What happens to the collection efficiency in each change?',preds:[
  {l:'The gas flow Q is halved',opts:['rises','falls','stays about the same'],ans:0},{l:'The collecting area A is doubled',opts:['rises','falls','stays about the same'],ans:0},{l:'When A is doubled, the efficiency',opts:['doubles','rises but does not double','falls'],ans:1}],
  test:'<table class="apt"><tr><th></th><th>η</th></tr><tr><td>Original</td><td>'+f(e0*100,2)+'%</td></tr><tr><td>Q halved</td><td>'+f(e1*100,2)+'%</td></tr><tr><td>A doubled</td><td>'+f(e2*100,2)+'%</td></tr></table>',
  hint:'Both changes double the exponent wA/Q. Look at 1 − exp(−x): it can never pass 100 %.',why:'η = 1 − exp(−wA/Q). Halving Q or doubling A doubles wA/Q, so η rises, but never doubles because it cannot exceed 100 %.'}});
reg('U-trip',9115,'challenge','Trip, or only blocked?',function(){
 var x=pick(MFT),O=['It trips the MFT (all fuel is cut)','It only blocks the purge, so firing cannot start','Nothing happens'],K={t:0,p:1,n:2};
 return{kind:'mcq',q:'The furnace safeguard system sees this: "'+x[0]+'". What does the FSSS do?',opts:O,ans:K[x[1]],hint:'Ask: is this a listed MFT condition, or a permissive needed before the purge? One of two fans running is not all fans stopped.',why:x[2]}});
})();
