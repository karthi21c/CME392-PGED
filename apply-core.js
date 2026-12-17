/* CME392 Apply it: problems with fresh numbers, a hint ladder and step-by-step help.
   Gas, hydro, wind and similar formulas are standard textbook relations. Steam values come from thermo.js (IAPWS-IF97). */
(function(){
var TH=window.THERMO,R=Math.random,PI=Math.PI;
function pick(a){return a[Math.floor(R()*a.length)]}
function rn(a,b,s){s=s||1;return a+Math.floor(R()*Math.round((b-a)/s+1))*s}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(R()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function f(v,d){return (+v).toFixed(d==null?1:d)}
function esc(s){return CME.esc(s)}
var K=.2857,CP=1.005;
function gt(rp,T1,T3){var T2=T1*Math.pow(rp,K),T4=T3/Math.pow(rp,K);return{T2:T2,T4:T4,wc:CP*(T2-T1),wt:CP*(T3-T4),wn:CP*((T3-T4)-(T2-T1)),eta:1-1/Math.pow(rp,K)}}
function xs(c){return c.x==null?1:c.x}
var NM={steam:'Steam (coal)',diesel:'Diesel',gas:'Gas turbine',combined:'Combined cycle',cogen:'Cogeneration',hydro:'Hydro',nuclear:'Nuclear (PWR)',mhd:'MHD',solar:'Solar thermal',geo:'Geothermal',wind:'Wind',wave:'Ocean wave'};
function N(q,steps,formula,why,extra){var o={kind:'num',q:q,steps:steps,formula:formula,why:why};if(extra)for(var k in extra)o[k]=extra[k];return o}
var G={};
/* ---- level 1: read the diagram ---- */
function rankDiagram(V,p){var a=window.CMEANIM[0],C=a.calc(V);return {C:C,svg:'<svg viewBox="0 0 640 380" role="img" aria-label="T-s diagram of a Rankine cycle" style="width:100%;max-width:640px;min-width:520px;background:#fff;border:1px solid #d8deea;border-radius:10px">'+a.render(p,V,C)+'</svg>'}}
G['R-diag']={id:9001,lvl:1,t:'Read a T-s diagram',make:function(){
 var V={rh:0,pb:pick([4,6,8,10,12]),tb:pick([450,500,550]),pc:pick([.01,.05]),pr:2},st=Math.floor(R()*4),D=rankDiagram(V,(st+.5)/4);
 var names=['Pump: pressure is raised, the water barely changes','Boiler: heat is added at constant pressure','Turbine: the steam expands and gives work','Condenser: heat is rejected and the steam turns back into water'];
 return{kind:'mcq',q:'The white dot is moving along a highlighted line of the cycle. What is happening to the steam (or water) at this moment?',fig:D.svg,opts:names,ans:st,hint:'Heat added goes up in temperature or across at constant temperature. Work done by steam moves down and slightly right. Water being cooled moves left.',why:names[st]+'. On a T-s diagram heat added moves the state to the right, and a turbine moves it down.'}}};
G['R-wet']={id:9002,lvl:1,t:'Is the exhaust steam wet?',make:function(){
 var V,D,x,n=0;do{V={rh:0,pb:pick([4,6,8,10,12,14]),tb:pick([450,500,550]),pc:pick([.01,.05]),pr:2};D=rankDiagram(V,.74);x=D.C.c.x;n++}while(n<30&&false);
 x=D.C.c.x;var wet=x!=null&&x<.995,opts=['Wet: the end of the turbine line lies inside the green wet-steam region','Dry: the end of the turbine line is outside the green region','Cannot tell from the diagram'];
 return{kind:'mcq',q:'Look at the end of the turbine line (the dot has just left the turbine). Is the exhaust steam wet or dry?',fig:D.svg,opts:opts,ans:wet?0:1,hint:'The green shape is the wet-steam region. A point inside it is a mixture of water and steam.',why:(wet?'The exhaust dryness is about '+f(x,2)+', so a little water is present. Wet steam damages turbine blades; this is why reheat is used.':'The steam is still superheated at the exhaust, so it is dry. That is good for the blades.')}}};
/* ---- concept check for the PWR ---- */
G['Q-pwr']={id:9021,lvl:1,t:'Nuclear loops',make:function(){var Q=[
 ['In a pressurised water reactor, which water carries radioactivity?',['The primary loop (it passes through the core)','The secondary loop (it drives the turbine)','The cooling water of the condenser'],0,'The primary water touches the fuel. The loops never mix, so the turbine side stays clean.'],
 ['What does the pressuriser do?',['Keeps the primary water liquid at about 300 °C by holding high pressure','Makes steam for the turbine','Cools the condenser'],0,'High pressure stops boiling in the core, so the water can carry heat out as a liquid.'],
 ['Where is the steam made in a PWR?',['In the steam generator, in the secondary loop','Inside the reactor core','In the condenser'],0,'Heat passes through the steam generator tubes to the secondary water.']],q=pick(Q);
 return{kind:'mcq',q:q[0],opts:q[1],ans:q[2],hint:'Think about which water touches the fuel, and which water reaches the turbine.',why:q[3]}}};
/* ---- level 2: what-if ---- */
function pk(a,b,sameLimit){var d=b-a;return d>sameLimit?0:d<-sameLimit?1:2}
var UD=['rises','falls','stays about the same'];
G['W-rank']={id:9003,lvl:2,t:'What if? Steam plant',make:function(){
 var v=pick([['Pb',4,10],['Pb',6,12],['Tb',450,550],['Pc',.01,.05],['Pc',.05,.01]]),A,B,lab;
 var base={Pb:8,Tb:500,Pc:.01};A={Pb:base.Pb,Tb:base.Tb,Pc:base.Pc};B={Pb:base.Pb,Tb:base.Tb,Pc:base.Pc};A[v[0]]=v[1];B[v[0]]=v[2];
 var cA=TH.cyc(A.Pb,A.Tb,A.Pc,1,0,0),cB=TH.cyc(B.Pb,B.Tb,B.Pc,1,0,0);
 lab=v[0]==='Pb'?'boiler pressure from '+v[1]+' to '+v[2]+' MPa':v[0]==='Tb'?'steam temperature from '+v[1]+' to '+v[2]+' °C':'condenser pressure from '+Math.round(v[1]*1000)+' to '+Math.round(v[2]*1000)+' kPa';
 var base2='A simple Rankine cycle runs at '+(v[0]==='Pb'?'':base.Pb+' MPa, ')+(v[0]==='Tb'?'':base.Tb+' °C, ')+(v[0]==='Pc'?'':'condenser '+Math.round(base.Pc*1000)+' kPa, ');
 return{kind:'whatif',q:'Predict first. The plant changes only the '+lab+'. Everything else stays the same. What happens?',preds:[
  {l:'Efficiency',opts:UD,ans:pk(cA.eff*100,cB.eff*100,.3)},{l:'Dryness of the exhaust steam (x)',opts:['rises (drier)','falls (wetter)','stays about the same'],ans:pk(xs(cA),xs(cB),.005)}],
  test:'<table class="apt"><tr><th></th><th>Before</th><th>After</th></tr><tr><td>Efficiency</td><td>'+f(cA.eff*100)+'%</td><td>'+f(cB.eff*100)+'%</td></tr><tr><td>Exhaust dryness x</td><td>'+(cA.x==null?'dry':f(cA.x,3))+'</td><td>'+(cB.x==null?'dry':f(cB.x,3))+'</td></tr></table>',
  hint:'Think about the average temperature at which heat is added, and what happens to the end of the turbine line on the T-s diagram.',why:'These values come from the steam tables. Higher boiler pressure or temperature usually raises efficiency; a lower condenser pressure raises efficiency but makes the steam wetter.'}}};
G['W-gas']={id:9004,lvl:2,t:'What if? Gas turbine',make:function(){
 var T3=pick([1200,1300,1400]),pr=pick([[6,20],[12,30],[8,24],[10,28]]),a=gt(pr[0],300,T3),b=gt(pr[1],300,T3);
 return{kind:'whatif',q:'Predict first. A gas turbine has air at 300 K and a turbine inlet temperature of '+T3+' K. The pressure ratio is raised from '+pr[0]+' to '+pr[1]+'. What happens?',preds:[
  {l:'Ideal efficiency',opts:UD,ans:pk(a.eta,b.eta,.003)},{l:'Net work per kg of air',opts:UD,ans:pk(a.wn,b.wn,3)}],
  test:'<table class="apt"><tr><th></th><th>Ratio '+pr[0]+'</th><th>Ratio '+pr[1]+'</th></tr><tr><td>Efficiency</td><td>'+f(a.eta*100)+'%</td><td>'+f(b.eta*100)+'%</td></tr><tr><td>Net work</td><td>'+f(a.wn,0)+' kJ/kg</td><td>'+f(b.wn,0)+' kJ/kg</td></tr></table>',
  hint:'Efficiency depends only on the ratio, but the compressor also takes more of the turbine work as the ratio rises.',why:'Efficiency = 1 − 1/rp^0.2857 always rises with the ratio. Net work can fall because the compressor uses a larger share of the turbine work.'}}};
/* ---- level 3: calculations ---- */
G['N-rank']={id:9005,lvl:3,t:'Rankine from enthalpies',make:function(){
 var h1=rn(3150,3450,10),h2=rn(2050,2350,10),h3=rn(180,260,5),wp=rn(6,15),wt=h1-h2,wn=wt-wp,qin=h1-(h3+wp),e=wn/qin*100;
 return N('A simple Rankine plant has turbine inlet h₁ = '+h1+' kJ/kg, turbine exit h₂ = '+h2+' kJ/kg, condenser exit h₃ = '+h3+' kJ/kg and pump work '+wp+' kJ/kg. Find the efficiency.',
 [{l:'Turbine work',u:'kJ/kg',v:wt,d:0,f:'h₁ − h₂ = '+h1+' − '+h2},{l:'Net work',u:'kJ/kg',v:wn,d:0,f:'turbine work − pump work = '+wt+' − '+wp},{l:'Heat supplied',u:'kJ/kg',v:qin,d:0,f:'h₁ − (h₃ + pump work) = '+h1+' − ('+h3+' + '+wp+')'},{l:'Efficiency',u:'%',v:e,d:1,f:'net work ÷ heat supplied = '+wn+' ÷ '+qin}],'η = (h₁ − h₂ − Wp) ÷ (h₁ − h₃ − Wp)','Check that the answer is below 100%. A Rankine plant is usually 30 to 42%.')}};
G['N-steam']={id:9006,lvl:3,t:'Rankine with steam-table values',make:function(){
 var pb=pick([4,6,8,10]),tb=pick([450,500,550]),pc=pick([.01,.05]),c=TH.cyc(pb,tb,pc,1,0,0),h1=c.n1.h,wt=c.wt,wp=c.wp,wn=c.wn,qin=c.qin;
 return N('Boiler '+pb+' MPa and '+tb+' °C, condenser '+Math.round(pc*1000)+' kPa, ideal turbine and pump. Use the <a href="sim1.html" target="_blank" rel="noopener">steam simulation</a> to read h₁, the exit enthalpy h₂ and h₃, then find the efficiency.',
 [{l:'Turbine work',u:'kJ/kg',v:wt,d:0,f:'h₁ − h₂ = '+f(h1,0)+' − '+f(h1-wt,0)},{l:'Pump work',u:'kJ/kg',v:wp,d:1,f:'v × (p_boiler − p_condenser)'},{l:'Net work',u:'kJ/kg',v:wn,d:0,f:'turbine work − pump work = '+f(wt,0)+' − '+f(wp,1)},{l:'Heat supplied',u:'kJ/kg',v:qin,d:0,f:'h₁ − (h₃ + pump work)'},{l:'Efficiency',u:'%',v:c.eff*100,d:1,f:'net work ÷ heat supplied = '+f(wn,0)+' ÷ '+f(qin,0)}],'η = net work ÷ heat supplied. Use the five steps.','Values come from IAPWS-IF97 steam tables. Your reading may differ slightly because of rounding.',{tol:.03})}};
G['N-diesel']={id:9007,lvl:3,t:'Ideal Diesel cycle',make:function(){
 var r=rn(15,22),rho=pick([1.5,2,2.5]),g=1.4,a=Math.pow(r,g-1),br=(Math.pow(rho,g)-1)/(g*(rho-1)),e=(1-br/a)*100;
 return N('An ideal Diesel cycle has compression ratio '+r+' and cut-off ratio '+rho+'. Take γ = 1.4. Find the efficiency.',[{l:'r^(γ−1)',u:'',v:a,d:2,f:r+'^0.4'},{l:'Bracket (ρ^γ − 1) ÷ γ(ρ − 1)',u:'',v:br,d:3,f:'('+rho+'^1.4 − 1) ÷ (1.4 × '+f(rho-1,1)+')'},{l:'Efficiency',u:'%',v:e,d:1,f:'1 − bracket ÷ r^(γ−1) = 1 − '+f(br,3)+' ÷ '+f(a,2)}],'η = 1 − [1 ÷ r^(γ−1)] × (ρ^γ − 1) ÷ [γ(ρ − 1)]','A higher compression ratio raises the efficiency; a larger cut-off ratio lowers it.')}};
G['N-gas']={id:9008,lvl:3,t:'Gas turbine (Brayton)',make:function(){
 var rp=pick([6,8,10,12,15]),T1=pick([288,300,310]),T3=pick([1100,1200,1300,1400]),g=gt(rp,T1,T3);
 return N('A gas turbine takes in air at '+T1+' K with pressure ratio '+rp+'. The turbine inlet temperature is '+T3+' K. Take cp = 1.005 kJ/kg·K and γ = 1.4. Find the ideal efficiency.',[{l:'T₂ after the compressor',u:'K',v:g.T2,d:0,f:T1+' × '+rp+'^0.2857'},{l:'T₄ after the turbine',u:'K',v:g.T4,d:0,f:T3+' ÷ '+rp+'^0.2857'},{l:'Net work',u:'kJ/kg',v:g.wn,d:0,f:'cp × [(T₃ − T₄) − (T₂ − T₁)]'},{l:'Ideal efficiency',u:'%',v:g.eta*100,d:1,f:'1 − 1 ÷ '+rp+'^0.2857'}],'η = 1 − 1 ÷ rp^((γ−1)/γ)','Efficiency depends on the pressure ratio alone. Net work also depends on the inlet temperature.')}};
G['N-hydro']={id:9009,lvl:3,t:'Hydro power',make:function(){
 var H=rn(30,400,10),eta=rn(85,92)/100;if(R()<.5){var Q=rn(10,80,5),P=1000*9.81*Q*H*eta/1e6;return N('A hydro plant has head '+H+' m, flow '+Q+' m³/s and overall efficiency '+f(eta*100,0)+'%. Find the power output.',[{l:'Power',u:'MW',v:P,d:1,f:'1000 × 9.81 × '+Q+' × '+H+' × '+f(eta,2)+' ÷ 10⁶'}],'P = ρ g Q H η','Suitable turbine by head: Pelton for high head, Francis for medium, Kaplan for low. Here H = '+H+' m.')}
 var P2=rn(20,200,10),Q2=P2*1e6/(1000*9.81*H*eta);return N('A hydro plant must give '+P2+' MW. The head is '+H+' m and the overall efficiency is '+f(eta*100,0)+'%. Find the flow needed.',[{l:'Flow',u:'m³/s',v:Q2,d:1,f:P2+' × 10⁶ ÷ (1000 × 9.81 × '+H+' × '+f(eta,2)+')'}],'Q = P ÷ (ρ g H η)','Doubling the head halves the flow needed for the same power.')}};
G['N-wind']={id:9010,lvl:3,t:'Wind power',make:function(){
 var D=pick([50,60,70,80,90,100]),v=rn(6,12),cp=pick([.35,.4,.45]),A=PI*D*D/4,Pw=.5*1.225*A*v*v*v/1000;
 return N('A wind turbine has rotor diameter '+D+' m. The wind speed is '+v+' m/s and the power coefficient is '+cp+'. Air density is 1.225 kg/m³. Find the power taken by the rotor.',[{l:'Swept area',u:'m²',v:A,d:0,f:'π × '+D+'² ÷ 4'},{l:'Power in the wind',u:'kW',v:Pw,d:0,f:'0.5 × 1.225 × '+f(A,0)+' × '+v+'³ ÷ 1000'},{l:'Output',u:'kW',v:Pw*cp,d:0,f:cp+' × '+f(Pw,0)}],'P = ½ ρ A v³ × Cp','Power rises with the cube of wind speed, and no turbine can capture more than 59.3% (Betz limit).')}};
G['N-mhd']={id:9011,lvl:3,t:'MHD voltage',make:function(){
 var B=pick([2,3,4,5]),u=pick([600,800,1000]),d=pick([.3,.4,.5,.6,.8]);
 return N('An MHD channel has a magnetic field of '+B+' T, a gas speed of '+u+' m/s and an electrode gap of '+d+' m. Find the open-circuit voltage.',[{l:'Voltage',u:'V',v:B*u*d,d:0,f:B+' × '+u+' × '+d}],'V = B × u × d','Doubling the field doubles the voltage, and the power density grows with B².')}};
G['N-comb']={id:9012,lvl:3,t:'Combined cycle',make:function(){
 var e1=rn(30,40),ef=rn(60,90,5),e2=rn(28,36),rec=(100-e1)*ef/100,el2=rec*e2/100;
 return N('A gas turbine has efficiency '+e1+'%. A heat recovery boiler captures '+ef+'% of the exhaust heat, and the steam turbine has efficiency '+e2+'%. Find the combined efficiency.',[{l:'Heat recovered (per 100 of fuel)',u:'',v:rec,d:1,f:'(100 − '+e1+') × '+ef+'%'},{l:'Steam turbine electricity (per 100 of fuel)',u:'',v:el2,d:1,f:f(rec,1)+' × '+e2+'%'},{l:'Combined efficiency',u:'%',v:e1+el2,d:1,f:e1+' + '+f(el2,1)}],'η = η₁ + (1 − η₁) ε η₂','The combined cycle beats either cycle alone because the exhaust heat is used again.')}};
G['N-cogen']={id:9013,lvl:3,t:'Cogeneration',make:function(){
 var F=pick([100,120,150,200]),E=Math.round(F*pick([.28,.3,.32,.35])),Q=Math.round(F*pick([.35,.4,.45,.5]));
 return N('A cogeneration plant burns fuel of '+F+' MW (heat content). It gives '+E+' MW of electricity and '+Q+' MW of useful process heat. Find the energy utilisation factor.',[{l:'Useful output E + Q',u:'MW',v:E+Q,d:0,f:E+' + '+Q},{l:'Energy utilisation factor',u:'%',v:(E+Q)/F*100,d:1,f:'('+E+' + '+Q+') ÷ '+F+' × 100'}],'EUF = (E + Q) ÷ F','The EUF can pass 80% only if the heat is really used.')}};
G['N-geo']={id:9014,lvl:3,t:'Geothermal limit',make:function(){
 var T=pick([150,180,210,240,270,300]),Th=T+273;
 return N('A geothermal reservoir is at '+T+' °C and the cooling water is at 35 °C (308 K). What is the highest efficiency that any engine could reach between them?',[{l:'Hot temperature',u:'K',v:Th,d:0,f:T+' + 273'},{l:'Carnot limit',u:'%',v:(1-308/Th)*100,d:1,f:'(1 − 308 ÷ '+Th+') × 100'}],'η_max = 1 − T_cold ÷ T_hot (in kelvin)','A real plant gets well below this limit. That is why geothermal efficiency is low.')}};
G['N-chain']={id:9015,lvl:3,t:'Chain reaction',make:function(){
 var k=pick([.9,1.1,1.2,1.3]),g=pick([3,4,5]),v=3*Math.pow(k,g);
 return N('A reactor starts with 3 active neutrons. Each generation multiplies the number by k = '+k+'. How many neutrons are active in generation '+g+'? Give the nearest whole number.',[{l:'Neutrons in generation '+g,u:'',v:v,d:0,f:'3 × '+k+'^'+g}],'N = 3 × k^generation','If k is below 1 the reaction dies out, at 1 it is steady, and above 1 it grows.',{tolAbs:.6})}};
G['N-solar']={id:9016,lvl:3,t:'Heliostat turn',make:function(){
 var d=pick([20,30,40,50,60]);
 return N('The sun moves by '+d+'° across the sky. By how many degrees must a heliostat mirror turn so that the reflected ray still hits the receiver?',[{l:'Mirror turn',u:'°',v:d/2,d:0,f:d+' ÷ 2'}],'The mirror normal bisects the sun direction and the receiver direction.','When the incoming ray turns by an angle, the mirror turns by half of it.',{tolAbs:.6})}};
G['N-wave']={id:9017,lvl:3,t:'Wave power',make:function(){
 var H=pick([1,1.5,2,2.5,3]),T=pick([6,8,10,12]);
 return N('Deep-water waves have height H = '+H+' m and period T = '+T+' s. Use P ≈ 0.49 H² T (kW per metre of wave front). Find the power.',[{l:'Wave power',u:'kW/m',v:.49*H*H*T,d:1,f:'0.49 × '+H+'² × '+T}],'P ≈ 0.49 × H² × T','Wave power grows with the square of the height.')}};
/* ---- level 4: fix the fault ---- */
G['F-wet']={id:9018,lvl:4,t:'Fix the fault: wet steam',make:function(){
 var pb,tb,c0,n=0;do{pb=pick([8,10,12,14]);tb=pick([450,500]);c0=TH.cyc(pb,tb,.01,1,0,0);n++}while(n<40&&!(c0.x!=null&&c0.x<.88));
 var rem=[['Add one reheat stage at 2 MPa',TH.cyc(pb,tb,.01,1,1,2)],['Raise the steam temperature by 50 °C',TH.cyc(pb,tb+50,.01,1,0,0)],['Lower the boiler pressure by 4 MPa',TH.cyc(pb-4,tb,.01,1,0,0)],['Add more feed water heaters (regeneration)',null],['Lower the condenser pressure to 5 kPa',TH.cyc(pb,tb,.005,1,0,0)]];
 var o=rem.map(function(r){if(!r[1])return{t:r[0],ok:false,why:'Bleeding steam heats the feed water. It raises efficiency but does not change the dryness at the exhaust.'};var dx=xs(r[1])-xs(c0);return{t:r[0],ok:dx>.01,why:'Exhaust dryness goes from '+f(xs(c0),3)+' to '+f(xs(r[1]),3)+' and efficiency from '+f(c0.eff*100)+'% to '+f(r[1].eff*100)+'%.'}});
 return{kind:'multi',q:'A plant runs at '+pb+' MPa and '+tb+' °C with a 10 kPa condenser. The exhaust steam has dryness x = '+f(c0.x,3)+' and the last blades are eroding. Choose all the changes that make the steam drier.',opts:o,hint:'Drier steam means the end of the turbine line moves right on the T-s diagram. Which changes do that?',why:'Reheat and a higher steam temperature dry the steam without hurting efficiency. Lowering the boiler pressure dries it too, but it costs efficiency.'}}};
G['F-gas']={id:9019,lvl:4,t:'Fix the fault: low net work',make:function(){
 var T3=pick([900,950]),rp=pick([22,24,26]),b=gt(rp,300,T3),share=b.wc/b.wt;
 var tr=[['Raise the turbine inlet temperature by 100 K',gt(rp,300,T3+100)],['Lower the pressure ratio by 8',gt(rp-8,300,T3)],['Raise the pressure ratio by 6',gt(rp+6,300,T3)],['Let the intake air get 20 K hotter',gt(rp,320,T3)]];
 var o=tr.map(function(r){var up=r[1].wn>b.wn*1.02;return{t:r[0],ok:up,why:'Net work goes from '+f(b.wn,0)+' to '+f(r[1].wn,0)+' kJ/kg.'}});
 return{kind:'multi',q:'A gas turbine runs at pressure ratio '+rp+' with a turbine inlet temperature of '+T3+' K and 300 K air. The compressor uses '+f(share*100,0)+'% of the turbine work, so the net work is only '+f(b.wn,0)+' kJ/kg. Choose all the changes that raise the net work.',opts:o,hint:'Net work = turbine work − compressor work. Which change increases the first or decreases the second?',why:'A hotter turbine inlet gives more work, a lower pressure ratio takes less compressor work. Hot intake air makes the compressor work harder.'}}};
/* ---- level 5: design ---- */
var DS=[
 ['A textile cluster needs 5 MW of electricity and about 20 tonnes of steam an hour at low pressure for dyeing. Wood chips and rice husk are available.',['cogen'],'Cogeneration with a back-pressure turbine: the exhaust steam goes to the dyeing process, so most of the fuel energy is used.'],
 ['A coastal district wants 400 MW round the clock. Natural gas arrives by pipeline and land is short.',['combined'],'A combined cycle plant gives about 50 to 60% efficiency from the gas and needs less land and water than a coal plant.'],
 ['A hill district has a perennial river with a head of 250 m and a flow of 20 m³/s. Estimate the power, then choose the plant. (P = ρ g Q H η)',['hydro'],'Hydro: P ≈ 1000 × 9.81 × 20 × 250 × 0.88 ≈ 43 MW. A Pelton or Francis turbine suits this head.'],
 ['A remote island needs 2 MW for a hospital, a school and homes. Diesel arrives by boat once a month and the sun is strong.',['solar','diesel'],'Either answer can work. Solar saves fuel when the sun shines, and a diesel set gives backup and quick start. A hybrid of both is often best.'],
 ['A state needs 1000 MW of steady base load. A coal mine is 30 km away, a large river is close and land is available.',['steam'],'A coal-fired steam plant suits this: fuel and water are close, and a large steady unit gives low-cost base load. Plan for ash and emissions.']];
G['D-design']={id:9020,lvl:5,t:'Design a plant',make:function(){var s=pick(DS);return{kind:'design',q:s[0],good:s[1],model:s[2],rubric:['I named the energy source','I gave a reason (start-up time, efficiency, fuel, water or site)','I mentioned one limit or risk','I used at least one number from the problem']}}};
window.APPLYGEN=G;
/* ---- runtime ---- */
var CSS='.ap{border:2px solid #1f3864;border-radius:12px;background:#fff;padding:12px 16px;margin:10px 0}.ap .q{font-size:18px;font-weight:700}.ap .row{margin:6px 0}.ap input[type=text]{font:17px var(--body);padding:6px 8px;width:9em;border:2px solid #c9d1e3;border-radius:8px}.ap .u{margin:0 6px;color:#44506b}.ap .ok{color:#2f7d46;font-weight:700}.ap .no{color:#b3261e;font-weight:700}.ap .hint{background:#fff7e0;border-left:5px solid #c98a00;border-radius:8px;padding:8px 12px;margin:8px 0}.ap .sol{background:#e6f3ea;border-radius:8px;padding:8px 12px;margin:8px 0}.ap .opt2{display:block;width:100%;text-align:left;border:2px solid #c9d1e3;background:#fff;border-radius:10px;padding:9px 12px;margin:5px 0;font:16px var(--body);cursor:pointer}.ap .opt2:disabled{opacity:.55}.ap .opt2.right{border-color:#2f7d46;background:#e6f3ea}.ap .opt2.wrong{border-color:#b3261e;background:#fdeaea}.ap .apt{border-collapse:collapse;margin:8px 0}.ap .apt td,.ap .apt th{border:1px solid #c9d1e3;padding:5px 10px;text-align:left}.ap .figw{overflow-x:auto;margin:8px 0}.ap select{font:16px var(--body);padding:6px;max-width:100%}.ap textarea{width:100%;font:16px var(--body)}.ap label.lk{display:block;margin:4px 0}';
(function(){var s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s)})();
var SESSION=[];window.APPLYLOG=SESSION;
function record(gid,ok,hints){var H=CME.rd('cme_apply',{}),r=H[gid]||{a:0,c:0,h:0};r.a++;if(ok)r.c++;r.h+=hints?1:0;r.d=CME.today();H[gid]=r;CME.wr('cme_apply',H);SESSION.push([G[gid].id,ok?1:0])}
function close(v,t,a){if(a!=null)return Math.abs(v-t)<=a;var tol=.02;return Math.abs(v-t)<=Math.abs(t)*tol+1e-9}
function num(s){return parseFloat(String(s).replace(/[,%\s]/g,''))}
window.APPLY={mount:function(el,gid,o){o=o||{};var P=G[gid].make(),mode=o.mode||'half',h=0,tried=false,checked=false;
 function head(){return '<div class="ap" role="group" aria-label="Problem">'}
 function drawNum(){var t='<p class="q">'+P.q+'</p>',L=P.steps,last=L.length-1,tol=P.tol;
  if(mode==='half')t+='<div class="row note">Steps: '+L.map(function(s,i){return (i+1)+'. '+esc(s.l)}).join(' → ')+'</div>';
  var show=mode==='guided'?L.map(function(_,i){return i}):[last];
  t+=show.map(function(i){var s=L[i];return '<div class="row"><label>'+(mode==='guided'?(i+1)+'. ':'')+esc(s.l)+' <input type="text" inputmode="decimal" data-i="'+i+'" autocomplete="off" aria-label="'+esc(s.l)+'"></label><span class="u">'+esc(s.u)+'</span><span class="fbk" id="fk'+i+'"></span></div>'}).join('');
  t+='<p><button class="btn" data-a="check" type="button">Check</button> <button class="btn alt" data-a="hint" type="button">💡 Hint (1 of 3)</button> <button class="btn alt" data-a="sol" type="button" hidden>Show solution</button> <button class="btn alt" data-a="new" type="button">🔄 New numbers</button></p><div class="hbox"></div><div class="rbox" aria-live="polite"></div>';return t}
 function drawMcq(){var t='<p class="q">'+P.q+'</p>'+(P.fig?'<div class="figw">'+P.fig+'</div>':'');t+=P.opts.map(function(x,i){return '<button class="opt2" type="button" data-o="'+i+'">'+esc(x)+'</button>'}).join('');
  return t+'<p><button class="btn alt" data-a="hint" type="button">💡 Hint (1 of 3)</button> <button class="btn alt" data-a="new" type="button">🔄 New question</button></p><div class="hbox"></div><div class="rbox" aria-live="polite"></div>'}
 function drawMulti(){var idx=shuf(P.opts.map(function(_,i){return i}));P.ord=idx;var t='<p class="q">'+P.q+'</p>'+idx.map(function(i){return '<label class="lk"><input type="checkbox" data-o="'+i+'"> '+esc(P.opts[i].t)+'</label>'}).join('');
  return t+'<p><button class="btn" data-a="check" type="button">Check</button> <button class="btn alt" data-a="hint" type="button">💡 Hint (1 of 3)</button> <button class="btn alt" data-a="new" type="button">🔄 New question</button></p><div class="hbox"></div><div class="rbox" aria-live="polite"></div>'}
 function drawWhat(){var t='<p class="q">'+P.q+'</p>'+P.preds.map(function(p,i){return '<div class="row"><b>'+esc(p.l)+'</b> <select data-p="'+i+'" aria-label="'+esc(p.l)+'"><option value="">Choose…</option>'+p.opts.map(function(x,j){return '<option value="'+j+'">'+esc(x)+'</option>'}).join('')+'</select></div>'}).join('');
  return t+'<p><button class="btn" data-a="check" type="button">Lock in and test</button> <button class="btn alt" data-a="hint" type="button">💡 Hint</button> <button class="btn alt" data-a="new" type="button">🔄 New question</button></p><div class="hbox"></div><div class="rbox" aria-live="polite"></div>'}
 function drawDesign(){var ids=Object.keys(NM);var t='<p class="q">'+esc(P.q)+'</p><div class="row"><label>My plant <select data-d="p"><option value="">Choose…</option>'+ids.map(function(k){return '<option value="'+k+'">'+NM[k]+'</option>'}).join('')+'</select></label></div><div class="row"><label>My reasons, in two or three lines<textarea rows="3" data-d="t" placeholder="Why this plant? Your words are fine."></textarea></label></div>';
  return t+'<p><button class="btn" data-a="check" type="button">Compare with the model answer</button> <button class="btn alt" data-a="new" type="button">🔄 New situation</button></p><div class="rbox" aria-live="polite"></div>'}
 function draw(){el.innerHTML=head()+({num:drawNum,mcq:drawMcq,multi:drawMulti,whatif:drawWhat,design:drawDesign}[P.kind])()+'</div>';wire()}
 function wire(){el.querySelectorAll('[data-a]').forEach(function(b){b.onclick=function(){act(b.dataset.a)}});el.querySelectorAll('[data-o]').forEach(function(b){if(b.tagName==='BUTTON')b.onclick=function(){pickMcq(+b.dataset.o,b)}})}
 function R_(h){el.querySelector('.rbox').innerHTML=h}
 function pickMcq(i,b){if(checked)return;checked=true;var ok=i===P.ans;el.querySelectorAll('.opt2').forEach(function(x,k){x.disabled=true;if(k===P.ans)x.classList.add('right')});if(!ok)b.classList.add('wrong');record(gid,ok&&h===0,h);R_('<p class="'+(ok?'ok':'no')+'">'+(ok?'✅ Correct. ':'Not yet. ')+esc(P.why)+'</p>');if(o.onResult)o.onResult(ok)}
 function act(a){
  if(a==='new'){P=G[gid].make();h=0;checked=false;tried=false;draw();return}
  if(a==='hint'){var hb=el.querySelector('.hbox');h++;
   if(P.kind==='num'){var L=P.steps;hb.innerHTML=h===1?'<div class="hint"><b>Hint 1.</b> Formula: '+esc(P.formula)+'</div>':h===2?'<div class="hint"><b>Hint 2.</b> '+(L.length>1?'Working values: '+L.slice(0,-1).map(function(s){return esc(s.l)+' = '+f(s.v,s.d)+' '+esc(s.u)}).join('; '):'Put the numbers from the problem into the formula.')+'</div>':'<div class="hint"><b>Hint 3.</b> Last step: '+esc(L[L.length-1].f)+'</div>';
    el.querySelector('[data-a=hint]').textContent=h>=3?'No more hints':'💡 Hint ('+(h+1)+' of 3)';if(h>=3)el.querySelector('[data-a=hint]').disabled=true}
   else if(P.kind==='mcq'){if(h===1){hb.innerHTML='<div class="hint"><b>Hint 1.</b> '+esc(P.hint)+'</div>'}else{var bs=[].slice.call(el.querySelectorAll('.opt2')).filter(function(b){return !b.disabled&&+b.dataset.o!==P.ans});var b=bs[Math.floor(R()*bs.length)];if(b){b.disabled=true;b.style.textDecoration='line-through'}hb.innerHTML+='<div class="hint"><b>Hint '+h+'.</b> One wrong answer is crossed out.</div>'}
    el.querySelector('[data-a=hint]').textContent=h>=3?'No more hints':'💡 Hint ('+(h+1)+' of 3)';if(h>=3)el.querySelector('[data-a=hint]').disabled=true}
   else{hb.innerHTML='<div class="hint"><b>Hint.</b> '+esc(P.hint||'Look back at the animation.')+'</div>';el.querySelector('[data-a=hint]').disabled=true}
   return}
  if(a==='sol'){var L=P.steps;R_('<div class="sol"><b>Solution.</b><br>'+L.map(function(s,i){return (i+1)+'. '+esc(s.l)+': '+esc(s.f)+' = <b>'+f(s.v,s.d)+' '+esc(s.u)+'</b>'}).join('<br>')+'<br><span class="note">'+esc(P.why)+'</span></div>');return}
  if(a==='check'){
   if(P.kind==='num'){var L=P.steps,last=L.length-1,inp=[].slice.call(el.querySelectorAll('input[data-i]')),fin=true,any=false;
    inp.forEach(function(x){var i=+x.dataset.i,s=L[i],v=num(x.value),fb=el.querySelector('#fk'+i);if(isNaN(v)){fb.textContent='Type a number.';fb.className='no';if(i===last)fin=false;return}any=true;var okk=close(v,s.v,i===last?P.tolAbs:(P.tolAbs!=null?P.tolAbs:null));if(P.tol&&i!==null&&P.tolAbs==null)okk=Math.abs(v-s.v)<=Math.abs(s.v)*P.tol;fb.textContent=okk?'✅':'✗ not yet';fb.className=okk?'ok':'no';if(i===last)fin=okk});
    if(!any)return;var sol=el.querySelector('[data-a=sol]');sol.hidden=false;
    if(!tried){tried=true}
    if(fin&&!checked){checked=true;record(gid,h===0,h);R_('<p class="ok">✅ Correct. '+esc(P.why)+'</p>');if(o.onResult)o.onResult(true)}
    else if(!fin)R_('<p class="no">Not yet. Look at the step marked ✗, use a hint, or press Show solution. Then try New numbers.</p>');return}
   if(P.kind==='multi'){var sel=[].slice.call(el.querySelectorAll('input[data-o]')),all=true;sel.forEach(function(c){var op=P.opts[+c.dataset.o],okk=c.checked===op.ok;if(!okk)all=false;var lb=c.parentNode;lb.style.color=okk?'#2f7d46':'#b3261e'});
    var ex='<ul>'+P.ord.map(function(i){var op=P.opts[i];return '<li><b>'+esc(op.t)+'</b> ('+(op.ok?'helps':'does not help')+'): '+esc(op.why)+'</li>'}).join('')+'</ul>';
    if(!checked){checked=true;record(gid,all&&h===0,h);if(o.onResult)o.onResult(all)}
    R_('<p class="'+(all?'ok':'no')+'">'+(all?'✅ All correct. ':'Some choices need another look. ')+esc(P.why)+'</p>'+ex);return}
   if(P.kind==='whatif'){var ss=[].slice.call(el.querySelectorAll('select[data-p]')),all=true,miss=false;ss.forEach(function(s){if(s.value==='')miss=true});if(miss){R_('<p class="no">Choose an answer for each line before testing.</p>');return}
    var res=ss.map(function(s,i){var okk=+s.value===P.preds[i].ans;if(!okk)all=false;return '<li>'+esc(P.preds[i].l)+': '+(okk?'✅ you predicted correctly':'✗ it actually '+esc(P.preds[i].opts[P.preds[i].ans]))+'</li>'}).join('');
    if(!checked){checked=true;record(gid,all&&h===0,h);if(o.onResult)o.onResult(all)}
    R_('<ul>'+res+'</ul><p>The test:</p>'+P.test+'<p class="note">'+esc(P.why)+'</p>');return}
   if(P.kind==='design'){var pv=el.querySelector('[data-d=p]').value;if(!pv){R_('<p class="no">Choose a plant first.</p>');return}var okk=P.good.indexOf(pv)>=0;
    if(!checked){checked=true;record(gid,okk,0);if(o.onResult)o.onResult(okk)}
    R_('<p class="'+(okk?'ok':'no')+'">'+(okk?'✅ Good choice: '+NM[pv]+'.':'The model answer chose '+P.good.map(function(k){return NM[k]}).join(' or ')+'.')+'</p><div class="sol"><b>Model answer.</b> '+esc(P.model)+'</div><p><b>Mark your own reasons.</b></p>'+P.rubric.map(function(r){return '<label class="lk"><input type="checkbox"> '+esc(r)+'</label>'}).join('')+'<p class="note">Tick honestly. Aim for all four, using your own words.</p>')}}}
 draw()},
 NM:NM};
})();
