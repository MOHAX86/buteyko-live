/* Buteyko.live: тихая спокойная музыка для каждого дизайна.
   Звук собирается прямо в браузере (без файлов): 1 Природа, 2 Дневник, 3 Космос, 4 Космос светлый.
   Позже его можно заменить настоящими композициями (Елена + Виталий). Кнопка слева внизу. */
(function(){
var D=document.currentScript.dataset.design||'1';
var LBL={ru:['Включить музыку','Выключить музыку'],en:['Play music','Stop music'],de:['Musik an','Musik aus'],uk:['Увімкнути музику','Вимкнути музику']};
var lang=(document.documentElement.lang||'ru').slice(0,2);var L=LBL[lang]||LBL.ru;
var css=document.createElement('style');
css.textContent='#mzb{position:fixed;left:16px;bottom:16px;z-index:100;display:flex;align-items:center;gap:8px;min-height:44px;padding:0 16px 0 12px;border-radius:999px;border:1px solid rgba(255,255,255,.25);background:rgba(20,33,61,.82);color:#fff;font:600 14px/1.2 Manrope,system-ui,sans-serif;cursor:pointer;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 10px 30px rgba(20,33,61,.35)}#mzb svg{width:18px;height:18px}#mzb[aria-pressed=true]{background:rgba(31,122,100,.9);border-color:#7FD1B9}#mzb .bars{display:none;gap:2px;align-items:flex-end;height:14px}#mzb[aria-pressed=true] .bars{display:flex}#mzb .bars i{width:3px;background:#fff;border-radius:2px;animation:mzb 1.1s ease-in-out infinite}#mzb .bars i:nth-child(2){animation-delay:.2s}#mzb .bars i:nth-child(3){animation-delay:.4s}@keyframes mzb{0%,100%{height:4px}50%{height:14px}}@media(max-width:600px){#mzb{left:12px;bottom:12px}#mzb span{display:none}#mzb{padding:0 14px}}@media(prefers-reduced-motion:reduce){#mzb .bars i{animation:none;height:10px}}';
document.head.appendChild(css);
var b=document.createElement('button');b.id='mzb';b.type='button';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label',L[0]);
b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V6l11-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg><span>Музыка</span><em class="bars" aria-hidden="true"><i></i><i></i><i></i></em>';
document.body.appendChild(b);
var ac,master,echo,timer,stopFns=[];
var PENT=[0,2,4,7,9]; /* мажорная пентатоника */
function hz(base,semi){return base*Math.pow(2,semi/12)}
function tone(f,t0,dur,type,vol,dest){var o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(vol,t0+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);o.connect(g);g.connect(dest);o.start(t0);o.stop(t0+dur+.1)}
function pad(freqs,vol,filt,detune){freqs.forEach(function(f,i){var o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;o.detune.value=(i-2)*(detune||4);g.gain.value=vol/(1+i*.35);o.connect(g);g.connect(master);o.start();stopFns.push(function(){try{o.stop()}catch(e){}})})}
function lfo(target,rate,depth){var o=ac.createOscillator(),g=ac.createGain();o.frequency.value=rate;g.gain.value=depth;o.connect(g);g.connect(target);o.start();stopFns.push(function(){try{o.stop()}catch(e){}})}
function start(){
 ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();
 master=ac.createGain();master.gain.value=0;
 var lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=D==='2'?2200:(D==='1'?1400:900);
 echo=ac.createDelay(2);echo.delayTime.value=D==='2'?.42:.7;var fb=ac.createGain();fb.gain.value=.38;var wet=ac.createGain();wet.gain.value=.5;
 master.connect(lp);lp.connect(ac.destination);lp.connect(echo);echo.connect(fb);fb.connect(echo);echo.connect(wet);wet.connect(ac.destination);
 lfo(master.gain,1/14,.025);
 master.gain.setTargetAtTime(.1,ac.currentTime,1.6);
 var base,step;
 if(D==='1'){ /* Природа: тёплый пад и редкие мягкие «капли» */
  pad([110,164.81,220,277.18,329.63],.17,0,5);base=hz(220,0);step=function(){var n=PENT[Math.random()*5|0]+(Math.random()<.3?12:0);tone(hz(base,n),ac.currentTime,5,'sine',.1,master);return 4000+Math.random()*4500}}
 else if(D==='2'){ /* Дневник: нежная музыкальная шкатулка */
  pad([130.81,196,261.63],.09,0,3);base=hz(261.63,0);var seq=[0,4,7,9,7,4,2,4];var i=0;step=function(){var n=seq[i++%seq.length]+(Math.random()<.2?12:0);tone(hz(base,n),ac.currentTime,2.4,'triangle',.13,master);return 900+Math.random()*900}}
 else if(D==='3'){ /* Космос: глубокий гул и далёкие переливы */
  pad([55,82.41,110,164.81],.22,0,7);base=hz(440,0);step=function(){var n=[0,3,7,10,14][Math.random()*5|0];tone(hz(base,n),ac.currentTime,7,'sine',.07,master);return 3500+Math.random()*5000}}
 else { /* Космос светлый: тот же космос, но светлее и мажорнее */
  pad([110,138.59,164.81,220,277.18],.2,0,6);base=hz(523.25,0);step=function(){var n=PENT[Math.random()*5|0]+(Math.random()<.4?12:0);tone(hz(base,n),ac.currentTime,6,'sine',.075,master);return 2800+Math.random()*4000}}
 (function loop(){timer=setTimeout(function(){step();loop()},step())})();
}
function stop(){if(!master)return;clearTimeout(timer);master.gain.cancelScheduledValues(ac.currentTime);master.gain.setTargetAtTime(0,ac.currentTime,.4);var f=stopFns;stopFns=[];setTimeout(function(){f.forEach(function(x){x()})},1800)}
b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?L[1]:L[0]);on?start():stop()});
})();
