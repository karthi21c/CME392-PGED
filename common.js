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
if(CME.rd('cme_ta',1)===0)document.documentElement.classList.add('no-ta');
var cur=(location.pathname.split('/').pop()||'index.html');
var RM=['','I','II','III','IV','V'];
function fam(label,f){return {fam:label,f:f}}
var G=[['Home','index.html'],
['Units',[['orientation.html','Start here'],['unit1.html','Unit I Introduction'],['unit2.html','Unit II Combustion System','soon'],['unit3.html','Unit III Steam Power Plant','soon'],['unit4.html','Unit IV Nuclear Power Plant','soon'],['unit5.html','Unit V Techno Economics','soon']]],
['Visualise',[fam('Animations',['animations.html','animations2.html','animations3.html','animations4.html','animations5.html']),fam('Concept map',['map1.html','map2.html','map3.html','map4.html','map5.html']),fam('Simulation',['sim1.html','sim2.html','sim3.html','sim4.html'])]],
['Study',[fam('Slides and videos',['content1.html','content2.html','content3.html','content4.html','content5.html']),fam('Revision sheet',['revise1.html','revise2.html','revise3.html','revise4.html','revise5.html']),['keyanswers.html','Key answers'],['glossary.html','Glossary']]],
['Practise',[['quiz.html','Practice and game'],fam('Apply it',['apply1.html','apply2.html','apply3.html','apply4.html','apply5.html']),fam('Cases',['cases.html','cases2.html','cases3.html','cases4.html','cases5.html']),['mistakes.html','My mistakes']]],
['Exam',[['exam.html','Exam revision'],['quiz.html?set=mock','All-units mock'],['last24.html','The last 24 hours'],['tests.html','Tests and dates']]],
['AI Coach','tutor.html'],
['Team arena','team.html']];
function item(l){if(l.fam)return '<div class="fam"><span class="fl">'+l.fam+'</span><span class="fc">'+l.f.map(function(f,i){var on=f===cur;return '<a href="'+f+'"'+(on?' aria-current="page"':'')+' aria-label="'+l.fam+', Unit '+RM[i+1]+'">'+RM[i+1]+'</a>'}).join('')+'</span></div>';var u=/^unit(\d)/.exec(l[0]);var off=l[2]==='soon'&&!(S.units[u[1]-1]||{}).ready;return off?'<a class="soon" href="coming.html?u='+u[1]+'">'+l[1]+' (soon)</a>':'<a href="'+l[0]+'"'+(cur===l[0]?' aria-current="page"':'')+'>'+l[1]+'</a>'}
var nav='<nav class="nav" aria-label="Sections">'+G.map(function(g,i){if(typeof g[1]==='string')return '<a class="top" href="'+g[1]+'"'+(cur===g[1]?' aria-current="page"':'')+'>'+g[0]+'</a>';
 var has=g[1].some(function(l){return l.fam?l.f.indexOf(cur)>=0:l[0]===cur});return '<span class="dd"><button type="button" class="ddb'+(has?' cur':'')+'" aria-expanded="false" aria-controls="dd'+i+'">'+g[0]+' ▾</button><span class="ddp" id="dd'+i+'" hidden>'+g[1].map(item).join('')+'</span></span>'}).join('')+'<button type="button" class="tatog" id="tatog" aria-pressed="true" title="Show or hide Tamil (Thanglish) lines"></button></nav>';
document.addEventListener('DOMContentLoaded',function(){
 document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.ddb');document.querySelectorAll('.ddb').forEach(function(x){var p=document.getElementById(x.getAttribute('aria-controls')),open=x===b&&x.getAttribute('aria-expanded')!=='true';x.setAttribute('aria-expanded',open);p.hidden=!open;if(open){var nb=document.querySelector('.nav').getBoundingClientRect();if(window.innerWidth<=640){p.style.top=nb.bottom+'px'}else p.style.top=''}})});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')document.querySelectorAll('.ddb[aria-expanded=true]').forEach(function(x){x.setAttribute('aria-expanded',false);document.getElementById(x.getAttribute('aria-controls')).hidden=true;x.focus()})});
 try{var dd=CME.rd('cme_days',[]),td=CME.ymd(new Date());if(dd.indexOf(td)<0){dd.push(td);CME.wr('cme_days',dd.slice(-60))}}catch(e){}
 var h=document.getElementById('top');if(h)h.innerHTML='<a class="skip" href="#main">Skip to content</a><div class="kb"><a href="index.html"><img src="kcet-banner.jpg" width="1045" height="205" alt="Krishnasamy College of Engineering and Technology, Cuddalore"></a></div>'+nav;
 var tb=document.getElementById('tatog');if(tb){var tp=function(){var on=!document.documentElement.classList.contains('no-ta');tb.setAttribute('aria-pressed',on);tb.textContent='தமிழ்: '+(on?'ON':'OFF')};tp();tb.onclick=function(){var off=document.documentElement.classList.toggle('no-ta');CME.wr('cme_ta',off?0:1);tp()}}
 var f=document.getElementById('foot');if(f)f.innerHTML='CME392 Power Generation Equipment Design · Department of Mechanical Engineering, KCET Cuddalore · Cohort '+S.cohort+' · Updated '+S.updated+'<br>Your progress and scores stay on this device unless you choose to join the leaderboard.'
});
})();
