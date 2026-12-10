const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const PH=["#C7FF4A","#B9A5FF","#F5F1E8","#FFB4A2","#9EE7FF"];
const IC={arrow:'<path d="M7 17 17 7M7 7h10v10"/>',mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',ig:'<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',in:'<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',wa:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',up:'<path d="m5 12 7-7 7 7M12 19V5"/>'};
const icon=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
$$("[data-i]").forEach(e=>e.innerHTML=icon(e.dataset.i));
$("#mx").innerHTML=icon("x");$("#top").innerHTML=icon("up");$("#burger").innerHTML=icon("menu");
$("#yr").textContent=new Date().getFullYear();
// marquee
const words=["Logo Design","Branding","Packaging","Posters","Social Media","Photo Editing"];
$("#mq").innerHTML=[...words,...words,...words,...words].map(w=>`<span>${w} ✦</span>`).join("");
// loader: greetings + counter, then blinds wipe
(()=>{
const L=$("#loader"),w=$("#ldw"),n=$("#ldn"),bar=$("#ldb"),words=["Hello","नमस्ते","Hey!"];
const min=matchMedia("(prefers-reduced-motion: reduce)").matches?500:2300,t0=performance.now();
let loaded=document.readyState==="complete",wi=-1,fin=false;
addEventListener("load",()=>{loaded=true});setTimeout(()=>{loaded=true},4500);
const tick=t=>{
 const p=1-Math.pow(1-Math.min(1,(t-t0)/min),3);let v=Math.floor(p*100);if(!loaded)v=Math.min(v,99);
 n.textContent=v;bar.style.transform=`scaleX(${v/100})`;
 const k=Math.min(words.length-1,Math.floor(p*words.length));
 if(k!==wi){wi=k;w.textContent=words[k];w.style.animation="none";void w.offsetWidth;w.style.animation=""}
 if(v>=100&&!fin){fin=true;setTimeout(()=>L.classList.add("out"),250);setTimeout(()=>L.classList.add("done"),550);return}
 requestAnimationFrame(tick);
};
requestAnimationFrame(tick);
})();
// nav
const burger=$("#burger"),links=$("#links");
burger.onclick=()=>{const o=links.classList.toggle("open");burger.setAttribute("aria-expanded",o);burger.setAttribute("aria-label",o?"Close menu":"Open menu")};
$$("#links a").forEach(a=>a.addEventListener("click",()=>{links.classList.remove("open");burger.setAttribute("aria-expanded","false")}));
const secs=["home","about","work","skills","contact"].map(id=>document.getElementById(id));
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$("#links a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
secs.forEach(s=>spy.observe(s));
$("#top").onclick=()=>scrollTo({top:0,behavior:"smooth"});
// reveal
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");rv.unobserve(e.target)}}),{threshold:.12});
$$(".rv").forEach(e=>rv.observe(e));
// cursor
const cur=$("#cur");
if(matchMedia("(hover:hover) and (pointer:fine)").matches){
 addEventListener("mousemove",e=>{cur.style.transform=`translate(${e.clientX-9}px,${e.clientY-9}px)`;cur.classList.toggle("big",!!e.target.closest("a,button,.pj,input,textarea"))});
}
// skills
$("#skgrid").innerHTML=SKILLS.map(([n,s,c,d])=>`<article class="sc rv" style="--c:${c}"><div class="ic" aria-hidden="true">${s}</div><div><h3>${n}</h3><p>${d}</p></div></article>`).join("");
$$("#skgrid .rv").forEach(e=>rv.observe(e));
// gallery
let cat=CATEGORIES[0],shown=[],idx=0,pv={p:null,im:[]};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fl=$("#filters");
fl.innerHTML=CATEGORIES.map(c=>`<button type="button" aria-pressed="${c==="CATEGORIES[0]"}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
fl.onclick=e=>{const b=e.target.closest("button");if(!b)return;cat=b.dataset.c;$$("button",fl).forEach(x=>x.setAttribute("aria-pressed",x===b));render()};
function visual(p,i){return p.img?`<img src="${esc(p.img)}" alt="${esc(p.title)} — ${esc(p.cat)}" loading="lazy" decoding="async">`:`<div class="ph" style="aspect-ratio:${p.ratio||"1/1"};background-color:${PH[i%PH.length]}" role="img" aria-label="Placeholder image for ${esc(p.title)}"><span>${esc(p.title)}<br><small style="font:600 .7rem Poppins;letter-spacing:.12em">PLACEHOLDER</small></span></div>`}
function render(){
 shown=PROJECTS.map((p,i)=>({...p,i})).filter(p=>p.cat===cat);
 $("#grid").innerHTML=shown.map((p,k)=>`<button type="button" class="pj" data-k="${k}" style="animation-delay:${k*50}ms" aria-label="Open ${esc(p.title)}, ${esc(p.cat)}">${visual(p,p.i)}<span class="cap"><span><small>${esc(p.cat)}</small><h3>${esc(p.title)}</h3></span>${icon("arrow")}</span></button>`).join("");
 $("#empty").style.display=shown.length?"none":"block";
}
render();
// modal
const modal=$("#modal");let lastFocus;
function setImg(j){const p=pv.p,im=pv.im;
 $("#mimg").innerHTML=im.length?`<img src="${esc(im[j])}" alt="${esc(p.title)} — ${esc(p.cat)} (${j+1} of ${im.length})">`:visual(p,p.i);
 $("#mth").innerHTML=im.length>1?im.map((s,n)=>`<button type="button" class="th" data-n="${n}" aria-pressed="${n===j}" aria-label="View photo ${n+1} of ${im.length}"><img src="${esc(s)}" alt="" loading="lazy"></button>`).join(""):""}
function show(k){idx=(k+shown.length)%shown.length;const p=shown[idx];
 pv={p,im:[p.img,...(p.more||[])].filter(Boolean)};setImg(0);
 $("#mc").textContent=p.cat;$("#mt").textContent=p.title;$("#md").textContent=p.desc||"";
 $("#mp").style.display=$("#mn").style.display=shown.length>1?"":"none"}
function open(k){lastFocus=document.activeElement;show(k);modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";$("#mx").focus()}
function close(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";lastFocus&&lastFocus.focus()}
$("#grid").onclick=e=>{const b=e.target.closest(".pj");if(b)open(+b.dataset.k)};
$("#mth").onclick=e=>{const b=e.target.closest(".th");if(b)setImg(+b.dataset.n)};
$("#mx").onclick=close;$("#mp").onclick=()=>show(idx-1);$("#mn").onclick=()=>show(idx+1);
modal.onclick=e=>{if(e.target===modal)close()};
addEventListener("keydown",e=>{if(!modal.classList.contains("open"))return;
 if(e.key==="Escape")close();if(e.key==="ArrowLeft")show(idx-1);if(e.key==="ArrowRight")show(idx+1);
 if(e.key==="Tab"){const f=$$("button",modal).filter(b=>b.offsetParent);const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
// contact links
function setLink(id,href,ids){ [id,...ids].forEach(i=>{const a=$("#"+i);if(!a)return;a.href=href;if(/^https?:/.test(href)){a.target="_blank";a.rel="noopener noreferrer"}})}
if(CONFIG.email){const l=$("#lmail");l.href="mailto:"+CONFIG.email;l.firstChild.textContent="Email — "+CONFIG.email+" "}
if(CONFIG.instagram){setLink("lig",CONFIG.instagram,["fig"]);$("#lig").firstChild.textContent="Instagram "}
if(CONFIG.linkedin){setLink("lin",CONFIG.linkedin,["fin"]);$("#lin").firstChild.textContent="LinkedIn "}
if(CONFIG.whatsapp){const n=String(CONFIG.whatsapp).trim();const u=/^https?:/.test(n)?n:"https://wa.me/"+n.replace(/\D/g,"");setLink("lwa",u,["fwa"]);$("#lwa").firstChild.textContent="WhatsApp "}
// form
$("#form").addEventListener("submit",e=>{e.preventDefault();
 const f=e.target,v=n=>f.elements[n].value.trim();let ok=true;
 const chk=(n,id,bad,msg)=>{$("#"+id).textContent=bad?msg:"";f.elements[n].setAttribute("aria-invalid",!!bad);if(bad){ok=false}};
 chk("name","en",!v("name"),"Please enter your name.");
 chk("email","ee",!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email")),"Please enter a valid email.");
 chk("message","em",v("message").length<5,"Please write a short message.");
 const s=$("#fs");if(!ok){s.textContent="";return}
 if(CONFIG.email){location.href=`mailto:${CONFIG.email}?subject=${encodeURIComponent("Portfolio enquiry from "+v("name"))}&body=${encodeURIComponent(v("message")+"\n\n— "+v("name")+" ("+v("email")+")")}`;s.textContent="Opening your email app…"}
 else s.textContent="Form works, but no email address is set yet (see CONFIG in the code).";
});
// hero -> about travelling photo
(()=>{
const A_=$("#slotA"),B_=$("#pf"),stage=$("#stage");if(!A_||!B_)return;
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const mk=c=>{const d=document.createElement("div");d.className=c;document.body.appendChild(d);return d};
const g1=mk("fly-gh"),g2=mk("fly-gh b"),fly=mk("");fly.id="fly";
fly.innerHTML=`<div class="fly-body">${CONFIG.photo?`<img src="${esc(CONFIG.photo)}" alt="Portrait of Shubh Sahu" decoding="async">`:`<div><span class="fly-s">S</span><small>your photo<br>goes here</small></div>`}</div><span class="fly-tape"></span><span class="fly-badge">Mumbai, IN ✦</span>`;
if(!CONFIG.photo)fly.setAttribute("aria-hidden","true");
document.documentElement.classList.add("fly-on");
const body=fly.firstChild;
const xy=el=>{let x=0,y=0;for(let n=el;n;n=n.offsetParent){x+=n.offsetLeft;y+=n.offsetTop}return{cx:x+el.offsetWidth/2,cy:y+el.offsetHeight/2,w:el.offsetWidth,h:el.offsetHeight}};
const lerp=(a,b,t)=>a+(b-a)*t,ss=t=>t*t*(3-2*t),cl=t=>Math.min(1,Math.max(0,t));
const LIME=[199,255,74],INK=[17,17,17];
const mix=(a,b,t)=>`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],t))).join(",")})`;
const gs=[{k:.14,el:g1,s:null},{k:.08,el:g2,s:null}];
function frame(){
 const A=xy(A_),B=xy(B_),end=Math.max(240,B.cy-innerHeight*.5);
 const p=reduce?1:cl(scrollY/end),e=ss(p),sn=Math.sin(Math.PI*e);
 const w=lerp(A.w,B.w,e),h=lerp(A.h,B.h,e);
 const wig=reduce?0:-Math.sin(Math.PI*2*e)*Math.min(70,innerWidth*.07);
 const wm=Math.min(70,innerWidth*.07),fit=Math.min(1,(innerWidth-2*wm-16)/Math.hypot(w,h));
 const T={x:lerp(A.cx,B.cx,e)+wig-w/2,y:lerp(A.cy,B.cy,e)-h/2,w,h,rot:357*e,sc:(1+.06*sn)*lerp(1,fit,sn)};
 const r0=Math.min(A.w,A.h)/2,rt=Math.min(lerp(r0,200,e),w/2),rb=Math.min(lerp(r0,24,e),w/2);
 const br=`${rt}px ${rt}px ${rb}px ${rb}px`,col=mix(LIME,INK,e);
 const put=(el,t)=>{el.style.width=t.w+"px";el.style.height=t.h+"px";el.style.transform=`translate(${t.x}px,${t.y}px) rotate(${t.rot}deg) scale(${t.sc})`};
 put(fly,T);fly.style.fontSize=w/11+"px";
 fly.style.setProperty("--bob",(1-e).toFixed(3));fly.style.setProperty("--t",ss(cl((e-.8)/.2)).toFixed(3));
 body.style.borderRadius=br;body.style.borderColor=col;
 body.style.boxShadow=`${10*e}px ${10*e}px 0 ${col},0 0 ${70*sn}px rgba(199,255,74,${.55*sn})`;
 if(stage)stage.style.opacity=1-.78*Math.min(1,p*4);
 let moving=false;
 gs.forEach(g=>{
  if(!g.s||reduce)g.s={...T};
  const S=g.s;for(const k of["x","y","w","h","rot","sc"])S[k]+=(T[k]-S[k])*g.k;
  const d=Math.hypot(T.x-S.x,T.y-S.y)+Math.abs(T.w-S.w)/2;
  put(g.el,S);g.el.style.borderRadius=br;g.el.style.opacity=reduce?0:Math.min(.55,d/90);
  if(d>.4)moving=true;
 });
 return moving;
}
let raf=0;const req=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;if(frame())req()})};
addEventListener("scroll",req,{passive:true});addEventListener("resize",req);addEventListener("load",req);
if(window.ResizeObserver)new ResizeObserver(req).observe(document.body);
if(document.fonts)document.fonts.ready.then(req);
req();
})();
// gen-z extras: progress bar, sparkles, spotlight, magnetic buttons, page-wipe transition
(()=>{
const fine=matchMedia("(hover:hover) and (pointer:fine)").matches,rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
const pr=document.createElement("div");pr.id="prog";document.body.appendChild(pr);
const up=()=>{pr.style.transform=`scaleX(${scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)})`};
addEventListener("scroll",up,{passive:true});up();
if(rm)return;
const c=document.createElement("div");c.id="curtain";c.setAttribute("aria-hidden","true");
c.innerHTML="<i></i><i></i><i></i><i></i><i></i><b></b>";
[...c.children].forEach((e,n)=>e.style.setProperty("--n",n));document.body.appendChild(c);
const lab={"#home":"Home","#about":"About me","#work":"My work","#skills":"Skills","#contact":"Say hi"};let busy=false;
document.addEventListener("click",ev=>{
 const a=ev.target.closest('a[href^="#"]');if(!a)return;
 const h=a.getAttribute("href"),t=h.length>1&&document.querySelector(h);if(!t)return;
 ev.preventDefault();if(busy)return;busy=true;
 c.querySelector("b").textContent=(lab[h]||"")+" ✦";c.className="in";
 setTimeout(()=>{t.scrollIntoView({behavior:"instant"});history.pushState(null,"",h);c.className="out"},850);
 setTimeout(()=>{c.className="";busy=false},1750);
});
if(!fine)return;
const home=$("#home");let last=0,n=0;
addEventListener("pointermove",e=>{
 if(home){const r=home.getBoundingClientRect();home.style.setProperty("--mx",e.clientX-r.left+"px");home.style.setProperty("--my",e.clientY-r.top+"px")}
 const t=performance.now();if(t-last<45)return;last=t;
 const s=document.createElement("span");s.className="spark";s.textContent="✦";s.style.left=e.clientX+"px";s.style.top=e.clientY+"px";s.style.color=n++%2?"var(--lav)":"var(--lime)";document.body.appendChild(s);setTimeout(()=>s.remove(),800);
});
$$(".btn").forEach(b=>{b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.25}px ${(e.clientY-r.top-r.height/2)*.35}px`});b.addEventListener("pointerleave",()=>{b.style.translate=""})});
})();
