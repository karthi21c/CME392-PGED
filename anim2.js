/* CME392 Unit II animations: one small engine (play, pause, step, speed, scrub) + original animations.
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

/* ---------- 1. Travelling-grate stoker zones ---------- */
A.push({id:'stoker',vh:340,icon:'⚙️',title:'Travelling-grate stoker: the four zones',session:'Unit II, stoker firing',
why:'Coal rides on a slowly moving grate. On its way it dries, ignites, burns and turns to ash. The grate speed and the air from below must match, or coal is wasted.',
ta:'Coal grate மேல் மெதுவாக நகரும்போது காயும், பற்றும், எரியும், சாம்பல் ஆகும். Grate speed அதிகமானால் எரியாத coal சாம்பலுடன் வெளியே போகும்.',
predict:'The grate speed is increased a lot while the coal feed stays the same. What happens to the carbon in the ash?',
answer:'Unburnt carbon in the ash rises, because the coal spends less time on the grate and leaves before it has burnt out. Speed and air must be matched to the coal and the load.',
period:12,loop:1,
ctl:[{id:'sp',t:'range',l:'Grate speed',min:.1,max:.6,step:.05,val:.3,u:' m/min'},{id:'air',t:'range',l:'Air under the grate',min:60,max:140,step:10,val:100,u:' % of design'}],
caps:function(){return[[0,'Coal falls from the hopper onto the moving grate. The bed thickness is set by the gate.'],[.25,'Zone 1: drying and ignition. Moisture leaves and the surface is lit by the hot arch.'],[.5,'Zone 2: volatile matter burns above the bed with a long flame, and fixed carbon begins to glow.'],[.75,'Zone 3: fixed carbon burns with air from below. Zone 4: ash burns out and drops into the ash pit.']]},
calc:function(v){var L=4.0,sp=+v.sp,t=L/sp,tn=10,ok=cl(t/tn,0,1.4),uc=cl(1.5+Math.max(0,(1-ok))*40+Math.max(0,(v.air<80?(80-v.air)*.3:0)),1,60);return{t:t,ok:ok,uc:uc}},
read:function(v,c){return 'Time on the grate (4 m long) = length ÷ speed = 4 ÷ '+v.sp+' ≈ <b>'+f(c.t,0)+' min</b> · illustrative unburnt carbon in ash ≈ <b>'+f(c.uc,0)+'%</b>. Teaching model: it shows the trend, not plant data.'},
render:function(p,v,c){var g='',gx=60,gw=420,gy=210,sp=+v.sp*3;g+=rc(0,0,640,340,'#f7f9fc');
 g+=rc(gx-20,40,gw+40,18,'#8c93a0','#555')+pg([[gx-20,40],[gx+60,40],[gx+40,120],[gx-20,120]],'#d9dde3','#888')+tx(gx+10,32,'hopper','font-size="12"');
 g+=pg([[gx+gw*.42,58],[gx+gw+20,58],[gx+gw+20,150],[gx+gw*.78,110]],'#e6d5c4','#a48','stroke-dasharray="4 3"')+tx(gx+gw*.64,76,'ignition arch','text-anchor="middle" font-size="11" fill="#7a4a2a"');
 var zc=['#8a6d3b','#e0643c','#c43d52','#8a8f98'],zn=['1 Drying and ignition','2 Volatiles burn','3 Char burns','4 Ash burnout'];
 for(var z=0;z<4;z++){var x0=gx+gw*z/4;g+=rc(x0,gy+22,gw/4,16,zc[z],'#fff','opacity=".25"')+tx(x0+gw/8,gy+56,zn[z],'text-anchor="middle" font-size="11"');
  var fl=z==1?.9:z==2?.7:z==0?.25:0;if(fl>0){for(var k=0;k<5;k++){var fx=x0+gw/8+(k-2)*gw/12,fh=(24+14*sin(p*20+k+z))*fl*(v.air/100);g+=pg([[fx-9,gy],[fx,gy-fh],[fx+9,gy]],z==1?'rgba(255,170,30,.8)':'rgba(224,100,60,.75)')}}}
 g+=rc(gx,gy,gw,22,'#4a5568','#222')+'<g>';for(var i=0;i<22;i++){var ux=gx+((i/22+p*sp)%1)*gw;g+=ln(ux,gy+22,ux,gy+10,'#c9ced6',3)}g+='</g>';
 var bed=function(x){var u=(x-gx)/gw;return gy-(u<.82?18-u*14:Math.max(2,10-(u-.82)*50))};
 g+='<path d="M'+gx+' '+gy+' '+[0,.1,.25,.4,.55,.7,.82,.92,1].map(function(u){return'L'+f(gx+gw*u)+' '+f(bed(gx+gw*u))}).join(' ')+' L'+(gx+gw)+' '+gy+'Z" fill="#3a3a3a"/>';
 for(var j=0;j<4;j++){var ax=gx+gw*(j+.5)/4;g+=arrow(ax,gy+100,ax,gy+44,'rgba(46,123,214,.7)',3*(v.air/100))}
 g+=tx(gx+gw/2,gy+120,'Primary air from below, in compartments','text-anchor="middle" font-size="12" fill="#2e7bd6"');
 g+=pg([[gx+gw,gy],[gx+gw+60,gy+10],[gx+gw+60,gy+80],[gx+gw,gy+80]],'#a9a39a','#666')+tx(gx+gw+30,gy+96,'ash pit','text-anchor="middle" font-size="12"');
 g+=arrow(gx+gw*.3,gy-40,gx+gw*.9,gy-40,'#a06b00',3)+tx(gx+gw*.6,gy-48,'grate travel →','text-anchor="middle" font-size="12" fill="#a06b00"');
 g+=rc(520,40,100,24,'#fff','#ccd')+rc(522,42,96*c.uc/60,20,c.uc>20?'#c43d52':'#14877c')+tx(570,80,'Unburnt C in ash','text-anchor="middle" font-size="11"');return g}});

