/* Study notes, in the wording of the paper. (p. N) = page in the paper. */
(self.D=self.D||{});
D.TOPICS={
 a:{n:"Chapter I · Introduction",s:"Chapter I",i:"📝",d:"Background · objectives · problems · significance · scope"},
 b:{n:"Chapter II · Literature, systems & gap",s:"Chapter II",i:"📚",d:"Allen · PostgreSQL · RBAC · Waterfall · laws · 4 systems · framework · terms"},
 c:{n:"Chapter III · Methodology & survey",s:"Methodology",i:"🧪",d:"Design · respondents · Likert · phases · team"},
 d:{n:"System design & architecture",s:"Design",i:"🏗️",d:"Use case · ERD · database rules · UI · three layers · tech stack"},
 e:{n:"Process flow, equations & fees",s:"Process",i:"🔀",d:"Check order · Eq 1–4 · fee · down payment · 48-hour hold"},
 f:{n:"Data dictionary (12 tables)",s:"Database",i:"🗄️",d:"Every table, column rules, views, functions"},
 g:{n:"Testing & results",s:"Results",i:"✅",d:"T01–T30 · 133/133 · survey numbers · interview"},
 h:{n:"Security, law, limits & future",s:"Trust & limits",i:"🔒",d:"RA 10173 · RA 9904 · RA 8792 · known limits · rollout · future work"},
 j:{n:"Inside the system (code & docs)",s:"Inside the code",i:"💻",d:"Migrations · functions · files · security checklist · maintenance"}
};
D.LESSONS={
/* ================= A ================= */
a:[
{h:"The one-minute picture",html:`
<p><b>ReserBa</b> is a <b>web-based community amenity booking and schedule conflict detection system for homeowners associations (HOAs)</b>. The name comes from <b>“reserba”</b>, the Filipino word for reservation; the capital <b>“Ba”</b> stands for <b>bahay</b>, home (p. 7).</p>
<ul>
<li><b>Users (3 roles):</b> Resident (homeowner or tenant), HOA Administrator, Security Guard.</li>
<li><b>Core idea:</b> no two parties get the same amenity at the same time. The <b>database</b> enforces it, the screen only previews it.</li>
<li><b>Setting:</b> HOAs in General Trias, Cavite. Amenities: courts, clubhouse or function hall, swimming pools, gazebos.</li>
<li><b>It complements, not replaces,</b> the logbook and the association’s official books.</li>
<li><b>Team:</b> Jenny Joy F. Latagan (project leader, main developer), Ezekiel V. Dellosa (lead/assistant developer), Padme Gwyneth P. Bonus and Carl Laurence M. Alcedo (design and documentation).</li>
<li><b>Course / school:</b> Software Engineering II, College of Information Technology and Computer Science, Lyceum of the Philippines University-Cavite, December 2026.</li>
</ul>`,
 must:["Name meaning: reserba = reservation; Ba = bahay (home)","3 roles: resident, HOA administrator, security guard","Complements the logbook; does not replace it or the official books","Setting: General Trias, Cavite HOAs; AY 2026–2027, first semester"]},

{h:"Background of the Study (pp. 5–8)",html:`
<p><b>The End Users.</b> Amenities are the “center of community life”. Residents use courts for games and leagues, the clubhouse/function hall for birthdays, wakes and meetings, and pools and gazebos for family events. Today a resident <b>inquires at the HOA office or guardhouse</b>, waits for personnel to <b>check the logbook</b>, then pays in person or sends an <b>e-wallet screenshot through a messaging app</b>. It depends on office hours and gives little visibility into the schedule.</p>
<p><b>The Enterprise.</b> An HOA is a <b>nonstock, nonprofit corporation</b> organized by owners, purchasers or residents of a subdivision. <b>RA 9904</b> (Magna Carta for Homeowners and Homeowners’ Associations of 2010) lets it regulate common areas and <b>impose or collect reasonable fees</b> (Sec. 10), and requires <b>detailed financial records</b> and an annual financial statement (Sec. 17). Implementation moved from HLURB to <b>DHSUD</b> under <b>RA 11201</b>. <b>RA 8792</b> (Electronic Commerce Act of 2000) recognizes electronic documents, so records may be kept electronically.</p>
<p><b>The Proposed System.</b> Logbooks and chat cannot show the schedule outside office hours, cannot warn when two requests overlap, and cannot readily summarize income. Similar systems exist: a court booking app with overlap detection (Wardana &amp; Sutopo, 2026) and a resort reservation system with fewer booking errors and faster processing (Balintag et al., 2025). ReserBa applies the same ideas to HOA amenities and adds <b>equipment tracking, an amenity fund ledger, and role-based access</b>.</p>`,
 must:["RA 9904 Sec. 10 = reasonable fees; Sec. 17 = records and annual financial statement","DHSUD implements RA 9904 now, under RA 11201 (was HLURB)","RA 8792 = electronic records are legally valid","Current process: office → logbook → pay in person or e-wallet screenshot → chat confirmation"]},

{h:"Objectives of the Study (pp. 8–9)",html:`
<p><b>General objective.</b> To <b>enhance the amenity reservation process</b> of HOAs in <b>General Trias, Cavite</b> by <b>designing, developing, and testing</b> ReserBa, by the end of the <b>first semester of AY 2026–2027</b>. It will complement the logbook-based process with a single, up-to-date source of schedules and records, and help the association protect and account for amenity income.</p>
<p>The study is judged by whether the specific objectives are met, checked through the <b>30 predefined conflict test cases</b>, automated checks of the database rules, a <b>full-flow check of each role</b>, and the <b>needs survey</b> used to confirm the problems.</p>
<ol>
<li><b>Objective 1 – Reservation module.</b> Online reservation module with an availability calendar: residents register with privacy consent and proof of residency, view schedules, submit requests, upload proof of payment, track status, and print approved slips; guards confirm an approved reservation using its reference number.</li>
<li><b>Objective 2 – Conflict detection.</b> Validate every request against existing bookings, blocked dates, configured buffer time, and equipment quantity. Must correctly reject all conflicting requests in at least 30 predefined test cases, with no double booking recorded during testing.</li>
<li><b>Objective 3 – Payments, ledger, reports.</b> Automate payment recording, computation of rates and deposits, an amenity fund ledger (income and administrator-entered expenses), and monthly booking, income and expense reports exportable to PDF and Excel whose totals match recorded transactions.</li>
<li><b>Objective 4 – Security and privacy.</b> Administrator verification of residency, role-based access, privacy notice with consent at sign-up, hashed password storage, and an audit log of changes to reservations, payments, ledger, amenities, equipment and accounts, in compliance with <b>RA 10173</b>.</li>
</ol>`,
 must:["General objective ends: “by the end of the first semester of AY 2026–2027”","4 specific objectives: (1) reservation module + calendar, (2) conflict detection, (3) payments/ledger/reports, (4) security/audit","Obj 2 target: reject all conflicts in at least 30 predefined cases, no double booking in testing","Obj 3: report totals must match recorded transactions; PDF and Excel","Obj 4: RA 10173 (Data Privacy Act of 2012)"]},

{h:"Statement of the Problem (pp. 9–14)",html:`
<p><b>Overview.</b> Amenity reservations are handled through an <b>office-based process centered on a logbook</b>. Staff check the physical logbook, record the date and time by hand, tell the fee; the resident pays in cash or e-wallet and sends proof through a messaging app; the reservation is confirmed verbally or by chat. Usage and income summaries are tallied <b>entry by entry</b>.</p>
<p><b>Evidence used:</b> court bookings in a logbook + chat led to double bookings and slow replies (Wardana &amp; Sutopo, 2026); paper record-keeping led to delayed transactions, inaccurate data and limited access (Quijada et al., 2026); the <b>needs survey</b> (n = 26) and the <b>validation interview</b> with an HOA representative.</p>
<table class="mini"><tr><th>#</th><th>Problem</th><th>Answered by</th></tr>
<tr><td>1</td><td><b>Schedules and records can be checked only at the HOA office and only during office hours.</b> One person at a time, on site. Residents can’t track a request; declined reasons not always recorded; courts used without reservation; guards can’t confirm at the gate.</td><td>Objective 1: online availability calendar and reservation module</td></tr>
<tr><td>2</td><td><b>No automatic way of detecting overlapping reservations, back-to-back events, and over-committed equipment.</b> Depends on how accurately personnel read the logbook; no time left for cleaning; equipment not linked to each reservation.</td><td>Objective 2: automatic conflict detection</td></tr>
<tr><td>3</td><td><b>Payment, income and expense records are kept separately</b> from reservation records and tallied entry by entry. Proofs sent by chat, not attached; fees computed case by case; expenses on separate receipts.</td><td>Objective 3: one record for payments, rates, expenses; reports</td></tr>
<tr><td>4</td><td><b>Resident records are not verified in one place, administrative actions are not always traced, and personal information is not protected by access control.</b> The logbook shows names, addresses and contact numbers to anyone who holds it (RA 10173 concern).</td><td>Objective 4: verification, RBAC, audit log, privacy</td></tr></table>
<p><b>Survey and interview numbers quoted in the problem statement:</b> 84.62% of 26 went to the HOA office; 46.15% used text/messaging; 15.38% paper form or logbook; 76.92% had experienced or heard of a double booking in the past 12 months. The interview: reservations through walk-ins, phone calls and emails; schedules recorded across <b>Google Calendar, spreadsheets and a logbook</b>; confirmed only after <b>GCash proof via email</b>.</p>
<p><b>Honesty point:</b> respondents rated problem 4 (audit trail) less strongly, so the <b>audit log is justified mainly by the association’s record-keeping duty</b> (RA 9904), not by felt need.</p>`,
 tbls:[5],must:["4 problems ↔ 4 objectives ↔ 4 tests (Table 5)","Problem 1 = office-only schedule; 2 = no automatic conflict detection; 3 = payments/expenses separate; 4 = records unverified, untraced, unprotected","Purpose: not to replace HOA policies but to apply them through a consistent digital workflow","Audit log justified by record-keeping duty, not by survey score (item 17 = 2.19)"]},

{h:"Significance of the Study (pp. 14–17)",html:`
<p>The first three stakeholders are the actors of the use case diagram.</p>
<ul>
<li><b>Residents (homeowners and tenants)</b> – check availability and request any time from a phone or computer; track status and see the reason when declined; consistent rates; printable slip with reference number; view a summary of how amenity income is spent. <i>Non-resident guests do not hold accounts</i>: a sponsoring resident or an administrator makes the reservation at the non-resident rate.</li>
<li><b>HOA administrators</b> (board officers, property manager, office staff) – fewer availability inquiries, prevention of double bookings, monthly reports in a few steps. Audit log and ledger support the RA 9904 duty to keep records. For the board: protects amenity income, links every payment to its reservation, charges non-residents their own rates, deposits and equipment records help recover damage costs, monthly income reports guide rate and maintenance decisions.</li>
<li><b>Security guards</b> – read-only view of the day’s approved reservations; confirm by reference number; settle disputes by the schedule on screen; their check-in/check-out is recorded so everyone sees who covers the gate. Because the guard cannot create, approve or change anything, the role adds convenience <b>without adding risk to the reservation data</b>.</li>
<li><b>Future researchers and developers</b> – reference for requirements, design, development and testing; can reuse the database structure, conflict-checking rules and evaluation instruments; suggested future work: online payment, notifications, several associations in one installation, larger or longer pilots.</li>
</ul>`,
 must:["Stakeholders: residents · HOA administrators · security guards · future researchers/developers","Guards are read-only: convenience without adding risk","Non-resident guests do NOT hold accounts"]},

{h:"Scope and Delimitation (pp. 17–19)",html:`
<p><b>Scope.</b> Design, development and testing of ReserBa for HOAs in residential subdivisions in General Trias, Cavite. Accessed through a web browser on a phone or computer. <b>Three roles.</b> Amenities: courts, clubhouse/function hall, swimming pools, gazebos – each with its own <b>operating hours, rates, deposit and buffer time</b>.</p>
<p><b>Included:</b> sign-up and login with privacy notice and consent · proof of residency + admin verification · availability calendar · requests with automatic checking (overlap, blocked dates, buffer, equipment quantity) · approval/rejection with recorded reason · walk-in and guest encoding · payment recording with proof upload + printable slip · equipment inventory tied to reservations · amenity fund ledger with monthly summary · monthly booking, income and expense reports (PDF and Excel) · read-only guard view · audit log. Tested with <b>30 predefined conflict test cases</b> and automated checks of database rules. Needs: <b>survey of 26 respondents</b> + <b>validation interview</b>.</p>
<p><b>Delimitations (NOT covered):</b></p>
<ul>
<li><b>No online payment gateway</b> – payments are outside the system (cash or e-wallet), recorded by an admin with proof attached.</li>
<li><b>No collection of HOA dues, penalties, or delinquent lists.</b> The ledger is a monitoring tool; it does not replace the official books.</li>
<li><b>No email or text notifications</b> (only in-app notices), <b>no native mobile app</b>, <b>no gate/access-control hardware</b>, <b>no multi-association</b> installation. Non-resident guests do not hold accounts.</li>
<li>Depends on an internet connection and on association policies (rates, hours, buffer) – the system applies policies, does not create them.</li>
<li><b>No association has formally adopted it</b>, so testing uses <b>sample data</b>, results describe behavior in a trial setting, and there is <b>no user acceptance rating</b>.</li>
</ul>`,
 must:["Not covered: payment gateway · dues/penalties · email/SMS · native app · gate hardware · multi-HOA","Ledger = monitoring tool, not the official books","Testing used sample data; no association has adopted it; no user acceptance rating"]}
],
/* ================= B ================= */
b:[
{h:"Temporal interval logic and conflict detection (Allen, 1983)",html:`
<p>Facility reservation platforms model each booking as a <b>continuous time interval</b> (Allen, 1983) with a start (T_start) and an end (T_end). Two reservations of the same amenity <b>conflict whenever each begins before the other ends</b>:</p>
<div class="eq">T_new_start &lt; T_existing_end AND T_new_end &gt; T_existing_start <span>(Equation 1)</span></div>
<p>Because the inequalities are <b>strict</b>, a reservation that starts at the exact minute a prior one ends is allowed when <b>zero turnaround</b> is needed. Shared facilities (clubhouses, pools) need cleaning, sanitation and inspection, so a configurable <b>buffer time B (minutes)</b> extends the condition:</p>
<div class="eq">T_new_start &lt; T_existing_end + B AND T_new_end + B &gt; T_existing_start <span>(Equation 2)</span></div>
<p>Wardana &amp; Sutopo (2026): enforcing overlap checks programmatically eliminates double bookings from logbook and messaging coordination. <b>In ReserBa, Equation 2 governs both the client-side visual timeline availability and the server-side validation</b>, and HOA <b>blocked dates</b> use the same interval logic.</p>
<p>👉 Try it in <a href="#/sim">Try it → conflict checker</a>.</p>`,
 must:["Eq 1 = plain overlap (strict inequalities → back-to-back allowed at zero turnaround)","Eq 2 = Eq 1 plus buffer B on both sides (cleaning/inspection)","Eq 2 is used for the on-screen timeline AND server-side validation, and for blocked dates"]},

{h:"Database constraints (PostgreSQL documentation)",html:`
<p>An <b>exclusion constraint</b> guarantees that when any two rows are compared on the specified columns with the specified operators, <b>at least one comparison returns false or null</b>. With a <b>resource</b> and a <b>time range</b> using the <b>“overlaps”</b> operator, the database cannot store two rows of the same resource with overlapping time ranges, <b>no matter which application or user inserts them</b>.</p>
<p>If two requests for the same amenity arrive at the same moment, the database accepts one and refuses the other. ReserBa is built on <b>Supabase (PostgreSQL)</b>, so it uses an exclusion constraint on the reservation table plus the buffer time, and treats the check shown on screen as <b>a convenience, not the final safeguard</b>.</p>`,
 must:["Exclusion constraint = no two rows may “overlap” on the chosen columns","Works regardless of which app or user inserts","On-screen check = convenience; database = final safeguard"]},

{h:"Role-based access control and Row Level Security",html:`
<p><b>RBAC</b>: permissions attach to roles, and users get them by being assigned to a role (Singh et al., 2024 apply RBAC to secure data in an IoT data processing framework). ReserBa’s three roles: <b>Residents</b> view availability, request, upload proof, follow own bookings. <b>HOA administrators</b> review and decide, record payments, manage amenities/equipment, view reports and the audit log. <b>Security guards</b> have a read-only view of the day’s approved reservations and can confirm by reference number.</p>
<p><b>Row Level Security (RLS)</b> (Supabase docs): a PostgreSQL feature that attaches rules to a table so the database decides which rows a signed-in user may read or change. It complements RBAC because the rule is enforced <b>where the data is kept</b>, so access rules are applied in the database as well as in the application.</p>`,
 must:["RBAC = permissions on roles; Singh et al. (2024), IoT","RLS = database decides which rows a user can read or change (Supabase)","Access rules applied in the database AND the application"]},

{h:"The software development process",html:`
<ul>
<li><b>Royce (1970)</b> – staged approach (requirements, analysis, design, coding, testing, operations), later known as <b>Waterfall</b>. Each stage produces documents used by the next. Royce also warned a strictly one-way sequence is risky, so <b>earlier phases should be revisited when testing reveals problems</b>.</li>
<li><b>Saravanos &amp; Curinga (2023)</b> – Waterfall as ordered phases; a <b>simulation of 100 projects</b> showed a shortage of resources (especially programmers in implementation) creates waiting between phases → plan work and people per phase for a four-member group with a fixed deadline.</li>
<li><b>Mishra &amp; Alzoubi (2023)</b> – compared structured and agile; Waterfall still common because of organized phases, many organizations combine it with agile.</li>
<li><b>ReserBa</b> follows the staged order of Waterfall for planning and documents and borrows <b>one agile habit: small branches reviewed through pull requests</b>. The Scrum Guide (Schwaber &amp; Sutherland, 2020) describes short iterations; <b>the group did not follow Scrum as a framework</b>.</li>
<li>The Waterfall model was also used in the court booking study (Wardana &amp; Sutopo, 2026).</li>
<li>The group calls its approach the <b>Software Development Life Cycle (SDLC)</b>.</li>
</ul>`,
 must:["Royce 1970 = Waterfall origin + warning to revisit earlier phases","Saravanos & Curinga 2023 = simulation of 100 projects, waiting between phases","Mishra & Alzoubi 2023 = Waterfall still common, often combined with agile","Borrowed agile habit = small branches + pull requests; NOT Scrum"]},

{h:"Web frameworks, cloud services, and database security",html:`
<p><b>React</b> builds screens from small reusable components (Meta Open Source). <b>Next.js</b> builds on React and adds routing, rendering on the server, and code that runs on the server in the same project (Vercel). That is why ReserBa uses Next.js: <b>one code base serves both the pages and the server code</b> that checks logins and saves requests – easier for a small group to maintain after the semester.</p>
<p><b>Cloud hosting</b> lets a small organization run a system without owning a server. ReserBa is hosted on <b>Vercel</b> and uses <b>Supabase</b> for PostgreSQL, login and file storage; both have free plans that suit a small association.</p>`,
 must:["Why Next.js: one code base for pages and server code; easier to maintain","Vercel hosts; Supabase = PostgreSQL + login + file storage; both free plans"]},

{h:"Local literature: RA 9904 and RA 10173",html:`
<ul>
<li><b>RA 9904 – Magna Carta for Homeowners and Homeowners’ Associations (2010).</b> <b>Sec. 10</b>: power to regulate use, maintenance, repair, replacement and modification of common areas and to impose or collect reasonable fees for open spaces, facilities and services. <b>Sec. 17</b>: keep financial and other records detailed enough to show the true financial condition to each member and prepare an annual financial statement. DHSUD carries out implementation and issued the <b>2021 Revised IRR (Department Order No. 2021-007)</b>.
 <br>→ Legal basis for: <b>amenity rates and deposits</b> (power to charge reasonable fees) and the <b>payment records, ledger and monthly reports</b> (duty to keep records). The ledger is a monitoring tool that complements the official books.</li>
<li><b>RA 10173 – Data Privacy Act of 2012.</b> Personal information is processed fairly and lawfully by the principles of <b>transparency, legitimate purpose, and proportionality (Sec. 11)</b>; people in charge adopt <b>reasonable and appropriate organizational, physical, and technical measures (Sec. 20)</b>. A reservation system gathers names, addresses, contact numbers and proof of residency, so it falls under the Act.
 <br>→ ReserBa responds with: <b>privacy notice with consent at sign-up, role-based access, hashed password storage, audit log</b>.</li>
<li><b>RA 8792 – Electronic Commerce Act of 2000</b> recognizes electronic documents and transactions.</li>
<li><b>RA 11201</b> created DHSUD.</li>
</ul>`,
 must:["Sec. 10 RA 9904 → rates and deposits; Sec. 17 → records, ledger, reports","RA 10173: Sec. 11 principles = transparency, legitimate purpose, proportionality; Sec. 20 = security measures","DHSUD IRR: Department Order No. 2021-007"]},

{h:"The four related systems",html:`
<table class="mini"><tr><th>Study</th><th>What / where</th><th>Result</th><th>Link to ReserBa</th></tr>
<tr><td><b>Wardana &amp; Sutopo (2026)</b></td><td>Badminton court booking app, sports center in Sleman, Indonesia. Waterfall; Flutter front end, Node.js back end; <b>temporal overlap detection algorithm</b>.</td><td>Evaluated with the <b>System Usability Scale (SUS)</b>: acceptable usability. SUS measures usability, <i>not</i> that double bookings were prevented.</td><td>Closest on schedule conflicts. ReserBa adds several amenity types, buffer, equipment, payments, reports, and <b>tests its conflict detection against predefined cases</b>.</td></tr>
<tr><td><b>Othman et al. (2023)</b></td><td>Web app that <b>recommends sports centers</b> in Malaysia (content-based filtering).</td><td>Not about reserving.</td><td>Web delivery of facility info; recommending amenities/time slots is a possible <b>later improvement</b>.</td></tr>
<tr><td><b>Quijada et al. (2026)</b></td><td>Integrated Community Information and Service Management System (Philippines). SDLC; resident profiling, request management, financial record-keeping.</td><td><b>Weighted mean 4.63</b>; highest: data security <b>4.71</b>, platform compatibility <b>4.70</b>.</td><td>Supports verified resident profiles, role-based data security, record of financial transactions; officials, staff and residents surveyed together.</td></tr>
<tr><td><b>Balintag et al. (2025)</b></td><td><b>SORMS</b> – Steffi’s Online Reservation Management System, Steffi’s Garden Resort. Web-based, real-time booking, digital payments. Agile Scrum; 50 participants (18 IT professionals, 32 end-users).</td><td>ISO/IEC 25010 overall <b>4.68</b>; <b>94% fewer booking errors, 80% faster processing</b>; compatibility lowest (4.18).</td><td>Closest in design (online booking + payments). ReserBa serves HOA shared amenities, checks overlaps and equipment quantity automatically, and keeps a ledger.</td></tr></table>`,
 tbls:[1],must:["Wardana & Sutopo: Indonesia, badminton, Flutter + Node.js, SUS","Othman: Malaysia, recommendation only (content-based filtering)","Quijada: 4.63 overall; data security 4.71; platform compatibility 4.70","Balintag: SORMS, 4.68 ISO/IEC 25010, 94% fewer errors, 80% faster, compatibility lowest 4.18","SUS measures usability, not that double bookings were prevented"]},

{h:"Synthesis and the research gap",html:`
<p>Three of four studies (Balintag; Quijada; Wardana &amp; Sutopo) replaced a paper- or message-based process with a web system and reported favorable results. These are the authors’ own evaluations in particular settings, so they are evidence that <b>the approach is workable, not a guarantee</b>. Allen (1983) → sound basis for detecting overlaps; PostgreSQL docs → enforce it where data is stored; RBAC + Philippine laws → control who sees and changes data; Royce → orderly way to build.</p>
<p><b>Old sources:</b> Allen (1983) and Royce (1970) are older than the usual five-year range; kept because they are <b>the original statements of ideas</b> that newer sources continue to apply.</p>
<div class="hook">🎯 <b>The gap:</b> among the sources reviewed, <b>none combines</b> an overlap and buffer check, an equipment quantity check, payment recording with an amenity fund ledger, role-based access with an audit log, and attention to RA 9904 and RA 10173 in one system for <b>subdivision HOA</b> amenities. The conflict-detection study doesn’t report payments or a ledger; the payments study doesn’t report an overlap test.</div>
<p>“Not reported” in Table 2 means the source does not describe it, <b>not that the system lacks it</b>.</p>`,
 tbls:[2],must:["Gap = no reviewed source combines overlap+buffer, equipment, payments+ledger, RBAC+audit log, for an HOA","“–” / Not reported ≠ proven absent","Allen and Royce kept because they are original statements of the ideas"]},

{h:"Conceptual framework (IPO) and Definition of terms",html:`
<p>The study uses the <b>Input–Process–Output (IPO)</b> model (Figure 1, p. 30).</p>
<ul><li><b>Inputs:</b> resident registration data and proof of residency; amenity, rate, equipment and blocked-date data; reservation requests; payment details and expenses; requirements drawn from the literature and laws.</li>
<li><b>Process:</b> the Software Development Life Cycle + main system functions (account verification and RBAC, schedule and equipment conflict detection, fee computation and administrator approval, payment recording and the ledger, report generation and audit logging).</li>
<li><b>Outputs:</b> the ReserBa web app, conflict-free reservations with printable slips, payment records and amenity fund summary, monthly reports, audit log with protected resident records.</li>
<li><b>Feedback arrow:</b> verification through the 30 conflict test cases, database rule tests and a demonstration of each module; results are used to revise the system.</li></ul>
<p>Terms: see <a href="#/cards">Cards → Glossary</a> (all 20 definitions of the paper).</p>`,
 figs:[1],must:["Framework = Input–Process–Output (IPO) with a feedback arrow","Process includes BOTH the SDLC and the main functions of the system"]}
],
/* ================= C ================= */
c:[
{h:"Research design and data gathering (pp. 33–35)",html:`
<p><b>Developmental research design with a descriptive component.</b> <i>Developmental</i> because the main output is a working system that the researchers designed, built and tested. <i>Descriptive</i> because a <b>needs survey and an interview</b> describe how amenity reservations are handled and what problems occur, summarized with frequencies, percentages and the weighted mean.</p>
<p><b>Four sources of evidence:</b> (1) review of literature and laws (Chapter II); (2) a <b>needs survey</b> of residents and HOA officers/staff, conducted <b>after the requirements were drafted and while the core modules were under development</b>; (3) a <b>validation interview</b> with an HOA representative; (4) <b>system testing</b> with predefined test cases and automated checks. Survey = quantitative; interview = qualitative supporting evidence.</p>
<ul>
<li><b>Documentary review</b> – laws, books, published studies.</li>
<li><b>Needs survey</b> – online questionnaire (Appendix A), <b>Google Form</b>, about <b>five minutes</b>, voluntary, without names. Purpose: confirm the Chapter I problems are experienced by the people concerned.</li>
<li><b>Validation interview</b> – one administrative representative of an HOA in General Trias, guided by Appendix B. Name of association and interviewee <b>withheld</b> under the signed <b>non-disclosure agreement</b> and the study’s ethical provisions.</li>
<li><b>System testing</b> – 30 predefined conflict test cases, role access checks, fee and payment checks, automated checks of database rules.</li>
</ul>`,
 must:["Developmental research design with a descriptive component","4 evidence sources: documents · survey · interview · testing","Survey: Google Form, ~5 minutes, voluntary, no names (Nov 22–25, 2026)","Interview: ONE HOA administrative representative; names withheld by NDA"]},

{h:"Respondents and sampling (pp. 35–36)",html:`
<p><b>Purposive sampling</b>: respondents are chosen because they meet certain criteria, not at random, since the study needs people who know how amenities are reserved. Residents: <b>homeowners or tenants aged 18+</b> who used or reserved a subdivision amenity. Officers/staff: board officers, property managers or office staff who handle reservations or records.</p>
<p><b>Planned 20, actual 26</b> (Table 3): residents 15 → 21; officers/staff 5 → 5. Of the 26: <b>20 homeowners, 2 tenants, 4 with an HOA officer/staff primary role</b>; one homeowner also served as officer/staff, so <b>five</b> answered the officer section. Reached through the researchers’ contacts → <b>not random; results describe these respondents and do not generalize</b>.</p>
<p><b>Interviewed HOA</b> manages two event halls (a social hall for up to 50 guests and a main hall for 100–150), a basketball court and a swimming pool.</p>`,
 tbls:[3],must:["Purposive sampling (criteria-based, not random)","Planned 20 (15 residents + 5 officers) → Actual 26 (21 + 5)","Not generalizable: reached through the researchers’ contacts","Residents: homeowners or tenants 18+ who used or reserved an amenity"]},

{h:"Statistical treatment, Likert scale, ethics",html:`
<p>Frequencies and percentages for multiple-choice items: <b>percentage = number who chose an answer ÷ total respondents × 100</b>. Problem statements: <b>four-point Likert scale (Likert, 1932)</b>, <b>no neutral option</b> so every respondent must lean toward agreement or disagreement. Summarized by the <b>weighted mean</b>:</p>
<div class="eq">WM = Σ(f × x) ÷ n <span>(Equation 3)</span></div>
<p>f = number of respondents giving a rating, x = numerical value of the rating, n = total respondents. <b>2.51 or higher = agreement</b> that the problem is experienced. <b>Median and mode</b> are reported too, because Likert ratings are <b>ordinal</b> and a few extreme answers can move the mean without changing the typical answer. Test results are reported as <b>cases passed over cases run</b>.</p>
<p><b>Ethics (RA 10173):</b> purpose explained, voluntary, can stop any time; survey began with a consent statement and privacy notice, no names or sensitive info, reported as group results; during testing the system held <b>sample data, not real households</b>.</p>
<p>Quick check: weighted mean of ten 3s and sixteen 4s would be (30+64)/26 = 3.62 → Strongly Agree.</p>`,
 tbls:[4],must:["Eq 3: WM = Σ(f × x) ÷ n","Scale 4/3/2/1; 3.26–4.00 SA · 2.51–3.25 A · 1.76–2.50 D · 1.00–1.75 SD","Agreement threshold = 2.51","Four-point, no neutral option; median + mode reported because Likert is ordinal"]},

{h:"Requirements analysis and phases (pp. 37–40)",html:`
<p>Requirements came from the Chapter I problems, literature and laws, and the roles of three users. Functional requirements are grouped in <b>six modules</b>: <b>accounts and access · amenities and equipment · booking · payments and ledger · reports and audit · the guard view</b>. Each has a priority of <b>Must, Should or Could</b> – Must items first, the rest added if time allowed. FR numbers run FR-01 to FR-30 (Table 22).</p>
<p><b>Three phases group the seven SDLC steps</b> (planning, requirements analysis, design, development, testing, deployment, maintenance):</p>
<ol>
<li><b>Phase 1: Research and Planning</b> (planning; requirements analysis) – identify the problem, review literature and laws, define objectives, set schedule and roles, prepare accounts and tools (GitHub repository, Supabase project, Vercel project), write group rules for branches, merging and sharing secrets. Outputs: Chapters I and II, schedule and roles, requirements list, risk list with a backup plan for each risk.</li>
<li><b>Phase 2: Execution and Development</b> (design; development) – use case diagram, DFDs, ERD, architecture, process flow, screen mockups, database rules. Development order by priority: application foundation and automatic deployment → login and roles → amenities and rates → availability calendar and booking form → conflict check → administrator approval → payments → reports → audit log → <b>then</b> equipment inventory, amenity fund ledger and guard view. Small branches merged by pull request; rules written as <b>numbered migration files</b> so the database can be rebuilt from the repository.</li>
<li><b>Phase 3: Refinement and Testing</b> (testing; deployment; maintenance) – ran conflict cases, role checks and full-flow checks, fixed and repeated failed tests until all 30 conflict cases and database checks passed; deployed with sample data and a maintenance plan. Complete when <b>all Must requirements pass their checks</b>. Checked at phone width; weekly database export by a technical helper planned.</li>
</ol>
<p><b>Add-ons reduced first</b> if the schedule got tight: equipment inventory, amenity fund ledger, guard view. Deadline: first week of December 2026.</p>`,
 tbls:[6,7],figs:[2],must:["6 modules: accounts/access · amenities/equipment · booking · payments/ledger · reports/audit · guard view","Priorities: Must, Should, Could","3 phases group 7 SDLC steps (Table 6)","Add-ons reduced first: equipment, ledger, guard view","Development was in a shared GitHub repository with branches reviewed by pull request; numbered migration files"]}
],
/* ================= D ================= */
d:[
{h:"Use case diagram (Figure 3)",html:`
<p>Three actors, all specializations of the generalized actor <b>Registered user</b> (shared login). Administrators can also <b>reset the password of a resident or guard and lock an account</b>. <b>Submitting a request, approving a request, and encoding a walk-in reservation each include the conflict check.</b> Submitting also includes “Compute fee and deposit”.</p>`,
 figs:[3],must:["Actors: Resident · HOA Administrator · Security Guard (generalization: Registered user)","«include» conflict check: submit request, approve/reject request, encode walk-in","Submit request also includes Compute fee and deposit"]},

{h:"Entity-relationship diagram (Figures 4–5)",html:`
<p><b>Twelve tables</b>: nine main (Figure 4) and three supporting (Figure 5: <b>guard_duty, notifications, login_attempts</b>). A user can make many reservations; an amenity can have many reservations and many blocked date ranges; a reservation can have many equipment lines (each linking an item to a quantity) and many payments, each of which can produce <b>at most one ledger entry</b>; administrative changes are recorded in the audit log.</p>`,
 figs:[4,5],must:["12 tables = 9 main + 3 supporting","payment → ledger entry: at most one (payment_id unique)","Supporting tables: guard_duty, notifications, login_attempts"]},

{h:"The five database rules (pp. 45–47)",html:`
<p>The rules are placed <b>in the database itself</b> so they hold regardless of how a record is saved.</p>
<ol>
<li><b>Overlap rule.</b> A pending or approved reservation occupies its range from <b>start to end + buffer</b>. A trigger stores this end of occupancy in <b>occupied_until</b>; the exclusion constraint <b>reservations_no_overlap</b> compares the amenity and the range start_at → occupied_until, so two pending/approved reservations of the same amenity with overlapping ranges cannot be saved. Ranges are <b>half-open</b>, so a reservation may start at the exact moment the previous buffer ends. <b>Rejected and cancelled reservations release their time.</b></li>
<li><b>Blocked-date and hours rule.</b> Blocked dates are in their own table. A trigger refuses a reservation that overlaps a blocked date (buffer included), ends before it starts, starts in the past, is outside operating hours, or runs past midnight. The blocked-date check <b>runs again at approval</b>. A blocked date cannot be saved over an <b>approved</b> reservation (cancel it first); over a <b>pending</b> one it is allowed, and approving that request is then refused. Blocked dates are <b>not</b> part of the exclusion constraint → enforced by triggers.</li>
<li><b>Equipment quantity rule.</b> On attaching equipment, a trigger <b>locks the equipment record</b>, adds units committed in overlapping pending/approved reservations, and rejects if the total exceeds the quantity owned (Eq 4). Because of the lock, two simultaneous requests cannot both take the last units. It is <b>conservative</b>: may refuse a request that would fit, never allows more than owned.</li>
<li><b>Row Level Security.</b> Every table has policies. Resident: own records + public availability. Administrator: manages the association’s records. Guard: only approved reservations for the <b>current day</b> + confirm by reference number. Proofs of residency and payment are in <b>two private storage buckets</b>, opened only through links that <b>expire after five minutes</b>.</li>
<li><b>Audit triggers and protected money records.</b> Triggers record every change to reservations, payments, ledger entries, amenities, blocked dates, equipment and user accounts (<b>seven tables</b>) with user, action and time; the audit log cannot be edited or deleted through the application. Ledger entries and payments are <b>voided with a reason and never deleted</b>; money is stored as <b>exact decimals</b>, not floating-point.</li>
</ol>`,
 must:["Rule 1 overlap: occupied_until + exclusion constraint reservations_no_overlap; half-open ranges; rejected/cancelled free their time","Rule 2: blocked dates + hours by TRIGGERS (not in the constraint); re-checked at approval","Rule 3: row lock on equipment; conservative check","Rule 4: RLS on every table; 2 private buckets; 5-minute signed links","Rule 5: audit on 7 tables; void, never delete; numeric(10,2)"]},

{h:"User interface design (pp. 47–52)",html:`
<p>Screens are <b>phone-first</b>, enlarged for computers. Figures 6–9 are wireframes prepared before development: resident screens (sign-up with privacy notice and consent, availability calendar, booking form with conflict message and fee summary, reservations list); administrator requests queue and request details (approve/reject + reason); amenities/equipment with blocked dates; ledger with export button; guard view, reservation slip, audit log. Amounts are placeholders because rates are set by each association. <b>Screen flow (Figure 10):</b> everyone starts at login/sign-up and is sent to the home screen of their role.</p>`,
 figs:[6,7,8,9,10],must:["Wireframes were prepared BEFORE development; layout and flow kept","Screen flow starts at login/sign-up → home screen of the role"]},

{h:"System architecture (pp. 52–54)",html:`
<p><b>Three-layer</b> web application hosted in the cloud (Figure 11). Users reach it over <b>HTTPS</b>. <b>Front end</b>: Next.js (React) + Tailwind CSS; <b>FullCalendar</b> for week/month on computers, <b>a day strip on phones</b>. <b>Back end</b>: Next.js server actions and route handlers on <b>Vercel, Singapore region</b>, beside the database; applies business rules and calls database functions. <b>PDF and Excel reports are generated in the administrator’s browser</b>. The back end talks to <b>Supabase</b>: authentication, PostgreSQL (constraints, RLS, triggers), and two private storage buckets. Source code is in <b>GitHub</b>, linked to Vercel so every merged change deploys automatically.</p>
<p><b>Flow:</b> user action → request to the app → back end checks the login from its <b>signed token</b> → calls the database operation → response on screen. A reservation request is saved by one database function, <b>request_reservation</b>, which runs checks and saving in <b>a single transaction</b>. If the database refuses (e.g. overlap), the refusal returns as a clear message. <b>Only two settings</b> connect the app to the database: the Supabase <b>project URL</b> and its <b>public (anonymous) key</b>; <b>no secret key is stored in the app</b>.</p>`,
 figs:[11],tbls:[8,9],must:["3 layers: Browser → Next.js on Vercel (Singapore) → Supabase (Singapore)","Next.js 16 · React 19 · Tailwind 4 · FullCalendar 7 · PostgreSQL 17","Reports generated in the browser: jsPDF + jspdf-autotable, ExcelJS","Only 2 settings: Supabase URL + public anon key; no secret key in the app","The system does NOT work offline (Table 9)"]}
],
/* ================= E ================= */
e:[
{h:"The reservation process, in order (pp. 54–57)",html:`
<p>A <b>verified resident</b> logs in and chooses amenity, date, time and equipment. The system applies the checks <b>in a fixed order</b>:</p>
<ol>
<li>Is the amenity open for booking and the requester a verified resident?</li>
<li>Is <b>end later than start</b>, and <b>start not in the past</b>?</li>
<li>Within the <b>operating hours</b> of the amenity, on <b>one calendar day</b>?</li>
<li>Not on a <b>blocked date</b>?</li>
<li>No overlap with a pending or approved reservation <b>including the buffer</b> (Equation 2)?</li>
<li>Requested <b>equipment available</b> (Equation 4)?</li></ol>
<p>Any failure → reason shown, resident changes the request. All pass → system <b>computes the fee and deposit</b> and saves the request as <b>Pending</b>. Then: resident <b>uploads proof of payment</b> → an administrator <b>records the payment</b> → administrator can <b>approve only after a down payment has been recorded</b> (a percentage of the total fee set per amenity, <b>50% by default</b>) → at approval the <b>blocked-date check runs again</b> → approve: <b>reference number + printable slip</b>, payment entered in the <b>ledger as income</b>, action saved in the <b>audit log</b>; reject: reason recorded and shown. On the day, the <b>guard confirms by reference number</b>.</p>
<p>A request <b>by a resident with no proof of payment is cancelled after 48 hours</b> so the time is released.</p>`,
 figs:[12,13],must:["Order: open+verified → end>start & not past → operating hours one day → blocked dates → overlap+buffer → equipment","All pass → Pending (fee and deposit computed by the database)","Approval needs a recorded down payment (default 50%); blocked-date check re-runs at approval","Approve → reference no. + slip + ledger income + audit log","48 hours with no proof of payment → cancelled (time released)"]},

{h:"Equations and the fee",html:`
<table class="mini"><tr><th>Eq.</th><th>Formula</th><th>Meaning</th></tr>
<tr><td>1</td><td>T_new_start &lt; T_existing_end AND T_new_end &gt; T_existing_start</td><td>Plain overlap; zero turnaround allowed</td></tr>
<tr><td>2</td><td>T_new_start &lt; T_existing_end + B AND T_new_end + B &gt; T_existing_start</td><td>Overlap with buffer B (cleaning/inspection)</td></tr>
<tr><td>3</td><td>WM = Σ(f × x) ÷ n</td><td>Weighted mean of Likert answers</td></tr>
<tr><td>4</td><td>Q_committed + Q_requested ≤ Q_owned</td><td>Equipment check. Committed = units in overlapping pending/approved reservations; requested = units asked; owned = total the association owns</td></tr></table>
<div class="hook"><b>Fee</b> = hours × hourly rate (the <b>non-resident rate when a guest name is given</b>) rounded to centavos + (equipment rate × quantity for each line).<br><b>Deposit</b> = copied from the amenity and kept <b>separate</b> from the fee.<br><b>Down payment needed for approval</b> = fee × the amenity’s percentage (50% default).</div>
<p>Example: clubhouse 3 hours at ₱500/hour resident rate = ₱1,500; 10 chairs at ₱5 = ₱50 → fee ₱1,550; down payment (50%) = ₱775. <i>(Example numbers are invented for practice; the paper does not give rates, because each association sets its own.)</i></p>
<p>👉 <a href="#/sim">Try it → fee calculator</a>.</p>`,
 must:["Eq 4: Q_committed + Q_requested ≤ Q_owned","Guest rate applies when a guest name is given","Deposit is separate from the fee and copied from the amenity","Money = numeric(10,2); rounded to centavos"]},

{h:"Holds, references, voiding",html:`
<ul>
<li><b>48-hour hold</b>: a pending request made by a resident without proof of payment is cancelled after 48 hours. Expiry runs <b>before every new booking</b> and, where the <b>pg_cron</b> extension is on, <b>every 15 minutes</b>.</li>
<li><b>Reference number</b>: unique code issued on approval (it looks like RB-0001, RB-0002 …); used by the guard.</li>
<li><b>Void, never delete</b>: payments and ledger entries are voided with a reason.</li>
<li><b>One transaction</b> per request: request_reservation checks the account is active and verified, saves the reservation and its equipment lines and sets the fee, all together. If any step is refused, nothing is saved.</li>
</ul>`,
 must:["Expiry runs before every new booking + every 15 minutes with pg_cron","Reference number given on approval","request_reservation = single transaction"]}
],
/* ================= F ================= */
f:[
{h:"Twelve tables at a glance",html:`
<table class="mini"><tr><th>Table</th><th>Purpose (paper’s words)</th></tr>
<tr><td>users</td><td>Accounts of residents, administrators, and guards; one row per login account</td></tr>
<tr><td>amenities</td><td>Reservable facilities with hours, rates, deposit, buffer time</td></tr>
<tr><td>blocked_dates</td><td>Date and time ranges set aside by the HOA</td></tr>
<tr><td>reservations</td><td>Requests and approved reservations of residents and guests</td></tr>
<tr><td>equipment</td><td>Lendable items of the association</td></tr>
<tr><td>reservation_equipment</td><td>Equipment lines of a reservation; one line per item per reservation</td></tr>
<tr><td>payments</td><td>Payments recorded against reservations</td></tr>
<tr><td>ledger_entries</td><td>Amenity fund ledger of income and expenses; voided, never deleted</td></tr>
<tr><td>audit_logs</td><td>Record of changes to the main tables; cannot be edited or deleted through the app</td></tr>
<tr><td>guard_duty</td><td>Shifts of security guards</td></tr>
<tr><td>notifications</td><td>In-app notifications</td></tr>
<tr><td>login_attempts</td><td>Failed login counts used to delay repeated wrong passwords</td></tr></table>
<p>Prices and amounts are <b>numeric(10,2)</b> so they are exact. Status columns accept only the listed values; the database refuses any other. Marks: <b>PK</b> primary key, <b>FK</b> foreign key, <b>Required</b> cannot be empty.</p>`,
 must:["12 tables; money = numeric(10,2)","Status values are enforced by the database (CHECK)"]},

{h:"Status values you must know",html:`
<table class="mini"><tr><th>Column</th><th>Allowed values</th></tr>
<tr><td>users.role</td><td>resident (default) · admin · guard</td></tr>
<tr><td>users.resident_type</td><td>homeowner · tenant (required before a resident is verified)</td></tr>
<tr><td>users.residency_status</td><td>pending (default) · verified · rejected</td></tr>
<tr><td>reservations.status</td><td>pending (default) · approved · rejected · cancelled</td></tr>
<tr><td>payments.kind</td><td>fee (default) · deposit</td></tr>
<tr><td>payments.method</td><td>cash · e-wallet</td></tr>
<tr><td>payments.status</td><td>submitted (default) · recorded · void</td></tr>
<tr><td>ledger_entries.entry_type</td><td>income · expense</td></tr>
<tr><td>users.avatar_color</td><td>green · blue · amber · rose · violet · slate</td></tr>
<tr><td>amenities.downpayment_percent</td><td>0 to 100; default 50</td></tr></table>`,
 must:["reservation status: pending → approved/rejected/cancelled","payment status: submitted → recorded → void","reject_reason required when status = rejected; void payment needs a reason"]},

{h:"Views and database functions",html:`
<p><b>Four views:</b> <b>availability</b> (booked and blocked ranges of each amenity <i>without personal details</i>, so every resident sees which times are taken) · <b>fund_summary</b> (monthly income and expense totals for the read-only fund screen) · <b>guard_today</b> (approved reservations of the day) · <b>guard_on_duty</b> (guards on duty).</p>
<p><b>Main functions:</b> <b>request_reservation</b> saves a request and its equipment lines in one transaction. Triggers compute <b>occupied_until</b>, check blocked dates and operating hours, check equipment quantity, update the fee, hold a pending request for 48 hours, copy a payment to the ledger, protect the ledger and audit log from changes, and write the audit log. Other functions: administrator <b>reset password</b> and <b>lock/unlock</b> account, guard <b>find a reservation by reference number</b> and <b>check in/out</b>, a person <b>delete their own account</b>, and <b>count failed logins</b>.</p>`,
 must:["Views: availability · fund_summary · guard_today · guard_on_duty","availability view shows no personal details","Account functions: reset password, lock/unlock, delete own account, count failed logins"]}
],
/* ================= G ================= */
g:[
{h:"Conflict testing: how it was done (pp. 76–78)",html:`
<ul>
<li><b>30 predefined cases, T01 to T30</b>, using sample data: a <b>clubhouse with a 60-minute buffer and hours 8:00 AM to 10:00 PM</b>, a <b>court with no buffer</b>, and tables and chairs as equipment.</li>
<li>The test file <b>database_rules_test.sql</b> runs each case against the database rules, records expected and actual results, and <b>rolls back</b> its changes. <b>T21 has two parts</b> (equal times, earlier end), so the file records <b>31 results for 30 cases</b>. All matched.</li>
<li>Run independently on <b>PostgreSQL 16</b> with stand-in authentication tables: <b>133 of 133 checks passed</b> = <b>31 conflict cases + 102 checks</b> of fees, down payments, holds, role access, account locks, guard duty, passwords, the ledger and account deletion. The production database runs <b>PostgreSQL 17</b>, so this shows the rules work <i>on the engine</i>, not that the live project was re-tested that day.</li>
<li><b>T23 and T30</b> (two simultaneous requests) ran with the script <b>simultaneous_test.sh</b> using <b>two real database connections</b>: in each pair, <b>exactly one accepted, the other refused</b>.</li>
<li>Half-open ranges: starts exactly when the buffer ends (<b>T09, T11</b>) → accepted; starts inside the buffer (<b>T07, T08, T10</b>) → refused.</li>
<li>T17, T18, T24, T26 are refused by the <b>blocked-date and operating-hours triggers</b>, not the exclusion constraint.</li>
</ul>`,
 tbls:[23],must:["30 cases; 31 results (T21 has two parts)","133/133 on PostgreSQL 16 = 31 conflict + 102 other checks","T23, T30 = two real connections: exactly one wins","T09/T11 accepted; T07/T08/T10 refused","T17, T18, T24, T26 are refused by triggers, not the constraint","Production = PostgreSQL 17; test engine = PostgreSQL 16"]},

{h:"Other checks and what was NOT measured",html:`
<p>Full flow of each role in a browser against the Supabase project: signing in as each role, uploading proof of residency, verifying a resident, booking with equipment, seeing the conflict message, uploading and recording proof of payment, approving, opening the slip, blocking a date, encoding a walk-in, adding an expense, exporting both reports to <b>PDF and Excel</b>, reading the audit log, and checking a reference number as a guard. <b>Lint check and production build finish without errors.</b> Layout checked at <b>390 px</b> phone width.</p>
<div class="hook">⚠️ <b>No time measurements</b> (e.g. how long a resident takes to submit a request), so the study makes <b>no claim about task times</b>. <b>No user acceptance rating.</b> Evidence = survey for <b>need</b> and testing for <b>function</b>.</div>`,
 must:["Full-flow check per role, lint and build clean, 390 px layout","No task-time claims; no user acceptance rating"]},

{h:"Needs survey results",html:`
<p>26 respondents. 65.38% (n = 17) lived in or worked for the subdivision for more than three years; 57.69% (n = 15) reserved or handled a reservation once or twice in the past 12 months.</p>
<ul>
<li>How they reserve: HOA office <b>84.62% (22)</b> · text/messaging <b>46.15% (12)</b> · called the HOA/property manager <b>26.92% (7)</b> · paper form or logbook <b>15.38% (4)</b>. Same-day answer: <b>73.08% (19)</b>.</li>
<li>Double booking in the past 12 months (experienced or heard of): <b>76.92% (20)</b> – once or twice 53.85% (14), several times 15.38% (4), often 7.69% (2); <b>19.23% (5)</b> had not.</li>
<li>Payments recorded: screenshots of e-wallet/bank transfers <b>76.92% (20)</b> · cash receipts <b>50.00% (13)</b> · logbook entries <b>19.23% (5)</b>.</li>
<li><b>Problem areas</b> (weighted mean): 1 schedule/tracking/gate 2.81 · 2 overlaps/equipment <b>2.52</b> (just passed) · 3 payment/records 2.83 · 4 verification/traceability/privacy 2.83 → all <b>Agree</b>; all medians 3 and modes 3. Interest in an online system <b>3.38 Strongly Agree</b>; <b>80.77% (21 of 26)</b> agreed or strongly agreed they would use it.</li>
<li>Highest statements: items <b>16</b> (verify homeowner/tenant) and <b>18</b> (privacy) <b>3.15</b> each; then item <b>11</b> (guards can’t confirm) <b>3.08</b>.</li>
<li><b>Below the 2.51 threshold:</b> item 13 equipment <b>2.08</b> (equipment usually arranged separately, not borrowed from the HOA); item 10 knowing why approved/declined <b>2.50</b> (split evenly, median 2.5, two modes); item 17 record of who approved/changed <b>2.19</b>.</li>
<li>Most useful features (pick up to 3): request tracking <b>92.31%</b> · calendar <b>88.46%</b> · payment/receipt records <b>69.23%</b> · conflict checking <b>65.38%</b> · monthly reports <b>57.69%</b> · guard confirmation <b>30.77%</b> · equipment booking <b>19.23%</b>.</li>
<li><b>Officers/staff (5):</b> all handled fewer than ten requests a month; 4 of 5 (80%) spent under one hour a week on inquiries and records; income and expenses in a notebook and spreadsheet (80%, n = 4) or notebook (n = 1) → the load of one association is small → supports <b>free plans</b> and putting equipment and guard confirmation among the add-ons reduced first.</li>
</ul>`,
 tbls:[24,25],chart:"all",must:["Office 84.62% · messaging 46.15% · paper 15.38% · double booking 76.92%","Area means: 2.81 · 2.52 · 2.83 · 2.83; interest 3.38; would use 80.77% (21/26)","Below threshold: item 13 (2.08), item 10 (2.50), item 17 (2.19)","Highest: items 16 and 18 (3.15); item 11 (3.08)","Features: tracking 92.31 · calendar 88.46 · payments 69.23 · conflict 65.38 · reports 57.69 · guard 30.77 · equipment 19.23"]},

{h:"The validation interview",html:`
<p>An HOA representative described: residents ask by phone, email or walk-in and pay by <b>GCash</b> or in person; for the event halls, <b>full payment and a security deposit are made two to three weeks ahead</b> with a <b>non-refundable 50 percent down payment</b> if the reservation is cancelled. Proof of payment sent by <b>email</b>; confirmed schedules recorded across <b>Google Calendar, spreadsheets and a logbook</b>; the accountant prepares financial reports separately. Overlaps in the halls are prevented by <b>fixed time blocks (8:00 AM to 2:00 PM and 4:00 PM to 10:00 PM)</b> with a <b>one-hour cleaning interval</b>, and by advance reservations for sports leagues. Named bottlenecks: rush or after-hours court requests when no staff can verify payment; checking monthly dues before a hall is approved; office verification or accompaniment at the village gates; older residents’ difficulty with digital tools. An all-in-one system would help <b>if walk-in assistance remained available</b>.</p>
<p><b>Two findings shaped the system:</b></p>
<ol><li>The 50% down payment and the need to verify payment → the <b>down payment rule</b> (approve only after a down payment is recorded) and the <b>walk-in screen</b>.</li>
<li>Fixed blocks with a cleaning interval vs ReserBa’s <b>any time within operating hours + buffer</b>. A fixed block can be reproduced with hours and a buffer; <b>fixed sessions as a setting are not offered</b> (future work).</li></ol>
<p><b>Not built:</b> checking of dues before approval – the administrator must check the association’s own records.</p>`,
 must:["Interview shaped 2 things: down payment rule + walk-in screen","Fixed time blocks 8:00 AM–2:00 PM and 4:00 PM–10:00 PM with a 1-hour cleaning interval","Dues check not built","Representative asked that walk-in assistance remain available"]},

{h:"Module status (Table 22)",html:`<p>Every functional requirement has a working screen, with one limit: <b>FR-04</b> is met for residency and resident type only (standing/dues not recorded). Seven modules complete; <b>additions beyond the requirements:</b> administrator reset of a resident’s or guard’s password, locking accounts, a delay after repeated wrong passwords, in-app notifications, deletion of one’s own account by residents and guards, changing the username.</p>`,
 tbls:[22],must:["FR-01–05 accounts · 06–08 amenities/equipment · 09–18 booking · 19–23 payments/ledger · 24–26 reports/audit · 27–28 guard · 29–30 general","Audit log covers seven tables; equipment lines and guard duty NOT audited","Deposit refunds not recorded"]}
],
/* ================= H ================= */
h:[
{h:"Trust is built into the schema (privacy · access · accountability)",html:`
<table class="mini"><tr><th>Privacy (RA 10173)</th><th>Access</th><th>Accountability (RA 9904)</th></tr>
<tr><td>Consent at sign-up (consent_at stored)<br>Hashed passwords<br>Private files, 5-minute signed links<br>Sign-up asks for a bill, title or lease as proof of residency (not a government ID)</td><td>Three roles<br>Row Level Security on every table<br>Guard sees today’s approved only<br>Login gate (proxy checks the signed token before a page is shown)</td><td>Money as numeric(10,2)<br>Payments voided, never deleted<br>Audit log on 7 tables<br>Audit log cannot be edited or deleted through the app</td></tr></table>
<p><b>Breach rule:</b> the association, as the party in charge of personal data, must report a leak to the <b>National Privacy Commission</b> and affected residents <b>within 72 hours</b> (Data Privacy Act of 2012).</p>
<p><b>Safe exports:</b> in the Excel export, text starting with <b>=, +, − or @</b> gets a leading apostrophe so a spreadsheet never reads a name or note as a formula.</p>`,
 must:["72 hours to report a breach to the NPC and residents","Excel: = + - @ → leading apostrophe","Files: JPG, PNG, PDF; 5 MB; two private buckets; folder named after the owner; 5-minute links"]},

{h:"Known limits (Table 26)",html:`<p>Say these yourself, plainly, before the panel finds them. Each has a handling.</p>`,
 tbls:[26],must:["No cap on pending requests / how far ahead you can book","No midnight-crossing hours (T26)","Deposit refunds not recorded","Cancelling an approved reservation does not void its payments","Locked user’s token works up to 1 hour in direct DB calls; app signs out at once","Free plan: pause after 7 days idle, no downloadable backups, few emails per hour"]},

{h:"Rollout, configuration, backup (pp. 57–59)",html:`
<p><b>Rollout.</b> (1) Use it <b>alongside the current process first</b> – for the first month the office keeps its logbook and enters walk-ins in ReserBa. (2) <b>Name the people responsible</b>: one HOA officer is the system contact; one technical helper handles maintenance; <b>Supabase and Vercel accounts belong to the association</b> under an association email, not a student. (3) <b>Verify residents</b> before opening bookings (system does not check dues or standing). (4) <b>Clear the sample data</b>.</p>
<p><b>Configuration before opening.</b> The association enters operating hours, hourly rate for residents and guests, deposit, buffer time and down payment percent per amenity; blocked dates; equipment with quantity and rate. Two Supabase settings: site/redirect address for reset and confirmation emails, and email confirmation or an email service (built-in service sends only a few emails each hour). <b>Vercel’s protection page must be turned off</b> for residents to reach the site; turn on <b>leaked-password protection</b> in Supabase.</p>
<p><b>Backup and protection.</b> Free Supabase does not allow downloading backups → <b>weekly export</b> by the technical helper to a private association-owned folder. A free project is <b>paused after seven days without use</b> → open weekly, or get a paid plan with daily backups. <b>Review admin and guard accounts every three months and after each election.</b> Reservations, payments and audit records are never deleted, only cancelled or voided.</p>
<p><b>Scaling.</b> Free plans suffice for one subdivision (the five officers each handled fewer than ten requests a month). Growth: move to a paid Supabase plan (daily backups, no pause). A second association needs <b>its own installation</b>: create a Supabase project, apply the migration files in order, set the two environment variables in a new Vercel project, enter the association’s policies.</p>`,
 must:["Month 1: parallel run (logbook + ReserBa walk-in screen)","Accounts owned by the association, not a student","Weekly database export; open at least weekly; review accounts every 3 months","New HOA = new installation (one HOA per install): Supabase project + migrations in order + 2 env vars on Vercel"]},

{h:"Future work",html:`<ol>
<li>Notifications by email or text message (now in-app only).</li>
<li>An online payment gateway so payments are confirmed automatically.</li>
<li>A limit on pending requests per resident and on how far ahead a booking can be made.</li>
<li>Recording deposit refunds; voiding payments of an approved reservation when cancelled; a check when equipment quantity is lowered below what is requested.</li>
<li>Audit triggers on equipment lines (lent/returned) and on guard duty.</li>
<li>Opening hours past midnight, a native mobile app, HOA dues and penalties, several associations in one installation.</li>
<li>(From the interview) fixed sessions as a setting.</li></ol>`,
 must:["6 future-work items; plus fixed sessions (from the interview)"]},

{h:"Charter, milestones and risks (pp. 85–88)",html:`<p>Project charter: title and purpose, scope and exclusions, objectives and deliverables (working system at its production address, source code with migration and test files, the paper, maintenance plan and user guide, demonstration), team, milestones, resources (free plans and tools, no budget during the study), risks, approval signatures. <b>The researchers intend to keep the system running after the semester and to offer it to associations.</b></p>`,
 tbls:[27,28,29],must:["Milestone: 129 database checks passed by Nov 15","Risk: free DB paused after 7 days → open weekly / Restore / paid plan","Resources: free plans; no budget during the study"]}
],
/* ================= J ================= */
j:[
{h:"How the code is laid out (from the ReserBa repository)",html:`
<p class="note">This part comes from the project repository and its docs folder, not from the paper. Use it to answer “show me in the code”.</p>
<ul>
<li><b>Stack:</b> Next.js 16.4.5, React 19.3, Tailwind CSS 4, FullCalendar 7, <code>@supabase/ssr</code> + <code>@supabase/supabase-js</code>, ExcelJS, jsPDF + jspdf-autotable.</li>
<li><b>Pages</b> live in <code>src/app</code>: public (<code>/</code>, <code>/login</code>, <code>/signup</code>, <code>/forgot-password</code>, <code>/privacy</code>, <code>/terms</code>, <code>/welcome</code>) and signed-in groups under <code>(app)</code>: <code>home</code>, <code>calendar</code>, <code>book</code>, <code>reservations</code>, <code>fund</code>, <code>account</code>, <code>notifications</code>, <code>guard</code>, and <code>admin/</code> (requests, walk-in, residents, amenities, equipment, ledger, reports, audit).</li>
<li><b>Server actions</b> sit next to pages (<code>actions.ts</code>) – e.g. <code>decideReservation()</code>, <code>recordNewPayment()</code>, <code>voidPayment()</code>, <code>markEquipment()</code> in admin/requests.</li>
<li><b>Shared code</b> in <code>src/lib</code>: <code>money.ts</code>, <code>time.ts</code>, <code>reservations.ts</code>, <code>spreadsheet.ts</code> (Excel safe text), <code>upload.ts</code>, <code>username.ts</code>, <code>errors.ts</code>, <code>supabase.ts</code> / <code>supabase-server.ts</code>.</li>
<li><b><code>src/proxy.ts</code></b> runs before every page: keeps the login cookie fresh and sends visitors without a login to <code>/login</code> for protected prefixes (<code>/home /calendar /book /reservations /fund /account /admin /guard /files</code>). It uses <code>getClaims()</code> (checked from the token’s own signature, so most requests need no trip to Supabase). <b>The real protection is still Row Level Security.</b></li>
<li><b>Database:</b> <code>supabase/migrations</code> – <b>21 numbered files</b> (first <code>20261108100001_create_users_table</code>, Nov 8 2026; last <code>…100021_stream_notifications_to_the_browser</code>). <code>supabase/seed.sql</code> holds the sample data.</li>
<li><b>Docs:</b> <code>docs/database-schema.md</code>, <code>module-specs.md</code>, <code>project-status.md</code>, <code>security-checklist.md</code>, <code>maintenance-plan.md</code>.</li>
</ul>`,
 must:["21 migrations, Nov 8 → early December 2026","proxy.ts = login gate; real protection = RLS","Server actions per feature in actions.ts files"]},

{h:"The migration list (what each one adds)",html:`
<ol class="mig">
<li>create users table</li><li>create amenities table</li><li>create blocked_dates table</li><li><b>create reservations table</b> (exclusion constraint + triggers)</li><li>create payments table</li><li>create audit_logs and triggers</li><li>create availability view</li><li>add Row Level Security policies</li><li>create storage buckets</li><li>create equipment tables</li><li>create ledger_entries table</li><li>create guard lookup</li><li><b>add request_reservation function</b> (Nov 15)</li><li>let rejected residents resubmit proof</li><li>add down payment and hold expiry (Dec 2)</li><li>add usernames</li><li>add account lock, guard duty and avatar</li><li>add delete my account (Dec 3)</li><li>let people choose a username once</li><li>add login timeout, notifications and profile changes</li><li>stream notifications to the browser</li></ol>`,
 must:["#4 reservations (constraint), #13 request_reservation, #15 down payment + 48-hour hold, #18 delete my account"]},

{h:"How a reservation is checked in the code",html:`
<p>In <code>…100004_create_reservations_table.sql</code>:</p>
<ul>
<li>Table <b>reservations</b> has the constraint <code>exclude using gist (amenity_id with =, tstzrange(start_at, occupied_until) with &amp;&amp;) where (status in ('pending','approved'))</code> named <b>reservations_no_overlap</b>. Rejected and cancelled are left out so they free their time; the end of a range is not part of it (half-open).</li>
<li>Other checks: <code>end_at &gt; start_at</code>; a reservation needs a person (<code>user_id</code> or <code>guest_name</code>); a rejected one needs a reason.</li>
<li><b>reservations_before_save()</b> is a <code>security definer</code> trigger (a resident cannot read blocked dates or other people’s reservations, yet the checks must see them). On insert it: forces a resident to book for themselves; requires status pending; checks the amenity exists and is active; only a <b>verified resident</b> may request; end after start; start not in the past; <b>operating hours read in Philippine time (Asia/Manila) on one calendar day</b>; then the database decides: <code>occupied_until = end_at + buffer_minutes</code>, <code>total_fee = base_rental_fee(...)</code>, <code>deposit</code> copied from the amenity; then calls <code>assert_not_blocked</code>.</li>
<li>On update only <b>status and reject reason</b> may change (“A reservation cannot be edited. Cancel it and make a new one.”). Allowed status moves: pending → approved/rejected/cancelled; approved → cancelled. A resident can only cancel their own. On <b>approval</b> the block check runs again and the reference number <b>RB-0001, RB-0002 …</b> is taken from a sequence.</li>
<li><b>base_rental_fee</b>: hours × rate (non-resident rate for a guest), part hours charged in proportion, rounded to 2 decimals.</li>
<li><b>assert_not_blocked</b> raises “This time is blocked by the association.” when a blocked date overlaps. <b>blocked_dates_check_reservations</b> refuses a block over an approved reservation.</li>
<li><b>request_reservation(...)</b> (migration 13): inserts the reservation, catches <code>exclusion_violation</code> and re-raises a plain sentence (“That time overlaps another reservation … the buffer time counts too”), then inserts equipment lines from a JSON list. It runs with the caller’s rights so RLS and all triggers still apply. Resident booking form and admin walk-in both call it → <b>a single place where a request is created</b>.</li>
</ul>`,
 must:["Constraint: gist, amenity_id =, tstzrange(start_at, occupied_until) &&, where status in (pending, approved)","reservations_before_save = security definer trigger; database decides occupied_until, fee, deposit","Reference number RB-0001… taken on approval","Why a function: one transaction → no half-saved reservation without its equipment"]},

{h:"Security checklist and maintenance (from docs)",html:`
<p><b>Launch check, Nov 19 2026</b> (12 items): passwords hashed (Supabase Auth) · HTTPS forced + HSTS header · XSS blocked (no raw HTML; React escapes; Excel formula text escaped; X-Frame-Options DENY) · login rate limit (Supabase: 30 sign-ins per 5 minutes per IP; login moved to the browser so people don’t share Vercel’s one address) · session cookie Secure fixed, HttpOnly not set on purpose (the Supabase SSR library needs to read it) · uploads limited to JPG, PNG, PDF, 5 MB (browser and buckets) · debug off · unused packages removed · git history scanned for leaked keys (clean) · <b>no secret/service_role key anywhere in the code, only the public anon key</b> · RLS on all tables · <b>prices rechecked on the server</b> (the database computes fee and deposit and overwrites anything the browser sends).</p>
<p><b>Account tools:</b> usernames (3–20 lowercase letters, digits, dots, underscores; reserved: admin, guard, staff, support, root, reserba, hoa); lock and password reset are admin-only database functions, refused for administrators and for your own account, end sessions and are audited; <b>delete my account</b> (residents and guards; refused for administrators and while an approved reservation has not ended); email optional; known trade-off: login asks the database which email belongs to a username.</p>
<p><b>Maintenance plan:</b> HOA owns the accounts · one officer is the system contact · one technical helper. <b>Weekly:</b> export backup, open the system. <b>Monthly:</b> update packages, compare the monthly report with payment records. <b>Every 3 months and after each election:</b> review admin/guard access, set moved-out tenants back to unverified. <b>When things go wrong:</b> site down → check Vercel/Supabase, press Restore if paused; leaked key → new keys in Supabase, put in Vercel, delete old; personal data exposed → tell NPC and residents within 72 hours. <b>Rules that do not change:</b> never delete reservations, payments or audit records; never put the secret key in code or GitHub; test every change before it goes live.</p>`,
 must:["No secret key in the code; only the public anon key","Fee recomputed by the database; browser value overwritten","Login rate limit: 30 per 5 minutes per IP (Supabase)","Maintenance: weekly export; monthly updates + report check; 3-monthly access review"]}
]
};
