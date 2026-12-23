/* Last week's 3: three recall questions from sessions 5 to 9 days back (any unit). No marks, nothing sent. On Fridays it also points to the Friday mix quiz. */
(function(){
function go(){var host=document.getElementById('y3');if(!host||!window.RECALL||!window.SCHEDULE)return;
var T=CME.today(),t0=new Date(T+'T00:00:00'),day=function(n){var d=new Date(t0);d.setDate(d.getDate()-n);return CME.ymd(d)},lo=day(9),hi=day(5);
var ses={};SCHEDULE.forEach(function(x){if(x.d>=lo&&x.d<=hi)ses[x.n]=x});
var bank=(window.QDATA||[]).filter(function(q){return q.u>=1&&q.o&&ses[q.s]});
var fri=t0.getDay()===5,box=document.createElement('div');box.id='w3';host.insertAdjacentElement('afterend',box);
var fr=fri?'<p class="ok"><b>It is Friday.</b> Try the <a href="quiz.html?set=mix">Friday mix</a>: 10 questions from every unit taught so far. No extra marks. It is just good practice.</p><p class="ta">இன்று வெள்ளிக்கிழமை. இதுவரை படித்த எல்லா unit-களிலிருந்தும் 10 கேள்விகள்.</p>':'';
if(bank.length<3){box.innerHTML=fr;return}
var S=CME.rd('cme_w3',{}),ql=CME.rd('cme_qlog',{});
if(!S.d||S.d!==T){var tier=function(q){var r=ql[q.id];return RECALL.isOpen(r)?0:!r?1:2},byT=[[],[],[]];bank.forEach(function(q){byT[tier(q)].push(q)});
 var pick=[];byT.forEach(function(t){RECALL.shuf(t).forEach(function(q){if(pick.length<3)pick.push(q.id)})});S={d:T,ids:pick,i:0,c:0};CME.wr('cme_w3',S)}
var head='<h2>Last week\'s 3 <span class="note tm" style="font-weight:400">கடந்த வாரத்தின் 3</span></h2><p class="note">Three quick questions from sessions about a week ago. No marks and nothing is sent. Missed ones go to <a href="mistakes.html">My mistakes</a>.</p><p class="ta">ஒரு வாரத்துக்கு முன் படித்தவற்றிலிருந்து 3 கேள்விகள். மதிப்பெண் இல்லை.</p>';
function show(){if(S.i>=S.ids.length){box.innerHTML=head+'<p class="ok"><b>🎉 Done: '+S.c+' of '+S.ids.length+' right.</b> '+(S.c<S.ids.length?'Missed ones are saved in <a href="mistakes.html">My mistakes</a>.':'A week later and you still remember.')+'</p>'+fr;return}
 box.innerHTML=head+'<p class="pill">Question '+(S.i+1)+' of '+S.ids.length+'</p><div id="w3q"></div><p id="w3n"></p>'+fr;
 RECALL.ask(document.getElementById('w3q'),RECALL.byId(S.ids[S.i]),function(ok){if(ok)S.c++;S.i++;CME.wr('cme_w3',S);document.getElementById('w3n').innerHTML='<button class="btn" type="button" id="w3b">'+(S.i>=S.ids.length?'Finish':'Next question')+'</button>';document.getElementById('w3b').onclick=show})}
show()}
window.addEventListener('load',go);
})();
