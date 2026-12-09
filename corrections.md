# Corrections

If you find a problem in the proof, a false step, a missing step, something unclear, a notation slip or a typo, please report it with the Correction form: https://github.com/noldo1966/grh-human-proof/issues/new?template=correction.yml. On the page itself, the small check mark beside each line opens the same form already filled in with the step and the version.

Every report is numbered. Each one is checked against the page and against the Lean proof, and each one is answered. Every confirmed correction is listed here, with the version in which it was fixed.

## Confirmed corrections

No correction has been confirmed yet. This page will list each one as soon as it is.

## Corrections found by our own checking

These were found by the independent checks and reviews of each version, not by readers' reports, and each was fixed by the author's decision. The corrections of earlier versions, v37 to v46, are listed below the latest ones; VERSIONS.md records every version's changes.

**Fixed in v55 (8 Dec 2026), errors in v54:**

1. The step on finiteness of the level spaces of a cusp kernel (s5.C.tw.exist.finite.hecke.facts.kernel.fin, an open step under Theorem C): its hypothesis read "a cusp kernel of some order B (as in" the open step s5.C.tw.exist.finite.hecke.facts.kernel.cusp), whose statement spelled the conditions out for another function. It now names the properties directly, with e in place of e_l, as Lean has them, and then reads them from the new definition of item 2. A clarification; the step is proved in v55.
2. Cusp kernels of order B: the definition stood inside the statement of the open step s5.C.tw.exist.finite.hecke.facts.kernel.cusp, so proved steps that used only the definition counted as depending on an open step, and its operator norm was undefined when the index set is empty. It is now its own definition (s5.shared.iscuspkernel, Lean's IsCuspKernel), with the norm read as 0 when the index set is empty, as in Lean, and a new proved lemma (s5.shared.iscuspkernelzero) for its order 0 case. The open steps kernel.cusp and s5.A.seesaw.unfold.arrow.edge, condition (HE1) of s5.C.tw.exist.lifts.adj.arrow.edge, the definition desc.ef and the step on rapid decay of forms (s5.C.vol.rows.inj.data.desc.rapid) read it there; each statement means what it meant before. The proofs that matched (HE1) word for word (s5.C.vol.rows.crude.grid.lib.prim.fock.real.arrow, s5.C.vol.rows.crude.period.facts.defined.int, s5.C.vol.rows.inj.data.desc and its .lifts.ck, s5.defs.theta.datum.arrow, and the two arrow.isarrow nodes) now cite the lemma, and so does the proof of part (3) of s5.C.vol.rows.crude.grid.facts.gap, which proved the norm agreement again. The step on rapid decay is proved in v55.
3. The base-level element in the definitions for Ribet's step (s5.C.tw.exist.denom.op.ribet.defs, a definition under Theorem C): "supported at S_B" kept only the components at the places of S_B, while Lean keeps those at the places of S_B and of their conjugates (Lean's componentOn); and "spherical at w" was not defined. Both are now written as Lean has them. The step s5.C.tw.exist.denom.op.ribet.lib is proved in v55.
4. Clearing denominators (s4.data.c0.frames.shared.existssubmemo, a proved step): Lean also clears the denominators of a finite family at once (exists_forall_mul_mem_Ô) and uses it again later. That is now clause (c) of the node, so the page keeps it as Lean does.
5. Duplicate proofs in the branching chapter: the independence of the Schur basis (s5.pair.gram.kernel.sm.indep) did not state the independence over every commutative ring that Lean proves and the branching step needs; it is now its clause (b), proved on Lean's route. The injectivity proof s5.pair.gram.inj, Part 8 of s5.pair.gram.kernel.sm.expand.rect, clause (b) of s5.pair.gram.pair.nabla.pe and clause (a) of s5.C.vol.rows.crude.dual.pair.span repeated arguments that new nodes of the branching step now prove once; they cite those nodes instead.
6. Five proofs under Theorem A and Theorem C (s5.A.seesaw.unfold.step.terms, its .ctmul node, s5.A.seesaw.unfold.step.height, and the integrality proofs adj.int and lin.int) took from the open step on the facts behind the grid definitions two facts that the proved node s5.C.vol.rows.crude.grid.lib.facts.pr states. They now cite that node; adj.int and lin.int still use the open step for the invariance under the rational points.

