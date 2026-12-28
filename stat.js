/* buteyko.live · статистика (22.12.2026)
   1) блок виджетов перед подвалом: сколько людей, рост, посещения, популярные модули
   1а) крупный счётчик людей на первом экране, раз в 9 секунд «пересчитывает» цифры
   2) счётчик посещений и нажатий на модули: только суммы за день на butejko.com, без cookie и имён
   3) Microsoft Clarity: загружается ТОЛЬКО после «Разрешить». Пока CLARITY пуст, ничего не спрашивает. */
(function(){
var CLARITY='';                       // ← номер проекта из clarity.microsoft.com
var API='https://butejko.com/api/public/stats';
var local=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
if(local)API=new URLSearchParams(location.search).get('api')||API;
var L=(document.documentElement.lang||'ru').slice(0,2);
var T={
ru:{h:'Нас становится больше',people:'в приложении',growth:'Рост за 12 недель',visits:'Посещения сайта за 30 дней',wait:'Считаем с 22 декабря. График появится через несколько дней.',top:'Популярные модули',topwait:'Рейтинг появится, когда наберутся первые открытия.',
 pitanie:'Питание',odezhda:'Одежда',zhilye:'Жильё',son:'Сон',
 c:'Можно записывать, как пользуются этой страницей? Клики и прокрутка помогают нам её улучшать. Данные получает Microsoft Clarity.',yes:'Разрешить',no:'Нет',again:'Настройки статистики'},
en:{h:'Our community is growing',people:'in the app',growth:'Growth over 12 weeks',visits:'Site visits, last 30 days',wait:'Counting since 22 December. The chart will appear in a few days.',top:'Popular modules',topwait:'The ranking will appear after the first openings.',
 pitanie:'Nutrition',odezhda:'Clothing',zhilye:'Home',son:'Sleep',
 c:'May we record how this page is used? Clicks and scrolling help us improve it. The data goes to Microsoft Clarity.',yes:'Allow',no:'No',again:'Statistics settings'},
de:{h:'Wir werden mehr',people:'in der App',growth:'Wachstum in 12 Wochen',visits:'Besuche der Website, 30 Tage',wait:'Wir zählen seit dem 22. Dezember. Das Diagramm erscheint in einigen Tagen.',top:'Beliebte Module',topwait:'Die Rangliste erscheint nach den ersten Aufrufen.',
 pitanie:'Ernährung',odezhda:'Kleidung',zhilye:'Wohnen',son:'Schlaf',
 c:'Dürfen wir aufzeichnen, wie diese Seite genutzt wird? Klicks und Scrollen helfen uns, sie zu verbessern. Die Daten erhält Microsoft Clarity.',yes:'Erlauben',no:'Nein',again:'Statistik-Einstellungen'},
uk:{h:'Нас стає більше',people:'у застосунку',growth:'Зростання за 12 тижнів',visits:'Відвідування сайту за 30 днів',wait:'Рахуємо з 22 грудня. Графік з’явиться за кілька днів.',top:'Популярні модулі',topwait:'Рейтинг з’явиться після перших відкриттів.',
 pitanie:'Харчування',odezhda:'Одяг',zhilye:'Житло',son:'Сон',
 c:'Чи можна записувати, як користуються цією сторінкою? Кліки й прокручування допомагають нам її покращувати. Дані отримує Microsoft Clarity.',yes:'Дозволити',no:'Ні',again:'Налаштування статистики'}};
var X=T[L]||T.ru;
function loc(){return L==='uk'?'uk-UA':L}
function f(n){return n.toLocaleString(loc())}
function pl(n,w){var a=n%10,b=n%100;return a===1&&b!==11?w[0]:a>=2&&a<=4&&(b<12||b>14)?w[1]:w[2]}
function day(s){return new Date(s+'T12:00:00').toLocaleDateString(loc(),{day:'numeric',month:'short'})}
function get(q){return fetch(API+(q||''),{keepalive:true,credentials:'omit'}).then(function(r){return r.ok?r.json():null}).catch(function(){return null})}

/* посещение = приход с другого сайта или прямой заход, не переход между нашими страницами */
var ref='';try{ref=document.referrer?new URL(document.referrer).hostname:''}catch(e){}
var nav=(performance.getEntriesByType&&performance.getEntriesByType('navigation')[0])||{};
var fresh=ref!==location.hostname&&nav.type!=='reload'&&nav.type!=='back_forward';
var data=get(fresh?'?v=1':'');
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href*="butejko.com/moduli/"]');
  if(a){var m=a.href.match(/moduli\/([a-z]+)/);if(m)get('?m='+m[1])}
});

