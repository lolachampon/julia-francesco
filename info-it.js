/* ===================================================================
   PAGE D'INFORMATIONS — contenu et comportements
   À ADAPTER : le contenu ci-dessous est FICTIF (exemples).
   Logements : photos/loger-1.jpg à loger-4.jpg (non affichées dans ce rendu).
=================================================================== */
const CONFIG={
  address:"Relais Villa Lina, Via Magenta 65, Ronciglione, Italie",
  deadline:"Entro il 28 febbraio 2027",

  // programme du samedi 19 juin : [heure, moment, détail, dessin]
  planning:[
    ["16h00","Cérémonie religieuse","","candel"],
    ["17h30","Cocktail","","coupes"],
    ["18h30","Apéritif","","wine"],
    ["20h30","Dîner","","diner"],
    ["22h30","Gâteau","","gateau"]
  ],

  dresscode:{
    say:"Samedi soir, tenue de soirée : smoking et robes longues.",
    rows:[
      ["Messieurs","Smoking noir ou costume sombre, nœud papillon, souliers cirés. Une veste en velours bordeaux est la bienvenue."],
      ["Mesdames","Robe longue dans les couleurs de la maison. Le blanc et l'ivoire restent pour la mariée."],
      ["Dimanche","Plus décontracté : lin, chapeaux de paille et chaussures plates pour la pelouse."]
    ]
  },
  palette:[["Velours","#3d0f17"],["Bordeaux","#7a1f2e"],["Or","#cfaa63"],["Ivoire","#f5efdc"],["Nuit","#1f2430"]],

  stays:[
    {kind:"Nella tenuta", dist:"0 min", name:"Casa Vostra", text:"Suite nella villa, colazione inclusa.", link:"#"},
    {kind:"Dimora", dist:"20 min in auto", name:"Il Manoir de Caprarola", text:"Camere con piscina e giardino, colazione su richiesta.", link:"#"},
    {kind:"Agriturismo", dist:"10 min in auto", name:"Agriturismo Il Cipresso", text:"Camere in fattoria, colazione fatta in casa inclusa.", link:"#"},
    {kind:"B&B", dist:"5 min in auto", name:"La Torretta", text:"B&B nel centro storico, colazione su richiesta.", link:"#"}
  ],

  info:[
    // [titre, texte, dessin animé : plane, car ou phone]
    ["Avion","Aéroports de Rome (Fiumicino et Ciampino), environ 1 h 15 de route jusqu'à la villa.","plane"],
    ["Voiture","Parking gratuit sur le domaine. Location de voiture conseillée à l'aéroport.","car"],
    ["Contact","Une question ? Écrivez-nous ou appelez-nous, nous répondons vite.","phone"]
  ],

  rsvp:{whatsapp:"", email:"", sheet:"https://script.google.com/macros/s/AKfycbyBIUoL4Pa1ZI2CfEtEBlhRutfbjP4HaWUK4AmvlTJ-IqGzGD65bUWwqCtUwBleqQWa/exec"}   // sheet : lien du script Google Sheet (se termine par /exec)   // ex : whatsapp:"33612345678", email:"nous@exemple.com"
};

