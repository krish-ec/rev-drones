const B="https://www.revdrones.in",A=B+"/assets/";
// ===== ALL CONTENT EXTRACTED FROM revdrones.in — edit here =====
const D={
 intro:"RevDrones plans, flies {wave} and processes every mission {line} end-to-end — pairing certified pilots {prop} with automation and AI-driven {eye} data analysis, so clients get decisions, not just footage.",
 stats:[[1,"Lakh+","Acres land surveyed"],[500,"+","Projects done"],[10,"Lakhs+","Images processed"],[10000,"+","Flights"]],
 ticker:["Solar","Wind","Grid","Pipeline","LiDAR","Thermography","Survey"],
 hero:[
  {n:"Solar",t:"Precision from <em>above,</em> decisions on the ground.",p:"Thermal inspection and survey of utility solar sites, delivered as a service.",c:"Explore Solar",l:"/saas/solar.html",i:A+"saas/solar.jpg"},
  {n:"Wind",t:"Wind turbine <em>blade audits.</em>",p:"Sub-millimeter scans that catch erosion, lightning strikes and cracks.",c:"Explore Wind",l:"/saas/wind.html",i:A+"saas/windmill.jpg"},
  {n:"Grid",t:"Grid & <em>transmission corridors.</em>",p:"LiDAR mapping and insulator diagnostics for high-voltage networks.",c:"Explore Grid",l:"/saas/powerline.html",i:A+"gujarat/industrial-corridors.jpg"},
  {n:"Pipeline",t:"Pipeline & <em>corridor surveillance.</em>",p:"Aerial surveys, thermal leak detection and encroachment monitoring.",c:"Explore Pipeline",l:"/saas/pipeline.html",i:A+"uploads/pipeline.jpeg"}],
 sectors:[
  ["Solar","Utility solar","Radiometric thermography pinpoints bypass-diode overheating, micro-cracks and string disconnects. IEC 62446-3 compliant, automated defect tagging.",A+"saas/solar.jpg","/saas/solar.html"],
  ["Wind","Turbine blade audits","Sub-millimeter scanning of leading-edge erosion, lightning strikes and internal fractures with automated AI severity classification.",A+"saas/windmill.jpg","/saas/wind.html"],
  ["Grid","Transmission corridors","Sub-centimeter LiDAR mapping, right-of-way vegetation clearance and insulator flashover diagnostics across critical networks.",A+"gujarat/industrial-corridors.jpg","/saas/powerline.html"],
  ["Pipeline","Corridor surveillance","Aerial corridor surveys, thermal leak detection and turnkey encroachment monitoring for enterprise infrastructure.",A+"uploads/pipeline.jpeg","/saas/pipeline.html"]],
 results:[
  ["Inspection turnaround","Fast-track wind turbine & high-voltage transmission audits","Replaced high-risk rope-access climbs with high-resolution aerial scans — 60m blades and 400kV towers inspected in under 45 minutes, zero personnel exposure.","Sub-millimeter crack detection · Radiometric FLIR",A+"saas/windmill.jpg"],
  ["Geospatial engineering","Sub-centimeter topographic surveys & corridor engineering","Survey-grade 3D point clouds and cadastral maps across 850+ km of energy corridors, expressways and industrial mega-zones in Dholera & GIFT City.","Dual PPK/RTK GNSS · 90-min flight endurance",A+"Products/vtol-survey-flight.jpg"],
  ["Defect localization","Radiometric thermal fault detection on utility solar","Pinpointed bypass diode overheating, micro-cracks and string disconnects across 150,000+ panels, preventing fire hazards.","IEC 62446-3 compliant · Automated defect tagging",A+"saas/solar.jpg"],
  ["OPEX optimization","Minimizing downtime & rental costs for energy & refineries","Eliminated scaffolding and crane rentals while delivering actionable engineering reports within 24 hours.","Confined space NDT · Real-time 1080p telemetry",A+"gujarat/industrial-corridors.jpg"],
  ["Workforce upskilling","DGCA remote pilot certification & university partnerships","With NFSU and Parul University: advanced drone labs and 350+ certified commercial pilots trained across India.","DGCA approved curriculum · Dual-control simulators",A+"uploads/ashwini.jpeg"]],
 services:[
  ["Geospatial & GIS","Topographic Surveying & LiDAR","Sub-centimeter GSD photogrammetry, high-density 3D LiDAR point clouds and DEM/DSM for infrastructure engineering and land development.",["Sub-centimeter GSD precision","3D LiDAR terrain point clouds","CAD, GIS & BIM ready exports"],A+"Products/vtol-survey-flight.jpg"],
  ["Critical assets","Industrial & Asset Inspection","Radiometric thermal and high-resolution optical inspection for solar, wind, power grids, flare stacks and pipelines without shutdown.",["Radiometric thermal hotspot detection","AI defect severity tagging & CAD reports","Zero-downtime safe aerial audits"],A+"saas/windmill.jpg"],
  ["SaaS intelligence","AI Data & SaaS Analytics","Cloud platform pairing computer vision with drone imagery — automated defect detection and corridor health.",["Automated AI defect classification","Wind, solar, grid & pipeline models","Instant cloud stakeholder dashboards"],A+"saas/solar.jpg"]],
 industries:["Renewable Energy","Mining","Oil & Gas","Academics","Construction"],
 clients:[["KP Energy","clients/kp-energy.png"],["Steam House India","clients/steam-house.jpg"],["MPPTCL","clients/mpptcl.png"],["DRAIPL","clients/draipl.png"],["NFSU","clients/nfsu.png"],["Parul University","clients/parul-university.png"],["Singhania University","clients/singhania-university.png"]],
 quote:["Excellent service for our structural inspection at Tata Power, Trombay — completed within a week with a detailed report. Efficient and precise.","DJ Mahajan — CEO, SDS Surveyors"],
 blog:["Drone technology · 05 Aug 2024","Revdrones Technologies: Revolutionizing Pipeline Inspection with Drones","High-precision thermal and visual drone inspections for long-distance pipelines, pinpointing leaks and integrity hazards.",A+"uploads/pipeline.jpeg","/blog/pipeline-inspection.html"]
};
const $=s=>document.querySelector(s),im=(s)=>`<img src="${s}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.opacity=0">`;
const rep=(a,n)=>Array(n).fill(a).join("");
$("#m1").innerHTML=rep(D.ticker.map(t=>t+"<b>✦</b>").join(""),4);
const PL={
 wave:`<span class="pl w" style="--c:#ffb400"><svg viewBox="0 0 100 46" preserveAspectRatio="none"><line x1="4" y1="23" x2="96" y2="23" stroke="#1b1f17" stroke-width="1"/><ellipse class="wv" cx="30" cy="23" rx="8" ry="16" fill="#1b1f17"/><ellipse class="wv b" cx="50" cy="23" rx="5" ry="10" fill="#1b1f17"/><ellipse class="wv c" cx="70" cy="23" rx="8" ry="16" fill="#1b1f17"/></svg></span>`,
 line:`<span class="pl w sm" style="--c:#4de01f"><svg viewBox="0 0 100 46" preserveAspectRatio="none"><path class="smile" d="M14 23 Q50 30 86 23" fill="none" stroke="#1b1f17" stroke-width="2.5" stroke-linecap="round"/><circle cx="14" cy="23" r="4.5" fill="#1b1f17"/><circle cx="86" cy="23" r="4.5" fill="#1b1f17"/></svg></span>`,
 prop:`<span class="pl w fill" style="--c:#1b1f17"><svg viewBox="0 0 100 46" preserveAspectRatio="xMidYMid meet"><g class="prop"><ellipse cx="50" cy="23" rx="28" ry="5" fill="#cbf902"/></g><circle cx="50" cy="23" r="4" fill="#cbf902"/></svg></span>`,
 eye:`<span class="pl w" style="--c:#ff5a00"><svg viewBox="0 0 100 46" preserveAspectRatio="xMidYMid meet"><g class="blink"><path d="M22 23 Q50 -2 78 23 Q50 48 22 23Z" fill="#f4e3c4"/><circle class="eye" cx="50" cy="23" r="9" fill="#1b1f17"/></g></svg></span>`
};
$("#sp").innerHTML=D.intro.split(" ").map(w=>{const m=/^\{(\w+)\}$/.exec(w);return m&&PL[m[1]]?PL[m[1]]:`<span class="w">${w}</span>`}).join(" ");
const about=$("#st"),eye=$("#sp .eye"),smile=$("#sp .smile"),smileShape={x:50,y:30};
const moveAboutFace=e=>{
 if(e.pointerType==="touch")return;
 const er=eye.getBoundingClientRect(),dx=e.clientX-(er.left+er.width/2),dy=e.clientY-(er.top+er.height/2),distance=Math.hypot(dx,dy)||1,reach=Math.min(distance/90,1);
 gsap.to(eye,{x:dx/distance*4*reach,y:dy/distance*3*reach,duration:.18,ease:"power2.out",overwrite:true});
 const sr=smile.getBoundingClientRect(),sx=Math.max(-1,Math.min(1,(e.clientX-(sr.left+sr.width/2))/100)),sy=Math.max(-1,Math.min(1,(e.clientY-(sr.top+sr.height/2))/80));
 gsap.to(smileShape,{x:50+sx*7,y:30+sy*8,duration:.22,ease:"power2.out",overwrite:true,onUpdate:()=>smile.setAttribute("d",`M14 23 Q${smileShape.x.toFixed(1)} ${smileShape.y.toFixed(1)} 86 23`)});
};
const resetAboutFace=()=>{
 gsap.to(eye,{x:0,y:0,duration:.25,ease:"power2.out",overwrite:true});
 gsap.to(smileShape,{x:50,y:30,duration:.25,ease:"power2.out",overwrite:true,onUpdate:()=>smile.setAttribute("d",`M14 23 Q${smileShape.x.toFixed(1)} ${smileShape.y.toFixed(1)} 86 23`)});
};
about.addEventListener("pointermove",moveAboutFace);
about.addEventListener("pointerleave",resetAboutFace);
$("#nums").innerHTML=D.stats.map(s=>`<div><b class="d"><span class="cn" data-n="${s[0]}">${s[0].toLocaleString("en-IN")}</span><small>${s[1]}</small></b><span class="lb">${s[2]}</span></div>`).join("");
$("#trk").innerHTML=D.sectors.map((s,i)=>`<div class="sp"><div class="tx"><span class="lb">0${i+1} / 04 — ${s[1]}</span><div><h3 class="d">${s[0]}</h3><p>${s[2]}</p><a class="pill" href="${s[4].replace(/^\//,"")}">Explore ${s[0]} →</a></div></div><div class="ph">${im(s[3])}</div></div>`).join("");
$("#rz").innerHTML=D.results.map((r,i)=>`<div class="rc" style="z-index:${i+1}"><div class="ph">${im(r[4])}</div><div class="tx"><div><span class="lb">0${i+1} — ${r[0]}</span><h4 class="d">${r[1]}</h4><p>${r[2]}</p></div><div class="tg">${r[3]}</div></div></div>`).join("");
$("#sl").innerHTML=D.services.map((s,i)=>`<a class="sv" href="services.html" data-i="${s[4]}"><span class="lb">0${i+1}</span><div><span class="lb">${s[0]}</span><h4 class="d" style="margin-top:12px">${s[1]}</h4><p>${s[2]}</p></div><ul>${s[3].map(x=>`<li>✓ ${x}</li>`).join("")}</ul></a>`).join("");
const industryPages={"Renewable Energy":"industries/renewable-energy.html","Mining":"industries/mining.html","Oil & Gas":"industries/oil-and-gas.html","Academics":"industries/academics.html","Construction":"industries/construction.html"};
$("#il").innerHTML=D.industries.map((n,i)=>`<a class="ir" href="${industryPages[n]||"industries.html"}"><span class="d">${n}</span><span class="lb">0${i+1}</span></a>`).join("");
$("#m2").innerHTML=rep(D.clients.map(c=>`<span class="lg"><img src="${A+c[1]}" alt="${c[0]}" referrerpolicy="no-referrer" onerror="this.outerHTML='<em class=fb>${c[0]}</em>'"></span>`).join(""),4);
$("#q").textContent="“"+D.quote[0]+"”";$("#q").insertAdjacentHTML("afterend",`<p class="lb" style="margin-top:4vh">${D.quote[1]}</p>`);
const b=D.blog;$("#bl").href=B+b[4];$("#bl").innerHTML=`<div class="ph">${im(b[3])}</div><div class="t"><span class="lb">${b[0]}</span><h4 class="d" style="font-size:34px;margin:12px 0">${b[1]}</h4><p style="opacity:.7;font-size:14px">${b[2]}</p></div>`;