/* ---------- 2. Fluidised bed regimes ---------- */
A.push({id:'fbc',vh:340,icon:'🫧',title:'Fluidised bed: from still bed to circulating bed',session:'Unit II, FBC boilers',
why:'Air blown up through hot sand and coal makes the bed behave like a boiling liquid. Burning stays near 850 °C, and limestone in the bed catches sulphur dioxide.',
ta:'Air வேகம் கூடக்கூட bed திரவம் போல கொதிக்கும். 850 °C-ல் எரிவதால் SO₂ limestone-ல் பிடிபடும்.',
predict:'The air velocity through the bed is raised well above the minimum fluidising velocity. What happens to the bed?',
answer:'First it bubbles like a boiling liquid. At much higher velocity the particles are carried up with the gas, caught by a cyclone and returned: that is the circulating fluidised bed (CFB).',
period:10,loop:1,
ctl:[{id:'r',t:'range',l:'Air velocity ÷ minimum fluidising velocity',min:.5,max:12,step:.5,val:3,u:' x'},{id:'ca',t:'range',l:'Limestone added (Ca/S molar ratio)',min:0,max:3,step:.5,val:2,u:''}],
caps:function(){return[[0,'Air enters through the distributor plate at the bottom of the bed of hot sand, ash and coal.'],[.4,'Below the minimum velocity the bed stays still. Above it the particles float and bubbles rise: a bubbling bed.'],[.75,'At high velocity particles leave with the gas, are caught in the cyclone and fed back: a circulating bed. Limestone (CaCO₃) turns to CaO and captures SO₂ as CaSO₄.']]},
calc:function(v){var reg=v.r<1?0:v.r<6?1:2,sx=1-Math.exp(-1.3*v.ca);return{reg:reg,sx:sx}},
read:function(v,c){return 'Regime: <b>'+['fixed bed (not fluidised)','bubbling bed (BFB)','circulating bed (CFB)'][c.reg]+'</b> · bed at about 850 °C · illustrative SO₂ capture ≈ <b>'+f(c.sx*100,0)+'%</b> at Ca/S = '+v.ca+'. Shows the trend only; real capture depends on the plant. Textbook range: BFB for small units, CFB for larger units.'},
render:function(p,v,c){var g='',bx=90,bw=260,by=290,reg=c.reg,top=reg==0?240:reg==1?200:90;g+=rc(0,0,640,340,'#f7f9fc')+rc(bx-8,60,bw+16,240,'#fff','#555','stroke-width="3"');
 g+=rc(bx,by,bw,10,'#555')+tx(bx-6,by+8,'distributor plate','text-anchor="end" font-size="12"');
 for(var i=0;i<6;i++){var ax=bx+30+i*(bw-60)/5;g+=arrow(ax,by+60>330?330:by+55,ax,by+14,'rgba(46,123,214,.75)',2+min(4,v.r/3))}
 var n=reg==0?60:reg==1?90:70;for(var k=0;k<n;k++){var s1=(k*7919)%1000/1000,s2=(k*104729)%1000/1000,x=bx+8+s1*(bw-16),y0=by-6-s2*(by-top);
  var jig=reg==0?0:(reg==1?6:14)*sin(p*20+k);var y=reg==2?(by-6-((s2+p*(.4+s1))%1)*(by-70)):y0+jig;g+=ci(x+jig*.4,y,3.2,k%3==0?'#2f2a26':(k%3==1?'#d9b779':'#bdb3a4'))}
 if(reg>0){for(var b=0;b<5;b++){var bxx=bx+30+b*(bw-60)/4,by2=by-((p*2+b*.2)%1)*(by-top);g+=ci(bxx,by2,5+((by-by2)/12),'rgba(255,255,255,.55)','#999')}}
 g+=rc(bx,top-3,bw,3,reg?'#e0643c':'#999');g+=tx(bx+bw+12,top+4,'bed surface','font-size="11"');
 g+=tx(bx+10,78,'Furnace, about 850 °C','font-size="13" fill="#c43d52"');
 if(reg==2){g+=pl([[bx+bw,80],[bx+bw+50,80]],'#8a8f98',6)+pg([[bx+bw+50,60],[bx+bw+130,60],[bx+bw+110,150],[bx+bw+70,150]],'#d9dde3','#666')+tx(bx+bw+90,52,'cyclone','text-anchor="middle" font-size="12"')+pl([[bx+bw+90,150],[bx+bw+90,265],[bx+bw,265]],'#8a6d3b',5)+tx(bx+bw+98,215,'solids return','font-size="11"')+arrow(bx+bw+90,60,bx+bw+90,30,'#7a8089',4)+tx(bx+bw+98,26,'flue gas','font-size="11"')}
 else{g+=arrow(bx+bw/2,60,bx+bw/2,24,'#7a8089',4)+tx(bx+bw/2+8,28,'flue gas','font-size="11"')}
 g+=tx(520,300,'Limestone ▶ bed','font-size="12" fill="#14877c"');g+=rc(500,210+30,120,16,'#fff','#ccd')+rc(502,242,116*c.sx,12,'#14877c')+tx(560,276,'SO₂ captured','text-anchor="middle" font-size="11"');return g}});