(function(){
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];

/* ---------- Contenus ---------- */
$('#planLink').href='https://maps.app.goo.gl/eeBUCXfponsiWUC47';   // position GPS exacte du Relais Villa Lina
$$('.js-deadline').forEach(e=>e.textContent=CONFIG.deadline);

/* photos des logements : photos/loger-1.jpg, loger-2.jpg… (ou s.photo) */
if($('#stays'))$('#stays').innerHTML=CONFIG.stays.map((s,i)=>`<article class="stay2 rv">
  <div class="lace sp" data-b="9"><img src="${s.photo||`photos/loger-${i+1}.jpg`}" alt="${s.name}" loading="lazy"></div>
  <div class="k">${s.kind} · ${s.dist}</div><h3>${s.name}</h3><p>${s.text}</p>
  <div class="pr"><span></span><a href="${s.link}" target="_blank" rel="noopener">Prenota</a></div></article>`).join('');

if($('#dcSay')){
  $('#dcSay').textContent=CONFIG.dresscode.say;
  $('#dcRows').innerHTML=CONFIG.dresscode.rows.map(r=>`<div><b>${r[0]}</b><i>${r[1]}</i></div>`).join('');
  $('#pal').innerHTML=CONFIG.palette.map(p=>`<span><b style="background:${p[1]}"></b>${p[0]}</span>`).join('');
}

/* ---------- Programme : fil vertical, un petit dessin par moment ---------- */
const plArt=k=>k==='candel'?`<img class="pl-ic pl-img" src="media/pl-candel.webp" alt="" aria-hidden="true">`
  :`<svg class="pl-ic" viewBox="${{wine:'0 0 120 130',coupes:'0 0 130 130',diner:'0 0 150 110',gateau:'0 0 120 140'}[k]}" aria-hidden="true"><use href="#pl-${k}"/></svg>`;
if($('#plan')) $('#plan').innerHTML=CONFIG.planning.map(p=>`<span class="pl-line" aria-hidden="true"></span>
  <div class="pl-it rv">${plArt(p[3])}<div class="pl-h">${p[0]}</div><h3>${p[1]}</h3>${p[2]?`<p>${p[2]}</p>`:''}</div>`).join('');

/* petits dessins animés, au trait blanc, style vintage */
const ANIM={
  plane:`<svg class="an an-plane" viewBox="0 0 220 120" aria-hidden="true">
    <g class="an-clouds"><path d="M20 30q4-9 13-6q5-8 14-2q9-1 8 8H20Z"/><path d="M150 96q3-7 10-5q4-6 11-1q7-1 6 6h-27Z"/><path d="M240 40q4-9 13-6q5-8 14-2q9-1 8 8h-35Z"/></g>
    <g class="an-fly">
      <path class="an-trail" d="M4 64q16-5 28-3"/>
      <path class="fill" d="M92 40Q90 32 98 32H150Q158 32 156 40Z"/>
      <path d="M106 40L104 74M144 40L146 74M120 40L123 47" class="thin"/>
      <path class="fill" d="M40 60C46 52 70 48 110 47L150 46C162 46 170 50 172 56V66C170 72 162 74 150 74L110 73C80 72 56 68 40 62Z"/>
      <path class="fill" d="M42 60L34 38Q38 34 44 36L60 54M44 62L26 66Q24 70 30 70L54 66"/>
      <path class="fill" d="M172 52Q181 52 181 61Q181 70 172 70Z"/>
      <path d="M60 58H168M60 64H150" class="thin"/><circle cx="86" cy="61" r="5" class="thin"/>
      <circle cx="118" cy="42" r="4" class="fill"/><path d="M114 44q-8 3-16-1M125 46L129 40" class="thin"/>
      <path class="fill" d="M96 74Q94 82 102 82H148Q156 82 154 74Z"/>
      <path d="M140 82L134 92M148 82L134 92"/><circle cx="134" cy="95" r="5" class="fill"/>
      <circle cx="183" cy="61" r="2.6" class="fill"/>
      <ellipse class="an-prop" cx="185" cy="61" rx="2.2" ry="18"/>
    </g></svg>`,
  car:`<svg class="an an-car" viewBox="0 0 220 120" aria-hidden="true">
    <path class="an-road" d="M0 107H220"/>
    <g class="an-puff"><circle cx="16" cy="88" r="3.5"/><circle cx="7" cy="82" r="5"/></g>
    <g class="an-body">
      <path class="fill" d="M26 90C20 80 22 68 32 62C38 58 44 56 50 54C58 36 74 28 100 28C122 28 134 32 142 50C160 52 178 56 188 64C196 70 196 82 192 90H176A16 16 0 0 0 144 90H78A16 16 0 0 0 46 90Z"/>
      <path d="M58 54C64 42 76 36 92 35V54ZM98 35C114 35 126 39 136 52L98 54Z"/>
      <path d="M62 52.5C67 43 77 38.5 89 38V52.5M101 38C113 38.5 122 41.5 130 51L101 52.5" class="thin" opacity=".55"/>
      <path d="M70 30.5Q100 25.5 128 31M74 33Q100 29 124 33.5" class="thin"/>
      <path d="M34 61Q110 57 187 63" class="thin"/>
      <path d="M96 56V88M139 53Q143 70 139 88M102 61h10" class="thin"/>
      <path d="M140 49l5-5h4"/>
      <circle cx="186" cy="68" r="5"/><circle cx="186" cy="68" r="2.2" class="thin"/>
      <path d="M190 77q-5 2.5-9 0M30 70l6-1M29 74l6-1M29 78l6-1" class="thin"/>
      <rect x="25" y="64" width="4" height="5" rx="1" class="thin"/>
      <path d="M180 91Q196 92 198 85M20 89Q22 94 36 93"/>
    </g>
    <g class="an-wheel"><circle cx="62" cy="92" r="14" class="fill"/><circle cx="62" cy="92" r="10.2" class="thin"/><circle cx="62" cy="92" r="6"/><circle cx="62" cy="92" r="1.6"/><path d="M62 82.5V86M62 98V101.5M52.5 92H56M68 92H71.5" class="thin"/></g>
    <g class="an-wheel"><circle cx="160" cy="92" r="14" class="fill"/><circle cx="160" cy="92" r="10.2" class="thin"/><circle cx="160" cy="92" r="6"/><circle cx="160" cy="92" r="1.6"/><path d="M160 82.5V86M160 98V101.5M150.5 92H154M166 92H169.5" class="thin"/></g>
  </svg>`,
  phone:`<svg class="an an-phone" viewBox="0 0 220 120" aria-hidden="true">
    <g class="an-waves"><path d="M52 34q-10 12 0 24M42 28q-16 18 0 36"/><path d="M168 34q10 12 0 24M178 28q16 18 0 36"/></g>
    <path d="M72 108L82 70Q110 62 138 70L148 108Z" class="fill"/><path d="M66 108H154V114H66Z" class="fill"/>
    <circle cx="110" cy="92" r="13"/><circle cx="110" cy="92" r="4.5"/>
    ${Array.from({length:10},(_,k)=>{const a=(-60+k*30)*Math.PI/180;return `<circle cx="${(110+9*Math.cos(a)).toFixed(1)}" cy="${(92+9*Math.sin(a)).toFixed(1)}" r="1.8" class="thin"/>`}).join('')}
    <path d="M88 70V62M132 70V62"/>
    <g class="an-hand"><path class="fill" d="M70 58C70 48 80 44 88 48C100 40 120 40 132 48C140 44 150 48 150 58C150 66 140 68 132 66L128 56C118 50 102 50 92 56L88 66C80 68 70 66 70 58Z"/><path d="M73 63Q80 67.5 87 65M133 65Q140 67.5 147 63M95 47Q110 42.5 125 47" class="thin"/><circle cx="78" cy="57" r=".9" class="thin"/><circle cx="82" cy="59" r=".9" class="thin"/><circle cx="142" cy="57" r=".9" class="thin"/><circle cx="138" cy="59" r=".9" class="thin"/></g>
    <path d="M72 104Q56 104 58 92q2-4 6-1q2 5-3 6q-6 0-5-7q1-5 6-3" class="thin"/>
  </svg>`
};
if($('#listInfo'))$('#listInfo').innerHTML=CONFIG.info.map((r,i)=>`<div class="rv" style="--d:${i*.1}s">${ANIM[r[2]]||''}<div class="ip-ct"><h3>${r[0]}</h3><p>${r[1]}</p></div></div>`).join('');

if($('#anPlane'))$('#anPlane').innerHTML=ANIM.plane;
if($('#anCar'))$('#anCar').innerHTML=ANIM.car;

/* ---------- Compte à rebours et calendrier ---------- */
(function(){
  const T=Date.UTC(2027,5,19,14,0,0);              // samedi 19 juin 2027, 16h00 à Ronciglione
  const cd=$('#countdown');
  function tick(){if(!cd)return;let s=Math.max(0,(T-Date.now())/1000);
    const d=Math.floor(s/86400);s-=d*86400;const h=Math.floor(s/3600);s-=h*3600;const m=Math.floor(s/60);
    cd.querySelector('[data-u=d]').textContent=d;cd.querySelector('[data-u=h]').textContent=h;cd.querySelector('[data-u=m]').textContent=m}
  tick();setInterval(tick,30000);
  const title='Matrimonio di Julia & Francesco',loc='Relais Villa Lina, Via Magenta 65, 01037 Ronciglione, Italia',
    desc='Ore 16:00 cerimonia religiosa al Duomo dei Santi Pietro e Caterina, ore 17:30 ricevimento al Relais Villa Lina. Domenica 20 giugno dalle 10:00: brunch e piscina.';
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Julia e Francesco//Matrimonio//IT','BEGIN:VEVENT','UID:mariage-julia-francesco-20270619',
    'DTSTAMP:20261216T000000Z','DTSTART:20270619T140000Z','DTEND:20270620T160000Z','SUMMARY:'+title,'LOCATION:'+loc.replace(/,/g,'\\,'),'DESCRIPTION:'+desc.replace(/,/g,'\\,'),'END:VEVENT','END:VCALENDAR'].join('\r\n');
  if($('#calIcs'))$('#calIcs').href='data:text/calendar;charset=utf-8,'+encodeURIComponent(ics);
  if($('#calGoogle'))$('#calGoogle').href='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(title)+'&dates=20270619T140000Z/20270620T160000Z&location='+encodeURIComponent(loc)+'&details='+encodeURIComponent(desc);
  const b=$('#calBtn'),m=$('#calMenu');
  if(b){b.addEventListener('click',e=>{e.stopPropagation();const o=m.hidden;m.hidden=!o;b.setAttribute('aria-expanded',o)});
    addEventListener('click',()=>{m.hidden=true;b.setAttribute('aria-expanded','false')})}
})();

