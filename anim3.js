/* CME392 Unit III animations: one small engine (play, pause, step, speed, scrub) + original animations.
   Illustrative drawings: numbers use standard textbook relations; steam states use IAPWS-IF97 tables. */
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
function house(g){return g}

/* ---------- 1. Fire tube and water tube: steam raising ---------- */
A.push({id:'boilers',vh:360,icon:'♨️',title:'Fire tube and water tube boilers: where the water is',session:'Unit III, boiler classification',
why:'The place where the hot gas and the water meet decides the pressure, the size and how fast the boiler can answer a change in demand.',
ta:'Fire tube-ல் gas tube உள்ளே; water tube-ல் தண்ணீர் tube உள்ளே. அதனால் response வேறுபடும்.',
predict:'Steam demand suddenly rises. Which boiler type can raise its pressure back faster?',
answer:'The water tube boiler, because the water is held in small tubes and the quantity of water to be heated is small. The fire tube shell holds a large volume of water, so it responds slowly.',
period:10,loop:1,
ctl:[{id:'q',t:'range',l:'Heat input',min:50,max:150,step:10,val:100,u:' % of design'}],
caps:function(){return[[0,'Fire tube: hot gas flows inside the tubes and the water in the shell surrounds them.'],[.35,'Water tube: water flows inside the tubes and the hot gas passes outside them.'],[.7,'The graph shows the pressure recovering. The water tube boiler recovers sooner because it holds less water. (Conceptual time scale.)']]},
calc:function(v){var k=v.q/100;return{k:k,tf:30/k,tw:10/k}},
read:function(v,c){return 'Conceptual: the fire tube has about <b>three times</b> the water to heat, so its pressure takes about three times as long to recover. A higher heat input shortens both. This is a teaching picture, not plant data.'},
render:function(p,v,c){var g=rc(0,0,640,360,'#f7f9fc'),k=c.k;
 g+=tx(150,22,'Fire tube (conceptual)','text-anchor="middle" font-size="14"')+tx(480,22,'Water tube (conceptual)','text-anchor="middle" font-size="14"');
 g+=rc(40,36,220,120,'#cfe3f7','#2e7bd6')+rc(40,36,220,10,'#fff','#2e7bd6','opacity=".6"');
 for(var i=0;i<3;i++){g+=rc(60,64+i*28,180,16,'#fbe3d4','#e0643c')}
 for(i=0;i<3;i++){g+=dots([[60,72+i*28],[240,72+i*28]],5,p*k,'#e0643c',4)}
 g+=tx(150,176,'gas inside tubes, water around','text-anchor="middle" font-size="11"');
 g+=rc(370,36,220,24,'#cfe3f7','#2e7bd6')+tx(480,52,'steam drum','text-anchor="middle" font-size="11"')+rc(370,132,220,24,'#cfe3f7','#2e7bd6')+tx(480,148,'water drum','text-anchor="middle" font-size="11"');
 for(i=0;i<4;i++){g+=rc(392+i*48,60,12,72,'#cfe3f7','#2e7bd6')}
 g+=dots([[398,132],[398,60]],4,p*k,'#2e7bd6',4)+dots([[446,60],[446,132]],4,p*k,'#2e7bd6',4);
 for(i=0;i<5;i++){g+=dots([[360,70+i*14],[600,70+i*14]],4,p*k*1.2,'#e0643c',3)}
 g+=tx(480,176,'water inside tubes, gas around','text-anchor="middle" font-size="11"');
 var ox=60,oy=330,w=520,h=110;g+=ln(ox,oy,ox+w,oy,'#555',2)+ln(ox,oy,ox,oy-h,'#555',2)+tx(ox+4,oy-h-4,'pressure','font-size="11"')+tx(ox+w,oy+14,'time','text-anchor="end" font-size="11"');
 var cw=[],cf=[];for(var j=0;j<=40;j++){var t=j/40*60;cw.push([ox+j/40*w,oy-h*(1-Math.exp(-t/c.tw))]);cf.push([ox+j/40*w,oy-h*(1-Math.exp(-t/c.tf))])}
 g+=pl(cw,'#6a4c93',3)+pl(cf,'#c43d52',3)+tx(ox+w-4,oy-h-4,'water tube','text-anchor="end" font-size="12" fill="#6a4c93"')+tx(ox+w-4,oy-h*(1-Math.exp(-60/c.tf))+16,'fire tube','text-anchor="end" font-size="12" fill="#c43d52"');
 var mx=ox+p*w;g+=ln(mx,oy,mx,oy-h,'#999',1,'stroke-dasharray="4 3"');return g}});

