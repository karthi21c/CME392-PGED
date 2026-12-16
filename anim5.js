/* CME392 Unit V animations: one small engine (play, pause, step, speed, scrub) + original animations.
   Illustrative drawings: numbers use standard textbook relations and illustrative values, not data of a real plant. */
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


var WK=[40,38,36,35,36,40,50,62,70,72,70,68,66,65,64,66,70,82,95,100,92,80,62,48];
var HO=[32,30,29,28,29,31,36,42,50,55,58,60,60,58,56,57,60,70,80,84,78,66,52,40];
function order(L){var ix=L.map(function(_,i){return i});ix.sort(function(a,b){return L[b]-L[a]||a-b});var rk=[];ix.forEach(function(h,r){rk[h]=r});return {ix:ix,rk:rk}}
function ease(t){t=cl(t,0,1);return t*t*(3-2*t)}

/* ---------- 1. Load curve to load duration curve ---------- */
A.push({id:'ldc',vh:380,icon:'📉',title:'Load curve to load duration curve',session:'Unit V, session 49: actual load curve and load duration curve',
why:'The power station must meet a demand that changes every hour. Arranging the same loads from highest to lowest shows how long each level of load lasts.',
ta:'அதே loads-ஐ பெரியதிலிருந்து சிறியதாக அடுக்கினால் load duration curve. Area மாறாது; நேரம் மட்டும் தெரியாது.',
predict:'The 24 hourly loads are re-arranged from highest to lowest. What happens to the total area (the energy)?',
answer:'It stays the same. Each bar keeps its height and only its position changes, so the energy and the average load are unchanged. What is lost is the time of day.',
period:12,loop:1,
ctl:[{id:'day',t:'sel',l:'Day',o:[['wk','Working day'],['ho','Holiday']]}],
caps:function(){return[[0,'The hourly loads of one day build up, hour by hour. (Illustrative loads.)'],[.18,'This is the chronological load curve: the peak comes in the evening.'],[.5,'Now the bars slide into order, highest first.'],[.88,'This is the load duration curve: same area, same average, no time of day.']]},
calc:function(v){var L=v.day=='ho'?HO:WK,E=0,pk=0;L.forEach(function(x){E+=x;if(x>pk)pk=x});var o=order(L);return{L:L,E:E,av:E/24,pk:pk,lf:E/24/pk,rk:o.rk,ix:o.ix}},
read:function(v,c){return 'Energy = '+f(c.E,0)+' MWh (area under both curves). Average load = '+f(c.av,1)+' MW. Peak = '+c.pk+' MW. <b>Load factor = '+f(c.av,1)+' / '+c.pk+' = '+f(c.lf,3)+'</b>. Illustrative hourly loads, 1 h bars.'},
render:function(p,v,c){var g=rc(0,0,640,380,'#f7f9fc'),ox=50,oy=330,w=560,h=250,mx=110,bw=w/24;
 g+=ln(ox,oy,ox+w,oy,'#555',2)+ln(ox,oy,ox,oy-h,'#555',2)+tx(ox+4,oy-h-6,'load (MW)','font-size="12"')+tx(ox+w/2,oy+32,p<.5?'hour of the day':'hours (highest load first)','text-anchor="middle" font-size="12"');
 var grow=p<.18?Math.floor(p/.18*24):24,slide=ease((p-.5)/.34);
 for(var i=0;i<24;i++){if(i>=grow)break;var pos=i+(c.rk[i]-i)*slide,x=ox+pos*bw,bh=c.L[i]/mx*h;g+=rc(x+1,oy-bh,bw-2,bh,c.L[i]==c.pk?'#c43d52':'#14877c','#0e5f57');if(slide<0.01&&i%3==0)g+=tx(x+bw/2,oy+14,i,'text-anchor="middle" font-size="10"')}
 var ay=oy-c.av/mx*h;g+=ln(ox,ay,ox+w,ay,'#a06b00',2,'stroke-dasharray="6 4"')+tx(ox+w-4,ay-5,'average '+f(c.av,1)+' MW','text-anchor="end" font-size="11" fill="#a06b00"');
 g+=tx(ox+8,oy-c.pk/mx*h-6,'peak '+c.pk+' MW','font-size="11" fill="#c43d52"');return g}});