**Fixed in v54 (4 Dec 2026), errors in v53:**

1. The objects of the line constants (s5.C.vol.ratio.lift.cmp.line.obj, a definition under Theorem C) and the tameness facts (s5.C.vol.ratio.lift.cmp.line.tame, an open step): "tame for" and the residue character rc were defined only by reference to the library, and clause (a) of the tameness facts compared a set of places with a set of pairs. Both terms are now defined on the page as Lean defines them (IsTameFor, charOfTamePart), clause (b) states that rc is a multiplicative character, and clause (a) reads {w_x : x ∈ C} ∪ Q. The step is proved in v54.
2. The definition of the periods (s5.C.vol.rows.crude.period, a definition under Theorem C): it used the notation ⟨(−1)^j⟩ and the word "relabeling" without defining them, "the generator fixed by the library" without saying which, and the conditions of a kernel in an undefined notation. Each is now written out as Lean has it. The open step that the periods are defined (s5.C.vol.rows.crude.period.facts.defined) is proved in v54.
3. The frame lemma, Mahler's criterion and the height bound (s5.A.seesaw.defs.exact.meas.cocpt.frame, s5.A.seesaw.unfold.step.height.ht.mahler and ht.gen, proved steps under Theorem A): they were stated only for spaces with a grading, which Lean does not need and their proofs did not use. They are now stated for every hermitian space with a point, as in Lean, with one new node (s5.A.seesaw.defs.exact.meas.ratc) for the facts on rational coordinates they cite; every user still holds.
4. The facts behind the grid definitions (s5.C.vol.rows.crude.grid.lib.facts, an open step under Theorem C): clauses (i), (ii) and (iv) named objects without quantifying them. Each now quantifies every object it names, as Lean does. A clarification; the step stays open.

**Fixed in v53 (4 Dec 2026), errors in v52:**

1. The facts behind the grid definitions (s5.C.vol.rows.crude.grid.lib.facts, an open step under Theorem C), clause (i): as the page glossed it, it was stated for every character, for which it cannot hold, and twelve proved nodes used it. It is now stated for continuous automorphic characters, as Lean's AutChar; the definitions that rest on it (s5.C.vol.rows.crude.grid.lib.hom, lib.moves and lib, and s5.C.vol.rows.crude.period.lib.theta) are edited to match, and the proved nodes that use it (among them s5.C.vol.rows.crude.initial.lin, s5.C.tw.exist.lifts.adj.arrow.equiv and s5.C.tw.exist.lifts.transfer.hecke.lift) state why their characters are continuous. The step stays open.
2. The pairing at the last stage (s5.A.seesaw.last.pair, an open step under Theorem A): its statement used the parameter l without naming it, and the definitions under Theorem A (s5.A.defs) did not state that the branching exponent is an integer where it is defined. The statement now names l = p_m and the definition states it, as Lean has them. The step is proved in v53.
3. The matrix norm (in the definition of a cusp kernel of order B in s5.C.tw.exist.finite.hecke.facts.kernel.cusp, in condition (HE1) of s5.C.tw.exist.lifts.adj.arrow.edge, in the proved node s5.C.vol.rows.crude.grid.lib.prim.fock.real.arrow and in the statement of s5.C.vol.rows.crude.grid.facts.gap): it was used without being defined. It is now named as Lean's operator norm.
4. The partial Hecke L-value of the fit families (s5.C.tw.fit, a definition under Theorem C): the page named it only as a value of the library's function. It is now defined on the page by its Euler product for real s > 1 and, at s = 1, as its limit from the right where that limit exists, as Lean defines it.

**Fixed in v52 (3 Dec 2026), errors in v51:**

