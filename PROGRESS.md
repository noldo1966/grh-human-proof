# Progress (1 Dec 2026), version v44

Paper source: source/paper-source.txt, written from the compact edition of the Lean proof (lsernau/grh-lean, folder grh-compact, commit 72fead1; Lean v4.35.0, Mathlib 56a0058).

## Status of v44

- Review verdict: the top layer is COMPLETE above its named breaks (independent review of what v44 changes, 1 Dec 2026). The 35 nodes that v44 adds were each checked with their package first, then reviewed in place: no break and no false step; stale notes, a wording change and two letter renames were fixed, and the fixes were confirmed.
- Nodes: 1,798 in all: 1,228 proved on the page, 235 open breaks, 192 definitions, 35 cited published results, 108 orientation (not steps of the proof). These counts include the 35 nodes of the front matter and appendices.
- Open named steps: 235, of which 157 are in New (the proof's own argument) and 78 in Lib (its library). Each states its claim and names the Lean declarations that prove it; the full list is Appendix B of the page.
- Closed since v43 (2): the norm minus one idele; the membership of the vacuum in the data space. v44 also proves that E's own Weil data meet the conditions the page uses (a gap found in checking), writes the multiplier of the Weil representation exactly, the matrix action's invariance (except the finite modulus), Delta(1) = 1, the Gaussian integral for an accretive matrix and the cocycle at the infinite places, and states the positivity condition of the Weil data in its definition.
- Cited published results: 35 (1 Cassels, 2 Serre, 2 Tate, 3 Borel, 5 Green, 11 Neukirch, 11 Silverman), each quoted exactly with its bridge written out. Cited results whose published proof is a sketch or by reference are recorded in the sketch-proof register (rows 20 to 25 added at v43: three Borel results, Neukirch VI (4.5) and V (1.4), Cassels §15).
- Share of the Lean proof on the page (progress tracker, version 3, weighted by statement length): at v44, 14.11% of the 13,551 declarations of the folders New and Lib (New 17.07%, Lib 13.00%), and 15.65% of the part reached from the main theorems (13.87% and 15.39% at v43).
- History of open steps: 346 (v21), 274 (v26), 261 (v27), 256 (v30, v31), 248 (v33, v37), 244 (v38), 242 (v39), 241 (v40), 238 (v41), 236 (v42), 237 (v43, one hidden gap made an open step), 235 (v44).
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