/* ---------- 2. Base, intermediate and peak plants ---------- */
A.push({id:'dispatch',vh:380,icon:'⚖️',title:'Base and peak plants on the load duration curve',session:'Unit V, session 54: peak and variable load operation',
why:'No single plant suits the whole load. A plant that is dear to build but cheap to run takes the long hours at the bottom; a plant that is cheap to build but dear to run takes the few hours at the top.',
ta:'Base plant நாள் முழுவதும் ஓடும்; peak plant சில மணி நேரம் மட்டும். Peak plant-ன் load factor மிகக் குறைவு.',
predict:'The load duration curve is shared by a base plant, an intermediate plant and a peak plant. Which plant runs for the fewest hours?',
answer:'The peak plant. It only meets the top of the curve, which lasts a few hours, so its own load factor is low. This is why it should be cheap to build.',
period:12,loop:1,
ctl:[{id:'B',t:'range',l:'Base plant capacity',min:30,max:80,step:5,val:50,u:' MW'},{id:'I',t:'range',l:'Intermediate plant capacity',min:0,max:40,step:5,val:20,u:' MW'}],
caps:function(){return[[0,'The load duration curve of the working day is drawn from the highest load down.'],[.3,'The base plant takes the lowest band: it runs all 24 hours.'],[.6,'The intermediate plant takes the next band, for part of the day.'],[.85,'The peak plant takes the top: a few hours only. (Illustrative loads and capacities.)']]},
calc:function(v){var B=+v.B,I=+v.I,S=order(WK).ix.map(function(h){return WK[h]}),eb=0,ei=0,ep=0,hp=0,hi=0,pkc=0;S.forEach(function(x){eb+=Math.min(x,B);ei+=Math.max(0,Math.min(x-B,I));var r=Math.max(0,x-B-I);ep+=r;if(r>0)hp++;if(x>B)hi++;if(r>pkc)pkc=r});
 return{S:S,B:B,I:I,eb:eb,ei:ei,ep:ep,hp:hp,hi:hi,pkc:pkc,lfp:pkc?ep/(pkc*24):0}},
read:function(v,c){return 'Base: '+f(c.eb,0)+' MWh, runs 24 h. Intermediate: '+f(c.ei,0)+' MWh, runs '+c.hi+' h. <b>Peak plant: '+f(c.pkc,0)+' MW, '+f(c.ep,0)+' MWh, runs '+c.hp+' h, load factor over 24 h = '+f(c.lfp,2)+'</b>. Illustrative.'},
render:function(p,v,c){var g=rc(0,0,640,380,'#f7f9fc'),ox=50,oy=330,w=560,h=250,mx=110,bw=w/24,sw=cl(p*1.1,0,1)*24;
 g+=ln(ox,oy,ox+w,oy,'#555',2)+ln(ox,oy,ox,oy-h,'#555',2)+tx(ox+4,oy-h-6,'load (MW)','font-size="12"')+tx(ox+w/2,oy+32,'hours (highest load first)','text-anchor="middle" font-size="12"');
 for(var i=0;i<24;i++){var fr=cl(sw-i,0,1);if(fr<=0)break;var x=ox+i*bw,s=c.S[i],b=Math.min(s,c.B),m=Math.max(0,Math.min(s-c.B,c.I)),k=Math.max(0,s-c.B-c.I);
  g+=rc(x+1,oy-b/mx*h*fr,bw-2,b/mx*h*fr,'#14877c');g+=rc(x+1,oy-(b+m)/mx*h*fr,bw-2,m/mx*h*fr,'#c98512');g+=rc(x+1,oy-(b+m+k)/mx*h*fr,bw-2,k/mx*h*fr,'#c43d52')}
 g+=rc(470,70,12,12,'#14877c')+tx(488,81,'base','font-size="12"')+rc(470,90,12,12,'#c98512')+tx(488,101,'intermediate','font-size="12"')+rc(470,110,12,12,'#c43d52')+tx(488,121,'peak','font-size="12"');return g}});

