/* Communication toolkit: sentence frames, Listen (browser voice) and Record (stays on this device, never uploaded). */
window.SPEAK1={
2:['Power plants are needed because ___.','A steam plant uses ___ to make ___.','One renewable source is ___, and it is used in a ___ plant.'],
3:['The four circuits are ___, ___, ___ and ___.','The ash circuit carries ___ away from the ___.','Cooling water is needed to ___ the steam in the ___.'],
4:['A diesel engine lights its fuel by ___.','A gas turbine has three main parts: ___, ___ and ___.','A hospital chooses a diesel set because ___.'],
5:['In a hydro plant, water from the ___ turns the ___.','The power depends on the ___ and the ___ of the water.','In a nuclear plant, the heat comes from ___ and is used to make ___.'],
6:['Cogeneration gives ___ and ___ from one fuel.','In MHD, a hot ionised gas moves through a ___ field to make ___.','Geothermal plants use heat from ___.'],
7:['I would choose this site because ___.','The plant needs ___ near it for ___.','A risk of this site is ___, so we should ___.'],
8:['Reheating keeps the steam ___ at the turbine exit.','Regenerative heating raises the ___ of the feed water using ___.','On a T-s diagram, the area under the line shows ___.'],
9:['Work done is ___ minus ___, in kJ/kg.','Efficiency is the net work divided by the ___.','Reheat and regeneration make the cycle efficiency ___ because ___.'],
10:['A combined cycle joins a ___ cycle and a ___ cycle.','The exhaust of the gas turbine makes ___ in the ___.','Efficiency rises because the same ___ gives more ___.'],
11:['The three control loops are ___, ___ and ___.','If the furnace pressure is too high, the ___ should ___.','A sensor measures, a controller ___, and a valve ___.'],
12:['A governor keeps the turbine speed ___ when the ___ changes.','An impulse turbine turns ___ energy into motion in the ___.','Governing methods include ___, ___ and ___.']};
(function(){
var RECS={},REC={on:0,mr:null,t:0,iv:null};
function say(t){var r=CME.say(t);CME.sayNote(r);return r.ok}
function stat(n,t){document.querySelectorAll('[data-recst="'+n+'"]').forEach(function(e){e.textContent=t})}
function stop(){if(REC.mr&&REC.mr.state!=='inactive')REC.mr.stop();clearInterval(REC.iv)}
function start(n){
 if(!navigator.mediaDevices||!window.MediaRecorder){stat(n,'Recording is not available on this browser. Say it aloud to a partner instead.');return}
 navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){var ch=[],mr=new MediaRecorder(st);REC.mr=mr;REC.on=n;REC.t=30;
  mr.ondataavailable=function(e){if(e.data.size)ch.push(e.data)};
  mr.onstop=function(){st.getTracks().forEach(function(t){t.stop()});clearInterval(REC.iv);REC.on=0;RECS[n]=URL.createObjectURL(new Blob(ch,{type:mr.mimeType||'audio/webm'}));if(window.paintPath)paintPath();stat(n,'Listen to yourself. Then try once more, a little slower.')};
  mr.start();REC.iv=setInterval(function(){REC.t--;stat(n,'🔴 Recording… '+REC.t+' s left');if(REC.t<=0)stop()},1000);stat(n,'🔴 Recording… 30 s left');if(window.paintPath)paintPath()}).catch(function(){stat(n,'The microphone is blocked. Allow it in your browser, or say it aloud to a partner.')})}
function listen(text){return '<button type="button" class="lis" data-say="'+CME.esc(text).replace(/"/g,'&quot;')+'" aria-label="Listen">🔊 Listen</button>'}
window.SPK={say:say,listen:listen,
 frames:function(n,card){var F=window.SPEAK1[n]||[];if(!F.length)return '';
  return '<div class="spk"><p><b>🗣️ Speak it.</b> Pick one starter, fill the blanks and say it aloud in 30 seconds. <span class="ta">ஒரு வாக்கியத்தைத் தேர்ந்தெடுத்து, இடைவெளிகளை நிரப்பி 30 விநாடியில் சத்தமாகச் சொல்லுங்கள்.</span></p>'+
   '<ul>'+F.map(function(f){return '<li>'+CME.esc(f)+' '+listen(f)+'</li>'}).join('')+'</ul>'+
   '<p>'+(REC.on==n?'<button type="button" class="lis" data-rec="stop">⏹ Stop</button>':'<button type="button" class="lis" data-rec="'+n+'">🎤 Record 30 s</button>')+' <span class="note" data-recst="'+n+'">'+(REC.on==n?'🔴 Recording…':'Your voice stays on this device. Nothing is uploaded.')+'</span></p>'+(RECS[n]?'<audio controls src="'+RECS[n]+'"></audio>':'')+'</div>'}};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-say],[data-rec]');if(!b)return;
 if(b.dataset.say!=null){say(b.dataset.say+(b.dataset.sayTa&&!document.documentElement.classList.contains('no-ta')?'. '+b.dataset.sayTa:''))}
 else if(b.dataset.rec==='stop')stop();else start(+b.dataset.rec)});
})();
