/* Buteyko.live: фоновая музыка, 5 композиций на выбор (с 16.12.2026; «Полёт» — ритмичная, с 16.12 вечером).
   Звук собирается прямо в браузере, без файлов и без чужих записей:
   «Утро» — светлый эмбиент (настроение по ссылке Алика: PS4 Home Screen Music),
   «Орбита» — космический эмбиент (настроение по ссылке Елены: Chronoscapes «Diffusion»),
   «Ночь» — тёмный эмбиент (настроение по ссылке Виталия: .diedlonely «bipolar»),
   «Сказка» — тихая мелодия (настроение по ссылкам Алика: Edith Finch, J.-M. Jarre «Oxygen II»),
   «Полёт» — ритмичная: мягкий бит, бас, электропиано, 86 ударов в минуту (по просьбе Виталия «более ритмичная»; основная в дизайне 4).
   Сами записи по ссылкам защищены авторским правом, поэтому на сайте только своя музыка в том же настроении.
   С 17.12.2026 в выборе ещё и записи Елены (Suno, файлы в music/): сначала треки этого дизайна, потом остальных,
   внизу 5 своих композиций. Звёздочка — выбор Алика (Природа 3, Дневник 3, Космос 1; он же по умолчанию). Небо — без выбора, по умолчанию Небо 1.
   Кнопка слева внизу: включить/выключить, стрелка рядом открывает выбор. Выбор запоминается. */
