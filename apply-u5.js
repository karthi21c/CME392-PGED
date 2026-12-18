/* CME392 Unit V Apply it: Techno Economics problems with fresh numbers (ids 9401 to 9413).
   Load AFTER apply-core.js. Relations: LF = average / peak; energy = capacity x LF x 8760 h; cost per kWh = (fixed + operating) / energy;
   straight line (P-S)/n; sinking fund (P-S) r / ((1+r)^n - 1); diminishing value k = 1 - (S/P)^(1/n); two-part Z = a x + b y.
   Illustrative numbers only; money in rupees (Rs), 1 lakh = 1e5, 1 crore = 1e7. */
(function(){
var G=window.APPLYGEN,R=Math.random;
function pick(a){return a[Math.floor(R()*a.length)]}
function rn(a,b,s){s=s||1;return a+Math.floor(R()*Math.round((b-a)/s+1))*s}
function f(v,d){return (+v).toFixed(d==null?1:d)}
function N(q,steps,formula,why,extra){var o={kind:'num',q:q,steps:steps,formula:formula,why:why};if(extra)for(var k in extra)o[k]=extra[k];return o}
var LIST=[];window.APPLYU5=LIST;
function reg(key,id,tag,t,make){G[key]={id:id,lvl:3,tag:tag,t:t,make:make};LIST.push(key)}
reg('U5-lf',9401,'core','A1 · Daily load: energy, average and load factor',function(){
 var a=rn(10,30,5),b=rn(30,50,5),c=rn(50,80,5),d=rn(20,45,5),E=6*(a+b+c+d),av=E/24,pk=Math.max(a,b,c,d);
 return N('A station carries '+a+' MW for 6 h, '+b+' MW for 6 h, '+c+' MW for 6 h and '+d+' MW for 6 h in one day. Find the energy supplied, the average load and the load factor.',
 [{l:'Energy supplied',u:'MWh',v:E,d:0,f:'6 × ('+a+' + '+b+' + '+c+' + '+d+')'},{l:'Average load',u:'MW',v:av,d:2,f:f(E,0)+' / 24'},{l:'Load factor',u:'',v:av/pk,d:3,f:f(av,2)+' / '+pk}],
 'Energy = Σ (load × hours); average = energy / 24; LF = average / peak','Check: the load factor is always below 1. The load duration curve of this day has the same area.')});
reg('U5-df',9402,'core','A2 · Demand factor and diversity factor',function(){
 var C=rn(60,120,10),MD=Math.round(C*pick([0.6,0.7,0.75,0.8])),m=[rn(10,30,5),rn(10,30,5),rn(15,35,5),rn(5,20,5)],sum=m[0]+m[1]+m[2]+m[3],sys=Math.round(sum/pick([1.15,1.25,1.3]));
 return N('A consumer has a connected load of '+C+' kW and a maximum demand of '+MD+' kW. Find the demand factor. Four consumers have maximum demands of '+m.join(', ')+' kW and the group maximum is '+sys+' kW. Find the diversity factor.',
 [{l:'Demand factor',u:'',v:MD/C,d:2,f:MD+' / '+C},{l:'Sum of individual maxima',u:'kW',v:sum,d:0,f:m.join(' + ')},{l:'Diversity factor',u:'',v:sum/sys,d:2,f:sum+' / '+sys}],
 'Demand factor = MD / connected load; diversity factor = Σ individual MD / system MD','Check: the demand factor is at most 1 and the diversity factor is at least 1.')});
reg('U5-cf',9403,'core','A3 · Capacity factor and plant use factor',function(){
 var C=pick([40,50,60,80]),H=pick([6570,7300,7884]),pu=pick([0.5,0.6,0.7]),E=C*H*pu;
 return N('A '+C+' MW plant gives '+f(E,0)+' MWh in a year and was in operation for '+H+' h (a year has 8760 h). Find the capacity factor and the plant use factor.',
 [{l:'Capacity factor',u:'',v:E/(C*8760),d:3,f:f(E,0)+' / ('+C+' × 8760)'},{l:'Plant use factor',u:'',v:E/(C*H),d:3,f:f(E,0)+' / ('+C+' × '+H+')'}],
 'Capacity factor = E / (C × 8760); plant use factor = E / (C × hours of operation)','Check: the plant use factor is the larger, because the idle hours are left out.')});
reg('U5-res',9404,'core','A4 · Reserve factor and peak against capacity',function(){
 var lf=pick([0.5,0.55,0.6,0.65]),cf=pick([0.4,0.45,0.5]);if(cf>=lf)cf=lf-0.1;
 return N('A plant has a load factor of '+f(lf,2)+' and a capacity factor of '+f(cf,2)+'. Find the reserve factor (load factor / capacity factor) and the ratio of peak load to capacity.',
 [{l:'Reserve factor',u:'',v:lf/cf,d:3,f:f(lf,2)+' / '+f(cf,2)},{l:'Peak load / capacity',u:'',v:cf/lf,d:3,f:f(cf,2)+' / '+f(lf,2)}],
 'Peak / capacity = CF / LF; reserve factor = LF / CF','Check: the two answers are reciprocals. A peak below the capacity means a reserve is kept.')});
reg('U5-cost',9405,'core','A5 · Cost per kWh and the load factor',function(){
 var C=pick([50,100,200]),l1=pick([0.5,0.6]),l2=pick([0.7,0.8]),F=C*pick([1.0,1.2,1.5]),r=pick([2.8,3.2,3.6]),e1=C*1000*l1*8760,e2=C*1000*l2*8760;
 return N('A '+C+' MW plant has a fixed cost of Rs '+f(F,1)+' crore a year and an operating cost of Rs '+f(r,2)+' per kWh. Find the cost per kWh at a load factor of '+f(l1,1)+', and again at '+f(l2,1)+'. (1 crore = 10⁷.)',
 [{l:'Energy at the first load factor',u:'million kWh',v:e1/1e6,d:1,f:C+' × 1000 × '+f(l1,1)+' × 8760 / 10⁶'},{l:'Cost per kWh at the first load factor',u:'Rs',v:F*1e7/e1+r,d:2,f:f(F,1)+' × 10⁷ / '+f(e1,0)+' + '+f(r,2)},{l:'Cost per kWh at the second load factor',u:'Rs',v:F*1e7/e2+r,d:2,f:f(F,1)+' × 10⁷ / '+f(e2,0)+' + '+f(r,2)}],
 'Cost per kWh = fixed / energy + operating; energy = capacity × LF × 8760','Check: the higher load factor gives the lower cost, because the fixed cost is spread over more units.')});
reg('U5-dep',9406,'extension','B1 · Depreciation: straight line and sinking fund',function(){
 var P=rn(20,40,5),S=pick([1,2,3]),n=pick([25,30,35]),r=pick([5,6,7]),sl=(P-S)*100/n,i=r/100,sf=(P-S)*1e7*i/(Math.pow(1+i,n)-1)/1e5;
 return N('A plant costs Rs '+P+' crore, has a scrap value of Rs '+S+' crore and a life of '+n+' years. Find the yearly straight-line depreciation and the yearly sinking-fund deposit at '+r+' % interest, both in lakh of rupees. (1 crore = 100 lakh.)',
 [{l:'Straight-line charge',u:'lakh a year',v:sl,d:1,f:'('+P+' − '+S+') × 100 / '+n},{l:'Sinking-fund deposit',u:'lakh a year',v:sf,d:1,f:'('+P+' − '+S+') × 10⁷ × '+f(i,2)+' / (1.0'+r+'^'+n+' − 1) / 10⁵'}],
 'Straight line = (P − S)/n; sinking fund A = (P − S) r / ((1 + r)ⁿ − 1)','Check: the sinking-fund deposit is the smaller, because the deposits earn interest.')});
reg('U5-dv',9407,'extension','B2 · Diminishing-value depreciation',function(){
 var P=pick([1,2,5])*100000,S=P/pick([5,10]),n=pick([4,5,6]),k=1-Math.pow(S/P,1/n);
 return N('A machine costs Rs '+P.toLocaleString('en-IN')+' and has a scrap value of Rs '+S.toLocaleString('en-IN')+' after '+n+' years. Find the diminishing-value rate k (in %) and the depreciation charge in year 1 (in rupees).',
 [{l:'Rate k',u:'%',v:k*100,d:1,f:'1 − ('+S+' / '+P+')^(1/'+n+')'},{l:'Year 1 charge',u:'Rs',v:k*P,d:0,f:f(k,4)+' × '+P}],
 'k = 1 − (S/P)^(1/n); yearly charge = k × book value','Check: the charge is largest in year 1 and falls as the book value falls.',{tol:.02})});
reg('U5-tar',9408,'extension','B3 · Two-part tariff: bill and average rate',function(){
 var MD=pick([300,400,500,600]),lf=pick([0.3,0.4,0.5]),a=pick([1000,1200,1500]),b=pick([3,3.5,4]),E=MD*lf*8760,Z=a*MD+b*E;
 return N('A consumer has a maximum demand of '+MD+' kW at a load factor of '+f(lf,1)+'. The two-part tariff is Rs '+a+' per kW per year plus Rs '+f(b,2)+' per kWh. Find the yearly energy, the annual bill and the average rate per kWh.',
 [{l:'Energy used',u:'kWh',v:E,d:0,f:MD+' × '+f(lf,1)+' × 8760'},{l:'Annual bill',u:'Rs',v:Z,d:0,f:a+' × '+MD+' + '+f(b,2)+' × '+f(E,0)},{l:'Average rate',u:'Rs per kWh',v:Z/E,d:2,f:f(Z,0)+' / '+f(E,0)}],
 'Z = a x + b y; average rate = Z / y','Check: the average rate is above the energy rate b, because of the demand charge.')});
reg('U5-blk',9409,'extension','B4 · Block-rate bill',function(){
 var n1=pick([1,2]),n2=pick([1,2]),r1=pick([7,7.5]),r2=pick([5.5,6]),r3=pick([4.5,5]),y=n1+n2+pick([1,2]),Z=n1*r1+n2*r2+(y-n1-n2)*r3;
 return N('A block-rate tariff charges Rs '+f(r1,2)+' per kWh for the first '+n1+' million kWh, Rs '+f(r2,2)+' for the next '+n2+' million kWh and Rs '+f(r3,2)+' beyond that. Find the bill for '+y+' million kWh in million rupees, and the average rate per kWh.',
 [{l:'Bill',u:'million Rs',v:Z,d:2,f:n1+' × '+f(r1,2)+' + '+n2+' × '+f(r2,2)+' + '+(y-n1-n2)+' × '+f(r3,2)},{l:'Average rate',u:'Rs per kWh',v:Z/y,d:3,f:f(Z,2)+' / '+y}],
 'Z = b₁y₁ + b₂y₂ + b₃y₃','Check: the average rate lies between the lowest and the highest block rate.')});
reg('U5-be',9410,'challenge','C1 · Where two tariffs are equal',function(){
 var p=pick([4,4.5,5]),a=pick([5000,6000,7000]),b=pick([2,2.5]),MD=pick([400,500,600]),E=a*MD/(p-b),lf=E/(MD*8760);
 return N('A flat rate of Rs '+f(p,2)+' per kWh competes with a two-part tariff of Rs '+a+' per kW per year plus Rs '+f(b,2)+' per kWh for a consumer of '+MD+' kW. At what yearly energy are the bills equal, and what load factor is that? Which tariff is cheaper above that energy?',
 [{l:'Equal energy',u:'kWh',v:E,d:0,f:a+' × '+MD+' / ('+f(p,2)+' − '+f(b,2)+')'},{l:'Load factor',u:'',v:lf,d:3,f:f(E,0)+' / ('+MD+' × 8760)'},{l:'Cheaper above that energy (1 = flat rate, 2 = two-part)',u:'',v:2,d:0,f:'compare slopes: Rs '+f(b,2)+' is below Rs '+f(p,2)}],
 'p y = a x + b y, so y = a x / (p − b)','Think: a consumer with a high load factor does better on the two-part tariff, and one with a low load factor on the flat rate.',{tol:.02})});
reg('U5-aux',9411,'extension','B5 · Auxiliaries: energy sent out and cost per kWh',function(){
 var C=pick([120,210,250]),lf=pick([0.6,0.65,0.7,0.75]),a=pick([5,6,7,8]),F=C*pick([1.0,1.2,1.5]),r=pick([1.6,1.8,2.0]),g=C*1000*lf*8760,x=g*a/100,n=g-x;
 return N('A '+C+' MW plant runs at a load factor of '+f(lf,2)+'. Its auxiliaries use '+a+' % of the energy generated. The fixed cost is Rs '+f(F,1)+' crore a year and the running cost is Rs '+f(r,2)+' per kWh generated. Find the energy sent out and the cost per kWh sent out. (1 crore = 10⁷.)',
 [{l:'Energy generated',u:'million kWh',v:g/1e6,d:1,f:C+' × 1000 × '+f(lf,2)+' × 8760 / 10⁶'},{l:'Energy used by auxiliaries',u:'million kWh',v:x/1e6,d:1,f:f(g/1e6,1)+' × '+a+' / 100'},{l:'Energy sent out',u:'million kWh',v:n/1e6,d:1,f:f(g/1e6,1)+' − '+f(x/1e6,1)},{l:'Cost per kWh sent out',u:'Rs',v:(F*1e7+r*g)/n,d:2,f:'('+f(F,1)+' × 10⁷ + '+f(r,2)+' × '+f(g,0)+') / '+f(n,0)}],
 'Energy sent out = generated × (1 − auxiliary share); cost per kWh sent out = (fixed + running) / energy sent out','Check: the cost per kWh sent out is higher than the cost per kWh generated, because the same money is spread over fewer units.')});
reg('U5-cons',9412,'extension','B6 · Cost per kWh for three kinds of consumer',function(){
 var F=pick([8,10,12,15]),r=pick([2.4,2.8,3.2]),M=[3,4,3],L=[pick([0.15,0.2,0.25]),pick([0.3,0.35,0.4]),pick([0.6,0.7,0.8])],nm=['Domestic','Commercial','Industrial'],st=[],i;
 for(i=0;i<3;i++){var E=M[i]*1000*L[i]*8760,c=F*1e7*M[i]/10/E+r;st.push({l:nm[i]+' energy',u:'million kWh',v:E/1e6,d:2,f:M[i]+' × 1000 × '+f(L[i],2)+' × 8760 / 10⁶'});st.push({l:nm[i]+' cost per kWh',u:'Rs',v:c,d:2,f:f(F,0)+' × 10⁷ × '+M[i]+' / 10 / '+f(E,0)+' + '+f(r,2)})}
 return N('A 10 MW unit serves three kinds of consumer with maximum demands of '+M.join(', ')+' MW (domestic, commercial, industrial) at load factors of '+f(L[0],2)+', '+f(L[1],2)+' and '+f(L[2],2)+'. The fixed cost is Rs '+f(F,0)+' crore a year, shared in proportion to maximum demand (assumed), and the running cost is Rs '+f(r,2)+' per kWh. Find the energy taken and the cost per kWh for each kind. (1 crore = 10⁷.)',
 st,'Cost per kWh = (fixed cost × MD share) / energy + running cost per kWh; energy = MD × LF × 8760','Check: the consumer with the lowest load factor pays the highest cost per kWh, because the same demand share is spread over fewer units. Illustrative data.')});
reg('U5-own',9413,'challenge','C2 · Public supply or own oil engine',function(){
 var MD=pick([500,600,700,800]),L=pick([0.2,0.25,0.3]),a=pick([150,200,250]),b=pick([8,9,10]),c=pick([7000,8000,9000]),r=pick([4,5,6]),E=MD*L*8760,A=12*a*MD+b*E,B=c*MD+r*E,Lb=(c-12*a)/(8760*(b-r));
 return N('A factory has a maximum demand of '+MD+' kW at a load factor of '+f(L,2)+'. A public supply charges Rs '+a+' per kW of maximum demand per month plus Rs '+b+' per kWh. Its own oil engine would cost Rs '+c+' per kW per year fixed plus Rs '+r+' per kWh to run. Find the yearly cost of each, which is cheaper (1 = public supply, 2 = oil engine), and the load factor at which the two cost the same.',
 [{l:'Energy in a year',u:'kWh',v:E,d:0,f:MD+' × '+f(L,2)+' × 8760'},{l:'Public supply, yearly cost',u:'Rs',v:A,d:0,f:'12 × '+a+' × '+MD+' + '+b+' × '+f(E,0)},{l:'Oil engine, yearly cost',u:'Rs',v:B,d:0,f:c+' × '+MD+' + '+r+' × '+f(E,0)},{l:'Cheaper (1 = public supply, 2 = oil engine)',u:'',v:A<B?1:2,d:0,f:'compare the two yearly costs'},{l:'Equal-cost load factor',u:'',v:Lb,d:3,f:'('+c+' − 12 × '+a+') / (8760 × ('+b+' − '+r+'))'}],
 'Public: 12 a MD + b E. Engine: c MD + r E. Equal when 12 a + 8760 b L = c + 8760 r L','Check: the engine has the higher fixed cost and the lower running cost, so it wins above the equal-cost load factor. Illustrative data.',{tol:.02})});
})();
