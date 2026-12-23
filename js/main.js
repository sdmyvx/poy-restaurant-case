/* Poy Syudy — site behaviour (loads after data.js) */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;

/* Build rhombus lattice */
$("#lat").innerHTML=Array.from({length:100},(_,i)=>`<use href="#rh" x="${(i%10)*40}" y="${Math.floor(i/10)*40}" width="40" height="40" opacity="${(.15+((i*37)%10)/14).toFixed(2)}"/>`).join("");
/* Signature cards */
/* Menu */
const ORN='<div class="orp" aria-hidden="true"><!-- PHOTO SLOT: dish photo, 4:5, min 800x1000 --><svg viewBox="0 0 240 240" width="72%">'+Array.from({length:36},(_,i)=>`<use href="#rh" x="${(i%6)*40}" y="${Math.floor(i/6)*40}" width="40" height="40" opacity=".55"/>`).join("")+'</svg></div>';
function pics(k){const a=PICS[k]||[];$("#mpics").innerHTML=a.length?a.map(n=>{const g=n<0&&G(-n),p=n>0?PH[n]:{s:g.src,w:g.getAttribute("width"),h:g.getAttribute("height"),a:g.alt};return `<button type="button" aria-label="Open photo"><img src="${p.s}" alt="${p.a}" width="${p.w}" height="${p.h}" decoding="async" loading="lazy"></button>`}).join(""):ORN;
 const ps=$$("#mpics img");ps.forEach((im,j)=>im.parentNode.onclick=()=>lbShow(j,ps))}
const renderRail=()=>{const u=lang==="ua";$("#rail").innerHTML=SIG.map((d,i)=>{const q=PH[d[3]],t=u?d[0]:d[4],x=u?d[2]:d[5];return `<article class="card"><div class="ph"><img src="${q.s}" alt="${q.a}" width="${q.w}" height="${q.h}" decoding="async" loading="lazy"><span class="num" aria-hidden="true">${i+1}</span></div><div class="cb"><h3>${t}</h3>${x?`<p class="mute">${x}</p>`:""}<div class="pr">${d[1]} ₴</div></div></article>`}).join("")};renderRail();
const tabs=$("#tabs"),ind=$(".ind",tabs),list=$("#mlist");
Object.keys(MENU).forEach((k,i)=>{const b=document.createElement("button");b.role="tab";b.textContent=k;b.setAttribute("aria-selected",i==0);b.onclick=()=>show(k,b);tabs.insertBefore(b,ind)});
function place(b){ind.style.left=b.offsetLeft+"px";ind.style.width=b.offsetWidth+"px"}
function show(k,b){$$("button",tabs).forEach(x=>x.setAttribute("aria-selected",x===b));place(b);
 list.dataset.k=k;list.innerHTML=MENU[k].map((d,i)=>`<div class="dish" style="animation-delay:${i*70}ms"><div class="row"><h3>${lang==="ua"?d[0]:d[3]}</h3><span class="dots"></span><span class="p">${d[2]} ₴</span></div>${(lang==="ua"?d[1]:d[4])?`<p>${lang==="ua"?d[1]:d[4]}</p>`:""}</div>`).join("");pics(k)}
