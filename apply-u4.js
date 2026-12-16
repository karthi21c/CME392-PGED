/* CME392 Unit IV Apply it: Nuclear Power Plant problems with fresh numbers (ids 9301 to 9310).
   Load AFTER apply-core.js. Constants: NA = 6.022e23 /mol; 1 MeV = 1.602e-13 J; 1 u = 931.5 MeV; c = 3e8 m/s.
   Energy per fission taken as 200 MeV unless the problem gives another value. U-235 molar mass 235 g/mol.
   Fission rate = P / E_fission; k = P/(A+E); N = N0 k^n; decay m = m0 / 2^(t/T). Illustrative numbers only; all units SI. */
(function(){
var G=window.APPLYGEN,R=Math.random;
function pick(a){return a[Math.floor(R()*a.length)]}
function rn(a,b,s){s=s||1;return a+Math.floor(R()*Math.round((b-a)/s+1))*s}
function f(v,d){return (+v).toFixed(d==null?1:d)}
function N(q,steps,formula,why,extra){var o={kind:'num',q:q,steps:steps,formula:formula,why:why};if(extra)for(var k in extra)o[k]=extra[k];return o}
function sci(v,d){var e=Math.floor(Math.log10(Math.abs(v))),m=v/Math.pow(10,e);return m.toFixed(d==null?2:d)+' × 10^'+e}
var NA=6.022e23,MEV=1.602e-13,LIST=[];window.APPLYU4=LIST;
function reg(key,id,tag,t,make){G[key]={id:id,lvl:3,tag:tag,t:t,make:make};LIST.push(key)}
reg('U4-mev',9301,'core','A1 · Energy per fission in joules',function(){
 var E=rn(190,210,5),J=E*MEV,P=rn(500,3000,250),rate=P*1e6/J;
 return N('One fission of U-235 releases about '+E+' MeV (1 MeV = 1.602 × 10⁻¹³ J). Find the energy per fission in joules, and the number of fissions per second in a reactor of '+P+' MW thermal power.',
 [{l:'Energy per fission',u:'× 10⁻¹¹ J',v:J/1e-11,d:3,f:E+' × 1.602 × 10⁻¹³ / 10⁻¹¹'},{l:'Fissions per second',u:'per s (× 10¹⁹)',v:rate/1e19,d:2,f:P+' × 10⁶ / '+sci(J,3)}],
 'E (J) = E (MeV) × 1.602 × 10⁻¹³; rate = P / E per fission','Check: a few × 10¹⁹ fissions each second is typical for a large reactor. Convert MW to W first.')});
reg('U4-kg',9302,'core','A2 · Heat from U-235 and the coal equal',function(){
 var m=rn(1,10),cv=rn(22,28),atoms=m*1000/235*NA,E=atoms*200*MEV,coal=E/(cv*1e6)/1000;
 return N('Find the heat released by the complete fission of '+m+' kg of U-235 (200 MeV per fission). Then find the mass of coal of calorific value '+cv+' MJ/kg that gives the same heat, in tonnes.',
 [{l:'Atoms',u:'× 10²⁴',v:atoms/1e24,d:3,f:'('+m+' × 1000 / 235) × 6.022 × 10²³'},{l:'Heat',u:'× 10¹⁴ J',v:E/1e14,d:3,f:sci(atoms,3)+' × 200 × 1.602 × 10⁻¹³'},{l:'Coal equal',u:'tonnes',v:coal,d:0,f:sci(E,3)+' / ('+cv+' × 10⁶) / 1000'}],
 'N = (m/M) NA; heat = N × E; coal = heat / CV','Check: about 3300 tonnes of coal for 1 kg of U-235 at 25 MJ/kg. This is the ideal figure; real fuel is burnt only partly.')});
reg('U4-dm',9303,'core','A3 · Mass defect and energy',function(){
 var dm=rn(18,24)/100,E=dm*931.5,J=E*MEV;
 return N('In one fission the mass converted to energy is '+f(dm,2)+' u (1 u = 931.5 MeV). Find the energy released in MeV and in joules.',
 [{l:'Energy',u:'MeV',v:E,d:1,f:f(dm,2)+' × 931.5'},{l:'Energy',u:'× 10⁻¹¹ J',v:J/1e-11,d:2,f:f(E,1)+' × 1.602 × 10⁻¹³ / 10⁻¹¹'}],
 'E = Δm × 931.5 MeV per u','Check: about 200 MeV for 0.21 u. A very small mass gives a large energy because of c².')});
reg('U4-k',9304,'core','A4 · Neutron count after n generations',function(){
 var k=pick([0.98,0.99,1.01,1.02,1.03]),n=rn(5,20,5),N0=pick([500,1000,2000]),Nn=N0*Math.pow(k,n);
 return N('A core starts with '+N0+' neutrons and has k = '+f(k,2)+'. How many neutrons are there after '+n+' generations? Is the reactor subcritical, critical or supercritical?',
 [{l:'Neutrons after '+n+' generations',u:'',v:Nn,d:0,f:N0+' × '+f(k,2)+'^'+n},{l:'State (1 = subcritical, 2 = critical, 3 = supercritical)',u:'',v:k<1?1:(k>1?3:2),d:0,f:'compare k with 1'}],
 'N = N0 × kⁿ','Check: k below 1 gives a falling count, above 1 a rising one. Even k = 1.03 grows quickly, so power reactors are held very close to k = 1.',{tol:.02})});
reg('U4-kc',9305,'core','A5 · Multiplication factor from rates',function(){
 var P=rn(950,1050,10),A=rn(700,800,10),E=rn(150,230,10),k=P/(A+E);
 return N('In a reactor core, neutrons are produced at '+P+' per unit time, absorbed at '+A+' per unit time and escape at '+E+' per unit time. Find k and say whether the reactor is subcritical, critical or supercritical.',
 [{l:'k',u:'',v:k,d:3,f:P+' / ('+A+' + '+E+')'},{l:'State (1 = subcritical, 2 = critical, 3 = supercritical)',u:'',v:k<0.995?1:(k>1.005?3:2),d:0,f:'compare k with 1 (take 0.995 to 1.005 as critical)'}],
 'k = P / (A + E)','Check: k = production divided by all losses. A reflector would lower E and raise k.')});
reg('U4-fuel',9306,'extension','B1 · Fuel burnt per day',function(){
 var P=rn(1000,3000,500),Ej=200*MEV,perkg=1000/235*NA*Ej,day=P*1e6*86400/perkg;
 return N('A reactor runs at '+P+' MW thermal power. Taking 200 MeV per fission and complete fission of U-235, find the mass of U-235 fissioned per day.',
 [{l:'Energy per day',u:'× 10¹⁴ J',v:P*1e6*86400/1e14,d:2,f:P+' × 10⁶ × 86400'},{l:'Energy per kg of U-235',u:'× 10¹³ J/kg',v:perkg/1e13,d:2,f:'(1000/235) × 6.022 × 10²³ × 200 × 1.602 × 10⁻¹³'},{l:'U-235 fissioned per day',u:'kg',v:day,d:2,f:'energy per day / energy per kg'}],
 'm = P × t / (energy per kg)','Check: a few kg per day for a large reactor. A coal plant of the same thermal power would burn thousands of tonnes per day.')});
reg('U4-elec',9307,'extension','B2 · Electrical output to fuel',function(){
 var Pe=rn(500,1000,100),eta=rn(30,34),Pt=Pe/(eta/100),perkg=1000/235*NA*200*MEV,day=Pt*1e6*86400/perkg;
 return N('A nuclear plant produces '+Pe+' MW of electricity with an overall efficiency of '+eta+' %. Find the thermal power of the reactor and the mass of U-235 fissioned per day (200 MeV per fission).',
 [{l:'Thermal power',u:'MW',v:Pt,d:0,f:Pe+' / '+f(eta/100,2)},{l:'U-235 fissioned per day',u:'kg',v:day,d:2,f:f(Pt,0)+' × 10⁶ × 86400 / '+sci(perkg,3)}],
 'Pthermal = Pelectrical / η','Check: efficiency near one third means about two thirds of the heat goes to the condenser and cooling water.')});
reg('U4-nat',9308,'extension','B3 · Natural uranium needed',function(){
 var x=rn(5,40,5),m=x/0.0072;
 return N('Natural uranium contains 0.72 % U-235. What mass of natural uranium holds '+x+' kg of U-235?',
 [{l:'Natural uranium',u:'kg',v:m,d:0,f:x+' / 0.0072'}],'m = m(U-235) / fraction','Check: about 139 kg of natural uranium for each 1 kg of U-235. Enrichment adds the extra U-235 for reactors that need it.')});
reg('U4-half',9309,'extension','B4 · Radioactive decay',function(){
 var T=pick([5,8,12,30]),n=rn(2,4),t=T*n,m0=rn(40,200,20),m=m0/Math.pow(2,n);
 return N('A sample of '+m0+' g of a radioactive isotope has a half-life of '+T+' days. How much remains after '+t+' days?',
 [{l:'Number of half-lives',u:'',v:n,d:0,f:t+' / '+T},{l:'Mass remaining',u:'g',v:m,d:2,f:m0+' / 2^'+n}],'m = m0 / 2^(t/T)','Check: half is left after each half-life.')});
reg('U4-dbl',9310,'challenge','C1 · Doubling time of the neutron population',function(){
 var k=pick([1.001,1.002,1.005,1.01]),L=pick([0.1,0.2]),n=Math.log(2)/Math.log(k),t=n*L;
 return N('The neutron population in a reactor grows with k = '+f(k,3)+'. Assume, for this illustration only, that each generation lasts '+L+' s. Find the number of generations for the population to double and the doubling time. Say why delayed neutrons matter for control.',
 [{l:'Generations to double',u:'',v:n,d:0,f:'ln 2 / ln '+f(k,3)},{l:'Doubling time',u:'s',v:t,d:0,f:f(n,0)+' × '+L}],
 'n = ln 2 / ln k; t = n × generation time','Think: a small excess of k above 1 gives a slow rise, which control rods can manage. Delayed neutrons make the effective generation time longer, which is what gives the operator time to act.',{tol:.03})});
})();
