/* Shared helpers: navigation, learning mode (guided / self), progress. Everything stays on this device. */
(function(){
var S=window.SITE;
window.CME={
 rd:function(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},
 wr:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},
 mode:function(){return CME.rd('cme_mode','guided')},
 setMode:function(m){CME.wr('cme_mode',m)},
 ymd:function(d){var p=function(n){return(n<10?'0':'')+n};return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())},
 today:function(){var q=new URLSearchParams(location.search).get('today');return q||CME.ymd(new Date())},
 fmt:function(iso){var d=new Date(iso+'T00:00:00');return d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'})},
 esc:function(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')},
 prof:function(){return CME.rd('cme_prof',{reg:'',nick:'',code:''})},
 setProf:function(p){CME.wr('cme_prof',p)},
 api:function(action,data){var u=S.analytics&&S.analytics.endpoint;if(!u)return Promise.resolve({ok:false,error:'off'});var p=CME.prof();
  var body=Object.assign({action:action,reg:p.reg,code:p.code},data);
  return fetch(u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)}).then(function(r){return r.json()}).catch(function(){return{ok:false,error:'network'}})},
 lb:function(set){var u=S.analytics&&S.analytics.endpoint;if(!u)return Promise.resolve({ok:false});return fetch(u+(u.indexOf('?')<0?'?':'&')+'action=lb&set='+encodeURIComponent(set||'')).then(function(r){return r.json()}).catch(function(){return{ok:false}})},
 apiMsg:function(e){return({code:'The class code is not right. Ask your faculty for it.',reg:'This register number is not on the class list. Check the digits.',limit:'Too many sends in one hour. Try again later.',network:'No connection right now. Your score is safe on this device. Try again later.',off:'Not connected yet.'})[e]||'Could not send. Try again later.'},
 done:function(){return CME.rd('cme_done',{})},
 mark:function(k,v){var d=CME.done();if(v)d[k]=1;else delete d[k];CME.wr('cme_done',d)}
};
/* Listen engine: English in an Indian-English voice and Tamil in a Tamil voice, spoken in turn, so Thanglish lines are heard in both languages. */
(function(){
var TA=/[\u0B80-\u0BFF]/,STOP={on:0};
function norm(t){return String(t)
 .replace(/_{2,}/g,' blank ').replace(/\bkJ\/kg\b/g,'kilo joule per kilo gram').replace(/\bMJ\/kg\b/g,'mega joule per kilo gram')
 .replace(/\bkWh\b/g,'kilo watt hour').replace(/\bMWh\b/g,'mega watt hour').replace(/\bGWh\b/g,'giga watt hour')
 .replace(/\bMW\b/g,'mega watt').replace(/\bkW\b/g,'kilo watt').replace(/\bGW\b/g,'giga watt')
 .replace(/\bkg\/s\b/g,'kilo gram per second').replace(/\bkg\b/g,'kilo gram').replace(/\bkm\b/g,'kilo metre')
 .replace(/m³/g,'cubic metre').replace(/m²/g,'square metre').replace(/°C/g,' degree Celsius').replace(/\bMPa\b/g,'mega pascal').replace(/\bkPa\b/g,'kilo pascal')
 .replace(/%/g,' percent').replace(/\bRs\.?\s?/g,'rupees ').replace(/\bT-s\b/gi,'T S').replace(/\bh-s\b/gi,'H S').replace(/\bP-v\b/gi,'P V')
 .replace(/\bvs\.?\b/g,'versus').replace(/\be\.g\./g,'for example').replace(/\bi\.e\./g,'that is').replace(/\bCO2\b/g,'C O 2').replace(/\bSO2\b/g,'S O 2')
 .replace(/([A-Za-z])-(\d)/g,'$1 $2').replace(/Δ/g,' delta ').replace(/η/g,' eta ').replace(/[≈]/g,' about ').replace(/÷/g,' divided by ').replace(/×/g,' into ').replace(/[→]/g,' gives ').replace(/[×x](?=\s?10\^?)/g,' into ')
 .replace(/CO₂/g,'C O 2').replace(/[₀-₉]/g,function(c){return ' '+(c.charCodeAt(0)-0x2080)+' '}).replace(/\+/g,' plus ').replace(/=/g,' equals ')
 .replace(/([A-Za-z0-9\)\]])[-–]?(?=[\u0B80-\u0BFF])/g,'$1 ').replace(/([\u0B80-\u0BFF])[-–]?(?=[A-Za-z0-9\(])/g,'$1 ')
 .replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu,' ').replace(/\s+/g,' ').trim()}