/* ---------- 2. Fluidised bed regimes ---------- */
A.push({id:'fbc',vh:360,icon:'🫧',title:'Fluidised bed and CFB: air velocity decides the regime',session:'Unit III, fluidised bed and CFB boilers',
why:'Air blown up through hot sand and fuel makes the bed behave like a boiling liquid. That mixing burns poor fuel evenly at about 850 °C, and limestone in the bed captures SO₂.',
ta:'Air வேகம் கூடினால் bed கொதிக்கும் திரவம் போல ஆகும். வேகம் மிக அதிகம் என்றால் துகள்கள் cyclone-ல் பிடிபட்டு திரும்பும் (CFB).',
predict:'The air velocity is raised from a low value to a high value. What does the bed do?',
answer:'First it stays fixed, then it bubbles like a boiling liquid, and at high velocity the particles are carried out with the gas. A cyclone catches them and returns them: a circulating fluidised bed.',
period:10,loop:1,
ctl:[{id:'u',t:'range',l:'Air velocity',min:.2,max:6,step:.2,val:1.5,u:' m/s'}],
caps:function(){return[[0,'Air enters through the distributor plate at the bottom of the hot bed.'],[.4,'Above the minimum fluidising velocity the bed floats and bubbles rise: a bubbling bed at about 850 °C.'],[.75,'At high velocity the particles leave with the gas, are caught in the cyclone and returned: a circulating bed. Limestone captures SO₂.']]},
calc:function(v){var u=+v.u,r=u<.5?'Fixed bed':u<3.5?'Bubbling bed':'Circulating bed';return{u:u,r:r}},
read:function(v,c){return 'At <b>'+f(c.u,1)+' m/s</b> the bed is a <b>'+c.r+'</b>. The limits (about 0.5 m/s and 3.5 m/s here) are illustrative; real values depend on the particle size and density.'},
render:function(p,v,c){var g=rc(0,0,640,360,'#f7f9fc'),u=c.u,bx=170,bw=240,by=70,bh=240;
 g+=rc(bx,by,bw,bh,'#fff','#555')+rc(bx,by+bh-8,bw,8,'#8a8f98','#444')+tx(bx+bw/2,by+bh+22,'distributor plate','text-anchor="middle" font-size="12"');
 var lift=u<.5?0:u<3.5?(u-.5)/3*70:70+ (u-3.5)*20,top=by+bh-60-lift;
 var n=70;for(var i=0;i<n;i++){var rx=(sin(i*12.9898)*43758.5453)%1,ry=(sin(i*78.233)*12345.678)%1;rx=Math.abs(rx);ry=Math.abs(ry);
  var x=bx+8+rx*(bw-16),y0=by+bh-14-ry*50,y=y0,col=i%7==0?'#e8e2d0':i%5==0?'#e0643c':'#b08a4a';
  if(u>=.5&&u<3.5){y=y0-ry*lift*.9+4*sin(p*12+i)}else if(u>=3.5){y=by+bh-14-(((ry+p*(.4+rx*.8))%1)*(bh-30))}
  g+=ci(x,y,3.5,col)}
 if(u>=.5&&u<3.5){for(i=0;i<5;i++){var bxp=bx+30+i*45,byp=by+bh-20-((p*2+i*.23)%1)*(lift+40);g+=ci(bxp,byp,7+((p*2+i*.23)%1)*7,'rgba(255,255,255,.5)','#6a8bb0')}}
 g+=rc(bx+bw+30,by-20,60,70,'#dfe3e8','#666')+tx(bx+bw+60,by-26,'cyclone','text-anchor="middle" font-size="12"');
 if(u>=3.5){g+=arrow(bx+bw,by+10,bx+bw+30,by+10,'#7a8089',3)+arrow(bx+bw+60,by+50,bx+bw+60,by+bh-20,'#b08a4a',3)+arrow(bx+bw+60,by+bh-20,bx+bw,by+bh-20,'#b08a4a',3)+tx(bx+bw+70,by+110,'solids return','font-size="12" fill="#b08a4a"')}
 for(i=0;i<5;i++){g+=arrow(bx+30+i*45,by+bh+50,bx+30+i*45,by+bh+8,'rgba(46,123,214,.7)',3)}
 g+=tx(bx+bw/2,by+bh+44,'air in','text-anchor="middle" font-size="12" fill="#2e7bd6"')+tx(40,by+20,'850 °C','font-size="14" fill="#c43d52"')+tx(40,by+44,c.r,'font-size="14"')+tx(bx-6,by+60,'limestone + fuel','text-anchor="end" font-size="11"');
 return g}});

