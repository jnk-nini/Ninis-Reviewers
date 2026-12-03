/* Lesson 4: Page Replacement and CPU Scheduling (Gantt charts).
   Adds 3 topics and their notes. Loaded after lesson3_notes.js and lesson4_engine.js (appends, never reorders, so saved progress stays valid).
   "From your notes" boxes follow the wording of the handwritten class notes dated 11/20. Every table and chart below is drawn by the engine. */
(function(){
const S = window.SIM, EX = S.EX;
const steps = (res, label) => `<details class="l4why"><summary>${label || "Show the reasoning, step by step"}</summary><ol class="l4steps">${res.segs.map(s => `<li>${s.why}</li>`).join("")}</ol></details>`;
const pageSteps = (res, only) => `<details class="l4why"><summary>Show the reasoning for each reference</summary><ol class="l4steps">${res.steps.filter(s => !only || (!s.hit && s.full)).map(s => `<li><b>#${s.t + 1}</b> (ref ${S.esc(s.ref)}): ${s.why}</li>`).join("")}</ol></details>`;
const ex = (algo, procs, q) => S.schedSim(algo, procs, q);
const pg = (algo, refs, n) => S.pageSim(algo, refs, n);
const A1 = pg("FIFO", EX.page_fifo1, 3), A2 = pg("FIFO", EX.page_fifo2, 3), L1 = pg("LRU", EX.page_lru, 3), O1 = pg("OPT", EX.page_opt, 3);
const C_F = pg("FIFO", EX.page_fifo1, 3), C_L = pg("LRU", EX.page_fifo1, 3), C_O = pg("OPT", EX.page_fifo1, 3);
const G_FCFS = ex("FCFS", EX.fcfs), G_SJF = ex("SJF", EX.sjf), G_NPP = ex("NPP", EX.npp), G_RR = ex("RR", EX.rr, 2), G_RR1 = ex("RR", EX.rr, 1), G_SRTF = ex("SRTF", EX.srtf), G_PP = ex("PP", EX.pp);

window.TOPICS.push(
  { id:"pagerep", icon:"🧩", name:"Page Replacement (FCFS, LRU, Optimal)",              short:"Page Replace",   slides:"Lesson 4 · Class notes 11/20" },
  { id:"nonpre",  icon:"⏱️", name:"Non-Preemptive Scheduling (FCFS, SJF, Priority)",     short:"Non-Preemptive", slides:"Lesson 4 · Class notes 11/20" },
  { id:"preempt", icon:"⏳", name:"Preemptive Scheduling (Round Robin, SRTF, Priority)", short:"Preemptive",     slides:"Lesson 4 · Class notes 11/20" }
);

Object.assign(window.NOTES, {
/* ------------------------------------------------------------------ */
pagerep:{
 big:"Memory has only a few <b>frames</b>. When a page that is <i>not</i> in a frame is asked for (a <b>page fault</b>), one page must be <b>replaced</b>. FCFS, LRU and Optimal are three different rules for choosing which one.",
 lab:"pages",
 sections:[
 {h:"The basics: reading and drawing the table", html:`
  <div class="box ppt"><b>From your notes</b><ul>
  <li>The <b>reference string</b> is written across the top (2 3 1 2 4 …).</li>
  <li>Each row below it is a <b>frame</b> (①, ②, ③ …).</li>
  <li><b>Page hit</b> = the page is already in a frame. It is <b>circled</b>.</li>
  <li>The score is written as <b>page hit 5/15</b> (hits ÷ number of references).</li></ul></div>
  <div class="tbl"><table><tr><th>Word</th><th>Meaning</th></tr>
  <tr><td><b>Reference string</b></td><td>The pages the program asks for, <b>in order</b>.</td></tr>
  <tr><td><b>Frame</b></td><td>One slot of memory that can hold one page. The question tells you how many (3 or 4).</td></tr>
  <tr><td><b>Page hit</b></td><td>The page asked for is <b>already</b> in a frame. Nothing is replaced. ✓</td></tr>
  <tr><td><b>Page fault</b></td><td>The page is <b>not</b> in a frame. It must be brought in. If the frames are full, one page is replaced. ✗</td></tr></table></div>
  <p><b>Start of every problem:</b> the frames are empty, so the first pages just fill the empty frames from top to bottom. Those first references are always faults.</p>
  <div class="box hook"><b>Memory hook</b><b>“Is it in the frames? Yes = circle it. No = fault, then the rule picks the victim.”</b></div>
  <div class="box trap"><b>Common trap</b>Faults and hits always add up to the number of references. Hits 5/15 means 10 faults.</div>`},
 {h:"FCFS (First Come, First Served) page replacement", html:`
  <p><b>Rule:</b> on a fault with full frames, replace the page that has been in memory the <b>longest</b> (the oldest). A hit changes nothing. FCFS is also called FIFO.</p>
  <p>Your first notebook example: 3 frames, reference string <span class="mono">2 3 1 2 4 1 2 3 2 1 4 2 3 4 2</span>.</p>
  ${S.pageFull(A1)}
  ${pageSteps(A1)}
  <p>Another example from your notes: 3 frames, <span class="mono">A B C D A C B D A B C</span>.</p>
  ${S.pageFull(A2)}
  <div class="box tip"><b>How to do it fast</b>Number the pages by when they came in: 1st in, 2nd in, 3rd in. When a fault happens, the <b>1st in</b> is replaced, and the new page becomes the <b>newest</b>. The replaced slot is reused, so the rows rotate: row ①, then ②, then ③, then ① again.</div>`},
 {h:"LRU (Least Recently Used): the counters", html:`
  <div class="box ppt"><b>From your notes</b><ul>
  <li>Least Recently Used (LRU)</li>
  <li>based on <b>counters</b></li>
  <li><b>every step increments by one</b></li>
  <li><b>a hit resets the counter to 0</b></li>
  <li>replace the allocation with the <b>highest counter</b></li></ul></div>
  <p>Each page in a frame carries a small counter (the small raised number). 3 frames, reference string <span class="mono">1 2 3 2 4 2 1 2 4 2 3 4</span>:</p>
  ${S.pageFull(L1, {counters:true})}
  ${pageSteps(L1)}
  <div class="box tip"><b>How to do it</b>1) New page loaded or hit page → its counter is <b>0</b>. 2) Every <b>other</b> page in a frame goes <b>+1</b>. 3) On a fault with full frames, replace the page with the <b>highest counter</b> (the one not used for the longest time). Then the new page starts at 0.</div>
  <div class="box trap"><b>Common trap</b>A <b>hit</b> still counts as using the page: its counter goes back to 0. FCFS ignores hits, but LRU does not.</div>`},
 {h:"Optimal: look ahead", html:`
  <div class="box ppt"><b>From your notes</b><b>Optimal</b> – page fault → look for the <b>farthest</b> instruction from the current position in the reference string, then replace.</div>
  <p>On a fault with full frames, look at the <b>rest of the reference string</b> (to the right of where you are). For each page in the frames find where it is used next. Replace the page whose next use is <b>farthest away</b>. A page that is <b>never used again</b> is the farthest of all.</p>
  <p>3 frames, reference string <span class="mono">7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1</span>:</p>
  ${S.pageFull(O1)}
  ${pageSteps(O1, true)}
  <div class="box tip"><b>How to do it</b>Put your finger on the current reference and read to the right. The page you meet <b>last</b> (or never) is the one to replace.</div>
  <div class="box trap"><b>Common trap</b>Several pages may be “never used again”. Your professor’s tie rule decides; this reviewer only gives you problems where that does not happen.</div>`},
 {h:"Comparing the three", html:`
  <p>The same string and 3 frames (<span class="mono">2 3 1 2 4 1 2 3 2 1 4 2 3 4 2</span>), three different rules:</p>
  <div class="tbl"><table><tr><th>Algorithm</th><th>Replaces</th><th>Page hits</th><th>Page faults</th></tr>
  <tr><td><b>FCFS</b></td><td>the <b>oldest</b> page in memory</td><td>${C_F.hits} / 15</td><td>${C_F.faults}</td></tr>
  <tr><td><b>LRU</b></td><td>the page with the <b>highest counter</b></td><td>${C_L.hits} / 15</td><td>${C_L.faults}</td></tr>
  <tr><td><b>Optimal</b></td><td>the page used <b>farthest</b> in the future</td><td>${C_O.hits} / 15</td><td>${C_O.faults}</td></tr></table></div>
  <p>Optimal always gives the <b>fewest page faults</b>, because it knows the future. Real computers cannot see the future, so Optimal is the “best possible” yardstick that FCFS and LRU are compared with.</p>
  <div class="box hook"><b>Memory hook</b><b>FCFS = oldest out · LRU = longest unused out · Optimal = farthest next use out.</b></div>`},
 {h:"Your exam routine", html:`
  <ol>
   <li>Copy the reference string across the top. Draw one row per frame.</li>
   <li>Go left to right. For each reference ask: <b>is it already in a frame?</b></li>
   <li><b>Yes</b> → page hit. Circle it. (LRU: reset its counter to 0 and add 1 to the others.)</li>
   <li><b>No</b> → page fault. Empty frame? Put it there. Frames full? Use the rule: oldest (FCFS), highest counter (LRU), farthest next use (Optimal).</li>
   <li>At the end count the circles: <b>page hit = hits / total references</b>. Faults = total − hits.</li>
  </ol>
  <p>Use the <a href="#/lab/pages">Page Replacement lab</a> to watch one being solved, then switch to <b>Try it yourself</b> to practise the decisions.</p>`}
 ],
 sum:[
  "A page hit means the page is already in a frame; a page fault means it is not.",
  "Page hit is written as hits / number of references (for example 5/15). Faults = total − hits.",
  "The first pages fill the empty frames, so they are always faults.",
  "FCFS (FIFO): replace the page that has been in memory the longest. Hits change nothing.",
  "LRU: based on counters. Every step adds 1; a hit resets the counter to 0; replace the highest counter.",
  "Optimal: on a fault, look for the farthest use in the reference string and replace that page. Never used again = farthest.",
  "Optimal gives the fewest page faults of the three."
 ]
},
/* ------------------------------------------------------------------ */
nonpre:{
 big:"A scheduling problem gives each process an <b>arrival time</b> and a <b>burst time</b>. The <b>Gantt chart</b> shows who uses the CPU and when. <b>Non-preemptive</b> means once a process starts, it keeps the CPU until its burst is finished.",
 lab:"gantt1",
 sections:[
 {h:"Reading the table and drawing the Gantt chart", html:`
  <div class="tbl"><table><tr><th>Short</th><th>Name</th><th>Meaning</th></tr>
  <tr><td><b>P</b></td><td>Process</td><td>P1, P2, P3 … the jobs.</td></tr>
  <tr><td><b>AT</b></td><td>Arrival time</td><td>When the process arrives and may start waiting.</td></tr>
  <tr><td><b>BT</b></td><td>Burst time</td><td>How long it needs the CPU.</td></tr>
  <tr><td><b>Priority</b></td><td>Priority</td><td>In your notes: <b>highest priority = 1</b>.</td></tr></table></div>
  <div class="box ppt"><b>From your notes</b><ul>
  <li><b>Non-preemptive:</b> once written in the Gantt chart, it <b>finishes its burst</b>.</li>
  <li><b>Preemptive:</b> it <b>can change</b> in the Gantt chart.</li></ul></div>
  <p>Draw a bar for each block of CPU time and write the <b>time</b> under each edge: <span class="mono">0 3 5 9 …</span> Each block starts where the last one ended.</p>
  <div class="box tip"><b>Extra measures (standard formulas)</b>Your class notes show the charts only. If you are also asked for times: <b>CT</b> (completion time) = the time at the right edge of the process’s last block · <b>TAT</b> (turnaround) = CT − AT · <b>WT</b> (waiting) = TAT − BT.</div>`},
 {h:"FCFS (First Come, First Served)", html:`
  <p><b>Rule:</b> the process that <b>arrived first</b> runs first, until it finishes. If two arrive at the same time, the smaller process number goes first.</p>
  ${S.schedFull(G_FCFS)}
  ${steps(G_FCFS)}`},
 {h:"SJF (Shortest Job First)", html:`
  <div class="box ppt"><b>From your notes</b><ul>
  <li><b>SJF – Shortest Job First</b></li>
  <li>Arrival time, then check <b>burst time</b></li>
  <li><b>Shortest burst has priority</b></li></ul></div>
  <p>Your 10-process example from the notebook (the chart is exactly the one in your notes):</p>
  ${S.schedFull(G_SJF)}
  ${steps(G_SJF)}
  <div class="box trap"><b>Common trap</b>Only the processes that have <b>already arrived</b> can be chosen. A short process that arrives later has to wait for the one running to finish.</div>`},
 {h:"Non-Preemptive Priority", html:`
  <div class="box ppt"><b>From your notes</b><ul>
  <li><b>Non-preemptive priority</b> · <b>highest priority = 1</b></li>
  <li>Arrival time; if there are multiple processes, <b>compare priority</b></li>
  <li>Priority is equal = <b>FCFS</b></li></ul></div>
  ${S.schedFull(G_NPP)}
  ${steps(G_NPP)}
  <div class="box trap"><b>Common trap</b>Priority <b>1</b> is the <b>highest</b>, not the lowest. And once a process has started it is not interrupted, even if a higher priority one arrives.</div>`},
 {h:"Which one do I compare? (cheat table)", html:`
  <div class="tbl"><table><tr><th>Algorithm</th><th>Choose, among the arrived processes…</th><th>If tied</th></tr>
  <tr><td><b>FCFS</b></td><td>the earliest <b>arrival time</b></td><td>smaller process number</td></tr>
  <tr><td><b>SJF</b></td><td>the shortest <b>burst time</b></td><td>FCFS (earlier arrival)</td></tr>
  <tr><td><b>Non-preemptive Priority</b></td><td>the <b>highest priority</b> (number 1)</td><td>FCFS (earlier arrival)</td></tr></table></div>
  <p>All three are <b>non-preemptive</b>: you only choose again when the running process has finished.</p>
  <ol><li>Fill the first block: what is the first process to arrive?</li><li>When it ends (time = start + burst), list who has arrived by then.</li><li>Pick by the rule, draw the block, and repeat.</li></ol>`}
 ],
 sum:[
  "Gantt chart: blocks show who uses the CPU; the times go under the block edges and each block starts where the last ended.",
  "AT = arrival time; BT = burst time; priority 1 is the highest.",
  "Non-preemptive: once written in the Gantt chart, the process finishes its burst.",
  "FCFS: earliest arrival goes first.",
  "SJF: arrival time first, then compare burst time; the shortest burst has priority.",
  "Non-preemptive priority: compare priority among the arrived processes; equal priority = FCFS.",
  "Standard formulas: TAT = CT − AT, WT = TAT − BT."
 ]
},
/* ------------------------------------------------------------------ */
preempt:{
 big:"<b>Preemptive</b> means the CPU can be taken away from the running process: a new arrival or the end of a time slice can <b>change</b> the Gantt chart.",
 lab:"gantt2",
 sections:[
 {h:"Preemptive vs non-preemptive", html:`
  <div class="box ppt"><b>From your notes</b><ul>
  <li><b>Non-preemptive:</b> once written in the Gantt chart, it finishes its burst.</li>
  <li><b>Pre-emptive:</b> can change in the Gantt chart.</li></ul></div>
  <div class="tbl"><table><tr><th>Preemptive version of…</th><th>Name</th></tr>
  <tr><td>FCFS</td><td><b>Round Robin (RR)</b> – based on a time slice (q)</td></tr>
  <tr><td>SJF</td><td><b>SRTF</b> – Shortest Remaining Time First</td></tr>
  <tr><td>Non-preemptive Priority</td><td><b>Preemptive Priority</b></td></tr></table></div>
  <p>Because a process can be stopped and continued later, one process can appear in <b>several blocks</b>. Always track how much burst time each process has <b>left</b>.</p>
  <div class="box hook"><b>Memory hook</b><b>Preemptive = “checking again” at every arrival (or every time slice).</b></div>`},
 {h:"Round Robin (preemptive FCFS)", html:`
  <div class="box ppt"><b>From your notes</b><ul>
  <li><b>Pre-emptive RR (Round Robin)</b></li>
  <li><b>Preemptive version for FCFS</b></li>
  <li>Preempts when a new process comes in</li>
  <li>Based on <b>time slice (q)</b></li></ul></div>
  <p>Processes wait in a queue. The one at the front runs for <b>at most q</b>. If it still needs time it goes to the <b>back</b> of the queue. Each slice is its own block, as in your notebook (P1 | P1 | P2 | …).</p>
  <p><b>Which goes first when two things happen at the same time?</b> A process that arrives while another is running (or exactly when its slice ends) is placed in the queue <b>before</b> the process that was just stopped.</p>
  <p>Time slice <b>q = 2</b>:</p>
  ${S.schedFull(G_RR)}
  ${steps(G_RR)}
  <p>Same processes with <b>q = 1</b>, the slice used in class (so every block is 1 long):</p>
  ${S.gantt(G_RR1)}
  <div class="box trap"><b>Common trap</b>If a process needs less than q, it only uses what it needs and finishes (the block is shorter than q).</div>`},
 {h:"SRTF (Shortest Remaining Time First)", html:`
  <div class="box ppt"><b>From your notes</b><ul>
  <li><b>SRTF – Shortest Remaining Time First</b></li>
  <li>Pre-emptive version of SJF</li>
  <li>Arrival time, then <b>pre-empt</b>, then compare burst time, then FCFS</li></ul></div>
  <p>At every moment the process with the <b>smallest time left</b> runs. When a new process arrives, compare its burst with the <b>remaining</b> time of the running one. If it is smaller, it preempts.</p>
  ${S.schedFull(G_SRTF)}
  ${steps(G_SRTF)}
  <div class="box trap"><b>Common trap</b>Compare with the <b>remaining</b> time, not the original burst time. A process that already ran for 6 of 7 has only 1 left and is hard to preempt.</div>`},
 {h:"Preemptive Priority", html:`
  <div class="box ppt"><b>From your notes</b><ul>
  <li><b>Preemptive priority</b> · <b>highest priority = 1</b></li>
  <li>Arrival time, preempt, then compare priority; if tie, then <b>FCFS</b></li></ul></div>
  <p>The process with the best (lowest number) priority among those that have arrived runs. A newly arrived process with a <b>better</b> priority takes the CPU at once. An <b>equal</b> priority does not preempt.</p>
  ${S.schedFull(G_PP)}
  ${steps(G_PP)}`},
 {h:"Cheat table for all six", html:`
  <div class="tbl"><table><tr><th>Algorithm</th><th>Preemptive?</th><th>What you compare</th><th>If tied</th></tr>
  <tr><td>FCFS</td><td>No</td><td>arrival time</td><td>process number</td></tr>
  <tr><td>SJF</td><td>No</td><td>burst time</td><td>FCFS</td></tr>
  <tr><td>Non-preemptive Priority</td><td>No</td><td>priority (1 = highest)</td><td>FCFS</td></tr>
  <tr><td>Round Robin</td><td>Yes</td><td>queue order + time slice q</td><td>new arrival goes in the queue first</td></tr>
  <tr><td>SRTF</td><td>Yes</td><td>remaining time</td><td>FCFS</td></tr>
  <tr><td>Preemptive Priority</td><td>Yes</td><td>priority (1 = highest)</td><td>FCFS</td></tr></table></div>
  <p>Practise in the <a href="#/lab/gantt2">Preemptive Gantt lab</a>, then press <b>Try it yourself</b>.</p>`}
 ],
 sum:[
  "Preemptive: the Gantt chart can change when a new process arrives (or a time slice ends).",
  "Round Robin: preemptive version of FCFS, based on a time slice (q). The unfinished process goes to the back of the queue.",
  "SRTF: preemptive version of SJF. Compare the burst time that is left; ties go to FCFS.",
  "Preemptive priority: highest priority (1) runs; a better-priority arrival preempts; ties go to FCFS.",
  "A preempted process keeps its remaining burst time and continues later.",
  "Standard formulas: TAT = CT − AT, WT = TAT − BT."
 ]
}
});
})();
