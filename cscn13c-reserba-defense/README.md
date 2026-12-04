# CSCN13C ReserBa Defense Reviewer

Reviewer for the **ReserBa** research paper, system and defense (Software Engineering II, LPU-Cavite, December 2026). Built from the final research paper (92 pages), the defense deck (12 slides with speaker notes), and the ReserBa repository and its docs.

Static site, no build step. Works offline through a service worker (`sw.js`). Dark theme by default, light mode on the sun/moon button. The 🙈 button hides the key words (recall mode).

## What is inside

- **Learn** (`data_notes.js`): 9 lessons with a must-know list per section: Chapter I, Chapter II, Chapter III, design and architecture, process flow and equations, data dictionary, testing and results, security / law / limits, and the code.
- **Figures** (`data_figs.js`, `img/fig1.webp` to `fig21.webp`): all 21 figures of the paper, each with what to say and what to point at.
- **Tables** (`data_tables.js`): all 29 tables, retyped in the paper's wording, searchable.
- **Charts** (in `app.js`): survey and test results drawn from the paper's numbers.
- **Flashcards** (`data_cards.js`): glossary and numbers to remember.
- **Practice, mock exam, redo mistakes** (`data_qs.js`): multiple choice, true or false, identification and fill in the blank. Every question has a clue and an explanation.
- **Defense** (`data_defense.js`): the 12 slides with the script, a Q&A bank by category, and a random panel mode.
- **Try it** (in `app.js`): conflict checker (Equation 2 and the T01–T21 cases), equipment check (Equation 4), and a fee calculator.

- **Cheat sheet, glossary page, notes search** (`data_extra.js`, `app_more.js`): numbers, look-alike pairs, every false statement with its counter, exact spellings, lists, exam tips; search across lessons, Q&A and glossary.
- **Readiness and options**: a ring per topic ("ready" = right twice), continue where you left off, reset progress, keyboard shortcuts, optional strict spelling, "Not in the choices" and a 60-minute mock exam timer.
- **Practice modes**: quick 10, smart review, weak spot, my mistakes, find the counter, spelling drill, which term, missing word with choices.
- **Recall tools**: recall cards in spaced boxes (four directions), list recall, brain dump.
- **Timeline and ordering practice**, and a **step-by-step request checker** (the six checks in the paper's order).

Part of lesson J ("Inside the system") comes from the ReserBa repository and its `docs` folder, not from the paper.

## Files

`index.html`, `style.css`, `app.js` (the app), `app_more.js` (extra tools), `data_extra.js`, the `data_*.js` files above, `img/` (figures), `sw.js`, `manifest.webmanifest`, `icon.svg`, `vercel.json`.

Progress is saved on the device in `localStorage` under `reserba-defense-reviewer-v1`; do not rename that key. Append new questions and cards at the end of each array (progress is saved by index). Bump `CACHE` in `sw.js` when files change.