1. The tensor product of the datum definitions (s5.defs.theta.datum.defs, a definition in the definitions of Section 5): it did not write the coordinate map at which the Heisenberg operators are applied, though a published proof (s5.defs.theta.datum.arrow) already read it that way. It now writes it, as Lean does. A clarification.
2. The alternative for lifts (s5.C.tw.exist.denom.op.alt, an open step under Theorem C): its statement used the phrase "eigenform at w with eigenvalues t_w", which the page defined only later. The statement now defines it, as Lean's eigenformsAt does. The step is proved in v52.
3. The definition of lifts (s5.C.tw.exist.lifts.def, a definition under Theorem C): the test value X_w(O) of an auxiliary pair was used by statements and never defined. It is now defined, as Lean's AuxPair.testValue, with the convention that the inverse of 0 is 0.
4. The Hecke polynomial operator (used by s5.C.tw.exist.lifts.def and s5.C.tw.fit, definitions, and by the proof of s5.C.tw.exist.denom.op.ribet under Theorem C): it was treated as acting on the space of forms of an auxiliary pair, but no step proved that it maps that space into itself. This is now proved, as Lean proves it, in a new node (s5.C.tw.exist.lifts.def.stable), and every user points to it.

**Fixed in v51 (3 Dec 2026), errors in v50:**

1. The gradings of the stages (s5.A.seesaw.defs.exact.grad, a definition under Theorem A): at every stage after the first it fixed its bijection only as "any bijection, fixed once", while a published proof and a new one need it to be the bijection of the graded matrices. It is now that bijection, as in Lean, and the published proof's comparison at the first stage is written out.
2. The existence of branching matrices (s5.A.defs.chain.res.branch.exist, an open step under Theorem A): it omitted the property that the matrix spans the branching maps, so the zero matrix satisfied it and the pairing at the last stage could not follow from it. The property is added, as Lean has it, and the branching property (s5.A.defs.chain.res.branch, a proved step) now states it. The step stays open.
3. The same open step, and the branching property's proof: the proof identified two sets of rows whose standard fillings are fixed separately, which is not a step. The open step is now stated along a bijection onto the index set, as in Lean, and the proof applies it to the index set of the last stage directly; the restriction bound (s5.A.size.res), which uses the same matrix, now names the same index set and bijection.
4. The objects of an auxiliary pair (s5.C.tw.exist.lifts.adj.def, a definition under Theorem C): it did not record the column numbers and the numbering of the pairs O_j(ϑ), which a statement uses; they are now recorded as Lean has them, with the row parameter's formula used at every natural number. The term "chosen squared modulus", used in the statement of an open step (s5.C.vol.ratio.lift.cmp.line.obj), is now defined.

**Fixed in v50 (2 Dec 2026), errors in v49:**

1. The finiteness of forms of a cusp type (s5.defs.chosen.dim.fin, an open step in the definitions of Section 5): its statement used the phrase "a cusp kernel of order B in the library's sense", which the page did not define. The clause is removed; the step obtains that property from the open step that states and defines it. It stays open.
2. The branching property (s5.A.defs.chain.res.branch, a proved step under Theorem A): it was stated only for complex matrices, while a user needs it over the p-adic complex field. It is now stated over every field of characteristic 0, which its proof already gave.
3. The terms of the Rallis inner product (s5.C.vol.ratio.factor.rallis.terms, a definition under Theorem C): it used "the library's level group" without defining it. It now points to the level cut out by the subgroup of the auxiliary pair, which is that group.
4. Label families and aptness (s5.C.tw.exist.apt.def, a definition under Theorem C), item (R2): it left the weight of the line datum unspecified, and the claim of an open step was false without it. The weight is now recorded, as Lean has it.
5. The row lemmas (s5.C.tw.exist.rowgood, rowgood.all, rowgood.type, rowone and rowone.type, proved steps under Theorem C, and the open step rowgood.all.twist): one symbol named two different objects for the same auxiliary pair. In the row lemmas it is renamed, and the statement of rowone.type now says in words what it is.
6. The spanning of the crude rows (s5.C.vol.rows.crude.span, a proved step under Theorem C): its proof used a subgroup as a level without showing that it is open. The missing step is added.
7. Orthonormal frames (s5.defs.theta.spaces.orth, a proved step in the definitions of Section 5): its statement gave less than its proof proves and a new user needs. It now states the explicit form of the frame.
8. The objects of an auxiliary pair (s5.C.tw.exist.lifts.adj.def, a definition under Theorem C): it did not record the column numbers of the weight and the numbering of the index set, on which an open step depends. They are now recorded, as Lean has them.
9. The collapse to the mean (s5.A.seesaw.unfold.step.collapse, an open step under Theorem A): it took the mean over a quotient that has no invariant mean. It now takes Lean's mean, over the adelic matrices modulo the rational ones, and is proved.
10. The arrow pair data (s5.A.seesaw.defs.exact.eval.pair, an open step under Theorem A): its statement did not state its claim; it began "To be stated exactly from the Lean proof". It now states the claim exactly, as Lean does, and the step is proved.
11. The evaluation maps (s5.A.seesaw.defs.exact.eval.def, a definition under Theorem A): it gave the wrong target set, and so the wrong codomain, for the last pair datum. Both are now as Lean has them.
12. The space of maps (s5.C.vol.rows.crude.grid.lib.hom and s5.A.seesaw.defs.exact.eval.shared.spacesplittinghomtarget, definitions, and s5.A.defs.chain.kernel.rep and rep.gen, proved steps under Theorem A): they asserted in words that the library's space of maps is a hermitian space with a point. This is now proved once, in a shared definition placed before all its users (s5.defs.shared.spacehom), and every user points to it.
13. Smaller corrections: the lemma s5.A.defs.chain.kernel.rep.gen no longer assumes "characters with weights", which its uses do not supply and its proof does not need; the definition s5.B.fill.moment.second.defs now states in words an equation it used; and a sentence of Appendix B that matched no Lean name is removed.

