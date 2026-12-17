/* Manoj Kavikondala portfolio v3. Edit ALL content in DATA below. */
const DATA = {
  gauges: [
    {value:13, suffix:"+", label:"Years in automotive validation, since 2013", pct:87},
    {value:7, suffix:"", label:"Validation roles across employer and client programs", pct:70},
    {value:70, suffix:"%", label:"Manual validation work automated, current program", pct:70},
    {value:1000, suffix:"+", label:"OTA test cycles reviewed per day, current program", pct:95}
  ],
  domains: [
    {id:"ota", n:1, x:52, y:16, name:"Connected Vehicle / OTA", plain:"The telematics unit and antenna let the car receive software updates over the air, like a phone update for the whole vehicle.",
     org:"KPIT Technologies, client Honda R&D, Japan. Role: Senior Test Leader, current, Oct 2023 to present.",
     work:["Leads OTA and SOTA/FOTA validation programs","Test automation and requirements-driven testing","Reporting automation for connected vehicle release trains","Rollback tested as a first-class path"],
     tools:["Python automation","CI/CD validation","Automotive Ethernet","UDS"], impact:"1,000+ OTA test cycles reviewed per day. Report turnaround cut from 4 hours to 45 minutes.",
     systems:["Telematics unit","OTA update campaigns","Rollback paths"]},
    {id:"brakes", n:2, x:26, y:82, name:"Brakes and Chassis / Active Safety", plain:"Braking and chassis systems keep the car stable and help it avoid or reduce collisions.",
     org:"BlueBinaries Engineering, client ZF TCI, Hyderabad. Role: Technical Lead, HIL and Active Safety, Nov 2022 to Oct 2023. Earlier-career HIL work.",
     work:["Delivered HIL environments for braking and chassis control","Active safety validation on the bench before the vehicle"],
     tools:["dSPACE SCALEXIO","ModelDesk","AutomationDesk"], impact:"Repeatable HIL bring-up using I/O, scaling, version and restbus checks.",
     systems:["Braking control","Chassis control","Active safety functions"]},
    {id:"body", n:3, x:67, y:47, name:"Body Control", plain:"Body electronics operate everyday comfort systems such as windows, doors and the powered tailgate.",
     org:"Hinduja Tech, client Brose India, Pune. Role: Test Coordinator, Body Electronics, Jul 2021 to Nov 2022.",
     work:["Coordinated validation of power-operated tailgate","Coordinated validation of electronic power window","Requirements traceability across both systems"],
     tools:["Requirements traceability","Test coordination","Defect triage"], impact:"Full requirements traceability for both body systems.",
     systems:["Power-operated tailgate","Electronic power window"]},
    {id:"steering", n:4, x:33, y:57, name:"Steering / EPS", plain:"Electric power steering assists the driver and must fail safely, every time.",
     org:"BlueBinaries Engineering, client Nexteer Automotive, Bengaluru. Role: Senior Test Manager, EPS Systems, Jun 2020 to Mar 2021.",
     work:["Led electric power steering validation","Automated regression testing"],
     tools:["Automated regression","Requirements-based testing"], impact:"EPS validation led across 200+ requirements.",
     systems:["Electric power steering","Steering regression suites"]},
    {id:"hvac", n:5, x:39, y:42, name:"HVAC / Climate", plain:"The climate module controls heating, cooling and airflow for cabin comfort.",
     org:"BHTC, Pune and on-site Germany, HVAC programs including BMW, Opel and Bentley. Role: Senior Software Engineer, Verification and Diagnostics, May 2017 to Jun 2020.",
     work:["HVAC ECU verification and diagnostics","Real vehicle validation in Germany"],
     tools:["UDS","Diagnostic trouble codes","CANoe","CAN / CAPL"], impact:"Diagnostics depth built across three premium brand programs, text only, no logos.",
     systems:["HVAC ECU","Climate diagnostics"]},
    {id:"lighting", n:6, x:13, y:58, name:"Exterior Lighting", plain:"Headlamps and tail lamps must light correctly in every mode, in all weather, for safety and legal compliance. Watch them light up.",
     org:"KPIT Technologies, Ford programs, Chennai. Role: Software Engineer, Lighting Systems, Apr 2015 to May 2017.",
     work:["Validated exterior lighting functions","Built reusable automation libraries"],
     tools:["Automation libraries","Functional validation"], impact:"Reusable libraries that later automation work built on.",
     systems:["Headlamps","Tail lamps","Lighting functions"]},
    {id:"gateway", n:7, x:50, y:57, name:"Central Gateway / Diagnostics", plain:"The gateway is the car network hub. Diagnostics is how engineers ask every ECU what is wrong, using standard services.",
     org:"Cross-cutting expertise across all roles since 2013, current role KPIT Technologies supporting Honda R&D, Japan.",
     work:["UDS diagnostics and diagnostic trouble code analysis","CAN and Automotive Ethernet trace analysis","Requirements traceability and ASPICE-aligned process"],
     tools:["UDS, ISO 14229","DTCs","CAN","Automotive Ethernet","CANoe","CANape","ASPICE"], impact:"One diagnostic language across every domain on this vehicle map.",
     systems:["Central gateway","Diagnostic services","Traceability"]}
  ],
  tourOrder: ["lighting","hvac","steering","body","brakes","ota","gateway"],
  releases: [
    {v:"v7.0", title:"KPIT Technologies, client Honda R&D, Connected Vehicle / OTA", dates:"Oct 2023 to present, Tokyo, Japan", role:"Senior Test Leader", current:true, domain:"ota",
     log:["+ Added: OTA and SOTA/FOTA validation leadership","↑ Improved: report turnaround 4 hours to 45 minutes","✓ Validated: 1,000+ OTA test cycles reviewed per day"]},
    {v:"v6.0", title:"BlueBinaries Engineering, client ZF TCI, HIL and Active Safety", dates:"Nov 2022 to Oct 2023, Hyderabad, India", role:"Technical Lead, HIL and Active Safety", domain:"brakes",
     log:["+ Added: dSPACE SCALEXIO HIL environments","✓ Validated: braking and chassis control on the bench"]},
    {v:"v5.0", title:"Hinduja Tech, client Brose India, Body Electronics", dates:"Jul 2021 to Nov 2022, Pune, India", role:"Test Coordinator", domain:"body",
     log:["✓ Validated: power-operated tailgate","✓ Validated: electronic power window"]},
    {v:"v4.0", title:"BlueBinaries Engineering, client Nexteer Automotive, EPS", dates:"Jun 2020 to Mar 2021, Bengaluru, India", role:"Senior Test Manager, EPS Systems", domain:"steering",
     log:["+ Added: automated EPS regression","✓ Validated: 200+ steering requirements"]},
    {v:"v3.0", title:"BHTC, HVAC programs including BMW, Opel and Bentley", dates:"May 2017 to Jun 2020, Pune, India and on-site Germany", role:"Senior Software Engineer, Verification and Diagnostics", domain:"hvac",
     log:["+ Added: UDS diagnostics depth","✓ Validated: HVAC ECU in real vehicles in Germany"]},
    {v:"v2.0", title:"KPIT Technologies, Ford programs, Exterior Lighting", dates:"Apr 2015 to May 2017, Chennai, India", role:"Software Engineer, Lighting Systems", domain:"lighting",
     log:["+ Added: reusable automation libraries","✓ Validated: exterior lighting functions"]},
    {v:"v1.0", title:"Techwagon Solutions, HIL and Active Safety", dates:"Mar 2013 to Apr 2015, Bengaluru, India", role:"Test Engineer", domain:"brakes",
     log:["+ Added: HIL testing foundations","✓ Validated: braking and active safety functions"]}
  ],
  impact: [
    {value:70, suffix:"%", text:"Share of manual validation work automated by Python frameworks in the current connected vehicle program."},
    {value:45, suffix:" min", text:"Engineering report turnaround after automation, down from 4 hours."},
    {value:1000, suffix:"+", text:"OTA test cycles reviewed per day with automation support in the current program."},
    {value:7, suffix:" roles", text:"Automotive validation roles across employers and client programs in India, Germany and Japan since 2013."}
  ],
  skills: {
    "Core":["OTA validation","SOTA / FOTA","HIL commissioning","Diagnostics verification","Active safety","Requirements traceability"],
    "Test tools":["dSPACE SCALEXIO, earlier roles","AutomationDesk","ModelDesk","CANoe","CANape"],
    "Protocols":["CAN / CAPL","UDS, ISO 14229","Diagnostic trouble codes","Automotive Ethernet"],
    "Automation":["Python","CI/CD validation","PyQt6","Git","Report automation"],
    "Process":["ASPICE","ISTQB practices","Lean Six Sigma","Scrum"],
    "Emerging":["Generative AI","Agentic AI"]
  },
  projects: [
    {name:"ARG, Automated Report Generation", problem:"Validation results were assembled into reports by hand.", solution:"Automated extraction, aggregation and report generation at scale.", tech:"Python, reporting", impact:"Part of the pipeline that cut report turnaround from 4 hours to 45 minutes.", url:"https://github.com/KavikondalaManoj/ARG-Automated_Report_Generation-"},
    {name:"Report Generating Tool", problem:"Engineering reports took hours of manual analysis.", solution:"Tool that automates engineering report generation.", tech:"Python, automation", impact:"Faster, repeatable engineering reports.", url:"https://github.com/KavikondalaManoj/Report-Generating-Tool"},
    {name:"BLF Time Extractor", problem:"Finding event timestamps inside Vector BLF bus logs was manual.", solution:"Extracts and analyses timestamps from BLF log files. Try the mini demo below.", tech:"Python, CAN logs", impact:"Log triage in minutes instead of manual searching.", url:"https://github.com/KavikondalaManoj"},
    {name:"DriveWidget", problem:"Drive space across local and network drives was hard to see at a glance.", solution:"PyQt6 desktop app monitoring drives with real-time storage visibility.", tech:"PyQt6, desktop", impact:"Always-visible storage status for engineering workstations.", url:"https://github.com/KavikondalaManoj/DriveWidget"},
    {name:"PDF Tools", problem:"Engineering documentation workflows needed repetitive PDF handling.", solution:"PDF automation utilities for documentation workflows.", tech:"Python, documents", impact:"Less manual document handling.", url:"https://github.com/KavikondalaManoj/PDF-Tools"},
    {name:"Quick Launcher Panel", problem:"Common engineering applications took many clicks to open.", solution:"Single panel launching common applications in one click.", tech:"Python, productivity", impact:"Faster daily setup for validation work.", url:"https://github.com/KavikondalaManoj/Quick_Launcher_Panel"}
  ],
  certs: ["ISTQB Certified Tester Foundation Level (CTFL), ISTQB","Scrum Master Certified","Lean Six Sigma Foundations","Automotive Over-the-Air Update, course, Udemy","Generative AI and Agentic AI Practitioner, KPIT Academy","Generative AI for Data Analytics, course, Udemy"]
};

