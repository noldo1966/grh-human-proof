# Progress (27 Nov 2026), top layer v29

Paper source: source/paper-source.txt ("Step 11 - paper source, top layer 27 Nov 2026_v29.txt"), written from the compact rewrite (lsernau/grh-lean, folder grh-compact, commit 72fead1; Lean v4.35.0, Mathlib 56a0058).

## Status of v29

- v29 is v28 with one change: the author line now reads "Arnoldo Miranda, with the assistance of Claude (Anthropic) through Cowork". The mathematics, the counts and the review below are those of v28. The page is built with generator v8.1 (one continuous page, formulas typeset at build time, a Back box after "Open everything in this section").

- Fresh review of v28 (applies to v29): COMPLETE ABOVE NAMED BREAKS (0 false steps, 0 required fixes). v27 merged wave 1 of Round 1 (20 independently checked fragments); v28 applies the five fixes required by the review of v27.
- Steps by status: 723 proved on the page, 261 open breaks, 117 definitions, 2 cited published results, 60 orientation (not steps of the proof); 1,163 nodes in all.
- Open named steps (breaks): 261, of which 158 in New (the proof's own argument) and 103 in Lib (its library).
  - constant C_0 of the data 9, Lemma 4.1 0, definitions of Section 5 20, Theorem A 56, Theorem B 44, Theorem C 130, Lemma 5.0 2. The layers of C_0 and of Lemma 4.1 each reach 41 breaks in all (see the overview).
- Theorem 1.1 and Corollary 1.2 are proved on the page conditionally on these named open steps. This is not yet a finished proof.
- Since v26 (274 open steps): wave 1 of Round 1 closed 13 library steps and added 81 nodes (shared lemmas and definitions that later waves build on).
- TeX check: all 32,474 formulas typeset with MathJax without error.

## Lean checks (on our copy of the build)

- Build of 25 Nov 2026 (finished 21:13 Arizona time): 794 of 794 files, no sorry; `#print axioms` for all five theorems of src/Main.lean gives only propext, Classical.choice and Quot.sound; kernel replay 794 of 794 modules (2 h 32 min).
- Repeated 26 Nov 2026: `#print axioms` for New.grh, New.zeros_on_line and New.zeta_zeros_on_line (same three axioms); kernel replay with leanchecker, 794 of 794 modules, PASSED (74 min 30 s).
- Mathlib's cached compiled files were not replayed.

## The page

- Layers open with (+) or a linked term; Back returns and closes what the jump opened; "Find in every layer" (press /); each layer is typeset when first opened.
- A check mark beside every paragraph sends a correction (GitHub issue form "Correction"); reports are logged as F-0001 and on.
- Copyright and license: see LICENSE.md (CC BY-NC-ND 4.0). Official versions and fingerprints: VERSIONS.md.

## Plan

1. Rounds 1 to 4: the remaining open steps, in packages, down to Mathlib.
2. First publication: the standard of a refereed research paper, stated in "How to read this document" (draft: source/how-to-read-draft.md).
3. Eventual goal: below Mathlib, the classical definitions it formalizes (for example the definition of a limit), down to the basics. The current work goes down to Mathlib only.

This repository is private and not announced.