**Fixed in v49 (2 Dec 2026), errors in v48:**

1. The box product and the flip (s5.A.seesaw.defs.exact.eval.box, an open step under Theorem A): its statement did not state its claim; it began "To be stated exactly from the library". It now states the claim exactly, as Lean does, and the step is proved.
2. The evaluation maps (s5.A.seesaw.defs.exact.eval.def, a definition under Theorem A): it defined the space V^- as "V with its form negated", which, read literally, is not a hermitian space with a point, and leaves the point unspecified. It now defines V^- as Lean does.
3. The definitions of the theta datum (s5.defs.theta.datum.defs): they wrote a power of the vacuum vector where the Gaussian exp(-x*x/2) was meant, integrated against a measure they did not name, and left two choices unfixed (a joint harmonic "fixed once", and coefficients "chosen so that"). The Gaussian is written, the measure is named, and both choices are now the library's fixed choices.
4. The space of maps and the pair theta kernel (s5.C.vol.rows.crude.grid.lib.hom), and three proved steps (s5.C.tw.exist.lifts.adj.arrow.equiv, s5.C.tw.exist.lifts.transfer.hecke.lift, s5.C.vol.rows.crude.initial.lin): they called a kernel a theta kernel citing a fact that does not give the boundedness of the theta functional. Each now cites the clause of the open step on theta functionals that does.
5. The edge (s5.A.seesaw.unfold.arrow.edge, an open step under Theorem A): it described an edge by a paraphrase looser than the conditions of the edge fact it means. It now refers to those conditions; its claim is unchanged.
6. The character of the vacuum datum (s5.A.seesaw.out.fac, an open step under Theorem A): it was stated for every index j ≥ 0, although the objects it names exist on the page only for 0 ≤ j < m. It is now stated for those indices, and proved.

**Fixed in v48 (2 Dec 2026), errors in v47:**

1. The theta functionals and the map θ_V at every exponent (s5.C.vol.rows.crude.grid.lib.prim.data.theta, an open step, used by the constant C_0): the constant C_0 and its steps used, at every exponent, the theta functionals and the map θ_V built from them with the Weil operator, but the open step on theta functionals was stated only for the field of the data, so these inputs were not listed. The open step is now stated at every exponent, with a clause that θ_V is a continuous linear map, as Lean proves; it stays open.
2. Three steps stated at every exponent (s4.data.c0.frames.shared.existssubmemo part (b), the claim of the definition s4.data.c0.frames.shared.psif, and s5.shared.invmem): they were proved from facts stated only for the field of the data. Their proofs are rewritten at every exponent, with their statements unchanged.
3. The data inner product (s4.data.c0.inner, a definition in Section 4): it asserted at every exponent that the form is bounded and that the Weil data have their properties, which the page did not prove there. Two steps now prove these at every exponent, and the definition points to them.
4. The classes of points (s4.exist.classes, a proved step in Section 4), part (iv): it took an argument from inside the proof of Lemma 4.1.2 rather than from its statement. The argument is now written in place.
5. The class sums (s5.pair.defs, a definition in Section 5): the class integral applied the class sum at levels that this definition's wording did not cover. The definition now covers every open subgroup of the maximal compact group K_0.
6. Six lemmas on the Heisenberg facts (s4.data.c0.heis.wc and its children, proved steps): their statements did not say that they hold only for the field of the data, which is all their proofs give. They now say so, by the author's decision.

