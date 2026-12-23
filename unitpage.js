/* Shared unit page engine for Units II to IV: session cards, Today's path (seven steps), Yesterday's 3 and the exit ticket.
   Same behaviour as Unit I. Call UNITPAGE({n:4,r:'IV',color:'#14877c',tint:'#e0f3f1'}) after path, bridge and scaffold files are loaded. */
window.PSTEPS=window.PSTEPS||[['bridge','🌉','Know'],['hook','🎯','Think','Take one minute with this question.'],['watch','👀','Watch'],['map','🗺️','Map'],['try','🧪','Try'],['check','✅','Check'],['reflect','✍️','Say it']];
window.UNITPAGE=function(cfg){
var $=function(i){return document.getElementById(i)};
var L=SCHEDULE.filter(function(s){return s.u===cfg.r&&s.t==='Lecture'}),T=CME.today(),mode=CME.mode(),D=CME.done();
var PD=CME.rd('cme_path',{}),AN=CME.rd('cme_anim',{}),BD=CME.rd('cme_bridge',{});
var PM=cfg.anim||{};
if($('modenote'))$('modenote').textContent=mode==='guided'?'Guided mode: cards open on their class date. You can preview later cards.':'Self-learning mode: every card is open.';
var UC=window.UCHK||{};
$('cards').innerHTML=L.map(function(s,i){var fut=mode==='guided'&&s.d>T,U=UC[s.n]||{ki:'',ck:''};
 return '<details class="s" id="s'+s.n+'" style="--c:'+cfg.color+';--t:'+cfg.tint+'"'+(!fut&&s.d===T?' open':'')+'><summary><span class="chip">S'+s.n+' · Lecture '+(i+1)+'</span><span>'+CME.esc(s.topic)+'</span>'+(fut?'<span class="lock">Opens '+CME.fmt(s.d)+' (preview)</span>':'<span class="note">'+CME.fmt(s.d)+'</span>')+'</summary><div class="in"><div id="pp'+s.n+'"></div>'+(U.ki?'<p><b>Key idea.</b> '+CME.esc(U.ki)+'</p>':'')+'<p><b>Do this in class.</b> '+CME.esc(s.act||'')+'</p>'+(U.ck?'<p><b>Check yourself.</b> '+CME.esc(U.ck)+'</p>':'')+(s.asg?'<p><b>Assignment.</b> '+CME.esc(s.asg)+'</p>':'')+'<label><input type="checkbox" data-k="'+s.n+'"'+(D[s.n]?' checked':'')+'> I have done this card</label></div></details>'}).join('');
document.querySelectorAll('[data-k]').forEach(function(c){c.onchange=function(){CME.mark(c.dataset.k,c.checked)}});
function pstate(n,k){var d=PD[n]||{};if(d[k])return 1;if(k==='bridge'){var b=BD[n]||[];var need=(window.BRIDGE1[n]||[]).length;return need&&b.filter(Boolean).length>=need?1:0}return 0}
function pathHTML(s,i){var P=window.PATH1[s.n];if(!P)return '';var n=0,U=UC[s.n]||{};
 var rows=PSTEPS.map(function(st){var k=st[0],body='';
  if(k==='bridge'){var BR=window.BRIDGE1[s.n]||[];body='<span class="note">Do you already know this? Press one button for each. There is no mark.</span>'+BR.map(function(b,j){var a=(BD[s.n]||[])[j];return '<div class="bi"><b>'+CME.esc(b[0])+'</b><br><span class="ta">'+CME.esc(b[1])+'</span><div class="bb">'+[[1,'✅ I know this'],[2,'🤔 A little'],[3,'🆕 New to me']].map(function(x){return '<button type="button" class="bq'+(a==x[0]?' on':'')+'" data-b="'+s.n+':'+j+':'+x[0]+'">'+x[1]+'</button>'}).join('')+'</div>'+(a?'<div class="bx">'+CME.esc(b[2])+'</div>':'')+'</div>'}).join('')}
  else if(k==='hook')body='<b>'+CME.esc(P.hook||'')+'</b> '+SPK.listen(P.hook||'')+(P.hookt?'<br><span class="ta">'+CME.esc(P.hookt)+'</span>':'')+' <span class="note">Think about it for a minute, or ask the person next to you.</span>';
  else if(k==='watch')body=(P.watch&&P.watch.length?P.watch.map(function(w){return '<a href="'+w[1]+'">'+CME.esc(w[0])+'</a>'}).join('<br>'):'<a href="'+cfg.animPage+'">Animations for this unit</a>');
  else if(k==='map')body='<a href="'+P.map[1]+'">'+CME.esc(P.map[0])+'</a>';
  else if(k==='try')body='<a href="'+P.try[1]+'">'+CME.esc(P.try[0])+'</a>';
  else if(k==='check')body='<a href="quiz.html?set='+cfg.n+'&ses='+s.n+'">Practice quiz for this session</a> <span class="note">Use the hints if you are stuck.</span>';
  else body='<span>'+CME.esc(U.ck||'Say the main idea of today in your own words.')+'</span> '+SPK.listen(U.ck||'')+'<br>'+SPK.frames(s.n)+'<span class="note">Say your answer aloud to a partner in 30 seconds. Then write one line.</span><textarea rows="2" data-r="'+s.n+'" placeholder="Your one line (stays on this device)">'+CME.esc((PD[s.n]||{}).note||'')+'</textarea>';
  var on=pstate(s.n,k);n+=on;return '<li class="'+(on?'dn':'')+'"><input type="checkbox" data-p="'+s.n+':'+k+'" aria-label="Done: '+st[2]+'"'+(on?' checked':'')+'><span class="st">'+st[1]+' '+st[2]+'</span><span class="tx">'+body+'</span></li>'}).join('');
 return '<div class="tp"><h3>'+['','One','Two','Three','Four','Five','Six','Seven'][PSTEPS.length]+' small steps</h3><p class="note">Do them in order. Tick each one when done.</p><div class="pbar" aria-hidden="true"><i style="width:'+Math.round(100*n/PSTEPS.length)+'%"></i></div><p class="note"><b>'+n+' of '+PSTEPS.length+' done</b></p><ol>'+rows+'</ol></div>'}
function curSession(){var past=L.filter(function(s){return s.d<=T});if(mode==='guided'){var t=L.filter(function(s){return s.d===T})[0];if(t)return t;var nd=past.filter(function(s){return !D[s.n]}).pop();return nd||L.filter(function(s){return s.d>T})[0]||L[0]}
 return L.filter(function(s){return !D[s.n]})[0]||L[0]}
function paintPath(){D=CME.done();var cs=curSession(),i=L.indexOf(cs);$('todaypath').innerHTML=(window.storyHTML?storyHTML(cs):'')+'<h2>Today\'s path</h2><p class="note">Session '+cs.n+' · '+CME.fmt(cs.d)+' · '+CME.esc(cs.topic)+'</p>'+pathHTML(cs,i)+'<p class="note">Other sessions have the same seven steps inside their cards below.</p>';
 L.forEach(function(s,j){var el=document.getElementById('pp'+s.n);if(el)el.innerHTML=pathHTML(s,j)})}
function after(n){var all=PSTEPS.every(function(st){return pstate(n,st[0])});if(all)CME.mark(n,true);paintPath();var cb=document.querySelector('[data-k="'+n+'"]');if(cb)cb.checked=!!CME.done()[n]}
document.addEventListener('change',function(e){var c=e.target;if(c.dataset&&c.dataset.p){var a=c.dataset.p.split(':'),n=a[0],k=a[1];PD[n]=PD[n]||{};if(c.checked)PD[n][k]=1;else delete PD[n][k];CME.wr('cme_path',PD);after(n)}});
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-b]');if(!b)return;var a=b.dataset.b.split(':'),n=a[0],j=+a[1];BD[n]=BD[n]||[];BD[n][j]=+a[2];CME.wr('cme_bridge',BD);after(n)});
document.addEventListener('input',function(e){var t=e.target;if(t.dataset&&t.dataset.r){var n=t.dataset.r;PD[n]=PD[n]||{};PD[n].note=t.value;CME.wr('cme_path',PD)}});
window.paintPath=paintPath;paintPath();
/* Yesterday's 3 */
function y3(){var cs=curSession(),prev=null,bank=(window.QDATA||[]).filter(function(q){return q.u===cfg.n&&q.s&&q.o});
 L.forEach(function(s){if(s.n<cs.n&&bank.some(function(q){return q.s===s.n}))prev=s});
 var el=$('y3'),head='<h2>Yesterday\'s 3 <span class="note tm" style="font-weight:400">நேற்றைய 3</span></h2>';
 if(!prev){el.innerHTML=head+'<p class="note">This is your first session of the unit, so there is nothing to recall yet. Start with the 🌉 Know step below.</p>';return}
 var key='cme_y3_'+cfg.n,S=CME.rd(key,{}),ql=CME.rd('cme_qlog',{});
 if(!S.d||S.d!==T||S.n!==prev.n){var pool=bank.filter(function(q){return q.s===prev.n}),tier=function(q){var r=ql[q.id];return RECALL.isOpen(r)?0:!r?1:2},byT=[[],[],[]];pool.forEach(function(q){byT[tier(q)].push(q)});
  var pick=[];byT.forEach(function(t){RECALL.shuf(t).forEach(function(q){if(pick.length<3)pick.push(q.id)})});S={d:T,n:prev.n,ids:pick,i:0,c:0};CME.wr(key,S)}
 head+='<p class="note">Three quick questions from Session '+prev.n+': '+CME.esc(prev.topic.split(/[;:(]/)[0].trim())+'. No marks and nothing is sent. Missed ones go to <a href="mistakes.html">My mistakes</a>.</p><p class="ta">கடந்த session-ல் இருந்து மூன்று சிறு கேள்விகள். மதிப்பெண் இல்லை, எதுவும் அனுப்பப்படாது. தவறியவை My mistakes-ல் சேரும்.</p>';
 function show(){if(S.i>=S.ids.length){el.innerHTML=head+'<p class="ok"><b>🎉 Done for today: '+S.c+' of '+S.ids.length+' right.</b> '+(S.c<S.ids.length?'Do not worry. Missed ones are saved in <a href="mistakes.html">My mistakes</a> to try again.':'Your memory is working. Carry on with today\'s path.')+'</p>';return}
  el.innerHTML=head+'<p class="pill">Question '+(S.i+1)+' of '+S.ids.length+'</p><div id="y3q"></div><p id="y3n"></p>';
  RECALL.ask($('y3q'),RECALL.byId(S.ids[S.i]),function(ok){if(ok)S.c++;S.i++;CME.wr(key,S);$('y3n').innerHTML='<button class="btn" type="button" id="y3b">'+(S.i>=S.ids.length?'Finish':'Next question')+'</button>';$('y3b').onclick=show})}
 show()}
if($('y3'))y3();
/* Exit ticket */
if($('et')){if(window.cliffMount)cliffMount(L,T);var k='cme_et_u'+cfg.n;$('et').value=CME.rd(k,'');$('et').oninput=function(){CME.wr(k,$('et').value)};
 var kc='cme_etc_u'+cfg.n;$('etc').value=CME.rd(kc,'');$('etc').oninput=function(){CME.wr(kc,$('etc').value)};
 (function(){if(!SITE.analytics.endpoint)return;$('etlive').hidden=false;var P=CME.prof(),cs=L.filter(function(x){return x.d<=T}).pop()||L[0];
  $('etreg').value=P.reg||'';$('etcode').value=P.code||'';if(cs)$('etses').value=cs.n;
  function m(t){$('etmsg').textContent=t}
  $('etsend').onclick=function(){var p=CME.prof();p.reg=$('etreg').value.trim();p.code=$('etcode').value.trim();CME.setProf(p);
   if(!/^[0-9]{8,14}$/.test(p.reg)){m('Type your register number (digits only).');return}
   if(!p.code){m('Type the class code your faculty gave you.');return}
   if(!$('etr').value||!$('etses').value){m('Choose the session number and how well you understood.');return}
   $('etsend').disabled=true;m('Sending…');
   CME.api('exit',{session:+$('etses').value,rating:+$('etr').value,muddy:$('et').value,comment:$('etc').value}).then(function(r){$('etsend').disabled=false;m(r.ok?'✅ Sent. Thank you.':CME.apiMsg(r.error))})}})()}
if(location.hash){var e=document.querySelector(location.hash);if(e&&e.tagName==='DETAILS')e.open=true}
};