var css=document.createElement('style');
css.textContent=
'.bst{margin:clamp(20px,4vw,48px) auto;width:min(1240px,calc(100% - 24px));box-sizing:border-box;padding:clamp(24px,4vw,52px);border-radius:28px;background:#14213D;color:#fff;border:1px solid rgba(234,244,244,.16);position:relative;z-index:2;font-family:Manrope,system-ui,sans-serif;text-align:left}'+
'.bst *{box-sizing:border-box}.bst h3{margin:0 0 clamp(18px,3vw,30px);font-size:clamp(28px,3.6vw,48px);line-height:1.1;color:#fff}'+
'.bst-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}'+
'.bst-c{padding:20px 22px;border-radius:20px;background:rgba(234,244,244,.07);min-width:0}'+
'.bst-c h4{margin:0 0 12px;font:600 15px/1.35 Manrope,system-ui,sans-serif;color:#C9D6E2;letter-spacing:0;text-transform:none}'+
'.bst-n{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap}.bst-n b{font:800 clamp(56px,8vw,104px)/1 Manrope,system-ui,sans-serif;letter-spacing:-.04em}.bst-n span{font-size:18px;color:#C9D6E2}'+
'.bst p{margin:0;font-size:15px;line-height:1.5;color:#C9D6E2;opacity:1}'+
'.bst-p{position:relative}.bst svg{display:block;width:100%;height:120px;overflow:visible}'+
'.bst-x{display:flex;justify-content:space-between;font-size:13px;color:#C9D6E2;margin-top:8px}'+
'.bst-t{position:absolute;top:-6px;transform:translate(-50%,-100%);padding:5px 10px;border-radius:9px;background:#EAF4F4;color:#14213D;font:600 13px/1.3 Manrope,system-ui,sans-serif;white-space:nowrap;pointer-events:none}'+
'.bst-t[hidden]{display:none}.bst ol{list-style:none;margin:0;padding:0;display:grid;gap:12px}.bst li{display:grid;grid-template-columns:96px 1fr auto;gap:12px;align-items:center;font-size:15px;transform:none}'+
'.bst li i{display:block;height:10px;border-radius:0 4px 4px 0;background:#7FD1B9;min-width:3px}'+
'@media(max-width:760px){.bst-g{grid-template-columns:1fr}}'+
'.bct{position:absolute;z-index:3;right:clamp(20px,3vw,44px);bottom:84px;width:clamp(190px,19vw,270px);aspect-ratio:1.12;box-sizing:border-box;padding:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;border-radius:32px;text-align:center;color:#fff;background:rgba(20,33,61,.54);border:1px solid rgba(255,255,255,.38);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);pointer-events:none}'+
'.bct b{display:flex;font:800 clamp(84px,9vw,132px)/.9 Manrope,system-ui,sans-serif;letter-spacing:-.04em}.bct i{font-style:normal;display:inline-block;min-width:.6em;text-align:center;transition:opacity .15s,transform .15s}.bct i.go{opacity:.72;transform:translateY(-3px)}'+
'.bct span{font:600 clamp(16px,1.4vw,19px)/1.25 Manrope,system-ui,sans-serif;text-shadow:none}'+
'.scene .bct{right:2.2%;top:31%;bottom:auto;width:19%;min-width:170px;border-radius:28px 34px 26px 38px/36px 24px 34px 28px;background:rgba(255,253,248,.72);border:2.5px solid #14213D;color:#14213D}body.is-night .scene .bct{background:rgba(20,33,61,.62);border-color:#FFF1C9;color:#FFF1C9}.scene .bct b{line-height:1}.scene .bct b,.scene .bct span{font-family:Neucha,Manrope,cursive;font-weight:400}.scene .bct span{font-size:clamp(18px,1.8vw,24px)}'+
'.frame.hero .hero-low{padding-bottom:78px}@media(min-width:821px){.frame.hero .bct{width:clamp(180px,14vw,210px);bottom:66px;aspect-ratio:1.3;gap:6px;border-radius:26px}.frame.hero .bct b{font-size:clamp(80px,7vw,104px)}}'+
'@media(max-width:820px){.bct,.scene .bct{position:static;width:fit-content;max-width:100%;aspect-ratio:auto;flex-direction:row;gap:14px;margin:18px 0 0;padding:10px 20px 10px 16px;border-radius:24px;text-align:left}.hero>.in .bct{margin-inline:auto}.hero-low.wrap .bct{background:#FFFDF8;border:2.5px solid #14213D;color:#14213D;border-radius:22px 28px 20px 26px}.hero-low.wrap .bct b,.hero-low.wrap .bct span{font-family:Neucha,Manrope,cursive;font-weight:400}.hero-low.wrap .bct span{font-size:21px}.bct b{font-size:64px}.bct span{max-width:7.5em;font-size:17px}}'+
'.bsc{position:fixed;z-index:9999;left:50%;bottom:68px;transform:translateX(-50%);width:min(560px,calc(100% - 24px));box-sizing:border-box;padding:18px 20px;border-radius:20px;background:#fff;color:#14213D;box-shadow:0 18px 50px rgba(20,33,61,.35);font:500 15px/1.45 Manrope,system-ui,sans-serif}'+
'.bsc p{margin:0 0 14px;color:#14213D}.bsc div{display:flex;gap:10px}.bsc button{flex:1;min-height:44px;border-radius:99px;border:2px solid #14213D;background:#fff;color:#14213D;font:700 15px Manrope,system-ui,sans-serif;cursor:pointer}'+
'.bsc-r{display:block;margin:10px auto;padding:10px;border:0;background:none;color:inherit;font:500 13px Manrope,system-ui,sans-serif;text-decoration:underline;opacity:.75;cursor:pointer;position:relative;z-index:2}';
document.head.appendChild(css);

