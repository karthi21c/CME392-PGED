/* Story helpers shared by the unit pages. Data comes from story-uN.js (window.STORY). */
window.storyHTML=function(s){var S=(window.STORY||{})[s.n];if(!S)return '';return '<div class="story"><span class="tag">Story: Kadalkarai (a fictional village on the Cuddalore coast)</span><h3>Episode: '+CME.esc(S.t)+'</h3><p>'+CME.esc(S.e)+' '+SPK.listen(S.e)+'</p>'+(S.ta?'<p class="ta">'+CME.esc(S.ta)+'</p>':'')+'</div>'};
window.cliffHTML=function(s){var S=s&&(window.STORY||{})[s.n];return S?'<div class="cliff"><b>Cliffhanger</b> (answer it in box 1 or 2): '+CME.esc(S.q)+'</div>':''};
window.cliffMount=function(L,T){var cs=L.filter(function(x){return x.d<=T}).pop()||L[0],h=cliffHTML(cs),lb=document.querySelector('label[for=etc]');if(h&&lb)lb.insertAdjacentHTML('beforebegin',h)};