(function(){
var D=document.currentScript.dataset.design||'1';
var lang=(document.documentElement.lang||'ru').slice(0,2);
var T={
 ru:{on:'Включить музыку',off:'Выключить музыку',pick:'Выбрать музыку',title:'Музыка',hint:'Тихая музыка для спокойного дыхания',vol:'Громкость',el:'Музыка Елены',syn:'Ещё: сгенерировано в браузере',fav:'выбор Алика',by:'Елена',G:{'1':'Природа','2':'Дневник','3':'Космос','4':'Небо'},
     n:[['Утро','светлый эмбиент'],['Орбита','космический эмбиент'],['Ночь','тёмный эмбиент'],['Сказка','тихая мелодия'],['Полёт','ритм, мягкий бит']]},
 en:{on:'Play music',off:'Stop music',pick:'Choose music',title:'Music',hint:'Quiet music for calm breathing',vol:'Volume',el:'Music by Elena',syn:'More: generated in the browser',fav:'Alik’s pick',by:'Elena',G:{'1':'Nature','2':'Diary','3':'Cosmos','4':'Sky'},
     n:[['Morning','bright ambient'],['Orbit','space ambient'],['Night','dark ambient'],['Tale','gentle melody'],['Flight','rhythm, soft beat']]},
 de:{on:'Musik an',off:'Musik aus',pick:'Musik wählen',title:'Musik',hint:'Leise Musik für ruhiges Atmen',vol:'Lautstärke',el:'Musik von Elena',syn:'Mehr: im Browser erzeugt',fav:'Aliks Wahl',by:'Elena',G:{'1':'Natur','2':'Tagebuch','3':'Kosmos','4':'Himmel'},
     n:[['Morgen','helles Ambient'],['Orbit','Weltraum-Ambient'],['Nacht','dunkles Ambient'],['Märchen','leise Melodie'],['Flug','Rhythmus, weicher Beat']]},
 uk:{on:'Увімкнути музику',off:'Вимкнути музику',pick:'Обрати музику',title:'Музика',hint:'Тиха музика для спокійного дихання',vol:'Гучність',el:'Музика Олени',syn:'Ще: згенеровано в браузері',fav:'вибір Аліка',by:'Олена',G:{'1':'Природа','2':'Щоденник','3':'Космос','4':'Небо'},
     n:[['Ранок','світлий ембієнт'],['Орбіта','космічний ембієнт'],['Ніч','темний ембієнт'],['Казка','тиха мелодія'],['Політ','ритм, м’який біт']]}};
var L=T[lang]||T.ru;
var BASE=document.currentScript.src;
var EL=[{id:'priroda-2',g:'1',n:2},{id:'priroda-3',g:'1',n:3,fav:1},
 {id:'dnevnik-1',g:'2',n:1},{id:'dnevnik-2',g:'2',n:2},{id:'dnevnik-3',g:'2',n:3,fav:1},
 {id:'kosmos-1',g:'3',n:1,fav:1},{id:'kosmos-2',g:'3',n:2},
 {id:'nebo-1',g:'4',n:1},{id:'nebo-2',g:'4',n:2}];
var ITEMS=[],HEAD={};
EL.filter(function(x){return x.g===D}).concat(EL.filter(function(x){return x.g!==D})).forEach(function(x){
 ITEMS.push({id:x.id,file:new URL('music/'+x.id+'.mp3',BASE).href,t:L.G[x.g]+' '+x.n,s:L.by,fav:x.fav})});
HEAD[0]=L.el;HEAD[ITEMS.length]=L.syn;
L.n.forEach(function(x,i){ITEMS.push({id:'syn-'+i,syn:i,t:x[0],s:x[1]})});
var NT=ITEMS.length,KEY='buteyko-live-music-4-d'+D,VKEY='buteyko-live-volume',DEFID={'1':'priroda-3','2':'dnevnik-3','3':'kosmos-1','4':'nebo-1'}[D]||'priroda-3';
function idx(id){for(var i=0;i<NT;i++)if(ITEMS[i].id===id)return i;return -1}
var cur=idx(DEFID);try{var sv=idx(localStorage.getItem(KEY));if(sv>=0)cur=sv}catch(e){}

var css=document.createElement('style');
css.textContent='#mzw{position:fixed;left:16px;bottom:16px;z-index:100;display:flex;gap:6px;font:600 14px/1.2 Manrope,system-ui,sans-serif}'+
'#mzw button{min-height:44px;border-radius:999px;border:1px solid rgba(255,255,255,.25);background:rgba(20,33,61,.82);color:#fff;font:inherit;cursor:pointer;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 10px 30px rgba(20,33,61,.35)}'+
'#mzb{display:flex;align-items:center;gap:8px;padding:0 16px 0 12px}#mzb svg{width:18px;height:18px}#mzb[aria-pressed=true]{background:rgba(31,122,100,.9);border-color:#7FD1B9}'+
'#mzm{width:44px;display:grid;place-items:center;padding:0}#mzm svg{width:16px;height:16px;transition:transform .25s}#mzm[aria-expanded=true] svg{transform:rotate(180deg)}'+
'#mzb .bars{display:none;gap:2px;align-items:flex-end;height:14px}#mzb[aria-pressed=true] .bars{display:flex}#mzb .bars i{width:3px;background:#fff;border-radius:2px;animation:mzb 1.1s ease-in-out infinite}#mzb .bars i:nth-child(2){animation-delay:.2s}#mzb .bars i:nth-child(3){animation-delay:.4s}@keyframes mzb{0%,100%{height:4px}50%{height:14px}}'+
'#mzp{position:absolute;left:0;bottom:54px;width:250px;padding:10px;border-radius:20px;border:1px solid rgba(255,255,255,.18);background:rgba(16,26,50,.94);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);box-shadow:0 24px 60px rgba(0,0,0,.45);opacity:0;visibility:hidden;transform:translateY(8px);transition:opacity .2s,transform .2s,visibility .2s}'+
'#mzp .mzv{display:flex;align-items:center;gap:10px;margin:2px 8px 10px;font-size:12px;color:rgba(255,255,255,.75)}#mzp .mzv input{flex:1;accent-color:#FF6A3D;height:18px;cursor:pointer}'+'#mzp{width:270px;max-height:min(70vh,560px);overflow-y:auto;overscroll-behavior:contain}#mzp p.h{margin:12px 8px 4px;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#7FD1B9}'+
'#mzp i.fav{font-style:normal;display:inline-block;margin-left:6px;padding:1px 7px;border-radius:999px;background:#F5C04A;color:#14213D;font-size:11px;font-weight:700;vertical-align:1px}#mzp button.fv b{background:#F5C04A;color:#14213D}'+
'#mzw.open #mzp{opacity:1;visibility:visible;transform:none}#mzp p{margin:4px 8px 8px;font-size:12px;font-weight:500;color:rgba(234,244,244,.7)}'+
'#mzp button{display:flex;width:100%;min-height:44px;align-items:center;gap:12px;padding:8px 10px;margin:0;border:0;border-radius:14px;background:none;box-shadow:none;text-align:left;backdrop-filter:none;-webkit-backdrop-filter:none}'+
'#mzp button:hover,#mzp button:focus-visible{background:rgba(255,255,255,.08)}#mzp button[aria-checked=true]{background:rgba(255,106,61,.16);box-shadow:inset 0 0 0 1px rgba(255,106,61,.6)}'+
'#mzp b{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:rgba(127,209,185,.16);color:#7FD1B9;font-size:13px;flex:none}#mzp span{display:block;font-size:12px;font-weight:500;color:rgba(234,244,244,.65)}'+
'#mzw button:focus-visible{outline:3px solid #fff;outline-offset:2px}'+
'@media(max-width:600px){#mzw{left:12px;bottom:12px}#mzb span.t{display:none}#mzb{padding:0 14px}}@media(prefers-reduced-motion:reduce){#mzb .bars i{animation:none;height:10px}#mzp,#mzm svg{transition:none}}';
document.head.appendChild(css);
var w=document.createElement('div');w.id='mzw';
w.innerHTML='<div id="mzp" role="menu" aria-label="'+L.pick+'"><p>'+L.hint+'</p><label class="mzv"><span>'+L.vol+'</span><input id="mzvol" type="range" min="0" max="100" step="1" aria-label="'+L.vol+'"></label>'+ITEMS.map(function(x,i){return (HEAD[i]?'<p class="h">'+HEAD[i]+'</p>':'')+'<button type="button" role="menuitemradio" aria-checked="false" data-i="'+i+'"'+(x.fav?' class="fv"':'')+'><b>'+(x.fav?'★':(x.syn!=null?x.syn+1:'♪'))+'</b><div>'+x.t+(x.fav?'<i class="fav">★ '+L.fav+'</i>':'')+'<span>'+x.s+'</span></div></button>'}).join('')+'</div>'+
 '<button id="mzb" type="button" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l11-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg><span class="t">'+L.title+'</span><em class="bars" aria-hidden="true"><i></i><i></i><i></i></em></button>'+
 '<button id="mzm" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="mzp" aria-label="'+L.pick+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 15 6-6 6 6"/></svg></button>';
document.body.appendChild(w);
var b=document.getElementById('mzb'),m=document.getElementById('mzm'),items=[].slice.call(w.querySelectorAll('#mzp button'));
function label(){var on=b.getAttribute('aria-pressed')==='true';b.setAttribute('aria-label',(on?L.off:L.on)+': '+ITEMS[cur].t);items.forEach(function(x,i){x.setAttribute('aria-checked',String(i===cur))})}
label();

/* ---------- звук ---------- */
var ac,out,rev,bus,timer,playing=false,NZ,au,VOL=.2,sy=0;try{var sv0=parseFloat(localStorage.getItem('buteyko-live-volume'));if(sv0>=0&&sv0<=1)VOL=sv0}catch(e){}
function fade(a,to,ms,done){var from=a.volume,t0=performance.now();(function st(){var k=Math.min(1,(performance.now()-t0)/ms);a.volume=Math.max(0,Math.min(1,from+(to-from)*k));if(k<1)requestAnimationFrame(st);else if(done)done()})()}
function hz(n){return 440*Math.pow(2,(n-69)/12)} /* MIDI → Гц */
function impulse(sec,decay){var r=ac.sampleRate,len=r*sec,b=ac.createBuffer(2,len,r);for(var c=0;c<2;c++){var d=b.getChannelData(c);for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,decay)}return b}
function init(){
 if(ac)return;ac=new (window.AudioContext||window.webkitAudioContext)();
 var lim=ac.createDynamicsCompressor();lim.threshold.value=-14;lim.knee.value=10;lim.ratio.value=6;lim.attack.value=.01;lim.release.value=.4;lim.connect(ac.destination);
 out=ac.createGain();out.gain.value=Math.min(1,VOL*1.8);out.connect(lim);
 rev=ac.createConvolver();rev.buffer=impulse(5,2.6);var rg=ac.createGain();rg.gain.value=.55;rev.connect(rg);rg.connect(out);
 NZ=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);var nd=NZ.getChannelData(0);for(var i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
}
function newBus(){var g=ac.createGain();g.gain.value=0;g.connect(out);var s=ac.createGain();s.gain.value=.9;g.connect(s);s.connect(rev);
 var d=ac.createGain();d.gain.value=0;d.connect(out);var ds=ac.createGain();ds.gain.value=.14;d.connect(ds);ds.connect(rev);g.dry=d;return g} /* g — с эхом, g.dry — ударные почти сухо */
/* голоса */
function padChord(notes,t,dur,o){notes.forEach(function(n,i){[-1,1].forEach(function(dt){
  var osc=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();osc.type=o.wave||'sine';osc.frequency.value=hz(n);osc.detune.value=dt*(o.det||6);
  f.type='lowpass';f.frequency.setValueAtTime(o.cut||900,t);if(o.sweep)f.frequency.linearRampToValueAtTime(o.sweep,t+dur*.5),f.frequency.linearRampToValueAtTime(o.cut||900,t+dur*1.3);
  var v=(o.vol||.05)/(1+i*.25);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+dur*.45);g.gain.setValueAtTime(v,t+dur*.8);g.gain.linearRampToValueAtTime(0,t+dur*1.35);
  osc.connect(f);f.connect(g);g.connect(bus);osc.start(t);osc.stop(t+dur*1.4)})})}
