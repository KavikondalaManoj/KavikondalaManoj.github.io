/* Preview data object. Single source, facts copied from live site data. */
const DATA={
roles:[
{v:"v1.0",year:2013,dates:"Mar 2013 to Apr 2015, Bengaluru, India",org:"Techwagon Solutions",role:"Test Engineer, HIL and Active Safety",domain:"brakes",bullets:["HIL testing foundations","Validated braking and active safety functions"],tools:["HIL testing","Active safety"]},
{v:"v2.0",year:2015,dates:"Apr 2015 to May 2017, Chennai, India",org:"KPIT Technologies, Ford programs",role:"Software Engineer, Lighting Systems",domain:"lighting",bullets:["Validated exterior lighting functions","Built reusable automation libraries"],tools:["Automation libraries","Functional validation"]},
{v:"v3.0",year:2017,dates:"May 2017 to Jun 2020, Pune, India and on-site Germany",org:"BHTC, HVAC programs including BMW, Opel and Bentley",role:"Senior Software Engineer, Verification and Diagnostics",domain:"hvac",bullets:["HVAC ECU verification and diagnostics","Real vehicle validation in Germany"],tools:["UDS","DTCs","CANoe","CAN / CAPL"]},
{v:"v4.0",year:2020,dates:"Jun 2020 to Mar 2021, Bengaluru, India",org:"BlueBinaries Engineering, client Nexteer Automotive",role:"Senior Test Manager, EPS Systems",domain:"steering",bullets:["Led electric power steering validation","Automated regression testing, 200+ steering requirements"],tools:["Automated regression","Requirements-based testing"]},
{v:"v5.0",year:2021,dates:"Jul 2021 to Nov 2022, Pune, India",org:"Hinduja Tech, client Brose India",role:"Test Coordinator, Body Electronics",domain:"body",bullets:["Coordinated power-operated tailgate validation","Coordinated electronic power window validation"],tools:["Requirements traceability","Test coordination","Defect triage"]},
{v:"v6.0",year:2022,dates:"Nov 2022 to Oct 2023, Hyderabad, India",org:"BlueBinaries Engineering, client ZF TCI",role:"Technical Lead, HIL and Active Safety",domain:"brakes",bullets:["Delivered HIL environments for braking and chassis control","Active safety validation on the bench"],tools:["dSPACE SCALEXIO","ModelDesk","AutomationDesk"]},
{v:"v7.0",year:2023,dates:"Oct 2023 to present, Tokyo, Japan",org:"KPIT Technologies, client Honda R&D, Japan",role:"Senior Test Leader, Connected Vehicle / OTA, current",domain:"ota",bullets:["Leads OTA and SOTA/FOTA validation programs","1,000+ OTA test cycles reviewed per day","Report turnaround cut from 4 hours to 45 minutes"],tools:["Python automation","CI/CD validation","Automotive Ethernet","UDS"]}
],
domains:[
{id:"ota",n:1,x:58,y:30,name:"Connected Vehicle / OTA",plain:"Telematics and antenna receive software updates over the air.",detail:"KPIT Technologies, client Honda R&D, Japan. Senior Test Leader, current."},
{id:"brakes",n:2,x:27,y:72,name:"Brakes and Chassis / Active Safety",plain:"Braking and chassis systems keep the car stable and safe.",detail:"ZF TCI client program and earlier Techwagon HIL work."},
{id:"body",n:3,x:68,y:56,name:"Body Control",plain:"Windows, doors and powered tailgate.",detail:"Hinduja Tech, client Brose India. Power-operated tailgate and electronic power window."},
{id:"steering",n:4,x:36,y:62,name:"Steering / EPS",plain:"Electric power steering assists the driver and must fail safely.",detail:"BlueBinaries, client Nexteer. EPS validation and automated regression."},
{id:"hvac",n:5,x:45,y:43,name:"HVAC / Climate",plain:"Climate module controls heating, cooling and airflow.",detail:"BHTC, HVAC programs including BMW, Opel and Bentley."},
{id:"lighting",n:6,x:9,y:66,name:"Exterior Lighting",plain:"Headlamps and tail lamps in every mode.",detail:"KPIT Technologies, Ford programs. Exterior lighting validation."},
{id:"gateway",n:7,x:55,y:61,name:"Central Gateway / Diagnostics",plain:"Gateway hub, UDS diagnostics, CAN and Automotive Ethernet.",detail:"Cross-cutting expertise across all roles since 2013."}
],
skills:{"Core":["OTA validation","SOTA / FOTA","HIL commissioning","Diagnostics verification","Active safety","Requirements traceability"],"Test tools":["dSPACE SCALEXIO, earlier roles","AutomationDesk","ModelDesk","CANoe","CANape"],"Protocols":["CAN / CAPL","UDS, ISO 14229","Diagnostic trouble codes","Automotive Ethernet"],"Automation":["Python","CI/CD validation","PyQt6","Git","Report automation"],"Process":["ASPICE","ISTQB practices","Lean Six Sigma","Scrum"],"Emerging":["Generative AI","Agentic AI"]},
projects:[
{name:"ARG, Automated Report Generation",problem:"Validation results assembled by hand.",solution:"Automated extraction, aggregation and reporting.",result:"Part of 4 hours to 45 minutes pipeline.",tech:"Python, reporting",url:"https://github.com/KavikondalaManoj/ARG-Automated_Report_Generation-"},
{name:"Report Generating Tool",problem:"Reports took hours of manual analysis.",solution:"Automates engineering report generation.",result:"Repeatable engineering reports.",tech:"Python, automation",url:"https://github.com/KavikondalaManoj/Report-Generating-Tool"},
{name:"BLF Time Extractor",problem:"Timestamps inside BLF logs were manual to find.",solution:"Extracts and analyses BLF timestamps.",result:"Extracted timestamps for log review.",tech:"Python, CAN logs",url:"https://github.com/KavikondalaManoj"},
{name:"DriveWidget",problem:"Drive space was hard to see at a glance.",solution:"PyQt6 drive monitor with real-time visibility.",result:"Storage status visible at a glance.",tech:"PyQt6, desktop",url:"https://github.com/KavikondalaManoj/DriveWidget"},
{name:"PDF Tools",problem:"Repetitive PDF handling in documentation.",solution:"PDF automation utilities.",result:"Repeatable PDF handling for documentation.",tech:"Python, documents",url:"https://github.com/KavikondalaManoj/PDF-Tools"},
{name:"Quick Launcher Panel",problem:"Engineering apps took many clicks.",solution:"One panel, one click launch.",result:"Common engineering apps in one panel.",tech:"Python, productivity",url:"https://github.com/KavikondalaManoj/Quick_Launcher_Panel"}],
certs:["ISTQB Certified Tester Foundation Level (CTFL), ISTQB","Scrum Master Certified","Lean Six Sigma Foundations"],
courses:["Automotive Over-the-Air Update, course, Udemy","Generative AI and Agentic AI Practitioner, KPIT Academy","Generative AI for Data Analytics, course, Udemy"]
};
const $=s=>document.querySelector(s), reduced=matchMedia("(prefers-reduced-motion: reduce)").matches, mobile=matchMedia("(max-width:767px)").matches;
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let current=0, explore=false, carApi=null;
$("#rail").innerHTML=DATA.roles.map((r,i)=>`<button type="button" data-role="${i}" aria-label="Jump to ${r.v} ${esc(r.org)}"></button>`).join("");
$("#hotspots").innerHTML=DATA.domains.map(d=>`<button type="button" class="hotspot" data-domain="${d.id}" style="left:${d.x}%;top:${d.y}%" aria-label="${esc(d.name)}" title="${esc(d.name)}">${d.n}<span class="hotspot-label">${esc(d.name)}</span></button>`).join("");
$("#hotspot-buttons").innerHTML=DATA.domains.map(d=>`<button type="button" data-domain="${d.id}">${d.n}. ${esc(d.name)}</button>`).join("");
function renderRole(i){
 current=Math.max(0,Math.min(DATA.roles.length-1,i)); const r=DATA.roles[current];
 $("#hud-year").textContent=r.year; $("#hud-ver").textContent=r.v;
 document.querySelectorAll("#rail button").forEach((b,j)=>b.classList.toggle("active",j===current));
 const dom=DATA.domains.find(d=>d.id===r.domain);
 $("#role-panel").innerHTML=`<span class="mono">${r.v} · ${esc(r.dates)}</span><h3>${esc(r.org)}</h3><p><strong>${esc(r.role)}</strong></p><ul>${r.bullets.map(b=>`<li>${esc(b)}</li>`).join("")}</ul><div class="chips">${r.tools.map(t=>`<span class="chip">${esc(t)}</span>`).join("")}</div><p class="domain-note"><strong>${esc(dom.name)}.</strong> ${esc(dom.plain)}</p>${current===6?'<p class="mono">OTA progress 100% · ✓ All systems validated</p>':""}<div class="panel-foot">Version ${current+1} of 7<div class="panel-progress"><i style="width:${(current+1)/7*100}%"></i></div></div>`;
 selectDomain(r.domain,false);
 if(carApi) carApi.focus(r.domain,current);
}
function selectDomain(id,open){
 const d=DATA.domains.find(x=>x.id===id); if(!d)return;
 document.querySelectorAll("[data-domain]").forEach(b=>b.classList.toggle("active",b.dataset.domain===id));
 if(open||explore){$("#drawer").hidden=false;$("#drawer-title").textContent=d.name;$("#drawer-body").innerHTML=`<p>${esc(d.plain)}</p><p>${esc(d.detail)}</p>`;}
 if(carApi) carApi.glow(id);
}
document.addEventListener("click",e=>{
 const rb=e.target.closest("[data-role]"); if(rb){renderRole(+rb.dataset.role);document.querySelector(".drive-wrap").scrollIntoView({behavior:reduced?"auto":"smooth"});}
 const db=e.target.closest("[data-domain]"); if(db) selectDomain(db.dataset.domain,true);
});
$("#drawer-close").onclick=()=>$("#drawer").hidden=true;
$("#explore").onclick=()=>{explore=!explore;$("#explore-hint").textContent=explore?"Explore on. Drag car to rotate, click components.":"Drag to rotate. Click a component or a button below.";if(carApi)carApi.orbit(explore);};
$("#mobile-roles").innerHTML=DATA.roles.map(r=>`<article class="mobile-role"><span class="mono">${r.v} · ${esc(r.dates)}</span><h3>${esc(r.org)}</h3><p><strong>${esc(r.role)}</strong></p><ul>${r.bullets.map(b=>`<li>${esc(b)}</li>`).join("")}</ul></article>`).join("");
$("#tool-strip").innerHTML=DATA.projects.map(p=>`<article class="tool"><h3>${esc(p.name)}</h3><p><strong>Problem:</strong> ${esc(p.problem)}</p><p><strong>What it does:</strong> ${esc(p.solution)}</p><p><strong>Result:</strong> ${esc(p.result)}</p><div class="chips"><span class="chip">${esc(p.tech)}</span></div><p><a href="${p.url}">GitHub</a></p></article>`).join("");
$("#cert-list").innerHTML=DATA.certs.map(c=>{const a=c.split(", ");return `<li class="badge"><strong>${esc(a[0])}</strong><small>${esc(a.slice(1).join(", "))}</small></li>`}).join("");
$("#course-list").innerHTML=DATA.courses.map(c=>{const a=c.split(", ");return `<li class="badge course"><strong>${esc(a[0])}</strong><small>${esc(a.slice(1).join(", "))}</small></li>`}).join("");
/* Skills */
const groups=[...Object.keys(DATA.skills),"All"];
$("#skill-filters").innerHTML=groups.map((g,i)=>`<button type="button" data-group="${esc(g)}" class="${i===0?"active":""}">${esc(g)}</button>`).join("");
$("#skills-plain").innerHTML=Object.entries(DATA.skills).map(([g,x])=>`<p><strong>${esc(g)}:</strong> ${x.map(esc).join(", ")}</p>`).join("");
function scan(group){const lines=[];Object.entries(DATA.skills).forEach(([g,x])=>{if(group!=="All"&&g!==group)return;lines.push("> "+g.toUpperCase());x.forEach(s=>lines.push("[PASS] "+s));});
 $("#term-lines").innerHTML=lines.map(l=>`<p>${esc(l).replace("[PASS]",'<span class="pass">[PASS]</span>')}</p>`).join("");$("#term-foot").textContent="Scan complete. All systems PASS.";}
