/* Lesson 4 engine: page replacement (FCFS/FIFO, LRU, Optimal) and CPU scheduling Gantt charts
   (FCFS, SJF, Non-preemptive Priority, Round Robin, SRTF, Preemptive Priority).
   Pure calculation + drawing helpers. Every answer in Lesson 4 (examples, drills, trainers, quizzes) comes from here,
   so the tables and charts always agree with the rules in the notes. No saved-progress data lives in this file. */
(function(){
const root = typeof window !== "undefined" ? window : globalThis;
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* =====================================================================
   PAGE REPLACEMENT
   algo: "FIFO" (the notes call it FCFS), "LRU", "OPT"
   Frames are slots: a new page goes in the first empty slot, and a replaced page's slot is reused (like the notebook tables).
   ===================================================================== */
const PAGE_NAME = {FIFO:"FCFS (FIFO)", LRU:"LRU", OPT:"Optimal"};
function pageSim(algo, refs, n){
  const frames = Array(n).fill(null), loaded = Array(n).fill(-1), last = {};
  const steps = []; let hits = 0, tie = false;
  refs.forEach((p, t) => {
    let slot = frames.indexOf(p), hit = slot >= 0, victim = null, why = "", full = false, detail = null;
    if (hit){
      hits++;
      why = `Page <b>${esc(p)}</b> is already in a frame → <b>HIT</b>.` + (algo === "LRU" ? ` Its counter resets to 0.` : algo === "FIFO" ? ` Nothing changes (FCFS ignores hits).` : ` Nothing changes.`);
    } else {
      slot = frames.indexOf(null);
      if (slot >= 0){
        why = `Page <b>${esc(p)}</b> is not in any frame → <b>PAGE FAULT</b>. There is an empty frame, so it goes into frame ${slot + 1}.`;
      } else {
        full = true;
        if (algo === "FIFO"){
          slot = loaded.indexOf(Math.min(...loaded)); detail = {order: frames.map((f, i) => ({page:f, at:loaded[i]})).sort((a, b) => a.at - b.at).map(x => x.page)};
          why = `Page <b>${esc(p)}</b> is not in any frame → <b>PAGE FAULT</b>, and the frames are full. Oldest page in memory (loaded first): <b>${esc(frames[slot])}</b> → replace it.`;
        } else if (algo === "LRU"){
          const cs = frames.map(f => t - last[f]); slot = cs.indexOf(Math.max(...cs)); detail = {counters: frames.map((f, i) => ({page:f, c:cs[i]}))};
          why = `Page <b>${esc(p)}</b> is not in any frame → <b>PAGE FAULT</b>, and the frames are full. Counters now: ${detail.counters.map(x => `${esc(x.page)} = ${x.c}`).join(", ")}. Highest counter is <b>${esc(frames[slot])}</b> (${cs[slot]}) → replace it.`;
        } else {
          const nxt = frames.map(f => { for (let j = t + 1; j < refs.length; j++) if (refs[j] === f) return j; return Infinity; });
          const far = Math.max(...nxt), cand = nxt.map((d, i) => d === far ? i : -1).filter(i => i >= 0);
          if (cand.length > 1) tie = true;
          slot = cand.reduce((b, i) => loaded[i] < loaded[b] ? i : b, cand[0]);
          detail = {next: frames.map((f, i) => ({page:f, at:nxt[i]})), far, cand: cand.length};
          why = `Page <b>${esc(p)}</b> is not in any frame → <b>PAGE FAULT</b>, and the frames are full. Look ahead for each page’s next use: ${detail.next.map(x => `${esc(x.page)} → ${x.at === Infinity ? "never again" : "reference #" + (x.at + 1)}`).join(", ")}. Farthest is <b>${esc(frames[slot])}</b>${far === Infinity ? " (never used again)" : ""} → replace it.${cand.length > 1 ? ` (Several pages are never used again; this reviewer replaces the one that has been in memory longest.)` : ""}`;
        }
        victim = frames[slot];
      }
      frames[slot] = p; loaded[slot] = t;
    }
    last[p] = t;
    steps.push({t, ref:p, hit, slot, victim, full, frames:frames.slice(), counters:frames.map(f => f === null ? null : t - last[f]), why, detail});
  });
  return {algo, refs:refs.slice(), n, steps, hits, faults:refs.length - hits, final:frames.slice(), tie};
}

/* drawing: the notebook table. upTo = how many columns are filled in (default all). cur = column to highlight. */
function pageTable(res, o){
  o = o || {}; const up = o.upTo === undefined ? res.steps.length : o.upTo, cnt = o.counters && res.algo === "LRU";
  let h = `<div class="tbl l4wrap"><table class="l4pt"><thead><tr><th class="rl">Ref</th>` + res.steps.map((s, i) => `<th class="${o.cur === i ? "cur" : ""}"><span class="${i < up && s.hit ? "hring" : ""}">${esc(s.ref)}</span></th>`).join("") + `</tr></thead><tbody>`;
  for (let r = 0; r < res.n; r++){
    h += `<tr><th class="rl">F${r + 1}</th>` + res.steps.map((s, i) => {
      if (i >= up) return `<td class="blank ${o.cur === i ? "cur" : ""}"></td>`;
      const v = s.frames[r], prev = i ? res.steps[i - 1].frames[r] : null, chg = v !== null && v !== prev;
      return `<td class="${chg ? "chg" : ""} ${o.cur === i ? "cur" : ""}">${v === null ? "" : esc(v)}${cnt && v !== null ? `<sup>${s.counters[r]}</sup>` : ""}</td>`; }).join("") + `</tr>`;
  }
  h += `<tr class="hf"><th class="rl"></th>` + res.steps.map((s, i) => i >= up ? `<td class="blank"></td>` : `<td class="${s.hit ? "hit" : "flt"}">${s.hit ? "✓" : "✗"}</td>`).join("") + `</tr></tbody></table></div>`;
  return h;
}
const pageSummary = res => `<b>Page hits: ${res.hits} / ${res.refs.length}</b> · <b>Page faults: ${res.faults}</b> (${esc(PAGE_NAME[res.algo])}, ${res.n} frames)`;
const pageFull = (res, o) => pageTable(res, o) + `<p class="small l4sum">✓ = page hit (circled in the notes) · ✗ = page fault · shaded = the page that was just brought in.<br>${pageSummary(res)}</p>`;

/* =====================================================================
   CPU SCHEDULING (all times are whole numbers)
   procs: [{id:"P1", at, bt, pr}] ; algo: FCFS, SJF, NPP (non-preemptive); RR, SRTF, PP (preemptive)
   Rules (from the notes): earlier arrival wins ties (FCFS); highest priority = 1; non-preemptive = once on the chart, it must finish its burst.
   Round Robin: a process that arrives while another is running (or exactly when its slice ends) joins the queue BEFORE the one that was just preempted.
   ===================================================================== */
const SCHED_NAME = {FCFS:"FCFS", SJF:"SJF (Shortest Job First)", NPP:"Non-Preemptive Priority", RR:"Round Robin", SRTF:"SRTF (Shortest Remaining Time First)", PP:"Preemptive Priority"};
const SCHED_SHORT = {FCFS:"FCFS", SJF:"SJF", NPP:"Non-Pre Priority", RR:"Round Robin", SRTF:"SRTF", PP:"Preemptive Priority"};
const PREEMPTIVE = {RR:true, SRTF:true, PP:true};
const num = id => parseInt(String(id).replace(/\D/g, ""), 10) || 0;
const byFCFS = (a, b) => a.at - b.at || num(a.id) - num(b.id);

function schedSim(algo, procsIn, q){
  const procs = procsIn.map(p => ({id:p.id, at:+p.at, bt:+p.bt, pr:p.pr === undefined || p.pr === null ? null : +p.pr}));
  const rem = {}, ct = {}, segs = []; procs.forEach(p => { rem[p.id] = p.bt; });
  let t = 0, left = procs.length;
  const arrived = tt => procs.filter(p => p.at <= tt && rem[p.id] > 0);
  const nextArrival = () => Math.min(...procs.filter(p => rem[p.id] > 0).map(p => p.at));
  const idle = () => { const nx = nextArrival(); segs.push({id:null, s:t, e:nx, ready:[], why:`Nobody has arrived yet, so the CPU is <b>idle</b> from ${t} to ${nx}.`, hint:"Nobody is waiting: the CPU is idle until the next arrival."}); t = nx; };
  const fmtReady = (list, f) => list.map(f).join(", ");

  if (algo === "FCFS" || algo === "SJF" || algo === "NPP"){
    const key = algo === "SJF" ? p => p.bt : algo === "NPP" ? p => p.pr : () => 0;
    const keyName = algo === "SJF" ? "burst time" : "priority";
    while (left){
      const ready = arrived(t).sort((a, b) => key(a) - key(b) || byFCFS(a, b));
      if (!ready.length){ idle(); continue; }
      const p = ready[0], tieN = ready.filter(x => key(x) === key(p)).length > 1;
      let hint = "", why = "";
      if (algo === "FCFS"){
        hint = `Ready at ${t}: ${fmtReady(ready, x => `${x.id} (AT ${x.at})`)}.`;
        why = `${hint} FCFS: the one that arrived first is <b>${p.id}</b>. It runs its whole burst (${p.bt}) → ${t} to ${t + p.bt}.`;
      } else {
        const lbl = algo === "SJF" ? "BT" : "priority";
        hint = `Ready at ${t}: ${fmtReady(ready, x => `${x.id} (${lbl} ${key(x)})`)}.`;
        why = `${hint} ${algo === "SJF" ? "Shortest burst" : "Highest priority (lowest number)"} is <b>${p.id}</b>${tieN ? ` (tie on ${keyName}, so FCFS: it arrived first)` : ""}. Non-preemptive, so it runs its whole burst (${p.bt}) → ${t} to ${t + p.bt}.`;
      }
      segs.push({id:p.id, s:t, e:t + p.bt, ready:ready.map(x => x.id), why, hint});
      t += p.bt; rem[p.id] = 0; ct[p.id] = t; left--;
    }
  } else if (algo === "SRTF" || algo === "PP"){
    const key = algo === "SRTF" ? p => rem[p.id] : p => p.pr, lbl = algo === "SRTF" ? "left" : "priority";
    let cur = null; // {id, s, ready, hint, startWhy}
    const close = (end, finished, nextId) => {
      if (!cur) return;
      const endWhy = finished ? `It finishes at ${end}.` : `At ${end} <b>${nextId}</b> takes over (preempts it).`;
      segs.push({id:cur.id, s:cur.s, e:end, ready:cur.ready, why:`${cur.startWhy} ${endWhy}`, hint:cur.hint}); cur = null;
    };
    while (left){
      const ready = arrived(t).sort((a, b) => key(a) - key(b) || byFCFS(a, b));
      if (!ready.length){ close(t, false, ""); idle(); continue; }
      const p = ready[0];
      if (cur && cur.id !== p.id){ const fin = rem[cur.id] === 0; close(t, fin, p.id); }
      if (!cur){
        const hint = `Ready at ${t}: ${fmtReady(ready, x => `${x.id} (${algo === "SRTF" ? rem[x.id] + " left" : "priority " + x.pr})`)}.`;
        const tieN = ready.filter(x => key(x) === key(p)).length > 1;
        cur = {id:p.id, s:t, ready:ready.map(x => x.id), hint, startWhy:`${hint} ${algo === "SRTF" ? "Shortest remaining time" : "Highest priority (lowest number)"} is <b>${p.id}</b>${tieN ? " (tie, so FCFS: it arrived first)" : ""}, so <b>${p.id}</b> runs from ${t}.`};
      }
      rem[p.id]--; t++;
      if (rem[p.id] === 0){ ct[p.id] = t; left--; close(t, true, ""); }
    }
    close(t, true, "");
  } else { // RR
    const Q = Math.max(1, +q || 1), queue = [], added = {};
    const addArr = tt => procs.filter(p => !added[p.id] && p.at <= tt).sort(byFCFS).forEach(p => { added[p.id] = 1; queue.push(p); });
    addArr(t);
    while (left){
      if (!queue.length){ idle(); addArr(t); continue; }
      const p = queue.shift(), run = Math.min(Q, rem[p.id]), before = [p.id, ...queue.map(x => x.id)];
      const s = t; t += run; rem[p.id] -= run; addArr(t);
      const fin = rem[p.id] === 0; if (!fin) queue.push(p); else { ct[p.id] = t; left--; }
      segs.push({id:p.id, s, e:t, ready:before, queueAfter:queue.map(x => x.id),
        hint:`Queue (front first): ${before.join(" → ")}.`,
        why:`Queue (front first): ${before.join(" → ")}. <b>${p.id}</b> is at the front and runs min(q = ${Q}, ${rem[p.id] + run} left) = ${run} → ${s} to ${t}. ${fin ? `${p.id} is finished.` : `${p.id} still needs ${rem[p.id]}, so it goes to the back of the queue.`}`});
    }
  }
  const tat = {}, wt = {}; procs.forEach(p => { tat[p.id] = ct[p.id] - p.at; wt[p.id] = tat[p.id] - p.bt; });
  const sum = o => procs.reduce((s, p) => s + o[p.id], 0);
  return {algo, q:algo === "RR" ? Math.max(1, +q || 1) : null, procs, segs, ct, tat, wt, sumWT:sum(wt), sumTAT:sum(tat), avgWT:sum(wt) / procs.length, avgTAT:sum(tat) / procs.length, end:t, hasIdle:segs.some(s => !s.id)};
}

/* drawing */
const hue = id => (num(id) * 47 + 190) % 360;
function gantt(res, o){
  o = o || {}; const up = o.upTo === undefined ? res.segs.length : o.upTo, U = o.unit || 28, segs = res.segs.slice(0, up);
  if (!segs.length) return `<div class="tbl l4wrap"><div class="l4g l4g0"><span class="muted small">The chart is empty so far.</span></div></div>`;
  let h = `<div class="tbl l4wrap${o.upTo !== undefined ? " l4end" : ""}"><div class="l4g" role="img" aria-label="Gantt chart">`;
  segs.forEach((s, i) => {
    h += `<div class="l4s ${s.id ? "" : "idle"} ${o.cur === i ? "cur" : ""}" style="width:${Math.max(30, (s.e - s.s) * U)}px;--h:${s.id ? hue(s.id) : 0}"><b>${s.id ? s.id : "idle"}</b><i class="a">${s.s}</i>${i === segs.length - 1 ? `<i class="z">${s.e}</i>` : ""}</div>`;
  });
  return h + `</div></div>`;
}

function procTable(res, o){
  o = o || {}; const showPr = res.procs.some(p => p.pr !== null), results = o.results, left = o.left;
  let h = `<div class="tbl l4wrap"><table class="l4tb"><tr><th>P</th><th>AT</th><th>BT</th>${showPr ? "<th>Priority</th>" : ""}${left ? "<th>Left</th>" : ""}${results ? "<th>CT</th><th>TAT</th><th>WT</th>" : ""}</tr>`;
  res.procs.forEach(p => { h += `<tr class="${left && left[p.id] === 0 ? "done" : ""}"><td><b style="color:hsl(${hue(p.id)} 55% 45%)">${p.id}</b></td><td>${p.at}</td><td>${p.bt}</td>${showPr ? `<td>${p.pr}</td>` : ""}${left ? `<td>${left[p.id]}</td>` : ""}${results ? `<td>${res.ct[p.id]}</td><td>${res.tat[p.id]}</td><td>${res.wt[p.id]}</td>` : ""}</tr>`; });
  if (results) h += `<tr class="avg"><td colspan="${3 + (showPr ? 1 : 0) + (left ? 1 : 0)}"><b>Total / Average</b></td><td></td><td>${res.sumTAT} / ${fmt(res.avgTAT)}</td><td>${res.sumWT} / ${fmt(res.avgWT)}</td></tr>`;
  return h + `</table></div>`;
}
const fmt = x => String(Math.round(x * 100) / 100);
const orderText = res => res.segs.filter(s => s.id).map(s => s.id).join(" → ");
const segText = res => res.segs.map(s => `${s.id || "idle"} (${s.s}–${s.e})`).join(" | ");
function schedFull(res, o){
  o = o || {};
  return (o.noTable ? "" : procTable(res)) + `<p class="small" style="margin:.4rem 0 .1rem"><b>Gantt chart</b>${res.algo === "RR" ? ` (time slice q = ${res.q})` : ""}</p>` + gantt(res) +
    `<p class="small l4sum">Completion time = the time on the right edge of a process’s last block. TAT = CT − AT. WT = TAT − BT.</p>` + procTable(res, {results:true});
}

/* =====================================================================
   PROBLEM GENERATORS (random but always clean: no idle gaps, no unclear ties in Optimal)
   ===================================================================== */
function genPage(algo, o){
  o = o || {};
  for (let k = 0; k < 400; k++){
    const letters = Math.random() < .3, n = o.frames || pick([3, 3, 4]), len = R(11, 16), poolN = R(n + 1, n + 2);
    const pool = (letters ? "ABCDEF" : "123456").slice(0, poolN).split("");
    const refs = []; for (let i = 0; i < len; i++){ let p = pick(pool); if (i && Math.random() < .12) p = refs[i - 1]; refs.push(p); }
    const res = pageSim(algo, refs, n);
    if (res.tie) continue;
    if (res.hits < Math.ceil(len * .25) || res.hits > Math.floor(len * .65)) continue;
    if (new Set(refs).size <= n) continue;
    return res;
  }
  return pageSim(algo, "2 3 1 2 4 1 2 3 2 1 4 2 3 4 2".split(" "), 3);
}
function genProcs(algo, o){
  o = o || {};
  for (let k = 0; k < 400; k++){
    const n = o.n || R(5, 6), pr = algo === "NPP" || algo === "PP";
    const procs = []; let at = 0;
    for (let i = 0; i < n; i++){ procs.push({id:"P" + (i + 1), at, bt:R(1, algo === "RR" ? 6 : 8), pr:pr ? R(1, 4) : null}); at += R(0, 3); }
    const q = algo === "RR" ? pick([1, 2, 3]) : null, res = schedSim(algo, procs, q);
    if (res.hasIdle) continue;
    if (res.end > (algo === "RR" ? 30 : 34)) continue;
    if (algo === "SRTF" || algo === "PP"){ if (res.segs.length <= n) continue; }       // want at least one preemption
    if (algo === "RR" && res.segs.length < n + 2) continue;
    return res;
  }
  return schedSim(algo, [{id:"P1", at:0, bt:3, pr:2}, {id:"P2", at:1, bt:2, pr:1}, {id:"P3", at:2, bt:4, pr:3}], 2);
}

/* =====================================================================
   FIXED EXAMPLES (used in the notes and as lab presets)
   ===================================================================== */
const EX = {
  page_fifo1: "2 3 1 2 4 1 2 3 2 1 4 2 3 4 2".split(" "),   // from the class notes (5 hits out of 15 with 3 frames)
  page_fifo2: "A B C D A C B D A B C".split(" "),            // from the class notes (3 frames)
  page_lru:   "1 2 3 2 4 2 1 2 4 2 3 4".split(" "),          // LRU example shape from the class notes (3 frames)
  page_opt:   "7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1".split(" "),
  sjf: [["P1",0,3],["P2",2,4],["P3",3,2],["P4",4,5],["P5",6,10],["P6",8,7],["P7",7,3],["P8",9,2],["P9",10,1],["P10",12,4]].map(([id, at, bt]) => ({id, at, bt, pr:null})),
  fcfs: [["P1",0,5],["P2",1,3],["P3",2,8],["P4",3,2],["P5",4,4]].map(([id, at, bt]) => ({id, at, bt, pr:null})),
  npp: [["P1",0,4,2],["P2",1,3,1],["P3",2,5,3],["P4",3,2,1],["P5",4,4,2]].map(([id, at, bt, pr]) => ({id, at, bt, pr})),
  rr: [["P1",0,5],["P2",1,3],["P3",2,1],["P4",3,2],["P5",4,3]].map(([id, at, bt]) => ({id, at, bt, pr:null})),
  srtf: [["P1",0,7],["P2",1,3],["P3",2,1],["P4",4,4],["P5",6,2]].map(([id, at, bt]) => ({id, at, bt, pr:null})),
  pp: [["P1",0,5,2],["P2",1,3,1],["P3",2,4,3],["P4",4,2,1],["P5",6,3,2]].map(([id, at, bt, pr]) => ({id, at, bt, pr}))
};

root.SIM = {esc, R, pick, shuffle, PAGE_NAME, SCHED_NAME, SCHED_SHORT, PREEMPTIVE, pageSim, pageTable, pageFull, pageSummary, schedSim, gantt, procTable, schedFull, orderText, segText, genPage, genProcs, EX, hue, num, fmt};
})();
