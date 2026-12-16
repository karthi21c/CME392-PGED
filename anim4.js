/* CME392 Unit IV animations: one small engine (play, pause, step, speed, scrub) + original animations.
   Illustrative drawings: numbers use standard textbook relations and simple teaching models, not reactor data. */
(function(){
var $=function(i){return document.getElementById(i)};
var PI=Math.PI,sin=Math.sin,cos=Math.cos,sqrt=Math.sqrt,min=Math.min,max=Math.max;
function f(n,d){return Number(n).toFixed(d==null?1:d)}
function tx(x,y,s,o){return '<text x="'+f(x)+'" y="'+f(y)+'" '+(o||'')+'>'+s+'</text>'}
function rc(x,y,w,h,fill,st,o){return '<rect x="'+f(x)+'" y="'+f(y)+'" width="'+f(w)+'" height="'+f(h)+'" fill="'+fill+'" stroke="'+(st||'none')+'" '+(o||'')+'/>'}
function ci(x,y,r,fill,st,o){return '<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+f(r)+'" fill="'+fill+'" stroke="'+(st||'none')+'" '+(o||'')+'/>'}
function ln(x1,y1,x2,y2,c,w,o){return '<line x1="'+f(x1)+'" y1="'+f(y1)+'" x2="'+f(x2)+'" y2="'+f(y2)+'" stroke="'+c+'" stroke-width="'+(w||2)+'" '+(o||'')+'/>'}
function pg(pts,fill,st,o){return '<polygon points="'+pts.map(function(p){return f(p[0])+','+f(p[1])}).join(' ')+'" fill="'+fill+'" stroke="'+(st||'none')+'" '+(o||'')+'/>'}
function pl(pts,c,w,o){return '<polyline fill="none" points="'+pts.map(function(p){return f(p[0])+','+f(p[1])}).join(' ')+'" stroke="'+c+'" stroke-width="'+(w||3)+'" '+(o||'')+'/>'}
function arrow(x1,y1,x2,y2,c,w){var a=Math.atan2(y2-y1,x2-x1),h=9;return ln(x1,y1,x2,y2,c,w||3)+pg([[x2,y2],[x2-h*cos(a-.45),y2-h*sin(a-.45)],[x2-h*cos(a+.45),y2-h*sin(a+.45)]],c)}
function along(pts,t){var L=[],tot=0,i;for(i=1;i<pts.length;i++){var d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);L.push(d);tot+=d}
 var s=((t%1)+1)%1*tot;for(i=0;i<L.length;i++){if(s<=L[i]||i==L.length-1){var u=L[i]?min(1,s/L[i]):0;return[pts[i][0]+(pts[i+1][0]-pts[i][0])*u,pts[i][1]+(pts[i+1][1]-pts[i][1])*u]}s-=L[i]}return pts[0]}
function part(pts,fr){var L=[],tot=0,i;for(i=1;i<pts.length;i++){var d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);L.push(d);tot+=d}
 var s=fr*tot,o=[pts[0]];for(i=0;i<L.length;i++){if(s>=L[i]){o.push(pts[i+1]);s-=L[i]}else{var u=L[i]?s/L[i]:0;o.push([pts[i][0]+(pts[i+1][0]-pts[i][0])*u,pts[i][1]+(pts[i+1][1]-pts[i][1])*u]);break}}return o}
function dots(pts,n,p,col,r,rev){var s='';for(var i=0;i<n;i++){var q=along(pts,(rev?-p:p)+i/n);s+=ci(q[0],q[1],r||4,col)}return s}
function gear(cx,cy,r,ang,col){var s='';for(var i=0;i<4;i++){var a=ang+i*PI/4;s+=ln(cx-r*cos(a),cy-r*sin(a),cx+r*cos(a),cy+r*sin(a),col,5)}return s+ci(cx,cy,r*.22,'#fff',col,'stroke-width="3"')}
function blades(cx,cy,r,ang,n,col){var s='';for(var i=0;i<n;i++){var a=ang+i*2*PI/n;s+=ln(cx,cy,cx+r*cos(a),cy+r*sin(a),col,6,'stroke-linecap="round"')}return s+ci(cx,cy,r*.1,'#333')}
function bulb(x,y,pw){var o=max(.12,min(1,pw));return rc(x-6,y+13,12,9,'#8a8f98','#555')+ci(x,y,15,'rgba(255,214,10,'+o+')','#b88a00','stroke-width="2"')+(pw>.05?'<g stroke="rgba(255,190,0,'+o+')" stroke-width="3">'+[0,1,2,3,4,5,6,7].map(function(i){var a=i*PI/4;return ln(x+22*cos(a),y+22*sin(a),x+(22+10*o)*cos(a),y+(22+10*o)*sin(a),'rgba(255,190,0,'+o+')',3)}).join('')+'</g>':'')}

var A=[];
var cl=function(x,a,b){return max(a,min(b,x))};

/* ---------- 1. Fission and chain reaction ---------- */
A.push({id:'chain',vh:380,icon:'💥',title:'Fission and chain reaction: the number k',session:'Unit IV, chain reaction and multiplication factor',
why:'The whole reactor depends on one number: how many neutrons of the next generation come from each neutron of this one.',
ta:'k = 1 ஆனால் neutron எண்ணிக்கை நிலையாக இருக்கும். k சற்று கூடினால் மெதுவாக உயரும்.',
predict:'If k is 1.02 instead of 1.00, what happens to the neutron count from generation to generation?',
answer:'It rises, by about 2 % each generation. After 10 generations 100 neutrons become about 122. At k = 1.00 the count stays the same, and below 1 it falls.',
period:10,loop:1,
ctl:[{id:'k',t:'range',l:'Multiplication factor k',min:0.9,max:1.1,step:0.01,val:1.02,u:''}],
caps:function(){return[[0,'Generation 0: 100 neutrons start the chain.'],[.35,'Each generation has k times as many neutrons as the one before.'],[.75,'After ten generations the count has changed by k to the power 10. (Illustrative numbers.)']]},
calc:function(v){var k=+v.k,N=[];for(var i=0;i<=10;i++)N.push(100*Math.pow(k,i));return{k:k,N:N,st:k<0.995?'subcritical':(k>1.005?'supercritical':'critical')}},
read:function(v,c){return 'N = 100 × '+f(c.k,2)+'<sup>n</sup>. After 10 generations: <b>'+f(c.N[10],0)+' neutrons</b>. The reactor is <b>'+c.st+'</b> (k &lt; 1 subcritical, k = 1 critical, k &gt; 1 supercritical). Illustrative numbers.'},
render:function(p,v,c){var g=rc(0,0,640,380,'#f7f9fc'),ox=60,oy=330,w=540,h=250,mx=Math.max(120,c.N[10]*1.05);
 g+=ln(ox,oy,ox+w,oy,'#555',2)+ln(ox,oy,ox,oy-h,'#555',2)+tx(ox,oy-h-8,'neutrons (start 100)','font-size="12"')+tx(ox+w/2,oy+30,'generation n','text-anchor="middle" font-size="12"');
 var hl=Math.floor(p*10.999);
 for(var i=0;i<=10;i++){var bh=c.N[i]/mx*h,x=ox+10+i*48;g+=rc(x,oy-bh,34,bh,i<=hl?(c.k>1.005?'#c43d52':(c.k<0.995?'#2e7bd6':'#14877c')):'#d5dae3','#555')+tx(x+17,oy+14,i,'text-anchor="middle" font-size="11"');if(i<=hl)g+=tx(x+17,oy-bh-5,f(c.N[i],0),'text-anchor="middle" font-size="10"')}
 g+=ln(ox,oy-100/mx*h,ox+w,oy-100/mx*h,'#a06b00',2,'stroke-dasharray="6 4"')+tx(ox+w-4,oy-100/mx*h-5,'100 = steady','text-anchor="end" font-size="11" fill="#a06b00"');return g}});

/* ---------- 2. Moderator and control rods ---------- */
A.push({id:'moderator',vh:380,icon:'🎚️',title:'Moderator and control rods: holding k at 1',session:'Unit IV, supporting basics (moderator, control rods)',
why:'The moderator slows the neutrons so they split atoms readily. The control rods absorb neutrons so the operator can hold k at 1.',
ta:'Moderator neutron-ஐ மெதுவாக்கும்; control rod neutron-ஐ உறிஞ்சும். Rod உள்ளே போனால் power குறையும்.',
predict:'You push the control rods further into the core. What happens to the reactor power?',
answer:'It falls. The rods absorb more neutrons, so k falls. Pulled out far enough, k rises above 1 and power rises. In an emergency all rods drop in and the chain stops.',
period:9,loop:1,
ctl:[{id:'ins',t:'range',l:'Control rod insertion',min:0,max:100,step:5,val:40,u:' %'},{id:'mod',t:'sel',l:'Moderator',o:[['yes','With moderator (neutrons slowed)'],['no','No moderator (fast neutrons)']]}],
caps:function(){return[[0,'Fast neutrons (red) are born in the fuel.'],[.35,'The moderator slows them to thermal speed (blue), so they split U-235 readily.'],[.7,'The control rods absorb neutrons. The deeper they go, the lower k and the power. (Conceptual numbers.)']]},
calc:function(v){var ins=+v.ins,m=v.mod=='yes',k=(m?1.08:0.85)-0.12*ins/100;return{k:k,m:m,ins:ins,st:k<0.995?'subcritical':(k>1.005?'supercritical':'critical')}},
read:function(v,c){return 'Conceptual model: k = '+(c.m?'1.08':'0.85')+' − 0.12 × '+c.ins+'/100 = <b>'+f(c.k,3)+'</b>, so the reactor is <b>'+c.st+'</b>. '+(c.m?'':'Without a moderator this natural-uranium style core cannot sustain the chain; a fast reactor uses highly enriched fuel instead.')},
render:function(p,v,c){var g=rc(0,0,640,380,'#f7f9fc');
 g+=rc(120,60,400,260,'#eef3fb','#2e7bd6','stroke-width="3"')+tx(320,50,'reactor core (conceptual)','text-anchor="middle" font-size="12"');
 for(var i=0;i<5;i++){var x=170+i*80;g+=rc(x,100,20,200,'#fbe3d4','#e0643c')}
 for(i=0;i<4;i++){var x2=210+i*80,d=c.ins/100*180;g+=rc(x2+4,70,12,30+d,'#555','#222')}
 for(i=0;i<14;i++){var q=((p*2+i/14)%1),x3=130+((i*53)%380),y3=110+q*180;var slow=c.m&&q>.4;g+=ci(x3,y3,4,slow?'#2e7bd6':'#c43d52')}
 g+=tx(320,345,'k = '+f(c.k,3)+' ('+c.st+')','text-anchor="middle" font-size="14"')+tx(530,110,'fuel','font-size="12" fill="#e0643c"')+tx(530,130,'control rods','font-size="12" fill="#555"')+tx(530,150,'● fast neutron','font-size="12" fill="#c43d52"')+tx(530,170,'● thermal neutron','font-size="12" fill="#2e7bd6"');return g}});

/* ---------- 3. PWR and BWR loops ---------- */
A.push({id:'loops',vh:380,icon:'💧',title:'PWR and BWR: where the steam is made',session:'Unit IV, PWR and BWR',
why:'The two light water reactors differ in one thing: where the steam is made. That one difference explains their pressure, cost and turbine radioactivity.',
ta:'PWR-ல் steam generator-ல் steam; BWR-ல் core-லேயே steam.',
predict:'Which reactor type can send radioactive steam to the turbine?',
answer:'The BWR, because the water boils in the core and the steam goes straight to the turbine. In a PWR the turbine steam comes from a separate secondary circuit.',
period:10,loop:1,
ctl:[{id:'t',t:'sel',l:'Reactor type',o:[['pwr','PWR'],['bwr','BWR']]}],
caps:function(){return[[0,'Fission heat warms the water in the core.'],[.35,'PWR: high-pressure primary water stays liquid and heats secondary water in the steam generator. BWR: the water boils in the core.'],[.7,'Steam drives the turbine and generator, is condensed and returned by the feed pump.']]},
calc:function(v){return{pwr:v.t=='pwr'}},
read:function(v,c){return c.pwr?'<b>PWR</b>: two loops, about 15 MPa (typical), steam generator, turbine steam <b>not</b> radioactive, thick pressure vessel.':'<b>BWR</b>: one loop, about 7 MPa (typical), no steam generator, turbine steam <b>may be radioactive</b>, thinner vessel and turbine shielding needed.'},
render:function(p,v,c){var g=rc(0,0,640,380,'#f7f9fc'),pw=c.pwr;
 g+=rc(40,90,110,190,'#fbe3d4','#e0643c','stroke-width="3"')+tx(95,80,'reactor','text-anchor="middle" font-size="12"');
 var prim=pw?[[150,130],[230,130],[230,230],[150,230]]:[[150,130],[300,130]];
 if(pw){g+=rc(210,110,60,140,'#cfe3f7','#2e7bd6')+tx(240,100,'steam generator','text-anchor="middle" font-size="11"')+pl([[150,130],[210,130]],'#c43d52',4)+pl([[210,230],[150,230]],'#c43d52',4)+dots([[150,130],[210,130],[210,230],[150,230]],6,p,'#c43d52',4)+tx(180,260,'primary (radioactive)','text-anchor="middle" font-size="11" fill="#c43d52"');
  g+=pl([[270,130],[360,130]],'#14877c',4)+dots([[270,130],[360,130]],4,p,'#14877c',4)+tx(315,118,'steam','text-anchor="middle" font-size="11"')}
 else{g+=pl([[150,130],[360,130]],'#14877c',5)+dots([[150,130],[360,130]],6,p,'#14877c',4)+tx(250,118,'steam from the core','text-anchor="middle" font-size="11"');g+=ci(70,120,4+3*sin(p*12),'#fff','#14877c')+ci(95,150,5,'#fff','#14877c')+ci(110,110,4,'#fff','#14877c')}
 g+=pg([[360,100],[360,160],[430,180],[430,80]],'#e3e6ea','#555')+tx(395,70,'turbine','text-anchor="middle" font-size="11"')+ci(470,130,24,'#fff3d6','#a06b00')+tx(470,134,'G','text-anchor="middle" font-size="14"')+ln(430,130,446,130,'#555',3);
 g+=rc(360,230,110,40,'#cfe3f7','#2e7bd6')+tx(415,254,'condenser','text-anchor="middle" font-size="11"')+pl([[395,180],[395,230]],'#14877c',3);
 var ret=pw?[[360,250],[290,250],[290,270],[240,270],[240,250]]:[[360,250],[100,250],[100,280]];g+=pl(ret,'#2e7bd6',3)+dots(ret,5,p,'#2e7bd6',3)+tx(290,300,pw?'feed water to the steam generator':'feed pump returns water to the core','text-anchor="middle" font-size="11" fill="#2e7bd6"');
 g+=tx(470,200,pw?'turbine side: clean steam':'turbine side: may carry radioactivity','text-anchor="middle" font-size="12" fill="'+(pw?'#14877c':'#c43d52')+'"');return g}});

/* ---------- 4. Fast breeder loops ---------- */
A.push({id:'fbr',vh:380,icon:'🧬',title:'Fast breeder reactor: three loops',session:'Unit IV, breeding and metal cooled reactors',
why:'Sodium carries the heat well but reacts violently with water and becomes radioactive in the core, so a second sodium loop is placed between the core and the steam.',
ta:'Radioactive sodium தண்ணீரோடு சந்திக்காம இருக்க நடுவில் இரண்டாவது sodium loop.',
predict:'Why does a liquid metal fast breeder reactor have an intermediate sodium loop?',
answer:'To keep the radioactive primary sodium away from the water. Sodium reacts violently with water, so a leak in the steam generator must meet non-radioactive sodium, not the primary sodium.',
period:10,loop:1,
ctl:[{id:'pw',t:'range',l:'Reactor power',min:40,max:100,step:10,val:80,u:' %'}],
caps:function(){return[[0,'The core fissions with fast neutrons and the blanket of U-238 breeds Pu-239. Primary sodium takes the heat.'],[.4,'An intermediate heat exchanger passes the heat to a second, non-radioactive sodium loop.'],[.75,'The intermediate sodium heats water in the steam generator; steam drives the turbine.']]},
calc:function(v){return{s:+v.pw/100}},
read:function(v,c){return 'Three loops: <b>primary sodium</b> (radioactive) → <b>intermediate sodium</b> (non-radioactive) → <b>steam</b>. Flow is drawn at '+v.pw+' % of full power. Conceptual drawing.'},
render:function(p,v,c){var g=rc(0,0,640,380,'#f7f9fc'),s=c.s;
 g+=rc(30,100,110,150,'#fbe3d4','#e0643c','stroke-width="3"')+rc(30,100,110,24,'#e8f3e1','#2f7d46')+tx(85,92,'core + blanket','text-anchor="middle" font-size="11"');
 var L1=[[140,150],[200,150],[200,230],[140,230]],L2=[[250,150],[310,150],[310,230],[250,230]],L3=[[360,150],[420,150],[420,230],[360,230]];
 g+=rc(200,120,50,130,'#cfe3f7','#2e7bd6')+tx(225,112,'IHX','text-anchor="middle" font-size="11"')+rc(310,120,50,130,'#cfe3f7','#2e7bd6')+tx(335,112,'SG','text-anchor="middle" font-size="11"');
 g+=pl([[140,150],[200,150]],'#c43d52',4)+pl([[200,230],[140,230]],'#c43d52',4)+dots([[140,150],[200,150],[200,230],[140,230]],5,p*s,'#c43d52',4)+tx(170,262,'primary Na (radioactive)','text-anchor="middle" font-size="11" fill="#c43d52"');
 g+=pl([[250,150],[310,150]],'#e0a000',4)+pl([[310,230],[250,230]],'#e0a000',4)+dots([[250,150],[310,150],[310,230],[250,230]],5,p*s,'#e0a000',4)+tx(280,262,'intermediate Na','text-anchor="middle" font-size="11" fill="#a06b00"');
 g+=pl([[360,150],[440,150]],'#14877c',4)+dots([[360,150],[440,150]],4,p*s,'#14877c',4)+pg([[440,120],[440,180],[500,200],[500,100]],'#e3e6ea','#555')+tx(470,92,'turbine','text-anchor="middle" font-size="11"')+ci(540,150,22,'#fff3d6','#a06b00')+tx(540,154,'G','text-anchor="middle" font-size="14"')+ln(500,150,518,150,'#555',3);
 g+=rc(440,240,110,36,'#cfe3f7','#2e7bd6')+tx(495,262,'condenser','text-anchor="middle" font-size="11"')+pl([[470,200],[470,240]],'#14877c',3)+pl([[440,258],[360,258],[360,230]],'#2e7bd6',3)+tx(400,290,'feed water','text-anchor="middle" font-size="11" fill="#2e7bd6"');
 g+=tx(320,340,'If the steam generator leaks, water meets non-radioactive sodium only.','text-anchor="middle" font-size="12"');return g}});

/* ---------- 5. Energy of fission ---------- */
A.push({id:'energy',vh:380,icon:'⚡',title:'Energy from fission: U-235 against coal',session:'Unit IV, fission and nuclear fuels',
why:'A very small mass of fuel gives a very large heat, because fission energy comes from the mass lost, E = mc².',
ta:'1 kg U-235 முழுவதும் fission ஆனால் ≈ 3300 tonne நிலக்கரிக்கு சமமான heat.',
predict:'About how much coal gives the same heat as the complete fission of 1 kg of U-235?',
answer:'About 3300 tonnes. 1 kg of U-235 has 2.563 × 10²⁴ atoms, each giving about 200 MeV: 8.2 × 10¹³ J, divided by 25 MJ/kg of coal gives 3.3 × 10⁶ kg.',
period:8,loop:1,
ctl:[{id:'m',t:'range',l:'Mass of U-235 fissioned',min:1,max:10,step:1,val:1,u:' kg'},{id:'cv',t:'range',l:'Coal calorific value',min:20,max:30,step:1,val:25,u:' MJ/kg'}],
caps:function(){return[[0,'Count the atoms in the U-235: atoms = (mass ÷ 235 g/mol) × 6.022 × 10²³.'],[.4,'Each fission gives about 200 MeV = 3.2 × 10⁻¹¹ J.'],[.75,'Divide the total heat by the calorific value of coal to find the coal equal.']]},
calc:function(v){var m=+v.m,atoms=m*1000/235*6.022e23,E=atoms*200*1.602e-13,coal=E/(+v.cv*1e6)/1000;return{atoms:atoms,E:E,coal:coal}},
read:function(v,c){return 'Atoms = '+f(c.atoms/1e24,3)+' × 10²⁴. Heat = atoms × 3.204 × 10⁻¹¹ = <b>'+f(c.E/1e13,2)+' × 10¹³ J</b>. Coal equal = heat ÷ ('+v.cv+' × 10⁶) = <b>'+f(c.coal,0)+' tonnes</b>. Ideal complete fission; real fuel is burnt only partly.'},
render:function(p,v,c){var g=rc(0,0,640,380,'#f7f9fc'),fr=cl(p*1.4,0,1);
 g+=rc(60,60,120,200,'#e8f3e1','#2f7d46')+tx(120,50,'U-235 fuel','text-anchor="middle" font-size="12"')+tx(120,160,f(+v.m,0)+' kg','text-anchor="middle" font-size="20"');
 g+=arrow(190,160,260,160,'#555',3);
 var bw=300*cl(c.coal/33000,0.02,1);g+=rc(280,100,300,40,'#eee','#999')+rc(280,100,bw*fr,40,'#555','#222')+tx(430,92,'coal giving the same heat','text-anchor="middle" font-size="12"')+tx(430,165,f(c.coal*fr,0)+' tonnes','text-anchor="middle" font-size="16"');
 g+=rc(280,200,300,40,'#eee','#999')+rc(280,200,Math.max(3,300*0.0008*fr),40,'#2f7d46','#1b5e20')+tx(430,192,'U-235 on the same scale','text-anchor="middle" font-size="12"')+tx(430,262,f(+v.m,0)+' kg = '+f(+v.m/1000,3)+' tonne','text-anchor="middle" font-size="14"');
 g+=tx(320,330,'full scale is 33 000 tonnes of coal','text-anchor="middle" font-size="11" fill="#7a8089"');return g}});

var PO={chain:['It rises generation by generation','It stays the same','It falls'],moderator:['It falls','It rises','It stays the same'],loops:['The BWR','The PWR','Both are the same'],fbr:['To keep radioactive sodium away from the water','To slow the neutrons','To raise the steam pressure'],energy:['About 3300 tonnes','About 3.3 tonnes','About 33 kg']};
A.forEach(function(a){a.opts=PO[a.id]});
window.CMEANIM=A;
})();
