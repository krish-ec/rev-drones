/* RevDrones — shared behaviour: mobile menu, hero reveal, counters, forms, India map */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
// mobile menu
const bg=$("nav .bg");
if(bg){const set=o=>{document.body.classList.toggle("menu-open",o);bg.setAttribute("aria-expanded",o);$("#mm").setAttribute("aria-hidden",!o)};
 bg.addEventListener("click",()=>set(!document.body.classList.contains("menu-open")));
 addEventListener("keydown",e=>{if(e.key==="Escape")set(false)});
 $$("#mm a").forEach(a=>a.addEventListener("click",()=>set(false)));
 matchMedia("(min-width:901px)").addEventListener("change",e=>e.matches&&set(false))}
// hero headline reveal (one orchestrated moment per page)
const h=$("[data-split]");
if(h&&window.gsap&&!reduced){
 h.innerHTML=h.textContent.trim().split(/\s+/).map(w=>`<span class="ow"><i>${w}</i></span>`).join(" ");
 gsap.fromTo($$(".ow i",h),{yPercent:110},{yPercent:0,duration:1,ease:"power4.out",stagger:.06,delay:.1});
 gsap.from($$(".hero0 .crumb,.hero0 .lead,.hero0 .acts,.hero0 .st"),{opacity:0,y:20,duration:.9,delay:.5,stagger:.1,ease:"power2.out"});
}
// counters
const cn=$$(".cnt");
if(cn.length&&window.gsap&&window.ScrollTrigger&&!reduced){
 gsap.registerPlugin(ScrollTrigger);
 cn.forEach(el=>{const n=+el.dataset.n,d=+(el.dataset.d||0),o={v:0};el.textContent=(0).toFixed(d);
  ScrollTrigger.create({trigger:el,start:"top 90%",once:true,onEnter:()=>gsap.to(o,{v:n,duration:1.8,ease:"power2.out",onUpdate:()=>el.textContent=o.v.toFixed(d)})})})}
// forms: validate, then open a ready-to-send email (no server needed)
const rules={name:v=>v.trim().length>=2,email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),phone:v=>/^(\+?91)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g,"")),subject:v=>v.trim().length>=3,message:v=>v.trim().length>=10,service:v=>!!v};
$$("form.fm").forEach(f=>{
 f.addEventListener("submit",e=>{e.preventDefault();let ok=true;
  $$("[data-v]",f).forEach(i=>{const bad=!rules[i.dataset.v](i.value);i.closest("label").classList.toggle("bad",bad);if(bad)ok=false});
  if(!ok){const b=$(".bad input,.bad select,.bad textarea",f);b&&b.focus();return}
  const g=n=>(f.elements[n]?f.elements[n].value:"").trim();
  const body=[...f.elements].filter(x=>x.name&&x.value&&x.type!=="submit").map(x=>x.name.replace(/_/g," ")+": "+x.value).join("\n");
  const subj=f.dataset.kind==="booking"?"Flight booking request — "+g("service"):(g("subject")||"Website enquiry");
  location.href="mailto:info.revdrones@gmail.com?subject="+encodeURIComponent(subj)+"&body="+encodeURIComponent(body);
  f.classList.add("sent")});
 $$("input,select,textarea",f).forEach(i=>i.addEventListener("input",()=>i.closest("label")&&i.closest("label").classList.remove("bad")));
});
const q=new URLSearchParams(location.search).get("service"),sel=$("select[name=service]");
if(q&&sel){const m={surveying:"Surveying & mapping",inspection:"Industrial inspection"}[q];m&&(sel.value=m)}
// India map
const mapEl=$("#imap");
if(mapEl){
 const hubs=JSON.parse($("#hubdata").textContent),svg=$("svg",mapEl),tip=$("#itip"),hubsOut=$("#hubsout");
 const P=hubs.proj,xy=(lo,la)=>[P.cx[0]*lo+P.cx[1],P.cy[0]*la+P.cy[1]];
 const ns="http://www.w3.org/2000/svg",g=document.createElementNS(ns,"g");svg.appendChild(g);
 hubs.hubs.forEach(hb=>{const [x,y]=xy(hb.lo,hb.la),c=document.createElementNS(ns,"circle");
  c.setAttribute("cx",x);c.setAttribute("cy",y);c.setAttribute("r",hb.hq?5:3.2);c.setAttribute("class","dt"+(hb.hq?" hq":""));g.appendChild(c);
  if(hb.hq){const p=document.createElementNS(ns,"circle");p.setAttribute("cx",x);p.setAttribute("cy",y);p.setAttribute("r",5);p.setAttribute("class","pu");g.appendChild(p)}});
 const show=id=>{$$(".st.sel",svg).forEach(s=>s.classList.remove("sel"));$$(".sl button").forEach(b=>b.classList.remove("sel"));
  if(!id)return;const s=$("#"+id,svg),b=$(`.sl button[data-s=${id}]`);s&&s.classList.add("sel");b&&b.classList.add("sel");
  hubsOut.textContent=hubs.hubs.filter(x=>x.s===id).map(x=>x.n).join(" · ")};
 $$(".st.on",svg).forEach(s=>{s.addEventListener("click",()=>show(s.id));
  s.addEventListener("mousemove",e=>{const r=mapEl.getBoundingClientRect();tip.style.left=e.clientX-r.left+"px";tip.style.top=e.clientY-r.top+"px";tip.textContent=s.getAttribute("aria-label")+" · "+hubs.counts[s.id]+" hubs";tip.style.opacity=1});
  s.addEventListener("mouseleave",()=>tip.style.opacity=0)});
 $$(".sl button").forEach(b=>b.addEventListener("click",()=>show(b.dataset.s)));
 show("gj");
}
})();
