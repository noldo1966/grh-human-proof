# Progress (8 Dec 2026), version v55

Paper source: source/paper-source.txt, written from the compact edition of the Lean proof (lsernau/grh-lean, folder grh-compact, commit 72fead1; Lean v4.35.0, Mathlib 56a0058).

## Status of v55

- Review verdict: the top layer is COMPLETE above its named breaks (three independent reviewers, with two supplementary reviewers for the parts they did not read word by word, read in full every step v55 introduced or changed and every closed step, 8 Dec 2026; the parts checked by tool are named on the page). No false step and no gap; stale notes, stale wording about the closed steps and one false note claim were fixed; the fixes and the verdict were confirmed independently.
- Nodes: 2,294 in all: 1,795 proved on the page, 126 open breaks, 228 definitions, 35 cited published results, 110 orientation (not steps of the proof). These counts include the 34 nodes of the front matter and appendices.
- Open named steps: 126, of which 109 are in New (the proof's own argument) and 17 in Lib (its library). Each states its claim and names the Lean declarations that prove it; the full list is Appendix B of the page.
- Closed since v54 (5): under Theorem A, branching matrices exist; under Theorem C, the adjoint of a lift, Ribet's step on the base-level Hecke algebra, the finiteness of the level spaces of a cusp kernel, and the rapid decay of the forms of the descents. Corrected: errors of v54, listed on the corrections page.
- Cited published results: 35 (1 Cassels, 2 Serre, 2 Tate, 3 Borel, 5 Green, 11 Neukirch, 11 Silverman), each quoted exactly with its bridge written out. Cited results whose published proof is a sketch or by reference are recorded in the sketch-proof register (rows 20 to 25 added at v43: three Borel results, Neukirch VI (4.5) and V (1.4), Cassels §15).
- Share of the Lean proof on the page (progress tracker, version 4, weighted by statement length): at v55, 18.38% of the 13,551 declarations of the folders New and Lib (New 20.68%, Lib 17.53%), and 20.39% of the part reached from the main theorems (17.83% and 19.78% at v54).
- History of open steps: 346 (v21), 274 (v26), 261 (v27), 256 (v30, v31), 248 (v33, v37), 244 (v38), 242 (v39), 241 (v40), 238 (v41), 236 (v42), 237 (v43, one hidden gap made an open step), 235 (v44), 234 (v45, v46), 205 (v47), 195 (v48), 174 (v49), 154 (v50), 145 (v51), 139 (v52), 135 (v53), 131 (v54), 126 (v55).
- Notation (decided 1 Dec 2026): the page uses upright local names of two or more letters (such as tc) as single symbols while it is being written; when every step is written, the whole document, top layer included, will be converted in one pass to standard mathematical notation (single italic letters with subscripts, primes, accents or other alphabets, as ISO 80000-2 also sets out), with symbols chosen by a literature search. The reasons are stated in Section 10 of the front matter. A whole-document notation check was done on 1 Dec 2026 (all 1,848 nodes, 2,913 flags, each answered, the 2,272 answered by rule each then read); its five corrections are in v46, and the remaining item (the letter x) and 70 local reuses of reserved letters wait for the conversion.
- Theorem 1.1 and Corollary 1.2 are proved on the page conditionally on the named open steps. This is not yet a complete human-language proof; it becomes one when every open step is proved on the page or replaced by a cited published theorem with its bridge. The goal is 0 open steps.

## Lean checks (on our copy of the build; full report in build-report/)

- Build of 25 Nov 2026: 794 of 794 files, no sorry; `#print axioms` for the theorems of src/Main.lean gives only propext, Classical.choice and Quot.sound; kernel replay 794 of 794 modules.
- Repeated 26 Nov 2026: the same three axioms; kernel replay with leanchecker, 794 of 794 modules, passed (74 min 30 s).
- Mathlib's cached compiled files were not replayed.

## Planned and ongoing work

1. The remaining open steps, in packages, down to Mathlib (the next sub-waves are written and being checked).
2. The standard of a refereed research paper with no open step left.
3. Below Mathlib: the classical definitions it formalizes, down to the axioms.

Each version is listed in VERSIONS.md with its fingerprints, and this file is updated with every version.
