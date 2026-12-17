/* Anime Buddy Garage preview. Facts from live site data. Buddy robot style from approved artwork. */
const ROLES=[
{badge:"HIL",color:"#0284c7",x:40,y:72,ver:"v1.0",dates:{en:"Mar 2013 to Apr 2015 · Bengaluru, India",ja:"2013年3月から2015年4月 · インド、ベンガルール"},org:{en:"Techwagon",ja:"Techwagon"},role:{en:"Test Engineer, HIL and Active Safety",ja:"テストエンジニア、HILとアクティブセーフティ"},buddy:{en:"This is where Manoj started. In this tenure he worked on HIL testing foundations and braking and active safety validation. Look at the front wheel and brake area.",ja:"ここがマノジの出発点です。この期間はHILテストの基礎と、ブレーキおよびアクティブセーフティの検証を担当しました。前輪とブレーキ周辺を見てください。"},bullets:{en:["HIL testing foundations","Validated braking and active safety functions"],ja:["HILテストの基礎","ブレーキとアクティブセーフティ機能の検証"]},impact:{en:"Evidence: foundation role for later HIL leadership, no measured saving claimed.",ja:"根拠: 後のHILリーダーシップにつながる基礎ロールです。測定した削減効果は主張しません。"},tools:["HIL testing","Active safety"]},
{badge:"LIGHTING",color:"#f59e0b",x:14,y:60,ver:"v2.0",dates:{en:"Apr 2015 to May 2017 · Chennai, India",ja:"2015年4月から2017年5月 · インド、チェンナイ"},org:{en:"KPIT Technologies, Ford programs",ja:"KPIT Technologies、Fordプログラム"},role:{en:"Software Verification Engineer, Exterior Lighting",ja:"ソフトウェア検証エンジニア、外装ライティング"},buddy:{en:"Next stop, lighting. Manoj validated exterior lighting functions for Ford programs and built reusable automation libraries. The headlamps are his work area here.",ja:"次はライティングです。マノジはFordプログラムで外装ライティング機能を検証し、再利用可能な自動化ライブラリを構築しました。ヘッドランプが担当領域です。"},bullets:{en:["Validated exterior lighting functions","Built reusable automation libraries"],ja:["外装ライティング機能の検証","再利用可能な自動化ライブラリの構築"]},impact:{en:"Evidence: reusable automation libraries created for lighting validation.",ja:"根拠: ライティング検証向けに再利用可能な自動化ライブラリを作成しました。"},tools:["Functional validation","Automation libraries"]},
{badge:"HVAC",color:"#06b6d4",x:23,y:50,ver:"v3.0",dates:{en:"May 2017 to Jun 2020 · Pune, India and Germany",ja:"2017年5月から2020年6月 · インド、プネーとドイツ"},org:{en:"BHTC, HVAC Diagnostics",ja:"BHTC、HVAC診断"},role:{en:"Verification and Diagnostics Engineer",ja:"検証・診断エンジニア"},buddy:{en:"Now climate control. At BHTC, Manoj validated HVAC ECUs and diagnostics for BMW, Opel and Bentley programs, using UDS, DTCs and CANoe.",ja:"次は空調です。BHTCでマノジはBMW、Opel、Bentleyプログラム向けにHVAC ECUと診断を検証しました。UDS、DTC、CANoeを使用しました。"},bullets:{en:["HVAC ECU validation and diagnostics","Programs for BMW, Opel and Bentley"],ja:["HVAC ECUの検証と診断","BMW、Opel、Bentley向けプログラム"]},impact:{en:"Evidence: HVAC diagnostics delivered across BMW, Opel and Bentley programs.",ja:"根拠: BMW、Opel、BentleyプログラムでHVAC診断を担当しました。"},tools:["UDS","DTCs","CANoe","CAN / CAPL"]},
{badge:"EPS",color:"#8b5cf6",x:53,y:46,ver:"v4.0",dates:{en:"Jun 2020 to Mar 2021 · Bengaluru, India",ja:"2020年6月から2021年3月 · インド、ベンガルール"},org:{en:"BlueBinaries, client Nexteer",ja:"BlueBinaries、クライアントNexteer"},role:{en:"Senior Test Manager, EPS Steering",ja:"シニアテストマネージャー、EPSステアリング"},buddy:{en:"Steering time. Manoj led Electric Power Steering validation for Nexteer and automated regression testing. Follow the steering column.",ja:"ステアリングの担当です。マノジはNexteer向け電動パワーステアリング検証をリードし、回帰テストを自動化しました。ステアリングコラムを見てください。"},bullets:{en:["Led Electric Power Steering validation","Automated regression testing"],ja:["電動パワーステアリング検証のリード","回帰テストの自動化"]},impact:{en:"Evidence: EPS validation led, with automated regression testing.",ja:"根拠: EPS検証をリードし、回帰テストを自動化しました。"},tools:["EPS validation","Regression automation"]},
{badge:"BODY",color:"#ec4899",x:68,y:60,ver:"v5.0",dates:{en:"Jul 2021 to Nov 2022 · Pune, India",ja:"2021年7月から2022年11月 · インド、プネー"},org:{en:"Hinduja Tech, client Brose",ja:"Hinduja Tech、クライアントBrose"},role:{en:"Test Coordinator, Body Control",ja:"テストコーディネーター、ボディコントロール"},buddy:{en:"Body electronics next. Manoj managed validation of the power operated tailgate and electronic power window for Brose. Doors and tailgate are the work area.",ja:"次はボディエレクトロニクスです。マノジはBrose向けに電動テールゲートと電動パワーウィンドウの検証を管理しました。ドアとテールゲートが担当領域です。"},bullets:{en:["Managed power operated tailgate validation","Managed electronic power window validation"],ja:["電動テールゲート検証の管理","電動パワーウィンドウ検証の管理"]},impact:{en:"Evidence: tailgate and power window validation managed for Brose.",ja:"根拠: Brose向けテールゲートとパワーウィンドウ検証を管理しました。"},tools:["Body control","Validation management"]},
{badge:"HIL",color:"#ef4444",x:84,y:68,ver:"v6.0",dates:{en:"Nov 2022 to Oct 2023 · Hyderabad, India",ja:"2022年11月から2023年10月 · インド、ハイデラバード"},org:{en:"BlueBinaries, client ZF TCI",ja:"BlueBinaries、クライアントZF TCI"},role:{en:"Technical Lead, HIL and Active Safety",ja:"テクニカルリード、HILとアクティブセーフティ"},buddy:{en:"Back to HIL, at lead level. Manoj delivered HIL environments for braking and chassis control at ZF, with dSPACE SCALEXIO, ModelDesk and AutomationDesk.",ja:"リードレベルでHILに戻ります。マノジはZFでブレーキとシャシー制御向けHIL環境を構築しました。dSPACE SCALEXIO、ModelDesk、AutomationDeskを使用しました。"},bullets:{en:["Delivered HIL environments for braking and chassis control","Active safety validation"],ja:["ブレーキとシャシー制御向けHIL環境の構築","アクティブセーフティ検証"]},impact:{en:"Evidence: HIL environments delivered for braking and chassis control.",ja:"根拠: ブレーキとシャシー制御向けHIL環境を構築しました。"},tools:["dSPACE SCALEXIO","ModelDesk","AutomationDesk"]},
{badge:"OTA",color:"#12d6a0",x:61,y:27,ver:"v7.0",dates:{en:"Oct 2023 to present · Japan",ja:"2023年10月から現在 · 日本"},org:{en:"KPIT Technologies, client Honda R&D",ja:"KPIT Technologies、クライアントHonda R&D"},role:{en:"Senior Test Leader, Connected Vehicle OTA",ja:"シニアテストリーダー、コネクテッドカーOTA"},buddy:{en:"Current tenure, and my favourite. Manoj leads OTA and SOTA/FOTA validation at KPIT, supporting client Honda R&D in Japan. The roof antenna is where updates arrive.",ja:"現在の在籍期間で、私のお気に入りです。マノジはKPITでOTAおよびSOTA/FOTA検証をリードし、日本でクライアントのHonda R&Dを支援しています。ルーフアンテナにアップデートが届きます。"},bullets:{en:["Leads OTA and SOTA/FOTA validation programs","Test automation and requirements driven testing","Reporting automation for connected vehicle release trains"],ja:["OTAおよびSOTA/FOTA検証プログラムのリード","テスト自動化と要求ベーステスト","コネクテッドカーのリリーストレイン向けレポート自動化"]},impact:{en:"Current program evidence: 1,000+ OTA cycles reviewed daily, reporting 4 hours to 45 minutes, 70% manual work automated.",ja:"現在のプログラムの根拠: 1日に1,000以上のOTAサイクルを確認、レポートは4時間から45分へ、手作業の70%を自動化。"},tools:["Python automation","CI/CD validation","Automotive Ethernet","UDS"]}
];
const TOOLS=[
{name:"ARG: Automated Report Generation",color:"#7c3aed",url:"https://github.com/KavikondalaManoj/ARG-Automated_Report_Generation-",en:["Manual report building ate engineering time.","Extracts, aggregates and reports validation results at scale.","Result: report turnaround 4 hours to 45 minutes, current program."],ja:["手作業のレポート作成がエンジニアリング時間を圧迫していました。","検証結果を大規模に抽出、集計、レポート化します。","結果: レポート作成時間が4時間から45分へ、現在のプログラム。"],tech:["Python","Reporting"]},
{name:"Report Generating Tool",color:"#0284c7",url:"https://github.com/KavikondalaManoj/Report-Generating-Tool",en:["Engineering reports needed repeatable generation.","Automates engineering report generation from validation data.","Result: part of the 4 hours to 45 minutes reporting pipeline."],ja:["エンジニアリングレポートの再現可能な生成が必要でした。","検証データからレポート生成を自動化します。","結果: 4時間から45分へのレポートパイプラインの一部です。"],tech:["Python","Automation"]},
{name:"BLF Time Extractor",color:"#ea580c",url:"https://github.com/KavikondalaManoj",en:["Vector BLF bus logs hide useful timestamps.","Extracts and analyses timestamps from BLF log files.","Result: faster log triage, no measured saving claimed."],ja:["Vector BLFバスログの有用なタイムスタンプが見えにくい課題がありました。","BLFログファイルからタイムスタンプを抽出、分析します。","結果: ログの切り分けが高速化、測定した削減効果は主張しません。"],tech:["Python","CAN logs"]},
{name:"DriveWidget",color:"#0d9488",url:"https://github.com/KavikondalaManoj/DriveWidget",en:["Drive space checks were scattered.","PyQt6 desktop app monitoring local and network drives in real time.","Result: one glance storage visibility."],ja:["ドライブ容量の確認が分散していました。","ローカルとネットワークドライブをリアルタイム監視するPyQt6デスクトップアプリです。","結果: 一目で容量を確認できます。"],tech:["PyQt6","Desktop"]},
{name:"PDF Tools",color:"#db2777",url:"https://github.com/KavikondalaManoj/PDF-Tools",en:["Engineering documents needed repeatable PDF handling.","PDF automation utilities for documentation workflows.","Result: repeatable document processing."],ja:["エンジニアリング文書に再現可能なPDF処理が必要でした。","文書ワークフロー向けPDF自動化ユーティリティです。","結果: 再現可能な文書処理を実現します。"],tech:["Python","Docs"]},
{name:"Quick Launcher Panel",color:"#65a30d",url:"https://github.com/KavikondalaManoj/Quick_Launcher_Panel",en:["Common engineering apps took many clicks to open.","One panel launching common applications in one click.","Result: simpler daily startup."],ja:["よく使うエンジニアリングアプリの起動に多くのクリックが必要でした。","よく使うアプリをワンクリックで起動するパネルです。","結果: 日々の起動がシンプルになります。"],tech:["Productivity","Desktop"]}
];
const SKILLS={
Core:["OTA validation","SOTA / FOTA","HIL commissioning","Diagnostics verification","ADAS / Active safety","Requirements traceability"],
Tools:["dSPACE SCALEXIO","AutomationDesk","ModelDesk","CANoe","CANape"],
Protocols:["CAN / CAPL","UDS","DTCs","Automotive Ethernet"],
Automation:["Python","CI/CD validation","PyQt6","Git"],
Process:["ASPICE","ISTQB practices","Lean Six Sigma","Scrum"],
Emerging:["Generative AI","Agentic AI"]};
const SKILL_JA={Core:"コア",Tools:"ツール",Protocols:"プロトコル",Automation:"自動化",Process:"プロセス",Emerging:"新技術"};
const CERTS=[["ISTQB Certified Tester (CTFL)",""],["Scrum Master Certified",""],["Lean Six Sigma Foundations",""]];
const COURSES=[["Automotive OTA","Udemy"],["Generative AI Practitioner","KPIT Academy"],["Agentic AI Practitioner","KPIT Academy"],["Generative AI for Data Analytics","Udemy"]];
let lang="en",cur=6,timer=null;
const $=s=>document.querySelector(s);
function renderBadges(){
 $("#badges").innerHTML=ROLES.map((r,i)=>`<button type="button" data-i="${i}" style="--c:${r.color}" class="${i===cur?"on":""}" aria-pressed="${i===cur}">${r.badge} · ${r.ver}</button>`).join("");
 $("#labels").innerHTML=ROLES.map((r,i)=>`<button type="button" data-i="${i}" class="label ${i===cur?"on":""}" style="--c:${r.color};left:${r.x}%;top:${r.y}%" aria-label="${r.badge} ${r.ver}">${r.badge}</button>`).join("");
 document.querySelectorAll("#badges button,#labels button").forEach(b=>b.onclick=()=>select(+b.dataset.i));
}
function select(i){
 cur=(i+ROLES.length)%ROLES.length;const r=ROLES[cur];
 renderBadges();
 $("#buddy-badge").textContent=r.badge;$("#buddy-badge").style.setProperty("--c",r.color);
 $("#hub-version").textContent=r.ver;
 $("#hub-work").textContent=r.role[lang].split(",").slice(1).join(",").trim()||r.badge;
 $("#buddy-text").textContent=r.buddy[lang];
 $("#hub-dates").textContent=r.dates[lang];
 $("#hub-org").textContent=r.org[lang];
 $("#hub-role").textContent=r.role[lang];
 $("#hub-bullets").innerHTML=r.bullets[lang].map(b=>`<li>${b}</li>`).join("");
 $("#hub-tools").innerHTML=r.tools.map(t=>`<span>${t}</span>`).join("");
 $("#hub-impact").textContent=r.impact[lang];
 document.documentElement.style.setProperty("--hub-c",r.color);
}
function renderTools(){
 $("#tool-grid").innerHTML=TOOLS.map(t=>`<article class="tool" style="--c:${t.color}"><h3>${t.name}</h3>${t[lang].map(p=>`<p>${p}</p>`).join("")}<div class="chips">${t.tech.map(x=>`<span style="background:#eef6ff;color:#10233f">${x}</span>`).join("")}</div><p><a href="${t.url}" target="_blank" rel="noopener">GitHub ↗</a></p></article>`).join("");
}
let skillGroup="Core";
function renderSkills(){
 $("#skill-filters").innerHTML=Object.keys(SKILLS).map(g=>`<button type="button" data-g="${g}" class="${g===skillGroup?"on":""}">${lang==="ja"?SKILL_JA[g]:g}</button>`).join("");
 document.querySelectorAll("#skill-filters button").forEach(b=>b.onclick=()=>{skillGroup=b.dataset.g;renderSkills();});
 $("#term").innerHTML=SKILLS[skillGroup].map(s=>`<div>${s}</div>`).join("");
}
function renderCreds(){
 $("#cert-list").innerHTML=CERTS.map(c=>`<li>${c[0]}${c[1]?`<small>${c[1]}</small>`:""}</li>`).join("");
 $("#course-list").innerHTML=COURSES.map(c=>`<li>${c[0]}<small>${c[1]}</small></li>`).join("");
}
function setLang(l){
 lang=l;document.documentElement.lang=l==="ja"?"ja":"en";
 document.querySelectorAll("[data-en]").forEach(el=>{el.innerHTML=el.dataset[l];});
 $("#lang-en").classList.toggle("on",l==="en");$("#lang-ja").classList.toggle("on",l==="ja");
 select(cur);renderTools();renderSkills();renderCreds();
}
$("#lang-en").onclick=()=>setLang("en");$("#lang-ja").onclick=()=>setLang("ja");
$("#prev").onclick=()=>select(cur-1);$("#next").onclick=()=>select(cur+1);
$("#tour").onclick=e=>{
 if(timer){clearInterval(timer);timer=null;e.target.textContent=lang==="ja"?"▶ バディ・ツアー":"▶ Buddy tour";return;}
 e.target.textContent=lang==="ja"?"■ 停止":"■ Stop";
 select(0);timer=setInterval(()=>{if(cur>=6){clearInterval(timer);timer=null;e.target.textContent=lang==="ja"?"▶ バディ・ツアー":"▶ Buddy tour";}else select(cur+1);},2600);
};
$("#blf-btn").onclick=()=>{
 const lines=["[0.000] CAN 0x18DAF110  UDS 0x22 ReadData"," [0.412] CAN 0x18DA10F1  UDS 0x62 PositiveResponse"," [1.208] CAN 0x18DAF110  UDS 0x19 ReadDTC"," [1.640] CAN 0x18DA10F1  DTC status confirmed","SCAN COMPLETE: timestamps extracted, PASS"];
 $("#blf-out").textContent=lines.join("\n");
};
$("#ignition").onclick=()=>{location.href="mailto:hello@manojkavikondala.com";};
setLang("en");