/* столбики и линия: одна серия, один цвет, подсказка по наведению и касанию */
function plot(host,rows,kind){
  var W=600,H=120,n=rows.length,max=Math.max.apply(0,rows.map(function(r){return r.n}))||1,step=kind==='bar'?W/n:W/(n-1||1);
  var x=function(i){return kind==='bar'?(i+.5)*step:i*step},y=function(v){return H-4-v/max*(H-14)},s='';
  if(kind==='bar')rows.forEach(function(r,i){var w=Math.min(24,step-2),t=y(r.n);if(r.n)s+='<rect x="'+(x(i)-w/2)+'" y="'+t+'" width="'+w+'" height="'+(H-t)+'" rx="3" fill="#7FD1B9"/>'});
  else{var d=rows.map(function(r,i){return (i?'L':'M')+x(i)+' '+y(r.n)}).join('');
    s='<path d="'+d+'L'+W+' '+H+'L0 '+H+'Z" fill="#7FD1B9" opacity=".14"/><path d="'+d+'" fill="none" stroke="#7FD1B9" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>'}
  var first=rows[0],last=rows[n-1],box=document.createElement('div');box.className='bst-p';
  box.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none" role="img" aria-label="'+day(first.d)+': '+first.n+'; '+day(last.d)+': '+last.n+'"><line x1="0" x2="'+W+'" y1="'+H+'" y2="'+H+'" stroke="#EAF4F4" stroke-opacity=".25" vector-effect="non-scaling-stroke"/>'+s+'<line class="cur" y1="0" y2="'+H+'" stroke="#EAF4F4" stroke-opacity=".5" vector-effect="non-scaling-stroke" visibility="hidden"/></svg><div class="bst-t" hidden></div><div class="bst-x"><span>'+day(first.d)+' · '+f(first.n)+'</span><span>'+day(last.d)+' · '+f(last.n)+'</span></div>';
  var svg=box.querySelector('svg'),tip=box.querySelector('.bst-t'),cur=box.querySelector('.cur');
  svg.addEventListener('pointermove',function(e){var b=svg.getBoundingClientRect(),p=(e.clientX-b.left)/b.width*W,i=Math.max(0,Math.min(n-1,kind==='bar'?Math.floor(p/step):Math.round(p/step)));
    tip.hidden=false;tip.textContent=day(rows[i].d)+' · '+f(rows[i].n);tip.style.left=Math.max(12,Math.min(88,x(i)/W*100))+'%';cur.setAttribute('x1',x(i));cur.setAttribute('x2',x(i));cur.setAttribute('visibility','visible')});
  svg.addEventListener('pointerleave',function(){tip.hidden=true;cur.setAttribute('visibility','hidden')});
  host.appendChild(box);
}
function card(g,title){var c=document.createElement('div');c.className='bst-c';if(title){var h=document.createElement('h4');h.textContent=title;c.appendChild(h)}g.appendChild(c);return c}
function note(c,t){var p=document.createElement('p');p.textContent=t;c.appendChild(p)}
/* подпись к числу: «33 человека в приложении» */
function who(n){return (L==='de'?(n===1?'Mensch':'Menschen'):L==='en'?(n===1?'person':'people'):pl(n,L==='uk'?['людина','людини','людей']:['человек','человека','человек']))+' '+X.people.replace(' ','\u00a0')}
function big(s){
  var top=document.getElementById('top');if(!top||!s||!(s.people>0)||top.querySelector('.bct'))return;
  var el=document.createElement('div'),n=f(s.people);el.className='bct';el.setAttribute('data-blt','1');el.setAttribute('role','img');el.setAttribute('aria-label',n+' '+who(s.people));
  el.innerHTML='<b>'+n.split('').map(function(c){return '<i>'+c+'</i>'}).join('')+'</b><span>'+who(s.people)+'</span>';
  var low=top.querySelector('.hero-low'),scene=top.querySelector('.scene .art'),phone=matchMedia('(max-width:820px)');
  function place(){
    var acts=top.querySelector('.ctas,.actions');
    if(phone.matches)acts.parentNode.insertBefore(el,acts.nextSibling);
    else(scene||low||top).appendChild(el)}
  place();phone.addEventListener('change',place);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var ds=[].filter.call(el.querySelectorAll('i'),function(i){return /\d/.test(i.textContent)}),end=ds.map(function(i){return i.textContent}),seen=false,busy=false;
  function spin(){
    if(busy||!seen||document.hidden)return;busy=true;var k=0;
    var h=setInterval(function(){k++;ds.forEach(function(d,i){var done=k>=10+i*5;d.textContent=done?end[i]:Math.floor(Math.random()*10);d.classList.toggle('go',!done)});
      if(k>=10+(ds.length-1)*5){clearInterval(h);busy=false}},70)}
  new IntersectionObserver(function(r){var was=seen;seen=r[r.length-1].isIntersecting;if(seen&&!was)spin()}).observe(el);
  setInterval(spin,9000);
}
function widgets(s){
  var foot=document.querySelector('footer');if(!foot||!s||!(s.people>0))return;
  var box=document.createElement('section');box.className='bst';box.id='statistika';box.setAttribute('data-blt','1');box.setAttribute('data-nav-theme','ink');box.setAttribute('aria-label',X.h);
  var h=document.createElement('h3');h.textContent=X.h;var sample=document.querySelector('.mall-h h3');
  if(sample){var cs=getComputedStyle(sample);h.style.fontFamily=cs.fontFamily;h.style.fontWeight=cs.fontWeight}
  var g=document.createElement('div');g.className='bst-g';box.append(h,g);
  card(g).innerHTML='<div class="bst-n"><b>'+f(s.people)+'</b><span>'+pl(s.people,L==='uk'?['людина','людини','людей']:L==='ru'?['человек','человека','человек']:L==='de'?['Mensch','Menschen','Menschen']:['person','people','people'])+' '+X.people+'</span></div>';
  if(L==='de'||L==='en')g.querySelector('.bst-n span').textContent=(s.people===1?(L==='de'?'Mensch ':'person '):(L==='de'?'Menschen ':'people '))+X.people;
  plot(card(g,X.growth),s.growth.map(function(r){return {d:r.day,n:r.people}}),'line');
  var v=card(g,X.visits);
  if(s.visits.length<3)note(v,X.wait);else{
    var by={},rows=[],a=new Date(s.visits[0].day+'T12:00:00Z'),z=new Date(s.visits[s.visits.length-1].day+'T12:00:00Z');s.visits.forEach(function(r){by[r.day]=r.count});
    for(;a<=z;a.setUTCDate(a.getUTCDate()+1)){var k=a.toISOString().slice(0,10);rows.push({d:k,n:by[k]||0})}
    plot(v,rows,'bar')}
  var t=card(g,X.top),open=['pitanie','odezhda','zhilye','son'].map(function(k){return [k,s.modules[k]||0]}).sort(function(a,b){return b[1]-a[1]}),sum=open.reduce(function(q,m){return q+m[1]},0);
  if(sum<20)note(t,X.topwait);else{var ol=document.createElement('ol');open.forEach(function(m){var li=document.createElement('li');li.innerHTML='<span>'+X[m[0]]+'</span><span><i style="width:'+m[1]/open[0][1]*100+'%"></i></span><b>'+f(m[1])+'</b>';ol.appendChild(li)});t.appendChild(ol)}
  foot.parentNode.insertBefore(box,foot);
}