show(Object.keys(MENU)[0],$("button",tabs));addEventListener("resize",()=>place($('[aria-selected=true]',tabs)));document.fonts&&document.fonts.ready.then(()=>place($('[aria-selected=true]',tabs)));
/* Marquee */
$("#mq").innerHTML=Array(2).fill(["Hospitality","Tradition","Celebration","Flavour"].map(w=>`<span>${w}</span><span>·</span>`).join("")).join("");
/* Reviews */
const renderRev=()=>{$("#track").innerHTML=REVIEWS.map(r=>`<figure class="q"><p>${lang==="ua"?r[1]:r[0]}</p><footer>${r[2]} · ${T("Google review (sample)")}</footer></figure>`).join("")};renderRev();
$("#bars").innerHTML=STARS.map(s=>`<div class="bar"><span>${s[0]}</span><i><b data-w="${s[1]}"></b></i><span>${s[1]}%</span></div>`).join("");
const tr=$("#track");$("#next").onclick=()=>tr.scrollBy({left:tr.clientWidth+24,behavior:"smooth"});$("#prev").onclick=()=>tr.scrollBy({left:-tr.clientWidth-24,behavior:"smooth"});
/* Form options */
$("#ft").innerHTML+=["12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00"].map(t=>`<option>${t}</option>`).join("");
$("#fg").innerHTML='<option value="">&nbsp;</option>'+[1,2,3,4,5,6,7,8,9].map(n=>`<option>${n}</option>`).join("")+"<option>10 or more (please call us)</option>";
const today=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);$("#fd").min=today;
const chk={fn:v=>v.trim().length>1,fp:v=>v.replace(/\D/g,"").length>=9,fd:v=>v&&v>=today,ft:v=>!!v,fg:v=>!!v};
Object.keys(chk).forEach(id=>{const el=$("#"+id);["blur","change"].forEach(e=>el.addEventListener(e,()=>el.closest(".f").classList.toggle("bad",!chk[id](el.value))))});
$("#rf").addEventListener("submit",e=>{e.preventDefault();let ok=true;
 Object.keys(chk).forEach(id=>{const el=$("#"+id),g=chk[id](el.value);el.closest(".f").classList.toggle("bad",!g);if(!g&&ok){el.focus();ok=false}});
 if(!ok)return;const b=$(".btn[type=submit]");b.disabled=true;b.classList.add("loadg");$("#bt").textContent=T("Sending…");
 setTimeout(()=>{$("#rbox").classList.add("done")},1500)}); /* TODO: replace timeout with real POST (e.g. Formspree / backend) */

/* Language: swaps every known text node, dynamic content re-renders */
function walk(){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)?2:1});let n;
 while(n=w.nextNode()){const o=n.__en??n.nodeValue,k=o.trim();if(k&&k in UA){n.__en=o;const v=lang==="ua"?o.replace(k,()=>UA[k]):o;if(n.nodeValue!==v)n.nodeValue=v}}}
function setLang(l){lang=l;document.documentElement.lang=l==="ua"?"uk":"en";$$(".lang button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.l===l));
 document.title=l==="ua"?"Пой Сюди — ресторан закарпатської кухні в Оноківцях":"Poy Syudy — Transcarpathian Restaurant in Onokivtsi";walk();renderRev();renderRail();show(list.dataset.k,$("[aria-selected=true]",tabs))}
$$(".lang button").forEach(b=>b.onclick=()=>setLang(b.dataset.l));
if(/^uk/i.test(navigator.language))setLang("ua");

/* Lightbox */
const imgs=$$(".mas img"),lb=$("#lb"),li=$("#lbi");let ci=0,L=imgs;
function lbShow(i,l){if(l)L=l;ci=(i+L.length)%L.length;li.src=L[ci].src;li.alt=L[ci].alt;lb.classList.add("on");document.body.classList.add("loading");lb.focus()}
function lbHide(){lb.classList.remove("on");document.body.classList.remove("loading")}
imgs.forEach((im,i)=>im.parentNode.onclick=()=>lbShow(i,imgs));
$("#lbc").onclick=lbHide;$("#lbp").onclick=()=>lbShow(ci-1);$("#lbn").onclick=()=>lbShow(ci+1);lb.onclick=e=>{if(e.target===lb)lbHide()};
addEventListener("keydown",e=>{if(!lb.classList.contains("on"))return;if(e.key==="Escape")lbHide();if(e.key==="ArrowRight")lbShow(ci+1);if(e.key==="ArrowLeft")lbShow(ci-1)});

/* Mobile nav */
const bg=$(".burger"),nav=$("#nav");bg.onclick=()=>{const o=nav.classList.toggle("open");bg.setAttribute("aria-expanded",o);document.body.style.overflow=o?"hidden":""};
$$("nav a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");bg.setAttribute("aria-expanded",false);document.body.style.overflow=""}));