/* ---------- 3. Electrostatic precipitator ---------- */
A.push({id:'esp',vh:330,icon:'⚡',title:'Electrostatic precipitator: catching fly ash',session:'Unit II, dust collection',
why:'Dust-laden gas passes between charged wires and plates. The dust takes a charge and is pulled to the plate, then rapped off into a hopper. ESPs handle huge gas volumes with low pressure drop.',
ta:'Wire-ல் உள்ள corona தூசியை charge செய்கிறது; தூசி plate-க்கு இழுக்கப்படுகிறது. Plate area கூடினால் efficiency கூடும்.',
predict:'The gas flow through the ESP is halved while everything else stays the same. What happens to the collection efficiency?',
answer:'It rises. Dust stays longer between the plates, so more of it reaches them. In the Deutsch relation, η = 1 − exp(−wA/Q), halving Q doubles the exponent.',
period:10,loop:1,
ctl:[{id:'A',t:'range',l:'Collecting plate area A',min:2000,max:10000,step:500,val:6000,u:' m²'},{id:'Q',t:'range',l:'Gas flow Q',min:100,max:500,step:25,val:300,u:' m³/s'},{id:'w',t:'range',l:'Migration velocity w',min:.03,max:.15,step:.01,val:.08,u:' m/s'}],
caps:function(){return[[0,'Dusty gas enters between the plates.'],[.3,'The corona around the high-voltage wires charges the dust particles.'],[.6,'Charged dust drifts to the earthed plates. The fraction caught follows η = 1 − exp(−wA/Q).'],[.85,'The plates are rapped. The dust cake falls into the hopper for ash handling.']]},
calc:function(v){var e=1-Math.exp(-v.w*v.A/v.Q);return{e:e}},
read:function(v,c){return 'Deutsch: η = 1 − exp(−wA/Q) = 1 − exp(−'+f(v.w*v.A/v.Q,2)+') = <b>'+f(c.e*100,1)+'%</b>. At w = 0.08 m/s, A = 6000 m², Q = 300 m³/s the answer is 79.8%; halving Q gives 95.9%.'},
render:function(p,v,c){var g='',x0=130,x1=470,yT=50,yB=250;g+=rc(0,0,640,330,'#f7f9fc')+rc(x0,yT,x1-x0,yB-yT,'#fff','#555','stroke-width="2"');
 [x0+30,x0+110,x0+190,x0+270].forEach(function(px){g+=rc(px-3,yT,6,yB-yT-20,'#7a8089','#444')});
 [x0+70,x0+150,x0+230,x0+310].forEach(function(wx){g+=ln(wx,yT-18,wx,yB-40,'#c43d52',2)+ci(wx,yT+60,3,'#c43d52')+ci(wx,yT+130,3,'#c43d52')});
 g+=tx(x0+2,yT-24,'earthed plates (grey) and high-voltage wires (red)','font-size="11"');
 var n=36,catch_=Math.round(n*c.e);for(var k=0;k<n;k++){var s=(k*7919%1000)/1000,u=(p*1.1+k/n)%1,lane=Math.floor((k*13)%4),wx=x0+70+lane*80,pxn=wx+(k%2?-40:40);var y=yT+10+u*(yB-yT-50),caught=k<catch_,
  prog=u<.3?0:cl((u-.3)/.4,0,1),x=wx+(s-.5)*20;if(caught){x=x+(pxn-x)*prog}var col=u<.3?'#8a8f98':(caught?'#c43d52':'#8a8f98');g+=ci(x,y+(u>.85&&caught?0:0),3.2,col)}
 g+=pg([[x0,yB],[x1,yB],[x1-60,yB+50],[x0+60,yB+50]],'#cfd4da','#666')+tx((x0+x1)/2,yB+40,'hopper: collected ash','text-anchor="middle" font-size="12"');
 g+=arrow(30,150,x0-6,150,'#7a8089',5)+tx(30,138,'dusty gas in','font-size="12"')+arrow(x1+6,150,x1+90,150,'#aab0b8',4)+tx(x1+6,138,'cleaner gas out','font-size="12"');
 g+=rc(520,200,100,16,'#fff','#ccd')+rc(522,202,96*c.e,12,c.e>.95?'#14877c':'#e0643c')+tx(570,236,'efficiency '+f(c.e*100,1)+'%','text-anchor="middle" font-size="11"');
 if(p>.82)g+=tx((x0+x1)/2,yT+30,'RAP! RAP!','text-anchor="middle" font-size="20" fill="#a06b00"');return g}});