function segs(t){var w=norm(t).split(' '),out=[],cur=null;
 w.forEach(function(x){if(!x)return;var ta=TA.test(x);if(cur&&cur.ta===ta)cur.t+=' '+x;else{cur={ta:ta,t:x};out.push(cur)}});
 var r=[];out.forEach(function(s){var p=s.t.replace(/([.?!।;:])\s+/g,'$1\u0001').split('\u0001'),b='';p.forEach(function(q){if((b+' '+q).length>170&&b){r.push({ta:s.ta,t:b});b=q}else b=b?b+' '+q:q});if(b)r.push({ta:s.ta,t:b})});return r}
function voices(){return window.speechSynthesis?speechSynthesis.getVoices():[]}
function pick(re){return voices().filter(function(v){return re.test(v.lang)})[0]}
function inVoice(){return pick(/^en[-_]IN/i)||voices().filter(function(v){return /^en/i.test(v.lang)&&/india|neerja|prabhat|heera|ravi|rishi/i.test(v.name)})[0]}
voices();if(window.speechSynthesis)speechSynthesis.onvoiceschanged=function(){voices()};
CME.say=function(text){
 if(!window.speechSynthesis)return{ok:false,why:'none'};
 speechSynthesis.cancel();var S2=segs(text);if(!S2.length)return{ok:false,why:'empty'};
 var en=inVoice()||pick(/^en[-_](GB|AU|ZA)/i)||pick(/^en/i),ta=pick(/^ta/i),miss=false,enx=voices().length>0&&!inVoice();
 S2.forEach(function(s){if(s.ta&&!ta){miss=true;return}var u=new SpeechSynthesisUtterance(s.t);u.lang=s.ta?'ta-IN':'en-IN';u.rate=s.ta?.92:.85;var v=s.ta?ta:en;if(v)u.voice=v;speechSynthesis.speak(u)});
 return{ok:true,taMissing:miss,enFallback:enx}};
CME.stopSay=function(){if(window.speechSynthesis)speechSynthesis.cancel()};
CME.toast=function(m){var d=document.getElementById('cmetoast');if(!d){d=document.createElement('div');d.id='cmetoast';d.setAttribute('role','status');d.style.cssText='position:fixed;left:50%;bottom:18px;transform:translateX(-50%);max-width:92vw;background:#1f3864;color:#fff;padding:10px 16px;border-radius:10px;font:15px/1.4 var(--body);z-index:99;box-shadow:0 2px 10px rgba(0,0,0,.3)';document.body.appendChild(d)}d.textContent=m;d.hidden=false;clearTimeout(d._t);d._t=setTimeout(function(){d.hidden=true},7000)};
CME.sayNote=function(r){if(!r.ok){CME.toast(r.why==='none'?'Listen is not available on this browser.':'Nothing to read here.');return}if(r.enFallback&&!r.taMissing){var sn=0;try{sn=sessionStorage.getItem('cme_enn')}catch(e){}if(!sn){try{sessionStorage.setItem('cme_enn','1')}catch(e){}CME.toast('For the Indian English accent: Settings, Text-to-speech, install the English (India) voice, then try Listen again.');return}}if(r.taMissing)CME.toast('This phone has no Tamil voice yet, so only the English is read. In your phone settings, add the Tamil voice for Text-to-speech, then try again.')};
if(window.speechSynthesis&&speechSynthesis.addEventListener)speechSynthesis.addEventListener('voiceschanged',function(){});
window.addEventListener('pagehide',function(){CME.stopSay()});
CME.listenPage=function(){var sel=String(getSelection?getSelection():'').trim();
 if(window.speechSynthesis&&speechSynthesis.speaking&&!sel){CME.stopSay();return}
 var t=sel;if(!t){var m=document.getElementById('main')||document.body;var p=[];['h1','.lede','.gc'].forEach(function(q){var e=m.querySelector(q);if(e)p.push(e.innerText)});if(p.length<2){var f=m.querySelector('p');if(f)p.push(f.innerText)}t=p.join('. ')}
 CME.sayNote(CME.say(t))};