/* ---------- Coins gaufrés ---------- */
$$('.emb').forEach(e=>e.insertAdjacentHTML('afterbegin','<span class="co a"><i></i></span><span class="co b"><i></i></span><span class="co c"><i></i></span><span class="co d"><i></i></span>'));

/* ---------- Dentelle : bord festonné, jours ajourés, rosaces aux coins (napperon) ---------- */
let LID=0;
const f=n=>n.toFixed(1);
function ring(ins,w,h,rad,sp){
  let s='';const x0=ins,y0=ins,x1=w-ins,y1=h-ins;
  [[x0,y0,x1,y0],[x1,y0,x1,y1],[x1,y1,x0,y1],[x0,y1,x0,y0]].forEach(([a,b,c,d])=>{
    const L=Math.hypot(c-a,d-b),n=Math.max(1,Math.round(L/sp));
    for(let i=0;i<n;i++)s+=`<circle cx="${f(a+(c-a)*i/n)}" cy="${f(b+(d-b)*i/n)}" r="${f(rad)}"/>`;
  });
  return s;
}
function rosette(cx,cy,R){
  let s=`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R)}" fill="#000"/>`;
  for(let k=0;k<8;k++){const a=k*Math.PI/4;s+=`<ellipse cx="${f(cx+Math.cos(a)*R*.52)}" cy="${f(cy+Math.sin(a)*R*.52)}" rx="${f(R*.36)}" ry="${f(R*.2)}" transform="rotate(${k*45} ${f(cx+Math.cos(a)*R*.52)} ${f(cy+Math.sin(a)*R*.52)})" fill="#fff"/>`}
  return s+`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R*.2)}" fill="#fff"/><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R*.08)}" fill="#000"/>`;
}
function drawLace(el){
  const w=el.offsetWidth,h=el.offsetHeight;if(!w||!h)return;
  const doily=el.classList.contains('doily');
  const r=doily?Math.max(6,Math.min(w,h)*.018):3.4;
  const b=doily?Math.min(w,h)*.115:(+el.dataset.b||14);
  if(w<2*b+4||h<2*b+4)return;   // élément encore trop petit (mise en page en cours)
  const col=doily?'#f3eee6':'#fffcf8',id='lc'+(LID++);
  let sc='',holes='';
  const step=r*1.75;
  [[r,r,w-r,r],[w-r,r,w-r,h-r],[w-r,h-r,r,h-r],[r,h-r,r,r]].forEach(([a,c,e,g])=>{
    const L=Math.hypot(e-a,g-c),n=Math.max(1,Math.round(L/step));
    for(let i=0;i<n;i++){const x=a+(e-a)*i/n,y=c+(g-c)*i/n;sc+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}"/>`;holes+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r*.32)}"/>`}
  });
  let extra='';
  if(doily){
    holes+=ring(r*2.3,w,h,r*.36,r*1.05);
    holes+=ring(b*.36,w,h,b*.075,b*.2);
    holes+=ring(b*.55,w,h,b*.075,b*.2);
    holes+=ring(b*.74,w,h,b*.04,b*.11);
    holes+=ring(b*.88,w,h,b*.03,b*.09);
    extra=[[b*.46,b*.46],[w-b*.46,b*.46],[b*.46,h-b*.46],[w-b*.46,h-b*.46]].map(([x,y])=>rosette(x,y,b*.4)).join('');
  }else{
    holes+=ring(r*2.2,w,h,1,3.8);
    holes+=ring(b*.62,w,h,1.45,5);
  }
  const svg=`<svg class="lc" viewBox="0 0 ${w} ${h}" aria-hidden="true"><defs><mask id="${id}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="${w+40}" height="${h+40}">
    <rect x="-20" y="-20" width="${w+40}" height="${h+40}" fill="#fff"/><g fill="#000">${holes}<rect x="${f(b)}" y="${f(b)}" width="${f(w-2*b)}" height="${f(h-2*b)}"/></g>${extra}</mask></defs>
    <g mask="url(#${id})" fill="${col}"><rect x="${f(r)}" y="${f(r)}" width="${f(w-2*r)}" height="${f(h-2*r)}"/>${sc}</g>
    <rect x="${f(b-.5)}" y="${f(b-.5)}" width="${f(w-2*b+1)}" height="${f(h-2*b+1)}" fill="none" stroke="${doily?'rgba(90,60,50,.35)':'rgba(120,80,60,.3)'}" stroke-width="1"/></svg>`;
  const old=el.querySelector(':scope>svg.lc');
  if(old)old.outerHTML=svg;else el.insertAdjacentHTML('afterbegin',svg);
}
const laces=$$('.lace');
const ro=new ResizeObserver(es=>es.forEach(e=>drawLace(e.target)));
laces.forEach(l=>{drawLace(l);ro.observe(l)});

/* ---------- Save the date : les personnages de l'ancienne invitation traversent derrière la photo ---------- */
(function(){
  const v=$('#stdWalk'),sec=v&&v.closest('.std');if(!v)return;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const ua=navigator.userAgent,webkit=/AppleWebKit/.test(ua)&&!/Chrome\/|Chromium\/|Edg\/|Android|Firefox/.test(ua);
  let started=false,on=false;
  function start(){if(started)return;started=true;v.src=webkit?'media/chars.mov':'media/chars.webm';
    v.addEventListener('error',()=>{if(!v.dataset.alt){v.dataset.alt=1;v.src=webkit?'media/chars.webm':'media/chars.mov'}});}
  const ph=sec.querySelector('.std-ph'),dancer=sec.querySelector('.std-music');
  let dR=0; // bord droit de la danseuse, mesuré depuis la gauche de la section
  function fit(){ // même hauteur que la photo, calée sur elle : les personnages passent derrière
    const p=ph.getBoundingClientRect(),s=sec.getBoundingClientRect();if(!p.height)return;
    v.style.top=(p.top-s.top+p.height*.08).toFixed(0)+'px';v.style.height=(p.height*.95).toFixed(0)+'px';
    if(dancer){const r=dancer.getBoundingClientRect();dR=r.right-s.left}
  }
  new ResizeObserver(fit).observe(ph);addEventListener('resize',fit);
  function place(){ // la vidéo avance de la gauche à la droite de la section pendant sa lecture
    if(on){const d=v.duration||16.2,pr=Math.min(1,(v.currentTime||0)/d),fw=v.clientWidth,W=sec.clientWidth;
      // le cadre reste presque entièrement dans l'écran : les personnages ne disparaissent plus à gauche
      const x=-fw*.1+(W-fw*.8)*pr;
      v.style.transform=`translateX(${x.toFixed(1)}px)`;
      // fondu doux en fin et en début de boucle, pour éviter le saut de droite à gauche
      v.style.opacity=Math.max(0,Math.min(1,pr/.06,(1-pr)/.06)).toFixed(2);
      // la danseuse n'entre que quand les personnages ont dépassé sa place : jamais de superposition
      if(dancer){if(!dR)fit();dancer.classList.toggle('is-on',x+fw*.2>dR&&pr<.93)}}
    requestAnimationFrame(place);
  }
  new IntersectionObserver(es=>es.forEach(e=>{on=e.isIntersecting;if(on){start();v.play().catch(()=>{})}else v.pause()}),{rootMargin:'150px'}).observe(sec);
  requestAnimationFrame(place);
})();

/* ---------- Musique (Via con me) : bouton pour activer / couper le son ---------- */
(function(){
  const a=$('#music'),b=$('#musBtn');if(!a||!b)return;
  let want=true;   // musique active à chaque ouverture du site ; elle ne se coupe que si on appuie sur le bouton
  const GEST=['pointerdown','pointerup','touchend','click','keydown'],disarm=()=>GEST.forEach(t=>removeEventListener(t,first,true)),arm=()=>GEST.forEach(t=>addEventListener(t,first,true));
  fetch(a.getAttribute('src'),{method:'HEAD'}).then(r=>{if(r.ok)b.hidden=false}).catch(()=>{});
  function show(){const on=!a.paused||(want&&!started);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Disattiva la musica':'Attiva la musica')}
  let started=false;
  function play(){started=true;a.volume=.55;const p=a.play();if(p&&p.catch)p.catch(()=>{});}
  a.addEventListener('play',show);a.addEventListener('pause',show);
  b.addEventListener('click',()=>{disarm();if(a.paused&&!(want&&!started)){want=true;play()}else{want=false;started=true;a.pause();show()}});
  // la musique démarre avec l'intro (le clic sur « Open the door »), ou au premier geste sur la page
  // elle s'arrête doucement quand la page de l'invitation apparaît (le bouton permet de la remettre)
  function stop(){disarm();want=false;started=true;if(a.paused){show();return}
    const v0=a.volume,t0=performance.now();(function f(now){const u=Math.min(1,(now-t0)/1400);a.volume=v0*(1-u);if(u<1)requestAnimationFrame(f);else{a.pause();a.volume=.55;show()}})(t0)}
  window.MUSIC={start(){if(want)play()},stop};
  show();
  // si le navigateur l'autorise, elle démarre dès l'ouverture de la page
  if(want){const p=a.play();if(p&&p.then)p.then(()=>{started=true;a.volume=.55;disarm()}).catch(()=>{});}
  // les navigateurs n'autorisent le son qu'après un premier geste : on le lance au tout premier toucher, clic ou touche
  function first(e){if(b.contains(e.target))return;if(!want||!a.paused){disarm();return}
    started=true;a.volume=.55;const p=a.play();if(p&&p.then)p.then(disarm).catch(()=>{});else disarm()}
  arm();
})();

/* ---------- Apparitions ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>io.observe(el));

/* ---------- Page « Répondez-nous » ---------- */
const rs=$('#rsvp');let lastFocus=null,pushed=false;
function openR(){lastFocus=document.activeElement;rs.classList.add('on');rs.setAttribute('aria-hidden','false');document.documentElement.classList.add('rs');rs.scrollTop=0;setTimeout(()=>$('#rsBack').focus({preventScroll:true}),50);if(location.hash!=='#rsvp'){history.pushState({rsvp:1},'','#rsvp');pushed=true}}
function closeR(fromPop){rs.classList.remove('on');rs.setAttribute('aria-hidden','true');document.documentElement.classList.remove('rs');
  if(!fromPop&&location.hash==='#rsvp'){if(pushed)history.back();else history.replaceState(null,'',location.pathname+location.search)}
  pushed=false;if(lastFocus&&lastFocus!==document.body)lastFocus.focus({preventScroll:true})}
$$('[data-open-rsvp]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();openR()}));
$('#rsBack').addEventListener('click',()=>closeR(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&rs.classList.contains('on'))closeR(false)});
addEventListener('popstate',()=>{if(location.hash==='#rsvp')openR();else if(rs.classList.contains('on'))closeR(true)});
if(location.hash==='#rsvp')openR();

const send=$('#send'),note=$('#note'),{whatsapp,email}=CONFIG.rsvp;
/* fiches invités */
const gWrap=$('#guests'),tpl=$('#gTpl');let GID=0;
function renum(){const gs=[...gWrap.querySelectorAll('.g')];gs.forEach((g,i)=>{g.querySelector('.gn').textContent=i+1;g.querySelector('.g-del').hidden=gs.length<2});
  const a=gs.filter(g=>g.querySelector('.g-kind:checked').value==='adulte').length,e=gs.length-a;
  $('#gCount').textContent=`${a} adult${a===1?'o':'i'} · ${e} bambin${e===1?'o':'i'}`}
function addGuest(){const n=tpl.content.firstElementChild.cloneNode(true),id=GID++;
  n.querySelectorAll('.g-kind').forEach(r=>r.name='k'+id);n.querySelectorAll('.g-all').forEach(r=>r.name='a'+id);
  n.addEventListener('change',()=>{n.querySelector('.g-age-w').hidden=n.querySelector('.g-kind:checked').value!=='enfant';
    n.querySelector('.g-all-w').hidden=n.querySelector('.g-all:checked').value!=='oui';renum()});
  n.querySelector('.g-del').addEventListener('click',()=>{n.remove();renum()});
  gWrap.appendChild(n);renum();return n}
addGuest();
$('#addG').addEventListener('click',()=>{const n=addGuest();n.querySelector('.g-name').focus()});
function buildMsg(){
  const v=nm=>(document.querySelector(`input[name=${nm}]:checked`)||{}).value||'?';
  const l=['Ciao! Risposta per il matrimonio di Julia & Francesco:',`Matrimonio sabato: ${v('sam')}`,`Brunch domenica: ${v('dim')}`,$('#gCount').textContent];
  gWrap.querySelectorAll('.g').forEach((g,i)=>{
    const q=c=>g.querySelector(c),kind=q('.g-kind:checked').value;
    let t=`${i+1}. ${q('.g-name').value||'?'} (${kind==='enfant'?'bambino':'adulto'}${kind==='enfant'&&q('.g-age').value?', '+q('.g-age').value+' anni':''})`;
    const no=[q('.g-agneau').checked&&'niente agnello',q('.g-truffe').checked&&'niente tartufo'].filter(Boolean);
    if(no.length)t+=` · ${no.join(', ')}`;
    if(q('.g-all:checked').value==='oui')t+=` · allergie: ${q('.g-all-t').value||'da specificare'}${q('.g-traces').checked?' (escludere anche le tracce)':''}`;
    l.push(t)});
  if($('#msg').value)l.push('Messaggio: '+$('#msg').value);
  return l.join('\n');
}
function valid(){const f=$('#form');if(!f.checkValidity()){f.reportValidity();return false}return true}
if(whatsapp)send.insertAdjacentHTML('beforeend','<button class="ip-btn" type="button" data-go="wa">Invia tramite WhatsApp</button>');
if(email)send.insertAdjacentHTML('beforeend','<button class="ip-btn" type="button" data-go="mail">Invia per e-mail</button>');
const LANG='it',TXT={"send": "Invia", "sending": "Invio in corso…", "noconf": "Il modulo non è ancora collegato al foglio delle risposte.", "thanks": "Grazie, la vostra risposta è stata registrata!", "thanks2": "Non vediamo l’ora di festeggiare con voi in Italia.", "fail": "L’invio non è riuscito. Controllate la connessione internet e premete di nuovo «&nbsp;Invia&nbsp;»."};
/* envoi des réponses dans le Google Sheet (CONFIG.rsvp.sheet) : on n'affiche « merci » que si le Sheet a confirmé l'enregistrement */
const SHEET=CONFIG.rsvp.sheet;
const newId=()=>(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2));
let RID=newId();
function collect(){
  const v=nm=>((document.querySelector(`input[name=${nm}]:checked`)||{}).value||'');
  const yn=x=>x==='non'||x==='no'?'non':x?'oui':'';
  return {id:RID,lang:LANG,sam:yn(v('sam')),dim:yn(v('dim')),msg:$('#msg').value.trim(),
    guests:[...gWrap.querySelectorAll('.g')].map(g=>{const q=c=>g.querySelector(c),kind=q('.g-kind:checked').value,all=q('.g-all:checked').value==='oui';
      return {name:q('.g-name').value.trim(),kind:kind==='enfant'?'enfant':'adulte',age:kind==='enfant'?q('.g-age').value:'',
        agneau:q('.g-agneau').checked,truffe:q('.g-truffe').checked,all,allT:all?q('.g-all-t').value.trim():'',traces:all&&q('.g-traces').checked}})};
}
if(!whatsapp&&!email)send.innerHTML=`<button class="ip-btn" type="submit">${TXT.send}</button>`;
$('#form').addEventListener('submit',async e=>{e.preventDefault();if(!valid())return;
  if(!SHEET){note.textContent=TXT.noconf;return}
  const btn=send.querySelector('button[type=submit]');btn.disabled=true;btn.textContent=TXT.sending;note.textContent='';
  const data=JSON.stringify(collect());
  for(let i=0;i<4;i++){
    try{const r=await fetch(SHEET,{method:'POST',body:data});const j=await r.json();
      if(j&&j.ok){RID=newId();const f=$("#form");f.hidden=true;f.style.display="none";
        f.insertAdjacentHTML('afterend',`<div class="rs-done" role="status"><p>${TXT.thanks}</p><p class="rs-done-s">${TXT.thanks2}</p></div>`);
        $('.rs-done').scrollIntoView({block:'center',behavior:'smooth'});return}}catch(_){}
    await new Promise(r=>setTimeout(r,1500*(i+1)));
  }
  btn.disabled=false;btn.textContent=TXT.send;note.textContent=TXT.fail;
});

send.addEventListener('click',e=>{
  const go=e.target.dataset.go;if(!go)return;if(!valid())return;
  const m=encodeURIComponent(buildMsg());
  if(go==='wa')open(`https://wa.me/${whatsapp}?text=${m}`,'_blank');else location.href=`mailto:${email}?subject=${encodeURIComponent('Risposta matrimonio')}&body=${m}`;
  note.textContent='Grazie! Il vostro messaggio è pronto, non resta che inviarlo.';
});
})();

/* ---------- Liste de mariage : copier l'IBAN ---------- */
document.querySelectorAll('.gift-copy').forEach(b=>b.addEventListener('click',()=>{
  const el=document.getElementById(b.dataset.copy);if(!el)return;
  const txt=el.textContent.replace(/\s+/g,'');
  const done=()=>{const t=b.textContent;b.textContent='IBAN copiato';b.classList.add('ok');setTimeout(()=>{b.textContent=t;b.classList.remove('ok')},1800)};
  if(navigator.clipboard)navigator.clipboard.writeText(txt).then(done,()=>{getSelection().selectAllChildren(el)});
  else getSelection().selectAllChildren(el);
}));