scan("Core");
$("#skill-filters").onclick=e=>{const b=e.target.closest("[data-group]");if(!b)return;document.querySelectorAll("#skill-filters button").forEach(x=>x.classList.toggle("active",x===b));scan(b.dataset.group);};
/* Statement */
$("#statement").innerHTML=$("#statement").textContent.split(" ").map(w=>`<span>${esc(w)}</span>`).join(" ");
/* BLF demo */
$("#blf-btn").onclick=()=>{const lines=["0.000 CAN 0x18F Rx","1.240 UDS 0x22 request","2.510 DTC snapshot","3.900 OTA packet ack","4.200 PASS timestamp extracted"];let i=0;$("#blf-out").textContent="";const t=setInterval(()=>{$("#blf-out").textContent+=lines[i++]+"\n";if(i>=lines.length)clearInterval(t);},reduced?10:350);};
$("#ignition").onclick=()=>{document.body.animate([{filter:"brightness(1)"},{filter:"brightness(1.25)"},{filter:"brightness(1)"}],{duration:reduced?1:900});setTimeout(()=>location.href="mailto:hello@manojkavikondala.com",reduced?10:950);};
addEventListener("scroll",()=>{const h=document.documentElement;$("#progress").style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+"%";},{passive:true});
document.querySelector(".packet-stream").innerHTML=Array.from({length:18},(_,i)=>`<span style="top:${8+(i%6)*12}px;animation-delay:${i*.16}s"></span>`).join("")+"<b aria-hidden=\"true\">▰▰</b>";
renderRole(0);
/* Fallback SVG, properly proportioned generic car */
function fallback(){
 const sk=$("#skeleton"); if(sk)sk.remove(); $("#car3d").hidden=true;
 document.querySelectorAll(".hotspot").forEach((b,i)=>{const d=DATA.domains[i];b.hidden=false;b.style.left=d.x+"%";b.style.top=d.y+"%";});const f=$("#fallback");f.hidden=false;$("#car-stage").classList.add("fallback-mode");
 f.innerHTML=`<svg viewBox="0 0 900 360" role="img" aria-label="Generic car outline with vehicle domains"><path d="M70 250 C90 190 170 175 260 165 C320 95 430 70 540 82 C650 94 720 150 800 180 C845 195 855 225 845 250 L760 255 A62 62 0 0 0 640 255 L300 255 A62 62 0 0 0 180 255 Z" fill="#38bdf822" stroke="#38BDF8" stroke-width="3"/><circle cx="240" cy="258" r="52" fill="none" stroke="#E6EBF2" stroke-width="8"/><circle cx="700" cy="258" r="52" fill="none" stroke="#E6EBF2" stroke-width="8"/><path d="M300 165 L380 100 L520 100 L610 165" fill="none" stroke="#38BDF8" stroke-width="3"/><circle cx="470" cy="205" r="16" fill="#22D3A6"/><path d="M470 205 L90 205 M470 205 L240 258 M470 205 L700 258 M470 205 L560 90" stroke="#22D3A6" stroke-dasharray="6 6"/></svg>`;
}
if(mobile||reduced||!window.WebGLRenderingContext){fallback();}
/* GSAP scroll story, desktop only */
if(window.gsap&&window.ScrollTrigger&&!mobile&&!reduced){
 gsap.registerPlugin(ScrollTrigger);
 gsap.to(".opening-text",{scale:.92,opacity:.35,scrollTrigger:{trigger:".opening",start:"top top",end:"bottom top",scrub:true}});
 ScrollTrigger.create({trigger:".drive-wrap",start:"top top",end:"bottom bottom",scrub:true,
  onUpdate:self=>{const i=Math.min(6,Math.floor(self.progress*7));if(i!==current)renderRole(i);}});
 gsap.to(".hero-car",{xPercent:18,yPercent:55,opacity:.9,scrollTrigger:{trigger:".opening",start:"top top",end:"bottom top",scrub:true}});
  const st=(trigger)=>({trigger,start:"top 82%",end:"center center",scrub:true});
  gsap.timeline({scrollTrigger:st(".num-scene:nth-child(1)")})
     .fromTo(".num-scene:nth-child(1) .from",{scale:1.18,opacity:1},{scale:.62,opacity:.4})
     .fromTo(".num-scene:nth-child(1) .to",{scale:.75,opacity:.45},{scale:1.05,opacity:1},"<");
  gsap.from(".num-scene:nth-child(2) .bar i",{scaleX:0,transformOrigin:"left",scrollTrigger:st(".num-scene:nth-child(2)")});
  gsap.from(".regions div",{opacity:.3,y:24,stagger:.25,scrollTrigger:st(".num-scene:nth-child(4)")});
  gsap.to("#tool-strip",{x:()=>-Math.max(0,$("#tool-strip").scrollWidth-Math.min(innerWidth,1280)+40),ease:"none",
   scrollTrigger:{trigger:".tools",start:"top top",end:"bottom bottom",scrub:true,invalidateOnRefresh:true}});
 ScrollTrigger.create({trigger:".statement",start:"top 75%",end:"bottom 45%",scrub:true,onUpdate:s=>{const spans=document.querySelectorAll("#statement span");spans.forEach((sp,i)=>sp.classList.toggle("on",i/spans.length<s.progress));}});
}else{
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.querySelectorAll("#statement span").forEach(s=>s.classList.add("on"));}));io.observe($(".statement"));
}