gsap.registerPlugin(ScrollTrigger);
// loader
const o={v:0};gsap.timeline()
 .to(o,{v:100,duration:.9,ease:"power2.inOut",onUpdate:()=>$("#pc").textContent=String(Math.round(o.v)).padStart(2,"0")})
 .to("#ld",{yPercent:-100,duration:.7,ease:"power4.inOut"})
 .add(()=>start(),"-=.45")
 .from("#prg",{opacity:0,duration:.8},"-=.6");
gsap.utils.toArray(".cn").forEach(e=>{const o={v:0},n=+e.dataset.n;ScrollTrigger.create({trigger:e,start:"top 90%",once:true,onEnter:()=>gsap.to(o,{v:n,duration:1.8,ease:"power2.out",onUpdate:()=>e.textContent=Math.round(o.v).toLocaleString("en-IN")})})});
// hero slideshow
let tm;const HSL=D.hero.length,$$=x=>document.querySelectorAll(x);
$("#hs").innerHTML=D.hero.map(h=>`<div class="hs"><h1 class="d">${h.t.split(" ").map(w=>`<span class="ow"><i>${w}</i></span>`).join("")}</h1><p>${h.p}</p><a class="pill" href="${h.l.replace(/^\//,"")}">${h.c} →</a></div>`).join("");
$("#hi").innerHTML=D.hero.map(h=>`<img src="${h.i}" alt="" referrerpolicy="no-referrer" onerror="this.style.display='none'">`).join("");
$("#ht").innerHTML=$("#hi").innerHTML;
$("#prg").innerHTML=D.hero.map((h,i)=>`<div class="pb"><s></s><span class="lb">0${i+1} ${h.n}</span></div>`).join("");
function go(i){$$("#hi img,#ht img").forEach((e,k)=>e.classList.toggle("on",k%HSL===i));
 $$(".hs").forEach((e,k)=>e.classList.toggle("on",k===i));
 $$(".pb").forEach((e,k)=>{e.classList.remove("on");if(k===i){void e.offsetWidth;e.classList.add("on")}});
 const c=$$(".hs")[i];gsap.fromTo(c.querySelectorAll(".ow i"),{yPercent:110},{yPercent:0,duration:.6,stagger:.03,ease:"power4.out"});
 gsap.fromTo(c.querySelectorAll("p,.pill"),{opacity:0,y:20},{opacity:1,y:0,duration:.5,delay:.15,stagger:.08});
 clearTimeout(tm);tm=setTimeout(()=>go((i+1)%HSL),3500)}