function bell(n,t,v){[[1,1],[2.76,.35],[5.4,.12]].forEach(function(p){var o=ac.createOscillator(),g=ac.createGain();o.frequency.value=hz(n)*p[0];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*p[1],t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+4.5/p[0]+.5);o.connect(g);g.connect(bus);o.start(t);o.stop(t+5)})}
function glass(n,t,v){var o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain();o.frequency.value=hz(n);o2.frequency.value=hz(n)*1.003;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.6);g.gain.exponentialRampToValueAtTime(.0001,t+7);o.connect(g);o2.connect(g);g.connect(bus);o.start(t);o2.start(t);o.stop(t+7.2);o2.stop(t+7.2)}
function keys(n,t,v,bright){var f=ac.createBiquadFilter(),g=ac.createGain();f.type='lowpass';f.frequency.setValueAtTime(bright||1600,t);f.frequency.exponentialRampToValueAtTime(500,t+2.5);
  [['triangle',1,1],['sine',2,.3]].forEach(function(p){var o=ac.createOscillator();o.type=p[0];o.frequency.value=hz(n)*p[1];var gg=ac.createGain();gg.gain.value=p[2];o.connect(gg);gg.connect(f);o.start(t);o.stop(t+4)});
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+3.6);f.connect(g);g.connect(bus)}
function pluck(n,t,v){var o=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o.frequency.value=hz(n);f.type='lowpass';f.Q.value=1;f.frequency.setValueAtTime(2600,t);f.frequency.exponentialRampToValueAtTime(320,t+.9);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+2.2);o.connect(f);f.connect(g);g.connect(bus);o.start(t);o.stop(t+2.3)}
function hiss(t,dur,v){var len=ac.sampleRate*2,buf=ac.createBuffer(1,len,ac.sampleRate),d=buf.getChannelData(0);for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*(Math.random()<.002?4:1);
  var s=ac.createBufferSource();s.buffer=buf;s.loop=true;var f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=3500;f.Q.value=.6;var g=ac.createGain();g.gain.value=v;s.connect(f);f.connect(g);g.connect(bus);s.start(t);s.stop(t+dur)}
