# Progress (1 Dec 2026), version v45

Paper source: source/paper-source.txt, written from the compact edition of the Lean proof (lsernau/grh-lean, folder grh-compact, commit 72fead1; Lean v4.35.0, Mathlib 56a0058).

## Status of v45

- Review verdict: the top layer is COMPLETE above its named breaks (independent review of what v45 changes, 1 Dec 2026). The 50 nodes that v45 adds were each checked with their package first, then reviewed in place: one unexecuted reference in the proof of the operator facts, stale notes and four overstatements in the new conventions paragraph were fixed, and the fixes were confirmed; no false step.
- Nodes: 1,848 in all: 1,279 proved on the page, 234 open breaks, 192 definitions, 35 cited published results, 108 orientation (not steps of the proof). These counts include the 35 nodes of the front matter and appendices.
- Open named steps: 234, of which 157 are in New (the proof's own argument) and 77 in Lib (its library). Each states its claim and names the Lean declarations that prove it; the full list is Appendix B of the page.
- Closed since v44 (1): the operator facts of the data space (the Weil representation of the data space is a representation), with the triviality of the finite cocycle proved on the page (the Weil operators for a general cocycle, the inner product of the reproducing space, the multiplier's inverse and modulus formulas, the Gauss sum, the orbit lemma, the generation of the finite unitary group, and the split and inert places) and the two cocycle factors joined. Also added: Landherr's theorem and its chain (sums of two squares through Hasse's norm theorem, the rational frame). Corrected: a Mathlib name and its unchecked hypotheses in one node of v44 (ops.act.unit).
- Cited published results: 35 (1 Cassels, 2 Serre, 2 Tate, 3 Borel, 5 Green, 11 Neukirch, 11 Silverman), each quoted exactly with its bridge written out. Cited results whose published proof is a sketch or by reference are recorded in the sketch-proof register (rows 20 to 25 added at v43: three Borel results, Neukirch VI (4.5) and V (1.4), Cassels §15).
- Share of the Lean proof on the page (progress tracker, version 3, weighted by statement length): at v45, 14.37% of the 13,551 declarations of the folders New and Lib (New 17.07%, Lib 13.36%), and 15.94% of the part reached from the main theorems (14.11% and 15.65% at v44).
- History of open steps: 346 (v21), 274 (v26), 261 (v27), 256 (v30, v31), 248 (v33, v37), 244 (v38), 242 (v39), 241 (v40), 238 (v41), 236 (v42), 237 (v43, one hidden gap made an open step), 235 (v44), 234 (v45).
- Notation (decided 1 Dec 2026): the page uses upright local names of two or more letters (such as tc) as single symbols while it is being written; when every step is written, the whole document, top layer included, will be converted in one pass to standard mathematical notation (single italic letters with subscripts, primes, accents or other alphabets, as ISO 80000-2 also sets out), with symbols chosen by a literature search. The reasons are stated in Section 10 of the front matter. A whole-document notation check of every step is in progress; its results go into v46.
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
