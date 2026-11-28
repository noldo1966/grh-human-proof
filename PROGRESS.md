# Progress (27 Nov 2026), version v37: the first publication

Paper source: source/paper-source.txt, written from the compact edition of the Lean proof (lsernau/grh-lean, folder grh-compact, commit 72fead1; Lean v4.35.0, Mathlib 56a0058).

## Status of v37

- Review verdict: the top layer is COMPLETE above its named breaks (fresh review of v33, its fixes, the final review of the published version and a confirmation of its corrections, 27 Nov 2026). No false step was found.
- Nodes: 1,579 in all: 1,020 proved on the page, 248 open breaks, 179 definitions, 25 cited published results, 107 orientation (not steps of the proof). These counts include the 35 nodes of the front matter and appendices.
- Open named steps: 248, of which 158 in New (the proof's own argument) and 90 in Lib (its library). Each states its claim and names the Lean declarations that prove it; the full list is Appendix B of the page.
- Cited published results: 25 (2 Serre, 5 Green, 11 Silverman, 7 Tate and Neukirch), each quoted exactly with its bridge written out.
- Share of the Lean proof on the page (progress tracker, version 2, weighted by statement length): 12.83% of the 13,551 declarations of the folders New and Lib (New 16.96%, Lib 11.29%); 14.23% of the part reached from the main theorems.
- History of open steps: 346 (v21), 274 (v26), 261 (v27), 256 (v30, v31), 248 (v33, v37).
- Theorem 1.1 and Corollary 1.2 are proved on the page conditionally on the named open steps. This is not yet a complete human-language proof; it becomes one when every open step is proved on the page or replaced by a cited published theorem with its bridge.

## Lean checks (on our copy of the build; full report in build-report/)

- Build of 25 Nov 2026: 794 of 794 files, no sorry; `#print axioms` for the theorems of src/Main.lean gives only propext, Classical.choice and Quot.sound; kernel replay 794 of 794 modules.
- Repeated 26 Nov 2026: the same three axioms; kernel replay with leanchecker, 794 of 794 modules, passed (74 min 30 s).
- Mathlib's cached compiled files were not replayed.

## Planned and ongoing work

1. The remaining open steps, in packages, down to Mathlib (the next sub-waves are written and being checked).
2. The standard of a refereed research paper with no open step left.
3. Below Mathlib: the classical definitions it formalizes, down to the axioms.

Each version is listed in VERSIONS.md with its fingerprints, and this file is updated with every version.