/* ударные и бас для «Полёта»: мягко, как lo-fi, без резких щелчков */
function noise(t,dur,type,fq,q,v,dec,dst){var s=ac.createBufferSource();s.buffer=NZ;var f=ac.createBiquadFilter();f.type=type;f.frequency.value=fq;f.Q.value=q;var g=ac.createGain();
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+dec);s.connect(f);f.connect(g);g.connect(dst);s.start(t,Math.random()*.5);s.stop(t+dur)}
function kick(t,v){var o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(46,t+.13);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+.5);o.connect(g);g.connect(bus.dry);o.start(t);o.stop(t+.55)}
function snare(t,v){noise(t,.3,'bandpass',1900,.7,v,.22,bus.dry);var o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(210,t);o.frequency.exponentialRampToValueAtTime(150,t+.08);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*.5,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.14);o.connect(g);g.connect(bus.dry);o.start(t);o.stop(t+.16)}
function hat(t,v,open){noise(t,open?.4:.1,'highpass',7200,.5,v,open?.32:.05,bus.dry)}
function bass(n,t,dur,v){var f=ac.createBiquadFilter(),g=ac.createGain();f.type='lowpass';f.frequency.setValueAtTime(700,t);f.frequency.exponentialRampToValueAtTime(260,t+.25);
  [['triangle',1,1],['sine',.5,.8],['sawtooth',1,.12]].forEach(function(p){var o=ac.createOscillator();o.type=p[0];o.frequency.value=hz(n)*p[1];var gg=ac.createGain();gg.gain.value=p[2];o.connect(gg);gg.connect(f);o.start(t);o.stop(t+dur+.1)});
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.setTargetAtTime(v*.55,t+.05,.15);g.gain.setTargetAtTime(0,t+dur-.04,.03);f.connect(g);g.connect(bus.dry)}
function pick(a){return a[Math.random()*a.length|0]}
/* композиции: аккорды (MIDI), длина аккорда (с), что звучит поверх */
var TR=[
 {/* Утро: светлые мажорные аккорды и колокольчики */ g:.6,ch:[[48,55,64,71,74],[53,60,64,69,72],[45,52,60,67,71],[50,57,65,69,72]],len:9,pad:{wave:'sine',vol:.05,cut:1400,det:5},
  top:function(t,k){var sc=[72,74,76,79,81,84,86,88];var n=2+(Math.random()*3|0);for(var i=0;i<n;i++)bell(pick(sc),t+i*.38+Math.random()*.1,.045);return 2.6+Math.random()*2.6}},
 {/* Орбита: глубокий гул, медленно раскрывающийся фильтр, далёкие стеклянные тона */ g:1.7,ch:[[33,45,52,57,60],[33,45,53,57,64],[31,43,50,55,62],[33,45,52,59,64]],len:14,pad:{wave:'sawtooth',vol:.028,cut:320,sweep:1100,det:9},
  top:function(t){glass(pick([81,83,84,88,91,93]),t,.03);return 5+Math.random()*5}},
 {/* Ночь: тёмные минорные аккорды, медленные ноты фортепиано, лёгкий шорох пластинки */ g:.8,ch:[[38,50,53,57,60],[34,46,50,53,57],[41,53,57,60,64],[36,48,52,55,58]],len:10,pad:{wave:'triangle',vol:.04,cut:700,det:7},noise:.006,
  top:function(t){var sc=[62,65,67,69,72,74,77];keys(pick(sc),t,.07,1300);if(Math.random()<.4)keys(pick(sc)-12,t+.9,.05,900);return 3+Math.random()*3.5}},
 {/* Сказка: тихий перебор, как гитара или шкатулка, на мягком фоне */ g:1,ch:[[50,57,62,66],[47,54,62,66],[43,50,59,62],[45,52,57,61]],len:6.4,pad:{wave:'sine',vol:.032,cut:900,det:4},
  arp:[[62,66,69,74,69,66],[59,62,66,71,66,62],[55,59,62,67,62,59],[57,61,64,69,64,61]],
  top:null},
 {/* Полёт: ритмичная, 86 ударов в минуту, лёгкая раскачка (swing); Dm9 → G13 → Cmaj9 → Am7, по такту на аккорд */ g:.6,beat:1,bpm:86,swing:.17,
  ch:[[53,57,60,64],[53,57,59,64],[52,55,59,62],[55,60,64,67]],bs:[38,43,36,45],pad:{wave:'sine',vol:.018,cut:900,det:5},
  K:[1,0,0,0,0,0,0,.5,0,0,.8,0,0,0,0,0],S:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,.25],
  B:[[0,.7],[7,.3],[10,.45]],M:[72,74,76,79,81,84],top:null}
];
var nextCh,nextTop,ci;
function step(tr,t,k){ /* один шестнадцатый шаг ритмичной композиции */
 var bar=Math.floor(k/16),i=k%16,c=bar%tr.ch.length,intro=bar<1,sd=60/tr.bpm/4;
 if(i===0){tr.ch[c].forEach(function(n,j){keys(n,t+j*.012,.034,1500)});padChord(tr.ch[c],t,sd*16,tr.pad)}
 if(i===6||i===11)tr.ch[c].slice(1).forEach(function(n,j){keys(n,t+j*.01,.018,1100)});
 if(!intro){if(tr.K[i])kick(t,.5*tr.K[i]);if(tr.S[i])snare(t,.13*tr.S[i]);
   tr.B.forEach(function(b){if(b[0]===i)bass(tr.bs[c]+(i===7?12:0),t,sd*(i===10?5.5:2.5),.22*b[1]/.7)})}
 if(i%2===0)hat(t,(i%4===0?.03:.045)*(intro?.6:1),false);else if(Math.random()<.35)hat(t,.018,false);
 if(i===14&&bar%2===1)hat(t,.03,true);
 if(bar>=2&&[2,5,9,13].indexOf(i)>=0&&Math.random()<.4)pluck(pick(tr.M),t,.032);
}
function sched(){
 var tr=TR[sy],now=ac.currentTime;
 if(tr.beat){var sd=60/tr.bpm/4;while(nextCh<now+.6){step(tr,nextCh+(ci%2?tr.swing*sd:0),ci);ci++;nextCh+=sd}return}
 while(nextCh<now+1){var c=tr.ch[ci%tr.ch.length];padChord(c,nextCh,tr.len,tr.pad);
   if(tr.arp){var a=tr.arp[ci%tr.arp.length],st=tr.len/12;for(var j=0;j<12;j++)pluck(a[j%a.length]+(j>=6&&j%3===0?12:0),nextCh+j*st+Math.random()*.02,.05)}
   if(tr.noise)hiss(nextCh,tr.len,tr.noise);
   ci++;nextCh+=tr.len}
 while(tr.top&&nextTop<now+1){nextTop+=tr.top(nextTop,ci)}
}
function play(){var it=ITEMS[cur];
 if(it.file){au=new Audio(it.file);au.loop=true;au.preload='auto';au.volume=0;var p=au.play();if(p&&p.catch)p.catch(function(){});fade(au,VOL,1500);playing=true;return}
 sy=it.syn;init();ac.resume();bus=newBus();var tr=TR[sy];ci=0;nextCh=ac.currentTime+.1;nextTop=ac.currentTime+2.5;
 bus.gain.setTargetAtTime(tr.g||1,ac.currentTime,1.2);bus.dry.gain.setTargetAtTime(tr.g||1,ac.currentTime,.6);sched();timer=setInterval(sched,250);playing=true}
