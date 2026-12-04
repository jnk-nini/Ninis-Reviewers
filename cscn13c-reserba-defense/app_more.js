/* ReserBa Defense Reviewer: extra study tools (cheat sheet, glossary page, search, readiness, practice modes,
   recall tools, timeline and ordering, request checker). Plugs into app.js through the R object. */
D.XTOPIC={gl:"Glossary",sp:"Spelling",ct:"Find the counter",mw:"Missing word"};
D.MORE=function(R){
"use strict";
const {S,save,POOL,$,$$,esc,main,setTitle,go,shuffle,matches,norm,pct,TY}=R;
const E=R.ext,TK=Object.keys(D.TOPICS),TN=k=>D.TOPICS[k]?D.TOPICS[k].s:(D.XTOPIC[k]||k);
const chip=(on,v,t,extra="")=>`<button class="chip ${on?"on":""}" data-v="${v}" ${extra}>${t}</button>`;
const tile=(href,ic,b,s,hot)=>`<a class="tile ${hot?"hot":""}" href="${href}"><div class="ic">${ic}</div><b>${b}</b><small>${s}</small></a>`;
const pick=(arr,n)=>shuffle(arr).slice(0,n);
const rec=(id,ok)=>{const r=S.q[id]||{c:0,w:0};ok?r.c++:r.w++;r.last=ok?1:0;S.q[id]=r;save()};

/* ---------- readiness ("ready" = right twice, last try right) ---------- */
const isReady=p=>{const r=S.q[p.id];return !!(r&&r.last&&r.c>=2)};
const topicReady=k=>{const l=POOL.filter(p=>p.t===k);return{n:l.length,r:l.filter(isReady).length,p:pct(l.filter(isReady).length,l.length)}};
const allReady=()=>({n:POOL.length,r:POOL.filter(isReady).length,p:pct(POOL.filter(isReady).length,POOL.length)});
function ring(p,sz,col){sz=sz||64;const r=sz/2-6,c=2*Math.PI*r,m=sz/2;
  return `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" aria-label="${p}%"><circle cx="${m}" cy="${m}" r="${r}" fill="none" stroke="var(--line)" stroke-width="6"/><circle cx="${m}" cy="${m}" r="${r}" fill="none" stroke="${col||"var(--pri)"}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${c*p/100} ${c}" transform="rotate(-90 ${m} ${m})"/><text x="${m}" y="${m}" text-anchor="middle" dominant-baseline="central" font-size="${sz>70?19:14}" font-weight="700" fill="currentColor">${p}%</text></svg>`}
const ringRow=()=>`<div class="rings">${TK.map(k=>{const t=topicReady(k);return `<a class="rg" href="#/ready">${ring(t.p,58)}<span>${esc(D.TOPICS[k].i)} ${esc(D.TOPICS[k].s)}</span></a>`}).join("")}</div>`;

/* ---------- hooks into existing pages ---------- */
const contHtml=()=>{const k=S.last.lesson;return k&&D.TOPICS[k]?`<a class="tile hot" href="#/learn/${k}" style="display:block;margin:10px 0"><b>▶ Continue where you left off</b><small>${esc(D.TOPICS[k].n)}</small></a>`:`<a class="tile hot" href="#/learn/a" style="display:block;margin:10px 0"><b>▶ Start with Lesson A</b><small>${esc(D.TOPICS.a.n)}</small></a>`};
R.homeExtra=()=>{const a=allReady();return `${contHtml()}<div class="card"><div class="row" style="align-items:center"><div>${ring(a.p,84)}</div><div style="flex:1"><h3>Readiness</h3><div class="small mut">${a.r} of ${a.n} questions are <b>ready</b> (answered right twice, last try right).</div></div></div>${ringRow()}<a class="btn sm" href="#/ready" style="margin-top:8px">Open readiness</a></div>
  <div class="grid">${tile("#/cheat","📌","Cheat sheet","Numbers · look-alikes · traps · spellings")}${tile("#/practice","🧩","Practice modes","Quick · smart · weak spot · counters")}${tile("#/recall","🧠","Recall tools","Recall cards · lists · brain dump")}${tile("#/timeline","🗓️","Timeline","Project dates + ordering practice")}${tile("#/checker","🧪","Request checker","Six checks, step by step")}${tile("#/search","🔎","Search notes","Find any word in the lessons")}</div>`};
R.learnExtra=()=>`${contHtml()}<div class="grid" style="margin-bottom:6px">${tile("#/search","🔎","Search notes","All lessons, Q&amp;A, glossary")}${tile("#/cheat","📌","Cheat sheet","One-page review")}${tile("#/gloss","📚","Glossary","Search all terms")}${tile("#/timeline","🗓️","Timeline","Dates and order")}</div>`;
R.drillExtra=()=>`<div class="grid" style="margin-bottom:6px">${tile("#/practice","🧩","Practice modes","Quick · smart · weak spot",1)}${tile("#/recall","🧠","Recall tools","Recall cards · lists · dump",1)}${tile("#/timeline","🗓️","Ordering practice","Put steps and dates in order")}${tile("#/ready","⭕","Readiness","How ready am I per topic?")}</div>`;

/* ---------- quiz preparation: strict spelling, "Not in the choices", exam timer, keyboard ---------- */
R.prep=(list,o)=>list.map(p=>{
  let q=p;
  if(S.opt.strict&&(q.ty==="id"||q.ty==="fb")&&!q.strict)q=Object.assign({},q,{strict:true});
  if(S.opt.nota&&q.ty==="mc"&&!o.exam&&Math.random()<.2&&q.a!=="Not in the choices")
    q=Object.assign({},q,{ex:"The real answer, “"+q.a+"”, was not in the list. "+q.ex,a:"Not in the choices",w:q.w.slice(0,3),clue:"One of the choices may be missing the real answer."});
  return q});
let tmr=null;
R.stop=()=>{if(tmr){clearInterval(tmr);tmr=null}};
R.afterQ=p=>{
  const z=R.qz();
  if(z&&z.o.exam&&S.opt.timer){
    if(!z.end)z.end=z.t0+60*60000;
    main.insertAdjacentHTML("afterbegin",`<div class="pill" id="tmr" style="margin-bottom:8px;display:inline-block"></div>`);
    const tick=()=>{const l=z.end-Date.now(),t=$("#tmr");
      if(location.hash!=="#/quiz/run"){R.stop();return}
      if(l<=0){R.stop();go("#/quiz/end");return}
      if(t){const m=Math.floor(l/60000),s=Math.floor(l/1000)%60;t.textContent="⏱ "+m+":"+String(s).padStart(2,"0")+" left";t.style.color=l<300000?"var(--bad)":""}};
    R.stop();tmr=setInterval(tick,1000);tick();
  }
};
document.addEventListener("keydown",e=>{
  const tg=e.target;if(tg&&/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==="?"){$("#kbhelp")?$("#kbhelp").remove():document.body.insertAdjacentHTML("beforeend",`<div class="card" id="kbhelp" style="position:fixed;left:12px;right:12px;bottom:90px;z-index:50;max-width:420px;margin:auto"><b>Keyboard shortcuts</b><div class="small">In a quiz: <b>1–4</b> pick an answer · <b>T</b>/<b>F</b> true or false · <b>C</b> clue · <b>Enter</b> or <b>N</b> next<br><b>/</b> jump to search · <b>?</b> this help</div></div>`);return}
  if(e.key==="/"){const s=$("input[type=search]");if(s){e.preventDefault();s.focus()}else{go("#/search")}return}
  if(location.hash!=="#/quiz/run")return;
  const k=e.key.toLowerCase(),opts=$$(".opt");
  if(/^[1-9]$/.test(k)&&opts[+k-1]&&!opts[+k-1].disabled)opts[+k-1].click();
  else if((k==="t"||k==="f")&&opts.length===2&&opts[0].dataset.o==="true"&&!opts[0].disabled)opts[k==="t"?0:1].click();
  else if(k==="c"&&$("#clueB"))$("#clueB").click();
  else if((k==="n"||k==="enter")&&$("#nx")){e.preventDefault();$("#nx").click()}
});

/* ---------- CHEAT SHEET ---------- */
let CH={sec:"all",q:""};
E.cheat=()=>{
  setTitle("Cheat sheet","One-page review");
  const secs=[["map","Lessons"],["num","Numbers"],["look","Look-alikes"],["trap","Traps"],["spell","Spellings"],["lists","Lists"],["tips","Exam tips"]];
  const B={
   map:()=>D_map(),
   num:()=>D.NUM.map(r=>`<div class="kv ci"><span>${esc(r[0])}</span><b>${esc(r[1])}</b></div>`).join(""),
   look:()=>D.LOOK.map(r=>`<div class="card flat ci"><b>${esc(r[0])}</b><div class="small">${esc(r[1])}</div></div>`).join(""),
   trap:()=>`<p class="small mut">Every false statement from the paper, with its counter. Many “false” items change just one detail.</p>`+D.COUNTER.map(c=>`<div class="card flat ci"><div class="small">❌ ${esc(c[0])}</div><div class="small"><span style="color:var(--bad)">wrong: ${esc(c[1])}</span><br><span style="color:var(--ok)">right: ${esc(c[2])}</span></div></div>`).join(""),
   spell:()=>D.SPELL.map(r=>`<div class="kv ci"><code>${esc(r[0])}</code><span class="small mut" style="text-align:right">${esc(r[1])}</span></div>`).join(""),
   lists:()=>D.LISTS.map(l=>`<div class="card flat ci"><b>${esc(l.ti)}</b> <span class="small mut">· ${esc(TN(l.t))}</span><ol class="small">${l.show.map(x=>`<li>${esc(x)}</li>`).join("")}</ol><div class="small mut">Hook: ${esc(l.hook)}</div></div>`).join(""),
   tips:()=>`<div class="card flat ci"><b>“Not in the choices”</b><ol class="small"><li>Re-read the question. Is one choice almost right but off by a detail (a number, a role, “only”, “all”)?</li><li>Check the numbers: 26 respondents, 30 cases (31 results), 133 checks, 12 tables, 21 migrations, 4 views, 7 audited tables.</li><li>If really none fits, write the true answer from memory. Do not pick the closest wrong one.</li></ol></div>
     <div class="card flat ci"><b>True or false</b><div class="small">Look for absolute words: <i>all, only, never, always, replace, prove, universal</i>. The paper uses “complements”, “confirms for these respondents”, “experienced”.</div></div>
     <div class="card flat ci"><b>Identification and fill in the blank</b><div class="small">Spell table, view and function names exactly (see Spellings). Equation numbers matter: Eq 1 overlap, Eq 2 buffer, Eq 3 mean, Eq 4 equipment.</div></div>
     <div class="card flat ci"><b>Panel questions you cannot answer</b><div class="small">“The paper does not measure that. It is a limit or future work (Table 26).”</div></div>`
  };
  function D_map(){return TK.map(k=>{const t=D.TOPICS[k],n=(D.LESSONS[k]||[]).length;return `<a class="card flat ci" href="#/learn/${k}" style="display:block;text-decoration:none;color:inherit"><b>${esc(t.i)} ${esc(t.n)}</b><div class="small mut">${esc(t.d)} · ${n} parts</div></a>`}).join("")}
  main.innerHTML=`<h1>Cheat sheet</h1><input type="search" id="cq" placeholder="Search the cheat sheet…" value="${esc(CH.q)}"><div class="chips" id="cc">${chip(CH.sec==="all","all","All")}${secs.map(s=>chip(CH.sec===s[0],s[0],s[1])).join("")}</div><div id="cb"></div><button class="btn" onclick="print()" style="margin-top:12px">🖨 Print</button>`;
  const draw=()=>{const q=CH.q.toLowerCase();
    $("#cb").innerHTML=secs.filter(s=>CH.sec==="all"||CH.sec===s[0]).map(s=>`<section class="csec"><h2>${s[1]}</h2><div class="cbody">${B[s[0]]()}</div></section>`).join("");
    if(q){$$("#cb .ci").forEach(e=>{e.style.display=e.textContent.toLowerCase().includes(q)?"":"none"});$$("#cb .csec").forEach(s=>{if(!$$(".ci",s).some(e=>e.style.display!=="none"))s.style.display="none"})}};
  $("#cq").oninput=e=>{CH.q=e.target.value;draw()};
  $$("#cc .chip").forEach(c=>c.onclick=()=>{CH.sec=c.dataset.v;$$("#cc .chip").forEach(x=>x.classList.remove("on"));c.classList.add("on");draw()});draw();
};

/* ---------- GLOSSARY PAGE ---------- */
let GF={q:"",f:"all"};
E.gloss=()=>{
  setTitle("Glossary",D.GL.length+" terms");
  main.innerHTML=`<h1>Glossary</h1><input type="search" id="gq" placeholder="Search terms and meanings…" value="${esc(GF.q)}"><div class="chips" id="gf">${[["all","All"],["no","Not known"],["yes","Known"]].map(x=>chip(GF.f===x[0],x[0],x[1])).join("")}</div><div class="small mut" id="gc"></div><div id="gl"></div><a class="btn" href="#/cards/gl" style="margin-top:10px">🃏 Flashcards</a> <a class="btn" href="#/recall/cards" style="margin-top:10px">🧠 Recall cards</a>`;
  const draw=()=>{const q=GF.q.toLowerCase();
    const l=D.GL.map((r,i)=>({r,i,k:S.cards["g"+i]})).filter(x=>(!q||(x.r[0]+" "+x.r[1]+" "+x.r[2]).toLowerCase().includes(q))&&(GF.f==="all"||(GF.f==="yes"?x.k:!x.k)));
    $("#gc").textContent=l.length+" shown";
    $("#gl").innerHTML=l.map(x=>`<div class="card flat"><b>${esc(x.r[0])}</b><div>${esc(x.r[1])}</div><div class="small mut">${esc(x.r[2])}</div><button class="btn sm" data-g="${x.i}" style="margin-top:6px">${x.k?"✅ Known":"Mark as known"}</button></div>`).join("")||`<p class="mut">Nothing matches.</p>`;
    $$("[data-g]").forEach(b=>b.onclick=()=>{const i="g"+b.dataset.g;S.cards[i]=S.cards[i]?0:1;save();b.textContent=S.cards[i]?"✅ Known":"Mark as known"})};
  $("#gq").oninput=e=>{GF.q=e.target.value;draw()};
  $$("#gf .chip").forEach(c=>c.onclick=()=>{GF.f=c.dataset.v;$$("#gf .chip").forEach(x=>x.classList.remove("on"));c.classList.add("on");draw()});draw();
};

/* ---------- NOTES SEARCH ---------- */
let IDX=null,SQ="";
const plain=h=>{const d=document.createElement("div");d.innerHTML=h;return d.textContent.replace(/\s+/g," ").trim()};
const index=()=>{if(IDX)return IDX;IDX=[];TK.forEach(k=>(D.LESSONS[k]||[]).forEach((s,j)=>IDX.push({k,j,h:s.h,t:plain(s.html)+" "+(s.must||[]).join(" ")})));return IDX};
const snip=(t,q)=>{const i=t.toLowerCase().indexOf(q);if(i<0)return esc(t.slice(0,140));const a=Math.max(0,i-60),b=Math.min(t.length,i+q.length+90);
  return (a?"…":"")+esc(t.slice(a,i))+"<mark>"+esc(t.slice(i,i+q.length))+"</mark>"+esc(t.slice(i+q.length,b))+(b<t.length?"…":"")};
E.search=()=>{
  setTitle("Search","Notes, Q&A, glossary");
  main.innerHTML=`<h1>Search</h1><input type="search" id="sq" placeholder="Type a word or number…" value="${esc(SQ)}" autofocus><div id="sr" class="small mut">Type at least 2 letters.</div>`;
  const run=()=>{const q=SQ.trim().toLowerCase();if(q.length<2){$("#sr").innerHTML="Type at least 2 letters.";return}
    const n=index().filter(x=>(x.h+" "+x.t).toLowerCase().includes(q));
    const qa=D.QA.map((r,i)=>({r,i})).filter(x=>(x.r[1]+" "+x.r[2]).toLowerCase().includes(q));
    const gl=D.GL.filter(r=>(r[0]+" "+r[1]).toLowerCase().includes(q));
    $("#sr").innerHTML=`<div class="small mut">${n.length} in lessons · ${qa.length} in Q&amp;A · ${gl.length} in glossary</div>`+
     n.slice(0,30).map(x=>`<a class="card flat" href="#/learn/${x.k}/${x.j}" style="display:block;text-decoration:none;color:inherit"><div class="small mut">${esc(TN(x.k))}</div><b>${esc(x.h)}</b><div class="small">${snip(x.t,q)}</div></a>`).join("")+
     (qa.length?`<h3>Q&amp;A</h3>`+qa.slice(0,10).map(x=>`<details class="sec"><summary>${esc(x.r[1])}</summary><div class="body"><p>${esc(x.r[2])}</p></div></details>`).join(""):"")+
     (gl.length?`<h3>Glossary</h3>`+gl.slice(0,10).map(r=>`<div class="card flat"><b>${esc(r[0])}</b><div class="small">${esc(r[1])}</div></div>`).join(""):"")};
  $("#sq").oninput=e=>{SQ=e.target.value;run()};run();
};

/* ---------- READINESS ---------- */
E.ready=()=>{
  setTitle("Readiness","Right twice = ready");
  const a=allReady();
  main.innerHTML=`<h1>Readiness</h1><div class="card"><div class="row" style="align-items:center"><div>${ring(a.p,96)}</div><div style="flex:1"><b>Overall</b><div class="small mut">${a.r} of ${a.n} questions ready. A question is <b>ready</b> when you answered it right at least twice and your last try was right.</div></div></div></div>`+
  TK.map(k=>{const t=topicReady(k),l=(D.LESSONS[k]||[]).length;return `<div class="card flat"><div class="row" style="align-items:center"><div>${ring(t.p,64)}</div><div style="flex:1"><b>${esc(D.TOPICS[k].i)} ${esc(D.TOPICS[k].n)}</b><div class="small mut">${t.r}/${t.n} ready · ${S.done[k]?"✅ studied":"not studied yet"}</div></div></div><div class="row" style="margin-top:6px"><a class="btn sm" href="#/learn/${k}">Read</a><button class="btn sm" data-w="${k}">Weak spot drill</button></div></div>`}).join("")+
  `<div class="card"><h3>Keyboard shortcuts</h3><div class="small">In a quiz: <b>1–4</b> pick · <b>T</b>/<b>F</b> true or false · <b>C</b> clue · <b>Enter</b>/<b>N</b> next. <b>/</b> search. <b>?</b> shows this anywhere.</div></div>
  <div class="card"><h3>Reset progress</h3><p class="small mut">Clears answers, flashcards, recall boxes, Q&amp;A marks, exam history and “studied” ticks on this device. Theme and options stay.</p><button class="btn" id="rs" style="border-color:var(--bad);color:var(--bad)">Reset all progress</button></div>`;
  $$("[data-w]").forEach(b=>b.onclick=()=>weak(b.dataset.w));
  $("#rs").onclick=()=>{if(confirm("Reset ALL progress on this device? This cannot be undone.")){S.q={};S.cards={};S.qa={};S.exams=[];S.box={};S.lists={};S.order={};S.done={};S.last={};save();E.ready()}};
};

/* ---------- PRACTICE MODES ---------- */
const gCounter=()=>D.COUNTER.map((c,i)=>{const k=D.TF.findIndex(r=>r[1]===c[0]),tf=D.TF[k]||[];
  const w=pick(D.COUNTER.filter((x,j)=>j!==i&&x[2]!==c[2]),3).map(x=>x[2]);
  return{id:"ct"+i,ty:"mc",t:tf[0]||"h",q:"This statement is FALSE: “"+c[0]+"” Which correction makes it true?",a:c[2],w,clue:tf[3]||"Find the one detail that is off.",ex:"Wrong part: “"+c[1]+"”. Right: “"+c[2]+"”. "+(tf[4]||"")}});
const gSpell=()=>D.SPELL.map((r,i)=>({id:"sp"+i,ty:"id",strict:true,t:/[_(]|tstz|pg_/.test(r[0])?"f":"d",q:"Type the exact name or spelling: "+r[1],a:r[0],clue:r[0].slice(0,2)+"… ("+r[0].length+" characters)",ex:r[0]+" — "+r[1]}));
const gTerm=()=>D.GL.map((r,i)=>({id:"wt"+i,ty:"mc",t:"gl",q:"Which term is this? “"+r[1]+"”",a:r[0],w:pick(D.GL.filter((x,j)=>j!==i&&x[0]!==r[0]),3).map(x=>x[0]),clue:"Source: "+r[2],ex:r[0]+": "+r[1]}));
const gWord=()=>D.FB.map((r,i)=>{const a=r[2].split("|")[0];const w=pick(D.FB.filter((x,j)=>j!==i&&x[2].split("|")[0]!==a),12).map(x=>x[2].split("|")[0]).filter((x,j,ar)=>ar.indexOf(x)===j&&x.length<60).slice(0,3);
  return{id:"mw"+i,ty:"mc",t:r[0],q:"Pick the missing word: "+r[1],a,w,clue:r[3],ex:r[4]}});
const score=p=>{const r=S.q[p.id];if(!r)return 2+Math.random();if(!r.last)return 3+Math.random();if(r.c<2)return 1+Math.random();return Math.random()*.5};
function weak(k){let l=POOL.filter(p=>p.t===k&&!isReady(p));if(!l.length)l=POOL.filter(p=>p.t===k);R.startQuiz(shuffle(l).slice(0,15),{name:"Weak spot: "+TN(k)})}
E.practice=()=>{
  setTitle("Practice modes","Pick a way to practice");
  const o=S.opt,tg=(k,t,d)=>`<label class="card flat" style="display:flex;gap:10px;align-items:center;margin:6px 0"><input type="checkbox" data-o="${k}" ${o[k]?"checked":""} style="width:22px;height:22px"><span><b>${t}</b><div class="small mut">${d}</div></span></label>`;
  main.innerHTML=`<h1>Practice modes</h1><div class="grid">
   ${tile("#","⚡","Quick 10","10 random questions")}
   ${tile("#","🧭","Smart review","Mistakes first, then new, then shaky",1)}
   ${tile("#","🎯","Weak spot","Your lowest topic")}
   ${tile("#/quiz/mistakes","🔁","My mistakes",POOL.filter(p=>S.q[p.id]&&!S.q[p.id].last).length+" waiting")}
   ${tile("#","🔧","Find the counter",D.COUNTER.length+" false statements")}
   ${tile("#","⌨️","Spelling drill",D.SPELL.length+" exact names")}
   ${tile("#","🔤","Which term?",D.GL.length+" definitions")}
   ${tile("#","✏️","Missing word","Fill in, with choices")}</div>
   <div class="row" style="margin-top:10px"><a class="btn" href="#/quiz">Practice by topic</a><a class="btn" href="#/quiz/exam">📝 Mock exam</a></div>
   <h3 style="margin-top:16px">Options</h3>
   ${tg("strict","Strict spelling","Typed answers must match exactly (no near-matches).")}
   ${tg("timer","Mock exam timer","60 minutes for the 50 questions.")}
   ${tg("nota","“Not in the choices”","Some multiple-choice questions hide the right answer.")}`;
  const t=$$(".tile",main),fn=[()=>R.startQuiz(pick(POOL,10),{name:"Quick 10"}),
    ()=>R.startQuiz(shuffle(POOL).sort((a,b)=>score(b)-score(a)).slice(0,15),{name:"Smart review"}),
    ()=>{const ks=TK.filter(k=>topicReady(k).n).sort((a,b)=>topicReady(a).p-topicReady(b).p);weak(ks[0])},null,
    ()=>R.startQuiz(pick(gCounter(),10),{name:"Find the counter"}),()=>R.startQuiz(pick(gSpell(),10),{name:"Spelling drill"}),
    ()=>R.startQuiz(pick(gTerm(),10),{name:"Which term?"}),()=>R.startQuiz(pick(gWord(),10),{name:"Missing word"})];
  t.forEach((e,i)=>{if(fn[i])e.onclick=ev=>{ev.preventDefault();fn[i]()}});
  $$("[data-o]").forEach(c=>c.onchange=()=>{S.opt[c.dataset.o]=c.checked;save()});
};

/* ---------- RECALL TOOLS ---------- */
E.recall=p=>{const b=p[1];if(b==="cards")return recallCards();if(b==="list")return listRecall(+p[2]);if(b==="dump")return dump();
  setTitle("Recall tools","Say it from memory");
  const due=deck("all").filter(x=>isDue(x.id)).length;
  main.innerHTML=`<h1>Recall tools</h1><p class="mut small">Hard recall beats re-reading. Try to say it first, then check.</p><div class="grid">
   ${tile("#/recall/cards","🗂️","Recall cards",due+" due now",1)}${tile("#/recall/list","📝","List recall",D.LISTS.length+" lists to recite",1)}${tile("#/recall/dump","🧠","Brain dump","Write all you know, then compare")}${tile("#/timeline","🗓️","Timeline and ordering","Dates, steps, flows")}</div>`;
};
/* recall cards with boxes (spaced repetition) */
const DAYS=[0,1,2,4,8];
const deck=w=>{const d=[];
  if(w==="all"||w==="gl")D.GL.forEach((r,i)=>d.push({id:"g"+i,k:r[0],v:r[1],s:"Glossary",t:1}));
  if(w==="all"||w==="num")D.NUM.forEach((r,i)=>d.push({id:"n"+i,k:r[0],v:r[1],s:"Numbers",t:0}));
  if(w==="all"||w==="look")D.LOOK.forEach((r,i)=>d.push({id:"l"+i,k:r[0],v:r[1],s:"Look-alikes",t:0}));
  if(w==="all"||w==="spell")D.SPELL.forEach((r,i)=>d.push({id:"s"+i,k:r[1],v:r[0],s:"Spelling",t:1}));
  return d};
const isDue=id=>{const b=S.box[id];return !b||b.d<=Date.now()};
let RC={deck:"all",dir:"fwd"};
function recallCards(){
  setTitle("Recall cards","Spaced boxes");
  const dk=deck(RC.deck),due=dk.filter(x=>isDue(x.id)),learned=dk.filter(x=>S.box[x.id]&&S.box[x.id].b>=3).length;
  main.innerHTML=`<h1>Recall cards</h1><div class="chips" id="rd">${[["all","All"],["gl","Glossary"],["num","Numbers"],["look","Look-alikes"],["spell","Spelling"]].map(x=>chip(RC.deck===x[0],x[0],x[1])).join("")}</div>
  <div class="chips" id="rr">${[["fwd","Term → meaning"],["rev","Meaning → term"],["mix","Mixed"],["type","Type it first"]].map(x=>chip(RC.dir===x[0],x[0],x[1])).join("")}</div>
  <div class="card flat small">Due now <b>${due.length}</b> · New <b>${dk.filter(x=>!S.box[x.id]).length}</b> · Learned (box 3+) <b>${learned}</b> of ${dk.length}</div><div id="rb"></div>`;
  $$("#rd .chip").forEach(c=>c.onclick=()=>{RC.deck=c.dataset.v;recallCards()});$$("#rr .chip").forEach(c=>c.onclick=()=>{RC.dir=c.dataset.v;recallCards()});
  let q=shuffle(due).sort((a,b)=>((S.box[a.id]||{b:-1}).b)-((S.box[b.id]||{b:-1}).b)).slice(0,25),show=false,rev=false,typed="";
  const draw=()=>{
    if(!q.length){const nx=dk.map(x=>S.box[x.id]&&S.box[x.id].d).filter(Boolean).sort((a,b)=>a-b)[0];$("#rb").innerHTML=`<div class="card c">🎉 All caught up.${nx?`<div class="small mut">Next card is due ${new Date(nx).toLocaleDateString()}.</div>`:""}</div>`;return}
    const x=q[0],r=RC.dir==="rev"||(RC.dir==="mix"&&x.m)||(RC.dir==="type"&&true);
    if(x.m===undefined)x.m=RC.dir==="mix"?Math.random()<.5:false;
    const flipped=RC.dir==="rev"||(RC.dir==="mix"&&x.m);
    const front=RC.dir==="type"?x.v:flipped?x.v:x.k,back=RC.dir==="type"?x.k:flipped?x.k:x.v;
    $("#rb").innerHTML=`<div class="small mut c" style="margin:8px 0">${q.length} left this round · box ${(S.box[x.id]||{b:0}).b+1}/5</div>
    <div class="flash"><div class="k">${esc(x.s)}${RC.dir==="type"?" · type the term":""}</div><div class="t">${esc(front)}</div>
    ${RC.dir==="type"&&!show?`<input type="text" id="ti" placeholder="Type from memory" autocomplete="off" autocapitalize="off" style="margin-top:12px">`:""}
    ${show?`<div class="d" style="margin-top:12px">${esc(back)}</div>${RC.dir==="type"&&typed?`<div class="small mut">You typed: ${esc(typed)} ${matches(typed,back)?"✅":""}</div>`:""}`:""}</div>
    <div class="row" style="margin-top:12px;justify-content:center">${show?`<button class="btn" id="rm">✗ Missed</button><button class="btn pri" id="rg">✓ Got it</button>`:`<button class="btn pri" id="rs2">Show answer</button>`}</div>`;
    const up=ok=>{const b=S.box[x.id]||{b:0};b.b=ok?Math.min(4,b.b+1):0;b.d=Date.now()+(ok?DAYS[b.b]*864e5:0);S.box[x.id]=b;save();q.shift();if(!ok)q.push(x);show=false;typed="";draw()};
    if(show){$("#rm").onclick=()=>up(false);$("#rg").onclick=()=>up(true)}
    else{$("#rs2").onclick=()=>{const i=$("#ti");typed=i?i.value:"";show=true;draw()};const i=$("#ti");if(i)i.onkeydown=e=>{if(e.key==="Enter")$("#rs2").click()}}
  };draw();
}
/* list recall */
let LR={t:"all"};
function listRecall(n){
  setTitle("List recall","Recite the whole list");
  if(!(n>=0)||!D.LISTS[n]){
    const tp=["all",...new Set(D.LISTS.map(l=>l.t))];
    main.innerHTML=`<h1>List recall</h1><p class="small mut">Pick a list. Write every item (one per line or with commas). The app checks your key words.</p><div class="chips" id="lt">${tp.map(k=>chip(LR.t===k,k,k==="all"?"All":D.TOPICS[k].i+" "+D.TOPICS[k].s)).join("")}</div><button class="btn pri" id="lrnd">🎲 Random list</button><div id="ll"></div>`;
    const draw=()=>{$("#ll").innerHTML=D.LISTS.map((l,i)=>({l,i})).filter(x=>LR.t==="all"||x.l.t===LR.t).map(x=>{const s=S.lists[x.i];return `<a class="tile" href="#/recall/list/${x.i}" style="display:flex;margin:8px 0;gap:10px;align-items:center"><span style="flex:1"><b>${esc(x.l.ti)}</b><small>${esc(TN(x.l.t))} · ${x.l.items.length} items</small></span><span class="small">${s?s.best+"/"+x.l.items.length:"›"}</span></a>`}).join("")};
    $$("#lt .chip").forEach(c=>c.onclick=()=>{LR.t=c.dataset.v;$$("#lt .chip").forEach(x=>x.classList.remove("on"));c.classList.add("on");draw()});
    $("#lrnd").onclick=()=>go("#/recall/list/"+(Math.random()*D.LISTS.length|0));draw();return}
  const l=D.LISTS[n];
  main.innerHTML=`<h1>${esc(l.ti)}</h1><div class="card"><div class="q">${esc(l.q)}</div><textarea id="lx" rows="7" placeholder="Write every item you remember…"></textarea><div class="row"><button class="btn pri" id="lc">Check</button><button class="btn" id="ls">Show list</button></div><div id="lo"></div></div><div class="row"><a class="btn" href="#/recall/list">All lists</a><a class="btn" href="#/recall/list/${(n+1)%D.LISTS.length}" style="margin-left:auto">Next list ›</a></div>`;
  const out=hit=>{const got=hit.filter(Boolean).length;
    $("#lo").innerHTML=`<div class="fb ${got===l.items.length?"ok":"no"}"><b>${got}/${l.items.length} items</b></div>`+l.show.map((t,i)=>`<div class="small" style="margin:4px 0">${hit[i]===true?"✅":hit[i]===false?"❌":"•"} ${esc(t)}</div>`).join("")+`<div class="hook small"><b>Hook:</b> ${esc(l.hook)}</div>`;return got};
  $("#lc").onclick=()=>{const v=norm($("#lx").value);if(!v)return;
    const hit=l.items.map(it=>it.split("|").some(a=>{const x=norm(a);return x&&v.includes(x)}));
    const got=out(hit);const s=S.lists[n]||{best:0};s.best=Math.max(s.best,got);s.last=got;S.lists[n]=s;save()};
  $("#ls").onclick=()=>out(l.show.map(()=>null));
}
/* brain dump */
let BD={t:"a"};
function dump(){
  setTitle("Brain dump","Write it all, then compare");
  main.innerHTML=`<h1>Brain dump</h1><p class="small mut">Pick a lesson. Write everything you remember without looking. Then compare with the must-know list.</p><div class="chips" id="bt">${TK.map(k=>chip(BD.t===k,k,D.TOPICS[k].i+" "+D.TOPICS[k].s)).join("")}</div><textarea id="bx" rows="9" placeholder="Write everything you remember about this lesson…"></textarea><button class="btn pri" id="bc" style="margin-top:8px">Compare</button><div id="bo"></div>`;
  $$("#bt .chip").forEach(c=>c.onclick=()=>{BD.t=c.dataset.v;$$("#bt .chip").forEach(x=>x.classList.remove("on"));c.classList.add("on");$("#bo").innerHTML=""});
  $("#bc").onclick=()=>{const v=norm($("#bx").value),ms=[];(D.LESSONS[BD.t]||[]).forEach(s=>(s.must||[]).forEach(m=>ms.push(m)));
    const hit=ms.map(m=>{const tk=norm(m).split(" ").filter(w=>w.length>=5||/\d/.test(w));if(!tk.length)return false;return tk.filter(w=>v.includes(w)).length>=Math.ceil(tk.length*.4)});
    $("#bo").innerHTML=`<h3>Must-know checklist <span class="small mut" id="bs"></span></h3><p class="small mut">Pre-ticked if your words match. Tap to correct.</p>`+ms.map((m,i)=>`<label class="card flat" style="display:flex;gap:10px;align-items:flex-start;margin:6px 0"><input type="checkbox" data-b ${hit[i]?"checked":""} style="width:22px;height:22px;flex:none"><span class="small">${esc(m)}</span></label>`).join("");
    const upd=()=>{$("#bs").textContent="· "+$$("[data-b]:checked").length+"/"+ms.length};$$("[data-b]").forEach(c=>c.onchange=upd);upd()};
}

/* ---------- TIMELINE + ORDERING ---------- */
E.timeline=p=>{
  if(p[1]==="order")return orderGame(+p[2]);
  setTitle("Timeline","Dates and order");
  main.innerHTML=`<h1>Project timeline</h1><div class="tline">${D.TIMELINE.map(t=>`<div class="tli"><b>${esc(t[0])}</b> · ${esc(t[1])}<div class="small mut">${esc(t[2])}</div></div>`).join("")}</div>
  <h1 style="margin-top:20px">Ordering practice</h1><p class="small mut">Tap the steps in the right order.</p>`+D.ORDER.map((o,i)=>{const s=S.order[i];return `<a class="tile" href="#/timeline/order/${i}" style="display:flex;margin:8px 0;gap:10px;align-items:center"><span style="flex:1"><b>${esc(o[0])}</b><small>${o[2].length} steps</small></span><span class="small">${s?s.best+"/"+o[2].length:"›"}</span></a>`}).join("")+`<button class="btn pri" id="orn" style="margin-top:6px">🎲 Random set</button>`;
  $("#orn").onclick=()=>go("#/timeline/order/"+(Math.random()*D.ORDER.length|0));
};
function orderGame(n){
  const o=D.ORDER[n];if(!o)return E.timeline([]);
  setTitle("Ordering",o[0]);
  const items=shuffle(o[2].map((t,i)=>({t,i})));let seq=[];
  const draw=done=>{
    const left=items.filter(x=>!seq.includes(x.i));
    main.innerHTML=`<h1>${esc(o[0])}</h1><p class="small mut">${esc(o[1])}</p>
    <div class="card flat"><b>Your order</b>${seq.length?`<ol class="small">${seq.map((i,pos)=>`<li class="${done?(i===pos?"pass":"badr"):""}">${esc(o[2][i])}</li>`).join("")}</ol>`:`<div class="small mut">Tap a step below, first one first.</div>`}</div>
    ${done?"":left.map(x=>`<button class="opt" data-i="${x.i}">${esc(x.t)}</button>`).join("")}
    ${done?`<div class="card"><b>Correct order</b><ol class="small">${o[2].map(t=>`<li>${esc(t)}</li>`).join("")}</ol></div>`:""}
    <div class="row" style="margin-top:10px">${done?`<button class="btn pri" id="ag">Try again</button><a class="btn" href="#/timeline/order/${(n+1)%D.ORDER.length}" style="margin-left:auto">Next set ›</a>`:`<button class="btn" id="un" ${seq.length?"":"disabled"}>Undo</button><button class="btn" id="rs">Reset</button>`}</div>
    ${done?"":""}`;
    if(done){const got=seq.filter((i,pos)=>i===pos).length;main.insertAdjacentHTML("afterbegin",`<div class="fb ${got===o[2].length?"ok":"no"}"><b>${got}/${o[2].length} in the right place</b></div>`);
      const s=S.order[n]||{best:0};s.best=Math.max(s.best,got);S.order[n]=s;save();$("#ag").onclick=()=>orderGame(n);return}
    $$("[data-i]").forEach(b=>b.onclick=()=>{seq.push(+b.dataset.i);draw(seq.length===o[2].length)});
    $("#un").onclick=()=>{seq.pop();draw()};$("#rs").onclick=()=>{seq=[];draw()};
  };draw();
}

/* ---------- STEP-BY-STEP REQUEST CHECKER ---------- */
E.checker=()=>{
  setTitle("Request checker","The six checks, in order");
  const f=(id,l,inp)=>`<div><label class="f">${l}</label>${inp}</div>`;
  const sel=(id,opts,v)=>`<select id="${id}">${opts.map(o=>`<option value="${o[0]}" ${o[0]===v?"selected":""}>${o[1]}</option>`).join("")}</select>`;
  main.innerHTML=`<h1>Request checker</h1><p class="small mut">A request goes through six checks, in the paper’s order. The first failure stops it. Change the inputs and see which check refuses.</p>
  <div class="grid" style="grid-template-columns:1fr 1fr">
   ${f("","Requester",sel("rs",[["verified","Verified resident"],["pending","Pending verification"],["rejected","Rejected resident"]],"verified"))}
   ${f("","Amenity",sel("am",[["open","Open for booking"],["closed","Closed"]],"open"))}
   ${f("","Start day",sel("dy",[["future","In the future"],["past","In the past"]],"future"))}
   ${f("","Buffer (min)",sel("bf",[["0","0"],["30","30"],["60","60"]],"60"))}
   ${f("","New starts",`<input type="time" id="ns" value="15:00">`)}${f("","New ends",`<input type="time" id="ne" value="17:00">`)}
   ${f("","Opens",`<input type="time" id="oh" value="08:00">`)}${f("","Closes",`<input type="time" id="ch" value="22:00">`)}
   ${f("","Blocked time",sel("bk",[["none","None"],["yes","Yes (set below)"]],"none"))}${f("","Existing status",sel("es",[["approved","Approved"],["pending","Pending"],["cancelled","Cancelled"],["none","No booking"]],"approved"))}
   ${f("","Blocked from",`<input type="time" id="bs" value="12:00">`)}${f("","Blocked to",`<input type="time" id="be" value="13:00">`)}
   ${f("","Existing starts",`<input type="time" id="xs" value="10:00">`)}${f("","Existing ends",`<input type="time" id="xe" value="14:00">`)}
   ${f("","Chairs owned",`<input type="number" id="qo" value="20">`)}${f("","Committed + requested",`<div style="display:flex;gap:6px"><input type="number" id="qc" value="10"><input type="number" id="qr" value="5"></div>`)}
  </div><div id="cr" style="margin-top:12px"></div>`;
  const g=id=>$("#"+id).value,m=R.mins,hm=R.hm;
  const calc=()=>{
    const B=+g("bf"),ns=m(g("ns")),ne=m(g("ne")),oh=m(g("oh")),ch=m(g("ch")),bs=m(g("bs")),be=m(g("be")),xs=m(g("xs")),xe=m(g("xe")),qo=+g("qo"),qc=+g("qc"),qr=+g("qr");
    const S6=[
     ["1. Open amenity and verified resident",()=>g("rs")!=="verified"?"Only a verified resident can request (resident status is "+g("rs")+").":g("am")!=="open"?"The amenity is not open for booking.":"",""],
     ["2. End after start; start not in the past",()=>ne<=ns?"End must be later than start (T21).":g("dy")==="past"?"The start time is in the past.":"","trigger"],
     ["3. Within operating hours, one calendar day",()=>ns<oh||ne>ch?"Outside operating hours "+hm(oh)+" – "+hm(ch)+" (T19, T20).":"","trigger"],
     ["4. Not on a blocked date (buffer included)",()=>g("bk")==="yes"&&ns<be+B&&ne+B>bs?"Overlaps the blocked time "+hm(bs)+" – "+hm(be)+" (buffer included).":"","trigger"],
     ["5. No overlap with pending or approved reservations (buffer included)",()=>{const live=g("es")==="approved"||g("es")==="pending";return live&&ns<xe+B&&ne+B>xs?"Overlap rule (Equation 2): new "+hm(ns)+" – "+hm(ne)+" vs existing "+hm(xs)+" – "+hm(xe)+" + buffer "+B+" min. Constraint reservations_no_overlap.":""},"exclusion constraint"],
     ["6. Equipment available (Equation 4)",()=>qc+qr>qo?qc+" + "+qr+" = "+(qc+qr)+" > "+qo+": not enough equipment.":"","trigger + row lock"]];
    let stop=false,h="";
    S6.forEach(s=>{if(stop){h+=`<div class="card flat" style="opacity:.55">⏭ ${esc(s[0])} <span class="small mut">not reached</span></div>`;return}
      const msg=s[1]();if(msg){stop=true;h+=`<div class="card flat" style="border-color:var(--bad)">❌ <b>${esc(s[0])}</b><div class="small">${esc(msg)}</div>${s[2]?`<div class="small mut">Enforced by: ${s[2]}</div>`:""}</div>`}
      else h+=`<div class="card flat" style="border-color:var(--ok)">✅ ${esc(s[0])}${s[2]?` <span class="small mut">(${s[2]})</span>`:""}</div>`});
    h=`<div class="verdict ${stop?"no":"ok"}">${stop?"❌ Refused at the first failed check":"✅ All six checks pass"}<div class="small" style="font-weight:400">${stop?"Nothing is saved. The resident sees a clear message.":"Saved as Pending with the fee and deposit; the 48-hour hold starts. All in one transaction (request_reservation)."}</div></div>`+h;
    $("#cr").innerHTML=h};
  $$("select,input",main).forEach(e=>{e.oninput=calc;e.onchange=calc});calc();
};
};