/* ---------- 4. Purge, light-off and MFT ---------- */
A.push({id:'mft',vh:360,icon:'🛡️',title:'Safe start-up and trip: purge, light-off, MFT',session:'Unit II, FSSS and BMS',
why:'A furnace full of unburnt fuel and air can explode. So the burner management system purges first, lights the igniter, then the fuel, and trips every fuel valve at once on the Master Fuel Trip.',
ta:'முதலில் purge, பிறகு igniter, பிறகு fuel. ஆபத்து வந்தால் MFT எல்லா fuel-ஐயும் உடனே நிறுத்தும்.',
predict:'After a Master Fuel Trip, what must be done before fuel can be fired again?',
answer:'The furnace must be purged again with air, and the trip cause must be cleared and reset. Only then can the light-off sequence start. This prevents firing into unburnt fuel.',
period:14,loop:1,
ctl:[{id:'tr',t:'sel',l:'Trip cause',o:[['none','No trip (normal start-up)'],['flame','Loss of all flame'],['fd','Both FD fans tripped'],['man','Operator presses both MFT buttons']]}],
caps:function(c){return[[0,'Step 1, purge: fans on, air flow held in the purge band (30 to 40% of full flow) long enough to sweep out any unburnt fuel.'],[.28,'Step 2: permissives are satisfied, so the igniter is lit and its flame is proven by the scanner.'],[.5,'Step 3: main fuel is admitted. The scanners prove each flame. The furnace is firing normally.'],[.7,c.trip?'MFT! '+c.msg+' All fuel valves close, mills and feeders trip, igniters shut. Air flow is kept to sweep the furnace.':'No trip: the unit keeps firing. Change the trip cause to see MFT.'],[.88,c.trip?'Restart is blocked until the furnace is purged again and the trip is reset. This is a new purge, not a shortcut.':'Normal running.']]},
calc:function(v){var m={none:'',flame:'All flame has been lost.',fd:'Both forced-draught fans are off, so there is no combustion air.',man:'Two manual trip buttons are pressed together.'};return{trip:v.tr!='none',msg:m[v.tr]}},
read:function(v,c){return c.trip?'<b>Trip: '+c.msg+'</b> Fuel valves shut. After MFT: purge, reset, then light-off again. First-out annunciation records the first cause.':'Normal sequence: <b>purge → igniter → main fuel</b>. Source slide lists the MFT conditions (drum level, furnace pressure, fans, air flow below purge value, flame loss, fuel loss and others).'},
render:function(p,v,c){var g='',trip=c.trip&&p>=.7,fuel=p>=.5&&!trip,ign=p>=.28&&!trip,air=trip?(v.tr=='fd'?5:35):p<.28?35:p<.5?35:55;g+=rc(0,0,640,360,'#f7f9fc');
 var fx=240,fy=60,fw=160,fh=200;g+=rc(fx,fy,fw,fh,'#fff','#555','stroke-width="3"');
 if(fuel)for(var k=0;k<6;k++){var h=70+20*sin(p*30+k);g+=pg([[fx+16+k*24,fy+fh],[fx+28+k*24,fy+fh-h],[fx+40+k*24,fy+fh]],'rgba(255,150,30,.85)')}
 else if(ign){g+=pg([[fx+20,fy+fh-10],[fx+30,fy+fh-40-6*sin(p*30)],[fx+40,fy+fh-10]],'rgba(255,200,60,.95)')}
 if(p<.28&&!(trip))for(var s=0;s<5;s++){var yy=fy+fh-((p*6+s*.2)%1)*fh;g+=ci(fx+20+s*30,yy,5,'rgba(46,123,214,.45)')}
 g+=tx(fx+fw/2,fy-8,'furnace','text-anchor="middle" font-size="13"');
 g+=arrow(60,fy+fh-30,fx-4,fy+fh-30,'#2e7bd6',3+air/20)+tx(60,fy+fh-40,'air','font-size="12" fill="#2e7bd6"');
 g+=rc(60,fy+fh+40,170,16,'#fff','#ccd')+rc(62,fy+fh+42,166*air/100,12,'#2e7bd6')+rc(60+170*.3,fy+fh+36,170*.1,24,'rgba(20,135,124,.35)')+tx(145,fy+fh+74,'air flow (purge band shaded)','text-anchor="middle" font-size="11"');
 g+=pl([[470,fy+fh-30],[fx+fw,fy+fh-30]],'#8a6d3b',5)+rc(430,fy+fh-44,26,28,fuel?'#14877c':'#c43d52','#333')+tx(443,fy+fh-50,'fuel valve','text-anchor="middle" font-size="11"')+tx(443,fy+fh-2,fuel?'OPEN':'SHUT','text-anchor="middle" font-size="11" fill="'+(fuel?'#14877c':'#c43d52')+'"');
 g+=rc(430,fy+fh+20,26,20,ign?'#14877c':'#8a8f98','#333')+tx(443,fy+fh+55,'igniter '+(ign?'ON':'OFF'),'text-anchor="middle" font-size="11"');
 var st=trip?'MFT':p<.28?'PURGE':p<.5?'LIGHT-OFF':'RUNNING';var col=trip?'#c43d52':p<.28?'#2e7bd6':p<.5?'#e0643c':'#14877c';
 g+=rc(440,24,170,40,col,'#222','rx="8"')+tx(525,50,st,'text-anchor="middle" font-size="20" fill="#fff"');
 g+=tx(440,92,'Scanner: '+(fuel||ign?'flame proven':'no flame'),'font-size="12"')+tx(440,110,'Purge complete: '+(p>=.28?'yes':'no'),'font-size="12"');
 if(trip&&p>=.88)g+=tx(320,320,'Restart blocked: purge again and reset first','text-anchor="middle" font-size="14" fill="#c43d52"');return g}});