const $ = s => document.querySelector(s);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* Boot intro, once per session, skippable */
(function boot(){
  const el = $("#boot");
  if (reduced || sessionStorage.getItem("booted")) return;
  el.hidden = false; sessionStorage.setItem("booted","1");
  let pct = 0; const fill = $("#boot-fill"), num = $("#boot-pct");
  const done = () => { el.hidden = true; clearInterval(t); };
  $("#boot-skip").addEventListener("click", done);
  const t = setInterval(() => { pct = Math.min(100, pct + 8); fill.style.width = pct + "%"; num.textContent = pct; if (pct >= 100) setTimeout(done, 250); }, 160);
  setTimeout(done, 3200);
})();

/* Gauges */
$("#gauges").innerHTML = DATA.gauges.map((g,i) => `
  <div class="gauge" role="img" aria-label="${g.value}${g.suffix}, ${esc(g.label)}">
    <svg viewBox="0 0 128 128" aria-hidden="true">
      <circle class="track" cx="64" cy="64" r="52"/>
      <circle class="arc" cx="64" cy="64" r="52" stroke-dasharray="327" stroke-dashoffset="327" data-pct="${g.pct}"/>
      <line class="needle" x1="64" y1="64" x2="64" y2="26" data-angle="${-120 + g.pct * 2.4}"/>
      <circle cx="64" cy="64" r="6" fill="var(--text)"/>
    </svg>
    <b><span class="count" data-value="${g.value}">0</span>${g.suffix}</b><span>${esc(g.label)}</span>
  </div>`).join("");

