# Progress (1 Dec 2026), version v43

Paper source: source/paper-source.txt, written from the compact edition of the Lean proof (lsernau/grh-lean, folder grh-compact, commit 72fead1; Lean v4.35.0, Mathlib 56a0058).

## Status of v43

- Review verdict: the top layer is COMPLETE above its named breaks (independent review of what v43 changes, 1 Dec 2026). The 54 nodes that v43 adds were each checked with their package first, then reviewed in place: no break and no false step in any proof; one false sentence in a note, two missing note entries, stale counts and minor items were fixed, and the fixes were confirmed.
- Nodes: 1,763 in all: 1,194 proved on the page, 237 open breaks, 189 definitions, 35 cited published results, 108 orientation (not steps of the proof). These counts include the 35 nodes of the front matter and appendices.
- Open named steps: 237, of which 158 are in New (the proof's own argument) and 79 in Lib (its library). Each states its claim and names the Lean declarations that prove it; the full list is Appendix B of the page.
- Closed since v42: none. v43 adds 54 nodes: Hasse's norm theorem and strong approximation for a number field (the groundwork for Landherr's theorem), 11 steps on the discrete-series coefficient, and clauses (a), (b) and (c) of the operator facts of the data space. It also counts as an open step a fact that the data-space definition had asserted without proof (the vacuum function lies in the data space), so the count rose from 236 to 237.
- Cited published results: 35 (1 Cassels, 2 Serre, 2 Tate, 3 Borel, 5 Green, 11 Neukirch, 11 Silverman), each quoted exactly with its bridge written out. Cited results whose published proof is a sketch or by reference are recorded in the sketch-proof register (rows 20 to 25 added at v43: three Borel results, Neukirch VI (4.5) and V (1.4), Cassels §15).
- Share of the Lean proof on the page (progress tracker, version 3, weighted by statement length): at v43, 13.87% of the 13,551 declarations of the folders New and Lib (New 17.01%, Lib 12.70%), and 15.39% of the part reached from the main theorems (13.55% and 15.02% at v42). The count of open steps is the measure of progress; the tracker's share also counts groundwork that closes no step yet.
- History of open steps: 346 (v21), 274 (v26), 261 (v27), 256 (v30, v31), 248 (v33, v37), 244 (v38), 242 (v39), 241 (v40), 238 (v41), 236 (v42), 237 (v43, one hidden gap made an open step).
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