**Fixed in v47 (2 Dec 2026), errors in v46:**

1. The pairing bound (s5.C.tw.exist.denom.op.pair, an open step under Theorem C): its statement could not be proved as written: without a bound on the rank of the auxiliary pair, which only an apt label family gives, the divisibility it needs fails. The statement now assumes an apt label family, as Lean's proof does at that point and as its one user already has; the step is then proved.
2. The data inner product (s4.data.c0.inner, a definition in Section 4): the definition did not name the measure of its integral. It now names the vacuum measure, as Lean does.
3. A power of the finite multiplier (s4.data.c0.shared.weildataexistschifinpoweqprod, a proved step in Section 4), and the open inputs of the constant C_0: the proof covered only the exponent of the data, while the statement and the constant C_0 use it at every exponent; and the layer of C_0 used a splitting character at every exponent that the list of open steps did not include. The facts needed are now proved at every exponent, and part (i) of the open step on the splitting character (s5.defs.twist.exist.split) is stated at every exponent, as Lean proves it, so that input is a listed open step.
4. The rule for open steps (Section 1): the page did not state the rule. It now says that an open step's claim is kept as listed until it is proved, that a symbol in it is renamed only by the author's decision, and that a statement found to be wrong or incomplete is corrected only by the author's decision, recorded as a correction.

**Fixed in v46 (1 Dec 2026), errors in v45 (present since v37); notation:**

1. The objects of the seesaw proof (s5.A.seesaw.defs, a definition under Theorem A): the letter k stood both for the rank and for a string index in three definitions of the same step. The string index is now written q.
2. The odd Tate–Shafarevich bound (s5.C.tw.exist.budget.sha, a proved step under Theorem C): the letter d stood both for the fixed prime d and for natural numbers d, d_1, d_2, d_3 in one proof. The natural numbers are now written q, q_1, q_2, q_3.
3. Claim 7c (s2.landau.gt.pts, a proved step in Section 2): the symbol A_0 was used without a definition or a link to one. Its definition and a link are now given.
4. The Weil-data element (s4.data.c0.inner and 30 other steps): one element was written under three names, ȷ, ȷ_W and ȷ_0, and ȷ is also the letter reserved for the places of ℂ above ℓ. It is now written ȷ_0 on the whole page, by the author's decision; in one open step (s5.A.seesaw.unfold.gen.base) this changes the symbol and nothing else.
5. Fact on the spaces (s5.defs.theta.spaces and 3 other steps): π_g stood both for a finite idele and for the element of 𝒪_K generating the ideal (π_g). The idele is now written π̂_g, by the author's decision.

**Fixed in v45 (1 Dec 2026), error in v44:**

1. The finite character is trivial on the units of the integral adeles (s5.C.vol.rows.crude.grid.lib.prim.data.ops.act.unit, a proved step under Theorem C): it relied on a Mathlib result under a name that does not exist, NumberField.FinitePlace.one_lt_absNorm_nnreal, and applied it without checking its hypotheses. It now cites the result under its real name, NumberField.HeightOneSpectrum.one_lt_absNorm_nnreal, and states and checks its four hypotheses for the ring of integers of E.

**Fixed in v44 (1 Dec 2026), errors in v43 (present since v37):**