function halt(){if(!playing)return;
 if(au){var a=au;au=null;fade(a,0,900,function(){a.pause();a.src=''});playing=false;return}
 clearInterval(timer);var g=bus,t=ac.currentTime;[g,g.dry].forEach(function(x){x.gain.cancelScheduledValues(t);x.gain.setValueAtTime(x.gain.value,t);x.gain.linearRampToValueAtTime(0,t+1.2)});setTimeout(function(){try{g.disconnect();g.dry.disconnect()}catch(e){}},1600);playing=false}
function setOn(on){b.setAttribute('aria-pressed',String(on));on?play():halt();label()}
b.addEventListener('click',function(){setOn(b.getAttribute('aria-pressed')!=='true')});
function menu(open){w.classList.toggle('open',open);m.setAttribute('aria-expanded',String(open));if(open)items[cur].focus()}
m.addEventListener('click',function(){menu(!w.classList.contains('open'))});
items.forEach(function(x,i){x.addEventListener('click',function(){if(playing)halt();cur=i;try{localStorage.setItem(KEY,ITEMS[i].id)}catch(e){}
  setOn(true);menu(false);b.focus()})});
w.addEventListener('keydown',function(e){if(e.key==='Escape'&&w.classList.contains('open')){menu(false);m.focus()}
  if((e.key==='ArrowDown'||e.key==='ArrowUp')&&w.classList.contains('open')){e.preventDefault();var k=items.indexOf(document.activeElement);k=(k+(e.key==='ArrowDown'?1:NT-1))%NT;items[k].focus()}});
document.addEventListener('click',function(e){if(!w.contains(e.target))menu(false)}); var vr=document.getElementById('mzvol');if(vr){vr.value=Math.round(VOL*100);vr.addEventListener('input',function(){VOL=vr.value/100;try{localStorage.setItem(VKEY,String(VOL))}catch(e){}if(au)au.volume=VOL;if(out)out.gain.setTargetAtTime(Math.min(1,VOL*1.8),ac.currentTime,.05)});vr.addEventListener('keydown',function(e){e.stopPropagation()})}
document.addEventListener('visibilitychange',function(){if(au){document.hidden?au.pause():(playing&&au.play().catch(function(){}))}if(!ac)return;document.hidden?ac.suspend():(playing&&ac.resume())});
})();