/* ---------- 5. Cyclone separator ---------- */
A.push({id:'cyc',vh:330,icon:'🌪️',title:'Cyclone separator: spinning the dust out',session:'Unit II, dust collection',
why:'Gas is made to spin. Heavy dust is thrown outward to the wall and slides down to the hopper, while cleaner gas leaves from the top. It is simple and cheap, the first stage before an ESP.',
ta:'Gas சுழலும்போது கனமான தூசி வெளிப்புறம் தள்ளப்பட்டு hopper-ல் விழும். சுத்தமான gas மேலே போகும்.',
predict:'The gas enters the cyclone faster. What happens to the dust it catches?',
answer:'More dust is caught, especially the finer particles, because the centrifugal force is larger. The price is a larger pressure drop across the cyclone.',
period:9,loop:1,
ctl:[{id:'v',t:'range',l:'Inlet gas speed',min:8,max:30,step:1,val:16,u:' m/s'},{id:'d',t:'range',l:'Dust particle size',min:5,max:100,step:5,val:40,u:' micrometre'}],
caps:function(){return[[0,'Dusty gas enters tangentially at the top and starts to spin.'],[.4,'Centrifugal force throws the heavier dust outward to the wall, and gravity makes it slide down the cone.'],[.8,'Dust falls into the hopper. The cleaner gas turns and leaves up the centre tube.']]},
calc:function(v){var k=v.v*v.d/900,e=1-Math.exp(-k*k*1.6);return{e:Math.min(.99,e)}},
read:function(v,c){return 'Illustrative collection of this size of dust ≈ <b>'+f(c.e*100,0)+'%</b>. Faster gas and larger particles are caught more easily, but a faster gas also costs a bigger pressure drop. Teaching model, not plant data.'},
render:function(p,v,c){var g='',cx=250,top=60;g+=rc(0,0,640,330,'#f7f9fc')+pg([[cx-80,top],[cx+80,top],[cx+80,top+90],[cx+14,top+230],[cx-14,top+230],[cx-80,top+90]],'#fff','#555','stroke-width="3"')+rc(cx-8,top-40,16,100,'#d9dde3','#666')+tx(cx+14,top-26,'clean gas out','font-size="12"')
 +arrow(40,top+20,cx-82,top+20,'#8a8f98',5)+tx(40,top+8,'dusty gas in','font-size="12"')+pg([[cx-24,top+230],[cx+24,top+230],[cx+34,top+290],[cx-34,top+290]],'#cfd4da','#666')+tx(cx+44,top+284,'hopper','font-size="12"');
 var n=26,caught=Math.round(n*c.e);for(var k=0;k<n;k++){var u=(p*1.2+k/n)%1,ang=u*PI*7+k,r=(u<.15?70:70-(u-.15)*10),y=top+20+u*190,gas=k>=caught;var rr=gas?(u<.8?40*(1-u*.5):10):(u<.5?70:68-Math.max(0,u-.5)*60);var yy=gas?(y<top+130?y:top+130-(u-.65)*220):y;var x=cx+rr*Math.cos(ang),xs=gas?x:cx+(rr)*Math.cos(ang);
  g+=ci(xs,Math.max(top-30,yy),3.4,gas?'#b7bcc4':'#8a6d3b')}
 g+=rc(470,60,140,16,'#fff','#ccd')+rc(472,62,136*c.e,12,'#14877c')+tx(540,96,'collected '+f(c.e*100,0)+'%','text-anchor="middle" font-size="12"');return g}});