function animateCounts(scope){
  scope.querySelectorAll(".count").forEach(el => {
    const target = +el.dataset.value;
    if (reduced) { el.textContent = target.toLocaleString(); return; }
    const start = performance.now();
    const step = now => { const p = Math.min(1, (now-start)/1100);
      el.textContent = Math.round(target*p).toLocaleString();
      if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}
const gaugeObs = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return; gaugeObs.disconnect();
  document.querySelectorAll(".gauge .arc").forEach(a => a.style.strokeDashoffset = 327 - 327 * (+a.dataset.pct) / 100);
  document.querySelectorAll(".gauge .needle").forEach(n => n.style.transform = `rotate(${reduced ? n.dataset.angle : n.dataset.angle}deg)`);
  animateCounts($("#gauges"));
}), {threshold:.3});
gaugeObs.observe($("#gauges"));

/* Vehicle map */
const stage = $("#car-stage");
$("#hotspots").innerHTML = DATA.domains.map(d =>
  `<button type="button" class="hotspot" data-domain="${d.id}" style="left:${d.x}%;top:${d.y}%" aria-label="Hotspot ${d.n}, ${esc(d.name)}">${d.n}</button>`).join("");
$("#hotspot-buttons").innerHTML = DATA.domains.map(d =>
  `<button type="button" data-domain="${d.id}">${d.n}. ${esc(d.name)}</button>`).join("");