/* Smooth scroll (lerp, desktop wheel only) */
let cur=scrollY,tgt=scrollY,raf=0;const max=()=>document.documentElement.scrollHeight-innerHeight;
function tick(){cur+=(tgt-cur)*.1;scrollTo(0,cur);raf=Math.abs(tgt-cur)>.5?requestAnimationFrame(tick):0}
const smooth=!reduce&&matchMedia("(hover:hover) and (pointer:fine)").matches;
if(smooth){addEventListener("wheel",e=>{if(e.ctrlKey||document.body.classList.contains("loading"))return;let n=e.target;while(n&&n!==document.body){if(n.scrollWidth>n.clientWidth&&/auto|scroll/.test(getComputedStyle(n).overflowX)&&Math.abs(e.deltaX)>Math.abs(e.deltaY))return;n=n.parentElement}
 e.preventDefault();tgt=Math.max(0,Math.min(max(),tgt+e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?innerHeight:1)));if(!raf)raf=requestAnimationFrame(tick)},{passive:false});
 addEventListener("scroll",()=>{if(!raf){cur=tgt=scrollY}},{passive:true})}
$$('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{const t=$(a.getAttribute("href"));if(!t)return;e.preventDefault();const y=t.getBoundingClientRect().top+scrollY;
 if(smooth){tgt=Math.min(max(),y);if(!raf)raf=requestAnimationFrame(tick)}else scrollTo({top:y,behavior:reduce?"auto":"smooth"})}));

/* Header state, parallax */
const hd=$("#top"),pat=$(".pat");addEventListener("scroll",()=>{hd.classList.toggle("s",scrollY>40);if(!reduce&&scrollY<innerHeight*1.2)pat.style.transform=`translateY(${scrollY*.15}px) rotate(${scrollY*.01}deg)`},{passive:true});

/* Reveal observer + count-up */
function count(el){const to=+el.dataset.to,d=+el.dataset.d||0,t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/1800),v=to*(1-Math.pow(1-p,3));el.textContent=v.toFixed(d);if(p<1)requestAnimationFrame(f)})(t0)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add("in");io.unobserve(t);
 $$("[data-to]",t).forEach(count);if(t.matches("[data-to]"))count(t);$$("[data-w]",t).forEach(b=>b.style.width=b.dataset.w+"%")}),{threshold:.15});
const arm=()=>$$(".fu,h2,#reviews .sum,#sig h2,#hero h1").forEach(el=>io.observe(el));

/* Preloader */
addEventListener("load",()=>setTimeout(()=>{$("#pre").classList.add("hide");document.body.classList.remove("loading");arm();$("#hero .kicker").classList.add("in");setTimeout(()=>$("#pre").remove(),1400)},reduce?0:1900));

/* Cursor + magnetic */
if(matchMedia("(hover:hover) and (pointer:fine)").matches&&!reduce){document.body.classList.add("cc");const c=$(".cur"),f=$(".fol");let x=0,y=0,fx=0,fy=0;
 addEventListener("mousemove",e=>{x=e.clientX;y=e.clientY;document.body.classList.add("mv");c.style.transform=`translate(${x}px,${y}px)`});
 (function l(){fx+=(x-fx)*.16;fy+=(y-fy)*.16;f.style.transform=`translate(${fx}px,${fy}px)`;requestAnimationFrame(l)})();
 $$("a,button,select,input,textarea").forEach(el=>{el.addEventListener("mouseenter",()=>f.classList.add("h"));el.addEventListener("mouseleave",()=>f.classList.remove("h"))});
 $$(".mag").forEach(m=>{m.addEventListener("mousemove",e=>{const r=m.getBoundingClientRect();m.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.22}px,${(e.clientY-r.top-r.height/2)*.35}px)`});m.addEventListener("mouseleave",()=>m.style.transform="")})}

/* Seasonal gold particles */
(function(){const cv=$("#snow");if(!SEASONAL||reduce){cv.remove();return}const g=cv.getContext("2d");let w,h,P=[];
 function rs(){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio,2);w=cv.width=r.width*d;h=cv.height=r.height*d;P=Array.from({length:w<900?28:55},()=>({x:Math.random()*w,y:Math.random()*h,r:(Math.random()*1.6+.5)*d,v:(Math.random()*.25+.1)*d,s:Math.random()*6.28,a:Math.random()*.5+.2}))}
 rs();addEventListener("resize",rs);let vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
 (function f(t){if(vis){g.clearRect(0,0,w,h);P.forEach(p=>{p.y+=p.v;p.x+=Math.sin(t/2500+p.s)*.25;if(p.y>h+5){p.y=-5;p.x=Math.random()*w}g.beginPath();g.fillStyle=`rgba(201,164,92,${p.a})`;g.arc(p.x,p.y,p.r,0,6.28);g.fill()})}requestAnimationFrame(f)})(0)})();