const start=()=>go(0);$$(".pb").forEach((e,k)=>e.onclick=()=>go(k));
// hero thermal reveal (blob follows cursor, grows with speed)
const H=$("#hero");let tx=innerWidth/2,ty=innerHeight/2,cx=tx,cy=ty,r=0,tr=0,lx=tx,ly=ty;
H.addEventListener("pointermove",e=>{tx=e.clientX;ty=e.clientY;tr=170});H.addEventListener("pointerleave",()=>tr=0);
gsap.ticker.add(()=>{cx+=(tx-cx)*.12;cy+=(ty-cy)*.12;const v=Math.hypot(tx-lx,ty-ly);lx=tx;ly=ty;r+=((tr+Math.min(v*3,90))-r)*.1;
 H.style.setProperty("--mx",cx+"px");H.style.setProperty("--my",cy+"px");H.style.setProperty("--rr",r+"px")});
// marquees
gsap.to("#m1",{xPercent:-20,ease:"none",scrollTrigger:{trigger:"#m1",start:"top bottom",end:"bottom top",scrub:.5}});
gsap.to("#m2",{xPercent:-25,duration:32,ease:"none",repeat:-1});
// statement words light up
gsap.to("#sp .w",{opacity:1,stagger:.1,ease:"none",scrollTrigger:{trigger:"#sp",start:"top 80%",end:"bottom 45%",scrub:.4}});
// four sectors: hole opens, then sectors scroll sideways
const trk=$("#trk"),hv={h:2},dist=()=>trk.scrollWidth-innerWidth;
gsap.timeline({scrollTrigger:{trigger:"#hole",pin:true,scrub:1,end:()=>"+="+(dist()+innerHeight*1.1),invalidateOnRefresh:true}})
 .to(hv,{h:101,duration:1,ease:"power2.in",onUpdate:()=>$("#cov").style.setProperty("--h",hv.h+"%")})
 .to(trk,{x:()=>-dist(),duration:3,ease:"none"})
 .to("#sbar i",{width:"100%",duration:3,ease:"none"},"<");
