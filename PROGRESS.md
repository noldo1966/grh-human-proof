# Progress (17 Dec 2026), version v60

Paper source: source/paper-source.txt, written from the compact edition of the Lean proof (lsernau/grh-lean, folder grh-compact, commit 72fead1; Lean v4.35.0, Mathlib 56a0058).

## Status of v60

- Review verdict: the top layer is COMPLETE above its named breaks (seventeen independent reviewers read in full every step v60 introduced or changed, 17 Dec 2026). They found one false step and three gaps, in new or changed text and in one published proof since v1, all fixed; facts proved twice now stand once; the fixes and the verdict were confirmed independently.
- Nodes: 2,787 in all: 2,265 proved on the page, 107 open breaks, 269 definitions, 35 cited published results, 111 orientation (not steps of the proof). These counts include the 34 nodes of the front matter and appendices.
- Open named steps: 107, of which 94 are in New (the proof's own argument) and 13 in Lib (its library). Each states its claim and names the Lean declarations that prove it; the full list is Appendix B of the page.
- Closed since v59: 5 (the size inequalities, the facts on the Gram matrix and Schur's lemma, the reduction to the link energy, the energy off the Bessel group, and the square law of the triangle), with 1 added (the finiteness of the classes of a filling at every exponent, planned for the next wave). One more step planned for this wave, the membership step of the end integrals, was measured and moved to the next wave. Corrected: errors of v59, listed on the corrections page.
- Cited published results: 35 (1 Cassels, 2 Serre, 2 Tate, 3 Borel, 5 Green, 11 Neukirch, 11 Silverman), each quoted exactly with its bridge written out. Cited results whose published proof is a sketch or by reference are recorded in the sketch-proof register (rows 20 to 25 added at v43: three Borel results, Neukirch VI (4.5) and V (1.4), Cassels §15).
- Share of the Lean proof on the page (progress tracker, version 4, weighted by statement length): at v60, 21.29% of the 13,551 declarations of the folders New and Lib (New 23.60%, Lib 20.43%), and 23.62% of the part reached from the main theorems (21.01% and 23.31% at v59).
- History of open steps: 346 (v21), 274 (v26), 261 (v27), 256 (v30, v31), 248 (v33, v37), 244 (v38), 242 (v39), 241 (v40), 238 (v41), 236 (v42), 237 (v43, one hidden gap made an open step), 235 (v44), 234 (v45, v46), 205 (v47), 195 (v48), 174 (v49), 154 (v50), 145 (v51), 139 (v52), 135 (v53), 131 (v54), 126 (v55), 118 (v56), 111 (v57, v58, v59), 107 (v60).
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