/* Sketchfab Future Car by 3DHaupt assessed and NOT used: CC Attribution would allow
   commercial use with credit, but page has NoAI tag, gated download, 130.6k triangles,
   separate parts and file size unverified. Safer model used:
   Fin-back hypercar prototype, 3DAssets.dev, CC0 1.0 Universal,
   https://3dassets.dev/assets/endurance-and-gt-paddock-hypercar-prototype-65b53336
   CDN GLB 307,988 bytes, CORS enabled, generic unbranded, named wheel/door pivots. */
let THREE,GLTFLoader,DRACOLoader;
const MODEL_URL="https://cdn.3dassets.dev/assets/14835/v1/model.glb";
function load3D(){ if(mobile||reduced) return; init3D(); }
if("requestIdleCallback" in window) requestIdleCallback(load3D,{timeout:2500}); else setTimeout(load3D,800);
async function init3D(){
 const loadTimer=setTimeout(()=>{if($("#skeleton"))fallback();},12000);
 try{
  [THREE,{GLTFLoader},{DRACOLoader}]=await Promise.all([
   import("three"),import("three/addons/loaders/GLTFLoader.js"),import("three/addons/loaders/DRACOLoader.js")]);
  const canvas=$("#car3d"), stage=$("#car-stage");
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(40,2,.1,100);
  scene.add(new THREE.AmbientLight(0xffffff,.9));
  const key=new THREE.DirectionalLight(0xffffff,2.6); const rim=new THREE.PointLight(0xf472b6,18,12); rim.position.set(-4,3,-3); scene.add(rim); const fill=new THREE.PointLight(0xfbbf24,12,12); fill.position.set(4,2,-4); scene.add(fill); key.position.set(4,7,5); scene.add(key);
  const car=new THREE.Group(); scene.add(car);
  const fresnel=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,
   uniforms:{c:{value:new THREE.Color(0x38bdf8)}},
   vertexShader:"varying vec3 vN;varying vec3 vV;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-mv.xyz;gl_Position=projectionMatrix*mv;}",
   fragmentShader:"uniform vec3 c;varying vec3 vN;varying vec3 vV;void main(){float f=pow(1.-abs(dot(normalize(vN),normalize(vV))),2.2);gl_FragColor=vec4(c,.04+f*.58);}"});
  const draco=new DRACOLoader(); draco.setDecoderPath("https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/");
  const loader=new GLTFLoader(); loader.setDRACOLoader(draco);
  const gltf=await loader.loadAsync(MODEL_URL);
  const model=gltf.scene;
  // Normalize: length along X about 4.8, ground y=0, centered.
  const box0=new THREE.Box3().setFromObject(model), size=box0.getSize(new THREE.Vector3()), ctr=box0.getCenter(new THREE.Vector3());
  model.position.sub(ctr); const wrap=new THREE.Group(); wrap.add(model);
  const len=Math.max(size.x,size.z), sc=4.8/len;
    wrap.scale.set(sc,sc,sc);
  if(size.z>size.x) wrap.rotation.y=Math.PI/2;
  wrap.position.y=(size.y*sc)/2; car.add(wrap);
  const paint=[0x0ea5e9,0x2563eb,0x7c3aed,0xdb2777,0xf59e0b,0x14b8a6]; let paintI=0;
  model.traverse(o=>{ if(o.isMesh){ const n=(o.name||"").toLowerCase();
    const wheel=n.includes("wheel")||n.includes("tire")||n.includes("tyre");
    const glass=n.includes("glass")||n.includes("window")||n.includes("canopy");
    o.material=wheel?new THREE.MeshStandardMaterial({color:0x111827,roughness:.55,metalness:.35})
      :glass?new THREE.MeshPhysicalMaterial({color:0x67e8f9,roughness:.08,metalness:.1,transparent:true,opacity:.55})
      :new THREE.MeshPhysicalMaterial({color:paint[paintI++%paint.length],roughness:.22,metalness:.75,clearcoat:.8,transparent:true,opacity:.94});
    if(!wheel){const edges=new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry,32),
      new THREE.LineBasicMaterial({color:0xa5f3fc,transparent:true,opacity:.28}));o.add(edges);} }});
  const mat=c=>new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.18,transparent:true,opacity:.86});
  const comps={};
  function part(id,geo,color,x,y,z){const m=new THREE.Mesh(geo,mat(color));m.position.set(x,y,z);m.userData.id=id;car.add(m);comps[id]=m;return m;}
  part("ota",new THREE.BoxGeometry(.46,.12,.42),0x38bdf8,-.72,1.40,0);
  const ant=part("antenna",new THREE.CylinderGeometry(.015,.015,.42),0x38bdf8,-.55,1.62,0);
  part("gateway",new THREE.BoxGeometry(.42,.26,.42),0x22d3a6,.08,.50,0);
  part("hvac",new THREE.BoxGeometry(.44,.3,.8),0x60a5fa,.82,.84,-.22);
  const steer=part("steering",new THREE.TorusGeometry(.21,.04,10,28),0xf59e0b,1.02,.86,.42); steer.rotation.y=.5;
  part("eps",new THREE.CylinderGeometry(.12,.12,.4,16),0xf59e0b,1.24,.38,.62);
  part("body",new THREE.BoxGeometry(.62,.36,.08),0xa78bfa,-.92,.68,.84);
  part("tailgate",new THREE.BoxGeometry(.12,.46,1.2),0xa78bfa,-2.30,.74,0);
  part("lighting",new THREE.BoxGeometry(.14,.18,1.25),0xfde68a,2.32,.60,0);
  part("tail",new THREE.BoxGeometry(.12,.16,1.2),0xef4444,-2.34,.66,0);
  comps.brakes=new THREE.Group(); comps.brakes.position.set(1.24,.36,.80); car.add(comps.brakes);
  [[1.24,.80],[1.24,-.80],[-1.24,.80],[-1.24,-.80]].forEach(pt=>{
    const disc=new THREE.Mesh(new THREE.CylinderGeometry(.24,.24,.05,24),mat(0xef4444));
    disc.rotation.x=Math.PI/2; disc.position.set(pt[0]-1.24,0,pt[1]-.80); comps.brakes.add(disc);
    const cal=new THREE.Mesh(new THREE.BoxGeometry(.14,.2,.1),mat(0xf59e0b));
    cal.position.set(pt[0]-1.08,.07,pt[1]-.80); comps.brakes.add(cal);});
  // Wiring lines plus travelling pulses from gateway
  const pulses=[], targets=["ota","hvac","steering","body","lighting","brakes","tailgate"];
  targets.forEach((id,i)=>{const to=comps[id].position;
    const g=new THREE.BufferGeometry().setFromPoints([comps.gateway.position,to]);
    car.add(new THREE.Line(g,new THREE.LineBasicMaterial({color:0x22d3a6,transparent:true,opacity:.5})));
    const pulse=new THREE.Mesh(new THREE.SphereGeometry(.045,10,10),mat(0x22d3a6)); car.add(pulse);
    pulses.push({pulse,to,off:i/targets.length});});
  // Camera framing: whole car with padding at any aspect
  let camDir=new THREE.Vector3(1,.45,1.25).normalize(), orbit=false, drag=false, px=0, rotY=0;
  function frame(){const r=stage.getBoundingClientRect(); renderer.setSize(r.width,r.height,false);
    camera.aspect=r.width/Math.max(1,r.height); camera.updateProjectionMatrix();
    const vf=camera.fov*Math.PI/180, hf=2*Math.atan(Math.tan(vf/2)*camera.aspect);
    const dist=2.38/Math.sin(Math.min(vf,hf)/2); // car radius plus padding, whole car in frame
    camera.position.copy(camDir).multiplyScalar(dist).add(new THREE.Vector3(0,.72,0));
    camera.lookAt(0,.72,0);}
  frame(); addEventListener("resize",frame);
  canvas.addEventListener("pointerdown",e=>{drag=true;px=e.clientX;});
  addEventListener("pointerup",()=>drag=false);
  canvas.addEventListener("pointermove",e=>{if(drag&&orbit){rotY+=(e.clientX-px)*.008;px=e.clientX;}});
  const anchor={ota:comps.ota,brakes:comps.brakes,body:comps.body,steering:comps.steering,hvac:comps.hvac,lighting:comps.lighting,gateway:comps.gateway};
  const markers={}; document.querySelectorAll(".hotspot").forEach(b=>markers[b.dataset.domain]=b);
  const v=new THREE.Vector3(), camV=new THREE.Vector3();
  function projectMarkers(){
    const r=stage.getBoundingClientRect(), pts=[];
    Object.entries(anchor).forEach(([id,obj])=>{
      obj.getWorldPosition(v); const world=v.clone(); v.project(camera);
      const b=markers[id]; if(!b)return;
      const hide=v.z>1||v.z<-1||v.x<-1.05||v.x>1.05||v.y<-1.05||v.y>1.05;
      b.hidden=hide;
      if(!hide)pts.push({b,x:(v.x*.5+.5)*r.width,y:(-v.y*.5+.5)*r.height});
    });
    // Nudge apart on screen so 44px markers never overlap, staying near anchors.
    for(let pass=0;pass<24;pass++)for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
      const a=pts[i],c=pts[j];let dx=c.x-a.x,dy=c.y-a.y,d=Math.hypot(dx,dy);
      if(d<78){if(d<.01){dx=1;dy=.4;d=Math.hypot(dx,dy);}const push=(78-d)/2,ux=dx/d,uy=dy/d;
        a.x-=ux*push;a.y-=uy*push;c.x+=ux*push;c.y+=uy*push;}}
    pts.forEach(p=>{p.x=Math.max(24,Math.min(r.width-24,p.x));p.y=Math.max(24,Math.min(r.height-24,p.y));
      p.b.style.left=p.x+"px";p.b.style.top=p.y+"px";});}
  const dirs={ota:[.8,.7,1.2],brakes:[1.1,.35,1.2],body:[-.4,.5,1.5],steering:[1.2,.55,.9],hvac:[1.1,.75,.9],lighting:[1.5,.4,.8],gateway:[1,.65,1.3]};
  carApi={glow(id){Object.entries(comps).forEach(([k,c])=>c.traverse(o=>{if(o.material&&o.material.emissiveIntensity!==undefined)o.material.emissiveIntensity=(k===id||(id==="body"&&k==="tailgate")||(id==="lighting"&&k==="tail"))?1.6:.28;}));},
   focus(id){const d=dirs[id]||dirs.gateway; camDir=new THREE.Vector3(d[0],d[1],d[2]).normalize(); frame(); this.glow(id);},
   orbit(vv){orbit=vv;}};
  clearTimeout(loadTimer);
  const sk=$("#skeleton"); if(sk){sk.classList.add("done"); setTimeout(()=>sk.remove(),650);}
  carApi.focus(DATA.roles[current].domain);
  let visible=true; new IntersectionObserver(es=>visible=es[0].isIntersecting).observe(canvas);
  (function tick(t){requestAnimationFrame(tick); if(!visible)return;
    car.rotation.y=orbit?rotY:Math.sin(t*.00022)*.10;
    comps.gateway.scale.setScalar(1+Math.sin(t*.004)*.06);
    pulses.forEach(p=>{const k=(t*.00035+p.off)%1; p.pulse.position.lerpVectors(comps.gateway.position,p.to,k);});
    renderer.render(scene,camera); projectMarkers();})(0);
 }catch(e){ clearTimeout(loadTimer); fallback(); }
}

