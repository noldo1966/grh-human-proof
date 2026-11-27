# Step 20 - How to read this document (draft for approval), 26 Nov 2026, v2

Draft of the opening section of the layered proof. Items in [brackets] are placeholders to be filled from the version that is published, or decisions for the author.

---

## How to read this document

### 1. What this document is

This document is a proof, written for human readers, of the Riemann Hypothesis and of the Generalized Riemann Hypothesis for Dirichlet L-functions. It is written from a formal proof in the Lean proof assistant: the Lean project lsernau/grh-lean, folder grh-compact, at commit 72fead1, checked with Lean v4.35.0 and the Mathlib library at commit 56a0058. The mathematics of the proof is Levent Alpöge's, as the Lean project states. [Author line and credit to be decided by Arnoldo Miranda.]

Every step on the page is written from the Lean proof and checked against it. The Lean names, files and lines are given beside the text, in lines marked "Lean", so that any step can be traced to the formal proof. The reader does not need Lean to read the proof; the Lean lines are there for checking.

### 2. What is proved

The document proves the following five statements. They are the five theorems of the file src/Main.lean, and their statements are fixed in src/Statements.lean, a file that imports only Mathlib.

1. **The Riemann Hypothesis.** Every zero s of the Riemann zeta function with s ≠ −2, −4, −6, … has real part 1/2 (Mathlib's `RiemannHypothesis`; Lean name `riemannHypothesis`).
2. The same statement in the form of src/Statements.lean, `RiemannZetaZerosOnLine` (Lean name `riemannZeta_eq_zero_re`).
3. For every modulus N ≥ 1, every Dirichlet character χ modulo N, and every complex s with Re s > 1/2, L(s, χ) ≠ 0, unless χ is the trivial character and s = 1 (`LFunction_ne_zero_of_half_lt_re`).
4. For every N ≥ 1 and every χ modulo N, every zero of L(s, χ) with 0 < Re s < 1 has real part 1/2 (`LFunction_eq_zero_re`).
5. Statement 4 for primitive characters (`LFunction_eq_zero_re_of_isPrimitive`).

All moduli and all characters are covered, primitive or not. Statements 3 to 5 say nothing about zeros with Re s ≤ 0. Theorem 1.1 of this document is statement 3. Corollary 1.2 (a) is statement 4, and Corollary 1.2 (b) is statement 1; statements 2 and 5 are restatements of statements 1 and 4, and Section 1 shows how they follow.

A reader who wants to be sure that the theorems proved are the theorems claimed should read src/Statements.lean (16 lines) and the five lines of src/Main.lean. These, together with the definitions in Mathlib that they use, are the only places where the meaning of the result is fixed. [Quote both files in an appendix.]

### 3. The layers

The proof is written in layers, so that a reader can stop at any depth or dig further.

- **The top layer** is a complete proof in the usual sense. Each step follows from the steps before it, from results proved later in the document, or from published theorems that are cited exactly. The reader is not asked to supply any step.
- **Each step can be opened.** Under a step whose proof uses a lemma, the lemma is proved one level down; under that lemma's steps, their lemmas are proved, and so on. This is the same pattern as proving the derivative of x² first by the power rule, then proving the power rule, then deriving it from the definition of a limit.
- **Every layer meets the same standard.** A list of names is not a proof. Each expansion is itself a proof that carries the reader from step to step.

**Why layers.** A proof of this length cannot be held in mind at once, and a long linear text makes the reader choose between seeing the whole and seeing the parts. The layers remove that choice. The top layer gives the whole argument and can be read in one sitting. Each step can be opened, and opened again, down to the definitions and the axioms, and the reader goes down only where a question arises, then returns. Nothing is hidden by the top layer: every detail is beneath the step that uses it.

**Definitions.** Every technical term and symbol links to its definition, and every definition unfolds, layer by layer, down to Mathlib's definitions. In this version the descent stops there: a definition or theorem of Mathlib (for example, what a limit is) is used by its Mathlib name and is not written out on the page.

**This is a work in progress, and this is what it will become.** In this first published version, the top layer is complete at the standard of a research paper: new results are proved in full, and standard published results are cited exactly with the bridge to our setting written out. The deeper layers are being written and are not yet complete.

*What the current versions go down to.* The present work goes down to Mathlib, the Lean library of standard mathematics, at the pinned commit 56a0058, and no further. Each new version adds layers, replacing citations and open steps by proofs written from the Lean proof and its library, until every step of the document is proved on the page down to Mathlib. Mathlib's own definitions and theorems are then the foundation: the page names each one where it is used, but does not write it out.

*The eventual goal.* After that, the work continues below Mathlib. Each Mathlib definition and theorem the page uses will be stated in the form a mathematician knows (for example, the definition of a limit by epsilon and delta), with the bridge to Mathlib's form written in full, and will open, layer by layer, down to the basics: the real numbers, sets and the axioms of Lean's logic (Section 6). This is the aim of the document, not a description of the current version.

Section 4 states exactly what this version contains; the change log records what each version adds.

On the web page, each step that has a proof below it can be expanded; each cited result links to its entry in the foundation (Section 5 of this preface).

### 4. What this version contains, and how it will change

[For the published version, fill in from its node list.]

- **Proved on the page in this version:** [number] steps, down to [depth].
- **Cited in this version:** [number] published theorems, listed in Section 5 with exact statements and references. Each is used as stated in its source, with its hypotheses checked on the page.
- **Not yet expanded:** proofs of the cited theorems themselves. These are standard published results, not steps of this proof.

There are no unproved steps in this version: every step is either proved on the page or a cited published theorem. [This line may be printed only when it is true of the published version.]

Later versions will add deeper layers. In each, cited theorems are replaced by proofs written on the page from the Lean library, until the whole document rests on Mathlib's definitions and theorems, named where they are used. That is as far as the current work goes. Going below Mathlib, to the classical definitions and on to the axioms listed in Section 6, is the eventual goal described in Section 3. Each version has a number and a date. A change log lists what each version adds and corrects. Older versions stay available, so a citation of this document can name the version it refers to.

### 5. The foundation

[The list produced by Step 20: each cited theorem with its exact statement as used, its reference (author, title, journal or book, year, theorem number), and the steps that use it. Each reference has been checked against the published text; where only an author's version could be read, this is said beside the reference.]

### 6. What the Lean checks establish, and what they do not

The Lean proof was checked in four ways. Two were run for this document on our own copy of the build; two were reported by the authors of the Lean project.

1. **The build** (run by us). The whole project compiles with the pinned Lean and Mathlib, without errors and without `sorry`, Lean's placeholder for a missing proof. The build finished on 25 November 2026 at 21:13, Arizona time: 794 of 794 files, from repository commit 72fead1, Lean v4.35.0 and Mathlib at commit 56a0058 (build report "Step 3 - build compact report 25 Nov 2026_v3").
2. **The axioms** (run by us). Lean's command `#print axioms` reports that the final theorems depend only on three axioms. It was run on all five theorems of src/Main.lean in the build of 25 November 2026, and repeated on 26 November 2026 for the three main theorems (New.grh, New.zeros_on_line and New.zeta_zeros_on_line), with the same result. The three axioms are propositional extensionality (`propext`), the axiom of choice (`Classical.choice`) and the soundness of quotients (`Quot.sound`). These are the standard axioms of Lean's logic, used throughout Mathlib; together they correspond to ordinary classical mathematics. No other axiom and no `sorry` occurs anywhere in the chain, including Mathlib.
3. **The kernel replay** (run by us). The tool `leanchecker`, part of Lean v4.35.0, re-checked every compiled declaration of the proof with Lean's kernel, its core proof checker. It replayed all 794 compiled modules of the proof (New, Lib, Statements and Main) and accepted every declaration, twice: in the build of 25 November 2026 (2 hours 32 minutes, 4 modules at a time) and again on 26 November 2026 (74 minutes, 10 threads), both on a 10-core computer with 64 GB of memory. Mathlib's own compiled files came from Mathlib's cache and were not replayed. This catches a compiled file that was altered or produced by a faulty build. It uses the same kernel as Lean itself, so it does not guard against a bug in that kernel.
4. **Comparator** (reported by the Lean project's authors, not run by us). The project's README reports that the tool Comparator accepted the proof. Comparator checks that the five theorems of src/Main.lean have exactly the statements of a separate file that imports only Mathlib, and it re-checks the proofs, including with nanoda, a second kernel written independently of Lean's. We have not repeated this run; it requires Linux and, by the README, about 64 GB of memory.

What these checks establish: Lean's kernel accepts the proofs of the five statements of Section 2 from the three axioms above, with no gaps.

What they do not establish:
- **That the formal statements mean what we say they mean.** That depends on the definitions in src/Statements.lean and in Mathlib, which a reader must read. Section 2 and its appendix give them in full.
- **That this document is correct.** A readable text written from a formal proof can contain errors that the formal proof does not. Every step of this document was written from the Lean proof and checked against it by a second reader who did not write it, and each version was reviewed again as a whole; this process found and corrected errors in earlier versions of this document. Where the two differ, the Lean proof is the reference, and we ask readers to report the difference.
- **Anything about the correctness of Lean's kernel or of the computer it ran on.** Check 4, as reported, reduces this to the condition that at least one of two independent kernels is correct.

### 7. Conventions

[Notation: the reserved letters and the notation registry. The status words used on the page: proved, cited, definition. How Lean lines are marked. How to report an error.]

---

Notes for Arnoldo (not part of the section):

- Section 4's sentence "There are no unproved steps in this version" can be printed only once the 346 open steps of v21 are closed: proved on the page, or cited under rule (b) (an exact published theorem plus a bridge written in full). Until then the document is not publishable at the standard of a refereed research paper, and this section must not suggest otherwise.
- Section 6, check 3, now carries the result of your replay run of 26 Nov 2026 (PASSED, 794 modules, 74 min 30 s).
- Section 6, check 2: the axiom run of 26 Nov 2026 (19:40) printed the three axioms for New.grh, New.zeros_on_line and New.zeta_zeros_on_line.
- v3 (27 Nov 2026): section 6 now names the build of 25 Nov 2026 (finished 21:13 Arizona time, confirmed from the build log; axioms of all five theorems; replay 794 of 794 in 2:32:23) beside the repeat runs of 26 Nov, and says that Mathlib's cached files were not replayed. Found by the review of v25 (R1). Nothing else changed.
- v4 (27 Nov 2026): at Arnoldo's request, the text now separates what the current versions go down to (Mathlib at commit 56a0058, named but not written out) from the eventual goal (the descent below Mathlib, for example the definition of a limit, down to the basics). The "Definitions" paragraph no longer claims that definitions already unfold to Lean's axioms. Nothing else changed.
- Reminder (standing): Arnoldo said this draft is fine for now but he may want to change it later.
- Credit and authorship in Section 1 are yours to decide. The Lean file src/Main.lean says "The proof is Levent Alpöge's, with Claude."
