/* Lesson 4: problem generators (unlimited practice) and Lab tools for page replacement and Gantt charts.
   Loaded after lesson3_labs.js. Adds to window.GEN and window.LABS (the Lab page lists every key of window.LABS).
   Every answer comes from window.SIM (lesson4_engine.js). */
(function(){
const S = window.SIM, {R, pick, shuffle, esc} = window.BIN;
const $ = (el, s) => el.querySelector(s), $$ = (el, s) => [...el.querySelectorAll(s)];
const uniq = a => a.filter((x, i) => a.indexOf(x) === i);
const refStr = r => `<span class="mono">${r.map(esc).join(" ")}</span>`;
const opts = (right, wrong, pool) => { const o = uniq([right, ...wrong]); for (const x of (pool || [])) if (o.length < 4 && !o.includes(x)) o.push(x); return o.slice(0, 4); };

/* timers started by the labs are cleared when you leave the page */
const TT = []; const prevStop = window.LAB_STOP;
window.LAB_STOP = () => { prevStop(); while (TT.length){ const t = TT.pop(); clearTimeout(t); clearInterval(t); } };
/* keep the newest column / block in view: scroll each table or chart sideways to the current step (or to the end while a chart is being built) */
const follow = root => $$(root, ".l4wrap").forEach(w => { const c = w.querySelector(".cur");
  if (c){ const a = w.getBoundingClientRect(), b = c.getBoundingClientRect(); w.scrollLeft += (b.left + b.width / 2) - (a.left + a.width / 2); }
  else if (w.classList.contains("l4end")) w.scrollLeft = w.scrollWidth; });
const record = (k, pts, n) => { try { if (window.APP_PRACTICE) window.APP_PRACTICE(k, pts, n); } catch(_){} };

/* ===================================================================== generators */
const PA = ["FIFO", "LRU", "OPT"], NP = ["FCFS", "SJF", "NPP"], PRE = ["RR", "SRTF", "PP"];
const pHead = res => `<b>${S.PAGE_NAME[res.algo]}</b>, <b>${res.n} frames</b>. Reference string: ${refStr(res.refs)}.`;
const pFull = res => S.pageFull(res, {counters:true});
const same3 = (needDiff) => { // the same string and frames under all three rules (Optimal never has an unclear tie)
  let o, f, l;
  for (let k = 0; k < 80; k++){ o = S.genPage("OPT"); f = S.pageSim("FIFO", o.refs, o.n); l = S.pageSim("LRU", o.refs, o.n); if (!needDiff || f.hits !== l.hits) break; }
  return {o, f, l};
};
const swapAt = (txt, i) => { const a = txt.split(" → "); if (i + 1 < a.length) [a[i], a[i + 1]] = [a[i + 1], a[i]]; return a.join(" → "); };
const sHead = res => `<b>${S.SCHED_NAME[res.algo]}</b>${res.algo === "RR" ? ` (time slice q = ${res.q})` : ""}. ${S.procTable(res)}`;
const sFull = res => S.schedFull(res, {noTable:true});
const atTime = (res, t) => res.segs.find(s => s.s <= t && t < s.e);
const orderQ = (res, alts) => {
  const right = S.orderText(res), a = res.segs.length;
  return opts(right, alts.map(S.orderText).filter(x => x !== right), [swapAt(right, 0), swapAt(right, 1), swapAt(right, 2), swapAt(right, 3)]);
};
const procAtQ = (res, mk) => { const s = pick(res.segs), t = s.s + R(0, s.e - s.s - 1), b = atTime(res, t);
  return {type:"input", ans:b.id, a:[b.id, String(S.num(b.id))], q:`${mk} Which process is running at time <b>${t}</b>? (type it like P3)`, c:"Find the block that covers this time. A block runs from its left time up to (not including) its right time.", e:`<p>At time ${t} the block <b>${b.id}</b> (${b.s}–${b.e}) is on the CPU.</p>` + sFull(res)}; };
const pickP = res => pick(res.procs);
const waitQ = (res, mk) => { const p = pickP(res); return {type:"input", chk:"num", ans:String(res.wt[p.id]), q:`${mk} What is the <b>waiting time</b> of <b>${p.id}</b>? (WT = TAT − BT)`, c:"First find its completion time (the right edge of its last block), then CT − AT − BT.", e:`<div class="calc">CT(${p.id}) = ${res.ct[p.id]}${"\n"}TAT = CT − AT = ${res.ct[p.id]} − ${p.at} = ${res.tat[p.id]}${"\n"}WT  = TAT − BT = ${res.tat[p.id]} − ${p.bt} = <span class="g">${res.wt[p.id]}</span></div>` + sFull(res)}; };
const ctQ = (res, mk) => { const p = pickP(res); return {type:"input", chk:"num", ans:String(res.ct[p.id]), q:`${mk} At what time does <b>${p.id}</b> <b>finish</b> (completion time)?`, c:"Look at the right edge of its last block.", e:`<p><b>${p.id}</b> finishes at <b>${res.ct[p.id]}</b>.</p>` + sFull(res)}; };
const sumWaitQ = (res, mk) => ({type:"input", chk:"num", ans:String(res.sumWT), q:`${mk} What is the <b>total waiting time</b> of all processes (add up every WT)?`, c:"For each process: WT = CT − AT − BT. Then add them.", e:`<p>WT: ${res.procs.map(p => `${p.id} = ${res.wt[p.id]}`).join(", ")} → total <b>${res.sumWT}</b>.</p>` + S.procTable(res, {results:true})});
const endQ = (res, mk) => ({type:"input", chk:"num", ans:String(res.end), q:`${mk} At what time does the <b>last block</b> of the Gantt chart end?`, c:"With no idle time this is the sum of all the burst times plus the first arrival time.", e:`<p>The chart ends at <b>${res.end}</b>.</p>` + sFull(res)});
const chartQ = (res, alts, mk) => { const right = S.segText(res), parts = right.split(" | "), pool = [];
  for (let i = 0; i + 1 < parts.length; i++){ const c = parts.slice(); [c[i], c[i + 1]] = [c[i + 1], c[i]]; pool.push(c.join(" | ")); }
  for (let i = 0; i < parts.length; i++){ const c = parts.slice(), m = c[i].match(/^(\S+) \((\d+)–(\d+)\)$/); if (m) { c[i] = `${m[1]} (${m[2]}–${+m[3] + 1})`; pool.push(c.join(" | ")); } }
  return {type:"mc", q:`${mk} Which Gantt chart is correct?`, o:opts(right, alts.map(S.segText).filter(x => x !== right), shuffle(pool)), c:"Check the first block, then who comes next at each finishing time.", e:sFull(res)}; };

Object.assign(window.GEN, {
 pagerep:[
  () => { const res = S.genPage(pick(PA)); return {type:"input", chk:"num", ans:String(res.hits), q:`${pHead(res)} How many page <b>hits</b>?`, c:"A hit = the page is already in a frame. Draw the table and circle the hits.", e:pFull(res)}; },
  () => { const res = S.genPage(pick(PA)); return {type:"input", chk:"num", ans:String(res.faults), q:`${pHead(res)} How many page <b>faults</b>?`, c:"Faults = number of references − hits. The first pages (empty frames) are faults.", e:pFull(res)}; },
  () => { const res = S.genPage(pick(PA)); return {type:"input", chk:"num", ans:String(res.faults - res.n), q:`${pHead(res)} How many times is a page actually <b>replaced</b> (a fault when the frames were already full)?`, c:"The first " + res.n + " faults only fill the empty frames: no page is replaced.", e:`<p>Faults ${res.faults} − the first ${res.n} (empty frames) = <b>${res.faults - res.n}</b> replacements.</p>` + pFull(res)}; },
  () => { const res = S.genPage(pick(PA)); const set = r => "{" + r.final.slice().sort().join(", ") + "}", right = set(res);
    const pool = uniq(res.refs), wrong = []; for (let i = 0; i < 40 && wrong.length < 3; i++){ const w = "{" + shuffle(pool).slice(0, res.n).sort().join(", ") + "}"; if (w !== right && !wrong.includes(w)) wrong.push(w); }
    return {type:"mc", q:`${pHead(res)} Which pages are in the frames after the <b>last</b> reference?`, o:opts(right, wrong), c:"Read the last column of the table.", e:pFull(res)}; },
  () => { const res = S.genPage(pick(PA)), s = pick(res.steps.filter(x => !x.hit && x.full)), before = res.steps[s.t - 1].frames;
    const o = opts(s.victim, before.filter(x => x !== s.victim), shuffle(uniq(res.refs)).filter(x => x !== s.ref).concat([s.ref]));
    const clue = res.algo === "FIFO" ? "FCFS replaces the oldest page: which one came in first?" : res.algo === "LRU" ? "Work out the counters: replace the highest." : "Look to the right: replace the page used farthest away (or never).";
    return {type:"mc", q:`${pHead(res)} At reference <b>#${s.t + 1}</b> (page <b>${esc(s.ref)}</b>) the frames are full and it is a fault. Which page is replaced?`, o, c:clue, e:`<p>${s.why}</p>` + pFull(res)}; },
  () => { const res = S.genPage("LRU"), cand = res.steps.filter(s => s.t >= 3 && s.counters.some(c => c !== null && c > 0));
    const s = pick(cand.length ? cand : res.steps.slice(3)), idx = pick(s.frames.map((f, i) => i).filter(i => s.frames[i] !== null && s.counters[i] > 0).concat([0]));
    return {type:"input", chk:"num", ans:String(s.counters[idx]), q:`${pHead(res)} After reference <b>#${s.t + 1}</b>, what is the <b>counter</b> of page <b>${esc(s.frames[idx])}</b>? (Every step +1, a hit resets to 0.)`, c:"Count how many steps ago the page was last used (the step it was loaded or hit is 0).", e:`<p>Counter of ${esc(s.frames[idx])} after #${s.t + 1}: <b>${s.counters[idx]}</b>.</p>` + pFull(res)}; },
  () => { const {o, f, l} = same3(true), right = f.hits > l.hits ? "FCFS" : "LRU";
    return {type:"mc", q:`Same string and frames: ${refStr(o.refs)} with <b>${o.n} frames</b>. Which gives <b>fewer page faults</b>: FCFS or LRU?`, o:opts(right, ["FCFS", "LRU"].filter(x => x !== right).concat(["Both give the same number", "It depends on the algorithm’s counters only"])), c:"Work out both tables and compare the hits (more hits = fewer faults).", e:`<p>Page hits: FCFS ${f.hits}, LRU ${l.hits} (Optimal ${o.hits}). So <b>${right}</b> has fewer faults.</p>` + S.pageFull(f) + S.pageFull(l, {counters:true})}; },
  () => { const {o, f, l} = same3(false); const lruMore = l.hits > f.hits, eq = l.hits === f.hits;
    return {type:"tf", q:`Same string and frames: ${refStr(o.refs)} with <b>${o.n} frames</b>. LRU gets <b>more page hits</b> than FCFS.`, a:lruMore, c:"Work out both tables and compare the hits.", e:`<p>LRU ${l.hits} hits, FCFS ${f.hits} hits${eq ? " (equal, so the statement is false)" : ""}.</p>` + S.pageFull(l, {counters:true}) + S.pageFull(f)}; }
 ],
 nonpre:[
  () => { const al = pick(NP), res = S.genProcs(al); return {type:"mc", q:`${sHead(res)} What is the order in which the processes run?`, o:orderQ(res, NP.filter(a => a !== al).map(a => S.schedSim(a, res.procs))), c:al === "FCFS" ? "Order of arrival." : al === "SJF" ? "Among the arrived: shortest burst first." : "Among the arrived: priority 1 first; equal = FCFS.", e:sFull(res)}; },
  () => { const res = S.genProcs(pick(NP)); return procAtQ(res, sHead(res)); },
  () => { const res = S.genProcs(pick(NP)), p = pick(res.procs.slice(1)), st = res.segs.find(s => s.id === p.id).s; return {type:"input", chk:"num", ans:String(st), q:`${sHead(res)} At what time does <b>${p.id}</b> <b>start</b> running?`, c:"It starts when the process before it ends.", e:`<p>${p.id} starts at <b>${st}</b>.</p>` + sFull(res)}; },
  () => { const res = S.genProcs(pick(NP)); return ctQ(res, sHead(res)); },
  () => { const res = S.genProcs(pick(NP)); return waitQ(res, sHead(res)); },
  () => { const res = S.genProcs(pick(NP)); return sumWaitQ(res, sHead(res)); },
  () => { const res = S.genProcs(pick(NP)); return endQ(res, sHead(res)); },
  () => { const al = pick(NP), res = S.genProcs(al), alts = NP.filter(a => a !== al).map(a => S.schedSim(a, res.procs)); return chartQ(res, alts, sHead(res)); },
  () => { const res = S.genProcs(pick(NP)), ids = shuffle(res.procs.map(p => p.id)), a = ids[0], b = ids[1], ia = res.segs.findIndex(s => s.id === a), ib = res.segs.findIndex(s => s.id === b);
    return {type:"tf", q:`${sHead(res)} <b>${a}</b> runs <b>before</b> <b>${b}</b>.`, a:ia < ib, c:"Draw the chart and see which block is further to the left.", e:`<p>${a} runs at ${res.segs[ia].s}–${res.segs[ia].e} and ${b} at ${res.segs[ib].s}–${res.segs[ib].e}, so the statement is ${ia < ib ? "true" : "false"}.</p>` + sFull(res)}; },
  () => { const al = pick(["SJF", "NPP"]), res = S.genProcs(al);
    return {type:"mc", q:`${sHead(res)} Which process runs <b>last</b>?`, o:opts(res.segs[res.segs.length - 1].id, res.procs.map(p => p.id)), c:al === "SJF" ? "The longest job waits until the end." : "The worst priority (biggest number) waits until the end, unless it arrived before others.", e:sFull(res)}; }
 ],
 preempt:[
  () => { const al = pick(PRE), res = S.genProcs(al), nonp = {RR:"FCFS", SRTF:"SJF", PP:"NPP"}[al], alts = [S.schedSim(nonp, res.procs), S.schedSim(pick(PRE.filter(a => a !== al)), res.procs, res.q || 2)];
    return {type:"mc", q:`${sHead(res)} What is the order of the blocks in the Gantt chart?`, o:orderQ(res, alts), c:al === "RR" ? "Each block is at most q long; unfinished processes go to the back of the queue." : al === "SRTF" ? "Whenever a process arrives, compare its burst with the time LEFT of the running one." : "A better-priority arrival takes the CPU at once; equal priority does not.", e:sFull(res)}; },
  () => { const res = S.genProcs(pick(PRE)); return {type:"input", chk:"num", ans:String(res.segs.length), q:`${sHead(res)} How many <b>blocks</b> does the Gantt chart have? (Count every block, even if the same process appears again.)`, c:"A preempted process shows up again later as a new block.", e:`<p><b>${res.segs.length}</b> blocks.</p>` + sFull(res)}; },
  () => { const res = S.genProcs(pick(PRE)); return procAtQ(res, sHead(res)); },
  () => { const res = S.genProcs(pick(PRE)); return ctQ(res, sHead(res)); },
  () => { const res = S.genProcs(pick(PRE)); return waitQ(res, sHead(res)); },
  () => { const res = S.genProcs(pick(PRE)); return sumWaitQ(res, sHead(res)); },
  () => { const res = S.genProcs(pick(PRE)), p = pick(res.procs), n = res.segs.filter(s => s.id === p.id).length;
    return {type:"input", chk:"num", ans:String(n), q:`${sHead(res)} In how many separate <b>blocks</b> does <b>${p.id}</b> appear in the Gantt chart?`, c:"Count the boxes with its name.", e:`<p><b>${p.id}</b> appears in <b>${n}</b> block(s).</p>` + sFull(res)}; },
  () => { const al = pick(["SRTF", "PP"]), res = S.genProcs(al), p = pick(res.procs), t = pick(res.segs).s, ran = res.segs.filter(s => s.e <= t && s.id === p.id).reduce((a, s) => a + s.e - s.s, 0) + res.segs.filter(s => s.s < t && s.e > t && s.id === p.id).reduce((a, s) => a + t - s.s, 0);
    return {type:"input", chk:"num", ans:String(p.bt - ran), q:`${sHead(res)} How much burst time does <b>${p.id}</b> still have <b>left</b> at time <b>${t}</b>?`, c:"Burst time minus the time it has already used on the CPU before this time.", e:`<p>${p.id} has used ${ran} of ${p.bt}, so <b>${p.bt - ran}</b> is left at time ${t}.</p>` + sFull(res)}; },
  () => { const al = pick(PRE), res = S.genProcs(al), nonp = {RR:"FCFS", SRTF:"SJF", PP:"NPP"}[al]; return chartQ(res, [S.schedSim(nonp, res.procs), S.schedSim(pick(PRE.filter(a => a !== al)), res.procs, res.q || 2)], sHead(res)); }
 ]
});

/* ===================================================================== LAB: page replacement */
const PRESETS_PAGE = [
  ["Your notes (FCFS) 2 3 1 2 4…", "FIFO", 3, S.EX.page_fifo1], ["Your notes A B C D…", "FIFO", 3, S.EX.page_fifo2],
  ["LRU example", "LRU", 3, S.EX.page_lru], ["Optimal example", "OPT", 3, S.EX.page_opt]];
const parseRefs = s => String(s).trim().split(/[\s,]+/).filter(Boolean).map(x => x.toUpperCase()).slice(0, 30);

function pageWatch(body){
  const st = {algo:"FIFO", n:3, refs:S.EX.page_fifo1.slice(), k:0};
  body.innerHTML = `<div class="stack">
   <div class="row"><div class="seg" id="wa"><button data-a="FIFO" class="on">FCFS</button><button data-a="LRU">LRU</button><button data-a="OPT">Optimal</button></div>
   <div class="field" style="width:96px"><label>Frames</label><select id="wn"><option>2</option><option selected>3</option><option>4</option><option>5</option></select></div></div>
   <div class="field"><label>Reference string (space or comma between pages)</label><input type="text" id="wr" autocomplete="off" autocapitalize="characters" spellcheck="false"></div>
   <div class="chips" id="wp">${PRESETS_PAGE.map((p, i) => `<button class="chip" data-p="${i}">${p[0]}</button>`).join("")}<button class="chip" data-p="r">🎲 New random string</button></div>
   <div class="row"><button class="btn" id="wb">◀ Back</button><button class="btn pri" id="wnx">Next ▸</button><button class="btn" id="wau">▶ Auto</button><button class="btn" id="wall">⏭ Show all</button><button class="btn ghost" id="wrs">Reset</button></div>
   <div id="wt"></div><div class="l4msg" id="wm"></div></div>`;
  let auto = null;
  const stopAuto = () => { if (auto){ clearInterval(auto); auto = null; $(body, "#wau").textContent = "▶ Auto"; } };
  const draw = () => {
    $$(body, "#wa button").forEach(b => b.classList.toggle("on", b.dataset.a === st.algo));
    $(body, "#wn").value = String(st.n);
    if (st.refs.length < 2){ $(body, "#wt").innerHTML = ""; $(body, "#wm").className = "l4msg no"; $(body, "#wm").textContent = "Type at least 2 pages in the reference string."; return; }
    const res = S.pageSim(st.algo, st.refs, st.n), len = res.steps.length; st.k = Math.max(0, Math.min(st.k, len));
    $(body, "#wt").innerHTML = S.pageTable(res, {upTo:st.k, cur:st.k - 1, counters:true}); follow($(body, "#wt"));
    const m = $(body, "#wm"), rule = {FIFO:"FCFS: replace the oldest page.", LRU:"LRU: +1 every step, a hit resets to 0, replace the highest counter.", OPT:"Optimal: replace the page whose next use is the farthest."}[st.algo];
    if (st.k === 0){ m.className = "l4msg"; m.innerHTML = `Press <b>Next ▸</b> to go one reference at a time. <i>${rule}</i>`; }
    else { const s = res.steps[st.k - 1]; m.className = "l4msg " + (s.hit ? "ok" : "no"); m.innerHTML = `<b>#${st.k} · page ${esc(s.ref)}:</b> ${s.why}` + (st.k === len ? `<br><br>${S.pageSummary(res)}` : ""); }
    $(body, "#wb").disabled = st.k === 0; $(body, "#wnx").disabled = st.k >= len; $(body, "#wall").disabled = st.k >= len;
    if (st.k >= len) stopAuto();
  };
  const syncInput = () => { $(body, "#wr").value = st.refs.join(" "); };
  $$(body, "#wa button").forEach(b => b.onclick = () => { st.algo = b.dataset.a; st.k = 0; stopAuto(); draw(); });
  $(body, "#wn").onchange = e => { st.n = +e.target.value; st.k = 0; stopAuto(); draw(); };
  $(body, "#wr").oninput = e => { st.refs = parseRefs(e.target.value); st.k = 0; stopAuto(); draw(); };
  $$(body, "#wp .chip").forEach(c => c.onclick = () => { stopAuto();
    if (c.dataset.p === "r"){ const r = S.genPage(st.algo, {frames:st.n}); st.refs = r.refs.slice(); }
    else { const p = PRESETS_PAGE[+c.dataset.p]; st.algo = p[1]; st.n = p[2]; st.refs = p[3].slice(); }
    st.k = 0; syncInput(); draw(); });
  $(body, "#wnx").onclick = () => { stopAuto(); st.k++; draw(); };
  $(body, "#wb").onclick = () => { stopAuto(); st.k--; draw(); };
  $(body, "#wall").onclick = () => { stopAuto(); st.k = 999; draw(); };
  $(body, "#wrs").onclick = () => { stopAuto(); st.k = 0; draw(); };
  $(body, "#wau").onclick = () => { if (auto) return stopAuto(); if (st.k >= st.refs.length) st.k = 0; auto = setInterval(() => { st.k++; draw(); }, 1400); TT.push(auto); $(body, "#wau").textContent = "⏸ Pause"; draw(); };
  syncInput(); draw();
}

function pageTry(body){
  const st = {algo:"FIFO", n:3, exam:false, mix:false, res:null, i:0, phase:"hf", ans:[], hint:false, saved:false};
  const make = () => { const a = st.mix ? pick(PA) : st.algo; st.res = S.genPage(a, {frames:st.n}); st.i = 0; st.phase = "hf"; st.ans = []; st.hint = false; st.saved = false; };
  const ruleTxt = a => ({FIFO:"FCFS: the page that has been in memory the <b>longest</b> is replaced.", LRU:"LRU: +1 every step, a hit resets to 0, the <b>highest counter</b> is replaced.", OPT:"Optimal: the page whose next use is <b>farthest</b> away (or never) is replaced."}[a]);
  const frameChips = (frames, counters) => `<div class="l4frames">${frames.map((f, i) => f === null ? `<span class="emp">–</span>` : `<span>${esc(f)}${counters && counters[i] !== null ? `<sup>${counters[i]}</sup>` : ""}</span>`).join("")}</div>`;
  const setup = () => `<div class="stack">
    <div class="row"><div class="seg" id="ta"><button data-a="FIFO" class="${!st.mix && st.algo === "FIFO" ? "on" : ""}">FCFS</button><button data-a="LRU" class="${!st.mix && st.algo === "LRU" ? "on" : ""}">LRU</button><button data-a="OPT" class="${!st.mix && st.algo === "OPT" ? "on" : ""}">Optimal</button><button data-a="mix" class="${st.mix ? "on" : ""}">Mixed</button></div>
    <div class="seg" id="tn"><button data-n="3" class="${st.n === 3 ? "on" : ""}">3 frames</button><button data-n="4" class="${st.n === 4 ? "on" : ""}">4 frames</button></div></div>
    <div class="row"><div class="seg" id="tm"><button data-m="g" class="${!st.exam ? "on" : ""}">💡 Guided (feedback each step)</button><button data-m="e" class="${st.exam ? "on" : ""}">📝 Exam (feedback at the end)</button></div><button class="btn sm" id="tnew">🎲 New problem</button></div></div>`;
  const draw = () => {
    const res = st.res, len = res.steps.length;
    let h = setup() + `<p class="small muted" style="margin:.6rem 0 0"><b>${S.PAGE_NAME[res.algo]}</b>, ${res.n} frames. ${ruleTxt(res.algo)}</p>`;
    if (st.i >= len){ h += results(); body.innerHTML = h; bind(); return; }
    const s = res.steps[st.i], prev = st.i ? res.steps[st.i - 1] : null, prevFrames = prev ? prev.frames : Array(res.n).fill(null);
    const now = prev && res.algo === "LRU" && !st.exam ? prev.counters.map(c => c === null ? null : c + 1) : null;
    h += `<p class="small" style="margin:.7rem 0 0">Reference <b>${st.i + 1}</b> of ${len}. The table shows your finished columns.</p>` + S.pageTable(res, {upTo:st.i, cur:st.i, counters:!st.exam});
    const a = st.ans[st.i] || (st.ans[st.i] = {});
    if (st.phase === "hf"){
      h += `<div class="l4q"><div class="ask">Page <b>${esc(s.ref)}</b> is asked for. Frames right now${now ? " (counters after +1)" : ""}:</div>${frameChips(prevFrames, now)}<div class="ask">Is page <b>${esc(s.ref)}</b> already in a frame?</div><div class="l4btns"><button class="btn" data-hf="1">✓ Yes, page hit</button><button class="btn" data-hf="0">✗ No, page fault</button></div></div>`;
    } else if (st.phase === "victim"){
      const pgs = uniq(prevFrames.filter(x => x !== null));
      h += `<div class="l4q">${!st.exam && a.hfMsg ? `<div class="l4msg ${a.hfOK ? "ok" : "no"}">${a.hfMsg}</div>` : ""}<div class="ask">Page ${esc(s.ref)} is a fault and the frames are full. Frames right now${now ? " (counters after +1)" : ""}:</div>${frameChips(prevFrames, now)}<div class="ask">Which page is replaced?</div>
        <div class="l4btns">${pgs.map(x => `<button class="btn pbtn" data-v="${esc(x)}">${esc(x)}</button>`).join("")}</div>
        ${!st.exam ? `<p style="margin:.6rem 0 0"><button class="btn ghost sm" id="thint">💡 Hint</button></p>` : ""}${st.hint ? `<div class="l4msg hint">${hintFor(s, res)}</div>` : ""}</div>`;
    } else { // feedback (guided only)
      h += `<div class="l4q">${a.hfMsg ? `<div class="l4msg ${a.hfOK ? "ok" : "no"}">${a.hfMsg}</div>` : ""}${a.vMsg ? `<div class="l4msg ${a.vOK ? "ok" : "no"}">${a.vMsg}</div>` : ""}<div class="l4msg">${s.why}</div><button class="btn pri" id="tnext">${st.i + 1 < len ? "Next ▸" : "See results ✓"}</button></div>`;
    }
    body.innerHTML = h; bind();
  };
  const hintFor = (s, res) => res.algo === "FIFO" ? `Order they came in (oldest first): ${s.detail.order.map(esc).join(" → ")}.` : res.algo === "LRU" ? `Counters now: ${s.detail.counters.map(x => `${esc(x.page)} = ${x.c}`).join(", ")}. Replace the highest.` : `Next use: ${s.detail.next.map(x => `${esc(x.page)} → ${x.at === Infinity ? "never" : "#" + (x.at + 1)}`).join(", ")}. Replace the farthest.`;
  const advance = () => { st.i++; st.phase = "hf"; st.hint = false; draw(); };
  const results = () => {
    const res = st.res; let ok = 0, tot = 0, wrong = [];
    st.ans.forEach((a, i) => { if (a.hfOK !== undefined){ tot++; if (a.hfOK) ok++; else wrong.push(`#${i + 1} (page ${esc(res.steps[i].ref)}): you said ${a.hf ? "hit" : "fault"}, it was a ${res.steps[i].hit ? "hit" : "fault"}.`); }
      if (a.vOK !== undefined){ tot++; if (a.vOK) ok++; else wrong.push(`#${i + 1} (page ${esc(res.steps[i].ref)}): you replaced ${esc(a.v)}; correct was ${esc(res.steps[i].victim)}.`); } });
    if (!st.saved){ st.saved = true; record("pagerep", ok, tot); }
    const pct = tot ? Math.round(ok / tot * 100) : 0;
    return `<div class="card center" style="margin:.8rem 0"><div class="muted small">Your decisions</div><div class="l4score">${ok} / ${tot} · ${pct}%</div><p class="muted" style="margin:.2rem 0 0">${pct === 100 ? "Perfect! Try Exam mode or a Mixed problem. 🏆" : pct >= 75 ? "Good. Check the misses below. 💪" : "Re-read the rule, then try again. 🌱"}</p></div>
      ${wrong.length ? `<div class="l4msg no"><b>Review</b><ul style="margin:.3rem 0 0;padding-left:1.1rem">${wrong.map(w => `<li>${w}</li>`).join("")}</ul></div>` : ""}
      <p class="small" style="margin:.8rem 0 0"><b>The full table</b></p>${S.pageFull(res, {counters:true})}
      <div class="row"><button class="btn pri" id="tnew2">🎲 New problem</button><button class="btn" id="tsame">↻ Same problem again</button></div>`;
  };
  const bind = () => {
    follow(body);
    $$(body, "#ta button").forEach(b => b.onclick = () => { if (b.dataset.a === "mix") st.mix = true; else { st.mix = false; st.algo = b.dataset.a; } make(); draw(); });
    $$(body, "#tn button").forEach(b => b.onclick = () => { st.n = +b.dataset.n; make(); draw(); });
    $$(body, "#tm button").forEach(b => b.onclick = () => { st.exam = b.dataset.m === "e"; make(); draw(); });
    ["#tnew", "#tnew2"].forEach(id => { const b = $(body, id); if (b) b.onclick = () => { make(); draw(); }; });
    const same = $(body, "#tsame"); if (same) same.onclick = () => { st.i = 0; st.phase = "hf"; st.ans = []; st.hint = false; st.saved = false; draw(); };
    const res = st.res, s = res.steps[st.i], a = st.ans[st.i];
    $$(body, "[data-hf]").forEach(b => b.onclick = () => { const said = b.dataset.hf === "1"; a.hf = said; a.hfOK = said === s.hit;
      a.hfMsg = a.hfOK ? `✓ Right: ${s.hit ? "a page hit" : "a page fault"}.` : `✗ It is a ${s.hit ? "page hit" : "page fault"}: page ${esc(s.ref)} ${s.hit ? "is" : "is not"} in the frames.`;
      if (!s.hit && s.full){ st.phase = "victim"; draw(); } else if (st.exam) advance(); else { st.phase = "fb"; draw(); } });
    $$(body, "[data-v]").forEach(b => b.onclick = () => { a.v = b.dataset.v; a.vOK = a.v === s.victim;
      a.vMsg = a.vOK ? `✓ Yes, replace ${esc(s.victim)}.` : `✗ Not quite: the page to replace is ${esc(s.victim)}.`;
      if (st.exam) advance(); else { st.phase = "fb"; draw(); } });
    const h = $(body, "#thint"); if (h) h.onclick = () => { st.hint = true; draw(); };
    const nx = $(body, "#tnext"); if (nx) nx.onclick = advance;
  };
  make(); draw();
}

window.LABS.pages = {name:"Page Replacement", icon:"🧩", topic:"pagerep", render(el){
  el.innerHTML = `<div class="card stack"><div><h3>FCFS · LRU · Optimal</h3><p class="muted small">Watch a problem solved one reference at a time, then switch to <b>Try it yourself</b>: you decide hit or fault, and which page to replace.</p></div>
   <div class="seg" id="pm"><button data-m="w" class="on">👀 Watch it solved</button><button data-m="t">✍️ Try it yourself</button></div><div id="pb"></div></div>`;
  const body = $(el, "#pb"), go = m => { $$(el, "#pm button").forEach(b => b.classList.toggle("on", b.dataset.m === m)); window.LAB_STOP(); m === "w" ? pageWatch(body) : pageTry(body); };
  $$(el, "#pm button").forEach(b => b.onclick = () => go(b.dataset.m)); go("w");
}};

/* ===================================================================== LABS: Gantt charts */
const usesPr = a => a === "NPP" || a === "PP";
const leftAt = (res, k) => { const left = {}; res.procs.forEach(p => { left[p.id] = p.bt; }); res.segs.slice(0, k).forEach(s => { if (s.id) left[s.id] -= s.e - s.s; }); return left; };
const exProcs = a => ({FCFS:S.EX.fcfs, SJF:S.EX.sjf, NPP:S.EX.npp, RR:S.EX.rr, SRTF:S.EX.srtf, PP:S.EX.pp}[a]).map(p => ({...p}));
const ALGO_BTN = (algos, cur) => algos.map(a => `<button data-a="${a}" class="${a === cur ? "on" : ""}">${S.SCHED_SHORT[a]}</button>`).join("");
const RULE = {FCFS:"The process that arrived first runs first, until it finishes.", SJF:"Among the arrived processes, the shortest burst goes first; it runs to the end.", NPP:"Among the arrived processes, the best priority (1 = highest) goes first; equal = FCFS; it runs to the end.",
  RR:"The front of the queue runs for at most q, then goes to the back if unfinished. A new arrival joins the queue before the process that was just stopped.", SRTF:"The process with the least time LEFT runs. A new arrival with less time left than the running one preempts it.", PP:"The best priority (1 = highest) runs. A new arrival with a better priority preempts; an equal one does not."};

function ganttWatch(body, cfg){
  const st = {algo:cfg.algos[0], procs:exProcs(cfg.algos[0]), q:2, k:0};
  body.innerHTML = `<div class="stack"><div class="seg" id="ga">${ALGO_BTN(cfg.algos, st.algo)}</div>
   <p class="small muted" id="grule" style="margin:0"></p>
   <div id="grows"></div>
   <div class="row"><button class="btn sm" id="gadd">＋ Add process</button><div class="chips" id="gex"></div></div>
   <div class="row"><button class="btn" id="gb">◀ Back</button><button class="btn pri" id="gn">Next ▸</button><button class="btn" id="gau">▶ Auto</button><button class="btn" id="gall">⏭ Show all</button><button class="btn ghost" id="grs">Reset</button></div>
   <div id="gout"></div></div>`;
  let auto = null;
  const stopAuto = () => { if (auto){ clearInterval(auto); auto = null; $(body, "#gau").textContent = "▶ Auto"; } };
  const rows = () => { const pr = usesPr(st.algo), rr = st.algo === "RR";
    $(body, "#grows").innerHTML = `<div class="l4plist"><div class="l4prow ${pr ? "" : "nopr"}"><small></small><small>Arrival (AT)</small><small>Burst (BT)</small>${pr ? "<small>Priority</small>" : ""}<small></small></div>` +
      st.procs.map((p, i) => `<div class="l4prow ${pr ? "" : "nopr"}"><b>${p.id}</b><input type="number" inputmode="numeric" min="0" data-f="at" data-i="${i}" value="${p.at}" aria-label="${p.id} arrival time"><input type="number" inputmode="numeric" min="1" data-f="bt" data-i="${i}" value="${p.bt}" aria-label="${p.id} burst time">${pr ? `<input type="number" inputmode="numeric" min="1" data-f="pr" data-i="${i}" value="${p.pr === null ? 1 : p.pr}" aria-label="${p.id} priority">` : ""}<button class="x" data-del="${i}" aria-label="Remove ${p.id}">✕</button></div>`).join("") + `</div>` +
      (rr ? `<div class="l4row2" style="margin-top:.6rem"><span class="small"><b>Time slice q</b></span><input type="number" inputmode="numeric" min="1" id="gq" value="${st.q}"></div>` : "");
    $(body, "#grule").innerHTML = "<b>" + S.SCHED_NAME[st.algo] + ":</b> " + RULE[st.algo];
    $$(body, "#ga button").forEach(b => b.classList.toggle("on", b.dataset.a === st.algo));
    $(body, "#gex").innerHTML = `<button class="chip" data-x="ex">${st.algo === "SJF" ? "Your notebook example" : "Example"}</button><button class="chip" data-x="rnd">🎲 Random</button>`;
    $$(body, "[data-f]").forEach(inp => inp.oninput = e => { const p = st.procs[+inp.dataset.i], v = parseInt(inp.value, 10); p[inp.dataset.f] = isNaN(v) ? NaN : v; st.k = 0; stopAuto(); out(); });
    $$(body, "[data-del]").forEach(b => b.onclick = () => { if (st.procs.length <= 1) return; st.procs.splice(+b.dataset.del, 1); st.procs.forEach((p, i) => { p.id = "P" + (i + 1); }); st.k = 0; stopAuto(); rows(); out(); });
    const gq = $(body, "#gq"); if (gq) gq.oninput = () => { const v = parseInt(gq.value, 10); st.q = isNaN(v) ? NaN : v; st.k = 0; stopAuto(); out(); };
    $$(body, "[data-x]").forEach(c => c.onclick = () => { stopAuto(); if (c.dataset.x === "ex"){ st.procs = exProcs(st.algo); st.q = st.algo === "RR" ? 2 : st.q; } else { const r = S.genProcs(st.algo); st.procs = r.procs.map(p => ({...p})); if (r.q) st.q = r.q; } st.k = 0; rows(); out(); });
  };
  const valid = () => st.procs.every(p => Number.isInteger(p.at) && p.at >= 0 && Number.isInteger(p.bt) && p.bt >= 1 && (!usesPr(st.algo) || (Number.isInteger(p.pr) && p.pr >= 1))) && (st.algo !== "RR" || (Number.isInteger(st.q) && st.q >= 1));
  const out = () => {
    const o = $(body, "#gout");
    if (!valid()){ o.innerHTML = `<div class="l4msg no">Fill every box with a whole number (arrival 0 or more, burst 1 or more${usesPr(st.algo) ? ", priority 1 or more" : ""}${st.algo === "RR" ? ", time slice 1 or more" : ""}).</div>`; return; }
    const res = S.schedSim(st.algo, st.procs.map(p => ({...p, pr:usesPr(st.algo) ? p.pr : null})), st.q), len = res.segs.length; st.k = Math.max(0, Math.min(st.k, len));
    const done = st.k === len;
    let h = S.procTable(res, {left:leftAt(res, st.k), results:done}) + `<p class="small" style="margin:.4rem 0 .1rem"><b>Gantt chart</b></p>` + S.gantt(res, {upTo:st.k, cur:st.k - 1});
    if (st.k === 0) h += `<div class="l4msg">Press <b>Next ▸</b> to place the first block.</div>`;
    else { const s = res.segs[st.k - 1]; h += `<div class="l4msg ${s.id ? "ok" : ""}"><b>Block ${st.k}${s.id ? " · " + s.id : ""} (${s.s}–${s.e}):</b> ${s.why}</div>`; }
    if (done) h += `<p class="small l4sum">Finished at time ${res.end}. TAT = CT − AT · WT = TAT − BT · Average WT = ${S.fmt(res.avgWT)} · Average TAT = ${S.fmt(res.avgTAT)}.</p>`;
    o.innerHTML = h; follow(o);
    $(body, "#gb").disabled = st.k === 0; $(body, "#gn").disabled = done; $(body, "#gall").disabled = done; if (done) stopAuto();
  };
  $$(body, "#ga button").forEach(b => b.onclick = () => { stopAuto(); st.algo = b.dataset.a; st.procs = exProcs(st.algo); st.q = 2; st.k = 0; rows(); out(); });
  $(body, "#gadd").onclick = () => { if (st.procs.length >= 10) return; const last = st.procs[st.procs.length - 1]; st.procs.push({id:"P" + (st.procs.length + 1), at:last ? last.at + 1 : 0, bt:3, pr:usesPr(st.algo) ? 2 : null}); st.k = 0; stopAuto(); rows(); out(); };
  $(body, "#gn").onclick = () => { stopAuto(); st.k++; out(); };
  $(body, "#gb").onclick = () => { stopAuto(); st.k--; out(); };
  $(body, "#gall").onclick = () => { stopAuto(); st.k = 999; out(); };
  $(body, "#grs").onclick = () => { stopAuto(); st.k = 0; out(); };
  $(body, "#gau").onclick = () => { if (auto) return stopAuto(); if (!valid()) return; auto = setInterval(() => { st.k++; out(); }, 1500); TT.push(auto); $(body, "#gau").textContent = "⏸ Pause"; };
  rows(); out();
}

function ganttTry(body, cfg){
  const st = {algo:cfg.algos[0], exam:false, res:null, k:0, phase:"pick", ans:[], hint:false, saved:false, bonus:null};
  const make = () => { st.res = S.genProcs(st.algo); st.k = 0; st.phase = "pick"; st.ans = []; st.hint = false; st.saved = false; st.bonus = null; };
  const setup = () => `<div class="stack"><div class="seg" id="ta">${ALGO_BTN(cfg.algos, st.algo)}</div>
    <div class="row"><div class="seg" id="tm"><button data-m="g" class="${!st.exam ? "on" : ""}">💡 Guided (feedback each block)</button><button data-m="e" class="${st.exam ? "on" : ""}">📝 Exam (feedback at the end)</button></div><button class="btn sm" id="tnew">🎲 New problem</button></div>
    <p class="small muted" style="margin:0"><b>${S.SCHED_NAME[st.algo]}:</b> ${RULE[st.algo]}</p></div>`;
  const pbtn = id => `<button class="btn pbtn" data-p="${id}" style="border-color:hsl(${S.hue(id)} 55% 48%)">${id}</button>`;
  const draw = () => {
    const res = st.res, segs = res.segs, len = segs.length;
    let h = setup() + `<p class="small" style="margin:.8rem 0 .2rem"><b>${S.SCHED_NAME[res.algo]}</b>${res.algo === "RR" ? ` · time slice q = ${res.q}` : ""}. Build the Gantt chart block by block.</p>`;
    if (st.k >= len){ h += results(); body.innerHTML = h; bind(); return; }
    const seg = segs[st.k], left = leftAt(res, st.k), a = st.ans[st.k] || (st.ans[st.k] = {});
    h += S.procTable(res, {left}) + S.gantt(res, {upTo:st.k});
    if (st.phase === "pick"){
      const un = res.procs.filter(p => left[p.id] > 0);
      h += `<div class="l4q"><div class="ask">Time <b>${seg.s}</b>. Which process runs next?</div><div class="l4btns">${un.map(p => pbtn(p.id)).join("")}</div>${!st.exam ? `<p style="margin:.6rem 0 0"><button class="btn ghost sm" id="thint">💡 Hint</button></p>` : ""}${st.hint ? `<div class="l4msg hint">${seg.hint}</div>` : ""}</div>`;
    } else if (st.phase === "end"){
      h += `<div class="l4q"><div class="ask">${st.exam ? `This block starts at ${seg.s}.` : `<b>${seg.id}</b> starts at ${seg.s}.`} It runs until time:</div><div class="l4row2"><input type="number" inputmode="numeric" id="tend" placeholder="time" autocomplete="off"><button class="btn pri" id="tgo">Check</button></div>
        <p class="tiny muted" style="margin:.5rem 0 0">${res.algo === "RR" ? "At most one time slice, or less if it finishes." : usesPr(res.algo) || res.algo === "SRTF" ? "Until it finishes, or until a better process arrives and preempts it." : "Non-preemptive: until its whole burst is done."}</p></div>`;
    } else {
      h += `<div class="l4q"><div class="l4msg ${a.pickOK ? "ok" : "no"}">${a.pickOK ? `✓ ${seg.id} is correct.` : `✗ You chose ${a.pick}; the process to run is <b>${seg.id}</b>.`}</div><div class="l4msg ${a.endOK ? "ok" : "no"}">${a.endOK ? `✓ It ends at ${seg.e}.` : `✗ You said ${isNaN(a.end) ? "nothing" : a.end}; it ends at <b>${seg.e}</b>.`}</div><div class="l4msg">${seg.why}</div><button class="btn pri" id="tnext">${st.k + 1 < len ? "Next block ▸" : "See results ✓"}</button></div>`;
    }
    body.innerHTML = h; bind();
  };
  const next = () => { st.k++; st.phase = "pick"; st.hint = false; draw(); };
  const results = () => {
    const res = st.res; let ok = 0, tot = 0; const wrong = [];
    st.ans.forEach((a, i) => { const s = res.segs[i]; tot += 2; if (a.pickOK) ok++; if (a.endOK) ok++;
      if (!a.pickOK || !a.endOK) wrong.push(`Block ${i + 1} (${s.s}–${s.e}, ${s.id}): you said ${a.pick}${a.endOK ? "" : ", ends " + (isNaN(a.end) ? "–" : a.end)}. ${s.why}`); });
    if (!st.saved){ st.saved = true; record(cfg.topic, ok, tot); }
    const pct = tot ? Math.round(ok / tot * 100) : 0;
    return `<div class="card center" style="margin:.8rem 0"><div class="muted small">Your blocks (process + end time)</div><div class="l4score">${ok} / ${tot} · ${pct}%</div><p class="muted" style="margin:.2rem 0 0">${pct === 100 ? "A perfect chart! 🏆" : pct >= 75 ? "Good. Check the misses below. 💪" : "Re-read the rule, then try again. 🌱"}</p></div>
      ${wrong.length ? `<div class="l4msg no"><b>Review</b><ul style="margin:.3rem 0 0;padding-left:1.1rem">${wrong.map(w => `<li>${w}</li>`).join("")}</ul></div>` : ""}
      <p class="small" style="margin:.8rem 0 0"><b>The correct chart</b></p>${S.gantt(res)}
      <div class="l4q"><div class="ask">Bonus: what is the <b>total waiting time</b> of all processes? (WT = CT − AT − BT, then add)</div><div class="l4row2"><input type="number" inputmode="numeric" id="tb" ${st.bonus !== null ? "disabled" : ""}><button class="btn" id="tbgo" ${st.bonus !== null ? "disabled" : ""}>Check</button></div>
        ${st.bonus !== null ? `<div class="l4msg ${st.bonus === res.sumWT ? "ok" : "no"}">${st.bonus === res.sumWT ? "✓ Correct." : `✗ The total is <b>${res.sumWT}</b>.`}</div>` + S.procTable(res, {results:true}) : ""}</div>
      <div class="row"><button class="btn pri" id="tnew2">🎲 New problem</button><button class="btn" id="tsame">↻ Same problem again</button></div>`;
  };
  const bind = () => {
    follow(body);
    $$(body, "#ta button").forEach(b => b.onclick = () => { st.algo = b.dataset.a; make(); draw(); });
    $$(body, "#tm button").forEach(b => b.onclick = () => { st.exam = b.dataset.m === "e"; make(); draw(); });
    ["#tnew", "#tnew2"].forEach(id => { const b = $(body, id); if (b) b.onclick = () => { make(); draw(); }; });
    const same = $(body, "#tsame"); if (same) same.onclick = () => { st.k = 0; st.phase = "pick"; st.ans = []; st.hint = false; st.saved = false; st.bonus = null; draw(); };
    const seg = st.res.segs[st.k], a = st.ans[st.k];
    $$(body, "[data-p]").forEach(b => b.onclick = () => { a.pick = b.dataset.p; a.pickOK = a.pick === seg.id; st.phase = "end"; st.hint = false; draw(); const i = $(body, "#tend"); if (i) i.focus(); });
    const go = $(body, "#tgo"), inp = $(body, "#tend");
    if (go){ const sub = () => { const v = parseInt(inp.value, 10); if (isNaN(v)){ inp.focus(); return; } a.end = v; a.endOK = v === seg.e; if (st.exam) next(); else { st.phase = "fb"; draw(); } }; go.onclick = sub; inp.onkeydown = e => { if (e.key === "Enter"){ e.preventDefault(); sub(); } }; }
    const nx = $(body, "#tnext"); if (nx) nx.onclick = next;
    const h = $(body, "#thint"); if (h) h.onclick = () => { st.hint = true; draw(); };
    const bg = $(body, "#tbgo"); if (bg){ const t = $(body, "#tb"); const sub = () => { const v = parseInt(t.value, 10); if (isNaN(v)) return; st.bonus = v; draw(); }; bg.onclick = sub; t.onkeydown = e => { if (e.key === "Enter"){ e.preventDefault(); sub(); } }; }
  };
  make(); draw();
}

const ganttLab = cfg => ({name:cfg.name, icon:cfg.icon, topic:cfg.topic, render(el){
  el.innerHTML = `<div class="card stack"><div><h3>${cfg.title}</h3><p class="muted small">Watch a problem solved block by block (you can type your own processes), then switch to <b>Try it yourself</b>: you pick who runs and when the block ends.</p></div>
   <div class="seg" id="gm"><button data-m="w" class="on">👀 Watch it solved</button><button data-m="t">✍️ Try it yourself</button></div><div id="gb2"></div></div>`;
  const body = $(el, "#gb2"), go = m => { $$(el, "#gm button").forEach(b => b.classList.toggle("on", b.dataset.m === m)); window.LAB_STOP(); m === "w" ? ganttWatch(body, cfg) : ganttTry(body, cfg); };
  $$(el, "#gm button").forEach(b => b.onclick = () => go(b.dataset.m)); go("w");
}});
window.LABS.gantt1 = ganttLab({name:"Gantt: Non-Preemptive", icon:"⏱️", topic:"nonpre", algos:NP, title:"FCFS · SJF · Non-preemptive priority"});
window.LABS.gantt2 = ganttLab({name:"Gantt: Preemptive", icon:"⏳", topic:"preempt", algos:PRE, title:"Round Robin · SRTF · Preemptive priority"});
})();