/* Clarity: только с согласия, выбор можно изменить */
var KEY='buteyko-live-clarity';
function choice(v){try{if(v===undefined)return localStorage.getItem(KEY);localStorage.setItem(KEY,v)}catch(e){}return null}
function startClarity(){(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,'clarity','script',CLARITY);
  window.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'granted'})}
function ask(){
  if(document.querySelector('.bsc'))return;
  var d=document.createElement('div');d.className='bsc';d.setAttribute('data-blt','1');d.setAttribute('role','dialog');d.setAttribute('aria-label',X.again);
  d.innerHTML='<p>'+X.c+'</p><div><button type="button">'+X.no+'</button><button type="button">'+X.yes+'</button></div>';
  var b=d.querySelectorAll('button');
  b[0].onclick=function(){var was=choice();choice('no');d.remove();if(was==='yes'){if(window.clarity)window.clarity('consent',false);location.reload()}};
  b[1].onclick=function(){choice('yes');d.remove();if(!window.clarity)startClarity()};
  document.body.appendChild(d);
}
function clarityInit(){
  if(!CLARITY)return;
  var c=choice();if(c==='yes')startClarity();else if(c!=='no')ask();
  var foot=document.querySelector('footer'),r=document.createElement('button');r.type='button';r.className='bsc-r';r.setAttribute('data-blt','1');r.textContent=X.again;r.onclick=ask;(foot||document.body).appendChild(r);
}
function run(){clarityInit();if(!document.querySelector('.mall'))return;data.then(function(s){big(s);widgets(s)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
