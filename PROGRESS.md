# Progress (26 Nov 2026), top layer v21

Paper source: "Step 11 - paper source, top layer 26 Nov 2026_v21.txt", written from the compact rewrite (lsernau/grh-lean, folder grh-compact, commit 72fead1; Lean v4.35.0, Mathlib 56a0058).

## Status of v21

- Fresh review of v21: COMPLETE ABOVE NAMED BREAKS (0 false steps, 0 gaps, 0 required fixes).
- Nodes: 862 (422 proved, 346 break, 83 definition, 9 orientation, 2 cited).
- Open named steps (breaks): 346, of which 210 in New (the proof's own argument) and 136 in Lib (its library).
  - constant C_0 of the data 12, Lemma 4.1 2, definitions of Section 5 30, Theorem A 70, Theorem B 53, Theorem C 174, Lemma 5.0 5.
- Theorem 1.1 and Corollary 1.2 are proved on the page conditionally on these named open steps. This is not yet a finished proof.
- TeX check: all 21,961 formulas typeset with MathJax 3.2.2 without error.

## Lean checks (on our copy of the build)

- `#print axioms`: New.grh, New.zeros_on_line and New.zeta_zeros_on_line depend only on propext, Classical.choice and Quot.sound.
- Kernel replay with leanchecker: run in progress.

## Plan

1. First publication: the standard of a refereed research paper (new results proved in full, deep background cited exactly from published work, routine verifications written briefly), stated in the opening section "How to read this document".
2. Later layers: every step brought to the full standard, the reader supplying nothing, down to Mathlib and the axioms.

This repository is private and not announced.
