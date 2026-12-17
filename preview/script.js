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
{id:"ota",n:1,x:58,y:18,name:"Connected Vehicle / OTA",plain:"Telematics and antenna receive software updates over the air.",detail:"KPIT Technologies, client Honda R&D, Japan. Senior Test Leader, current."},
{id:"brakes",n:2,x:24,y:80,name:"Brakes and Chassis / Active Safety",plain:"Braking and chassis systems keep the car stable and safe.",detail:"ZF TCI client program and earlier Techwagon HIL work."},
{id:"body",n:3,x:72,y:48,name:"Body Control",plain:"Windows, doors and powered tailgate.",detail:"Hinduja Tech, client Brose India. Power-operated tailgate and electronic power window."},
{id:"steering",n:4,x:34,y:64,name:"Steering / EPS",plain:"Electric power steering assists the driver and must fail safely.",detail:"BlueBinaries, client Nexteer. EPS validation and automated regression."},
{id:"hvac",n:5,x:44,y:42,name:"HVAC / Climate",plain:"Climate module controls heating, cooling and airflow.",detail:"BHTC, HVAC programs including BMW, Opel and Bentley."},
{id:"lighting",n:6,x:10,y:58,name:"Exterior Lighting",plain:"Headlamps and tail lamps in every mode.",detail:"KPIT Technologies, Ford programs. Exterior lighting validation."},
{id:"gateway",n:7,x:52,y:66,name:"Central Gateway / Diagnostics",plain:"Gateway hub, UDS diagnostics, CAN and Automotive Ethernet.",detail:"Cross-cutting expertise across all roles since 2013."}
],
skills:{"Core":["OTA validation","SOTA / FOTA","HIL commissioning","Diagnostics verification","Active safety","Requirements traceability"],"Test tools":["dSPACE SCALEXIO, earlier roles","AutomationDesk","ModelDesk","CANoe","CANape"],"Protocols":["CAN / CAPL","UDS, ISO 14229","Diagnostic trouble codes","Automotive Ethernet"],"Automation":["Python","CI/CD validation","PyQt6","Git","Report automation"],"Process":["ASPICE","ISTQB practices","Lean Six Sigma","Scrum"],"Emerging":["Generative AI","Agentic AI"]},
projects:[
{name:"ARG, Automated Report Generation",problem:"Validation results assembled by hand.",solution:"Automated extraction, aggregation and reporting.",result:"Part of 4 hours to 45 minutes pipeline.",tech:"Python, reporting",url:"https://github.com/KavikondalaManoj/ARG-Automated_Report_Generation-"},
{name:"Report Generating Tool",problem:"Reports took hours of manual analysis.",solution:"Automates engineering report generation.",result:"Faster, repeatable reports.",tech:"Python, automation",url:"https://github.com/KavikondalaManoj/Report-Generating-Tool"},
{name:"BLF Time Extractor",problem:"Timestamps inside BLF logs were manual to find.",solution:"Extracts and analyses BLF timestamps.",result:"Log triage in minutes.",tech:"Python, CAN logs",url:"https://github.com/KavikondalaManoj"},
{name:"DriveWidget",problem:"Drive space was hard to see at a glance.",solution:"PyQt6 drive monitor with real-time visibility.",result:"Always-visible storage status.",tech:"PyQt6, desktop",url:"https://github.com/KavikondalaManoj/DriveWidget"},
{name:"PDF Tools",problem:"Repetitive PDF handling in documentation.",solution:"PDF automation utilities.",result:"Less manual document handling.",tech:"Python, documents",url:"https://github.com/KavikondalaManoj/PDF-Tools"},
{name:"Quick Launcher Panel",problem:"Engineering apps took many clicks.",solution:"One panel, one click launch.",result:"Faster daily setup.",tech:"Python, productivity",url:"https://github.com/KavikondalaManoj/Quick_Launcher_Panel"}],
certs:["ISTQB Certified Tester Foundation Level (CTFL), ISTQB, {YEAR}","Scrum Master Certified, {YEAR}","Lean Six Sigma Foundations, {YEAR}"],
courses:["Automotive Over-the-Air Update, course, Udemy, {YEAR}","Generative AI and Agentic AI Practitioner, KPIT Academy, {YEAR}","Generative AI for Data Analytics, course, Udemy, {YEAR}"]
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
 $("#role-panel").innerHTML=`<span class="mono">${r.v} · ${esc(r.dates)}</span><h3>${esc(r.org)}</h3><p><strong>${esc(r.role)}</strong></p><ul>${r.bullets.map(b=>`<li>${esc(b)}</li>`).join("")}</ul><div class="chips">${r.tools.map(t=>`<span class="chip">${esc(t)}</span>`).join("")}</div>${current===6?'<p class="mono">OTA progress 100% · ✓ All systems validated</p>':""}`;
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
$("#cert-list").innerHTML=DATA.certs.map(c=>`<li>◆ ${esc(c)}</li>`).join("");
$("#course-list").innerHTML=DATA.courses.map(c=>`<li>◇ ${esc(c)}</li>`).join("");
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
renderRole(0);
/* Fallback SVG, properly proportioned generic car */
function fallback(){
 $("#skeleton").hidden=true;$("#car3d").hidden=true;const f=$("#fallback");f.hidden=false;
 f.innerHTML=`<svg viewBox="0 0 900 360" role="img" aria-label="Generic car outline with vehicle domains"><path d="M70 250 C90 190 170 175 260 165 C320 95 430 70 540 82 C650 94 720 150 800 180 C845 195 855 225 845 250 L760 255 A62 62 0 0 0 640 255 L300 255 A62 62 0 0 0 180 255 Z" fill="#38bdf822" stroke="#38BDF8" stroke-width="3"/><circle cx="240" cy="258" r="52" fill="none" stroke="#E6EBF2" stroke-width="8"/><circle cx="700" cy="258" r="52" fill="none" stroke="#E6EBF2" stroke-width="8"/><path d="M300 165 L380 100 L520 100 L610 165" fill="none" stroke="#38BDF8" stroke-width="3"/><circle cx="470" cy="205" r="16" fill="#22D3A6"/><path d="M470 205 L90 205 M470 205 L240 258 M470 205 L700 258 M470 205 L560 90" stroke="#22D3A6" stroke-dasharray="6 6"/></svg>`;
}
if(mobile||reduced||!window.WebGLRenderingContext){fallback();}
/* GSAP scroll story, desktop only */
if(window.gsap&&window.ScrollTrigger&&!mobile&&!reduced){
 gsap.registerPlugin(ScrollTrigger);
 gsap.to(".opening-text",{scale:.92,opacity:.35,scrollTrigger:{trigger:".opening",start:"top top",end:"bottom top",scrub:true}});
 ScrollTrigger.create({trigger:".drive-wrap",start:"top top",end:"bottom bottom",pin:".drive-pin",scrub:true,
  onUpdate:self=>{const i=Math.min(6,Math.floor(self.progress*7));if(i!==current)renderRole(i);}});
 gsap.to("#tool-strip",{x:()=>-( $("#tool-strip").scrollWidth-innerWidth+80),scrollTrigger:{trigger:".tools",start:"top top",end:"+=1200",pin:true,scrub:true}});
 ScrollTrigger.create({trigger:".statement",start:"top 75%",end:"bottom 45%",scrub:true,onUpdate:s=>{const spans=document.querySelectorAll("#statement span");spans.forEach((sp,i)=>sp.classList.toggle("on",i/spans.length<s.progress));}});
}else{
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.querySelectorAll("#statement span").forEach(s=>s.classList.add("on"));}));io.observe($(".statement"));
}
/* Lazy 3D procedural car. Original generic geometry, no model, no licence asset. */
function load3D(){
 if(mobile||reduced)return;
 const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js";
 s.onload=init3D;s.onerror=fallback;document.head.appendChild(s);
}
if("requestIdleCallback" in window)requestIdleCallback(load3D,{timeout:2500});else setTimeout(load3D,1200);
function init3D(){
 try{
 const canvas=$("#car3d"),renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(42,2,.1,100);camera.position.set(5.5,2.4,6.5);camera.lookAt(0,.5,0);
 scene.add(new THREE.AmbientLight(0xffffff,.8));const key=new THREE.DirectionalLight(0x38bdf8,2);key.position.set(4,6,4);scene.add(key);
 const car=new THREE.Group();scene.add(car);
 const glass=new THREE.MeshPhysicalMaterial({color:0x38bdf8,transparent:true,opacity:.16,roughness:.15,metalness:.1,side:THREE.DoubleSide});
 const edge=new THREE.LineBasicMaterial({color:0x38bdf8,transparent:true,opacity:.9});
 function box(w,h,d,x,y,z,mat){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat||glass);m.position.set(x,y,z);car.add(m);const e=new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry),edge);e.position.copy(m.position);car.add(e);return m;}
 const body=box(4.8,.62,1.85,0,.55,0), cabin=box(2.3,.72,1.65,-.15,1.18,0);
 cabin.rotation.z=-.04;
 const comps={};
 const mat=c=>new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.25,transparent:true,opacity:.92});
 comps.ota=box(.5,.18,.5,.55,1.62,0,mat(0x38bdf8));
 const ant=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.55),mat(0x38bdf8));ant.position.set(.8,1.9,0);car.add(ant);comps.antenna=ant;
 comps.gateway=box(.55,.35,.55,0,.62,0,mat(0x22d3a6));
 comps.hvac=box(.7,.42,1.1,1.05,.95,0,mat(0x60a5fa));
 comps.steering=box(.65,.16,.16,1.25,.78,.45,mat(0xf59e0b));comps.steering.rotation.z=.5;
 comps.body=box(.8,.5,.12,-.4,.72,.96,mat(0xa78bfa));
 comps.lighting=box(.18,.22,1.5,2.42,.68,0,mat(0xfde68a));
 const tail=box(.14,.2,1.45,-2.42,.72,0,mat(0xef4444));
 comps.brakes=new THREE.Group();car.add(comps.brakes);
 [[1.65,.95],[1.65,-.95],[-1.65,.95],[-1.65,-.95]].forEach(p=>{
  const wheel=new THREE.Mesh(new THREE.TorusGeometry(.42,.13,12,32),mat(0xe6ebf2));wheel.position.set(p[0],.42,p[1]);comps.brakes.add(wheel);
  const disc=new THREE.Mesh(new THREE.CylinderGeometry(.27,.27,.06,24),mat(0xef4444));disc.rotation.x=Math.PI/2;disc.position.set(p[0],.42,p[1]);comps.brakes.add(disc);
 });
 const lines=[];
 Object.values(comps).forEach(c=>{if(!c.position)return;const g=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,.62,0),c.position.clone()]);const l=new THREE.Line(g,new THREE.LineBasicMaterial({color:0x22d3a6,transparent:true,opacity:.55}));car.add(l);lines.push(l);});
 let target=new THREE.Vector3(0,.6,0),camTarget=camera.position.clone(),orbit=false,drag=false,px=0;
 canvas.addEventListener("pointerdown",e=>{drag=true;px=e.clientX;});addEventListener("pointerup",()=>drag=false);
 canvas.addEventListener("pointermove",e=>{if(!drag||!orbit)return;car.rotation.y+=(e.clientX-px)*.008;px=e.clientX;});
 function resize(){const r=canvas.parentElement.getBoundingClientRect();renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();}
 resize();addEventListener("resize",resize);
 let visible=true;new IntersectionObserver(es=>visible=es[0].isIntersecting).observe(canvas);
 const pos={ota:[3,2.6,4],brakes:[4,1.2,4.5],body:[-1,1.6,6],steering:[4.2,1.8,3.5],hvac:[3.6,2,3],lighting:[5.5,1.4,3],gateway:[3.5,2.2,5]};
 carApi={glow(id){Object.entries(comps).forEach(([k,c])=>{c.traverse?.(o=>{if(o.material&&o.material.emissiveIntensity!==undefined)o.material.emissiveIntensity=k===id?1.4:.22;});if(c.material&&c.material.emissiveIntensity!==undefined)c.material.emissiveIntensity=k===id?1.4:.22;});},
 focus(id){const p=pos[id]||pos.gateway;camTarget.set(p[0],p[1],p[2]);this.glow(id);},
 orbit(v){orbit=v;}};
 $("#skeleton").hidden=true;carApi.focus(DATA.roles[current].domain);
 (function tick(t){requestAnimationFrame(tick);if(!visible)return;camera.position.lerp(camTarget,.045);camera.lookAt(target);
  if(!orbit)car.rotation.y=Math.sin(t*.00025)*.14;
  comps.gateway.scale.setScalar(1+Math.sin(t*.004)*.06);
  lines.forEach((l,i)=>l.material.opacity=.35+Math.abs(Math.sin(t*.003+i))*.45);
  renderer.render(scene,camera);})(0);
 }catch(e){fallback();}
}