/* ---------- 3. Natural draught ---------- */
A.push({id:'draught',vh:380,icon:'🏭',title:'Natural draught: height and gas temperature',session:'Unit III, draught and simple problems',
why:'The hot gas in the chimney is lighter than the outside air. That weight difference, taken over the height, pulls air through the furnace without any fan.',
ta:'Chimney உயரம் கூடினால் draught கூடும்; gas குளிர்ந்தால் draught குறையும்.',
predict:'The flue gas leaving the boiler is cooled (for example by an economiser). What happens to the natural draught?',
answer:'It falls. The gas density gets closer to the air density, so the weight difference per metre of chimney becomes smaller. Cool gas needs a taller chimney or a fan.',
period:8,loop:1,
ctl:[{id:'H',t:'range',l:'Chimney height H',min:20,max:80,step:5,val:40,u:' m'},{id:'tg',t:'range',l:'Flue gas temperature',min:120,max:350,step:10,val:300,u:' °C'},{id:'ta',t:'range',l:'Outside air',min:10,max:45,step:5,val:30,u:' °C'}],
caps:function(){return[[0,'Cold outside air is heavier than the hot gas inside the chimney.'],[.4,'The weight difference over the chimney height is the draught, h = 353 H [1/Ta − (m+1)/(m Tg)] mm of water.'],[.75,'Taller chimney or hotter gas gives more draught. Compare it with the illustrative 25 mm needed.']]},
calc:function(v){var M=20,Ta=+v.ta+273,Tg=+v.tg+273,h=353*v.H*(1/Ta-(M+1)/(M*Tg));return{h:h,Pa:h*9.81,ok:h>=25}},
read:function(v,c){return 'h = 353 × '+v.H+' × [1/'+(+v.ta+273)+' − 21/(20 × '+(+v.tg+273)+')] = <b>'+f(c.h,1)+' mm of water</b> ('+f(c.Pa,0)+' Pa). '+(c.ok?'Enough for the illustrative 25 mm needed.':'<b>Short.</b> Add an induced draught fan or a taller chimney.')+' (air to fuel ratio m = 20 assumed).'},
render:function(p,v,c){var g=rc(0,0,640,380,'#f7f9fc'),H=+v.H,ch=60+H*3,cx=300,by=340;
 g+=rc(40,by-80,150,80,'#e9d9c8','#8a5a2a')+tx(115,by-34,'boiler','text-anchor="middle" font-size="13"')+rc(190,by-30,110,22,'#dfe3e8','#666')+tx(245,by-14,'flue','text-anchor="middle" font-size="11"');
 g+=pg([[cx,by-30],[cx+60,by-30],[cx+48,by-ch],[cx+12,by-ch]],'#d5d8dd','#666');g+=rc(cx-4,by-30,68,30,'#d5d8dd','#666');
 var sp=cl(c.h/25,.05,1.6);
 for(var i=0;i<7;i++){var q=((p*sp*1+i/7)%1),y=by-30-q*(ch-40),x=cx+30+3*sin(q*9+i);g+=ci(x,y,6,'rgba(224,100,60,'+(0.8-q*.4)+')')}
 g+=arrow(60,by-100,60,by-85,'#2e7bd6',3)+dots([[20,by-120],[60,by-60],[120,by-20]],4,p*sp,'#2e7bd6',4);
 g+=tx(cx+30,by-ch-8,'Tg = '+v.tg+' °C','text-anchor="middle" font-size="13" fill="#c43d52"')+ln(cx+90,by,cx+90,by-ch,'#555',2)+arrow(cx+90,by-ch/2+10,cx+90,by-ch,'#555',1)+tx(cx+98,by-ch/2,'H = '+H+' m','font-size="13"');
 g+=tx(110,by+22,'air Ta = '+v.ta+' °C','font-size="12" fill="#2e7bd6"');
 g+=rc(470,60,140,24,'#fff','#ccd')+rc(472,62,136*cl(c.h/80,0,1),20,c.ok?'#14877c':'#c43d52')+tx(540,102,'draught '+f(c.h,1)+' mm','text-anchor="middle" font-size="12"');
 g+=ln(472+136*25/80,56,472+136*25/80,88,'#333',2)+tx(472+136*25/80,50,'25 needed','text-anchor="middle" font-size="11"');return g}});