CME.lisBtn=function(en,ta){return '<button type="button" class="lis" data-listen="'+CME.esc(en||'').replace(/"/g,'&quot;')+'"'+(ta?' data-listen-ta="'+CME.esc(ta).replace(/"/g,'&quot;')+'"':'')+' aria-label="Listen">🔊 Listen</button>'};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-listen]');if(!b)return;var t=b.getAttribute('data-listen'),ta=b.getAttribute('data-listen-ta');if(ta&&!document.documentElement.classList.contains('no-ta'))t+='. '+ta;CME.sayNote(CME.say(t))});
})();

if(CME.rd('cme_ta',1)===0)document.documentElement.classList.add('no-ta');
var cur=(location.pathname.split('/').pop()||'index.html');
var RM=['','I','II','III','IV','V'];
function fam(label,f){return {fam:label,f:f}}
/* Participation Passport: remember what the learner did on this device; send it to the faculty only if they switch that on. */
CME.unitOf=function(n){n=+n;return n>=49?5:n>=37?4:n>=25?3:n>=14?2:n>=2?1:0};
CME.words=function(s){return(String(s||'').trim().match(/\S+/g)||[]).length};
CME.act=function(t,u,i,w){var d=CME.rd('cme_actd',{}),k=t+'|'+u+'|'+i;if(d[k])return;d[k]=w||1;CME.wr('cme_actd',d);var q=CME.rd('cme_actq',[]);q.push({t:t,u:u,i:i,w:w||1});CME.wr('cme_actq',q);CME.actFlush()};
CME.actW=function(t,u,i,text){var w=CME.words(text);if(w>=20)CME.act(t,u,i,w)};
CME.actFlush=function(force){var p=CME.prof();if(!p.reg||!p.code||!(force||CME.rd('cme_auto',0)))return Promise.resolve({ok:false,error:'off'});var q=CME.rd('cme_actq',[]);if(!q.length)return Promise.resolve({ok:true});var b=q.slice(0,60);return CME.api('act',{items:b}).then(function(r){if(r&&r.ok){var n=CME.rd('cme_actq',[]);CME.wr('cme_actq',n.slice(b.length))}return r})};
CME.use=function(){if(!CME.rd('cme_auto',0))return;var p=CME.prof();if(!p.reg||!p.code)return;var g=((location.pathname.split('/').pop()||'home').replace(/\.html$/,'').replace(/[0-9]+$/,'').replace(/[^a-z0-9]/gi,'').slice(0,16))||'home',t=CME.ymd(new Date()),d=CME.rd('cme_use',{});if(d.day!==t)d={day:t};if(d[g])return;d[g]=1;CME.wr('cme_use',d);var v=CME.rd('cme_dev','');if(!v){v=Math.random().toString(36).slice(2,12);CME.wr('cme_dev',v)}CME.api('use',{dev:v,grp:g})};
var G=[['Home','index.html'],
['Units',[['orientation.html','Orientation'],['unit1.html','Unit I Introduction'],['unit2.html','Unit II Combustion System','soon'],['unit3.html','Unit III Steam Power Plant','soon'],['unit4.html','Unit IV Nuclear Power Plant','soon'],['unit5.html','Unit V Techno Economics','soon']]],
['Visualise',[fam('Animations',['animations.html','animations2.html','animations3.html','animations4.html','animations5.html']),fam('Concept map',['map1.html','map2.html','map3.html','map4.html','map5.html']),fam('Simulation',['sim1.html','sim2.html','sim3.html','sim4.html','sim5.html'])]],
['Learn',[fam('Slides and videos',['content1.html','content2.html','content3.html','content4.html','content5.html']),fam('Revision sheet',['revise1.html','revise2.html','revise3.html','revise4.html','revise5.html']),['keyanswers.html','Key answers'],['glossary.html','Glossary']]],
['Practise',[['quiz.html','Practice and game'],['hearing.html','Public hearing role-play'],fam('Apply it',['apply1.html','apply2.html','apply3.html','apply4.html','apply5.html']),fam('Cases',['cases.html','cases2.html','cases3.html','cases4.html','cases5.html']),['mistakes.html','My mistakes'],['journey.html','My journey'],['passport.html','My passport']]],
['Exam',[['exam.html','Exam revision'],['quiz.html?set=mock','All-units mock'],['last24.html','The last 24 hours'],['tests.html','Tests and dates']]],
['AI Coach',[['tutor.html','AI Coach prompts'],['ask.html','Ask the class']]],
['Team arena','team.html']];
function item(l){if(l.fam)return '<div class="fam"><span class="fl">'+l.fam+'</span><span class="fc">'+l.f.map(function(f,i){var on=f===cur;return '<a href="'+f+'"'+(on?' aria-current="page"':'')+' aria-label="'+l.fam+', Unit '+RM[i+1]+'">'+RM[i+1]+'</a>'}).join('')+'</span></div>';var u=/^unit(\d)/.exec(l[0]);var off=l[2]==='soon'&&!(S.units[u[1]-1]||{}).ready;return off?'<a class="soon" href="coming.html?u='+u[1]+'">'+l[1]+' (soon)</a>':'<a href="'+l[0]+'"'+(cur===l[0]?' aria-current="page"':'')+'>'+l[1]+'</a>'}
var nav='<nav class="nav" aria-label="Sections">'+G.map(function(g,i){if(typeof g[1]==='string')return '<a class="top" href="'+g[1]+'"'+(cur===g[1]?' aria-current="page"':'')+'>'+g[0]+'</a>';
 var has=g[1].some(function(l){return l.fam?l.f.indexOf(cur)>=0:l[0]===cur});return '<span class="dd"><button type="button" class="ddb'+(has?' cur':'')+'" aria-expanded="false" aria-controls="dd'+i+'">'+g[0]+' ▾</button><span class="ddp" id="dd'+i+'" hidden>'+g[1].map(item).join('')+'</span></span>'}).join('')+'<button type="button" class="tatog" id="lisall" title="Listen: reads the selected text, or the start of this page. With Tamil ON you hear both English and Tamil.">🔊 Listen</button><button type="button" class="tatog" id="tatog" aria-pressed="true" title="Show or hide Tamil (Thanglish) lines"></button></nav>';
