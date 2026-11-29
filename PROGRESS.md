# Progress (29 Nov 2026), version v42

Paper source: source/paper-source.txt, written from the compact edition of the Lean proof (lsernau/grh-lean, folder grh-compact, commit 72fead1; Lean v4.35.0, Mathlib 56a0058).

## Status of v42

- Review verdict: the top layer is COMPLETE above its named breaks (fresh review of what v42 changes, 29 Nov 2026). The 15 steps that v42 adds or closes were also reviewed in place by an independent reviewer: no break and no false step; the minor items were fixed, and the fixes were confirmed.
- Nodes: 1,709 in all: 1,148 proved on the page, 236 open breaks, 186 definitions, 30 cited published results, 108 orientation (not steps of the proof). These counts include the 35 nodes of the front matter and appendices.
- Open named steps: 236, of which 158 are in New (the proof's own argument) and 78 in Lib (its library). Each states its claim and names the Lean declarations that prove it; the full list is Appendix B of the page.
- Closed since v41 (2): the invariance facts for the library's measure; weak approximation above l.
- Cited published results: 30 (2 Serre, 2 Tate, 3 Borel, 5 Green, 7 Neukirch, 11 Silverman), each quoted exactly with its bridge written out.
- Share of the Lean proof on the page (progress tracker, version 3, weighted by statement length): at v42, 13.55% of the 13,551 declarations of the folders New and Lib (New 17.01%, Lib 12.26%), and 15.02% of the part reached from the main theorems (12.83% and 14.23% at v33). The tracker's reader does not count every step the merges close: it classes some declarations of closed steps as not yet on the page or to check by hand, because the read lines of those steps do not name them in the form it takes as a node's own result. The count of open steps is the measure of progress; the tracker's reading limit is to be looked into.
- History of open steps: 346 (v21), 274 (v26), 261 (v27), 256 (v30, v31), 248 (v33, v37), 244 (v38), 242 (v39), 241 (v40), 238 (v41), 236 (v42).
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