/* Buddy guide + EN/Japanese toggle */
let lang="en", tourTimer=null;
const BUDDY=[
{badge:"HIL",color:"#22d3ee",en:"Hi, I am Buddy. In this tenure Manoj worked on HIL and active safety. Look at the brakes and chassis glowing on the car.",ja:"こんにちは、バディです。この時期、マノジはHILとアクティブセーフティを担当しました。車のブレーキとシャシーが光っています。"},
{badge:"LIGHTING",color:"#fbbf24",en:"Next stop, exterior lighting at KPIT Ford programs. Buddy points to the headlamps and tail lamps.",ja:"次はKPITのFordプログラムで担当した外装ランプです。ヘッドランプとテールランプを見てください。"},
{badge:"HVAC",color:"#60a5fa",en:"In Germany and Pune, Manoj verified HVAC climate ECUs and diagnostics. The climate unit inside the dashboard is highlighted.",ja:"ドイツとプネーでは、空調ECUの検証と診断を担当しました。ダッシュボード内の空調ユニットが光っています。"},
{badge:"EPS",color:"#f59e0b",en:"Here Manoj led electric power steering validation. Buddy shows the steering column and EPS motor.",ja:"ここでは電動パワーステアリングの検証をリードしました。ステアリングコラムとEPSモーターを示しています。"},
{badge:"BODY",color:"#a78bfa",en:"Body electronics time. Manoj coordinated powered tailgate and electronic power window validation. Doors and tailgate glow.",ja:"ボディ電子制御の時期です。電動テールゲートとパワーウインドウの検証を調整しました。ドアとテールゲートが光っています。"},
{badge:"HIL",color:"#f472b6",en:"Back to HIL and active safety with ZF TCI client program. Brake discs and calipers are the work area.",ja:"ZF TCIクライアントプログラムで、再びHILとアクティブセーフティです。ブレーキディスクとキャリパーが担当領域です。"},
{badge:"OTA",color:"#2dd4bf",en:"Current role. Manoj is Senior Test Leader at KPIT Technologies, supporting client Honda R&D in Japan. Connected vehicle OTA updates are the work area.",ja:"現在の役割です。マノジはKPIT Technologiesのシニアテストリーダーで、日本のHonda R&Dをクライアントとして支援しています。担当領域はコネクテッドカーのOTAアップデートです。"}];
const JA={"Career drive":"キャリアドライブ","Impact":"インパクト","Tools":"ツール","Skills":"スキル","About":"概要","Resume":"履歴書","Contact":"連絡先",
"Automotive validation, engineered":"自動車検証を、エンジニアリングで。","Senior Test Leader · Automotive HIL, OTA and SDV Validation":"シニアテストリーダー · 自動車HIL、OTA、SDV検証",
"I make connected vehicle updates safe to ship.":"コネクテッドカーのアップデートを、安全に届けられるようにします。",
"KPIT Technologies, supporting client Honda R&D in Japan. 13+ years in automotive validation since 2013.":"KPIT Technologies所属、日本のHonda R&Dをクライアントとして支援。2013年から13年以上の自動車検証経験。",
"Download Resume":"履歴書を見る","Explore my career ↓":"キャリアを見る ↓","One car. Seven versions of my career.":"1台の車。7つのキャリアバージョン。",
"Scroll. The car stays. The story moves, oldest to current.":"スクロールしてください。車はそのまま、物語が古い順に進みます。",
"Tools I built":"開発したツール","Skills diagnostic scan":"スキル診断スキャン","Credentials":"資格と講座","Writing":"記事","Start the engine":"エンジンを始動",
"Buddy guide":"バディガイド","← Prev":"← 前へ","Next →":"次へ →","▶ Buddy tour":"▶ バディツアー","⏸ Stop tour":"⏸ ツアー停止","Explore freely":"自由に探索"};
const EN_TEXT=new Map();
function applyLang(){
 document.documentElement.lang=lang==="ja"?"ja":"en";
 document.querySelectorAll("h1,h2,h3,p,a,button,span,strong").forEach(el=>{
  if(el.children.length) return; const t=el.textContent.trim(); if(!t)return;
  if(!EN_TEXT.has(el))EN_TEXT.set(el,t);
  const en=EN_TEXT.get(el); el.textContent=lang==="ja"?(JA[en]||en):en;});
 $("#lang-toggle").textContent=lang==="ja"?"English":"日本語";
 updateBuddy();
}
function updateBuddy(){const b=BUDDY[current];if(!b)return;
 $("#buddy-badge").textContent=b.badge;$("#buddy").style.setProperty("--buddy",b.color);
 $("#buddy-title").textContent=lang==="ja"?"バディガイド":"Buddy guide";
 $("#buddy-text").textContent=lang==="ja"?b.ja:b.en;}
const baseRenderRole=renderRole;
renderRole=function(i){baseRenderRole(i);updateBuddy();};
$("#buddy-prev").onclick=()=>renderRole(current-1);
$("#buddy-next").onclick=()=>renderRole(current+1);
$("#buddy-tour").onclick=e=>{
 if(tourTimer){clearInterval(tourTimer);tourTimer=null;e.target.textContent=lang==="ja"?"▶ バディツアー":"▶ Buddy tour";return;}
 e.target.textContent=lang==="ja"?"⏸ ツアー停止":"⏸ Stop tour";
 tourTimer=setInterval(()=>{if(current>=6){clearInterval(tourTimer);tourTimer=null;$("#buddy-tour").textContent=lang==="ja"?"▶ バディツアー":"▶ Buddy tour";return;}renderRole(current+1);},3200);};
$("#lang-toggle").onclick=()=>{lang=lang==="ja"?"en":"ja";applyLang();};
$("#theme-toggle").onclick=e=>{const day=document.body.classList.toggle("day");e.target.textContent=day?"🌙 Night":"☀ Day";};
updateBuddy();
