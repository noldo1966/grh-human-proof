# A human-language proof of RH and GRH from the compact Lean proof

By Arnoldo Miranda, written with the assistance of Claude (Anthropic) through Cowork.

**Read it at <https://arnoldomiranda.org/grh-human-proof/>.**

This is a human-language proof of the Riemann Hypothesis and of the Generalized Riemann Hypothesis for Dirichlet L-functions, written from the compact edition of the Lean proof (lsernau/grh-lean, folder grh-compact, commit 72fead1; Lean v4.35.0, Mathlib 56a0058). It is layered: the top layer reads as a research paper, and every step can be opened, layer by layer.

**Current version: v37 (27 Nov 2026), the first publication.** Its top layer is complete above 248 named open steps (158 in the proof's own argument, 90 in its library), each proved in Lean and listed with this version; 25 steps cite published theorems with their bridges written out. Theorem 1.1 and Corollary 1.2 are therefore proved on the page conditionally on those named open steps. Removing them is planned and ongoing work. "How to read this document", at the start of the page, states exactly what this version establishes and what it does not.

## What is here

- `index.html`: the layered proof (click "+" on a line, or an underlined term, to open it).
- `source/paper-source.txt`: the paper source the page is built from, with `source/build_paper.py` and `source/render_math.js` (`python3 source/build_paper.py source/paper-source.txt OUT`).
- `source/expert-layer.md`: the top layer alone, as plain text.
- `notation.md`: the notation list.
- `build-report/`: the report of our build, axiom check and kernel replay of the Lean proof, with its full log.
- `PROGRESS.md`: the score, kept with every version. `VERSIONS.md`: the official versions and their SHA-256 fingerprints.
- `corrections.html`: every confirmed correction.

## Reporting a problem

Use the check mark beside any paragraph of the page, or open a "Correction" issue here. Every report is numbered, checked against the page and against the Lean proof, and answered; every confirmed correction is listed in `corrections.html`.

## License

CC BY-NC-ND 4.0; see LICENSE.md.