/* ---------- 3. Every tariff as a graph ---------- */
A.push({id:'tariff',vh:380,icon:'🔌',title:'Every tariff as a graph',session:'Unit V, session 53: tariff methods',
why:'A tariff is an equation. The graph of the bill against the energy shows at a glance what the consumer pays when nothing is used (the intercept) and for each extra unit (the slope).',
ta:'Tariff = equation. Zero energy-ல் bill = intercept; ஒரு unit-க்கு slope. Two-part-ல் intercept = ax.',
predict:'In a two-part tariff Z = a x + b y, what is the bill when the consumer uses no energy (y = 0)?',
answer:'The demand charge a x, which is above zero. The consumer pays for the capacity kept ready, whether or not energy is used. The graph starts above the origin and rises with slope b.',
period:12,loop:1,
ctl:[{id:'tar',t:'sel',l:'Tariff',o:[['two','Two-part (Hopkinson): Z = a x + b y'],['flat','Flat demand rate: Z = a x'],['str','Straight meter rate: Z = b y'],['blk','Block rate: Z = b₁y₁ + b₂y₂ + …'],['thr','Three-part (Doherty): Z = a x + b y + c']]},{id:'all',t:'sel',l:'Show',o:[['one','This tariff'],['all','All five for comparison']]}],
caps:function(){return[[0,'The consumer has a maximum demand of 2000 kW. The energy used grows along the axis. (Illustrative rates.)'],[.4,'Read the bill where the line meets the vertical axis: that is the bill at zero energy.'],[.8,'Read the slope: the extra bill for each extra million kWh.']]},
calc:function(v){var M=function(t,y){if(t=='flat')return 7.2;if(t=='str')return 5.8*y;if(t=='blk')return y<=1?7*y:(y<=3?7+5.5*(y-1):18+4.5*(y-3));if(t=='two')return 9.6+4*y;return 12+3.6*y};
 var eq={flat:'Z = a x = 2000 × 3600 = Rs 7.2 million (fixed by the demand)',str:'Z = b y = Rs 5.80 per kWh × y',blk:'Z = 7.00 y₁ + 5.50 y₂ + 4.50 y₃ (first 1 million kWh, next 2 million, beyond)',two:'Z = a x + b y = 2000 × 4800 + 4.00 y = Rs 9.6 million + Rs 4.00 per kWh',thr:'Z = a x + b y + c = Rs 9.6 million + Rs 2.4 million + Rs 3.60 per kWh'};
 return{M:M,t:v.tar,all:v.all=='all',eq:eq[v.tar],z6:M(v.tar,6),i0:M(v.tar,0)}},
read:function(v,c){return c.eq+'. Bill at zero energy = <b>Rs '+f(c.i0,1)+' million</b>. Bill at 6 million kWh (load factor 0.34) = <b>Rs '+f(c.z6,1)+' million</b>, an average of <b>Rs '+f(c.z6/6,2)+' per kWh</b>. Illustrative rates.'},
render:function(p,v,c){var g=rc(0,0,640,380,'#f7f9fc'),ox=60,oy=330,w=540,h=250,mx=40,xm=6,col={flat:'#14877c',str:'#2e7bd6',blk:'#c98512',two:'#c43d52',thr:'#6a4c93'},nm={flat:'flat demand',str:'straight meter',blk:'block rate',two:'two-part',thr:'three-part'};
 g+=ln(ox,oy,ox+w,oy,'#555',2)+ln(ox,oy,ox,oy-h,'#555',2)+tx(ox+4,oy-h-6,'bill Z (Rs million)','font-size="12"')+tx(ox+w/2,oy+32,'energy y (million kWh)','text-anchor="middle" font-size="12"');
 for(var k=0;k<=6;k++)g+=tx(ox+k/xm*w,oy+16,k,'text-anchor="middle" font-size="11"');for(k=0;k<=40;k+=10)g+=tx(ox-6,oy-k/mx*h+4,k,'text-anchor="end" font-size="11"')+ln(ox,oy-k/mx*h,ox+w,oy-k/mx*h,'#e3e7ee',1);
 var ys=Math.max(.001,p)*xm,T=c.all?['flat','str','blk','two','thr']:[c.t];
 T.forEach(function(t,j){var pts=[];for(var y=0;y<=ys+1e-9;y+=0.05)pts.push([ox+y/xm*w,oy-c.M(t,y)/mx*h]);g+=pl(pts,col[t],c.all||t==c.t?4:2);var e=pts[pts.length-1];g+=ci(e[0],e[1],6,col[t]);if(c.all)g+=rc(ox+20,96+j*20,12,12,col[t])+tx(ox+38,107+j*20,nm[t],'font-size="12"')});
 var q=c.M(c.t,ys);g+=ln(ox+ys/xm*w,oy,ox+ys/xm*w,oy-q/mx*h,'#999',1,'stroke-dasharray="4 4"')+tx(ox+w,oy-h-6,'y = '+f(ys,1)+' M kWh: Z = '+f(q,1)+' M, average '+f(q/ys,2)+' Rs per kWh','font-size="11" text-anchor="end"');return g}});

var PO={ldc:['It stays the same','It becomes larger','It becomes smaller'],dispatch:['The peak plant','The base plant','The intermediate plant'],tariff:['The demand charge a x, which is above zero','Zero','The energy rate b']};
A.forEach(function(a){a.opts=PO[a.id]});
window.CMEANIM=A;
})();