// decisions, not footage: cards cross the screen diagonally
// card 1 goes top-left -> bottom-right, card 2 top-right -> bottom-left, and so on
const cards=gsap.utils.toArray("#rz .rc"),N=cards.length,S=1.9,TOT=(N-1)*S+3.2,P=cards.map(()=>({t:-1}));
const dir=i=>i%2?-1:1;
const place=(el,i,t)=>{const w=innerWidth,h=innerHeight;
 gsap.set(el,{xPercent:-50,yPercent:-50,x:dir(i)*t*(w/2+el.offsetWidth/2+30),y:t*(h/2+el.offsetHeight/2+30),rotation:dir(i)*t*5})};
cards.forEach((el,i)=>place(el,i,-1));
const rtl=gsap.timeline({defaults:{immediateRender:false},scrollTrigger:{trigger:"#res",start:"top top",end:()=>"+="+Math.round(innerHeight*N*.9),pin:true,scrub:.7,
 onUpdate:self=>{const k=Math.max(0,Math.min(N-1,Math.round((self.progress*TOT-1.6)/S)));
  $("#rn").textContent=String(k+1).padStart(2,"0")+" / "+String(N).padStart(2,"0");$("#rbar i").style.width=self.progress*100+"%"}}});
// enter fast, dwell near centre so it can be read, then exit
const sweep=x=>x<.375?.44*(1-(1-x/.375)**2):x<.625?.44+.12*(x-.375)/.25:.56+.44*((x-.625)/.375)**2;
cards.forEach((el,i)=>rtl.to(P[i],{t:1,duration:3.2,ease:sweep,onUpdate:()=>place(el,i,P[i].t)},i*S));
rtl.to({},{duration:.01},TOT);
P.forEach(p=>p.t=-1);cards.forEach((el,i)=>place(el,i,-1));
addEventListener("resize",()=>cards.forEach((el,i)=>place(el,i,P[i].t)));
// service hover preview
const fl=$("#fl"),fi=$("#fi"),mv={x:gsap.quickTo(fl,"x",{duration:.5}),y:gsap.quickTo(fl,"y",{duration:.5})};
document.querySelectorAll(".sv").forEach(s=>{
 s.addEventListener("mouseenter",()=>{fi.src=s.dataset.i;gsap.to(fl,{opacity:1,scale:1,duration:.35})});
 s.addEventListener("mouseleave",()=>gsap.to(fl,{opacity:0,scale:.6,duration:.3}));
 s.addEventListener("mousemove",e=>{mv.x(e.clientX+190);mv.y(e.clientY)});
});