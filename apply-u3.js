/* CME392 Unit III Apply it: Steam Power Plant problems with fresh numbers (ids 9201 to 9213).
   Load AFTER apply-core.js. Only the simple problems named in the syllabus (draught, condensers) plus the boiler and heat-recovery basics.
   Natural draught: h = 353 H [1/Ta - (m+1)/(m Tg)] mm of water (T in K; 1 mm w.g. = 9.81 Pa); gas density = 353 (m+1)/(m Tg) kg/m3.
   Condenser: Q = m hfg; LMTD counter flow; A = Q/(U LMTD) with U in kW/m2K; jet: mw/ms = (hs - cp t2)/(cp (t2 - t1)).
   Saturation values from IAPWS-IF97 (verify against the prescribed steam table). All units are SI. */
(function(){
var G=window.APPLYGEN,R=Math.random;
function pick(a){return a[Math.floor(R()*a.length)]}
function rn(a,b,s){s=s||1;return a+Math.floor(R()*Math.round((b-a)/s+1))*s}
function f(v,d){return (+v).toFixed(d==null?1:d)}
function N(q,steps,formula,why,extra){var o={kind:'num',q:q,steps:steps,formula:formula,why:why};if(extra)for(var k in extra)o[k]=extra[k];return o}
var SAT={0.05:[32.9,137.8,2423],0.08:[41.5,173.9,2402],0.10:[45.8,191.8,2392],0.12:[49.4,206.9,2383]},PV={30:31.9,32:35.7,34:39.9,36:44.6,38:49.7,40:55.4,42:61.6};
function hw(H,Ta,Tg,m){return 353*H*(1/Ta-(m+1)/(m*Tg))}
function reg(key,id,tag,t,make){G[key]={id:id,lvl:3,tag:tag,t:t,make:make};LIST.push(key)}
var LIST=[];window.APPLYU3=LIST;
function fl(){var m=rn(14,22),tg=rn(220,320,10),ta=rn(20,35,5),H=rn(30,80,5);return{m:m,tg:tg,ta:ta,H:H,Tg:tg+273,Ta:ta+273}}
/* ---- core ---- */
reg('U3-hw',9201,'core','A1 · Theoretical draught',function(){
 var c=fl(),h=hw(c.H,c.Ta,c.Tg,c.m);
 return N('A chimney is '+c.H+' m high. The flue gas is at '+c.tg+' °C and the outside air is at '+c.ta+' °C. The boiler uses '+c.m+' kg of air per kg of fuel. Find the theoretical draught in mm of water and in Pa.',
 [{l:'Gas temperature',u:'K',v:c.Tg,d:0,f:c.tg+' + 273'},{l:'Air temperature',u:'K',v:c.Ta,d:0,f:c.ta+' + 273'},{l:'Theoretical draught',u:'mm of water',v:h,d:2,f:'353 × '+c.H+' × [1/'+c.Ta+' − '+(c.m+1)+'/('+c.m+' × '+c.Tg+')]'},{l:'Draught in pascals',u:'Pa',v:h*9.81,d:0,f:f(h,2)+' × 9.81'}],
 'h = 353 H [1/Ta − (m+1)/(m Tg)] mm of water','Check: a chimney of 30 to 80 m gives about 10 to 30 mm of water here. Convert °C to K first: using °C is the most common slip.')});
reg('U3-gas',9202,'core','A2 · Gas density and head',function(){
 var c=fl(),h=hw(c.H,c.Ta,c.Tg,c.m),rho=353*(c.m+1)/(c.m*c.Tg),av=h*(1-rn(30,60,10)/100);var fr=rn(30,60,10);av=h*(1-fr/100);var hg=av/rho;
 return N('For a chimney with theoretical draught '+f(h,2)+' mm of water and flue gas at '+c.tg+' °C ('+c.m+' kg air per kg fuel), friction takes '+fr+' % of the draught. Find the gas density and the head of flue gas that produces the available draught.',
 [{l:'Gas density',u:'kg/m³',v:rho,d:3,f:'353 × '+(c.m+1)+' / ('+c.m+' × '+c.Tg+')'},{l:'Available draught',u:'mm of water',v:av,d:2,f:f(h,2)+' × (1 − '+fr+'/100)'},{l:'Head of gas',u:'m of gas',v:hg,d:2,f:f(av,2)+' / '+f(rho,3)}],
 'h_gas = available draught / gas density','Check: 1 mm of water is 1 kg/m², so dividing by the density in kg/m³ gives metres of gas.')});
reg('U3-vel',9203,'core','A3 · Gas velocity',function(){
 var hg=rn(40,120)/10;
 return N('The draught available at the chimney base equals a head of '+f(hg,1)+' m of flue gas. Find the velocity of the gas, taking v = √(2 g h) with g = 9.81 m/s².',
 [{l:'2 g h',u:'m²/s²',v:2*9.81*hg,d:1,f:'2 × 9.81 × '+f(hg,1)},{l:'Velocity',u:'m/s',v:Math.sqrt(2*9.81*hg),d:2,f:'√'+f(2*9.81*hg,1)}],
 'v = √(2 g h)','Check: chimney gas velocities are usually of the order of 5 to 15 m/s.')});
reg('U3-q',9204,'core','A4 · Condenser heat load',function(){
 var p=pick([0.05,0.08,0.10,0.12]),hfg=SAT[p][2],ms=rn(200,900,50)*1000;var q=ms/3600*hfg;
 return N('A condenser receives '+ms.toLocaleString('en-US')+' kg/h of exhaust steam at '+f(p,2)+' bar. Take hfg = '+hfg+' kJ/kg and neglect sub-cooling. Find the steam flow in kg/s and the heat to be removed in kW.',
 [{l:'Steam flow',u:'kg/s',v:ms/3600,d:2,f:ms+' / 3600'},{l:'Heat load',u:'kW',v:q,d:0,f:f(ms/3600,2)+' × '+hfg}],
 'Q = m hfg','Check: kJ/s is kW. A 210 MW unit rejects a heat of the order of 300 to 400 MW.',{tol:.02})});
reg('U3-lm',9205,'core','A5 · LMTD',function(){
 var p=pick([0.05,0.08,0.10]),ts=SAT[p][0],dt=rn(7,10),t2=Math.floor(ts)-rn(3,6),t1=t2-dt;var a=ts-t1,b=ts-t2,lm=(a-b)/Math.log(a/b);
 return N('Steam condenses at '+ts+' °C (the saturation temperature at '+f(p,2)+' bar). The cooling water enters at '+t1+' °C and leaves at '+t2+' °C in counter flow. Find the two terminal temperature differences and the LMTD.',
 [{l:'ΔT1 (water inlet end)',u:'K',v:a,d:1,f:ts+' − '+t1},{l:'ΔT2 (water outlet end)',u:'K',v:b,d:1,f:ts+' − '+t2},{l:'LMTD',u:'K',v:lm,d:2,f:'('+f(a,1)+' − '+f(b,1)+') / ln('+f(a,1)+'/'+f(b,1)+')'}],
 'LMTD = (ΔT1 − ΔT2) / ln(ΔT1/ΔT2)','Check: the LMTD always lies between the two differences and is a little below their average.')});
reg('U3-circ',9206,'core','A6 · Circulation ratio',function(){
 var s=rn(20,80,5),r=rn(6,10);
 return N('A Lamont boiler makes '+s+' t/h of steam with a circulation ratio of '+r+'. Find the water pumped round the evaporator tubes and the part of it that returns unevaporated.',
 [{l:'Water pumped',u:'t/h',v:s*r,d:0,f:r+' × '+s},{l:'Water returning',u:'t/h',v:s*(r-1),d:0,f:f(s*r,0)+' − '+s}],
 'Circulation ratio = water circulated / steam made','Check: the pump moves several times the steam made; the surplus returns to the drum.')});
/* ---- extension ---- */
reg('U3-H',9207,'extension','B1 · Chimney height',function(){
 var m=rn(14,18),ta=rn(25,35,5),tg=rn(240,320,20),Ta=ta+273,Tg=tg+273,res=rn(16,28,2),mg=rn(10,25,5),fr=rn(10,20,5);
 var req=res*(1+mg/100),k=353*(1/Ta-(m+1)/(m*Tg)),pk=k*(1-fr/100),H=req/pk;
 return N('A boiler uses '+m+' kg of air per kg of fuel. The flue gas in the chimney is at '+tg+' °C and the design ambient is '+ta+' °C. The resistance of the gas path is '+res+' mm of water. Allow a margin of '+mg+' % on the resistance and a friction loss of '+fr+' % of the theoretical draught. Find the minimum chimney height.',
 [{l:'Required draught',u:'mm of water',v:req,d:2,f:res+' × (1 + '+mg+'/100)'},{l:'Theoretical draught per metre',u:'mm per m',v:k,d:4,f:'353 × [1/'+Ta+' − '+(m+1)+'/('+m+' × '+Tg+')]'},{l:'Available per metre',u:'mm per m',v:pk,d:4,f:f(k,4)+' × (1 − '+fr+'/100)'},{l:'Minimum height',u:'m',v:H,d:1,f:f(req,2)+' / '+f(pk,4)}],
 'H = required draught / [available draught per metre]','Check: round up to a standard height. A taller chimney is needed in summer, because hot air weakens the draught.')});
reg('U3-A',9208,'extension','B2 · Surface condenser area',function(){
 var p=pick([0.05,0.08,0.10]),ts=SAT[p][0],hfg=SAT[p][2],ms=rn(300,1200,50)*1000,dt=rn(8,10),t2=Math.floor(ts)-rn(3,6),t1=t2-dt,U=pick([2.5,2.8,3.0,3.2]);
 var q=ms/3600*hfg,mw=q/(4.18*(t2-t1)),a=ts-t1,b=ts-t2,lm=(a-b)/Math.log(a/b),A=q/(U*lm);
 return N('A surface condenser takes '+ms.toLocaleString('en-US')+' kg/h of steam at '+f(p,2)+' bar (saturation '+ts+' °C, hfg = '+hfg+' kJ/kg). The cooling water enters at '+t1+' °C and leaves at '+t2+' °C (cp = 4.18 kJ/kg K). Counter flow and U = '+f(U,1)+' kW/m²K. Find the heat load, the cooling water flow, the LMTD and the surface area.',
 [{l:'Heat load',u:'kW',v:q,d:0,f:f(ms/3600,2)+' × '+hfg},{l:'Cooling water',u:'kg/s',v:mw,d:0,f:f(q,0)+' / (4.18 × '+(t2-t1)+')'},{l:'LMTD',u:'K',v:lm,d:2,f:'('+f(a,1)+' − '+f(b,1)+') / ln('+f(a,1)+'/'+f(b,1)+')'},{l:'Area',u:'m²',v:A,d:0,f:f(q,0)+' / ('+f(U,1)+' × '+f(lm,2)+')'}],
 'Q = m hfg; m_w = Q/(cp ΔT); A = Q/(U × LMTD)','Check units: Q in kW and U in kW/m²K give m². If U were in W/m²K the area would be 1000 times too large; a plant condenser area is of the order of 10 000 to 40 000 m².',{tol:.03})});
reg('U3-jet',9209,'extension','B3 · Jet condenser water',function(){
 var p=pick([0.05,0.08,0.10]),hf=SAT[p][1],hfg=SAT[p][2],x=rn(85,95)/100,t1=rn(18,24),t2=Math.floor(SAT[p][0])-rn(2,5),ms=rn(1000,3000,100);
 var hs=hf+x*hfg,r=(hs-4.18*t2)/(4.18*(t2-t1));
 return N('A jet condenser receives '+ms+' kg/h of exhaust steam of dryness '+f(x,2)+' at '+f(p,2)+' bar (hf = '+hf+' kJ/kg, hfg = '+hfg+' kJ/kg). The cooling water enters at '+t1+' °C and the mixture leaves at '+t2+' °C (cp = 4.18 kJ/kg K). Find the cooling water per kg of steam and per hour.',
 [{l:'Steam enthalpy',u:'kJ/kg',v:hs,d:1,f:hf+' + '+f(x,2)+' × '+hfg},{l:'Water per kg steam',u:'kg/kg',v:r,d:2,f:'('+f(hs,1)+' − 4.18 × '+t2+') / (4.18 × ('+t2+' − '+t1+'))'},{l:'Water per hour',u:'kg/h',v:r*ms,d:0,f:f(r,2)+' × '+ms}],
 'mw/ms = (hs − cp t2) / (cp (t2 − t1))','Check: a jet condenser needs about 20 to 60 kg of water per kg of steam. Use the steam enthalpy with the dryness fraction, not hg.',{tol:.02})});
reg('U3-vac',9210,'extension','B4 · Vacuum efficiency',function(){
 var T=pick([34,36,38,40]),pv=PV[T],bar=760,ideal=bar-pv,g=Math.round(ideal-rn(4,40)),e=g/ideal*100,pa=(bar-g)-pv;
 return N('A jet condenser mixture is at '+T+' °C (vapour pressure '+pv+' mmHg). The vacuum gauge reads '+g+' mmHg and the barometer reads '+bar+' mmHg. Find the absolute pressure, the partial pressure of the air and the vacuum efficiency.',
 [{l:'Absolute pressure',u:'mmHg',v:bar-g,d:0,f:bar+' − '+g},{l:'Air partial pressure',u:'mmHg',v:pa,d:1,f:(bar-g)+' − '+pv},{l:'Ideal vacuum',u:'mmHg',v:ideal,d:1,f:bar+' − '+pv},{l:'Vacuum efficiency',u:'%',v:e,d:1,f:g+' / '+f(ideal,1)+' × 100'}],
 'Vacuum efficiency = actual vacuum / ideal vacuum','Check: efficiency cannot exceed 100 %. The air pressure must be positive, so the absolute pressure must exceed the vapour pressure.')});
reg('U3-save',9211,'extension','B5 · Heat recovery saving',function(){
 var dtw=rn(30,72,6),dta=rn(60,160,20),coal=rn(20,60,5);var s1=dtw/6,s2=dta/20,tot=s1+s2;
 return N('Use the course rule of thumb (Supporting): every 6 K rise in feed water temperature saves 1 % of fuel and every 20 K rise in air temperature saves 1 %. An economiser raises the feed water by '+dtw+' K and an air heater raises the air by '+dta+' K. The boiler burns '+coal+' t/h of coal before the retrofit. Find the total fuel saving and the coal saved per hour.',
 [{l:'Economiser saving',u:'%',v:s1,d:1,f:dtw+' / 6'},{l:'Air heater saving',u:'%',v:s2,d:1,f:dta+' / 20'},{l:'Total saving',u:'%',v:tot,d:1,f:f(s1,1)+' + '+f(s2,1)},{l:'Coal saved',u:'t/h',v:coal*tot/100,d:2,f:coal+' × '+f(tot,1)+' / 100'}],
 'Saving = ΔT_feed/6 + ΔT_air/20 (percent)','Check: the rule is only for an estimate. The actual saving depends on the gas temperature leaving, and the exit must stay above the acid dew point.')});
/* ---- challenge ---- */
reg('U3-fan',9212,'challenge','C1 · Fan or taller chimney?',function(){
 var m=rn(14,18),ta=rn(25,35,5),tg=rn(120,180,20),Tg=tg+273,Ta=ta+273,H=rn(50,70,5),h=hw(H,Ta,Tg,m)*0.85,need=Math.ceil(h)+rn(4,10),short=need-h,rho=353*(m+1)/(m*Tg),mg=rn(20,60,5),eta=rn(60,75,5)/100;
 var dp=short*9.81,vol=mg/rho,P=vol*dp/eta/1000;
 return N('Flue gas leaves a boiler at '+tg+' °C (a modern plant with an economiser and air heater) and the air is '+ta+' °C, with '+m+' kg air per kg fuel. The gas path needs '+need+' mm of water. A '+H+' m chimney with 15 % friction loss gives only part of this. The gas flow is '+mg+' kg/s and the fan efficiency is '+Math.round(eta*100)+' %. If the shortfall is met by an induced draught fan, find the shortfall in mm of water and Pa, the gas volume flow and the shaft power of the fan. Is a fan or a taller chimney the better answer at this gas temperature? Decide after calculating.',
 [{l:'Available draught',u:'mm of water',v:h,d:2,f:'0.85 × 353 × '+H+' × [1/'+Ta+' − '+(m+1)+'/('+m+' × '+Tg+')]'},{l:'Shortfall',u:'mm of water',v:short,d:2,f:need+' − '+f(h,2)},{l:'Shortfall in Pa',u:'Pa',v:dp,d:0,f:f(short,2)+' × 9.81'},{l:'Gas density',u:'kg/m³',v:rho,d:3,f:'353 × '+(m+1)+' / ('+m+' × '+Tg+')'},{l:'Gas volume flow',u:'m³/s',v:vol,d:2,f:mg+' / '+f(rho,3)},{l:'Fan shaft power',u:'kW',v:P,d:1,f:f(vol,2)+' × '+f(dp,0)+' / ('+f(eta,2)+' × 1000)'}],
 'P = V × Δp / η','Check: when the gas leaves cool, natural draught is weak, so a fan is the practical choice. A taller chimney is costly for the little draught each metre adds.',{tol:.03})});
reg('U3-ct',9213,'challenge','C2 · Cooling tower duty',function(){
 var Q=rn(150,400,50)*1000,tin=rn(38,44,2),tout=tin-rn(8,12,2),wb=tout-rn(4,8,1);var range=tin-tout,app=tout-wb,mw=Q/(4.18*range);
 return N('A cooling tower serves a condenser rejecting '+Q.toLocaleString('en-US')+' kW. The water enters the tower at '+tin+' °C and leaves at '+tout+' °C. The wet-bulb temperature of the air is '+wb+' °C. Find the range, the approach and the water flow (cp = 4.18 kJ/kg K). Then say what happens to the approach if the day becomes more humid and the wet-bulb rises by 3 K with the same tower.',
 [{l:'Range',u:'K',v:range,d:0,f:tin+' − '+tout},{l:'Approach',u:'K',v:app,d:0,f:tout+' − '+wb},{l:'Water flow',u:'kg/s',v:mw,d:0,f:Q+' / (4.18 × '+range+')'},{l:'New approach if the cold water stays at '+tout+' °C',u:'K',v:tout-(wb+3),d:0,f:tout+' − ('+wb+' + 3)'}],
 'Range = hot − cold; Approach = cold − wet-bulb; m = Q / (cp × range)','Think: a higher wet-bulb cannot give a lower approach for the same cold water. In practice the cold water gets warmer, so the condenser vacuum worsens on humid days.',{tol:.03})});
})();