/* ---------- 4. Surface condenser ---------- */
A.push({id:'condenser',vh:360,icon:'🧊',title:'Surface condenser: cooling water and back pressure',session:'Unit III, condensers and simple problems',
why:'Condensing the exhaust steam at low pressure lets the turbine expand further and give more work. The cooling water decides how low that pressure can be.',
ta:'Cooling water சூடாக இருந்தால் condensing temperature கூடும்; condenser pressure கூடும்; turbine output குறையும்.',
predict:'The cooling water entering the condenser becomes warmer in summer. What happens to the condenser pressure?',
answer:'It rises, because the steam must condense at a higher temperature to give its heat to the warmer water, and the saturation pressure goes up with temperature. The turbine output falls.',
period:8,loop:1,
ctl:[{id:'t1',t:'range',l:'Cooling water inlet t1',min:20,max:38,step:1,val:25,u:' °C'},{id:'dt',t:'range',l:'Cooling water rise Δt',min:6,max:14,step:1,val:10,u:' K'}],
caps:function(){return[[0,'Exhaust steam enters at the top and flows over the tubes. The cooling water flows inside the tubes.'],[.4,'The steam gives its latent heat to the water and condenses on the tube surface.'],[.75,'The condensate collects in the hotwell. The air ejector removes the air that leaks in, to hold the vacuum.']]},
calc:function(v){var S=[[25,3.169],[30,4.247],[35,5.629],[40,7.385],[45,9.595],[50,12.352],[55,15.763],[60,19.947]],t1=+v.t1,dt=+v.dt,ts=t1+dt+5,pp=S[S.length-1][1];
 if(ts<=S[0][0])pp=S[0][1];else for(var i=1;i<S.length;i++){if(ts<=S[i][0]){var a=S[i-1],b=S[i];pp=a[1]+(b[1]-a[1])*(ts-a[0])/(b[0]-a[0]);break}}
 return{ts:ts,p:pp,mw:24000/(4.19*dt)}},
read:function(v,c){return 'Steam 10 kg/s with latent heat taken as 2400 kJ/kg: Q = <b>24 000 kW</b>. Water flow = 24 000 ÷ (4.19 × '+v.dt+') = <b>'+f(c.mw,0)+' kg/s</b>. Condensing temperature = '+v.t1+' + '+v.dt+' + 5 = <b>'+c.ts+' °C</b>, so the pressure is about <b>'+f(c.p,2)+' kPa</b> absolute. (Terminal difference 5 K assumed.)'},
render:function(p,v,c){var g=rc(0,0,640,360,'#f7f9fc'),sx=150,sy=70,sw=340,sh=190;
 g+=rc(sx,sy,sw,sh,'#fff','#555','rx="14"')+tx(sx+sw/2,sy-24,'exhaust steam in','text-anchor="middle" font-size="12" fill="#7a8089"')+arrow(sx+sw/2,sy-20,sx+sw/2,sy+10,'#7a8089',4);
 for(var r=0;r<4;r++)for(var k=0;k<9;k++){var x=sx+30+k*35,y=sy+30+r*30;g+=ci(x,y,9,'#cfe3f7','#2e7bd6','stroke-width="2"')}
 for(var i=0;i<10;i++){var q=((p*1.2+i/10)%1),x2=sx+25+((i*37)%290),y2=sy+10+q*(sh-60);g+=ci(x2,y2,3.5,q>.75?'#2e7bd6':'rgba(122,128,137,.8)')}
 g+=rc(sx+20,sy+sh-30,sw-40,24,'#9ec5ee','#2e7bd6')+tx(sx+sw/2,sy+sh-13,'hotwell: condensate','text-anchor="middle" font-size="12"');
 g+=arrow(60,sy+75,sx,sy+75,'#2e7bd6',4)+tx(60,sy+62,'water in t1 = '+v.t1+' °C','font-size="12" fill="#2e7bd6"')+arrow(sx+sw,sy+75,sx+sw+90,sy+75,'#c43d52',4)+tx(sx+sw+90,sy+62,'out '+(+v.t1+ +v.dt)+' °C','text-anchor="end" font-size="12" fill="#c43d52"');
 g+=rc(sx+sw+10,sy+sh-60,100,34,'#eef3fb','#1f3864')+tx(sx+sw+60,sy+sh-38,'air ejector','text-anchor="middle" font-size="12"');
 g+=rc(40,290,560,24,'#fff','#ccd')+rc(42,292,556*cl(c.p/20,0,1),20,c.p>8?'#c43d52':'#14877c')+tx(320,336,'condenser pressure '+f(c.p,2)+' kPa (bar graph full scale 20 kPa)','text-anchor="middle" font-size="12"');return g}});

