/* Manoj Kavikondala portfolio preview.
   All content lives in the data below. Facts match the live site; only measured results are claimed. */
(function () {
  "use strict";

  /* x / y = marker position in % of the car image. */
  var ROLES = [
    { area: "HIL", label: "Chassis and HIL", x: 84.5, y: 84, ver: "v1.0", years: "2013–2015",
      dates: "Mar 2013 – Apr 2015 · Bengaluru, India", org: "Techwagon Solutions",
      role: "Test Engineer, HIL and Active Safety",
      summary: "Where my career started: hardware-in-the-loop testing and validation of braking and active safety functions.",
      bullets: ["HIL testing foundations", "Validation of braking and active safety functions"],
      tools: ["HIL testing", "Active safety"],
      impact: "Built the HIL foundation I later used at lead level." },
    { area: "Lighting", label: "Exterior lighting", x: 19.4, y: 60.9, ver: "v2.0", years: "2015–2017",
      dates: "Apr 2015 – May 2017 · Chennai, India", org: "KPIT Technologies · Ford programs",
      role: "Software Engineer, Lighting Systems",
      summary: "Verified exterior lighting software for Ford programs for the US market.",
      bullets: ["Validated exterior lighting functions", "Built reusable automation libraries"],
      tools: ["Functional validation", "Automation libraries"],
      impact: "Reusable automation libraries for lighting validation." },
    { area: "HVAC", label: "HVAC and climate", x: 33, y: 48.6, ver: "v3.0", years: "2017–2020",
      dates: "May 2017 – Jun 2020 · Pune, India and on-site in Germany", org: "BHTC · HVAC programs",
      role: "Senior Software Engineer, Verification and Diagnostics",
      summary: "Validated HVAC ECUs and their diagnostics for BMW, Opel and Bentley programs, including on-site work in Germany.",
      bullets: ["HVAC ECU validation and diagnostics", "Programs for BMW, Opel and Bentley", "Real vehicle validation on-site in Germany"],
      tools: ["UDS", "DTCs", "CANoe", "CAN / CAPL"],
      impact: "HVAC diagnostics delivered across three OEM brands." },
    { area: "EPS", label: "Steering (EPS)", x: 82, y: 43.4, ver: "v4.0", years: "2020–2021",
      dates: "Jun 2020 – Mar 2021 · Bengaluru, India", org: "BlueBinaries Engineering · client Nexteer Automotive",
      role: "Senior Test Manager, EPS Systems",
      summary: "Led validation of electric power steering for Nexteer Automotive.",
      bullets: ["Led electric power steering validation", "Automated regression testing"],
      tools: ["EPS validation", "Regression automation"],
      impact: "Automated regression testing for EPS releases." },
    { area: "Body", label: "Body electronics", x: 77.7, y: 55.7, ver: "v5.0", years: "2021–2022",
      dates: "Jul 2021 – Nov 2022 · Pune, India", org: "Hinduja Tech · client Brose India",
      role: "Test Coordinator, Body Electronics",
      summary: "Coordinated validation of body electronics for Brose.",
      bullets: ["Power operated tailgate validation", "Electronic power window validation"],
      tools: ["Test coordination", "Requirements traceability"],
      impact: "Tailgate and power window validation coordinated end to end." },
    { area: "HIL", label: "Brakes and chassis", x: 63.6, y: 71.2, ver: "v6.0", years: "2022–2023",
      dates: "Nov 2022 – Oct 2023 · Hyderabad, India", org: "BlueBinaries Engineering · client ZF TCI",
      role: "Technical Lead, HIL and Active Safety",
      summary: "Back to HIL at lead level: delivered HIL environments for braking and chassis control at ZF.",
      bullets: ["Delivered HIL environments for braking and chassis control", "Active safety validation"],
      tools: ["dSPACE SCALEXIO", "ModelDesk", "AutomationDesk"],
      impact: "HIL benches delivered for braking and chassis control." },
    { area: "OTA", label: "Connected vehicle / OTA", x: 93.2, y: 20.7, ver: "v7.0", years: "2023–now",
      dates: "Oct 2023 – present · Tokyo, Japan", org: "KPIT Technologies · client Honda R&D",
      role: "Senior Test Leader, Connected Vehicle OTA",
      summary: "I lead OTA, SOTA and FOTA validation for connected vehicle platforms, supporting Honda R&D in Japan.",
      bullets: ["Lead OTA and SOTA/FOTA validation programs", "Test automation and requirements-driven testing", "Reporting automation for connected vehicle release trains"],
      tools: ["Python automation", "CI/CD validation", "Automotive Ethernet", "UDS"],
      impact: "1,000+ OTA cycles reviewed per day · reporting cut from 4 hours to 45 minutes · 70% of manual work automated.",
      current: true }
  ];

  var TOOLS = [
    { name: "ARG: Automated Report Generation", url: "https://github.com/KavikondalaManoj/ARG-Automated_Report_Generation-",
      problem: "Validation results were assembled into reports by hand.",
      what: "Extracts, aggregates and reports validation results automatically.",
      result: "Report turnaround cut from 4 hours to 45 minutes (current program).", measured: true, tech: ["Python", "Reporting"] },
    { name: "Report Generating Tool", url: "https://github.com/KavikondalaManoj/Report-Generating-Tool",
      problem: "Engineering reports took hours of manual analysis.",
      what: "Generates engineering reports from validation data.",
      result: "Part of the 4 hours to 45 minutes reporting pipeline.", measured: true, tech: ["Python", "Automation"] },
    { name: "BLF Time Extractor", url: "https://github.com/KavikondalaManoj",
      problem: "Event timestamps were hard to find in Vector BLF bus logs.",
      what: "Extracts and analyses timestamps from BLF log files.",
      result: "Speeds up log triage.", measured: false, tech: ["Python", "CAN logs"] },
    { name: "DriveWidget", url: "https://github.com/KavikondalaManoj/DriveWidget",
      problem: "Drive space across local and network drives was hard to see.",
      what: "PyQt6 desktop app that monitors drives in real time.",
      result: "Storage status visible at a glance.", measured: false, tech: ["PyQt6", "Desktop"] },
    { name: "PDF Tools", url: "https://github.com/KavikondalaManoj/PDF-Tools",
      problem: "Engineering documents needed repetitive PDF handling.",
      what: "PDF automation utilities for documentation workflows.",
      result: "Repeatable document processing.", measured: false, tech: ["Python", "Documents"] },
    { name: "Quick Launcher Panel", url: "https://github.com/KavikondalaManoj/Quick_Launcher_Panel",
      problem: "Common engineering applications took many clicks to open.",
      what: "One panel that opens common tools in one click.",
      result: "Simpler daily start-up.", measured: false, tech: ["Python", "Productivity"] }
  ];

  var SKILLS = [
    ["Validation", ["OTA validation", "SOTA / FOTA", "HIL commissioning", "Diagnostics verification", "ADAS / active safety", "Requirements traceability"]],
    ["Test tools", ["dSPACE SCALEXIO", "AutomationDesk", "ModelDesk", "CANoe", "CANape"]],
    ["Protocols", ["CAN / CAPL", "UDS (ISO 14229)", "DTCs", "Automotive Ethernet"]],
    ["Automation", ["Python", "CI/CD validation", "PyQt6", "Git"]],
    ["Process and quality", ["ASPICE", "ISTQB practices", "Lean Six Sigma", "Scrum"]],
    ["Emerging", ["Generative AI", "Agentic AI"]]
  ];

  var CERTS = [["ISTQB Certified Tester Foundation Level (CTFL)", "ISTQB"], ["Scrum Master Certified", ""], ["Lean Six Sigma Foundations", ""]];
  var COURSES = [["Automotive Over-the-Air Updates", "Udemy"], ["Generative AI Practitioner", "KPIT Academy"], ["Agentic AI Practitioner", "KPIT Academy"], ["Generative AI for Data Analytics", "Udemy"]];

  var BLF_LINES = [
    "[0.000]  CAN 0x18DAF110  UDS 0x22  ReadDataByIdentifier",
    "[0.412]  CAN 0x18DA10F1  UDS 0x62  Positive response",
    "[1.208]  CAN 0x18DAF110  UDS 0x19  ReadDTCInformation",
    "[1.640]  CAN 0x18DA10F1  DTC status confirmed",
    "",
    "Scan complete: 4 events, timestamps extracted ✓"
  ];

  /* ---------------------------------------------------------------- helpers */
  function $(s) { return document.querySelector(s); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function setText(sel, t) { var e = $(sel); if (e) e.textContent = t; }
  function setHTML(sel, h) { var e = $(sel); if (e) e.innerHTML = h; }
  var reduced = false;
  try { reduced = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  /* ---------------------------------------------------------------- career */
  var cur = ROLES.length - 1, timer = null, tourStart = 0, TOUR_MS = 4200;

  function renderRoles() {
    var tabs = $("#roles"), marks = $("#markers");
    if (!tabs || !marks) return;
    tabs.innerHTML = ROLES.map(function (r, i) {
      return '<button type="button" role="tab" id="tab-' + i + '" aria-controls="panel" data-i="' + i + '">' +
        '<span class="t-ver mono">' + r.ver + "</span>" +
        '<span class="t-area">' + esc(r.label) + "</span>" +
        '<span class="t-years">' + esc(r.years) + "</span></button>";
    }).join("");
    marks.innerHTML = ROLES.map(function (r, i) {
      var side = r.x > 70 ? " left" : "";
      return '<button type="button" class="marker' + side + '" data-i="' + i + '" style="left:' + r.x + "%;top:" + r.y + '%"' +
        ' aria-label="' + esc(r.label + ", " + r.ver + ", " + r.years) + '">' +
        '<span class="m-dot" aria-hidden="true">' + (i + 1) + '</span><span class="m-label" aria-hidden="true">' + esc(r.label) + "</span></button>";
    }).join("");
    Array.prototype.forEach.call(document.querySelectorAll("#roles button, #markers button"), function (b) {
      b.addEventListener("click", function () { stopTour(); select(+b.getAttribute("data-i"), true); });
    });
    tabs.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault(); stopTour();
        select(cur + (e.key === "ArrowRight" ? 1 : -1), true, true);
      } else if (e.key === "Home" || e.key === "End") {
        e.preventDefault(); stopTour(); select(e.key === "Home" ? 0 : ROLES.length - 1, true, true);
      }
    });
  }

  function select(i, user, focusTab) {
    cur = (i + ROLES.length) % ROLES.length;
    var r = ROLES[cur];
    Array.prototype.forEach.call(document.querySelectorAll("#roles button"), function (b, k) {
      var on = k === cur;
      b.classList.toggle("on", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
      if (on && focusTab) b.focus();
      if (on && user && b.scrollIntoView && window.innerWidth < 900) b.scrollIntoView({ block: "nearest", inline: "center", behavior: reduced ? "auto" : "smooth" });
    });
    Array.prototype.forEach.call(document.querySelectorAll("#markers .marker"), function (m, k) {
      m.classList.toggle("on", k === cur);
    });
    var panel = $("#panel");
    if (panel) { panel.setAttribute("aria-labelledby", "tab-" + cur); panel.classList.remove("swap"); void panel.offsetWidth; panel.classList.add("swap"); }
    setText("#p-area", r.label);
    setText("#p-step", r.ver + " · " + (cur + 1) + " of " + ROLES.length);
    setHTML("#p-role", esc(r.role) + (r.current ? ' <span class="now">Current</span>' : ""));
    setText("#p-org", r.org);
    setText("#p-dates", r.dates);
    setText("#p-summary", r.summary);
    setHTML("#p-bullets", r.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join(""));
    setHTML("#p-tools", r.tools.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join(""));
    setHTML("#p-impact", "<strong>Outcome</strong> " + esc(r.impact));
  }

  function tourTick() {
    var bar = $("#tour-bar");
    if (!timer) return;
    var p = Math.min(1, (Date.now() - tourStart) / TOUR_MS);
    if (bar) bar.style.width = (p * 100) + "%";
    if (p >= 1) {
      if (cur >= ROLES.length - 1) { stopTour(); return; }
      select(cur + 1); tourStart = Date.now();
    }
    timer = requestAnimationFrame(tourTick);
  }
  function startTour() {
    var b = $("#tour");
    select(0); tourStart = Date.now();
    if (b) { b.textContent = "■ Stop tour"; b.setAttribute("aria-pressed", "true"); }
    timer = requestAnimationFrame(tourTick);
  }
  function stopTour() {
    var b = $("#tour"), bar = $("#tour-bar");
    if (timer) cancelAnimationFrame(timer);
    timer = null;
    if (bar) bar.style.width = "0";
    if (b) { b.textContent = "▶ Play tour"; b.setAttribute("aria-pressed", "false"); }
  }

  /* --------------------------------------------------------------- sections */
  function renderTools() {
    setHTML("#tool-grid", TOOLS.map(function (t) {
      return '<article class="tool"><h3>' + esc(t.name) + "</h3>" +
        '<p><span class="k">Problem</span>' + esc(t.problem) + "</p>" +
        '<p><span class="k">What it does</span>' + esc(t.what) + "</p>" +
        '<p class="res' + (t.measured ? " measured" : "") + '"><span class="k">' + (t.measured ? "Measured result" : "Benefit") + "</span>" + esc(t.result) + "</p>" +
        '<div class="tool-foot"><div class="chips">' + t.tech.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</div>" +
        '<a href="' + t.url + '" target="_blank" rel="noopener" aria-label="' + esc(t.name) + ' on GitHub">GitHub ↗</a></div></article>';
    }).join(""));
  }
  function renderSkills() {
    setHTML("#skill-grid", SKILLS.map(function (g) {
      return '<div class="skill-group"><h3>' + esc(g[0]) + '</h3><div class="chips">' +
        g[1].map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("") + "</div></div>";
    }).join(""));
  }
  function renderCreds() {
    function li(c, kind) {
      return '<li><span class="cred-ico ' + kind + '" aria-hidden="true">' + (kind === "cert" ? "✓" : "◆") + "</span><span>" + esc(c[0]) +
        (c[1] ? "<small>" + esc(c[1]) + "</small>" : "") + "</span></li>";
    }
    setHTML("#cert-list", CERTS.map(function (c) { return li(c, "cert"); }).join(""));
    setHTML("#course-list", COURSES.map(function (c) { return li(c, "course"); }).join(""));
  }

  function blfDemo() {
    var out = $("#blf-out"), btn = $("#blf-btn");
    if (!out || !btn) return;
    btn.disabled = true; out.textContent = "";
    var i = 0;
    (function step() {
      out.textContent += (i ? "\n" : "") + BLF_LINES[i];
      i++;
      if (i < BLF_LINES.length) setTimeout(step, reduced ? 0 : 280);
      else { btn.disabled = false; btn.textContent = "↻ Run again"; }
    })();
  }

  /* -------------------------------------------------------------- page bits */
  function revealOnScroll() {
    var items = document.querySelectorAll(".sec-head, .icard, .tool, .skill-group, .cred-col, .article, .facts, .about-copy");
    if (reduced || !("IntersectionObserver" in window)) return;
    Array.prototype.forEach.call(items, function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
  }
  function navShadow() {
    var nav = $("#nav");
    if (!nav) return;
    var f = function () { nav.classList.toggle("scrolled", window.scrollY > 8); };
    addEventListener("scroll", f, { passive: true }); f();
  }


  function themeToggle() {
    var b = $("#theme-toggle"), root = document.documentElement, meta = document.querySelector('meta[name="theme-color"]');
    if (!b) return;
    function apply(t, save) {
      root.setAttribute("data-theme", t);
      var light = t === "light";
      b.setAttribute("aria-pressed", light ? "true" : "false");
      b.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
      if (meta) meta.setAttribute("content", light ? "#faf7f2" : "#080706");
      if (save) { try { localStorage.setItem("mk-theme", t); } catch (e) {} }
    }
    apply(root.getAttribute("data-theme") === "light" ? "light" : "dark", false);
    b.addEventListener("click", function () { apply(root.getAttribute("data-theme") === "light" ? "dark" : "light", true); });
  }


  /* Play the tour once, the first time the career section comes into view. Any click stops it. */
  function autoTour() {
    var sec = $("#career");
    if (!sec || reduced || !("IntersectionObserver" in window)) return;
    var done = false;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && !done) { done = true; io.disconnect(); if (!timer) startTour(); }
      });
    }, { threshold: 0.45 });
    io.observe(sec);
  }

  function init() {
    renderRoles(); select(cur);
    renderTools(); renderSkills(); renderCreds();
    var p = $("#prev"), n = $("#next"), t = $("#tour"), b = $("#blf-btn"), y = $("#yr");
    if (p) p.addEventListener("click", function () { stopTour(); select(cur - 1, true); });
    if (n) n.addEventListener("click", function () { stopTour(); select(cur + 1, true); });
    if (t) t.addEventListener("click", function () { if (timer) stopTour(); else startTour(); });
    if (b) b.addEventListener("click", blfDemo);
    if (y) y.textContent = new Date().getFullYear();
    revealOnScroll(); navShadow(); themeToggle(); autoTour();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