function selectDomain(id, focusDrawer){
  const d = DATA.domains.find(x => x.id === id); if (!d) return;
  document.querySelectorAll("[data-domain]").forEach(b => b.classList.toggle("active", b.dataset.domain === id));
  document.querySelectorAll(".can").forEach(c => c.classList.toggle("active", c.dataset.can === id));
  stage.classList.toggle("lit", id === "lighting");
  $("#drawer-title").textContent = d.name;
  $("#drawer-plain").textContent = d.plain;
  $("#drawer-body").innerHTML = `
    <p class="org">${esc(d.org)}</p>
    <h4>What I validated</h4><ul>${d.work.map(w=>`<li>${esc(w)}</li>`).join("")}</ul>
    <h4>Tools and protocols</h4><div class="chips">${d.tools.map(t=>`<span class="chip">${esc(t)}</span>`).join("")}</div>
    <h4>Impact</h4><p>${esc(d.impact)}</p>
    <h4>Systems validated</h4><ul>${d.systems.map(s=>`<li>${esc(s)}</li>`).join("")}</ul>`;
  if (focusDrawer && innerWidth < 900) $("#drawer").scrollIntoView({behavior: reduced ? "auto" : "smooth", block:"nearest"});
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-domain]");
  if (b) { stopTour(); selectDomain(b.dataset.domain, true); }
});
selectDomain("ota", false);

/* Tour mode, career order */
let tourTimer = null;
function stopTour(){ if (tourTimer) clearInterval(tourTimer); tourTimer = null;
  $("#tour-stop").hidden = true; $("#tour-status").textContent = ""; }
$("#tour-btn").addEventListener("click", () => {
  stopTour(); let i = 0; $("#tour-stop").hidden = false;
  const step = () => { const id = DATA.tourOrder[i];
    selectDomain(id, false);
    const d = DATA.domains.find(x => x.id === id);
    $("#tour-status").textContent = `Tour ${i+1} of ${DATA.tourOrder.length}, ${d.name}`;
    i++; if (i >= DATA.tourOrder.length) { stopTour(); $("#tour-status").textContent = "Tour complete."; } };
  step(); tourTimer = setInterval(step, reduced ? 4000 : 3200);
});
$("#tour-stop").addEventListener("click", stopTour);

/* Timeline release notes */
$("#timeline").innerHTML = DATA.releases.map(r => `
  <details class="release ${r.current ? "current" : ""}" ${r.current ? "open" : ""}>
    <summary><span class="ver mono">${r.v}</span> · ${esc(r.title)} ${r.current ? '<span class="tag">CURRENT</span>' : ""}</summary>
    <p class="dates">${esc(r.role)} · ${esc(r.dates)}</p>
    <ul class="changelog">${r.log.map(l=>`<li>${esc(l)}</li>`).join("")}</ul>
    <button type="button" class="btn btn-ghost" data-domain="${r.domain}" data-scroll-car="1">View on vehicle map</button>
  </details>`).join("");
document.addEventListener("click", e => {
  const b = e.target.closest("[data-scroll-car]");
  if (b) $("#vehicle").scrollIntoView({behavior: reduced ? "auto" : "smooth"});
});

/* Impact */
$("#impact-cards").innerHTML = DATA.impact.map(i =>
  `<div class="card impact"><b><span class="count" data-value="${i.value}">0</span>${i.suffix}</b><p>${esc(i.text)}</p></div>`).join("");
const impactObs = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return; impactObs.disconnect();
  animateCounts($("#impact"));
  document.querySelectorAll(".bar-fill").forEach(b => b.style.width = b.dataset.w + "%");
}), {threshold:.25});
impactObs.observe($("#impact"));

/* Skills diagnostic scan */
const groups = ["All", ...Object.keys(DATA.skills)];
$("#skill-filters").innerHTML = groups.map((g,i) =>
  `<button type="button" data-group="${esc(g)}" class="${i===0?"active":""}">${esc(g)}</button>`).join("");
$("#skills-plain").innerHTML = Object.entries(DATA.skills).map(([g,items]) =>
  `<p><strong>${esc(g)}:</strong> ${items.map(esc).join(", ")}</p>`).join("");
