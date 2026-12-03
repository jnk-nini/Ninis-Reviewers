/* Lesson 4: glossary terms and questions for pagerep, nonpre, preempt.
   Loaded after lesson3_bank.js and APPENDED to the end of TERMS / QUESTIONS so progress saved by index stays valid.
   Every question has a clue (c) and an explanation (e). Questions with numbers are worked out by the engine from FIXED examples
   (nothing random here, so the order never changes). Formats: tf | mc (o[0] is correct) | fill | input (a number or a short answer). */
(function(){
const S = window.SIM, EX = S.EX, esc = S.esc;
const TF = (k, q, a, c, e) => ({k, type:"tf", q, a, c, e});
const MC = (k, q, o, c, e) => ({k, type:"mc", q, o, c, e});
const FL = (k, q, a, c, e) => ({k, type:"fill", q, a, c, e});
const NUM = (k, q, ans, c, e) => ({k, type:"input", chk:"num", ans:String(ans), q, c, e});
const TXT = (k, q, ans, alts, c, e) => ({k, type:"input", ans, a:alts, q, c, e});
const uniq = a => a.filter((x, i) => a.indexOf(x) === i);
// right answer first, then three different wrong ones (padded from the pool, never repeating)
const opts = (right, wrong, pool) => { const o = uniq([right, ...wrong]); for (const x of (pool || [])) if (o.length < 4 && !o.includes(x)) o.push(x); return o.slice(0, 4); };
const refStr = r => `<span class="mono">${r.join(" ")}</span>`;
const sset = a => "{" + a.slice().sort().join(", ") + "}";

/* ------------------------------------------------------------------ terms */
window.TERMS.push(
 {k:"pagerep",t:"Reference String",a:["reference string","reference","page reference string"],d:"The pages a program asks for, in order (for example 2 3 1 2 4 …), written across the top of the table.",p:"The list of requests. You go through it from left to right.",c:"The row of numbers (or letters) on top of the table."},
 {k:"pagerep",t:"Frame",a:["frame","frames","page frame","memory frame"],d:"One slot of memory that can hold one page; the rows ①, ②, ③ of the table.",p:"A box in memory. The question tells you how many boxes there are.",c:"The rows under the reference string."},
 {k:"pagerep",t:"Page Hit",a:["page hit","hit","page hits"],d:"The page that is asked for is already in a frame (it is circled and nothing is replaced).",p:"Found it already. Circle it.",c:"Scored as hits / references, e.g. 5/15."},
 {k:"pagerep",t:"Page Fault",a:["page fault","fault","page faults","miss"],d:"The page that is asked for is not in any frame, so it must be brought in (replacing one if the frames are full).",p:"Not there. Something may have to be thrown out.",c:"The opposite of a page hit."},
 {k:"pagerep",t:"Page Replacement",a:["page replacement","replacement","page replacement algorithm"],d:"Choosing which page to remove from a full set of frames when a page fault happens.",p:"The rule that picks the victim. FCFS, LRU and Optimal are three rules.",c:"What the three algorithms of this lesson do."},
 {k:"pagerep",t:"FCFS (Page Replacement)",a:["fcfs","first come first served","fifo","first in first out","fcfs page replacement"],d:"Replaces the page that has been in memory the longest (the oldest). Hits change nothing.",p:"First in, first out.",c:"The oldest page leaves first."},
 {k:"pagerep",t:"LRU (Least Recently Used)",a:["lru","least recently used"],d:"Based on counters: every step increments by one, a hit resets the counter to 0, and the page with the highest counter is replaced.",p:"Throw out the page that has not been used for the longest time.",c:"Uses counters."},
 {k:"pagerep",t:"Optimal (Page Replacement)",a:["optimal","optimal page replacement","opt"],d:"On a page fault, look for the farthest use in the reference string from the current position, then replace that page.",p:"Look into the future and replace what you will need last (or never).",c:"It looks ahead in the reference string."},
 {k:"pagerep",t:"Counter (LRU)",a:["counter","counters","lru counter"],d:"A number kept for each page in a frame in LRU: +1 every step, reset to 0 on a hit; the highest counter is replaced.",p:"How long since the page was last used.",c:"The small raised numbers in the LRU table."},
 {k:"nonpre",t:"Process",a:["process","processes"],d:"A job that needs the CPU; written P1, P2, P3 … in the scheduling table.",p:"One row of the table.",c:"The P column."},
 {k:"nonpre",t:"Arrival Time (AT)",a:["arrival time","at","arrival"],d:"The time when a process arrives and can start waiting for the CPU.",p:"When it shows up.",c:"The AT column."},
 {k:"nonpre",t:"Burst Time (BT)",a:["burst time","bt","burst","cpu burst"],d:"The amount of CPU time a process needs to finish.",p:"How long it runs in total.",c:"The BT column."},
 {k:"nonpre",t:"Gantt Chart",a:["gantt chart","gantt","gant chart","gantt chart scheduling"],d:"A bar chart of the CPU over time that shows which process runs in each block, with the times written under the block edges.",p:"The picture of who uses the CPU and when.",c:"Boxes in a row with 0, 3, 5, 9 … underneath."},
 {k:"nonpre",t:"Non-Preemptive",a:["non-preemptive","non preemptive","nonpreemptive","non-pre-emptive","non preemptive scheduling"],d:"Once a process is written in the Gantt chart, it finishes its burst (it cannot be interrupted).",p:"Once it starts, it keeps the CPU until done.",c:"The opposite of preemptive."},
 {k:"nonpre",t:"FCFS (Scheduling)",a:["fcfs","first come first served","first come first serve"],d:"First Come, First Served: the process that arrived first runs first. It is also the tie-breaker when other values are equal.",p:"Like a queue at a counter.",c:"Arrival time decides."},
 {k:"nonpre",t:"SJF (Shortest Job First)",a:["sjf","shortest job first","shortest job next"],d:"Arrival time, then check burst time. The shortest burst has priority.",p:"Among those waiting, the smallest job goes first.",c:"Burst time decides."},
 {k:"nonpre",t:"Priority Scheduling",a:["priority scheduling","priority","non-preemptive priority","non preemptive priority"],d:"Among the arrived processes, compare priority. Highest priority = 1. If the priority is equal, FCFS.",p:"The smallest priority number goes first.",c:"Highest priority is the number 1."},
 {k:"nonpre",t:"Turnaround Time (TAT)",a:["turnaround time","tat","turn around time"],d:"Completion time minus arrival time (TAT = CT − AT).",p:"From arrival until the process is completely finished.",c:"CT − AT."},
 {k:"nonpre",t:"Waiting Time (WT)",a:["waiting time","wt","wait time"],d:"Turnaround time minus burst time (WT = TAT − BT).",p:"The time spent waiting instead of running.",c:"TAT − BT."},
 {k:"preempt",t:"Preemptive",a:["preemptive","pre-emptive","pre emptive","preemptive scheduling"],d:"The Gantt chart can change: a running process can be stopped (preempted) for another one and continued later.",p:"The CPU can be taken away.",c:"The opposite of non-preemptive."},
 {k:"preempt",t:"Round Robin (RR)",a:["round robin","rr","preemptive rr","pre-emptive rr"],d:"The preemptive version of FCFS, based on a time slice (q): a process runs for at most q, then goes to the back of the queue.",p:"Everyone gets a turn of q, over and over.",c:"Time slice q."},
 {k:"preempt",t:"Time Slice / Quantum (q)",a:["time slice","quantum","time quantum","q","time slice q"],d:"The most time a process can use the CPU in one turn in Round Robin.",p:"The length of one turn.",c:"The q in Round Robin."},
 {k:"preempt",t:"SRTF (Shortest Remaining Time First)",a:["srtf","shortest remaining time first","shortest remaining time"],d:"The preemptive version of SJF: arrival time, then preempt, then compare burst time (the time left), then FCFS.",p:"The process with the least time left runs.",c:"Preemptive SJF."},
 {k:"preempt",t:"Preemptive Priority",a:["preemptive priority","pre-emptive priority","preemptive priority scheduling"],d:"Arrival time, preempt, then compare priority; if tie, then FCFS. Highest priority = 1.",p:"A better-priority arrival takes the CPU at once.",c:"Highest priority is 1."},
 {k:"preempt",t:"Remaining Time",a:["remaining time","time left","remaining burst time","remaining burst"],d:"How much burst time a process still needs after it has already run (what SRTF compares).",p:"Burst time minus time already used.",c:"The “R” in SRTF."},
 {k:"preempt",t:"Preempt",a:["preempt","pre-empt","preemption","preempted"],d:"To stop the running process and give the CPU to another one.",p:"Interrupting a process that has not finished.",c:"What a better arrival does in SRTF or preemptive priority."}
);

/* ---------------------------------------------------------------- questions */
const F1 = S.pageSim("FIFO", EX.page_fifo1, 3), L1 = S.pageSim("LRU", EX.page_fifo1, 3), O1 = S.pageSim("OPT", EX.page_fifo1, 3), F2 = S.pageSim("FIFO", EX.page_fifo2, 3);
const L2 = S.pageSim("LRU", EX.page_lru, 3), O2 = S.pageSim("OPT", EX.page_opt, 3), F3 = S.pageSim("FIFO", EX.page_opt, 3), LO = S.pageSim("LRU", EX.page_opt, 3);
const full = (r, o) => S.pageFull(r, o);
const firstFull = res => res.steps.find(s => !s.hit && s.full);
const nthFull = (res, k) => res.steps.filter(s => !s.hit && s.full)[k];

const Q = [];
/* ---------- Page replacement ---------- */
Q.push(
TF("pagerep","A page hit means the page that is asked for is already in one of the frames.",true,"Think of finding it already there.","True. A hit = the page is already in a frame, so nothing is replaced (it is circled)."),
TF("pagerep","A page fault means the page asked for is already in a frame.",false,"Fault sounds like a problem.","False. A page FAULT means the page is NOT in any frame. A page hit is when it is already there."),
TF("pagerep","In FCFS page replacement, a page hit changes which page is the oldest.",false,"FCFS only looks at when a page came in.","False. FCFS replaces the oldest page (the one in memory the longest). A hit changes nothing."),
TF("pagerep","In LRU, a page hit resets that page’s counter to 0.",true,"From your notes: “a hit resets the counter to 0”.","True. Every step increments by one, and a hit resets the counter to 0."),
TF("pagerep","In LRU, every step increments the counters by one.",true,"From your notes.","True. “Every step increments by one; a hit resets the counter to 0; replace the allocation with the highest counter.”"),
TF("pagerep","In LRU, the page with the lowest counter is replaced.",false,"Which page has not been used for the longest time?","False. The page with the HIGHEST counter is replaced (it has gone the longest without being used)."),
TF("pagerep","Optimal replaces the page that will be used the farthest in the future.",true,"From your notes: look for the farthest.","True. Page fault → look for the farthest instruction from the current position in the reference string, then replace."),
TF("pagerep","A page that is never used again counts as the farthest one in Optimal.",true,"Farther than any position in the string.","True. If a page does not appear again, it is the best one to replace."),
TF("pagerep","The first pages of a problem (frames still empty) are always page hits.",false,"Memory starts empty.","False. They are page faults: the pages are not in memory yet, so they just fill the empty frames."),
TF("pagerep","Of FCFS, LRU and Optimal, Optimal gives the fewest page faults.",true,"It knows the future.","True. In the comparison on one string: FCFS " + F1.hits + " hits, LRU " + L1.hits + " hits, Optimal " + O1.hits + " hits."),
MC("pagerep","Which page replacement algorithm is based on counters?",["LRU","FCFS","Optimal","Round Robin"],"Least Recently Used.","LRU. Counters: every step +1, a hit resets to 0, replace the highest."),
MC("pagerep","Which algorithm looks ahead in the reference string?",["Optimal","FCFS","LRU","Priority"],"The one named after being the best possible.","Optimal. It looks for the farthest use from the current position, then replaces that page."),
MC("pagerep","FCFS page replacement replaces…",["the page that has been in memory the longest","the page used least recently","the page used farthest in the future","the page with the highest counter"],"First come, first served.","The oldest page in memory. The other choices describe LRU, Optimal, and the LRU counter."),
MC("pagerep",`Page hit 5/15 means…`,["5 hits and 10 faults","5 faults and 10 hits","15 hits and 5 faults","5 frames and 15 pages"],"Hits ÷ references.","Hits ÷ number of references. 5 hits out of 15 references leaves 15 − 5 = 10 page faults."),
NUM("pagerep",`FCFS, <b>3 frames</b>. Reference string: ${refStr(EX.page_fifo1)}. How many page <b>hits</b>?`,F1.hits,"Circle the pages that are already in a frame.",full(F1)),
NUM("pagerep",`FCFS, <b>3 frames</b>. Reference string: ${refStr(EX.page_fifo1)}. How many page <b>faults</b>?`,F1.faults,"Faults = references − hits.",full(F1)),
NUM("pagerep",`FCFS, <b>3 frames</b>. Reference string: ${refStr(EX.page_fifo2)}. How many page hits?`,F2.hits,"Look for repeats that are still in the frames.",full(F2)),
MC("pagerep",`FCFS, 3 frames, ${refStr(EX.page_fifo1)}. Which pages are in the frames after the last reference?`,opts(sset(F1.final), [sset(L1.final), sset(["1","2","3"]), sset(["2","3","4"])].filter(x => x !== sset(F1.final)), [sset(["1","2","4"]), sset(["1","3","4"]), sset(["1","2","3"])]),"Read the last column of the table.",full(F1)),
MC("pagerep",`FCFS, 3 frames, ${refStr(EX.page_fifo1)}. At the 5th reference (page 4) the frames are full. Which page is replaced?`,opts(firstFull(F1).victim, ["3","1","4"]),"Which of 2, 3, 1 came in first?",full(F1) + `<p>${firstFull(F1).why}</p>`),
NUM("pagerep",`LRU, <b>3 frames</b>. Reference string: ${refStr(EX.page_fifo1)}. How many page hits?`,L1.hits,"Use counters. A hit resets the counter to 0.",full(L1, {counters:true})),
NUM("pagerep",`Optimal, <b>3 frames</b>. Reference string: ${refStr(EX.page_fifo1)}. How many page hits?`,O1.hits,"At each fault, find the page whose next use is farthest.",full(O1)),
NUM("pagerep",`LRU, <b>3 frames</b>. Reference string: ${refStr(EX.page_lru)}. How many page faults?`,L2.faults,"The first three references are faults.",full(L2, {counters:true})),
NUM("pagerep",`Optimal, <b>3 frames</b>. Reference string: ${refStr(EX.page_opt)}. How many page faults?`,O2.faults,"Read to the right at every fault.",full(O2)),
MC("pagerep",`Same 3 frames and string: ${refStr(EX.page_opt)}. Which algorithm gives the <b>most</b> page faults: FCFS, LRU or Optimal?`,["FCFS","LRU","Optimal","All three are the same"],"The algorithm with the fewest hits has the most faults. Work all three out.",`FCFS ${F3.hits} hits, LRU ${LO.hits} hits, Optimal ${O2.hits} hits → FCFS has the most faults (the fewest hits).` + full(F3)),
FL("pagerep","A page ____ happens when the page asked for is not in any frame.",["fault","page fault"],"The opposite of a hit.","A page fault."),
FL("pagerep","In LRU, a hit resets the counter to ____.",["0","zero"],"From your notes: Ø.","A hit resets the counter to 0."),
FL("pagerep","FCFS replaces the ____ page in memory (the one that has been there the longest).",["oldest","first","earliest"],"The first one in.","The oldest page."),
FL("pagerep","Optimal looks for the ____ use in the reference string and replaces that page.",["farthest","furthest","last","latest"],"From your notes.","The farthest instruction from the current position.")
);

/* ---------- Non-preemptive ---------- */
const G_FCFS = S.schedSim("FCFS", EX.fcfs), G_SJF = S.schedSim("SJF", EX.sjf), G_NPP = S.schedSim("NPP", EX.npp);
const ord = r => S.orderText(r), tblQ = r => S.procTable(r);
const segOf = (r, id) => r.segs.find(s => s.id === id);
const orderOpts = (res, altRes) => opts(ord(res), altRes.map(ord).filter(x => x !== ord(res)), [ord(res).split(" → ").reverse().join(" → "), ord(res).split(" → ").sort().join(" → "), ord(res).split(" → ").slice(1).concat(ord(res).split(" → ")[0]).join(" → ")]);
Q.push(
TF("nonpre","In non-preemptive scheduling, once a process is written in the Gantt chart it finishes its burst.",true,"From your notes.","True. Non-preemptive: once written in the Gantt chart, it finishes its burst."),
TF("nonpre","In SJF, the process with the longest burst time goes first.",false,"The name has “shortest” in it.","False. SJF: shortest burst has priority."),
TF("nonpre","In the notes’ priority scheduling, priority 1 is the highest priority.",true,"“highest priority = 1”.","True. Highest priority = 1."),
TF("nonpre","In non-preemptive priority scheduling, if the priorities are equal, the process that arrived first goes first.",true,"The tie-break is a name from this lesson.","True. Priority is equal = FCFS."),
TF("nonpre","In FCFS scheduling, the process with the shortest burst time goes first.",false,"FCFS is about arrival.","False. FCFS: the process that arrived first goes first, whatever its burst time."),
TF("nonpre","A process that arrives later than the current time can already be chosen by SJF.",false,"It has not arrived yet.","False. Only processes that have already arrived can be chosen."),
TF("nonpre","Turnaround time is completion time minus arrival time.",true,"CT − AT.","True. TAT = CT − AT, and waiting time = TAT − BT."),
MC("nonpre","Which of these is NOT a non-preemptive algorithm?",["Round Robin","FCFS","SJF","Non-preemptive priority"],"Which one uses a time slice?","Round Robin is preemptive (it uses a time slice q). The other three are non-preemptive."),
MC("nonpre","In SJF, what do you check after the arrival time?",["Burst time","Priority","Time slice","Counters"],"Shortest what?","Burst time: the shortest burst has priority."),
MC("nonpre","The times written under the edges of the blocks belong to which diagram?",["Gantt chart","Truth table","Flow chart","IPO+S"],"Named after Henry Gantt.","A Gantt chart."),
NUM("nonpre",`<b>FCFS.</b> ${tblQ(G_FCFS)} At what time does <b>P3</b> start running?`,segOf(G_FCFS, "P3").s,"P3 starts when P2 ends.",S.schedFull(G_FCFS)),
MC("nonpre",`<b>FCFS.</b> ${tblQ(G_FCFS)} What is the order in which the processes run?`,orderOpts(G_FCFS, [S.schedSim("SJF", EX.fcfs), S.schedSim("SJF", EX.fcfs.map(p => ({...p, at:0}))), S.schedSim("FCFS", EX.fcfs.slice().reverse().map((p, i) => ({...p, at:i})))]),"Order of arrival.",S.schedFull(G_FCFS)),
NUM("nonpre",`<b>FCFS.</b> ${tblQ(G_FCFS)} What is the <b>waiting time</b> of P3? (WT = start − arrival here)`,G_FCFS.wt.P3,"P3 starts at 8 and arrived at 2.",S.schedFull(G_FCFS)),
MC("nonpre",`<b>SJF</b> (your notebook example). ${tblQ(G_SJF)} Which process runs <b>second</b>?`,["P3","P2","P4","P7"],"At time 3, who has arrived and what are their bursts?",S.schedFull(G_SJF)),
NUM("nonpre",`<b>SJF</b> (your notebook example). ${tblQ(G_SJF)} At what time does <b>P5</b> start?`,segOf(G_SJF, "P5").s,"P5 has the longest burst, so it goes last.",S.schedFull(G_SJF)),
NUM("nonpre",`<b>SJF</b> (your notebook example). ${tblQ(G_SJF)} At what time does the last process finish?`,G_SJF.end,"Add the bursts: the CPU never sits idle here.",S.schedFull(G_SJF)),
MC("nonpre",`<b>SJF</b> (your notebook example). ${tblQ(G_SJF)} Which process runs <b>last</b>?`,["P5","P4","P6","P10"],"The longest burst.",S.schedFull(G_SJF)),
MC("nonpre",`<b>SJF</b> (your notebook example). ${tblQ(G_SJF)} What is the full order?`,orderOpts(G_SJF, [S.schedSim("FCFS", EX.sjf), S.schedSim("SJF", EX.sjf.map(p => ({...p, at:0})))]),"Pick the shortest among those that have arrived.",S.schedFull(G_SJF)),
TXT("nonpre",`<b>SJF</b> (your notebook example). ${tblQ(G_SJF)} Which process is running at time <b>10</b>? (type P and the number)`,"P8",["P8","8"],"Find the block that covers time 10.",S.schedFull(G_SJF)),
MC("nonpre",`<b>Non-preemptive priority</b> (1 = highest). ${tblQ(G_NPP)} Which process runs second?`,opts(G_NPP.segs[1].id, ["P3","P4","P5"].filter(x => x !== G_NPP.segs[1].id)),"Who has arrived by the time P1 ends, and who has priority 1?",S.schedFull(G_NPP)),
MC("nonpre",`<b>Non-preemptive priority</b> (1 = highest). ${tblQ(G_NPP)} What is the order?`,orderOpts(G_NPP, [S.schedSim("FCFS", EX.npp), S.schedSim("SJF", EX.npp), S.schedSim("NPP", EX.npp.map(p => ({...p, pr:5 - p.pr})))]),"Among the arrived, the smallest priority number goes first; equal = FCFS.",S.schedFull(G_NPP)),
NUM("nonpre",`<b>Non-preemptive priority</b> (1 = highest). ${tblQ(G_NPP)} At what time does <b>P3</b> start?`,segOf(G_NPP, "P3").s,"P3 has the lowest priority (3), so it waits for the others.",S.schedFull(G_NPP)),
FL("nonpre","In scheduling, the time a process needs the CPU is called the ____ time.",["burst","bt","cpu burst"],"AT is arrival time; BT is…","Burst time."),
FL("nonpre","In priority scheduling, if two processes have the same priority, the tie is broken by ____.",["fcfs","first come first served","arrival time","arrival","first come first serve"],"From your notes.","FCFS: the one that arrived first.")
);

/* ---------- Preemptive ---------- */
const G_RR = S.schedSim("RR", EX.rr, 2), G_SRTF = S.schedSim("SRTF", EX.srtf), G_PP = S.schedSim("PP", EX.pp);
const startsOf = (r, id) => r.segs.filter(s => s.id === id);
Q.push(
TF("preempt","In preemptive scheduling, the Gantt chart can change when a new process arrives.",true,"From your notes: “can change in Gantt”.","True. Pre-emptive = can change in the Gantt chart."),
TF("preempt","Round Robin is the preemptive version of FCFS.",true,"From your notes.","True. Pre-emptive RR is the preemptive version for FCFS, based on a time slice (q)."),
TF("preempt","SRTF is the preemptive version of SJF.",true,"Shortest Remaining Time First.","True. SRTF is the pre-emptive version of SJF."),
TF("preempt","In SRTF you compare the original burst time of each process, not the time that is left.",false,"What does “remaining” mean?","False. SRTF compares the REMAINING burst time."),
TF("preempt","In Round Robin, a process that has not finished after its time slice goes to the back of the queue.",true,"Everybody gets a turn.","True. It waits at the back until its turn comes again."),
TF("preempt","In preemptive priority, a newly arrived process with a better priority (smaller number) takes the CPU immediately.",true,"That is what preempt means.","True. Arrival time, preempt, then compare priority."),
TF("preempt","In preemptive priority, a newly arrived process with an equal priority preempts the running process.",false,"Equal is not better.","False. An equal priority does not preempt; ties go to FCFS."),
TF("preempt","A process can appear in more than one block of a preemptive Gantt chart.",true,"It is stopped and continues later.","True. A preempted process keeps its remaining time and runs again later."),
MC("preempt","Which algorithm uses a time slice (q)?",["Round Robin","SRTF","SJF","Preemptive priority"],"Time slice = quantum.","Round Robin."),
MC("preempt","Which preemptive algorithm compares the remaining burst time?",["SRTF","Round Robin","Preemptive priority","FCFS"],"Shortest REMAINING time first.","SRTF."),
MC("preempt","Which of these is preemptive?",["Preemptive priority","FCFS","SJF","Non-preemptive priority"],"The name gives it away.","Preemptive priority. FCFS, SJF and non-preemptive priority are non-preemptive."),
MC("preempt",`<b>Round Robin, q = 2.</b> ${tblQ(G_RR)} What are the first three blocks?`,opts(G_RR.segs.slice(0, 3).map(s => s.id).join(" → "), ["P1 → P1 → P2", "P1 → P2 → P1", "P1 → P3 → P2"]),"Each block is at most 2 long. Arrivals join the queue behind the waiting processes.",S.schedFull(G_RR)),
NUM("preempt",`<b>Round Robin, q = 2.</b> ${tblQ(G_RR)} How many blocks (slices) does the Gantt chart have?`,G_RR.segs.length,"Count each slice as its own block.",S.schedFull(G_RR)),
NUM("preempt",`<b>Round Robin, q = 2.</b> ${tblQ(G_RR)} At what time does the whole schedule finish?`,G_RR.end,"Add all the bursts (no idle time).",S.schedFull(G_RR)),
MC("preempt",`<b>Round Robin, q = 2.</b> ${tblQ(G_RR)} Which process finishes first?`,opts(G_RR.procs.slice().sort((a, b) => G_RR.ct[a.id] - G_RR.ct[b.id])[0].id, ["P1", "P2", "P4", "P5"]),"A process with a small burst can finish in its first turn.",S.schedFull(G_RR)),
MC("preempt",`<b>SRTF.</b> ${tblQ(G_SRTF)} At time 1, P2 arrives with burst 3, but P1 has 6 left. What happens?`,["P2 preempts P1","P1 keeps running","P3 runs","The CPU is idle"],"Compare 3 with the REMAINING time of P1.",S.schedFull(G_SRTF)),
NUM("preempt",`<b>SRTF.</b> ${tblQ(G_SRTF)} At what time does <b>P3</b> (the shortest job) first start?`,startsOf(G_SRTF, "P3")[0].s,"It preempts as soon as it arrives.",S.schedFull(G_SRTF)),
NUM("preempt",`<b>SRTF.</b> ${tblQ(G_SRTF)} At what time does <b>P1</b> finally finish?`,G_SRTF.ct.P1,"P1 has the longest burst and keeps getting preempted.",S.schedFull(G_SRTF)),
MC("preempt",`<b>SRTF.</b> ${tblQ(G_SRTF)} What is the order of the blocks?`,opts(ord(G_SRTF), [ord(S.schedSim("SJF", EX.srtf)), ord(S.schedSim("FCFS", EX.srtf)), ord(G_SRTF).split(" → ").reverse().join(" → ")]),"Preempt when the arrival has less time left than the one running.",S.schedFull(G_SRTF)),
MC("preempt",`<b>Preemptive priority</b> (1 = highest). ${tblQ(G_PP)} What is the order of the blocks?`,opts(ord(G_PP), [ord(S.schedSim("NPP", EX.pp)), ord(S.schedSim("FCFS", EX.pp)), ord(G_PP).split(" → ").reverse().join(" → ")]),"A better priority arrival takes the CPU at once.",S.schedFull(G_PP)),
NUM("preempt",`<b>Preemptive priority</b> (1 = highest). ${tblQ(G_PP)} At what time does <b>P2</b> start?`,startsOf(G_PP, "P2")[0].s,"P2 has priority 1 and arrives at time 1.",S.schedFull(G_PP)),
NUM("preempt",`<b>Preemptive priority</b> (1 = highest). ${tblQ(G_PP)} At what time does the schedule finish?`,G_PP.end,"No idle time: add the bursts.",S.schedFull(G_PP)),
FL("preempt","Round Robin is the preemptive version of ____.",["fcfs","first come first served","first come first serve"],"From your notes.","FCFS."),
FL("preempt","SRTF is the preemptive version of ____.",["sjf","shortest job first"],"From your notes.","SJF (Shortest Job First)."),
FL("preempt","In Round Robin, the length of one turn is called the time ____.",["slice","quantum","time slice"],"The “q”.","The time slice (q).")
);

window.QUESTIONS.push(...Q);
})();
