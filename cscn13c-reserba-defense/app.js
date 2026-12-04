/* ReserBa Defense Reviewer. Plain JS, no build step. Progress is saved on the device (localStorage). */
(function(){
"use strict";
const KEY="reserba-defense-reviewer-v1";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const main=$("#main");

/* ---------- saved state ---------- */
let S={theme:"dark",recall:false,done:{},q:{},cards:{},qa:{},exams:[],last:{},box:{},opt:{},lists:{},order:{}};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){}
["box","opt","lists","order","last","done","q","cards","qa"].forEach(k=>{if(!S[k]||typeof S[k]!=="object")S[k]={}});if(!Array.isArray(S.exams))S.exams=[];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

/* ---------- questions pool ---------- */
const TY={mc:"Multiple choice",tf:"True or false",id:"Identification",fb:"Fill in the blank"};
const POOL=[];
D.MC.forEach((r,i)=>POOL.push({id:"mc"+i,ty:"mc",t:r[0],q:r[1],a:r[2],w:r[3],clue:r[4],ex:r[5]}));
D.TF.forEach((r,i)=>POOL.push({id:"tf"+i,ty:"tf",t:r[0],q:r[1],a:!!r[2],clue:r[3],ex:r[4]}));
D.ID.forEach((r,i)=>POOL.push({id:"id"+i,ty:"id",t:r[0],q:r[1],a:r[2],clue:r[3],ex:r[4]}));
D.FB.forEach((r,i)=>POOL.push({id:"fb"+i,ty:"fb",t:r[0],q:r[1],a:r[2],clue:r[3],ex:r[4]}));
const byId={};POOL.forEach(p=>byId[p.id]=p);

const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>String(s).toLowerCase().replace(/[’']/g,"").replace(/[^a-z0-9.%+≤_<>=σ×÷ -]/g," ").replace(/\s+/g," ").trim();
const matches=(input,ans)=>{const n=norm(input);if(!n)return false;return ans.split("|").some(a=>{const x=norm(a);return n===x||(x.length>=3&&n.includes(x)&&n.length<=x.length+14)})};

/* ---------- helpers ---------- */
const topicName=k=>D.TOPICS[k]?D.TOPICS[k].s:((D.XTOPIC&&D.XTOPIC[k])||k);
const pct=(a,b)=>b?Math.round(100*a/b):0;
const stats=()=>{let seen=0,right=0,miss=0;POOL.forEach(p=>{const r=S.q[p.id];if(r){seen++;if(r.last)right++;else miss++}});return{seen,right,miss,total:POOL.length}};
const setTitle=(t,s)=>{$("#ttl").innerHTML=esc(t)+(s?"<small>"+esc(s)+"</small>":"")};
const go=h=>{location.hash=h};
function applyTheme(){document.documentElement.classList.toggle("light",S.theme==="light");$("#theme").textContent=S.theme==="light"?"☀️":"🌙";document.querySelector('meta[name=theme-color]').content=S.theme==="light"?"#f4f8f6":"#0b1210";document.body.classList.toggle("recall",!!S.recall);$("#recall").classList.toggle("on",!!S.recall)}
$("#theme").onclick=()=>{S.theme=S.theme==="light"?"dark":"light";save();applyTheme()};
$("#recall").onclick=()=>{S.recall=!S.recall;save();applyTheme()};
document.addEventListener("click",e=>{
  if(!S.recall)return;
  const b=e.target.closest(".body b");if(b&&!b.closest(".must")){b.classList.toggle("rv");return}
  const m=e.target.closest(".must");if(m)m.classList.toggle("rv")});

const TABS=[["#/","🏠","Home"],["#/learn","📖","Learn"],["#/visuals","🖼️","Visuals"],["#/drill","🎯","Drill"],["#/def","🎤","Defense"]];
function drawTabs(r){const on=/^\/(learn|cheat|gloss|search|ready)/.test(r)?"#/learn":r.startsWith("/visuals")||r.startsWith("/figs")||r.startsWith("/tables")||r.startsWith("/charts")||r.startsWith("/fig/")?"#/visuals":/^\/(drill|quiz|cards|practice|recall|timeline)/.test(r)?"#/drill":/^\/(def|sim|checker)/.test(r)?"#/def":"#/";
  $("#tabs").innerHTML=TABS.map(t=>`<a href="${t[0]}" class="${t[0]===on?"on":""}"><b>${t[1]}</b>${t[2]}</a>`).join("")}

/* ---------- router ---------- */
let QZ=null;
const R={ext:{},S,save,POOL,byId,$,$$,esc,main,setTitle,go,shuffle,matches,norm,pct,topicName,TY,stats,home:()=>home(),startQuiz:(l,o)=>startQuiz(l,o),tblHtml,figBlock,mins:null};
window.R=R;R.qz=()=>QZ;
function route(){
  const r=(location.hash||"#/").slice(1)||"/";const p=r.split("/").filter(Boolean);
  drawTabs(r);window.scrollTo(0,0);
  const [a,b]=p;
  if(a&&R.ext[a])return R.ext[a](p,r);
  if(!a)return home();
  if(a==="learn")return b?lesson(b):learn();
  if(a==="visuals")return visuals();
  if(a==="figs")return figs();
  if(a==="fig")return figOne(+b);
  if(a==="tables")return tables();
  if(a==="charts")return charts();
  if(a==="drill")return drill();
  if(a==="cards")return cards(b||"gl");
  if(a==="quiz")return b==="run"?quizRun():b==="end"?quizEnd():quizBuild();
  if(a==="def")return b==="slides"?slides():b==="qa"?qaBank():b==="panel"?panel():b==="slide"?slideOne(+p[2]):defHub();
  if(a==="sim")return sim();
  home();
}
addEventListener("hashchange",route);

/* ---------- HOME ---------- */
function home(){
  setTitle("ReserBa Defense","Know the paper and the system");
  const st=stats(),lt=Object.keys(D.LESSONS).length,ld=Object.keys(S.done).filter(k=>S.done[k]).length;
  const cardsKnown=Object.keys(S.cards).filter(k=>S.cards[k]).length;
  const qaOk=Object.keys(S.qa).filter(k=>S.qa[k]===1).length;
  main.innerHTML=`
  <div class="card"><h1>Defense-ready, step by step</h1>
  <p class="mut">Everything from the paper (92 pages), the defense deck and the system, in one place. Works offline once opened.</p>
  <div class="small">Lessons read <b>${ld}/${lt}</b></div><div class="bar"><i style="width:${pct(ld,lt)}%"></i></div>
  <div class="small" style="margin-top:8px">Questions answered right (last try) <b>${st.right}/${st.total}</b></div><div class="bar"><i style="width:${pct(st.right,st.total)}%"></i></div>
  <div class="small" style="margin-top:8px">Defense Q&amp;A nailed <b>${qaOk}/${D.QA.length}</b></div><div class="bar"><i style="width:${pct(qaOk,D.QA.length)}%"></i></div>
  ${S.exams.length?`<div class="small mut" style="margin-top:8px">Last mock exam: <b>${S.exams[S.exams.length-1].s}/${S.exams[S.exams.length-1].n}</b> · best ${Math.max(...S.exams.map(e=>pct(e.s,e.n)))}%</div>`:""}</div>
  <div class="grid">
   <a class="tile hot" href="#/quiz/exam"><div class="ic">📝</div><b>Mock exam</b><small>50 mixed questions</small></a>
   <a class="tile hot" href="#/def/panel"><div class="ic">🎤</div><b>Panel mode</b><small>Random defense questions</small></a>
   <a class="tile" href="#/learn"><div class="ic">📖</div><b>Learn</b><small>9 lessons with must-know lists</small></a>
   <a class="tile" href="#/figs"><div class="ic">🖼️</div><b>21 Figures</b><small>Use case · ERD · flowcharts · DFD · screens</small></a>
   <a class="tile" href="#/tables"><div class="ic">📊</div><b>29 Tables</b><small>Every table of the paper</small></a>
   <a class="tile" href="#/charts"><div class="ic">📈</div><b>Charts</b><small>Survey and test results</small></a>
   <a class="tile" href="#/cards"><div class="ic">🃏</div><b>Flashcards</b><small>Glossary and numbers (${D.GL.length+D.NUM.length})</small></a>
   <a class="tile" href="#/quiz"><div class="ic">🎯</div><b>Practice</b><small>${st.total} questions by topic</small></a>
   <a class="tile" href="#/def/slides"><div class="ic">🧑‍🏫</div><b>12 Slides</b><small>What to say on each</small></a>
   <a class="tile" href="#/def/qa"><div class="ic">❓</div><b>Q&amp;A bank</b><small>${D.QA.length} likely panel questions</small></a>
   <a class="tile" href="#/sim"><div class="ic">⏱️</div><b>Try it</b><small>Conflict checker and fee calculator</small></a>
   <a class="tile" href="#/quiz/mistakes"><div class="ic">🔁</div><b>Redo mistakes</b><small>${st.miss} waiting</small></a>
  </div>
  ${R.homeExtra?R.homeExtra():""}
  <p class="small mut c" style="margin-top:18px">Tip: 🙈 on top hides the key words so you must recall them. Tap a hidden word to peek.</p>`;
}

/* ---------- LEARN ---------- */
function learn(){
  setTitle("Learn","Notes with must-know lists");
  main.innerHTML=`<h1>Lessons</h1>${R.learnExtra?R.learnExtra():""}`+Object.keys(D.TOPICS).map(k=>{const t=D.TOPICS[k];return `<a class="tile" href="#/learn/${k}" style="margin:10px 0;display:flex;gap:12px;align-items:center"><span class="ic">${t.i}</span><span style="flex:1"><b>${esc(t.n)}</b><small>${esc(t.d)}</small></span><span>${S.done[k]?"✅":"›"}</span></a>`}).join("")+
  `<div class="card flat"><b>Not sure where to start?</b><p class="small mut">Read A → B → C → D → E in order (that is the paper). Then F, G, H. J is for “show me in the code”.</p></div>`;
}
function lesson(k){
  const t=D.TOPICS[k],L=D.LESSONS[k];if(!t||!L)return learn();
  const want=+((location.hash.split("/")[3])||-1);S.last.lesson=k;save();
  setTitle(t.s,t.n);
  const keys=Object.keys(D.TOPICS),i=keys.indexOf(k);
  main.innerHTML=`<h1>${t.i} ${esc(t.n)}</h1><div class="row"><button class="btn sm" id="openAll">Expand all</button><a class="btn sm" href="#/search">🔎 Search notes</a></div>`+
  L.map((s,j)=>`<details class="sec" id="s${j}" ${j===0||j===want?"open":""}><summary>${esc(s.h)}</summary><div class="body">${s.html}
   ${(s.figs||[]).map(figBlock).join("")}${(s.tbls||[]).map(tblBlock).join("")}${s.chart?`<div class="note">📈 See the charts: <a href="#/charts">Charts</a></div>`:""}
   ${s.must?`<div class="must"><h4>✅ Must-know</h4><ul>${s.must.map(m=>`<li>${esc(m)}</li>`).join("")}</ul></div>`:""}</div></details>`).join("")+
  `<div class="row" style="margin-top:14px"><button class="btn pri" id="done">${S.done[k]?"✅ Marked as read":"Mark lesson as studied"}</button><a class="btn" href="#/quiz/topic/${k}">Quiz this topic</a><button class="btn" id="qd">⚡ Quick drill (10)</button></div>
   <div class="row" style="margin-top:10px">${i>0?`<a class="btn" href="#/learn/${keys[i-1]}">‹ Prev</a>`:""}${i<keys.length-1?`<a class="btn" href="#/learn/${keys[i+1]}" style="margin-left:auto">Next ›</a>`:""}</div>`;
  let allOpen=false;$("#openAll").onclick=e=>{allOpen=!allOpen;$$("details.sec").forEach(d=>d.open=allOpen);e.target.textContent=allOpen?"Collapse all":"Expand all"};
  $("#qd").onclick=()=>{const p=shuffle(POOL.filter(x=>x.t===k)).slice(0,10);if(p.length)startQuiz(p,{name:"Quick drill"})};
  if(want>=0)setTimeout(()=>{const e=$("#s"+want);if(e)e.scrollIntoView()},60);
  $("#done").onclick=e=>{S.done[k]=!S.done[k];save();e.target.textContent=S.done[k]?"✅ Studied":"Mark lesson as studied"};
  bindZoom();
}
function figBlock(n){const f=D.FIGS[n-1];return `<div class="figcard"><img src="img/fig${n}.webp" alt="Figure ${n}" loading="lazy" data-zoom="${n}"><div class="cap"><b>Figure ${n}. ${esc(f.t)}</b><span class="small mut">Tap the picture to zoom · paper p. ${f.p} · <a href="#/fig/${n}">what to say</a></span></div></div>`}
function tblBlock(n){const t=D.TABLES.find(x=>x.n===n);return `<div class="tcap">Table ${n}. ${esc(t.t)} <small>(p. ${t.p})</small></div>${tblHtml(t)}`}
function tblHtml(t){return `${t.d?`<div class="small mut">${esc(t.d)}</div>`:""}<div class="tblwrap"><table><thead><tr>${t.c.map(c=>`<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${t.r.map(r=>`<tr>${r.map(c=>`<td class="${c==="Pass"?"pass ":""}${c.length<=16?"s":""}">${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${t.note?`<div class="small mut">${esc(t.note)}</div>`:""}`}
function bindZoom(){$$("[data-zoom]").forEach(im=>im.onclick=()=>zoom(+im.dataset.zoom))}
function zoom(n){
  const z=document.createElement("div");z.className="zoom";
  z.innerHTML=`<div class="zb"><button class="btn sm" id="zf">Fit / Big</button><button class="btn sm pri" id="zx">Close ✕</button></div><div class="zs"><img src="img/fig${n}.webp" alt="Figure ${n}"></div>`;
  document.body.appendChild(z);$("#zx",z).onclick=()=>z.remove();$("#zf",z).onclick=()=>z.classList.toggle("fit");
}

/* ---------- VISUALS ---------- */
function visuals(){
  setTitle("Visuals","Figures · tables · charts");
  main.innerHTML=`<h1>Visuals</h1><div class="grid">
  <a class="tile hot" href="#/figs"><div class="ic">🖼️</div><b>21 Figures</b><small>Diagrams, wireframes, screens</small></a>
  <a class="tile hot" href="#/tables"><div class="ic">📊</div><b>29 Tables</b><small>Search and filter</small></a>
  <a class="tile hot" href="#/charts"><div class="ic">📈</div><b>Charts</b><small>Survey and test results</small></a></div>
  <div class="card flat small mut">Figures are the paper’s own images. Tables are retyped in the paper’s wording so you can search them.</div>`;
}
function figs(){
  setTitle("Figures","All 21 from the paper");
  const groups=["All",...new Set(D.FIGS.map(f=>f.g))];
  const draw=g=>{$("#gal").innerHTML=D.FIGS.filter(f=>g==="All"||f.g===g).map(f=>`<a href="#/fig/${f.n}"><img src="img/fig${f.n}.webp" alt="" loading="lazy"><span><b>Fig. ${f.n}</b> ${esc(f.t)}</span></a>`).join("")};
  main.innerHTML=`<h1>Figures</h1><div class="chips" id="gc">${groups.map((g,i)=>`<button class="chip ${i?"":"on"}">${g}</button>`).join("")}</div><div class="gal" id="gal"></div>`;
  draw("All");$$("#gc .chip").forEach(c=>c.onclick=()=>{$$("#gc .chip").forEach(x=>x.classList.remove("on"));c.classList.add("on");draw(c.textContent)});
}
function figOne(n){
  const f=D.FIGS[n-1];if(!f)return figs();
  setTitle("Figure "+n,f.g);
  main.innerHTML=`<h1>Figure ${n}</h1><div class="figcard"><img src="img/fig${n}.webp" alt="Figure ${n}" data-zoom="${n}"><div class="cap"><b>${esc(f.t)}</b><span class="small mut">Paper p. ${f.p} · tap the picture to zoom</span></div></div>
  <div class="hook"><b>🎤 What to say</b><p>${esc(f.say)}</p></div>
  <div class="must"><h4>✅ Be able to point at</h4><ul>${f.know.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
  <div class="row" style="margin-top:12px">${n>1?`<a class="btn" href="#/fig/${n-1}">‹ Fig ${n-1}</a>`:""}<a class="btn" href="#/figs">All</a>${n<21?`<a class="btn" href="#/fig/${n+1}" style="margin-left:auto">Fig ${n+1} ›</a>`:""}</div>`;
  bindZoom();
}
function tables(){
  setTitle("Tables","All 29 from the paper");
  const groups=[["All",()=>true],["Study (1–9)",t=>t.n<=9],["Data dictionary (10–21)",t=>t.n>=10&&t.n<=21],["Results (22–26)",t=>t.n>=22&&t.n<=26],["Charter (27–29)",t=>t.n>=27]];
  main.innerHTML=`<h1>Tables</h1><input type="search" id="ts" placeholder="Search all tables…"><div class="chips" id="tg">${groups.map((g,i)=>`<button class="chip ${i?"":"on"}">${g[0]}</button>`).join("")}</div><div id="tl"></div>`;
  let gi=0;
  const draw=()=>{const q=$("#ts").value.trim().toLowerCase();
    const list=D.TABLES.filter(groups[gi][1]).filter(t=>!q||(t.t+" "+t.c.join(" ")+" "+t.r.flat().join(" ")).toLowerCase().includes(q));
    $("#tl").innerHTML=list.map(t=>`<div class="tcap">Table ${t.n}. ${esc(t.t)} <small>(p. ${t.p})</small></div>${tblHtml(t)}`).join("")||`<p class="mut">No table matches.</p>`};
  $("#ts").oninput=draw;$$("#tg .chip").forEach((c,i)=>c.onclick=()=>{gi=i;$$("#tg .chip").forEach(x=>x.classList.remove("on"));c.classList.add("on");draw()});draw();
}

/* ---------- CHARTS ---------- */
const bar=(l,v,max,cls,suffix,extra)=>`<div class="cr"><div class="l"><span>${l}</span><b>${v}${suffix||""}${extra||""}</b></div><div class="bar ${cls||""}"><i style="width:${Math.min(100,100*v/max)}%"></i></div></div>`;
const scale=(l,v,sub)=>{const w=(v-1)/3*100,th=(2.51-1)/3*100;return `<div class="cr"><div class="l"><span>${l}</span><b>${v.toFixed(2)}</b></div><div class="scale ${v<2.51?"low":""}"><i style="width:${w}%"></i><u style="left:${th}%"></u></div>${sub?`<div class="small mut">${sub}</div>`:""}</div>`};
function charts(){
  setTitle("Charts","Survey and test results");
  const ITEMS=[[9,"Dates/times hard to find",2.85],[10,"Hard to know if approved/declined, and why",2.50],[11,"Guards can’t easily confirm",3.08],[12,"Overlaps cause disagreements",2.96],[13,"Equipment availability hard to know",2.08],[14,"Payments/records in different places",2.69],[15,"Monthly summary takes long",2.96],[16,"Hard to confirm verified resident",3.15],[17,"Records of who approved/changed not kept",2.19],[18,"Concerned about personal information",3.15],[19,"Would use an online system",3.38]];
  main.innerHTML=`<h1>Charts</h1><p class="mut small">Drawn from the numbers in the paper (needs survey, n = 26; tests). Percent of 26 respondents unless stated.</p>
  <div class="card"><h3>Respondents (Table 3)</h3>${bar("Residents — planned 15, actual",21,26,"","","")}${bar("Officers/staff — planned 5, actual",5,26)}<div class="small mut">Planned 20 → actual 26 (purposive, not random)</div></div>
  <div class="card"><h3>How residents reserve now (choose all)</h3>${bar("Went to the HOA office",84.62,100,"","%"," · 22")}${bar("Text / messaging apps",46.15,100,"","%"," · 12")}${bar("Called HOA / property manager",26.92,100,"","%"," · 7")}${bar("Paper form or logbook",15.38,100,"","%"," · 4")}<div class="small mut">73.08% (19) got an answer the same day</div></div>
  <div class="card"><h3>Double booking in the past 12 months</h3>${bar("Once or twice",53.85,100,"","%"," · 14")}${bar("Several times",15.38,100,"","%"," · 4")}${bar("Often",7.69,100,"","%"," · 2")}${bar("No (had not)",19.23,100,"warn","%"," · 5")}<div class="stack" style="margin-top:8px"><i style="width:76.92%;background:var(--bad)">experienced or heard 76.92% (20)</i><i style="width:23.08%;background:var(--ok)"></i></div></div>
  <div class="card"><h3>How payments are recorded</h3>${bar("Screenshots of e-wallet / bank transfers",76.92,100,"","%"," · 20")}${bar("Cash receipts",50,100,"","%"," · 13")}${bar("Logbook entries",19.23,100,"","%"," · 5")}</div>
  <div class="card"><h3>Problem areas — weighted mean (Table 24)</h3><div class="legend">Bar = 1.00 to 4.00 · <b>│</b> = 2.51 agreement threshold</div>${scale("1 Schedule visibility, tracking, gate",2.81)}${scale("2 Overlaps and equipment",2.52,"Only just passed")}${scale("3 Payment, income, expense records",2.83)}${scale("4 Verification, traceability, privacy",2.83)}${scale("Interest in an online system",3.38,"Strongly Agree")}</div>
  <div class="card"><h3>Each statement (Table 25)</h3><div class="legend">Red = below the 2.51 threshold</div>${ITEMS.map(i=>scale("Item "+i[0]+" · "+i[1],i[2])).join("")}</div>
  <div class="card"><h3>Most useful features (choose up to 3)</h3>${bar("Request and status tracking",92.31,100,"","%"," · 24")}${bar("Availability calendar",88.46,100,"","%"," · 23")}${bar("Payment and receipt records",69.23,100,"","%"," · 18")}${bar("Automatic conflict checking",65.38,100,"","%"," · 17")}${bar("Monthly reports",57.69,100,"","%"," · 15")}${bar("Guard confirmation",30.77,100,"warn","%"," · 8")}${bar("Equipment booking",19.23,100,"low","%"," · 5")}<div class="small mut">Equipment and guard confirmation = the add-ons reduced first.</div></div>
  <div class="card"><h3>Would you use an online system? (item 19)</h3><div class="stack"><i style="width:80.77%;background:var(--ok)">agree / strongly agree 80.77% (21)</i><i style="width:19.23%;background:var(--acc)"></i></div></div>
  <div class="card"><h3>30 conflict test cases (Table 23)</h3><div class="stack"><i style="width:63.3%;background:var(--bad)">Rejected 19</i><i style="width:30%;background:var(--ok)">Accepted 9</i><i style="width:6.7%;background:var(--info)">2</i></div>
  <div class="small mut" style="margin-top:6px">Rejected 19 · Accepted 9 · 2 simultaneous pairs (one accepted, one rejected: T23, T30). All 30 Pass.</div>
  <div class="small" style="margin-top:8px"><b>Refused by the overlap rule (exclusion constraint):</b> T01–T05, T07, T08, T10, T14, T25.<br><b>Refused by triggers</b> (blocked date / hours / start-end / past / equipment): T17, T18, T19, T20, T21, T22, T24, T26, T28.<br><b>Accepted:</b> T06, T09, T11, T12, T13, T15, T16, T27, T29.</div></div>
  <div class="card"><h3>133 of 133 SQL checks passed (PostgreSQL 16)</h3><div class="stack"><i style="width:23.3%;background:var(--pri)">31</i><i style="width:76.7%;background:var(--info)">102 other checks</i></div><div class="small mut" style="margin-top:6px">31 conflict results + 102 checks of fees, down payments, holds, role access, account locks, guard duty, passwords, ledger, account deletion.</div></div>
  <div class="card"><h3>Schedule (Figure 2)</h3>${[["Planning, Chapters I–II","Oct 19 → early Nov",12],["Database foundation","from Nov 8",22],["Every requirement has a screen","by Nov 15",40],["Add-ons and account tools","Nov 19 → Dec 3",70],["Survey","Nov 22 → 25",85],["Testing and bug fixing","late Nov → Dec 2",92],["Deployment, user guide, demo","first week of Dec",100]].map(r=>`<div class="cr"><div class="l"><span>${r[0]}</span><b>${r[1]}</b></div><div class="bar"><i style="width:${r[2]}%"></i></div></div>`).join("")}<div class="small mut">Bar length is only a rough sense of progress; see Table 28.</div></div>`;
}

/* ---------- CARDS ---------- */
let CD=null;
function cards(mode){
  setTitle("Flashcards",mode==="num"?"Numbers to remember":"Glossary");
  const gl=mode!=="num";
  const items=gl?D.GL.map((r,i)=>({id:"g"+i,k:r[0],v:r[1],s:r[2]})):D.NUM.map((r,i)=>({id:"n"+i,k:r[0],v:r[1],s:D.TOPICS[r[2]]?D.TOPICS[r[2]].s:""}));
  main.innerHTML=`<h1>Flashcards</h1><div class="chips"><a class="chip ${gl?"on":""}" href="#/cards/gl" style="text-decoration:none">Glossary (${D.GL.length})</a><a class="chip ${gl?"":"on"}" href="#/cards/num" style="text-decoration:none">Numbers (${D.NUM.length})</a></div>
  <div class="row"><button class="btn sm" id="cs">Shuffle</button><button class="btn sm" id="cu">Only not-known</button><button class="btn sm" id="cl">List view</button></div><div id="cbox"></div>`;
  let order=items.slice(),i=0,flip=false,list=false;
  const draw=()=>{
    if(list){$("#cbox").innerHTML=`<input type="search" id="cq" placeholder="Search…" style="margin:10px 0"><div id="cli"></div>`;
      const dr=()=>{const q=$("#cq").value.toLowerCase();$("#cli").innerHTML=order.filter(x=>!q||(x.k+x.v).toLowerCase().includes(q)).map(x=>`<div class="card flat"><b>${esc(x.k)}</b><div>${esc(x.v)}</div><div class="small mut">${esc(x.s)}</div></div>`).join("")};$("#cq").oninput=dr;dr();return}
    if(!order.length){$("#cbox").innerHTML=`<div class="card c">🎉 Nothing left. All known!</div>`;return}
    if(i>=order.length)i=0;const x=order[i];
    $("#cbox").innerHTML=`<div class="small mut c" style="margin:10px 0">${i+1} of ${order.length}</div><div class="flash" id="fc"><div class="k">${flip?"Answer":gl?"Term":"Number"} · ${esc(x.s)}</div>${flip?`<div class="d">${esc(x.v)}</div>`:`<div class="t">${esc(x.k)}</div><div class="small mut" style="margin-top:12px">tap to flip</div>`}</div>
    <div class="row" style="margin-top:12px;justify-content:center"><button class="btn" id="ca">↺ Again</button><button class="btn pri" id="ck">✓ I know it</button></div><div class="row" style="justify-content:center;margin-top:8px"><button class="btn sm" id="cp">‹ Prev</button><button class="btn sm" id="cn">Next ›</button></div>`;
    $("#fc").onclick=()=>{flip=!flip;draw()};
    $("#ck").onclick=()=>{S.cards[x.id]=1;save();flip=false;i++;draw()};
    $("#ca").onclick=()=>{S.cards[x.id]=0;save();flip=false;i++;draw()};
    $("#cn").onclick=()=>{flip=false;i++;draw()};$("#cp").onclick=()=>{flip=false;i=(i-1+order.length)%order.length;draw()};
  };
  $("#cs").onclick=()=>{order=shuffle(order);i=0;flip=false;draw()};
  $("#cu").onclick=()=>{order=items.filter(x=>!S.cards[x.id]);i=0;flip=false;draw()};
  $("#cl").onclick=e=>{list=!list;e.target.textContent=list?"Card view":"List view";draw()};
  draw();
}

/* ---------- DRILL / QUIZ ---------- */
function drill(){
  setTitle("Drill","Cards · quizzes · exam");
  const st=stats();
  main.innerHTML=`<h1>Drill</h1><div class="grid">
  <a class="tile hot" href="#/quiz/exam"><div class="ic">📝</div><b>Mock exam</b><small>50 mixed · no clues · scored</small></a>
  <a class="tile" href="#/quiz"><div class="ic">🎯</div><b>Practice by topic</b><small>Pick topic, type, length</small></a>
  <a class="tile" href="#/quiz/mistakes"><div class="ic">🔁</div><b>Redo mistakes</b><small>${st.miss} waiting</small></a>
  <a class="tile" href="#/cards/gl"><div class="ic">🃏</div><b>Glossary cards</b><small>${D.GL.length} terms</small></a>
  <a class="tile" href="#/cards/num"><div class="ic">🔢</div><b>Number cards</b><small>${D.NUM.length} facts</small></a>
  <a class="tile" href="#/def/panel"><div class="ic">🎤</div><b>Panel mode</b><small>Defense questions</small></a></div>
  ${R.drillExtra?R.drillExtra():""}<div class="card"><h3>Your question bank</h3><div class="small">${Object.keys(TY).map(t=>`${TY[t]}: <b>${POOL.filter(p=>p.ty===t).length}</b>`).join(" · ")} · Total <b>${POOL.length}</b></div>
  <div class="small mut" style="margin-top:6px">Every question has a clue and an explanation.</div></div>
  ${S.exams.length?`<div class="card"><h3>Mock exam history</h3>${S.exams.slice(-6).reverse().map(e=>`<div class="kv"><span>${new Date(e.d).toLocaleDateString()}</span><b>${e.s}/${e.n} (${pct(e.s,e.n)}%)</b></div>`).join("")}</div>`:""}`;
}
let QB={topic:"all",type:"all",n:20};
function quizBuild(){
  setTitle("Practice","Pick what to practice");
  const tp=["all",...Object.keys(D.TOPICS)];
  main.innerHTML=`<h1>Practice</h1><h3>Topic</h3><div class="chips" id="qt">${tp.map(k=>`<button class="chip ${QB.topic===k?"on":""}" data-v="${k}">${k==="all"?"All":D.TOPICS[k].i+" "+D.TOPICS[k].s}</button>`).join("")}</div>
  <h3>Type</h3><div class="chips" id="qy">${["all",...Object.keys(TY)].map(k=>`<button class="chip ${QB.type===k?"on":""}" data-v="${k}">${k==="all"?"Mixed":TY[k]}</button>`).join("")}</div>
  <h3>How many</h3><div class="chips" id="qn">${[10,20,40,0].map(k=>`<button class="chip ${QB.n===k?"on":""}" data-v="${k}">${k||"All"}</button>`).join("")}</div>
  <div class="card flat small" id="qinfo"></div><button class="btn pri" id="go" style="width:100%">Start ▶</button>
  <div class="row" style="margin-top:10px"><a class="btn" href="#/quiz/exam">📝 Mock exam</a><a class="btn" href="#/quiz/mistakes">🔁 Redo mistakes</a></div>`;
  const pool=()=>POOL.filter(p=>(QB.topic==="all"||p.t===QB.topic)&&(QB.type==="all"||p.ty===QB.type));
  const info=()=>{$("#qinfo").textContent=pool().length+" questions match."};
  [["#qt","topic"],["#qy","type"],["#qn","n"]].forEach(([s,k])=>$$(s+" .chip").forEach(c=>c.onclick=()=>{QB[k]=k==="n"?+c.dataset.v:c.dataset.v;$$(s+" .chip").forEach(x=>x.classList.remove("on"));c.classList.add("on");info()}));
  info();
  $("#go").onclick=()=>{const p=shuffle(pool());if(!p.length)return;startQuiz(p.slice(0,QB.n||p.length),{name:"Practice"})};
}
// routes: #/quiz/exam, #/quiz/mistakes, #/quiz/topic/<k> are handled before the builder
function startQuiz(list,o){if(R.prep)list=R.prep(list,o||{});QZ={list,i:0,right:0,res:[],o:o||{},t0:Date.now()};go("#/quiz/run")}
function quizRun(){
  if(!QZ)return go("#/quiz");
  if(QZ.i>=QZ.list.length)return go("#/quiz/end");
  const p=QZ.list[QZ.i],exam=QZ.o.exam;
  setTitle(QZ.o.name,`Question ${QZ.i+1} of ${QZ.list.length}`);
  let body="";
  if(p.ty==="mc"){const opts=shuffle([p.a,...p.w]);body=opts.map((o,k)=>`<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join("")}
  else if(p.ty==="tf"){body=`<button class="opt" data-o="true">✅ True</button><button class="opt" data-o="false">❌ False</button>`}
  else body=`<input type="text" id="ans" placeholder="Type your answer" autocomplete="off" autocapitalize="off"><div class="row" style="margin-top:8px"><button class="btn pri" id="chk">Check</button><button class="btn" id="giveup">Show answer</button></div>`;
  main.innerHTML=`<div class="bar"><i style="width:${pct(QZ.i,QZ.list.length)}%"></i></div>
  <div class="card"><div><span class="tag">${TY[p.ty]}</span><span class="tag">${esc(topicName(p.t))}</span></div>
  <div class="q">${p.ty==="tf"?"True or false: ":""}${esc(p.q)}</div>
  ${exam?"":`<button class="btn sm" id="clueB">💡 Clue</button><div class="clue small" id="clue" style="margin:6px 0"></div>`}
  <div id="body">${body}</div><div id="fb"></div></div>`;
  if(!exam)$("#clueB").onclick=()=>{$("#clue").textContent="💡 "+p.clue};
  if(R.afterQ)R.afterQ(p);
  const finish=(ok,given)=>{
    const rec=S.q[p.id]||{c:0,w:0};ok?rec.c++:rec.w++;rec.last=ok?1:0;S.q[p.id]=rec;save();
    QZ.res.push({p,ok,given});if(ok)QZ.right++;
    const ans=p.ty==="tf"?(p.a?"True":"False"):p.ty==="mc"?p.a:p.a.split("|")[0];
    $("#fb").innerHTML=`<div class="fb ${ok?"ok":"no"}"><b>${ok?"✅ Correct":"❌ Not quite"}</b>${ok?"":`<div>Answer: <b>${esc(ans)}</b></div>`}<div class="small" style="margin-top:6px">${esc(p.ex)}</div></div>
    ${!ok&&(p.ty==="id"||p.ty==="fb")?`<button class="btn sm" id="mark">I actually had it right</button> `:""}<button class="btn pri" id="nx">${QZ.i===QZ.list.length-1?"Finish 🏁":"Next ▶"}</button>`;
    $("#nx").onclick=()=>{QZ.i++;quizRun()};
    const m=$("#mark");if(m)m.onclick=()=>{const r=S.q[p.id];r.w--;r.c++;r.last=1;save();const x=QZ.res[QZ.res.length-1];x.ok=true;QZ.right++;m.remove();$("#fb .fb").className="fb ok";$("#fb .fb b").textContent="✅ Counted as correct"};
    try{$("#nx").focus({preventScroll:true})}catch(e){}
  };
  if(p.ty==="mc")$$(".opt").forEach(b=>b.onclick=()=>{const ok=b.dataset.o===p.a;$$(".opt").forEach(x=>{x.disabled=true;if(x.dataset.o===p.a)x.classList.add("ok")});if(!ok)b.classList.add("no");finish(ok,b.dataset.o)});
  else if(p.ty==="tf")$$(".opt").forEach(b=>b.onclick=()=>{const v=b.dataset.o==="true",ok=v===p.a;$$(".opt").forEach(x=>{x.disabled=true;if((x.dataset.o==="true")===p.a)x.classList.add("ok")});if(!ok)b.classList.add("no");finish(ok,v)});
  else{const lock=()=>{$("#ans").disabled=true;$("#chk").disabled=true;$("#giveup").disabled=true};
    $("#chk").onclick=()=>{const v=$("#ans").value;lock();finish(p.strict?p.a.split("|").some(a=>norm(a)===norm(v)):matches(v,p.a),v)};
    $("#giveup").onclick=()=>{lock();finish(false,"")};
    $("#ans").addEventListener("keydown",e=>{if(e.key==="Enter"&&!$("#ans").disabled)$("#chk").click()});setTimeout(()=>{try{$("#ans").focus({preventScroll:true})}catch(e){}},50)}
}
function quizEnd(){
  if(!QZ)return go("#/quiz");if(R.stop)R.stop();
  const n=QZ.list.length,s=QZ.right,wrong=QZ.res.filter(r=>!r.ok);
  setTitle("Results",QZ.o.name);
  if(QZ.o.exam){S.exams.push({s,n,d:Date.now()});save()}
  const byT={};QZ.res.forEach(r=>{const t=r.p.t;(byT[t]=byT[t]||{r:0,n:0});byT[t].n++;if(r.ok)byT[t].r++});
  const mins=Math.round((Date.now()-QZ.t0)/60000);
  main.innerHTML=`<div class="card c"><div class="score">${s}/${n}</div><div>${pct(s,n)}% · ${mins} min</div><p>${pct(s,n)>=90?"🔥 Defense-ready on this set.":pct(s,n)>=75?"👍 Good. Redo the misses.":"Keep going. Read the lesson, then try again."}</p></div>
  <div class="card"><h3>By topic</h3>${Object.keys(byT).map(t=>`<div class="kv"><span>${esc(D.TOPICS[t]?D.TOPICS[t].n:topicName(t))}</span><b>${byT[t].r}/${byT[t].n}</b></div>`).join("")}</div>
  <div class="row"><button class="btn pri" id="redo" ${wrong.length?"":"disabled"}>🔁 Redo ${wrong.length} missed</button><a class="btn" href="#/quiz">New practice</a><a class="btn" href="#/quiz/exam">Another exam</a></div>
  ${wrong.length?`<h3 style="margin-top:16px">What you missed</h3>`+wrong.map(r=>`<div class="card flat"><div class="small mut">${TY[r.p.ty]} · ${esc(topicName(r.p.t))}</div><div><b>${esc(r.p.q)}</b></div><div class="small">Answer: <b>${esc(r.p.ty==="tf"?(r.p.a?"True":"False"):r.p.ty==="mc"?r.p.a:r.p.a.split("|")[0])}</b></div><div class="small mut">${esc(r.p.ex)}</div></div>`).join(""):""}`;
  $("#redo").onclick=()=>startQuiz(shuffle(wrong.map(r=>r.p)),{name:"Redo mistakes"});
}
function examSet(){ // 50 questions: 20 MC, 10 TF, 10 ID, 10 FB, spread across topics
  const pick=(ty,n)=>{const by={};shuffle(POOL.filter(p=>p.ty===ty)).forEach(p=>(by[p.t]=by[p.t]||[]).push(p));
    const out=[];const ks=shuffle(Object.keys(by));let k=0;while(out.length<n&&ks.some(x=>by[x].length)){const t=ks[k++%ks.length];if(by[t].length)out.push(by[t].pop())}return out};
  return shuffle([...pick("mc",20),...pick("tf",10),...pick("id",10),...pick("fb",10)]);
}

/* ---------- DEFENSE ---------- */
function defHub(){
  setTitle("Defense","Slides · Q&A · panel");
  const qaOk=Object.keys(S.qa).filter(k=>S.qa[k]===1).length;
  main.innerHTML=`<h1>Defense</h1><div class="grid">
  <a class="tile hot" href="#/def/panel"><div class="ic">🎤</div><b>Panel mode</b><small>Random question → think → reveal</small></a>
  <a class="tile" href="#/def/slides"><div class="ic">🧑‍🏫</div><b>12 Slides</b><small>What to say, slide by slide</small></a>
  <a class="tile" href="#/def/qa"><div class="ic">❓</div><b>Q&amp;A bank</b><small>${D.QA.length} questions · ${qaOk} nailed</small></a>
  <a class="tile" href="#/sim"><div class="ic">⏱️</div><b>Try it live</b><small>Conflict checker + fee calculator for a demo</small></a></div>
  <a class="tile hot" href="#/checker" style="margin:10px 0;display:block"><b>🧪 Step-by-step request checker</b><small>Walk a request through the six checks in order</small></a>
  <div class="card"><h3>Golden rules for the defense</h3><ol class="small">
  <li><b>The database decides. The screen only previews.</b></li>
  <li>Say the limits yourself: no user acceptance rating, no task times, sample data, n = 26 purposive, PostgreSQL 16 tests.</li>
  <li>“Complements, not replaces” the logbook and the official books.</li>
  <li>Claim “experienced”, not “universal”. Say “confirms the problems exist for these respondents”.</li>
  <li>Give the page or table when you can (e.g. Table 26, p. 76).</li>
  <li>If you don’t know: “The paper does not measure that; it is future work / a limit (Table 26).”</li></ol></div>`;
}
function slides(){
  setTitle("12 Slides","Defense deck");
  main.innerHTML=`<h1>Defense deck</h1>`+D.SLIDES.map(s=>`<a class="tile" href="#/def/slide/${s.n}" style="margin:8px 0;display:flex;gap:12px;align-items:center"><span class="ic" style="font-weight:800;min-width:34px">${s.n}</span><span style="flex:1"><b>${esc(s.t)}</b><small>${esc(s.sub)}</small></span><span>›</span></a>`).join("");
}
function slideOne(n){
  const s=D.SLIDES[n-1];if(!s)return slides();
  setTitle("Slide "+n,s.t);
  main.innerHTML=`<h1>Slide ${n}: ${esc(s.t)}</h1><div class="mut">${esc(s.sub)}</div>
  <div class="card flat"><b>On the slide</b><p class="small">${esc(s.on)}</p></div>
  <div class="hook"><b>🎤 What to say</b><p>${esc(s.say)}</p></div>
  <h3>Questions they may ask</h3>${s.qs.map(q=>{const i=q.indexOf("?");const h=i>0&&i<160?q.slice(0,i+1):"",r=i>0&&i<160?q.slice(i+1):q;return `<div class="card flat"><b>${esc(h)}</b>${esc(r)}</div>`}).join("")}
  <div class="row" style="margin-top:12px">${n>1?`<a class="btn" href="#/def/slide/${n-1}">‹ Slide ${n-1}</a>`:""}<a class="btn" href="#/def/slides">All</a>${n<12?`<a class="btn" href="#/def/slide/${n+1}" style="margin-left:auto">Slide ${n+1} ›</a>`:""}</div>`;
}
let QAF={cat:"all",q:"",only:"all"};
function qaBank(){
  setTitle("Q&A bank",D.QA.length+" questions");
  const cats=["all",...Object.keys(D.QACATS)];
  main.innerHTML=`<h1>Q&amp;A bank</h1><input type="search" id="qs" placeholder="Search questions and answers…"><div class="chips" id="qc">${cats.map(c=>`<button class="chip ${QAF.cat===c?"on":""}" data-v="${c}">${c==="all"?"All":D.QACATS[c]}</button>`).join("")}</div>
  <div class="chips" id="qo">${[["all","All"],["hard","🔥 Tough ones"],["todo","Need practice"]].map(x=>`<button class="chip ${QAF.only===x[0]?"on":""}" data-v="${x[0]}">${x[1]}</button>`).join("")}</div><div id="ql"></div>`;
  const draw=()=>{const q=$("#qs").value.toLowerCase();
    const list=D.QA.map((r,i)=>({r,i})).filter(x=>(QAF.cat==="all"||x.r[0]===QAF.cat)&&(QAF.only==="all"||(QAF.only==="hard"&&x.r[4])||(QAF.only==="todo"&&S.qa[x.i]!==1))&&(!q||(x.r[1]+" "+x.r[2]).toLowerCase().includes(q)));
    $("#ql").innerHTML=list.map(x=>`<details class="sec"><summary>${x.r[4]?'<span class="hard">🔥</span>':""}${S.qa[x.i]===1?"✅ ":""}${esc(x.r[1])}</summary><div class="body"><p>${esc(x.r[2])}</p><div class="small mut">${esc(D.QACATS[x.r[0]])} · ${esc(x.r[3])}</div><div class="row" style="margin-top:8px"><button class="btn sm" data-qa="${x.i}" data-v="1">✓ Nailed it</button><button class="btn sm" data-qa="${x.i}" data-v="0">↺ Need practice</button></div></div></details>`).join("")||`<p class="mut">Nothing matches.</p>`;
    $$("[data-qa]").forEach(b=>b.onclick=()=>{S.qa[b.dataset.qa]=+b.dataset.v;save();b.textContent=b.dataset.v==="1"?"✅ Saved":"↺ Saved"})};
  $("#qs").oninput=draw;$$("#qc .chip").forEach(c=>c.onclick=()=>{QAF.cat=c.dataset.v;$$("#qc .chip").forEach(x=>x.classList.remove("on"));c.classList.add("on");draw()});
  $$("#qo .chip").forEach(c=>c.onclick=()=>{QAF.only=c.dataset.v;$$("#qo .chip").forEach(x=>x.classList.remove("on"));c.classList.add("on");draw()});draw();
}
let PN={cat:"all",only:"all",cur:null};
function panel(){
  setTitle("Panel mode","Answer out loud first");
  main.innerHTML=`<h1>Panel mode</h1><p class="mut small">A panelist asks. Say your answer <b>out loud</b> (30 seconds), then reveal and compare.</p>
  <div class="chips" id="pc">${["all",...Object.keys(D.QACATS)].map(c=>`<button class="chip ${PN.cat===c?"on":""}" data-v="${c}">${c==="all"?"All":D.QACATS[c]}</button>`).join("")}</div>
  <div class="chips" id="po">${[["all","All"],["hard","🔥 Tough only"],["todo","Not nailed yet"]].map(x=>`<button class="chip ${PN.only===x[0]?"on":""}" data-v="${x[0]}">${x[1]}</button>`).join("")}</div><div id="pb"></div>`;
  const pool=()=>D.QA.map((r,i)=>({r,i})).filter(x=>(PN.cat==="all"||x.r[0]===PN.cat)&&(PN.only==="all"||(PN.only==="hard"&&x.r[4])||(PN.only==="todo"&&S.qa[x.i]!==1)));
  const ask=()=>{const p=pool();if(!p.length){$("#pb").innerHTML=`<div class="card c">🎉 Nothing left in this set.</div>`;return}
    let x;do{x=p[Math.random()*p.length|0]}while(p.length>1&&PN.cur===x.i);PN.cur=x.i;
    $("#pb").innerHTML=`<div class="card"><div class="small mut">${esc(D.QACATS[x.r[0]])} ${x.r[4]?'<span class="hard">· 🔥 tough</span>':""}</div><div class="q" style="font-size:1.2rem">“${esc(x.r[1])}”</div><div id="rv"><button class="btn pri" id="rb">Reveal answer</button></div></div>`;
    $("#rb").onclick=()=>{$("#rv").innerHTML=`<div class="hook">${esc(x.r[2])}</div><div class="small mut">${esc(x.r[3])}</div><div class="row" style="margin-top:10px"><button class="btn pri" id="ok">✓ Nailed it</button><button class="btn" id="no">↺ Need practice</button></div>`;
      $("#ok").onclick=()=>{S.qa[x.i]=1;save();ask()};$("#no").onclick=()=>{S.qa[x.i]=0;save();ask()}}};
  $$("#pc .chip").forEach(c=>c.onclick=()=>{PN.cat=c.dataset.v;$$("#pc .chip").forEach(x=>x.classList.remove("on"));c.classList.add("on");ask()});
  $$("#po .chip").forEach(c=>c.onclick=()=>{PN.only=c.dataset.v;$$("#po .chip").forEach(x=>x.classList.remove("on"));c.classList.add("on");ask()});ask();
}

/* ---------- TRY IT: conflict checker + fee calculator ---------- */
const PRESETS=[
 ["T01 Exact same slot",60,"10:00","14:00","10:00","14:00"],["T02 New starts inside existing",60,"10:00","14:00","12:00","16:00"],["T03 New ends inside existing",60,"10:00","14:00","08:00","11:00"],["T04 New contains existing",60,"10:00","14:00","09:00","15:00"],["T05 New is inside existing",60,"10:00","14:00","11:00","12:00"],
 ["T06 Back-to-back, buffer 0",0,"10:00","14:00","14:00","16:00"],["T07 Back-to-back, buffer 60",60,"10:00","14:00","14:00","16:00"],["T08 Starts 30 min after end, buffer 60",60,"10:00","14:00","14:30","16:30"],["T09 Starts exactly one buffer after end",60,"10:00","14:00","15:00","17:00"],
 ["T10 Ends 30 min before existing starts",60,"10:00","14:00","08:00","09:30"],["T11 Ends exactly one buffer before",60,"10:00","14:00","08:00","09:00"],["T19 Starts before opening",60,"10:00","14:00","07:00","09:00"],["T20 Ends after closing",60,"10:00","14:00","21:00","23:00"],["T21 End equal to start",60,"10:00","14:00","16:00","16:00"]];
const mins=t=>{const [h,m]=t.split(":").map(Number);return h*60+m};
R.mins=mins;const hm=R.hm=m=>{const h=Math.floor(m/60)%24,mm=m%60;return (h%12||12)+":"+String(mm).padStart(2,"0")+(h<12?" AM":" PM")};
function sim(){
  setTitle("Try it","Conflict checker · fee calculator");
  main.innerHTML=`<h1>Conflict checker</h1><p class="small mut">Same logic as Equation 2 and the database rules (clubhouse, hours 8:00 AM – 10:00 PM). Pick a test case or type your own times.</p>
  <label class="f">Test case</label><select id="pr">${PRESETS.map((p,i)=>`<option value="${i}" ${i===8?"selected":""}>${esc(p[0])}</option>`).join("")}</select>
  <div class="grid" style="grid-template-columns:1fr 1fr">
   <div><label class="f">Buffer (minutes)</label><select id="bf"><option>0</option><option>30</option><option>60</option></select></div><div></div>
   <div><label class="f">Existing starts</label><input type="time" id="es" value="10:00"></div><div><label class="f">Existing ends</label><input type="time" id="ee" value="14:00"></div>
   <div><label class="f">New starts</label><input type="time" id="ns" value="15:00"></div><div><label class="f">New ends</label><input type="time" id="ne" value="17:00"></div></div>
  <div class="tl" id="tl"></div><div class="legend" id="lg"></div><div id="vd" style="margin-top:10px"></div><div class="eq" id="eq"></div>
  <h1 style="margin-top:22px">Equipment check (Eq. 4)</h1><div class="grid" style="grid-template-columns:1fr 1fr 1fr"><div><label class="f">Owned</label><input type="number" id="qo" value="20"></div><div><label class="f">Committed</label><input type="number" id="qc" value="10"></div><div><label class="f">Requested</label><input type="number" id="qr" value="10"></div></div><div id="qv" style="margin-top:8px"></div>
  <h1 style="margin-top:22px">Fee calculator</h1><p class="small mut">Uses the new start and end above. Rates are made up for practice; each association sets its own.</p>
  <div class="grid" style="grid-template-columns:1fr 1fr"><div><label class="f">Resident rate (₱/hour)</label><input type="number" id="rr" value="500"></div><div><label class="f">Non-resident rate (₱/hour)</label><input type="number" id="rn" value="800"></div>
  <div><label class="f">Requester</label><select id="gs"><option value="0">Resident</option><option value="1">Guest (guest name given)</option></select></div><div><label class="f">Deposit (₱)</label><input type="number" id="dp" value="2000"></div>
  <div><label class="f">Equipment rate (₱/unit)</label><input type="number" id="er" value="5"></div><div><label class="f">Down payment %</label><input type="number" id="dw" value="50"></div></div><div class="card" id="fee"></div>`;
  const ids=["bf","es","ee","ns","ne","qo","qc","qr","rr","rn","gs","dp","er","dw"];
  const g=id=>$("#"+id).value;
  const calc=()=>{
    const B=+g("bf"),es=mins(g("es")),ee=mins(g("ee")),ns=mins(g("ns")),ne=mins(g("ne")),open=480,close=1320;
    const tick=[8,10,12,14,16,18,20,22].map(h=>`<span class="tk" style="left:${(h*60-360)/1080*100}%">${h>12?h-12+"p":h+(h===12?"p":"a")}</span>`).join("");
    const L=m=>Math.max(0,Math.min(100,(m-360)/1080*100));
    const seg=(a,b,top,bg,t)=>`<div class="seg" style="left:${L(a)}%;width:${Math.max(0,L(b)-L(a))}%;top:${top}px;background:${bg}">${t}</div>`;
    $("#tl").innerHTML=`<div class="hrs" style="left:${L(open)}%;width:${L(close)-L(open)}%"></div>`+seg(es,ee,8,"#7dd3fc","existing")+seg(ee,ee+B,8,"#f5c451","buffer")+seg(ns,Math.max(ns,ne),42,"#34d399","new")+tick;
    $("#lg").innerHTML=`Blue = existing · Yellow = buffer · Green = new · dashed = operating hours (8:00 AM – 10:00 PM)`;
    let v,why="";
    if(ne<=ns){v=0;why="End must be later than start (T21)."}
    else if(ns<open||ne>close){v=0;why="Outside operating hours (T19, T20)."}
    else{const c1=ns<ee+B, c2=ne+B>es;
      if(c1&&c2){v=0;why="Overlap rule: the new booking intrudes into the existing booking or its buffer."}else{v=1;why=B?"Clear of the existing booking and its buffer (half-open range: starting exactly at the end of the buffer is allowed).":"Clear of the existing booking."}}
    $("#vd").innerHTML=`<div class="verdict ${v?"ok":"no"}">${v?"✅ Accepted":"❌ Rejected"}<div class="small" style="font-weight:400">${why}</div></div>`;
    const c1=ns<ee+B,c2=ne+B>es;
    $("#eq").innerHTML=`T_new_start &lt; T_existing_end + B → ${hm(ns)} &lt; ${hm(ee+B)} → <b>${c1}</b><br>T_new_end + B &gt; T_existing_start → ${hm(ne+B)} &gt; ${hm(es)} → <b>${c2}</b><br>Both true → overlap → rejected. <span>(Equation 2)</span>`;
    const qo=+g("qo"),qc=+g("qc"),qr=+g("qr"),okq=qc+qr<=qo;
    $("#qv").innerHTML=`<div class="verdict ${okq?"ok":"no"}">${qc} + ${qr} = ${qc+qr} ${okq?"≤":">"} ${qo} → ${okq?"✅ Accepted":"❌ Rejected: not enough equipment"}</div>`;
    const hrs=Math.max(0,(ne-ns)/60),rate=g("gs")==="1"?+g("rn"):+g("rr"),base=Math.round(hrs*rate*100)/100,eq=Math.round(qr*+g("er")*100)/100,tot=base+eq,down=Math.round(tot*+g("dw"))/100;
    const peso=n=>"₱"+n.toLocaleString("en-PH",{minimumFractionDigits:2,maximumFractionDigits:2});
    $("#fee").innerHTML=`<div class="kv"><span>Hours</span><b>${hrs}</b></div><div class="kv"><span>Rental (${hrs} × ${peso(rate)} ${g("gs")==="1"?"non-resident":"resident"})</span><b>${peso(base)}</b></div><div class="kv"><span>Equipment (${qr} × ${peso(+g("er"))})</span><b>${peso(eq)}</b></div><div class="kv"><span><b>Total fee</b></span><b>${peso(tot)}</b></div><div class="kv"><span>Down payment needed before approval (${g("dw")}%)</span><b>${peso(down)}</b></div><div class="kv"><span>Deposit (separate, not part of the fee)</span><b>${peso(+g("dp"))}</b></div>`;
  };
  ids.forEach(id=>{$("#"+id).oninput=calc;$("#"+id).onchange=calc});
  $("#pr").onchange=()=>{const p=PRESETS[+g("pr")];$("#bf").value=p[1];$("#es").value=p[2];$("#ee").value=p[3];$("#ns").value=p[4];$("#ne").value=p[5];calc()};
  $("#pr").onchange();
}

/* ---------- special quiz routes ---------- */
function route2(){
  const r=(location.hash||"#/").slice(1);
  if(r==="/quiz/exam"){startQuiz(examSet(),{name:"Mock exam",exam:true});return true}
  if(r==="/quiz/mistakes"){const m=POOL.filter(p=>S.q[p.id]&&!S.q[p.id].last);if(!m.length){setTitle("Redo mistakes");drawTabs(r);main.innerHTML=`<div class="card c"><h2>🎉 No mistakes waiting</h2><p class="mut">Answer some questions first, and anything you miss will show up here.</p><a class="btn pri" href="#/quiz">Start practice</a></div>`;return true}startQuiz(shuffle(m),{name:"Redo mistakes"});return true}
  const t=r.match(/^\/quiz\/topic\/(\w)$/);if(t){QB.topic=t[1];QB.type="all";QB.n=20;history.replaceState(null,"","#/quiz");quizBuild();drawTabs("/quiz");return true}
  return false;
}
window.removeEventListener("hashchange",route);
addEventListener("hashchange",()=>{if(!route2())route()});

/* ---------- boot ---------- */
if(D.MORE)D.MORE(R);
applyTheme();
if(!route2())route();
if("serviceWorker" in navigator&&location.protocol.startsWith("http")){
  navigator.serviceWorker.register("sw.js").then(()=>navigator.serviceWorker.ready).then(()=>{$("#off").hidden=false}).catch(()=>{})}
})();