1. Lemma 4.2.3, the places as a group (s4.remeq.ident, a proved step in Section 4): the definition of the embeddings Φ_v (s5.defs.field) used "the embedding ψ_0 fixed in" this lemma, but the lemma's statement did not fix ψ_0; only its proof did. The statement now fixes ψ_0 for the whole paper, a change approved by the author.
2. Finite images and tight frames (s4.data.c0.frames, a definition in Section 4): the embedding Φ_τ was "the embedding attached to τ by the library", a term the page did not define. It is now defined on the page: Φ_τ = ψ_0 ∘ h_τ, with h_τ the automorphism of E over K whose place is τ.
3. The data inner product (s4.data.c0.inner, a definition in Section 4): the vacuum function uses the condition Im Φ_w(ȷ_0) > 0 of the Weil data, which the definition did not state. The definition now states it, a change approved by the author.
4. Facts on the Weil element and the different (s5.A.seesaw.defs.exact.grad.consts, a proved step under Theorem A): the proof took the two conditions of the Weil element from the library, not from a statement on the page, and it identified two embeddings and two conjugations without saying why. It now takes the conditions from the data inner product and proves both identifications.
5. The Weil data of E (used from Section 4 on): the page used the Weil data of E (ȷ_0, c_0 and α, with their conditions) but never showed that E has them. They are now written out (s5.C.vol.rows.crude.grid.lib.prim.data.ops.vacweil) and their conditions are proved (ops.vacdata, "E has Weil data"); the splitting character stays a named open step (s5.defs.twist.exist.split).

**Fixed in v43 (1 Dec 2026), errors in v42 (present since v37):**

1. The data space (s5.C.vol.rows.crude.grid.lib.prim.data, a definition under Theorem C): it asserted that the vacuum lies in the data space, which is a claim, not a definition, and nothing on the page proved it. The claim is now a named open step, the vacuum lies in the data space (ops.vacmem), so the open steps rose from 236 to 237; that step was proved in v44.
2. The same definition: it used the condition Im Φ(ȷ_0) > 0 of the Weil data, which no statement on the page gave; the page stated only the conjugation condition. The definition now states the two conditions of the Weil data it uses, a change approved by the author.

**Fixed in v42 (29 Nov 2026), errors in v41 (present since v37):**

1. The objects of the seesaw proof (s5.A.seesaw.defs, a definition under Theorem A) and the constructions named in them (s5.A.seesaw.defs.exact): both called the measure on the Bessel quotient [Bes(gr)] invariant; no step proved or used that. The word is removed, and "finite" now points to the step that proves it.
2. The inverse keeps the columns (s5.A.seesaw.unfold.step.shared.gradingmembesselgroupiff.inv, a proved lemma under Theorem A): its statement used "the condition of the parent node", which is defined only in the parent's proof, and its proof used two facts the statement did not give, that the index set is finite and the grades of the indices. The statement now gives the condition, the finiteness and the grades.
3. Notation for one unfolding step (s5.A.seesaw.unfold.step.defs, a definition under Theorem A): it called the rational points that lower no weight "the group of" such points, but nothing proved that they form a group. They are now "the set of" such points, and a new proved lemma (s5.A.seesaw.unfold.step.defs.grp) shows that they form a subgroup.

**Fixed in v41 (29 Nov 2026), errors in v40 (present since v37):**

1. Definiteness of the Petersson product (s5.defs.forms.space.def, a proved step in Section 5): it used that G(s) carries the Borel σ-algebra of its topology, a fact stated only inside the proofs of other steps. It now takes the fact from the statement of a proved lemma (s5.shared.spaceisfinitemeasurequotmeasure.top); no count changed.
2. The cutoff (s5.A.seesaw.unfold.sum.cutoff, then an open step under Theorem A): its general statement asked for a "right invariant" measure, but the proof needs that right multiplication be measurable, which the statement did not say. The statement now says so, by the author's choice; its only use is unchanged.

**Fixed in v39 (29 Nov 2026), error in v38 (present since v37):**

1. Compactness and discreteness (s5.B.col.idx.fin.top, a proved step under Theorem B): Part 3 took the continuity of matrix multiplication from the proof of another step (Part 1 of the proof of s5.B.col.idx.open.prin), not from a statement. It is now argued in place from the statement that the finite adeles form a topological ring.

**Fixed in v37, corrected (27 Nov 2026), error in v37 as first published:**

1. The foundation and what remains open (s1.found, Section 1): the opening sentence gave the label (F2) to two different things, the published theorems cited and the list of named open steps. It now reads "rests on one foundation, (F1), and on (F2): the published theorems cited, ..., and a list of named open steps." (The record does not say how this error was found; it may not have come from our own checks.)

## Count

Reports received: 0. Confirmed: 0. Declined: 0. Open: 0.

Counted from the feedback log of 27 Nov 2026 (log version v2); test reports are not counted.