/* ---------- 6. Tangential (corner) firing ---------- */
A.push({id:'tang',vh:330,icon:'🌀',title:'Corner firing: the rotating fireball',session:'Unit II, burners and arrangement',
why:'Burners in the four corners fire along lines that miss the furnace centre, so the flames spin together as one fireball. The mixing is good and the heat is spread evenly across the furnace.',
ta:'நான்கு corner-லும் burner centre-ஐ தவிர்த்து சுடும். அதனால் நடுவில் ஒரு சுழலும் fireball உருவாகும்.',
predict:'The burners are aimed at a larger imaginary circle in the middle. What happens to the fireball?',
answer:'The swirl gets stronger and the fireball spreads closer to the walls. A smaller circle gives a calmer, more central flame. Designers choose it to avoid slagging and keep the heat even.',
period:8,loop:1,
ctl:[{id:'ci',t:'range',l:'Aim circle size',min:10,max:60,step:5,val:30,u:' % of furnace width'},{id:'ld',t:'range',l:'Load',min:40,max:100,step:10,val:80,u:' %'}],
caps:function(){return[[0,'Plan view of a square furnace. The four corner burners are shown.'],[.4,'Each jet is aimed along a line tangent to a small circle in the centre.'],[.8,'The four jets together turn the gas into a rotating fireball that mixes fuel and air and spreads heat.']]},
calc:function(v){return{sw:v.ci/60,fb:v.ld/100}},
read:function(v,c){return 'Aim circle '+v.ci+'% of the width: <b>'+(v.ci<25?'calm central flame':v.ci<45?'balanced swirl':'strong swirl, flame near the walls')+'</b> at '+v.ld+'% load. Teaching picture; real aim angles come from the furnace designer.'},
render:function(p,v,c){var g='',cx=250,cy=170,S=220,h=S/2;g+=rc(0,0,640,330,'#f7f9fc')+rc(cx-h,cy-h,S,S,'#fff','#555','stroke-width="4"');
 var r=v.ci/100*S/2+10,corn=[[cx-h,cy-h],[cx+h,cy-h],[cx+h,cy+h],[cx-h,cy+h]];
 corn.forEach(function(q,i){var dd=Math.hypot(cx-q[0],cy-q[1]),a=Math.atan2(cy-q[1],cx-q[0])+Math.asin(Math.min(.95,r/dd)),len=dd*.85;var ex=q[0]+len*Math.cos(a),ey=q[1]+len*Math.sin(a);g+=rc(q[0]-8,q[1]-8,16,16,'#e0643c','#333')+arrow(q[0],q[1],ex,ey,'#e0643c',4)});
 var rr=r+20*c.fb;g+=ci(cx,cy,r,'none','#c43d52','stroke-dasharray="5 4" stroke-width="2"');
 for(var k=0;k<28;k++){var a=p*PI*4*(.5+c.sw)+k*2*PI/28,rad=rr*(.35+.65*((k*37)%10)/10);g+=ci(cx+rad*Math.cos(a),cy+rad*Math.sin(a),5,'rgba(255,'+(120+((k*29)%100))+',40,.8)')}
 g+=tx(cx,cy+h+22,'plan view: four corner burners','text-anchor="middle" font-size="12"')+tx(430,120,'dashed circle: aim circle','font-size="12" fill="#c43d52"')+tx(430,150,'orange: burners and jets','font-size="12" fill="#e0643c"');return g}});

var PO={stoker:['Unburnt carbon in the ash rises','It falls','It does not change'],fbc:['It bubbles, then at higher velocity becomes circulating','It stays still','It melts'],esp:['It rises','It falls','It stays the same'],cyc:['More dust is caught, with a larger pressure drop','Less dust is caught','Nothing changes'],tang:['The swirl gets stronger and the fireball spreads toward the walls','The fireball disappears','The flame shortens'],mft:['Purge the furnace again and reset the trip','Open the fuel valve slowly','Switch on the igniter at once']};
A.forEach(function(a){a.opts=PO[a.id]});
window.CMEANIM=A;
})();