document.addEventListener('DOMContentLoaded',function(){
 document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.ddb');document.querySelectorAll('.ddb').forEach(function(x){var p=document.getElementById(x.getAttribute('aria-controls')),open=x===b&&x.getAttribute('aria-expanded')!=='true';x.setAttribute('aria-expanded',open);p.hidden=!open;if(open){var nb=document.querySelector('.nav').getBoundingClientRect();if(window.innerWidth<=640){p.style.top=nb.bottom+'px'}else p.style.top=''}})});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')document.querySelectorAll('.ddb[aria-expanded=true]').forEach(function(x){x.setAttribute('aria-expanded',false);document.getElementById(x.getAttribute('aria-controls')).hidden=true;x.focus()})});
 try{var dd=CME.rd('cme_days',[]),td=CME.ymd(new Date());if(dd.indexOf(td)<0){dd.push(td);CME.wr('cme_days',dd.slice(-60))}}catch(e){}try{CME.use()}catch(e){}
 var h=document.getElementById('top');if(h)h.innerHTML='<a class="skip" href="#main">Skip to content</a><div class="kb"><a href="index.html"><img src="kcet-banner.jpg" width="1045" height="205" alt="Krishnasamy College of Engineering and Technology, Cuddalore"></a></div>'+nav;
 var la=document.getElementById('lisall');if(la)la.onclick=function(){CME.listenPage()};
 var tb=document.getElementById('tatog');if(tb){var tp=function(){var on=!document.documentElement.classList.contains('no-ta');tb.setAttribute('aria-pressed',on);tb.textContent='தமிழ்: '+(on?'ON':'OFF')};tp();tb.onclick=function(){var off=document.documentElement.classList.toggle('no-ta');CME.wr('cme_ta',off?0:1);tp()}}
 var f=document.getElementById('foot');if(f)f.innerHTML='CME392 Power Generation Equipment Design · Department of Mechanical Engineering, KCET Cuddalore · Cohort '+S.cohort+' · Updated '+S.updated+'<br>Your progress and scores stay on this device unless you choose to join the leaderboard.'
});
})();