/* ---------- 5. Cooling tower ---------- */
A.push({id:'tower',vh:380,icon:'🗼',title:'Cooling tower: range and approach',session:'Unit III, cooling towers',
why:'The condenser water must be cooled before it is used again. A cooling tower does this by letting a small part of the water evaporate into the air.',
ta:'நீரின் சிறிய பகுதி ஆவியாகும்போது மீதி நீர் குளிரும். Cold water wet-bulb temperature-க்கு கீழே போகாது.',
predict:'On a very humid day the wet-bulb temperature of the air is higher. What happens to the cold water leaving the tower?',
answer:'It leaves warmer, because the cold water can only be cooled towards the wet-bulb temperature of the air, and never below it. The approach is the gap above the wet-bulb temperature.',
period:9,loop:1,
ctl:[{id:'wb',t:'range',l:'Wet-bulb temperature',min:18,max:30,step:1,val:25,u:' °C'},{id:'ap',t:'range',l:'Approach',min:3,max:8,step:1,val:5,u:' K'},{id:'rg',t:'range',l:'Range',min:5,max:12,step:1,val:8,u:' K'}],
caps:function(){return[[0,'Hot water from the condenser is sprayed at the top of the tower and falls over the fill.'],[.4,'Cool air rises through the fill. A little of the water evaporates and takes its latent heat from the rest.'],[.75,'Cold water collects in the basin, at the approach above the wet-bulb temperature, and returns to the condenser.']]},
calc:function(v){var cold=+v.wb+ +v.ap,hot=cold+ +v.rg;return{cold:cold,hot:hot}},
read:function(v,c){return 'Cold water = wet-bulb + approach = '+v.wb+' + '+v.ap+' = <b>'+c.cold+' °C</b>. Hot water = cold + range = '+c.cold+' + '+v.rg+' = <b>'+c.hot+' °C</b>. Range = hot − cold = <b>'+v.rg+' K</b>; approach = cold − wet-bulb = <b>'+v.ap+' K</b>.'},
render:function(p,v,c){var g=rc(0,0,640,380,'#f7f9fc'),cx=320;
 g+=pg([[cx-110,330],[cx+110,330],[cx+70,200],[cx+60,60],[cx-60,60],[cx-70,200]],'#e3e6ea','#666');
 g+=rc(cx-100,300,200,30,'#9ec5ee','#2e7bd6')+tx(cx,320,'basin '+c.cold+' °C','text-anchor="middle" font-size="12"');
 for(var i=0;i<12;i++){var q=((p*1.3+i/12)%1),x=cx-50+((i*29)%100),y=90+q*200;g+=ci(x,y,3.5,'rgba(196,61,82,'+(1-q*.6)+')')}
 for(i=0;i<5;i++){var q3=((p*1.1+i/5)%1);g+=ci(cx-60+((i*37)%120),320-q3*250,5,'rgba(46,123,214,.6)')}
 g+=arrow(40,330,cx-100,300,'#2e7bd6',3)+arrow(600,330,cx+100,300,'#2e7bd6',3)+tx(40,350,'cool air in','font-size="12" fill="#2e7bd6"')+tx(cx,44,'warm moist air out','text-anchor="middle" font-size="12" fill="#7a8089"');
 g+=arrow(70,90,cx-60,90,'#c43d52',4)+tx(70,76,'hot water in '+c.hot+' °C','font-size="12" fill="#c43d52"')+arrow(cx+100,350,cx+200,350,'#2e7bd6',4)+tx(cx+205,354,'cold out '+c.cold+' °C','font-size="12" fill="#2e7bd6"');
 g+=tx(530,150,'range '+v.rg+' K','font-size="13"')+tx(530,175,'approach '+v.ap+' K','font-size="13"')+tx(530,200,'wet-bulb '+v.wb+' °C','font-size="13"');return g}});

var PO={boilers:['The water tube boiler','The fire tube boiler','Both recover at the same speed'],fbc:['It bubbles, then at high velocity becomes circulating','It stays still','It melts'],draught:['It falls','It rises','It stays the same'],condenser:['It rises','It falls','It stays the same'],tower:['It leaves warmer','It leaves colder','It does not change']};
A.forEach(function(a){a.opts=PO[a.id]});
window.CMEANIM=A;
})();