let scanTimer = null;
function runScan(group){
  clearInterval(scanTimer);
  const lines = [];
  Object.entries(DATA.skills).forEach(([g,items]) => {
    if (group !== "All" && g !== group) return;
    lines.push(`> Scanning ${g.toUpperCase()} ...`);
    items.forEach(s => lines.push(`  [PASS] ${s}`));
  });
  const box = $("#term-lines"); box.innerHTML = "";
  $("#term-foot").textContent = "Scanning...";
  if (reduced) { box.innerHTML = lines.map(l=>`<p class="term-line">${esc(l).replace("[PASS]",'<span class="pass">[PASS]</span>')}</p>`).join("");
    $("#term-foot").textContent = "Scan complete. All systems PASS."; return; }
  let i = 0;
  scanTimer = setInterval(() => {
    if (i >= lines.length) { clearInterval(scanTimer); $("#term-foot").textContent = "Scan complete. All systems PASS."; return; }
    const p = document.createElement("p"); p.className = "term-line";
    p.innerHTML = esc(lines[i]).replace("[PASS]", '<span class="pass">[PASS]</span>');
    box.appendChild(p); i++;
  }, 90);
}
$("#skill-filters").addEventListener("click", e => {
  const b = e.target.closest("[data-group]"); if (!b) return;
  document.querySelectorAll("#skill-filters button").forEach(x => x.classList.toggle("active", x === b));
  runScan(b.dataset.group);
});
const skillObs = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { skillObs.disconnect(); runScan("All"); }
}), {threshold:.2});
skillObs.observe($("#terminal"));

/* Projects */
$("#project-cards").innerHTML = DATA.projects.map(p => `
  <div class="card project-card"><h3>${esc(p.name)}</h3>
    <p><strong>Problem:</strong> ${esc(p.problem)}</p>
    <details><summary>Solution, tech and impact</summary>
      <p><strong>Solution:</strong> ${esc(p.solution)}</p>
      <p><strong>Tech:</strong> ${esc(p.tech)}</p>
      <p><strong>Impact:</strong> ${esc(p.impact)}</p>
    </details>
    <p><a href="${p.url}" target="_blank" rel="noopener">GitHub</a></p>
  </div>`).join("");

/* BLF demo */
$("#blf-run").addEventListener("click", () => {
  const rows = ["0.000000 CAN 1 0x18F 8 00 11 22 33 44 55 66 77",
    "1.245910 CAN 1 0x2A0 8 DTC snapshot frame",
    "2.508331 CAN 2 0x7E8 8 62 F1 90 VIN response",
    "4.902117 CAN 1 0x18F 8 OTA progress 42 percent",
    "7.331540 CAN 2 0x7E8 8 71 01 FF 00 routine done"];
  const box = $("#blf-log"); box.innerHTML = "";
  rows.forEach((r,i) => setTimeout(() => {
    const p = document.createElement("p"); p.className = "term-line";
    p.innerHTML = r.replace(/^([\d.]+)/, '<span class="ts">$1 s</span>');
    box.appendChild(p);
    if (i === rows.length-1) { const d = document.createElement("p"); d.className="term-line";
      d.innerHTML = '<span class="pass">[PASS]</span> 5 timestamps extracted.'; box.appendChild(d); }
  }, reduced ? 0 : i * 320));
});

/* Certifications */
$("#cert-badges").innerHTML = DATA.certs.map(c =>
  `<div class="card cert-badge"><div class="seal" aria-hidden="true">&#10003;</div><p>${esc(c)}</p></div>`).join("");

/* Theme headlight toggle */
$("#theme-toggle").addEventListener("click", function(){
  const day = document.documentElement.dataset.theme !== "day";
  document.documentElement.dataset.theme = day ? "day" : "night";
  this.setAttribute("aria-pressed", String(day));
});

/* Scroll fuel gauge */
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#fuel-fill").style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
}, {passive:true});

/* Cursor glow, desktop only */
if (matchMedia("(pointer:fine)").matches && !reduced) {
  const glow = $("#cursor-glow");
  addEventListener("pointermove", e => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; }, {passive:true});
}

/* Easter egg, type OTA */
let typed = "";
addEventListener("keydown", e => {
  if (e.target.matches("input,textarea")) return;
  typed = (typed + e.key.toUpperCase()).slice(-3);
  if (typed === "OTA") { const t = $("#toast");
    t.textContent = "Update available: Manoj v14.0, coming soon.";
    t.hidden = false; setTimeout(() => t.hidden = true, 3600); }
});

/* Ignition button opens LinkedIn */
$("#ignition").addEventListener("click", function(){
  this.classList.add("starting");
  $("#ignition-status").textContent = "Ignition on. Opening LinkedIn...";
  setTimeout(() => window.open("https://www.linkedin.com/in/kavikondala-manoj", "_blank", "noopener"), reduced ? 0 : 700);
});
