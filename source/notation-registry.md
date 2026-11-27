# Step 19 - notation registry (27 Nov 2026), v8

Base: `Step 11 - paper source, top layer 27 Nov 2026_v27.txt` (v7 was built from v26). The automatic sections are rebuilt from v27 by `Step 19 - lint fragment 26 Nov 2026_v3.py --registry-out`; the curated sections of v7 are kept unchanged; the sections "v27 symbols" and "Recorded local reuses (v27 build)" are new.

Base: `Step 11 - paper source, top layer 27 Nov 2026_v27.txt`. Built by `Step 19 - lint fragment 26 Nov 2026_v3.py --registry-out` from the reader text (lines starting with `!` excluded), then completed by hand from the definition nodes of s4.data, s5.defs (and its children), s5.scale.defs, the shared definitions and Section 1 (entries marked *curated*). Reserved letters (Step 18 worker brief) are marked **R**.

A symbol is GLOBAL in a section if it is defined in a definition node or in the statement of a node and used in some other node where that definition is in force. The definitions in force in a section are its own and those of the scopes above it:

- s1: s1 > shared
- s2: s2 > shared
- s3: s3 > shared
- s4: s4 > s4.data > shared
- s4.data: s4.data > s4 > shared
- s5: s5 > s5.defs > s4.data > shared
- s5.defs: s5.defs > s5 > s4.data > shared
- s5.A: s5.A > s5 > s5.defs > s4.data > shared
- s5.B: s5.B > s5 > s5.defs > s4.data > shared
- s5.C: s5.C > s5 > s5.defs > s4.data > shared
- s5.C.vol: s5.C.vol > s5.C > s5 > s5.defs > s4.data > shared
- s5.C.tw: s5.C.tw > s5.C > s5 > s5.defs > s4.data > shared
- s5.scale: s5.scale > s5 > s5.defs > s4.data > shared
- s5.pair: s5.pair > s5 > s5.defs > s4.data > shared
- s6: s6 > shared

Columns: symbol (TeX key: base, then `_` and the subscript), meaning, defining node, where it is defined, uses in the section (number of nodes). *script* entries quote the defining context; read it at the node.


## Reserved letters (paper-wide, Step 18 worker brief)

| symbol | meaning |
|---|---|
| `\iota` | isomorphisms C = Qbar_l (Theorem C) [reserved] |
| `\jmath` | places of C above l, ring homomorphisms C -> C_l (the index) [reserved] |
| `D` | the dimension of the space of rows [reserved] |
| `k` | the rank k = r + 1 - m [reserved] |
| `\kappa` | the rational number of Theorem A [reserved] |
| `\mathfrak{s}` | elements of the finite group G (sans G) [reserved] |
| `T` | subsets of the finite group G (sans G); T_w the residue characters, T_1..T_j the copies (blocks) of {0..t-1} in Y_j [reserved] |
| `\mathcal{L}` | the unit of error L = log b * B = f a (log b)^4 [reserved] |
| `\mathscr{L}` | the unit of error (also written calligraphic L) [reserved] |
| `\mathcal{B}` | the budget B = f a (log b)^3 [reserved] |
| `\gamma` | Euler's constant [reserved] |
| `\xi` | Dirichlet characters [reserved] |
| `\mathbf{e}` | the good idempotent e^good (bold e; also e^triv) [reserved] |

Tier: *fixed* symbols are checked by the lint (a local redefinition is a CLASH flag); *generic* symbols name a role that the paper rebinds in the same role (a finite place w, an infinite place sigma, a prime l, a sign s, a twist theta, ...) and are only listed.



## v18 to v21 symbols (curated, v2)

Every symbol introduced or reassigned by the integrations v18 to v21, from the change logs (Step 18 - v18 changes, Step 19 - v19, v20 and v21 changes) and checked in the v21 source.

| symbol | meaning | where | since |
|---|---|---|---|
| `\digamma (ϝ), ϝ', ϝ_0, ϝ_1, ϝ_h` | rational points (elements of Γ, Γ_V, U(J)(E), U_n(E), Bes(gr)(E), Tr_g, N); in the S5 subtree s5.B.fill.moment.trace the rational elements of U_S(E), with ϝ_f, ϝ_∞, ϝ_v their images | page-wide (s5.defs.unitary says so) | v18; S5 subtree v21 |
| `\gamma (γ)` | Euler's constant only | s4.data, s4.data.c0(.cs), s4.remeq.c1(.zeta), s5.defs.omega, s5.scale.defs, s5.defs.unitary | reserved; v18 |
| `\mathsf k (𝗄), 𝗄', 𝗄_w, ...` | elements of K_0, of the levels and of G_f (and their components) | Section 5 | v18 |
| `k` | the rank k = r + 1 − m; residue fields k_w, k_{w_x} | page-wide | reserved |
| `\mathfrak g (𝔤), 𝔤_0, 𝔤'` | elements of the Galois group | s5.C.tw.exist.rowgood*, .rowone*, .twist* | v18 |
| `α (with indices); δ, δ_i in Part 7 (7b)` | Galois elements in the Ribet operator (declared in its root) | s5.C.tw.exist.denom.op.ribet and children (S2) | v20 (recorded v21, review N6) |
| `\mathfrak a (𝔞), 𝔞'` | elements of 𝖦^{(i)} | s5.B.fill.moment, .defs, .factor, .trace* | v18; trace v19 |
| `\lambda_\circ` | the positive real 1/(vol_K·cv_S) | s5.B.fill.moment.defs(.pos), .trace | v18 |
| `C^{(0)}, C^{(1)}, C^{(i)}, C^{(1-i)}` | the halves of C | s5.B.fill.moment.*, .second.* | v18 |
| `C_0` | the constant of the jets only | s4.data.c0 | v18 |
| `B_{\mathrm{tm}}` | the local bound of (O.2) | s5.A.seesaw.unfold.step | v18 |
| `\mathsf t (𝗍)` | index tuples (t_v)_v | s5.B.col.idx.wb | v18 |
| `s'` | the sign family of jh | s5.C.vol.rows.crude.grid.lib | v18 |
| `S'` | the second hermitian space of a pair (J_{S'}, Γ_{S'}, ω^{S,S'}); in S4's .obj the second space of the theta kernel | grid.lib.*, arrow breaks, s5.C.vol.rows.crude.initial.lin, S4 .obj; s4.data.c0 (CL1) the finite subsets T ⊇ S_0 of K | v18, v19, v20 |
| `\mathrm{sm}` | the map Z → G' | s5.A.seesaw.unfold.sum.stages | v18 |
| `\mathrm{Jt}_a` | the jet series | s4.data.c0 (and .frame, .fin), s5.A.defs.chain.kernel*, s5.C.vol.rows.crude.period.lib* | v18 |
| `\mathrm{pc}` | the isomorphism Φ → (Z/N_1)^× (Lean placeMulEquiv) | s4.data, s4.exist.classes, s4.remeq.ident* | v18 |
| `\iota` | C ≅ Q̄_ℓ only | page-wide | reserved; v18 |
| `\delta, \delta_0` | the radius (was t) | s4.exist.primes, .disc | v18 |
| `\mathrm{tq}` | the 2-torsion point (was ϵ) | s4.data.c0.cm, .curve | v19 |
| `l` | the integer in d+1 = N_0/2 + lN_0 | s4.data | v18 |
| `\mathsf m_0 (𝗆₀)` | Lean's m of the vacuum expansion | s4.data.c0, .inner | v18 |
| `\mathsf d (𝖽)` | the first summand of the weight | s5.A.defs.chain.res.branch(.exist) | v18 |
| `\mathsf v (𝗏)` | the variable of integration for qm | s5.B.col.idx.sys.conds | v18 |
| `\mathrm{crv}` | the curve of condition (g) | s5.B.col.idx.sys.conds | v19 (v18 cv) |
| `\mathrm{Sc}` | the Schur constant (was D') | s5.B.col.idx.sys.conds | v18 |
| `\mathrm{wt}, \mathrm{wt}_1, \mathrm{wt}_2, \mathrm{wt}'` | weights | many; S4 .match (wt', was γ') | v18, v20 |
| `\mathrm{bu}` | the budget function l ↦ β_l log l | s5.C.tw.fit, s5.C.tw.exist, s5.C.vol.ratio.lift | v18 |
| `\beta_1` | the element of O_E (was γ) | s5.scale.rd.cyc | v18 |
| `\mathrm{ssc}, \mathrm{ssc}_0` | the seesaw constant (was ϰ, then cs) | s5.A.seesaw, .unfold | v19 |
| `\mathrm{cc}` | ϰ_cut | s5.A.seesaw.unfold, .sum | v18 |
| `\mathrm{ebd}` | the exponent bound of the denominator theorem (was γ', then eb) | s5.C.tw.exist.denom, .gram, .op | v19 |
| `\mathrm{gsm}` | the Gauss sum | s4.remeq.ident.irr(.gauss), s5.defs.field.cm | v19 |
| `\mathrm{ig}_0, \mathrm{ig}_1` | the inclusions of Theorem A's seesaw | s5.A.seesaw.inv | v19 |
| `\mathrm{td}` | T = 3^{c'}2^η, Lean towerDeg | s5.scale.rd.place, .rd.bound | v19 |
| `\mathrm{ak}` | the summand of Ask | s5.A.size.ask | v19 |
| `\mathrm{Pn}` | a set of places | s5.A.short.card | v19 |
| `\mathrm{Fn}, \mathrm{Fn}'` | nonempty finite sets | s5.A.short.gauge | v19 |
| `\mathrm{Ps}, \Sigma_{\mathrm{Ps}}` | the finite set of primes of the budgets | s5.C.tw.fit, s5.C.tw.exist(.budget*) | v19 |
| `\lambda, \mathrm{tH}_{w,\lambda}` | the integer index of the lifts' Hecke polynomials (n'−r', n'−1) | s5.C.tw.exist.lifts.def, .transfer(.hecke), .line(.hecke, .eich) | v19 |
| `\nu, \nu'` | the costs (numbers of squares) | s5.C.vol.rows.crude.climb | v19 |
| `\mathbb F, \bar{\mathbb F}` | a finite field | s5.defs.chosen, Green's theory nodes (s5.C.tw.exist.apt.*, .line.green*) | v19 |
| `g'` | a third element of G in the associativity line (v19 v) | s4.remeq.ident | v21 |
| `\mathrm{Eg}, \mathrm{Eg}'` | edge tuples | s5.C.vol.rows.crude.climb.step, .step.desc | v19; .desc v21 |
| `\mathrm{Rng}` | a commutative ring with involution | s5.C.vol.rows.crude.period.branch, .branch.gen | v19; .gen v21 |
| `z` | the variable of integration of (v) | s5.B.col.idx.sys.exist.fun | v19 |
| `\mathrm{ho}` | Z_ℓ-algebra homomorphisms O → C_ℓ (Lean g) | s5.C.tw.exist.denom.op.ribet.cols.loss.defect(.defs) | v20 |
| `\mathrm{ks}_0` | the scalar of the tie lemma | s5.C.tw.exist.denom.op.ribet, .tie | v20 |
| `\mathrm{Py}` | the polynomial of the string property | s5.C.tw.exist.denom.op.ribet, .string | v20 |
| `S` | the first hermitian space of the theta kernel (was Sx) | s5.C.vol.ratio.lift.cmp.line.obj | v20 |
| `\mathrm{tch}_n` | the tame character of the squares (was tq) | s5.C.vol.rows.inj.data.desc, .tame | v20 |
| `\mathrm{xc}` | the exchange constant | s5.C.vol.rows.inj.data.desc.exch | v20 |
| `\mathrm{Cq}` | the real constant of the norm clause | s5.C.vol.rows.inj.data.desc.onesq, .exch | v20 |
| `\mathrm{LP}_S(\mu,e)` | the L-value product (∏_{w∈S} q_w)^{e²}∏_{z=1}^{e}|L^S(z,μ)|², Lean lValueProd; one definition | s5.C.tw.fit (defined); anchored from s5.C.vol.ratio.lift.cmp (K1) and .desc.law | v21 (formula in (K1) since v17) |
| `\mathrm{Lvp}(\mathfrak m,\mu_\circ,e)` | LP at the set of places of 𝔪 | s5.C.vol.rows.inj.data.desc.law, .onesq, .exch | v20; defined by LP in v21 |
| `L^S(z,\mu)` | the partial Hecke L-value of x ↦ μ(x/x̄) (Lean AutChar.L μ S z) | s5.C.tw.fit | v17; Lean tie stated v21 |

## Recorded local reuses (v20 and v21 integrations)

Each is defined in its own node, in a different subtree, with no anchor between the two meanings, unless the table says the meaning is the same.

| symbol | uses | decision |
|---|---|---|
| `\mathrm{eb}` | S1 (Theorem B, the Bessel functions); s5.C.vol.rows.crude.endsize (the constant e^{x^99 b^2}); S4 .obj/.match (an embedding) | kept; local in each |
| `\mathrm{cs}` | S3 nodes of s5.B.fill.moment.second.fix.main.*; s5.C.vol.ratio.factor.rallis.*; S4 .obj (an index); S7 .onesq and root (the one-square constant) | kept |
| `\mathrm{Rg}` | s5.A.seesaw.good; s5.C.vol.ratio.lift.compress; S7 .law, .next (a ring) | kept |
| `\mathrm{Fn}, \mathrm{Pn}` | s5.A.short.* (v19); s5.C.vol.ratio.lift.cmp and S4 (Fn_i, Pn_i) | kept; different layers |
| `\mathrm{cc}` | s5.A.seesaw (ϰ_cut); s5.C.vol.ratio.lift.cmp; S2 (cocycles) | kept |
| `\mathsf d, \mathsf m` | Theorem A, Theorem B (s5.B.few), Section 4 (𝗆₀); S2 and S7 local index sets and exponents | kept |
| `\mathrm{em}` | s5.C.tw.exist.apt.def.name.faith, s5.C.vol.rows.free.neat, S2 .defect | same role (embeddings) |
| `\mathrm{km}, \mathrm{fu}, \mathrm{cx}` | S4 local; fu also in S6 .dadj (a form) | kept |
| `\epsilon` | S2 .cols.loss; S7 .ef, .onesq, root (a truth value 0/1) | kept (tq replaced the 2-torsion ϵ) |
| `\mathrm{tq} / \mathrm{tch}` | tq only in s4.data.c0.cm, .curve; S7's character is tch | renamed v20 |
| `\delta` | s4.exist.primes (radius); s5.defs (index bound, generic); S2 Part 7 (Galois elements) | recorded; the S5 rational δ became ϝ in v21 |
| `\mathcal O` | coefficient rings in s5.C.tw.exist.twist.defs and S2 .deftri; 𝒪_E the ring of integers | same meaning (accepted by the S2 check) |
| `l, l_v` | parameters l = (l_v)_v (s5.defs.forms) and S7 .ef | same meaning (accepted by the S7 check) |

## v22 symbols (curated, v3)

Every symbol introduced or reassigned by the v22 build (Step 21 - v22 changes 26 Nov 2026_v1.md), checked in the v22 source.

| symbol | meaning | where | since |
|---|---|---|---|
| `\varpi_E (ϖ_E)` | Lean's generator uc·β·√−d of the different 𝔇(E/ℚ) (P.ϖ, Different.lean:346); purely imaginary | s5.A.seesaw.defs.exact (defined), .grad, .grad.consts, s5.A.seesaw.unfold.gen, .gen.base | v22 (correction 1) |
| `\mathrm{uc}` | the unit of 𝒪_E with ūc·uc = 1 and uc·β real (Lean's c of exists_unit_mul_relDifferentGen_real) | s5.A.seesaw.defs.exact, .grad.consts, .grad.consts.unit | v22 (correction 1) |
| `\varpi (plain ϖ)` | β√−d (β the derivative at ζ of the N₁-th cyclotomic polynomial, 5.2.1.3): in s5.scale.rd, .rd.diff, .rd.prod, .rd.place, .rd.bound and the note of s5.C.vol.rows.crude.span.diff; in the break line of s5.defs.level.window.rd Lean's object is P.ϖ = ϖ_E, with the same absolute values at the infinite places (the unit uc drops out). Local, other meanings: s4.data.c0 and s4.data.c0.cmlaw (the CM law), s5.defs.theta.spaces.unimod (units of 𝔸_f), s5.C.tw.exist.rowgood.def and s5.C.tw.exist.twist.defs, and the uniformizers ϖ_w | s5.scale.rd subtree (and the notes named); local elsewhere | v22; row corrected v23 (review N5) |
| `W_j, s^{\mathrm W}_j` | the signed space of the signs s^W_j(i) = −1 iff k+j−1 ≤ num(i), on 𝖱; r₋ = m − j (Data.spaceW, Data.signsW) | defined in s5.C.tw.exist.apt.def.W; used under s5.C.tw and s5.C.vol.ratio.lift.cmp.line | v22 (corrections 7, 16) |
| `\mathrm{inc} (for O_j(ϑ))` | the inclusion of 𝖱 into 𝖱 ⊔ {0,…,t−1} (Sum.inl) | (R1) of s5.C.tw.exist.apt.def | v22 (correction 3) |
| `\Phi_v` | ψ₀∘g_v, g_v ∈ Gal(E/K) with ⟨ψ₀∘g_v⟩ = v (instCMTypeE) | s5.defs.field (page-wide) | v22 (correction 2) |
| `q_w` | the absolute norm of w, = #k_w by the residue node (a theorem, card_ResField) | s5.defs.field (page-wide) | v22 (correction 13) |
| `\mathrm{rsd}_w` | the residue map 𝒪_E/Id₁ → k_w (Lean modulusResidue); was q_w, which is the norm | proof of s5.C.vol.rows.crude.levels.red | v22 (correction 9) |
| `k (in the grids)` | the integer k = r + 1 − m (was 𝗄 at four places); 𝗄 stays for elements of K_0 | s5.C.vol.rows.crude.grid | v22 (correction 11) |
| `\mathrm{Wr}, \mathrm{Wr}_0, \mathrm{Wr}^{\rm sw}` | the real Weil representation of the pair on the Fock space (was Ω, the period of s5.defs.omega) | s5.C.tw.exist.lifts.adj.arrow.edge, s5.C.vol.rows.inj.data.desc.ef | v22 (correction 17) |
| `\mathrm{qa}, \mathrm{qb}, \mathrm{qa}', \mathrm{qb}'; \mathrm{emb}_K` | local rationals and the embedding K → ℚ(ζ_{N₁d}) (were a, b, a′, b′ and φ_K) | s5.C.tw.exist.denom.op.ribet.num.emb | v22 (R0-C1 edit) |
| `Fm, μ_F, rv, fv, e_S, pl, mr_𝔪, lf_𝔪, hc_S, g_S, name_S, vd_𝔪` | aliases of the library objects defined once in s5.C.vol.rows.crude.grid.lib.prim.data, .prim.fock, .prim.name and .grid.lib.datum (Fock space, μ_real, realVec, finVec [·], idem_S, places, red_𝔪, lfn_𝔪, HC_S, gi_S, nmg_{V,S}, vd); the unused alias sc_S (= Scb_S) was dropped in v23 (review N4) | s5.C.tw.exist.lifts.adj.def.lib and the nodes that anchor it | v22 (shared definitions); v23 |
| `\mathrm{ord}_w` | the order of E_w, at every finite place: (a) of s5.C.tw.exist.finite.hecke.facts.cosets.top.int; also written out locally, with the same meaning and now anchored to (a), in s5.defs.unitary.lift.conj (v_w = exp(−ord_w)), s5.A.seesaw.unfold.cut.lines and s5.A.seesaw.unfold.cut.cong (*Conventions*) | page-wide (one definition, three consistent local restatements) | v22 (R0-C1 recheck); v23 (review N1) |
| `\mathrm{Dc}_{w,i}` | Lean's basicDoubleCoset, at every finite place; the one double coset ΓgK′ of s5.A.defs.chain.lift.level, written Dc in v22, is Dbl since v23 (review N2) | s5.C.tw.exist.finite.hecke.facts.top | v22 (R0-C1 recheck); v23 |

## Recorded local reuses (v22 build)

| symbol | uses | decision |
|---|---|---|
| `\mathrm{emb}` | s4 (field embeddings emb_v of a number field); s5.C.tw.exist.denom.op.ribet.num.emb (emb_K, an embedding of K) | same role (embeddings); local in each |
| `\jmath_0, \jmath_W` | two names of the element j of the Weil data (s4.data.c0.inner and the grid library nodes use ȷ₀; the seesaw nodes use ȷ_W); v21's insert name 𝗃_W was dropped in v22 | same object; recorded, not unified in v22 |


## v23 symbols (curated, v4)

Every symbol introduced, reassigned or newly recorded by the v23 build (Step 21 - v23 changes 26 Nov 2026_v1.md), checked in the v23 source.

| symbol | meaning | where | since |
|---|---|---|---|
| `\mathrm{Dbl}` | the double coset ΓgK′ at the level K′ (local) | s5.A.defs.chain.lift.level | v23 (review N2; was Dc) |
| `\mathrm{plc}, \mathrm{plc}'` | places of P_ϑ in the proof that gm_ϑ is a modulus (local) | s5.C.vol.rows.crude.grid, *The modulus* | v23 (Fix 1) |
| `\mathrm T'_g` | the inverse of the translation T_g of the classes (local) | s5.C.tw.exist.lifts.line.translate, Part 3 | v23 (m6 search) |
| `\tau'` | the inverse of the transport τ of classes (local) | s5.C.tw.exist.line.inv.trans.transl, Part 2 | v23 (m6) |
| `g_n` (in the piece with F₁) | the n-th term of F₁(v)e^{(1−s)v} (local, beside f_n of the piece with F₀) | s2.polar.laplace | v23 (search) |
| `\mathsf M'`, `y'` | Ab′⁻¹Ab in the exchanged case; e* − e*e (local) | s5.A.seesaw.unfold.cut.adapt; s5.C.vol.rows.good.contr | v23 (search) |
| `\pi_g` | the π_G of condition 14 of s4.data, written π_g in Section 5 (now said once in s5.defs.chosen) | s5.defs.chosen | v23 (review N6) |
| `\mathrm{KI}_{a_2,g}`, `\mathrm{dtm}` | the kernel value of the table theta and the modular datum, as in the parent thzero and in grid.lib.datum | s5.C.vol.ratio.lift.cmp.thzero.lin (new break) | v23 (coordinator item) |

## Recorded local reuses (v23 build)

| symbol | uses | decision |
|---|---|---|
| `\mathrm{inc}` | (R1) of s5.C.tw.exist.apt.def (the inclusion of 𝖱, for O_j(ϑ)); inc_{𝖺,𝖻} of s5.C.vol.rows.inj.data.desc.law; the entrywise map GL_n(E) → GL_n(𝔸_f) in s5.B.col.idx.free, s5.B.col.idx.fin.top and s5.B.col.idx.aut.neat.lib | kept; local in each (different subtrees, no anchor between the meanings) (review N3) |
| `\mathrm{hc}` | hc_S (= HC_S, the Heisenberg combination) in s5.C.tw.exist.lifts.adj.def.lib; hc(x), the holomorphic coordinates, in s5.C.vol.rows.crude.grid.lib.datum; hc_v in the sibling s5.C.tw.exist.lifts.adj.arrow.hc | kept; told apart by their subscripts and arguments (review N4) |
| `\mathrm g_S` | g_S = gi_S (the generalized inverse) in s5.C.tw.exist.lifts.adj.def.lib; g_S, the product of the filling primes, in s5.B.fill.moment.trace.defs.kp | kept; different sections, no anchor between them (review N4) |
| `\mathrm{sc}` | sc(y), the semicharacter scalar of s5.C.vol.rows.crude.grid.lib.prim.name; the alias sc_S was dropped in v23 | resolved (review N4) |

## v24 symbols (curated, v5)

Every node added by the v24 build (Step 21 - v24 changes 27 Nov 2026_v1.md), with the letters its note declares (local unless said otherwise); the fragments' checks read each list.

| node | letters (from its note) | since |
|---|---|---|
| s5.defs.weights.card.shared.cardx | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.defs.chosen.act.shared.reducefamilyliftresidue | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.defs.shared.isprimitiverootzeta | New letters, local: rt, kp | v24 (R0b-W1-NEW) |
| s5.defs.twist.exist.shared.prodphieqnorm | New letters, local: Gk, ga, ze | v24 (R0b-W1-NEW) |
| s5.defs.theta.mod | New letters (local): C_P, Q_P (as in s5.C.vol.ratio.factor.index.shared.cardlevelmodulusresring), 𝔪_ex(P) (as in that node, with b = true), ex, Ft, ft, f_ia, 𝔪′, ia, ia′, u | v24 (Part A (G1)) |
| s5.shared.ischar | no new letters recorded in the note | v24 (R0a-FU) |
| s5.shared.isoffinorderf | New letters, local: ch, ad, nn, nz, Sx, dn_u, u′ | v24 (R0b-W1-LA) |
| s5.shared.starmemo | New letters, local: ad | v24 (R0b-W1-LA) |
| s5.shared.isopenkw | New letters, local: none | v24 (R0b-W1-LA) |
| s5.shared.ishcparamhcparameter | New letters, local: Pl, N_n, hc_v, ix, p′, v′, i′ | v24 (R0b-W1-LA) |
| s5.shared.eqhcparameter | New letters, local: dp_v, p_j, j′ | v24 (R0b-W1-LA) |
| s5.shared.finiteclasses | no new letters recorded in the note | v24 (R0b-W1-LA) |
| s5.shared.instsecondcountabletopologysubtypememnew | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.shared.identdistriborbitmeasuremulright | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.shared.cardglle | New letters: none | v24 (R0b-W1-LA) |
| s5.shared.applydeteqprod | New letters, local: Iw, i′, 𝖽_𝗄 | v24 (R0b-W1-LA) |
| s5.shared.isequivplaceofemb | New letters, local: F, σ, w_σ, vw, nt, y_t, 𝖽₀, cf_𝗂, 𝗂, oa, ob, oc, sd, fa, fb | v24 (R0b-W1-LA) |
| s5.shared.normadeleextensionleone | New letters, local: φ_σ, ae_σ, ad, y, y′ | v24 (R0b-W1-LA) |
| s5.shared.borelspace | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.shared.refl | Letters: Φ, n_τ, n′_τ and 𝖼 as in the Schur matrix node; no new letters | v24 (R0b-W1-LIB) |
| s5.shared.algformcoeffapply | New letters (local): lf, CW, Cf_{s,lf}, Co_g | v24 (R0b-W1-LIB) |
| s5.shared.onhomfin | Letters: om, p, 𝗄 as in s5.A.defs.chain.kernel.rep.gen; s_Hom is local | v24 (R0b-W1-LIB) |
| s5.shared.differentgeneral | New letters, local: δ (as in s4.remeq.ident.bij), r_j, s_j, k_j, qy, F, dv, dv₁, α₁, α₂, u, w (as in 5.2.1.3) | v24 (R0b-W1-NEW) |
| s5.shared.cycloconductormemdifferent | New letters, local: dg (the generator, called ϖ in 5.2.1.4; ϖ has another meaning in Section 5); dv, dv₁ as in s5.shared.differentgeneral | v24 (R0b-W1-NEW) |
| s5.shared.leofhaslogbound | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.shared.natltofhaslogbound | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.shared.invmem | New letters, local: id_c, dz, oe, α′ (c_E and 𝔮 as in s4.data.c0.zeta) | v24 (R0b-W1-NEW) |
| s5.shared.sumdiagramweighteqboxes | New letters, local: Tp, Nn, Nn′, cn, λ′_τ, cc | v24 (R0b-W1-NEW) |
| s5.shared.existsishcparamofle | New letters, local: Tp, Nn, ew, ew′, gp, cf, l′, e∘, Lv_p, λ∘, Lm, i∘, kk | v24 (R0b-W1-NEW) |
| s5.shared.mapsplitgramlatmiddle | New letters, local: Jl^{Rg}, Rg, Rg′, hm (𝖺, 𝖺′ positions) | v24 (R0b-W1-NEW) |
| s5.shared.integralcompmulright | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.shared.natleofhaslogbound | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.A.seesaw.unfold.adj.shared.coeformlift | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.A.short.gauge.shared.normmulvecle | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.A.short.gauge.shared.weylgaugemul | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.A.projsize.order.shared.prodqchosenplace | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.B.fill.moment.shared.simplerootsumeqzeroofmembesselh | New letters, local: Rg, rk, Xm, 𝖱_sh (the index set; 𝖱 keeps its page meaning), sr (the page writes srs for the case of s5.B.col.idx.sys.conds), J, Gu, 𝖧₀, 𝗌, g, h, a | v24 (R0b-W1-LA) |
| s5.C.tw.exist.shared.mapheckesplit | no new letters recorded in the note | v24 (R0a-FU) |
| s5.C.tw.exist.shared.charunramifiedat | New letters, local: bc_ν, 𝔶, 𝔢, w′, dv (as in the anchored node) | v24 (R0b-W1-LA) |
| s5.C.tw.exist.shared.cycchareqoneofmeminertiaabove | New letters, local: va_A, rr, Lr, Rt, rt, et, ex_rr, y, y′ | v24 (R0b-W1-LA) |
| s5.C.tw.exist.shared.eventuallynotmemstarnotmem | New letters, local: ll, S₀, u | v24 (R0b-W1-LA) |
| s5.C.tw.exist.shared.issphericalwithofheckesplit | no new letters recorded in the note | v24 (R0b-W1-LIB) |
| s5.C.tw.exist.shared.tameeqone | New letters: none | v24 (R0b-W1-NEW) |
| s5.C.tw.exist.finite.hecke.facts.gap.shared.cardgridindex | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.C.tw.exist.finite.hecke.facts.gap.shared.raddsixlet | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.C.tw.exist.finite.hecke.facts.gap.shared.kaddtaddoneleh2 | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.C.tw.exist.finite.spec.lib.shared.heckesplitstar | no new letters recorded in the note | v24 (R0a-FU) |
| s5.C.tw.exist.finite.spec.lib.adj.star.it | New letters (local): K″, ϖ, ϖ_w, z, ok, 𝗏, u, it, it′ (as in adj.star before v24) | v24 (merge (R0a-FU, F1 to F4)) |
| s5.C.tw.exist.rowgood.shared.tendstocharpolycoeff | New letters, local: Hg, jh, hx, hx′, cq, 𝓕, Ux, Fd, Fd_1, Fd_2, tol, M | v24 (R0b-W1-LA) |
| s5.C.tw.exist.apt.omega.shared.haslogupperofle | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.C.tw.exist.apt.omega.shared.omegazpowmulpoweqone | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.C.tw.exist.apt.omega.shared.omegazpowneone | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.C.tw.exist.lifts.sph.shared.maxcompactatlelevelof | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.C.tw.exist.lifts.sph.shared.levelspaceanti | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.C.tw.exist.lifts.adj.shared.innerauxlift | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.C.tw.exist.lifts.adj.def.wd.shared.applyliftresidueeq | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.C.tw.exist.lifts.transfer.unram.shared.hasweightranktwist | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.C.tw.exist.line.theta.equiv.shared.continuous | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.C.tw.exist.line.theta.equiv.shared.liftequivariant | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.C.shared.hasweightupsilonu1pow | New letters, local: az, bz, 𝔷, 𝔷′, ζ′ | v24 (R0b-W1-LA) |
| s5.C.shared.hooknumberle | New letters (local): hpl, Fa, φ, τ_φ, h_φ, tdeg, Pz, pz, π_φ, sgp, mo, Cz, nu_i, cl | v24 (R0b-W1-LIB) |
| s5.C.shared.fockpairingstarselfpos | New letters (local): R, σ, mo (an exponent vector, as in s5.C.shared.hooknumberle; β of s5.pair.gram is avoided, as β is a denominator bound in Section 5.C), p̄, Sp, mn, tm_mo, rs, mo₀, zr, u_1, u_2, u_3, nn | v24 (R0b-W1-LIB) |
| s5.C.shared.starhighestvector | New letters (local): cj, P^cj, ar⁺, cl; b_i as in s5.pair.gram | v24 (R0b-W1-LIB) |
| s5.C.shared.conjgramform | New letters: none (ξ, η, i, i′ are vector and summation names local to the node) | v24 (R0b-W1-LIB) |
| s5.C.shared.rpow | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.C.shared.partnerblock | New letters, local: ι′, ι″, α′, β′, gk′, M, M′, A, B, Lw, Y, (J), (BA); 𝖺, 𝖻, 𝗇_∘, bj, gk, lr_gk, fc_gk, χ^sq, Ψ_L, Ψ_R, Rg as in s5.C.vol.rows.inj.data.desc.law | v24 (R0b-W1-NEW) |
| s5.C.shared.lem | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.C.shared.radd | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.C.shared.kler | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.C.vol.ratio.factor.index.shared.cardlevelmodulusresring | New letters, local: Lf, 𝒪_Lf, c_Lf, C_P, Q_P, ex, 𝔪_ex(P), AN, 𝔞, 𝔞′, a, a′, I, I′ | v24 (R0b-W1-NEW) |
| s5.C.vol.ratio.lift.cmp.shared.modkernelbilinapply | New letters (local): KB | v24 (R0b-W1-LIB) |
| s5.C.vol.ratio.lift.cmp.shared.modkernelbilinapply.bil | no new letters recorded in the note | v24 (R0b-W1-LIB) |
| s5.C.vol.rows.crude.grid.facts.shared.entrysigneq | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.C.vol.rows.crude.grid.facts.shared.gridsignseqone | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.C.vol.rows.crude.grid.facts.shared.isstdgridspace | no new letters recorded in the note | v24 (R0b-W1-WID) |
| s5.C.vol.rows.crude.box.shared.cardgridindexle | no new letters recorded in the note | v24 (R0b-W1-WID) |

## Recorded local reuses (v24 build)

| symbol | uses | decision |
|---|---|---|
| `\theta_j` | global: the theta functional θ_j of Hom(Y_j, Y_{j+1}) (s5.defs.theta); local in s5.C.tw: the auxiliary theta lift θ_j : F(O) → Pr(W_j) of s5.C.tw.exist.lifts.adj.def (underlying function θ_O Ξ), in s5.C.tw.exist.span.intertw (Part 1) and s5.C.tw.exist.lifts.adj.shared.innerauxlift | kept; the auxiliary lift is the page's own object of s5.C.tw.exist.lifts.adj.def, used with that meaning (CLASH flag of R0b-W1-WID, accepted by its checks v1 and v2; recorded at the merge, coordinator item 4) |
| `\mathrm{sg}_o` | sg_o in s5.C.vol.rows.crude.grid.facts.shared.entrysigneq, with sg_0 = sg of the grids | kept (CLASH flag of R0b-W1-WID, accepted: same meaning) |
| `T_{u,i}, T'_{w,i}` | the page's Hecke operators T_{w,i} of s5.C.tw.exist.finite.hecke.facts.top, with a coefficient ring 𝖠 in place of ℂ, in s5.C.tw.exist.finite.spec.lib.shared.heckesplitstar and s5.C.tw.exist.shared.mapheckesplit | kept (CLASH flags of R0a-FU, accepted by its checks: the same operators) |
| `C_P, Q_P, \mathfrak m_c(P)` | the index sets of a system of places and its level ideal, in s5.defs.theta.mod and (as 𝔪_ex(P)) in s5.C.vol.ratio.factor.index.shared.cardlevelmodulusresring | local in each; the same meaning |
| `\mathrm{plc}, \mathrm{plc}'` | v23 row (curated_v23): places of P_ϑ in the grid's modulus proof | no longer used: the proof is the lemma s5.defs.theta.mod since v24 (review of v23, R7) |
| `K'', \mathrm{it}, \mathrm{it}', \varpi, \varpi_w, \mathrm{ok}` | moved with Parts 0 to 4 of the proof of adj.star into s5.C.tw.exist.finite.spec.lib.adj.star.it; it and it′ are also named in adj.star and heckesplitstar | the same objects (defined in adj.star.it) |

## v25 symbols (curated, v6)

The local letters added by the v25 build (Step 21 - v25 changes 27 Nov 2026_v1.md).

| symbol | meaning | where | since |
|---|---|---|---|
| `i_1, i_2` | the two indices of (iii) ordered so that s_0(i_1) = +1 and s_0(i_2) = -1 (local) | s5.defs.chosen.dim.gap, (iii) | v25 (review of v24, R1) |
| `a_x, N_x` | a_x = det h_x^{00} in k_{w_x}^x and N_x = #k_{w_x}^x (local) | s5.C.tw.exist.line.inv.trans, Part 1 (b) | v25 (review of v24, G2) |

## v26 symbols (curated, v7)

The nodes added by the v26 build (Round 0b wave 2), with the letters their notes declare (local).

| node | letters (from its note) | since |
|---|---|---|
| s5.shared.classintegraleqofle | New letters, local: 𝖧, Γ′, Wv, fn, Ys, Ka, Kb, K′, 𝗎, 𝗎′, 𝗏, 𝗏′, 𝗏₂, 𝗐, Au, CS, CI, St, dc, dc″, 𝗎_dc, K♯, K♭, K^♮, L♯, nc, 𝗎_j, (I), μ_dc, Dbl, A♯, Zc, Π♯, O_𝗏, ũ, 𝗊, 𝗊₁, 𝗊₂ (γ is avoided, as it is Euler's constant) | v26 (R0b-W2-MIX) |
| s5.shared.hooknumberpos | New letters, local: Nr, Nr_τ, ro, cl (as in s5.C.shared.hooknumberle), pa, ev, zi, p, p̄ | v26 (R0b-W2-MIX) |
| s5.shared.existsishcparamofhasgap | no new letters recorded in the note | v26 (R0b-W2-MIX) |
| s5.shared.formrepformlift | New letters, local: Φ′⋆, y′, z, y_{(1,𝗄)}, 𝗄, 𝗄′ | v26 (R0b-W2-MIX) |
| s5.B.shared.hasgap | New letters, local: gb, sn (as in (a) of s5.B.col.idx.sys.exist.fun.defs), p, j | v26 (R0b-W2-MIX) |
| s5.C.shared.todd | no new letters recorded in the note | v26 (R0b-W2-MIX) |
| s5.C.shared.formrepformliftofeqsmul | New letters, local: Φ°, cs, Φ′, cs′, y″, w | v26 (R0b-W2-MIX) |

## v27 symbols (curated, v8)

The nodes added or closed in place by the v27 build (Round 1 wave 1), with the letters their notes declare (all local to their nodes unless the note says otherwise).

| node | letters (from its note) | since |
|---|---|---|
| s5.shared.instcountablesubtypememsubgrouplib | The letters 𝒢, 𝒟, 𝔅, Bs, ϝ are local | v27 (R1-QUOT-1-1 v1) |
| s5.shared.hascutoffofproper | The letters 𝓗, 𝓧, h, h₀, 𝗑, ν∘, ct, Kc_n, Ht_n, ms_n, Pr_n, nx, fc_n, cx, A are local | v27 (R1-QUOT-1-1 v1) |
| s5.shared.lintegralorbitmeasurelintegral | The letters 𝓗, 𝓧, h, 𝗑, y, ν∘, μ∘, ct, ct∘, orm, fu, ig are local (as in s5 | v27 (R1-QUOT-1-1 v1) |
| s5.shared.hascutoffcount | The letters 𝒢, 𝒟, ϝ, ϝ₀, y, cnt, co, fd are local | v27 (R1-QUOT-1-1 v1) |
| s5.shared.instisinvinvariantofismulrightinvariantlib | The letters 𝒢, mh, mh^inv, A, gl, y, z, w, Kp, Ls, h_Ls are local (mh, not m, which the registry fixes) | v27 (R1-QUOT-1-1 v1) |
| s5.shared.ismulrightinvariantoffinitecovolume | The letters 𝒢, mh, 𝒟, qm, co, ϝ, y, tg, h, fu, rg, mh_tg, Cp, dd, cg and the tag (Uf) are local (mh and tg, not m and g, which the registry fixes) | v27 (R1-QUOT-1-1 v1) |
| s5.shared.ismulrightinvariantoffinitecovolume.unfold | The letters 𝒢, mh, 𝒟, qm, co_𝒟, cnt, ϝ, y, fu are local | v27 (R1-QUOT-1-1 v1) |
| s5.defs.forms.space.def.shared.addcutoff | The letters 𝒢, 𝒟, ϝ, y, cnt, co are local | v27 (R1-QUOT-1-1 v1) |
| s5.A.seesaw.defs.exact.shared.isfinitemeasurequotmeasureofcocompact | The letters 𝒢, mh, 𝒟, qm, Cp, ϝ, ϝ_y, y are local | v27 (R1-QUOT-1-1 v1) |
| s5.A.seesaw.unfold.step.shared.hassumintegraloflintegral | The letters 𝒲, ν∘, 𝒴∘, z, w, kz_z, Fs are local | v27 (R1-QUOT-1-1 v1) |
| s5.A.seesaw.unfold.step.shared.integralquotmeasureeqzerooftwist | The letters 𝒢, mh, 𝒟, qm, 𝒱, Fv, Fc, ut, cz, ℓ, ψ∘, 𝒰, in_𝒰, mh_𝒰, 𝒟_𝒰, qm_𝒰, mh_ut, Cs, dd, ν_𝒰, bq, Ix, φ_𝗑, s, s′, s₀, el, el′, h, 𝗑, y, y′ and the tag (Tw) are local (mh, 𝒰, in_𝒰, bq, el, 𝗑 in place of m, 𝒮, ι, bc, g, x, which the registry fixes or reserves); the letters G′, H, m_H, i, Γ_H, Γ, Z, m_Z, sm, m′, F, X, m_X, ctf in Parts 5 and 6 are those of the anchored statements (s5 | v27 (R1-QUOT-1-1 v1) |
| s5.A.seesaw.unfold.step.shared.integralquotmeasureeqzerooftwist.transl | The letters 𝒢, mh, 𝒟, qm, co, tl, dd, nf, gn, r, φ, hr, nf_± are local (tl, not t, which the registry fixes) | v27 (R1-QUOT-1-1 v1) |
| s5.A.seesaw.unfold.step.shared.integraltsumorbit | The letters Λ∘, λ, λ′, ih, 𝒢, mh, 𝒟, ϝ, ϝ′, 𝒴∘, Ds, kz_z, y∘, z, el, s, Stab, 𝒬, qm_𝒟, qm_𝒬 are local (𝒬, not 𝒮, which the registry fixes); G″, Γ″, S″, Ys, Bl, Dl, k_z in Part 3 are those of the anchored statement, instantiated there | v27 (R1-QUOT-1-1 v1) |
| s5.C.tw.exist.denom.gram.val.res | New letters (local): Id, Jd (ideals), xm, au (elements of Z̄_ℓ), Pm, dq, ac_jx, jx, yz, ac̃_jx, Qm, xr, sx, and the tag (res.1) | v27 (R1-CM-1 v2) |
| s5.B.fill.moment.second.fix.main.shared.orbitpoint | New letters (local to this block): Rg, ⋆ (the involution), Mx, Jm, gm, Sh, hr, Kx, ko, zi, Bx, aq, aq′, fi, si, fm, bq, Tf, Jh, G_Tf, op_bq, ev_iy, iy | v27 (R1-DS-1 v3) |
| s5.B.fill.moment.second.fix.main.shared.existsmulveceqsingledet | New letters (local): Zm, Lm, yv, iq, jq, iq′, jq′, Am, sa_jq | v27 (R1-DS-1 v3) |
| s5.B.col.idx.sys.exist.fun.shared.isboundedmeasurableintegrablesmul | New letters (local): Gp (as a local name for the group, as in (d) of s5.B.col.idx.sys.exist.fun.defs, where it is also a group), vm, Ev, Fv, Cb, xv, yg, av, Fy | v27 (R1-DS-1 v3) |
| s5.B.col.idx.sys.exist.fun.shared.measureballnetopofispropermap | New letters (local): Hq, mh, jh, Rr, sq, mt, Cr, Mx, Mx′, Bm, gm, gu | v27 (R1-DS-1 v3) |
| s5.B.col.idx.sys.exist.fun.shared.measureballnetopofispropermap.emb | New letters (local): ep, op, in, gr, fq, gu (and mt, Mx of the parent) | v27 (R1-DS-1 v3) |
| s5.B.col.idx.sys.exist.fun.shared.hcparamhasgapmono | New letters (local): Yi, sy, lp, hg, hg′, i, j | v27 (R1-DS-1 v3) |
| s5.B.fill.moment.second.fix.shared.padtuple | New letters (local): Cy, nq, ct, tv, pt, aq | v27 (R1-DS-1 v3) |
| s5.C.vol.ratio.factor.chain.gram.shared.negcountsumelim | New letters (local): Ya, Yb, sa, sb, nc, xa, xb | v27 (R1-DS-1 v3) |
| s5.shared.isidempotentkernel | New letters (local): Gp, vm, ek, gq, xq, yq, zq | v27 (R1-DS-1 v3) |
| s5.B.col.idx.sys.exist.fun.shared.existslagrangeweights | New letters, local to this node: Nd, Jd, xd, Dp_i, Wq, Qp, Up_i, Dn_i, Aq_i, Za; i and j are indices | v27 (R1-DS-2 v2) |
| s5.C.tw.exist.rowone.col.char.shared.overgptogp | New letters, local to this node and the shared block: p (a prime), Γ′, 𝗃 | v27 (R1-GAL-1-1 v2) |
| s5.C.tw.exist.rowone.col.char.shared.padicplaceembeddinginducesplace | New letters, local: E∘, y∘, Dg_A, Z̄_ℓ, pe, σ′, h, y (𝗃 as in the definition node) | v27 (R1-GAL-1-1 v2) |
| s5.C.tw.exist.denom.op.ribet.shared.charpolyeqmuloftracepowadd | New letters (local): 𝕂, n₁, n₂, 𝖬₁, 𝖬₂, I∘, S∘, ev, m″, chp_𝖩, 𝖩, n_𝖩, p_𝖩, R_𝖩, R₁, R₂, R₃, Rt_y, u, α_i (local to Part 4), μ_i, q (local to Part 4) | v27 (R1-GAL-1-1 v2) |
| s5.C.tw.exist.denom.op.ribet.shared.normeqoneofcontinuous | New letters (local): Hc, ψ∘, nv, mx, h, hv, hv′ | v27 (R1-GAL-1-1 v2) |
| s5.C.vol.ratio.factor.rallis.shared.sumoutmul | New letters (local): Δ, Δ₀, 𝗊, 𝗊′, rep, Ad, fn, lt, π_lt, u, u′, v, el, y | v27 (R1-GAL-1-1 v2) |
| s5.C.tw.exist.rowgood.shared.sphericalcompat | New letters (local): n, Nj (Lean N; N is the level prime), w, (ℓ, ι), wt (Lean κ; κ is reserved) = (𝖼, e) as in s5.defs.forms, P, φ, R, A, v_A, q, s, Q, eg_j (Lean t, as eg_i in s5.C.tw.exist.rowgood.def), σ, v_σ, uj_j, jv_j, J_{wt,Nj} | v27 (R1-GAL-1-1 v2) |
| s5.C.tw.exist.twist.shared.cryscocyclesmap | Letters: Γ′ for Γ, ℛ, ℛ′ for R, R′, ℳ, ℳ′ for T, T′ (T is reserved), ρ′ for σ, cc for c, 𝖿 for f, ta_τ for tensorAction Bcris (toGp ·) (τ ·), Z_f^𝔹 for crysCocycles; (𝒮, 𝒩, τ) is a general triple, instantiated at (ℛ, ℳ, ρ) and (ℛ′, ℳ′, ρ′); New letters (local): p, ℤ_p, Γ′, 𝗃 (as in the definition node), 𝔹, σ′, ℛ, ℛ′, ℳ, ℳ′, 𝒮, 𝒩, τ, ρ, ρ′, ta_τ, Z_f^𝔹, cc, 𝖿, bc_𝖿, y, y′, zp, rg, z, bb, h | v27 (R1-GAL-1-1 v2) |
| s5.C.vol.rows.inj.data.desc.shared.autcharhasweightinv | New letters (local): ū_w, z | v27 (R1-NT-1-1 v2) |
| s5.C.vol.rows.inj.data.desc.shared.splittamechar | New letters (local): μ_sp, ψ^sp, S_sp | v27 (R1-NT-1-1 v2) |
| s5.C.vol.rows.inj.data.desc.shared.thetaintegral | New letters (local): TI, dt, 𝕐, 𝕐′ | v27 (R1-NT-1-1 v2) |
| s5.C.tw.exist.rowgood.all.shared.tendstomostfrobeniiat | New letters (local): Xs (Lean's X), fc (Lean's f), Nb, Pn, Fd | v27 (R1-NT-1-1 v2) |
| s5.C.tw.exist.budget.sha.shared.shaodd | New letters (local): B, Λ, c, j, cyc^{−e}_Λ, val_A, Dec_A, Ine_A, z, 𝔥, Sha^odd | v27 (R1-NT-1-1 v2) |
| s5.A.seesaw.vac.shared.autcharhasweightnormmapeqone | New letters (local): rh, emb, S_ψ, CG, nc, ra, ia, y, yb, dd, τ_v; the tag (1) is local | v27 (R1-NT-1-1 v2) |
| s5.C.tw.exist.twist.shared.autcharexistsmemtamechars | New letters (local): cc, Ug, qm, cg, Ui, rd_w, nq, u₀, Op, Pk, R, Im, tb, nd, zr, φ_S, in_w, z, z′, w′ | v27 (R1-NT-1-1 v2) |
| s5.defs.twist.exist.shared.heckechar | New letters (local): χ_H, fa | v27 (R1-NT-1-1 v2) |
| s4.data.c0.shared.weildataexistschifinpoweqprod | New letters (local): np, h_E (the class number, as in s5.C.tw.exist.budget.sha), px, zu, cq, Yp, Zp, sp (as in s5.defs.twist.exist.split), Uo, ip, fp, mt(ip), ‖·‖_w, (SP), fa, fa′, fb, t, t′, z | v27 (R1-NT-1-1 v2) |
| s5.shared.heckecharatunif | New letters (local): ϖ^𝔸_w, χ_H | v27 (R1-NT-1-1 v2) |
| s5.C.tw.exist.denom.op.ribet.cp.lat.auer | New local letters: Kf, Uv, Ix, bv_i, Pa, fm_y, y (sans serif), Lf, hr, Sm, zv_i, dm (the dimension), Sv, Mt(Sv), Dt(Sv), Fp, W_Fp, y₀, Sv₁, zv′, ia, ib, ic (indices), en, Sv₂, Zp, Fn, Mt, Nt, u_j, φ′, i₀, Sv^y; Ax is the name of the finite set in the anchored lemma | v27 (R1-NT-1-2 v3) |
| s5.C.tw.exist.denom.op.ribet.cp.lat.adj | New local letters: Kg, Fs, xv | v27 (R1-NT-1-2 v3) |
| s5.C.tw.exist.twist.shared.coeffringnormlengthmono | New local letters: sz_O, na, nb, nd; ϖ_O (the subscripted uniformizer) | v27 (R1-NT-1-2 v3) |
| s5.C.tw.exist.lifts.adj.desc.shared.spaceisautomorphicconj | New local letters: F, F̄, L, z (F and g as in s5.defs.forms; local reuses in s5.C.tw); 𝗄 and ϝ in their page-wide roles | v27 (R1-QUOT-2-1 v2) |
| s5.C.tw.exist.shared.spaceisautomorphicratmul | New local letters: F (as in s5.defs.forms; a local reuse in s5.C.tw), g as in s5.defs.forms; ϝ in its page-wide role | v27 (R1-QUOT-2-1 v2) |
| s5.C.tw.exist.denom.op.ribet.shared.existsinertiacycchareq | New letters (local to this node and its children): α, α_0, α_1 (Galois elements), 𝖺, U(y,S), Fx_y, Cd_y, Cd′_rt, Cd″_rt, 𝖸, Rt′, Rt″, rr, rr_rt, 𝗇′, 𝗇′_rt, u_1, u_2, u_3, y_1, ec, rt | v27 (R1-SHA-1 v2) |
| s5.C.tw.exist.denom.op.ribet.shared.existsinertiacycchareq.int | New letters, local: z, zq, z_i, y, y′, bz_1, bz_2, dg, gb, wq, 𝗇, 𝗇′, rt, rt′, Rt, et, et_0, 𝖥, 𝖥′, 𝒪_𝖥, 𝔓_𝖥, rx, rr, ec | v27 (R1-SHA-1 v2) |
| s5.C.tw.exist.denom.op.ribet.shared.existsinertiacycchareq.crit | New letters, local: kf_A, ȳ, 𝔽_ℓ, co_i, dg, jj, jq, i_0, fd, 𝗊, 𝗇′, Rt, rt, y, y′, z | v27 (R1-SHA-1 v2) |
| s5.C.tw.exist.denom.op.ribet.shared.existsinertiacycchareq.prime | New letters, local: rr, 𝗇, 𝗇′, rt_0, 𝖪, 𝖪′, au, gq, gq′, hq, ei, ei′, fi, fi′, p, z, φ (Euler's function) | v27 (R1-SHA-1 v2) |
| s5.C.tw.exist.denom.op.ribet.shared.existsinertiacycchareq.loc | New letters, local: 𝖫, au_2, au′, Lc, z, z_1, z_2, s, s′, wq, nm_1, nm_2, qc | v27 (R1-SHA-1 v2) |
| s5.C.tw.exist.denom.op.ribet.shared.existsinertiacycchareq.fin | New letters, local: rr, 𝗇, 𝗇′, ex, p, rt_0, 𝖪, 𝖪′, u, v, au, au_1, au_2, au_3, ep_1, ep_2, mn_y, fz_𝖸, 𝖫, z, y, rt | v27 (R1-SHA-1 v2) |
| s5.C.vol.ratio.lift.cmp.line.shared.istameformul | New letters, local to this node: 𝔐 (a modulus, as in (d) of the tameness facts), μ′, e′, χ′, u₁, u₂, u_f, rz, xr (an element of 𝒪_E/𝔐), y (an element of 𝒪_w) | v27 (R1-NT-2-1 v2) |
| s5.C.vol.rows.crude.initial.shared.modulusmemprincipalleveliff | New letters, local to this node: ga (the generator; a is fixed on the page), Kp(ga) (K is fixed on the page), 𝔐, y | v27 (R1-NT-2-1 v2) |
| s5.C.tw.exist.apt.orth.label.shared.simclassofeqiff | New local letters: 𝖺, 𝖺′, 𝖠, 𝖠′, 𝖤, 𝖤′, 𝗆, 𝗆′, 𝗍, 𝗍_𝖶, 𝗍̄, 𝗀, 𝗀′, 𝖵, 𝖵′, 𝖶, 𝖸, 𝗒′, 𝗏′, 𝗏′₁, 𝗏, 𝗐, 𝖽_cs, 𝗋, Ψ₁, Ψ₂, co, co′ (cs, rp_cs and co_V as in the nodes cited) | v27 (R1-GREEN-1 v2) |
| s5.C.tw.exist.apt.orth.label.shared.simclassofeqdualmap | New local letters: 𝗊, 𝗆, 𝖬, 𝗑, 𝖣, 𝖯_𝗆, rep, 𝗅, 𝗅′, 𝗅₀, 𝗉, 𝗉₁, 𝗉₂, 𝗉′, 𝗌, 𝗈, 𝗈′, 𝗃, lc, Ix, 𝗂, 𝗂₀, 𝖬_𝗂, 𝗑_𝗂, 𝖣_𝗂, 𝗏, 𝖤, 𝖤^⊤, 𝗍, 𝖬_𝖺, 𝗉_𝗂, 𝖾_𝗂, 𝗊_𝗂, 𝖼₀ | v27 (R1-GREEN-1 v2) |
| s5.C.tw.exist.apt.orth.label.shared.instcommringhallmulcomm | New local letters: 𝗋^⊤, 𝖶°, 𝖸, 𝖸_∘, π, 𝗋̄, 𝗌̄, 𝗋_𝖶, Θ_𝖶, Ω_𝖶 | v27 (R1-GREEN-1 v2) |
| s5.C.tw.exist.apt.orth.label.shared.instcommringhallmonoid | New local letters: 𝖶₁, 𝖶₂, 𝖶′, in₂, in′, π_𝖶, 𝗋_𝖶, 𝗊₁₂, j₁, j₂, 𝖸, Ψ | v27 (R1-GREEN-1 v2) |
| s5.C.tw.exist.apt.orth.label.shared.hallblockaveragesimclassof | New local letters: Bt, bA_Ψ, sk_𝗆, Hom, 𝖻, 𝗑, 𝗒, 𝖿₁, 𝖿₂, cs₁, cs₂, 𝖽₁, 𝖽₂, 𝗋₁, 𝗋₂, Ψ, Ψ′ (ri_𝗆 and N_𝗆 as in s5.C.tw.exist.apt.orth.label.ortho.eval) | v27 (R1-GREEN-1 v2) |
| s5.C.tw.exist.apt.orth.label.shared.hallrankinnermuleqsumskew | New local letters: 𝗇, 𝗂, 𝗃, GL, 𝗁_{𝗃,𝗂}, 𝒬, 𝒬_𝗂, Λ, cat, 𝖶₀, 𝖹, α_𝖶, β_𝖶, 𝗁_𝖶, 𝗁, S₀, 𝒟_𝗂, 𝗀′, par, 𝗍_𝗌, 𝗌, 𝗌̄, π₀, qc, ic, 𝖺′, 𝖻′, 𝗑′, Ψ₃ | v27 (R1-GREEN-1 v2) |
| s5.C.tw.exist.apt.orth.label.shared.hallrankinnermuleqrankinnerskew | New local letters: 𝖽, 𝗇, 𝗂, 𝗃, Ψ₁, Ψ₂, Ψ₃ | v27 (R1-GREEN-1 v2) |
| s5.C.tw.exist.denom.op.shared.tupleidemorthogonal | New local letters: 𝗇, Ix, 𝗒, 𝗒₀, 𝔽_𝗒, GP, Jg, el, el′, ⊗el, te, pc, pc′, 𝗌, 𝗍, 𝗍′ | v27 (R1-GREEN-1 v2) |
| s5.C.tw.exist.line.inner.kernel.shared.dotproductschurjetmulvec | New letters, local: Pl, tb_τ, ex, ex!, va, P_ex, Ps (the power series, Lean's F), Ps_ex, jt, R, SJ, ra, ca, scp, I, I′, S_{i′i}, Ds, Q, kf, kf_o, o, o₀, Tf, Tf₀ (α, β, λ, D, T, k, F, cf and sc are avoided as fixed or reserved in the section; 𝖼, n, n′, τ, h are as in the Schur matrix node) | v27 (R1-THETA-1-1 v2) |
| s5.C.vol.ratio.factor.chain.gram.shared.thetakernelliftomegaleft | New letters, local: X∘ (a normed space here; the Banach space of grid.lib.hom is a special case), TK, ω, θ, q₁, q₂, Φ⋆, Φ′⋆, Φ″, Φ⋆₁, Φ⋆₂, g′, h′, J′, x′, pt, y^pt, Ig, p, q | v27 (R1-THETA-1-1 v2) |
| s5.A.size.sum.classes.equiv.transl | New letters, local: G_f, Γ, K, V, fn, tf, Stab, 𝗎, 𝖺, 𝗎′, 𝖻, 𝗀′, 𝗀₁, 𝗀₂, 𝖻₁, 𝖻₂, 𝗇, 𝗇′, Og, Og′, Γ_Og(g), μ_cl, g_cl, cl, fu, CI_K, CS, τ, τ′, Ma, Ma′, 𝟏 (\mathbf 1) | v27 (R1-THETA-1-1 v2) |
| s5.A.seesaw.defs.exact.eval.shared.spaceisunitj | The letters em, 𝖺, Df, 𝗎, v_0, c are local | v27 (R1-THETA-1-2 v2) |
| s5.A.seesaw.defs.exact.eval.shared.spacesplitting | The letters fk, fl, fi, 𝗇, 𝗇_0, 𝗉 are local to this node and to the target splitting below | v27 (R1-THETA-1-2 v2) |
| s5.A.seesaw.defs.exact.eval.shared.spacesplittinghomtarget | The letters Spl, Spl^tg_{V′} are local; V′ is Lean's T (the letter T is reserved on the page) | v27 (R1-THETA-1-2 v2) |
| s5.A.seesaw.defs.exact.eval.shared.spacesplittinghomtarget.gram | The letters Nt, Mt, Jh, Jh_0, fk′, fl′, fi′, Ra, Rb, Sa, Sb, 𝖺_1 to 𝖺_4 are local to this node; V′ is Lean's T | v27 (R1-THETA-1-2 v2) |
| s5.B.fill.moment.trace.off.shared.gradingc | new letters: X, s, N_gr, c_gr and the script Q are those of s5.A.seesaw.defs, s_V that of s5.defs.unitary | v27 (R1-THETA-1-4 v2) |
| s5.A.seesaw.unfold.cut.shared.gradinginclxmembesselgroup | The letters i, i′ (indices) and u are local | v27 (R1-THETA-1-4 v2) |
| s5.A.seesaw.unfold.cut.shared.gradingmembesselgroupiffsubone | The letters lb, i, i′ are local | v27 (R1-THETA-1-4 v2) |
| s5.A.seesaw.unfold.cut.shared.gradingsndmembesselfin | The letters p, h′, i, i′ are local; x, x_∞, x_f are the point of V and its components, as in s5 | v27 (R1-THETA-1-4 v2) |
| s5.C.tw.exist.lifts.line.hecke.sum.cos.ker | New letters (local): n, K′, 𝗒, 𝗒′, 𝗒″, i″, z, z′, eo, eo′, u, 𝔪_w, cg | v27 (R1-THETA-1-6 v2) |
| s5.C.tw.exist.lifts.line.hecke.sum.cos.rep | New letters (local): n, K′, j, sx, sx_V, dm, dm_V, ē, lm, u, ai, 𝗒 | v27 (R1-THETA-1-6 v2) |
| s5.C.tw.exist.denom.op.ribet.shared.autcharfrobvalue | New letters (local): μ, n, sp (as in s5.defs.twist.exist.split), spc_{μ,n}, ϖ̃_w, Fv_w, ie | v27 (R1-THETA-1-6 v2) |
| s5.C.vol.rows.inj.data.desc.shared.lvalueprodint | New letters, local: Pl (also local in s5.shared.ishcparamhcparameter), iz, iz⁺, LQ | v27 (R1-RALLIS-1 v3) |
| s5.C.vol.rows.crude.period.facts.shared.ishcparamparamscorrespondiff | New letters, local: E∘, Tp, Nn, Nn′, cn, ea, eb, ec, lf, ew, In, NI (in the definition), dw_τ, dw′_τ, Hl_τ, Hl′_τ, g∘, Ia, Ib, i′, i∘, q, cv, (H), (LW), (G1), (G2), (R), (C), (Ma), (Mb); cp, cp′, std as in s5.defs.theta.datum.defs, with the same meaning | v27 (R1-THETA-2-1 v1) |
| s5.C.vol.rows.crude.period.facts.shared.ishcparamparamscorrespondiff.onto | New letters, local: In, NI, fu, Hv, ps, i∘ | v27 (R1-THETA-2-1 v1) |
| s5.C.tw.exist.denom.op.ribet.shared.hasheckepolyatofmemeigenformsat | New local letters: Hp_w, eg′, Ef_w, Inc, φ′, sz; the letters 𝖠, 𝗌, 𝖷, 𝖷′, π, π′, y, L of s5.C.tw.exist.shared.mapheckesplit only in its instantiation; eg_i in its role of s5.C.tw.exist.rowgood.def; the letters of the child as there | v27 (R1-GAL-2-1 v2) |
| s5.C.tw.exist.denom.op.ribet.shared.hasheckepolyatofmemeigenformsat.forms | New local letters: Fun, 𝖥, 𝖥′, 𝖺, 𝖺′, 𝖺″, St, 𝗀, 𝗀′, 𝗉, 𝗊, 𝗋 (matrix indices), 𝖬, sz, Af_V, ρ_V, ϝ_∞, ϝ_f, ϝ_{∞,v}; (c, e), I, 𝒲, ϝ and ρ in their roles of s5.defs.forms | v27 (R1-GAL-2-1 v2) |
| s5.C.tw.exist.denom.gram.val (closed in place) | New letters (local): ex, ex₀ (exponent vectors), kf_ex(Lf) (coefficients), supp(Lf), 𝔪_vp, 𝔽_vp, rdn, 𝓕^{≠0}, cm, wc_ex, Nf, Nf̄ (the reduction), Pv, yv, and the tags (val.1) to (val.3) | v27 (R1-CM-1 v2) |
| s5.B.fill.mass.fdeg.inv (closed in place) | New letters (local): sy, Kc, kc, mt (as in the measure node), gz, wv, Lf, Cu, wt, Mx, tz, Pp, pm, dn_tz, mm_wt, Lw, mr, cq, bd_gx, gx, xg, Ix, kx, fk, uz, vz; the fixed letters K, k, c, g, m, μ, Λ, κ of the registry are not used | v27 (R1-DS-1 v3) |
| s5.C.tw.exist.rowgood.eigen.split (closed in place) | New letters (local): [y], ζ₃, i₄, cj (the conjugation, called c in s5.defs.field.cm), σ_w, Fx, ib, Θ_w, Ψ_w, u, u₁, u₂, z, y, y′ | v27 (R1-GAL-1-1 v2) |
| s5.C.tw.exist.finite.tame.class.ray.cl (closed in place) | New letters (local): Fr, ct_w, eo, dvs, px, nf_w, an, bd, xo, xe, xq, mk, fa, fb, ce, z, z′; Uo as in the parent node (the same set) | v27 (R1-NT-1-1 v2) |
| s4.exist.primes.disc (closed in place) | New letters (local): r_∘ (not the rank r of the data), ae, Kb, Ch, ec (a character mod M²), cv_ec, ρ_ec, ρ′_ec, Dg_ec, δ_ec, cv_pr, ρ_pr, Tb, δ_Tb, mq, ũ, tk, bq, cs_j, y_j, cs, ug, u, q, wc, Dk, z; the tags (d1) to (d3) are local; 1_{q′} for the principal character | v27 (R1-NT-1-1 v2) |
| s5.C.tw.exist.denom.op.ribet.cp.lat (closed in place) | New local letters: Vc, bv_j, Cm (a matrix), Ma, Mb (matrices) with entries Ma_{ij}, ic, jc (indices), Fs, Pa, fm_{(i,h)}, h, Sm, zv_j, sr_j, h_j, (A), (B), ρ^♭, Rg_{ij}, Ds_{ij}, Ds, σ, y, y', xv, Cs(Fs), Fs_{ij}, Fs₀, Hs, Fs₁, inj, g' | v27 (R1-NT-1-2 v3) |
| s5.C.tw.exist.line.green.lib.cusp.mu (closed in place) | New local letters: iv, 𝖽, 𝗋, 𝖶, in | v27 (R1-GREEN-1 v2) |
| s5.A.projsize.coef.central.label (closed in place) | no new letters recorded in the note (see the fragment report) | v27 (R1-GREEN-1 v2) |
| s5.A.size.sum.classes.equiv (closed in place) | New letters, local: 𝔾₁, 𝔾₂, Γ₁, K, I₁, I₂, Φ′, F′, h′, fn, Stab, ig_{h′}, lt, 𝗎, 𝗀′ (𝖺, 𝖺′, Φ, F, Rt, j as in the statement) | v27 (R1-THETA-1-1 v2) |
| s5.A.defs.chain.kernel.level.cont (closed in place) | The letters cmp_v, cmp_f, mat, gk, hk, Mo, u, 𝗆, g_∞, Ci, of, iv, i_1, i_2, j_1, j_2, 𝗎, F are local to this node | v27 (R1-THETA-1-2 v2) |
| s5.C.tw.exist.line.theta.ups.name.res (closed in place) | The letters i, i′ (entry indices) and o (elements of 𝒪_E) are local | v27 (R1-THETA-1-4 v2) |
| s5.C.tw.exist.lifts.line.hecke.sum.cos (closed in place) | New letters (local): n (the index set of G_f, as in the library), K′, Cs_{w,i}, Cs^*, S_i, bt⁺, bt⁻, 𝗈, h_𝗈, h, 𝗄, 𝗄_1, 𝗒, V′, cv, qm, oe, oe′, gx | v27 (R1-THETA-1-6 v2) |
| s5.C.tw.exist.lifts.line.hecke.sph.det (closed in place) | New letters (local): n, s, u, 𝗄, 𝗄_u, 𝔢, 𝔶, 𝔶̃, dz, 𝔷, 𝔷̃, χ′ | v27 (R1-THETA-1-6 v2) |

## Recorded local reuses (v27 build)

| symbol | uses | decision |
|---|---|---|
| `F, g` | global in s5.defs.forms (a form F on G_f and the element g of the group); local in s5.C.tw in s5.C.tw.exist.lifts.adj.desc.shared.spaceisautomorphicconj and s5.C.tw.exist.shared.spaceisautomorphicratmul (R1-QUOT-2-1) | local reuses with the meaning of s5.defs.forms (CLASH flags of R1-QUOT-2-1, accepted by its check; coordinator: record in s5.C.tw) |
| `G'` | the letter of the anchored stages node, in R1-QUOT-1-1 | kept (CLASH flag answered in the report, accepted by the check) |
| `\mathrm{cn}_\tau` | s5.C.vol.rows.crude.period.facts.shared.ishcparamparamscorrespondiff (R1-THETA-2-1) | kept: the same meaning as in s5.C.shared.sumdiagramweighteqboxes (CLASH flag accepted by the check) |
| `\mathrm{cyc}` | s5.C.tw.exist.denom.op.ribet.shared.existsinertiacycchareq and children (R1-SHA-1) | kept: the cyclotomic character of the page (CLASH flag accepted by the check) |
| `x` | the point of V and its components x_∞, x_f, in s5.A.seesaw.unfold.cut.shared (R1-THETA-1-4) | kept: the meaning of s5.defs.unitary, as in s5.A.seesaw.unfold.bessel (CLASH flag accepted by the check) |
| `g, \mathcal O, \mathrm{nl}_{\mathcal O}` | s5.C.tw.exist.denom.op.ribet.cp.lat and children, s5.C.tw.exist.twist.shared.coeffringnormlengthmono (R1-NT-1-2) | kept: each answered in the report (CLASH flags accepted by the check) |
| `J` | the matrix of U(J) in s5.B.col.idx.sys.exist.fun.shared.measureballnetopofispropermap (R1-DS-1) | the meaning of s5.defs.unitary, not the level J_j of s5.defs.theta (lint advisory answered in the report) |

## s1 (10 symbols)

| symbol | R | tier | meaning | defining node | scope | uses |
|---|---|---|---|---|---|---|
| `\chi` |  | generic | a Dirichlet character mod N | s1.thm | s1 | 1 |
| `\zeta` |  | generic | the Riemann zeta function | s1.thm | s1 | 1 |
| `N` |  | fixed | the modulus N of a Dirichlet character (Theorem 1.1) | s1.thm | s1 | 1 |
| `s` |  | generic | the complex variable of L(s, chi) | s1.thm | s1 | 1 |
| `\chi_K` |  | fixed | the Legendre symbol mod d, chi_K(n) = (n/d) | def.lambda | shared | 1 |
| `\lambda_M` |  | generic | weighted von Mangoldt function lambda_M(n) = Lambda(n)(1 - chi_K(n)) on n = 1 mod M | def.lambda | shared | 1 |
| `d` |  | fixed | the fixed prime d = 7 mod 8 (parameter) | def.lambda | shared | 1 |
| `K` |  | fixed | the field K = Q(sqrt(-d)); in Section 5 also K_0, K(w,H), K_col for levels | def.lambda | shared | 1 |
| `R_M` |  | generic | the remainder R_M(x) of the weighted count | def.R | shared | 1 |
| `s` |  | generic | context: …operatorname{Re}s>1$, continued to $\mathbb C$ (with a simple pole at $s=1$ when $\chi$ is principal). We write $\tilde L(s,\chi)=L(s,\chi)$ when… | def.L | shared | 1 |

## s2 (30 symbols)

| symbol | R | tier | meaning | defining node | scope | uses |
|---|---|---|---|---|---|---|
| `\chi` |  | generic | context: …ith $d\equiv7\pmod8$, prime to $M$, $K=\mathbb Q(\sqrt{-d})$, and let $\chi=\xi^\ast\chi_K$, the character $n\mapsto\xi^\ast(n)\chi_K(n)$ mod $M^\a... | s2.jutila.twist | s2 | 8 |
| `\chi_K` |  | generic | context: …$ (empty product). For an odd prime $n$ it is the Legendre symbol, so $\chi_K(a)=\left(\frac ad\right)$ in this notation. We use from Mathlib (F1):... | s2.jutila.defs | s2 | 10 |
| `\ell` |  | generic | context: …**Lemma 2.1.7 (the constant is real).** *$\ell(1)$ is a real number. Consequently $G(1)=\ell(1)-c_M=0$.*… | s2.polar.real | s2 | 6 |
| `\mathcal{F}_c` |  | fixed | context: …- for a bounded $c$ and real $t>0$, the *theta series* is $\mathcal F_c(t)=\sum_{n\ge1}c(n)\,\mathsf g(nt)$ (absolutely convergent, by [[Lemma 2.3.... | s2.jutila.defs | s2 | 5 |
| `\mathcal{G}` |  | fixed | context: …- the *gamma factor* is $\mathcal G(z)=\mathcal M\mathsf g(z)$ for $\operatorname{Re}z>0$ (it exists by [[Lemma 2.3.3\|s2.jutila.mell… | s2.jutila.defs | s2 | 5 |
| `\mathcal{I}` |  | fixed | context: …- for a bounded $c$ and real $r\ge0$, the *tail integral* is $\mathcal I(c,r)=\int_r^\infty\|\mathcal F_c(t)\|\,t^{-1/2}\,dt$, the integral of a no... | s2.jutila.defs | s2 | 6 |
| `\mathrm{gs}` |  | fixed | context: …aracter).** *Let $\chi$ be a primitive character mod $q\ge1$, and put $\operatorname{gs}(\chi)=\sum_{a=0}^{q-1}\chi(a)e^{2\pi ia/q}$ (the Gauss sum... | s2.jutila.theta.gauss | s2 | 3 |
| `\mathsf{g}` |  | fixed | context: …- $\mathsf g(x)=x^{\mathsf p}e^{-\pi x^2}$ for real $x$ (the dependence on $\mathsf p$ is not shown);… | s2.jutila.defs | s2 | 7 |
| `\Psi` |  | fixed | context: …**Claim 4 (continuation of the equality).** *$\Psi$ is meromorphic at every point of $\mathbb C$. For every $\rho\in H_a$… | s2.landau.cont | s2 | 10 |
| `c` |  | generic | context: …gers with $\|c(m)\|\le1$, $c(-m)=(-1)^{\mathsf p}c(m)$ for all $m$, and $c(0)=0$, and let $u>0$. If the series $\sum_{m\in\mathbb Z}c(m)\,\mathsf g... | s2.jutila.theta.fold | s2 | 15 |
| `g` |  | generic | context: …aim 7b (a removable singularity at $a$).** *Suppose $a>\beta$. Define $g(a)=0$ and $g(s)=(s-a)\Psi(s)$ for $s\ne a$. There is $\varepsilon>0$ such t… | s2.landau.gt.ball | s2 | 3 |
| `K` |  | generic | context: …rime to $M$). Let $d$ be a prime with $d\equiv7\pmod8$, prime to $M$, $K=\mathbb Q(\sqrt{-d})$, and let $\chi=\xi^\ast\chi_K$, the character $n\map... | s2.jutila.twist | s2 | 15 |
| `k` | **R** | generic | context: …rho)^kg(s)$ on $B$; and $k$ is determined by $f$ and $\rho$. We write $k=\operatorname{ord}_\rho f$, the order of vanishing of $f$ at $\rho$. Moreo... | s2.polar.order | s2 | 8 |
| `p` |  | generic | context: …, $1$ if $a$ is a nonzero square mod $p$, and $-1$ otherwise, and for $p=2$ it is $1$ if $a$ is odd and $0$ if $a$ is even; $\left(\frac a1\right… | s2.jutila.defs | s2 | 7 |
| `t` |  | generic | context: …transform* is $\mathcal Mf(z)=\int_0^\infty f(t)\,t^{z-1}\,dt$; here $t^{z-1}=e^{(z-1)\log t}$ and $\|t^{z-1}\|=t^{\operatorname{Re}z-1}$ for $t>0$;… | s2.jutila.defs | s2 | 12 |
| `\chi_K` |  | fixed | the Legendre symbol mod d, chi_K(n) = (n/d) | def.lambda | shared | 10 |
| `\Lambda` |  | generic | von Mangoldt's function (Section 5: Lambda_j the theta lift integral) | def.lambda | shared | 4 |
| `\lambda_M` |  | generic | weighted von Mangoldt function lambda_M(n) = Lambda(n)(1 - chi_K(n)) on n = 1 mod M | def.lambda | shared | 1 |
| `\mathrm{res}` |  | fixed | context: …ame{Re}s>0$ is simple, with residue $\mathrm{res}(\rho)$; by 4 and 5, $\mathrm{res}(1)=0$.… | def.polar | shared | 8 |
| `\Phi` |  | generic | context: …3. there is a meromorphic function $\Phi$ on $\mathbb C$ with $\Phi(s)=\int_0^\infty \mathcal E(v)e^{(1-s)v}\,dv$ for $\operatorname{Re}s>2$;… | def.polar | shared | 8 |
| `\xi` | **R** | fixed | Dirichlet characters [reserved] | Step 18 worker brief | paper | 8 |
| `c_M` |  | generic | the constant c_M of the remainder | def.R | shared | 5 |
| `D` | **R** | fixed | the dimension of the space of rows [reserved] | Step 18 worker brief | paper | 9 |
| `d` |  | fixed | the fixed prime d = 7 mod 8 (parameter) | def.lambda | shared | 23 |
| `K` |  | fixed | the field K = Q(sqrt(-d)); in Section 5 also K_0, K(w,H), K_col for levels | def.lambda | shared | 15 |
| `k` | **R** | fixed | the rank k = r + 1 - m [reserved] | Step 18 worker brief | paper | 8 |
| `n` |  | generic | context: …da(n)$. Concretely, for $n\equiv1$ mod $M$: $\lambda_M(n)=2\log p$ if $n=p^j$ with $(p/d)=-1$ and $j$ odd; $\lambda_M(n)=\log d$ if $n$ is a power… | def.lambda | shared | 24 |
| `R_M` |  | generic | the remainder R_M(x) of the weighted count | def.R | shared | 2 |
| `s` |  | generic | context: …operatorname{Re}s>1$, continued to $\mathbb C$ (with a simple pole at $s=1$ when $\chi$ is principal). We write $\tilde L(s,\chi)=L(s,\chi)$ when… | def.L | shared | 25 |
| `T` | **R** | fixed | subsets of the finite group G (sans G); T_w the residue characters, T_1..T_j the copies (blocks) of {0..t-1} in Y_j [reserved] | Step 18 worker brief | paper | 1 |

## s3 (7 symbols)

| symbol | R | tier | meaning | defining node | scope | uses |
|---|---|---|---|---|---|---|
| `\chi` |  | generic | context: …$\chi$ mod $q$ ($q\ge1$) is a map $\chi:\mathbb Z/q\to\mathbb C$ with $\chi(1)=1$, $\chi(ab)=\chi(a)\chi(b)$, $\chi(a)\ne0$ for units $a$, and $\ch... | s3.sym.conv | s3 | 5 |
| `\Gamma_\chi` |  | fixed | context: …\dots\}$ (Mathlib, Gammaℝ_eq_zero_iff). The gamma factor of $\chi$ is $\Gamma_\chi(s)=\Gamma_{\mathbb R}(s)$ if $\chi$ is even and $\Gamma_\chi(s)=... | s3.sym.conv | s3 | 3 |
| `L` |  | generic | context: …**Proof of Corollary 1.2.** (a) Let $L(s,\chi)=0$ with $0<\operatorname{Re}s<1$. By Theorem 1.1, $\operatorname{Re}s\le… | s3.cor | s3 | 4 |
| `N_0` |  | fixed | context: …*Change of modulus.* Let $N_0=18480\,q$ and let $\chi'$ be the character mod $N_0$ induced by $\chi$. Then $L… | s3.grh | s3 | 3 |
| `d` |  | fixed | the fixed prime d = 7 mod 8 (parameter) | def.lambda | shared | 3 |
| `n` |  | generic | context: …da(n)$. Concretely, for $n\equiv1$ mod $M$: $\lambda_M(n)=2\log p$ if $n=p^j$ with $(p/d)=-1$ and $j$ odd; $\lambda_M(n)=\log d$ if $n$ is a power… | def.lambda | shared | 4 |
| `s` |  | generic | context: …operatorname{Re}s>1$, continued to $\mathbb C$ (with a simple pole at $s=1$ when $\chi$ is principal). We write $\tilde L(s,\chi)=L(s,\chi)$ when… | def.L | shared | 5 |

## s4 (100 symbols)

| symbol | R | tier | meaning | defining node | scope | uses |
|---|---|---|---|---|---|---|
| `\eta` |  | generic | context: …with $2^j\le e^{\ell/2}<2^{j+1}$ and $3^q\le e^{5\ell}<3^{q+1}$. Put $\eta=22(j+1)$ and $c'=\lfloor\log_3\eta\rfloor+5$. Then:*… | s4.exist.ints | s4 | 21 |
| `\Lambda` |  | generic | context: …mma 4.1.8.2 (the series over non-primes).** *For integers $n\ge1$ let $\Lambda^\flat(n)=\Lambda(n)$ if $n$ is not prime and $\Lambda^\flat(n)=0$ if... | s4.exist.primes.np | s4 | 6 |
| `\omega` |  | generic | context: …4.2.3a1 (the Gauss sum).** *Let $p$ be a prime with $p\equiv3\pmod4$, $\omega=e^{2\pi i/p}$, and $\mathrm{gsm}=\sum_{t=1}^{p-1}\bigl(\frac tp\bigr)... | s4.remeq.ident.irr.gauss | s4 | 7 |
| `A` |  | generic | context: …**Lemma 4.1.5.2 (digits and orders).** *Let $D,n\ge1$, $A(u)=\sum_{l=1}^nu_lD^{l-1}$, and let $h$ be an element of a group with finite order $o\ge ... | s4.exist.behrend.digits | s4 | 14 |
| `b` |  | generic | context: …as in [[Lemma 4.1.2\|s4.exist.ints]], $M_\omega=(N_0d)^{\eta+6}$, and $b=e^{W^6}$. There are primes $g_0\ne g_1$ with $M_\omega^2\mid g_i-1$, $g_i\... | s4.exist.gprimes | s4 | 12 |
| `c'` |  | fixed | context: …ll/2}<2^{j+1}$ and $3^q\le e^{5\ell}<3^{q+1}$. Put $\eta=22(j+1)$ and $c'=\lfloor\log_3\eta\rfloor+5$. Then:*… | s4.exist.ints | s4 | 10 |
| `c_0` |  | fixed | context: …**Lemma 4.1.4.1.1 (the integers of $K$).** *Let $c_0=(1+\sqrt{-d})/2$. Every element of $\mathcal O_K$ is $n+n'c_0$ for integers $n,n'$, an… | s4.exist.gprimes.split.ring | s4 | 3 |
| `E` |  | generic | context: …log_3\eta\rfloor+5$ ($c'=5$ if $\eta=0$), $N_1=3^{c'}2^{\eta}N_0$ and $E=K(\zeta_{N_1})$ be formed from it. The infinite places of $E$ form a finit... | s4.remeq.ident | s4 | 18 |
| `M_\omega` |  | fixed | context: …$\eta\ge0$, $c'=\lfloor\log_3\eta\rfloor+5$, $N_1=3^{c'}2^\eta N_0$, $M_\omega=(N_0d)^{\eta+6}$, and assume [[the places form a group\|s4.remeq.ide... | s4.exist.classes | s4 | 5 |
| `N_1` |  | fixed | context: …nd divisibility).** *Let $\eta\ge0$, $c'=\lfloor\log_3\eta\rfloor+5$, $N_1=3^{c'}2^\eta N_0$, $M_\omega=(N_0d)^{\eta+6}$, and assume [[the places f... | s4.exist.classes | s4 | 18 |
| `P` |  | generic | context: …e [[polar\|def.polar]] with constant $C$ and transform $\Phi$, and let $P=\{s:\operatorname{Re}s>2\}$. For every integer $k\ge0$ and every $s\in P$... | s4.window.diff | s4 | 5 |
| `X` |  | generic | context: …, [[Lemma 4.2.5\|s4.remeq.places]], and $\log b=x^\varepsilon>0$). Put $X=\#\mathrm{tops}/\#\mathrm{thick}$. Then $0\le X\le\log b=x^{\varepsilon}\... | s4.proof | s4 | 14 |
| `\chi_K` |  | fixed | the Legendre symbol mod d, chi_K(n) = (n/d) | def.lambda | shared | 10 |
| `\chi_K` |  | generic | context: …elf otherwise (those terms vanish anyway: every prime $p\mid N_1$ has $\chi_K(p)=1$ (every such $p$ divides $(d+1)/4$: since $d\equiv N_0/2-1\pmod{... | s4.data | s4.data | 10 |
| `\chi_fin` |  | generic | context: …hi_{\mathrm{fin}}$ the character of the finite ideles of the library: $\chi_{\mathrm{fin}}(x)=\chi_{\mathrm{spl}}(x)\,\|x\|^{-1/2}$, where $x$ is e... | s4.data.c0.scale | s4.data | 2 |
| `\ell` |  | generic | context: …or several variables). For $g\in\mathbb C[\![X]\!]$ and a linear form $\ell=\sum_yc_yz_y$ in finitely many variables, $g(\ell)$ is the power series... | s4.data.c0.cm | s4.data | 12 |
| `\eta` |  | generic | the exponent eta of the data (Section 5 poincare: also the frame element) | s4.data | s4.data | 21 |
| `\gamma` | **R** | fixed | Euler's constant [reserved] | Step 18 worker brief | paper | 5 |
| `\iota` | **R** | fixed | the isomorphism Phi = (Z/N_1)^x of s4.data; in Section 5 reserved for C = Qbar_l | s4.data | s4.data | 0 |
| `\jmath` | **R** | fixed | context: …\mathcal W_f(V)$ as in the statement of the constant of the jets. Let $\jmath\in E$ and $c_0\in E$ be the elements of the Weil data of $E$ (with $\... | s4.data.c0.inner | s4.data | 1 |
| `\jmath` | **R** | fixed | places of C above l, ring homomorphisms C -> C_l (the index) [reserved] | Step 18 worker brief | paper | 1 |
| `\kappa` | **R** | fixed | the rational number of Theorem A [reserved] | Step 18 worker brief | paper | 3 |
| `\Lambda` |  | generic | von Mangoldt's function (Section 5: Lambda_j the theta lift integral) | def.lambda | shared | 6 |
| `\lambda_M` |  | generic | weighted von Mangoldt function lambda_M(n) = Lambda(n)(1 - chi_K(n)) on n = 1 mod M | def.lambda | shared | 2 |
| `\mathcal{B}` | **R** | fixed | the budget B = f a (log b)^3 | s4.data | s4.data | 3 |
| `\mathcal{B}` | **R** | fixed | the budget B = f a (log b)^3 [reserved] | Step 18 worker brief | paper | 3 |
| `\mathcal{W}_f` |  | generic | context: …rational vectors of $V$ to those of that space); and the finite part $\mathcal W_f(V)$ is the span of the translates of $e_V$ under the finite Heis... | s4.data.c0 | s4.data | 4 |
| `\mathrm{Ask}` |  | fixed | Ask_y(tau), the weighted prime sum | s4.data | s4.data | 3 |
| `\mathrm{Ask}_y` |  | fixed | context: …$$\mathrm{Ask}_y(\tau)=\sum_{\nu=1}^{a}\Lambda(\nu)\bigl(1-\chi_K(\nu)\bigr)\max\Bigl(\frac y\nu-w(-\nu\cdot\tau),\,0\Bigr),\qquad \mathrm{Ask}(\ta... | s4.data | s4.data | 1 |
| `\mathrm{cl}` |  | generic | cl_{m'}(sigma), the class of iota(sigma) mod m' | s4.data | s4.data | 1 |
| `\mathrm{cl}_N_0` |  | generic | context: …efined from the data.* The *tops* are the infinite places $\tau$ with $\mathrm{cl}_{N_0}(\tau)=1$; their number is $\#\mathrm{tops}=3^{c'}2^\eta$ (... | s4.data | s4.data | 7 |
| `\mathrm{cl}_m'` |  | generic | context: …isor $m'$ of $N_1$ that divides $N_03^{c'}$, every thick $\sigma$ has $\mathrm{cl}_{m'}(\sigma)=-1$;… | s4.data | s4.data | 3 |
| `\mathrm{e}_f` |  | fixed | context: …- *Characters.* For $u\in\mathbb A_f(E)$, $\mathrm e_f(u)=\psi_f(\jmath\alpha\bar\alpha u)$. For $x,y\in\mathbb A_f(E)^I$, $\langle y\|x\rangle=\su... | s4.data.c0.inner | s4.data | 3 |
| `\mathrm{fin}` |  | fixed | context: …- *Finite Heisenberg operators.* For $y\in\mathbb A_f(E)^I$, $\mathrm{fin}(y)=\mathrm{sc}(y)\,\varrho_V([y])$; $\mathcal W_f(V)$ is the span of the... | s4.data.c0.inner | s4.data | 4 |
| `\mathrm{Lat}` |  | fixed | context: …*CM lattice for $d$* is a datum $\mathscr Z$ consisting of a lattice $\mathrm{Lat}(\mathscr Z)=\mathbb Zo_1+\mathbb Zo_2\subset\mathbb C$, with $o_... | s4.data.c0.cm | s4.data | 6 |
| `\mathrm{mainAsk}` |  | fixed | mainAsk = a(log a - 1 - c_CS - bar w) | s4.data | s4.data | 3 |
| `\mathrm{per}` |  | fixed | context: …_0/u_0$, $r_0=\sqrt{2\pi/\sqrt d}>0$ (so $\|r_0\|^2=2\pi/\sqrt d$), and $\mathrm{per}=s_1r_0/\Omega_0$, the scale of the derivatives of the stateme... | s4.data.c0.scale | s4.data | 2 |
| `\mathrm{rem}` |  | fixed | rem = sum over tops of (Ask(tau) - mainAsk) | s4.data | s4.data | 4 |
| `\mathrm{sc}` |  | fixed | context: …\mathbb A_f(E)^I$, $\langle y\|x\rangle=\sum_{i\in I}\bar y_ix_i$, and $\mathrm{sc}(y)=\mathrm e_f\bigl(c_0\cdot\tfrac12\langle y\|y\rangle\bigr)$.… | s4.data.c0.inner | s4.data | 2 |
| `\mathrm{sgn}` |  | fixed | context: …scr Z}(z)$ for $l\in\mathrm{Lat}(\mathscr Z)$, $z\in\mathbb C$, where $\mathrm{sgn}(l)=1$ if $l/2\in\mathrm{Lat}(\mathscr Z)$ and $\mathrm{sgn}(l)=... | s4.data.c0.cm | s4.data | 2 |
| `\mathrm{sg}_\mathscr{Z}` |  | fixed | context: …- *Sigma and theta functions.* $\mathrm{sg}_{\mathscr Z}$ is the sigma function chosen by the library: an entire, odd function… | s4.data.c0.cm | s4.data | 3 |
| `\mathrm{Tay}` |  | fixed | context: …- *Taylor series.* For an entire function $G$, $\mathrm{Tay}(G)=\sum_{j\ge0}\frac{G^{(j)}(0)}{j!}X^j\in\mathbb C[\![X]\!]$. For a ring homomorphism... | s4.data.c0.cm | s4.data | 4 |
| `\mathrm{th}_\mathscr{Z}` |  | fixed | context: …mathscr Z)$ and $\mathrm{sgn}(l)=-1$ otherwise. The theta function is $\mathrm{th}_{\mathscr Z}(z)=U_{\mathrm{tq}}\mathrm{sg}_{\mathscr Z}(z)/U_{\m... | s4.data.c0.cm | s4.data | 6 |
| `\mathrm{tops}` |  | fixed | the tops: infinite places tau with cl_{N_0}(tau) = 1 | s4.data | s4.data | 12 |
| `\mathrm{tq}` |  | fixed | context: …independent over $\mathbb R$ (a period pair), and two complex numbers $\mathrm{tq}=\mathrm{tq}(\mathscr Z)$ and $a_1=a_1(\mathscr Z)$, such that, w... | s4.data.c0.cm | s4.data | 3 |
| `\mathrm{vac}` |  | fixed | context: …nents $x_{i,w}$ at the infinite places $w$ and finite part $x_{i,f}$: $\mathrm{vac}(x)=\exp\bigl(-\sum_i\sum_w\pi\operatorname{Im}(\Phi_w(\jmath))\... | s4.data.c0.inner | s4.data | 3 |
| `\mathscr{Z}` |  | fixed | context: …conjugate lattice\|s4.data.c0.conj]]), and the *conjugate lattice* is $\mathscr Z^\sigma=\mathscr Z[\sigma(a_1(\mathscr Z))]$.… | s4.data.c0.cm | s4.data | 9 |
| `\mathscr{Z}_0` |  | fixed | context: …- *The curve.* $\mathscr Z_0$ is a CM lattice for $d$ and $\Omega_0$ a nonzero complex number, chos… | s4.data.c0.cm | s4.data | 3 |
| `\Phi` |  | generic | the group of infinite places of E; Phi_v the CM type embeddings (s5.defs.field) | s4.data | s4.data | 13 |
| `\Phi` |  | generic | context: …3. there is a meromorphic function $\Phi$ on $\mathbb C$ with $\Phi(s)=\int_0^\infty \mathcal E(v)e^{(1-s)v}\,dv$ for $\operatorname{Re}s>2$;… | def.polar | shared | 13 |
| `\phi` |  | generic | phi = cl_{2^{eta+1}} (three-term condition) | s4.data | s4.data | 3 |
| `\pi_G` |  | fixed | algebraic integer of K with pi_G conj(pi_G) = g_0 g_1 (Section 5: pi_g) | s4.data | s4.data | 4 |
| `\psi_f` |  | generic | context: …y_i$ in the commutative ring $\mathbb A_f(E)$, the character value is $\psi_f(\jmath\alpha\bar\alpha\,c_0\tfrac12\langle y\|y\rangle)=\mathrm{sc}(y... | s4.data.c0.inner | s4.data | 2 |
| `\sigma` |  | generic | an infinite place of E (sigma, tau, rho thick places); Aut C in Section 5 | s4.data | s4.data | 17 |
| `\tau` |  | generic | an infinite place of E (a top) | s4.data | s4.data | 15 |
| `\upsilon` |  | generic | primitive N_0-th roots of unity | s4.data | s4.data | 2 |
| `\xi` | **R** | fixed | Dirichlet characters [reserved] | Step 18 worker brief | paper | 5 |
| `\zeta_N_1` |  | fixed | a primitive N_1-th root of unity | s4.data | s4.data | 5 |
| `A` |  | generic | context: …- *Area and hermitian form.* $A(\mathscr Z)=\|\operatorname{Im}(\bar o_1o_2)\|>0$, and $H(l,z)=\frac{\pi}{A(\mathscr Z)}\,z\,\bar l$ for $l,z\in\ma... | s4.data.c0.cm | s4.data | 14 |
| `a` |  | fixed | the least multiple of N_1 that is >= xb | s4.data | s4.data | 18 |
| `a_1` |  | fixed | context: …r), and two complex numbers $\mathrm{tq}=\mathrm{tq}(\mathscr Z)$ and $a_1=a_1(\mathscr Z)$, such that, with $\wp$ the Weierstrass function and $g_... | s4.data.c0.cm | s4.data | 4 |
| `b` |  | fixed | the scale b = e^{log b} of the admissible data | s4.data | s4.data | 12 |
| `C_0` |  | fixed | the constant of the jets (s4.data.c0) | s4.data | s4.data | 3 |
| `c` |  | fixed | the constant c = C_0 + (2d+6) + N_0 + \|c_CS\| + ... ; in Section 5 also labels c, c_x and column letters | s4.data | s4.data | 13 |
| `c'` |  | fixed | c' = floor(log_3 eta) + 5 | s4.data | s4.data | 10 |
| `c_CS` |  | fixed | c_CS = gamma - Re L'/L(1, chi_K) | s4.data | s4.data | 8 |
| `c_M` |  | generic | the constant c_M of the remainder | def.R | shared | 2 |
| `D` | **R** | fixed | the dimension of the space of rows [reserved] | Step 18 worker brief | paper | 4 |
| `d` |  | fixed | the fixed prime d = 7 mod 8 (parameter) | def.lambda | shared | 38 |
| `E` |  | fixed | the field E = K(zeta_{N_1}) | s4.data | s4.data | 18 |
| `e` |  | generic | context: …ts $0$ and finite part $(\alpha y_i)_i$, so the exponential factor is $e^0=1$, the condition reads $y_i\in\widehat{\mathcal O}_E$ for every $i$, an… | s4.data.c0.inner | s4.data | 29 |
| `f` |  | fixed | the number of infinite places of E | s4.data | s4.data | 21 |
| `g_0` |  | fixed | the prime g_0 of the data | s4.data | s4.data | 4 |
| `g_1` |  | fixed | the prime g_1 of the data | s4.data | s4.data | 4 |
| `g_i` |  | fixed | the primes g_0, g_1 of the data | s4.data | s4.data | 3 |
| `H` |  | generic | context: …mitian form.* $A(\mathscr Z)=\|\operatorname{Im}(\bar o_1o_2)\|>0$, and $H(l,z)=\frac{\pi}{A(\mathscr Z)}\,z\,\bar l$ for $l,z\in\mathbb C$.… | s4.data.c0.cm | s4.data | 7 |
| `i` |  | generic | context: …10. *congruence:* $g_i\equiv1\pmod{N_1d}$ for $i=0,1$;… | s4.data | s4.data | 20 |
| `K` |  | fixed | the field K = Q(sqrt(-d)); in Section 5 also K_0, K(w,H), K_col for levels | def.lambda | shared | 27 |
| `k` | **R** | fixed | the rank k = r + 1 - m | s4.data | s4.data | 15 |
| `k` | **R** | fixed | the rank k = r + 1 - m [reserved] | Step 18 worker brief | paper | 15 |
| `M_\omega` |  | fixed | M_omega = (N_0 d)^{eta+6} | s4.data | s4.data | 5 |
| `m` |  | fixed | the number of theta lifts, m = 2^{j+1}, sqrt x <= m <= 2 sqrt x | s4.data | s4.data | 7 |
| `m'` |  | fixed | context: …\mathrm{tops}$ ([[Lemma 4.2.5\|s4.remeq.places]]). By condition 7 with $m'=N_03^{c'}$, every thick place has class $-1$ modulo $N_03^{c'}$. The ran... | s4.data | s4.data | 3 |
| `N_0` |  | fixed | the parameter N_0 (Theorem 3.1) | s4.data | s4.data | 20 |
| `N_1` |  | fixed | N_1 = 3^{c'} 2^eta N_0 | s4.data | s4.data | 18 |
| `n` |  | generic | context: …da(n)$. Concretely, for $n\equiv1$ mod $M$: $\lambda_M(n)=2\log p$ if $n=p^j$ with $(p/d)=-1$ and $j$ odd; $\lambda_M(n)=\log d$ if $n$ is a power… | def.lambda | shared | 29 |
| `n` |  | generic | context: …$V$ be a standard hermitian space over $E$ with basis indexed by $I$, $n=\#I$, and $\mathcal S(V)$, $e_V$, $\varrho_V$, $\theta_V$, $[\,\cdot\,]$,… | s4.data.c0.inner | s4.data | 29 |
| `P_0` |  | fixed | the cyclotomic polynomial of order N_0 | s4.data | s4.data | 2 |
| `p` |  | generic | context: …e $p\mid N_0$, as $2$ and $3$ divide $18480$, which divides $N_0$; if $p=2$, $p\mid N_0/8$ as $N_0/8$ is even, and if $p$ is odd, $p\mid N_0=8\cd… | s4.data | s4.data | 21 |
| `R_M` |  | generic | the remainder R_M(x) of the weighted count | def.R | shared | 1 |
| `r` |  | fixed | the rank r of the data, r = 3^{q+1}, x^5 <= r <= 3x^5 | s4.data | s4.data | 11 |
| `r_0` |  | fixed | context: …or $\mathscr Z_0$ in [[Chowla–Selberg\|s4.data.c0.cs]]. $s_1=s_0/u_0$, $r_0=\sqrt{2\pi/\sqrt d}>0$ (so $\|r_0\|^2=2\pi/\sqrt d$), and $\mathrm{per}... | s4.data.c0.scale | s4.data | 3 |
| `s` |  | generic | context: …operatorname{Re}s>1$, continued to $\mathbb C$ (with a simple pole at $s=1$ when $\chi$ is principal). We write $\tilde L(s,\chi)=L(s,\chi)$ when… | def.L | shared | 13 |
| `s_1` |  | generic | context: …y the library for $\mathscr Z_0$ in [[Chowla–Selberg\|s4.data.c0.cs]]. $s_1=s_0/u_0$, $r_0=\sqrt{2\pi/\sqrt d}>0$ (so $\|r_0\|^2=2\pi/\sqrt d$), an... | s4.data.c0.scale | s4.data | 5 |
| `T` | **R** | fixed | subsets of the finite group G (sans G); T_w the residue characters, T_1..T_j the copies (blocks) of {0..t-1} in Y_j [reserved] | Step 18 worker brief | paper | 4 |
| `V` |  | generic | context: …data inner product, the vacuum function and vacuum expansions.** Let $V$ be a standard hermitian space over $E$ with basis indexed by $I$, $n=… | s4.data.c0.inner | s4.data | 6 |
| `v` |  | generic | context: …- *Finite images.* For a finite set $I$ and $v=(v_i)_{i\in I}\in E^I$, $v^\natural=(\alpha^{-1}v_i)_{i\in I}\in\mathbb A_f(E)^I$.… | s4.data.c0.frames | s4.data | 21 |
| `w` |  | generic | the nominal weight w(sigma) = a/x or a/x_1; in Section 5 also finite places w | s4.data | s4.data | 12 |
| `x` |  | fixed | the scale x = e^{log x} of the admissible data | s4.data | s4.data | 27 |
| `x_1` |  | fixed | the scale x_1 = e^{log x_1} of the admissible data | s4.data | s4.data | 7 |

## s5 (288 symbols)

| symbol | R | tier | meaning | defining node | scope | uses |
|---|---|---|---|---|---|---|
| `\delta` |  | generic | context: …**Proof of Theorem 4.4.** Let $y_1,\dots,y_n$ and $\delta$ be as in Lemma 5.1, recall $D>0$ (Theorem B) and $\mathcal L=fa(\log… | s5.proof | s5 | 21 |
| `\lambda_v` |  | fixed | context: …_v:\mathbb N\to\mathbb N$ and $e_v\in\mathbb Z$. For $0\le p<N_n$ put $\lambda_v(p)=\sum_{p<h<N_n}\mathsf c_v(h)$ (the weight of the diagram $\math... | s5.shared.ishcparamhcparameter | s5 | 5 |
| `\mathrm{cn}` |  | fixed | context: ….** *Let $n,n'$ be finite index sets, $\mathrm{Tp}$ a finite set, and $\mathrm{cn}=(\mathrm{cn}_\tau)_{\tau\in\mathrm{Tp}}$ a family of functions $... | s5.shared.sumdiagramweighteqboxes | s5 | 4 |
| `\mathrm{dv}_1` |  | fixed | context: …*(i) $\zeta,\mathrm{dv}\in\mathcal O_E$, and $\mathrm{dv}\,\mathrm{dv}_1=N_1$ for some $\mathrm{dv}_1\in\mathcal O_E$; in particular $\mathrm{dv}\n… | s5.shared.differentgeneral | s5 | 4 |
| `\mathrm{ek}` |  | fixed | context: …is continuous; (2) $\mathrm{ek}$ is integrable for $\mathrm{vm}$; (3) $\mathrm{ek}(\mathrm{gq}^{-1})=\overline{\mathrm{ek}(\mathrm{gq})}$ for every... | s5.shared.isidempotentkernel | s5 | 2 |
| `\mathrm{gb}` |  | fixed | context: …thbb Z$. Assume that for every $\tau\in\mathrm{Tp}$, $l_\tau$ has gap $\mathrm{gb}$ for the signs $s$ (as in (a) of [[the definitions for the Besse... | s5.shared.existsishcparamofhasgap | s5 | 3 |
| `\mathrm{Gp}` |  | fixed | context: …**Idempotent kernels.** Let $\mathrm{Gp}$ be a group with a topology and a measure space structure (a $\sigma$-… | s5.shared.isidempotentkernel | s5 | 5 |
| `\mathrm{gp}` |  | fixed | context: …l_\tau:n\to\mathbb Z$. Assume (hc) for every $\tau$, $l_\tau$ has gap $\mathrm{gp}$ for the signs $s$ (as in (a) of [[the definitions of the system... | s5.shared.existsishcparamofle | s5 | 13 |
| `\mathrm{Nn}` |  | fixed | context: …$ a family of functions $\mathrm{cn}_\tau:\mathbb N\to\mathbb N$. Put $\mathrm{Nn}=\#n$ and $\mathrm{Nn}'=\#n'$, and for $\tau\in\mathrm{Tp}$ and $... | s5.shared.sumdiagramweighteqboxes | s5 | 9 |
| `\mathrm{ord}_w` |  | fixed | context: …$\varpi_w\in E_w$: an element with $v_w(\varpi_w)=\exp(-1)$, that is $\mathrm{ord}_w(\varpi_w)=1$ in the notation of (a) of [[the integers of a com... | s5.shared.heckecharatunif | s5 | 26 |
| `\mathrm{St}` |  | fixed | context: …is taken to be $0$ when infinitely many of its terms are nonzero. Let $\mathrm{St}(\mathrm{fn})=\{\mathsf v\in\mathsf H:\mathrm{fn}(\mathsf u\maths... | s5.shared.classintegraleqofle | s5 | 11 |
| `\mathrm{TK}` |  | fixed | context: …**Lemma (lifts of forms commute with right translation).** *Let $\mathrm{TK}=(\omega,\theta)$ be a theta kernel for hermitian spaces with a point $... | s5.shared.formrepformlift | s5 | 11 |
| `\mathsf{c}` |  | fixed | context: …i}$ and $n'=(n'_\tau)_{\tau\in\Phi}$ families of finite row sets, and $\mathsf c=(\mathsf c_\tau(h))_{\tau\in\Phi,\,h\in\mathbb N}$ natural numbers... | s5.shared.refl | s5 | 151 |
| `\mathsf{e}` |  | fixed | context: …in the sense of [[the coefficient lemma\|s5.A.projsize.coef]]: writing $\mathsf e(\mathfrak t)$ for the coefficient of $\mathfrak t\in\mathsf J$ in... | s5.shared.ischar | s5 | 13 |
| `\zeta` |  | generic | context: …ta\ge0$ be an integer, with $N_1=3^{c'}2^{\eta}N_0$, $E=K(\zeta)$ and $\zeta=\zeta_{N_1}$ formed from it as in [[the places as a group\|s4.remeq.id... | s5.shared.differentgeneral | s5 | 21 |
| `E` |  | generic | context: …nent).** *Let $\eta\ge0$ be an integer, with $N_1=3^{c'}2^{\eta}N_0$, $E=K(\zeta)$ and $\zeta=\zeta_{N_1}$ formed from it as in [[the places as a g... | s5.shared.differentgeneral | s5 | 342 |
| `e'` |  | generic | context: …he pair theta kernel\|s5.C.vol.rows.crude.grid.lib.hom]]); let $e$ and $e'$ be functions on $G_\infty(s)$ and $G_\infty(s')$, and $\Phi_\star\in… | s5.shared.formrepformlift | s5 | 41 |
| `F` |  | generic | context: …_{N_1}$ its derivative, $\mathrm{dv}=\mathrm{cyc}'_{N_1}(\zeta)$, and $F=\mathbb Q(\zeta)\subseteq E$. Then:*… | s5.shared.differentgeneral | s5 | 165 |
| `K'` |  | fixed | context: …thsf q\mathsf u\in K'\}$, and let the* class sum *of $\mathrm{fn}$ at $K'$ be*… | s5.shared.classintegraleqofle | s5 | 25 |
| `l` |  | generic | context: …$\mathrm{ew}:\mathrm{Tp}\to\mathbb Z$, $\mathrm{gp}\in\mathbb R$, and $l=(l_\tau)_{\tau\in\mathrm{Tp}}$ functions $l_\tau:n\to\mathbb Z$. Assume (h... | s5.shared.existsishcparamofle | s5 | 118 |
| `n` |  | generic | context: …ter with a lower bound comes from a weight).** *Let $\mathrm{Tp}$ and $n$ be finite index sets, $\mathrm{Nn}=\#n$, $s:n\to\{\pm1\}$ signs, $\ma… | s5.shared.existsishcparamofle | s5 | 367 |
| `n'` |  | fixed | context: …are reflexive.** *Let $\Phi$ be a set, $n=(n_\tau)_{\tau\in\Phi}$ and $n'=(n'_\tau)_{\tau\in\Phi}$ families of finite row sets, and $\mathsf c=(\ma... | s5.shared.refl | s5 | 67 |
| `v_w` |  | generic | context: …E$ the library fixes a uniformizer $\varpi_w\in E_w$: an element with $v_w(\varpi_w)=\exp(-1)$, that is $\mathrm{ord}_w(\varpi_w)=1$ in the notatio... | s5.shared.heckecharatunif | s5 | 8 |
| `\beta` |  | fixed | beta(sigma) = b_1 (thick) or b_2 (s5.C.tw.fit (b): also a real denominator bound) | s5.defs.weights | s5.defs | 52 |
| `\chi_H` |  | generic | context: …chi_H$ from $\mathbb A^\times$ to $\{z\in\mathbb C:\|z\|=1\}$ such that $\chi_H(x)=1$ for every $x\in\mathbb A^\times$ that is the image $((\Phi_v(... | s5.defs.twist.exist.shared.heckechar | s5.defs | 2 |
| `\chi_K` |  | fixed | the Legendre symbol mod d, chi_K(n) = (n/d) | def.lambda | shared | 10 |
| `\chi_K` |  | generic | context: …elf otherwise (those terms vanish anyway: every prime $p\mid N_1$ has $\chi_K(p)=1$ (every such $p$ divides $(d+1)/4$: since $d\equiv N_0/2-1\pmod{... | s4.data | s4.data | 10 |
| `\chi_\vartheta` |  | fixed | the character of the last stage | s5.defs.theta | s5.defs | 8 |
| `\delta` |  | generic | the index bound delta (index at most delta); delta_l its parts | s5.defs | s5.defs | 21 |
| `\delta_\ell` |  | generic | the function l -> delta_l of the index | s5.defs | s5.defs | 4 |
| `\ell` |  | generic | a prime l (index; Theorem C); in s5.scale, l = log b | s5.defs | s5.defs | 150 |
| `\ell` |  | generic | context: …or several variables). For $g\in\mathbb C[\![X]\!]$ and a linear form $\ell=\sum_yc_yz_y$ in finitely many variables, $g(\ell)$ is the power series... | s4.data.c0.cm | s4.data | 150 |
| `\eta` |  | generic | the exponent eta of the data (Section 5 poincare: also the frame element) | s4.data | s4.data | 40 |
| `\Gamma_V` |  | generic | the rational points of the hermitian space V | s5.defs.unitary | s5.defs | 22 |
| `\gamma` | **R** | fixed | Euler's constant [reserved] | Step 18 worker brief | paper | 3 |
| `\iota` | **R** | fixed | the isomorphism Phi = (Z/N_1)^x of s4.data; in Section 5 reserved for C = Qbar_l | s4.data | s4.data | 53 |
| `\iota` | **R** | fixed | isomorphisms C = Qbar_l (Theorem C) [reserved] | Step 18 worker brief | paper | 53 |
| `\jmath` | **R** | fixed | context: …\mathcal W_f(V)$ as in the statement of the constant of the jets. Let $\jmath\in E$ and $c_0\in E$ be the elements of the Weil data of $E$ (with $\... | s4.data.c0.inner | s4.data | 49 |
| `\jmath` | **R** | fixed | context: …\tau$ is applied to each entry of the $w_\tau$-component of $g^{-1}$, $\jmath(\xi)=(\jmath(\xi_b))_b$, and $\mathcal W_{\mathsf c,e}$ is that of [[... | s5.defs.integral | s5.defs | 49 |
| `\jmath` | **R** | fixed | places of C above l, ring homomorphisms C -> C_l (the index) [reserved] | Step 18 worker brief | paper | 49 |
| `\kappa` | **R** | fixed | the rational number of Theorem A [reserved] | Step 18 worker brief | paper | 6 |
| `\Lambda` |  | generic | von Mangoldt's function (Section 5: Lambda_j the theta lift integral) | def.lambda | shared | 35 |
| `\Lambda_j` |  | fixed | the theta lift integral | s5.defs.theta | s5.defs | 7 |
| `\lambda` |  | fixed | lambda = m (1/f) sum log w(v) + (m-1) log(g rd_E / 2pi) - (15/2) log b | s5.defs.level | s5.defs | 30 |
| `\mathbb{A}` |  | generic | the adeles of E (A_f the finite adeles) | s5.defs.field | s5.defs | 60 |
| `\mathbb{A}_f` |  | generic | the finite adeles of E | s5.defs.field | s5.defs | 71 |
| `\mathbb{C}_\ell` |  | generic | the completion of an algebraic closure of Q_l | s5.defs.field | s5.defs | 36 |
| `\mathbf{e}` | **R** | fixed | the good idempotent e^good | s5.defs.chosen | s5.defs | 43 |
| `\mathbf{e}` | **R** | fixed | the good idempotent e^good (bold e; also e^triv) [reserved] | Step 18 worker brief | paper | 43 |
| `\mathcal{B}` | **R** | fixed | the budget B = f a (log b)^3 | s4.data | s4.data | 14 |
| `\mathcal{B}` | **R** | fixed | the budget B = f a (log b)^3 [reserved] | Step 18 worker brief | paper | 14 |
| `\mathcal{C}` |  | fixed | context: …m,\mathsf c^Y)$, its level $K$ is $K(w,H_\vartheta)$, its classes are $\mathcal C=\Gamma\backslash G_f/K$ with $\Gamma$ the image of $U_{n_0}(E)$).... | s5.defs.norm | s5.defs | 11 |
| `\mathcal{L}` | **R** | fixed | the unit of error L = log b * B = f a (log b)^4 | s5.defs | s5.defs | 9 |
| `\mathcal{L}` | **R** | fixed | the unit of error L = log b * B = f a (log b)^4 [reserved] | Step 18 worker brief | paper | 9 |
| `\mathcal{O}_E` |  | fixed | the ring of integers of E | s5.defs.field | s5.defs | 101 |
| `\mathcal{O}_\jmath` |  | fixed | the integers of jmath | s5.defs.integral | s5.defs | 9 |
| `\mathcal{O}_w` |  | generic | the ring of integers of E_w | s5.defs.field | s5.defs | 74 |
| `\mathcal{P}` |  | fixed | the Poincare series (only) | s5.defs.poincare | s5.defs | 22 |
| `\mathcal{S}_j` |  | fixed | the Schwartz-Bruhat space of Hom(Y_j, Y_{j+1}) | s5.defs.theta | s5.defs | 5 |
| `\mathcal{W}` |  | generic | W_{c,e}(g) = prod det(g_v)^{e_v} S_c(g), the Weyl module matrices | s5.defs.forms | s5.defs | 27 |
| `\mathcal{W}_\mathsf{c},e` |  | generic | context: …trices $g=(g_v)_v$, $g_v\in GL_n(R)$, over a commutative ring $R$ let $\mathcal W_{\mathsf c,e}(g)=\prod_v\det(g_v)^{e_v}\cdot S_{\mathsf c}(g)$, w... | s5.defs.forms | s5.defs | 47 |
| `\mathcal{W}_f` |  | generic | context: …rational vectors of $V$ to those of that space); and the finite part $\mathcal W_f(V)$ is the span of the translates of $e_V$ under the finite Heis... | s4.data.c0 | s4.data | 18 |
| `\mathcal{W}_f` |  | generic | context: …*The finite part and the vacuum datum.* The *finite part* $\mathcal W_f$ of $\mathcal S$ is the span of the vectors $\mathrm{FH}(x)\mathrm{vac… | s5.defs.theta.datum.defs | s5.defs | 18 |
| `\mathfrak{J}_\vartheta` |  | fixed | the algebraic form of the last stage | s5.defs.theta | s5.defs | 19 |
| `\mathfrak{m}` |  | fixed | context: ….* For $0\le j<m$: $\Upsilon_j=\mathrm{fn}_j\otimes \mathrm{vac}$ for $\mathfrak m=\mathfrak m_\vartheta$ (a modulus: [[the level ideals are moduli... | s5.defs.theta.datum.defs | s5.defs | 24 |
| `\mathfrak{m}_\vartheta` |  | fixed | the modulus of the twist | s5.defs.theta | s5.defs | 13 |
| `\mathfrak{s}` | **R** | fixed | elements of the finite group G | s5.defs.chosen | s5.defs | 51 |
| `\mathfrak{s}` | **R** | fixed | elements of the finite group G (sans G) [reserved] | Step 18 worker brief | paper | 51 |
| `\mathfrak{u}` |  | fixed | the splitting character restricted to U(1)(A) | s5.defs.twist | s5.defs | 41 |
| `\mathfrak{z}_w` |  | fixed | the norm-one central adele at w in Pi_N | s5.defs.columns | s5.defs | 8 |
| `\mathrm{Ask}` |  | fixed | Ask_y(tau), the weighted prime sum | s4.data | s4.data | 5 |
| `\mathrm{Ask}_y` |  | fixed | context: …$$\mathrm{Ask}_y(\tau)=\sum_{\nu=1}^{a}\Lambda(\nu)\bigl(1-\chi_K(\nu)\bigr)\max\Bigl(\frac y\nu-w(-\nu\cdot\tau),\,0\Bigr),\qquad \mathrm{Ask}(\ta... | s4.data | s4.data | 3 |
| `\mathrm{cl}` |  | generic | cl_{m'}(sigma), the class of iota(sigma) mod m' | s4.data | s4.data | 11 |
| `\mathrm{Col}` |  | fixed | the space of columns | s5.defs.columns | s5.defs | 20 |
| `\mathrm{covol}` |  | fixed | the covolume covol_sigma | s5.defs | s5.defs | 8 |
| `\mathrm{cp}` |  | fixed | context: …ver $\mathrm{sg}(i)\ne\mathrm{sg}(i')$. The *centered parameters* are $\mathrm{cp}(r)=\mathrm{pr}(r)-2\mathrm g_1+\#\mathrm{Cl}$ and, for the swap,... | s5.defs.theta.datum.defs | s5.defs | 3 |
| `\mathrm{cp}'` |  | fixed | context: …{cp}(r)=\mathrm{pr}(r)-2\mathrm g_1+\#\mathrm{Cl}$ and, for the swap, $\mathrm{cp}'(c)=\mathrm{pr}'(c)-2\mathrm g_2+\#\mathrm{Rw}$. A row $r$ and a... | s5.defs.theta.datum.defs | s5.defs | 3 |
| `\mathrm{FH}` |  | fixed | context: …the finite adelic vectors $x$, where $\mathrm{vac}$ is the vacuum and $\mathrm{FH}(x)=\psi_f\bigl(\tfrac12c_0\jmath_0\alpha\bar\alpha x^*x\bigr)\ma... | s5.defs.theta.datum.defs | s5.defs | 7 |
| `\mathrm{fin}` |  | fixed | context: …- *Finite Heisenberg operators.* For $y\in\mathbb A_f(E)^I$, $\mathrm{fin}(y)=\mathrm{sc}(y)\,\varrho_V([y])$; $\mathcal W_f(V)$ is the span of the... | s4.data.c0.inner | s4.data | 2 |
| `\mathrm{gauge}` |  | fixed | the gauge of a vector | s5.defs.integral | s5.defs | 5 |
| `\mathrm{gauge}_\jmath` |  | fixed | context: …$$\mathrm{gauge}_\jmath(g,\xi)=\max_{b\in I}\Bigl\|\Bigl(\mathcal W_{\mathsf c,e}\bigl((\hat\varepsilon_\tau((g^{-1})_{w_\tau}))_\tau\bigr)\,\jmath... | s5.defs.integral | s5.defs | 32 |
| `\mathrm{Gm}` |  | fixed | context: …rm{Gm}$ over $\mathbb A_f$ is *unimodular over $\hat{\mathcal O}$* if $\mathrm{Gm}^{\mathsf H}=\mathrm{Gm}$ and $\mathrm{Gm}\in GL_{Y_j}(\hat{\math... | s5.defs.theta.spaces.defs | s5.defs | 8 |
| `\mathrm{Gr}_j` |  | fixed | context: …*Graded Gram matrix.* $\mathrm{Gr}_j$ has entry $1$ at $(p,p)$ for $p\in X_j$; at a pair of string indices… | s5.defs.theta.spaces.defs | s5.defs | 5 |
| `\mathrm{gw}` |  | fixed | context: …nitions of the grids\|s5.C.vol.rows.crude.grid.lib]], with the weights $\mathrm{gw}(1,j,Y_j)=\lfloor\#Y_j/2\rfloor-w_{j+1}$ and $\mathrm{gw}(1,j,Y_... | s5.defs.theta | s5.defs | 6 |
| `\mathrm{ix}_j` |  | fixed | context: …, let $X_j=\{0,\dots,n_j-2\}\sqcup\{\ast\}$ ($n_j$ elements), and let $\mathrm{ix}_j:X_j\sqcup\{0,\dots,\mathsf l_j-1\}\to Y_j$ be the bijection fi... | s5.defs.theta.spaces.defs | s5.defs | 3 |
| `\mathrm{JH}` |  | fixed | context: …ic for the rows and for the columns. For data as in *Correspondence*, $\mathrm{JH}(\mathrm{wt},\mathrm{wt}';l,l';s,t)=\prod_\tau \mathrm{Po}_\tau$,... | s5.defs.theta.datum.defs | s5.defs | 3 |
| `\mathrm{lab}_j` |  | generic | context: …*Signs and parameters of $Y_j$.* For $i\in Y_j$ with $\mathrm{lab}_j(i)=a\in\{0,\dots,r-1\}$: the sign $s_j(i)$ is $-1$ if $a-k-j\ge0$ and $a-k-j$ ... | s5.defs.weights | s5.defs | 4 |
| `\mathrm{Lat}` |  | fixed | context: …*CM lattice for $d$* is a datum $\mathscr Z$ consisting of a lattice $\mathrm{Lat}(\mathscr Z)=\mathbb Zo_1+\mathbb Zo_2\subset\mathbb C$, with $o_... | s4.data.c0.cm | s4.data | 1 |
| `\mathrm{LF}` |  | generic | the level forms LF(P, H, chi; c, e) | s5.defs.forms | s5.defs | 7 |
| `\mathrm{lift}` |  | generic | the fixed lift of residues lift(s) in K_0 | s5.defs.unitary | s5.defs | 19 |
| `\mathrm{mainAsk}` |  | fixed | mainAsk = a(log a - 1 - c_CS - bar w) | s4.data | s4.data | 3 |
| `\mathrm{nm}_\mathfrak{m}` |  | fixed | context: …W_f$ is $\mathrm{nm}_{\mathfrak m}(\mathrm{fn})(\mathrm{vac})$, where $\mathrm{nm}_{\mathfrak m}(\mathrm{fn})=\sum_y\mathrm c(y)\,\mathrm{He}(\alph... | s5.defs.theta.datum.defs | s5.defs | 2 |
| `\mathrm{num}` |  | generic | the numbering num: R -> {0..r-1} | s5.defs.weights | s5.defs | 14 |
| `\mathrm{per}` |  | fixed | context: …_0/u_0$, $r_0=\sqrt{2\pi/\sqrt d}>0$ (so $\|r_0\|^2=2\pi/\sqrt d$), and $\mathrm{per}=s_1r_0/\Omega_0$, the scale of the derivatives of the stateme... | s4.data.c0.scale | s4.data | 6 |
| `\mathrm{Po}` |  | fixed | context: …*Joint harmonics.* $\mathrm{Po}$ is a *joint harmonic* for a Fock pair and $(\mathrm{pr},\mathrm{pr}')… | s5.defs.theta.datum.defs | s5.defs | 5 |
| `\mathrm{pr}` |  | fixed | context: …*Matching.* Let $\mathrm{pr}:\mathrm{Rw}\to\mathbb Z$, $\mathrm{pr}':\mathrm{Cl}\to\mathbb Z$. A vector $\mathrm{pr}$ on an… | s5.defs.theta.datum.defs | s5.defs | 6 |
| `\mathrm{rd}_E` |  | fixed | context: …L'}{L}(1,\chi_K)$ the constant of the [[admissible data\|s4.data]] and $\mathrm{rd}_E=\|\mathrm{disc}\,E\|^{1/[E:\mathbb Q]}$ the root discriminant... | s5.defs.omega | s5.defs | 12 |
| `\mathrm{red}` |  | generic | reduction mod w, red_w: K_0 -> GL_n(k_w) | s5.defs.unitary | s5.defs | 7 |
| `\mathrm{rem}` |  | fixed | rem = sum over tops of (Ask(tau) - mainAsk) | s4.data | s4.data | 6 |
| `\mathrm{rk}` |  | fixed | context: …mathrm{pr}$ on $\mathrm{Rw}$ with signs $\mathrm{sg}_\mathrm{Rw}$ let $\mathrm{rk}^{\mathrm{all}}(i)=\#\{i':\mathrm{pr}(i')<\mathrm{pr}(i)\}-\#\{i'... | s5.defs.theta.datum.defs | s5.defs | 9 |
| `\mathrm{scl}_j` |  | fixed | context: …il data), let $\pi_N$ also denote its principal finite idele, and let $\mathrm{scl}_j=(A_g/\bar A_g)^{\lceil(m-j)/2\rceil}$ (so $\mathrm{scl}_j\ove... | s5.defs.theta.spaces.defs | s5.defs | 2 |
| `\mathrm{sc}` |  | fixed | context: …\mathbb A_f(E)^I$, $\langle y\|x\rangle=\sum_{i\in I}\bar y_ix_i$, and $\mathrm{sc}(y)=\mathrm e_f\bigl(c_0\cdot\tfrac12\langle y\|y\rangle\bigr)$.… | s4.data.c0.inner | s4.data | 3 |
| `\mathrm{sgn}` |  | fixed | context: …scr Z}(z)$ for $l\in\mathrm{Lat}(\mathscr Z)$, $z\in\mathbb C$, where $\mathrm{sgn}(l)=1$ if $l/2\in\mathrm{Lat}(\mathscr Z)$ and $\mathrm{sgn}(l)=... | s4.data.c0.cm | s4.data | 7 |
| `\mathrm{std}` |  | fixed | context: …athrm g_2,\mathrm g_1)$, with the same variables. The *standard pair* $\mathrm{std}(\mathrm{sg}_\mathrm{Rw},\mathrm{sg}_\mathrm{Cl};\mathrm g,\math... | s5.defs.theta.datum.defs | s5.defs | 3 |
| `\mathrm{tops}` |  | fixed | the tops: infinite places tau with cl_{N_0}(tau) = 1 | s4.data | s4.data | 13 |
| `\mathrm{vac}` |  | fixed | context: …nents $x_{i,w}$ at the infinite places $w$ and finite part $x_{i,f}$: $\mathrm{vac}(x)=\exp\bigl(-\sum_i\sum_w\pi\operatorname{Im}(\Phi_w(\jmath))\... | s4.data.c0.inner | s4.data | 9 |
| `\mathrm{vac}` |  | fixed | context: …mathrm{FH}(x)\mathrm{vac}$, over the finite adelic vectors $x$, where $\mathrm{vac}$ is the vacuum and $\mathrm{FH}(x)=\psi_f\bigl(\tfrac12c_0\jmat... | s5.defs.theta.datum.defs | s5.defs | 9 |
| `\mathrm{wt}` |  | fixed | context: …nd $l'=(l'_\tau)_\tau$, $l'_\tau:n'\to\mathbb Z$, and integer weights $\mathrm{wt}=(\mathrm{wt}_\tau)_\tau$, $\mathrm{wt}'=(\mathrm{wt}'_\tau)_\tau... | s5.defs.theta.datum.defs | s5.defs | 18 |
| `\mathrm{wt}'` |  | fixed | context: …mathbb Z$, and integer weights $\mathrm{wt}=(\mathrm{wt}_\tau)_\tau$, $\mathrm{wt}'=(\mathrm{wt}'_\tau)_\tau$, the parameters $l,l'$ *correspond* f... | s5.defs.theta.datum.defs | s5.defs | 9 |
| `\mathrm{wt}'_\tau` |  | fixed | context: …on_j$ with $\mathrm{wt}_\tau=\lfloor\#Y_j/2\rfloor-w_{j+1}(\tau)$ and $\mathrm{wt}'_\tau=\lfloor\#Y_{j+1}/2\rfloor-w_{j+1}(\tau)$. This is the datu... | s5.defs.theta.datum.defs | s5.defs | 3 |
| `\mathrm{wt}_\tau` |  | fixed | context: …t},\mathrm{wt}';p_j,p_{j+1};s_j,s_{j+1})\bigr)\otimes\Upsilon_j$ with $\mathrm{wt}_\tau=\lfloor\#Y_j/2\rfloor-w_{j+1}(\tau)$ and $\mathrm{wt}'_\tau... | s5.defs.theta.datum.defs | s5.defs | 3 |
| `\mathsf{c}` |  | fixed | the column weight c_tau(h) | s5.defs.weights | s5.defs | 151 |
| `\mathsf{c}'` |  | fixed | c'(h), the auxiliary column weight of the last stage | s5.defs.weights | s5.defs | 13 |
| `\mathsf{f}` |  | generic | the indices f_1..f_varrho, f*_1..f*_varrho of R | s5.defs.weights | s5.defs | 15 |
| `\mathsf{G}` |  | fixed | the finite group G = prod_{x in C} GL_R(k_{w_x}) | s5.defs.chosen | s5.defs | 59 |
| `\mathsf{h}` |  | fixed | h = 2 h_2 | s5.defs.weights | s5.defs | 24 |
| `\mathsf{l}_j` |  | fixed | context: …**The graded matrices.** Fix $0\le j<m$, let $\mathsf l_j=2\varrho+1-j$, let $X_j=\{0,\dots,n_j-2\}\sqcup\{\ast\}$ ($n_j$ elements), and let… | s5.defs.theta.spaces.defs | s5.defs | 4 |
| `\mathsf{R}` |  | fixed | the index set of r elements | s5.defs.weights | s5.defs | 57 |
| `\mathsf{U}` |  | fixed | the cost of one direction | s5.defs | s5.defs | 12 |
| `\mu` |  | generic | automorphic characters of U(1) (mu_vartheta, mu^flat, mu^omega, mu^0_j) | s5.defs.twist | s5.defs | 35 |
| `\nu` |  | generic | nu_j the characters of the lifts | s5.defs.twist | s5.defs | 18 |
| `\nu_j` |  | fixed | nu_j(vartheta) = mu^0_j mu_vartheta^j, the character of lift j | s5.defs.twist | s5.defs | 4 |
| `\Omega` |  | fixed | the period Omega = e^{c_CS} 2 pi / rd_E | s5.defs.omega | s5.defs | 15 |
| `\omega` |  | generic | the residue characters omega_w (s5.pair.defs: a weight omega) | s5.defs.chosen | s5.defs | 97 |
| `\omega_j` |  | fixed | the theta kernel: the twisted Weil representation of (Y_j, Y_{j+1}) | s5.defs.theta | s5.defs | 14 |
| `\omega_w` |  | fixed | omega_w = T_w^{M_omega} (1 off the chosen places) | s5.defs.chosen | s5.defs | 9 |
| `\Phi` |  | generic | the group of infinite places of E; Phi_v the CM type embeddings (s5.defs.field) | s4.data | s4.data | 64 |
| `\Phi` |  | generic | context: …3. there is a meromorphic function $\Phi$ on $\mathbb C$ with $\Phi(s)=\int_0^\infty \mathcal E(v)e^{(1-s)v}\,dv$ for $\operatorname{Re}s>2$;… | def.polar | shared | 64 |
| `\Phi_j` |  | fixed | the datum Phi_j in S_j | s5.defs.theta | s5.defs | 14 |
| `\Phi_v` |  | generic | the fixed complex embedding of E inducing the infinite place v (CM type) | s5.defs.field | s5.defs | 45 |
| `\phi` |  | generic | phi = cl_{2^{eta+1}} (three-term condition) | s4.data | s4.data | 20 |
| `\Pi_N` |  | fixed | the set of finite places containing pi_N | s5.defs.level | s5.defs | 20 |
| `\pi` |  | generic | the action pi of G on principal forms | s5.defs.chosen | s5.defs | 79 |
| `\pi_G` |  | fixed | algebraic integer of K with pi_G conj(pi_G) = g_0 g_1 (Section 5: pi_g) | s4.data | s4.data | 2 |
| `\pi_N` |  | fixed | pi_N in O_E with pi_N conj(pi_N) = N | s5.defs.level | s5.defs | 25 |
| `\pi_g` |  | fixed | pi_g in O_K with pi_g conj(pi_g) = g_0 g_1 | s5.defs.chosen | s5.defs | 35 |
| `\psi` |  | generic | the tame part psi = (psi_w)_w of a character | s5.defs.twist | s5.defs | 88 |
| `\psi_f` |  | generic | context: …y_i$ in the commutative ring $\mathbb A_f(E)$, the character value is $\psi_f(\jmath\alpha\bar\alpha\,c_0\tfrac12\langle y\|y\rangle)=\mathrm{sc}(y... | s4.data.c0.inner | s4.data | 6 |
| `\psi_w` |  | generic | context: …ers $\psi_w$ of $k_w$, $\mu$ has *weight $e$ and tame part $\psi$* if $\psi_w=1$ for all but finitely many $w$ and $\mu(u)=\prod_vu_v^{e(v)}\prod_w... | s5.defs.twist | s5.defs | 22 |
| `\rho` |  | generic | right translation (rho(k)F)(g) = F(g(1,k)) | s5.defs.forms | s5.defs | 58 |
| `\sigma` |  | generic | an infinite place of E (sigma, tau, rho thick places); Aut C in Section 5 | s4.data | s4.data | 119 |
| `\tau` |  | generic | an infinite place of E (a top) | s4.data | s4.data | 109 |
| `\Theta` |  | fixed | Theta_vartheta, the chain of twisted theta lifts | s5.defs | s5.defs | 1 |
| `\Theta_\vartheta` |  | fixed | the composite of the chain of theta lifts twisted by vartheta | s5.defs | s5.defs | 9 |
| `\theta_j` |  | fixed | the theta functional of Hom(Y_j, Y_{j+1}) | s5.defs.theta | s5.defs | 13 |
| `\Upsilon_j` |  | fixed | the finite datum of lift j | s5.defs.theta | s5.defs | 12 |
| `\upsilon` |  | generic | primitive N_0-th roots of unity | s4.data | s4.data | 3 |
| `\varepsilon_\tau` |  | fixed | epsilon_tau: E -> C_l, x -> jmath(Phi_tau(bar x)) | s5.defs.integral | s5.defs | 7 |
| `\varphi` |  | generic | an algebraic form phi: G_f -> C^I | s5.defs.forms | s5.defs | 103 |
| `\varpi` |  | fixed | context: …**Unimodularity of the graded lattice.** *Let $0\le j<m$, let $A$ and $\varpi$ be units of $\mathbb A_f$ and $u$ an element of $\mathbb A_f$ with $u… | s5.defs.theta.spaces.unimod | s5.defs | 10 |
| `\varrho` |  | fixed | varrho = floor(m/2) - 1 (truncated) | s5.defs.weights | s5.defs | 45 |
| `\varsigma` |  | generic | the row parameter varsigma_tau(a) | s5.defs.weights | s5.defs | 19 |
| `\varsigma_\tau` |  | generic | context: …-j\ge0$ and $a-k-j$ is even, and $+1$ otherwise; the row parameter is $\varsigma_\tau(a)=\lfloor k/2\rfloor-1-a$ if $a+1<k$ and $\varsigma_\tau(a)=... | s5.defs.weights | s5.defs | 9 |
| `\vartheta` |  | generic | an m-fold twist (tame character) | s5.defs | s5.defs | 186 |
| `\Xi_c` |  | fixed | Green's class function of the label c | s5.defs.chosen | s5.defs | 10 |
| `\xi` | **R** | fixed | Dirichlet characters [reserved] | Step 18 worker brief | paper | 41 |
| `\zeta_N_1` |  | fixed | a primitive N_1-th root of unity | s4.data | s4.data | 7 |
| `A` |  | generic | context: …- *Area and hermitian form.* $A(\mathscr Z)=\|\operatorname{Im}(\bar o_1o_2)\|>0$, and $H(l,z)=\frac{\pi}{A(\mathscr Z)}\,z\,\bar l$ for $l,z\in\ma... | s4.data.c0.cm | s4.data | 110 |
| `A_g` |  | fixed | context: …*Graded lattice basis.* Let $A_g$ be the finite idele $\alpha/\pi_g$ of the statement (with $\pi_g$ the… | s5.defs.theta.spaces.defs | s5.defs | 6 |
| `a` |  | fixed | the least multiple of N_1 that is >= xb | s4.data | s4.data | 260 |
| `a` |  | generic | context: …c\in \mathrm{Cl}}A_{ac}B_{bc}+\mathrm g_1[a=b]$, $[a=b]$ being $1$ if $a=b$ and $0$ otherwise, with $\mathrm s_{ab}=1$ if $\mathrm{sg}_\mathrm{Rw… | s5.defs.theta.datum.defs | s5.defs | 260 |
| `a'_j` |  | fixed | context: …t $a_j=\nu_{j+1}(\vartheta)\,\mathfrak u^{\lfloor\#Y_j/2\rfloor}$ and $a'_j=\nu_{j+1}(\vartheta)\,\mathfrak u^{\lfloor\#Y_{j+1}/2\rfloor}$. The *th... | s5.defs.theta | s5.defs | 8 |
| `a_1` |  | fixed | context: …r), and two complex numbers $\mathrm{tq}=\mathrm{tq}(\mathscr Z)$ and $a_1=a_1(\mathscr Z)$, such that, with $\wp$ the Weierstrass function and $g_... | s4.data.c0.cm | s4.data | 8 |
| `a_j` |  | fixed | a_j = nu_{j+1}(vartheta) u^{floor(#Y_j/2)} | s5.defs.theta | s5.defs | 11 |
| `B_\mathfrak{s}` |  | fixed | kappa times the projected Poincare series | s5.defs.cN | s5.defs | 3 |
| `B_a` |  | fixed | the cut-off Bessel function | s5.defs.poincare | s5.defs | 8 |
| `b` |  | fixed | the scale b = e^{log b} of the admissible data | s4.data | s4.data | 221 |
| `b` |  | generic | context: …string indices $(b,c)$ the entry $1$ if $c=b'$ and $b\ne c$, $-N$ if $b=c=b'$, and $0$ otherwise; and $0$ between $X_j$ and the string.… | s5.defs.theta.spaces.defs | s5.defs | 221 |
| `b'` |  | fixed | context: …j=r+jt=\#Y_j$). Indices of $Y_j$ are written through $\mathrm{ix}_j$; $b'=\mathsf l_j-1-b$ for a string index $b$.… | s5.defs.theta.spaces.defs | s5.defs | 16 |
| `b_1` |  | fixed | the least multiple of N_1 that is >= a/x | s5.defs | s5.defs | 30 |
| `b_2` |  | fixed | the least multiple of N_1 that is >= a/x_1 | s5.defs | s5.defs | 15 |
| `C` |  | fixed | the set of chosen places (i, w) | s5.defs.chosen | s5.defs | 114 |
| `C_0` |  | fixed | the constant of the jets (s4.data.c0) | s4.data | s4.data | 5 |
| `c` |  | fixed | the constant c = C_0 + (2d+6) + N_0 + \|c_CS\| + ... ; in Section 5 also labels c, c_x and column letters | s4.data | s4.data | 196 |
| `c` |  | generic | context: …for $p\in X_j$; at a pair of string indices $(b,c)$ the entry $1$ if $c=b'$ and $b\ne c$, $-N$ if $b=c=b'$, and $0$ otherwise; and $0$ between $X… | s5.defs.theta.spaces.defs | s5.defs | 196 |
| `c'` |  | fixed | c' = floor(log_3 eta) + 5 | s4.data | s4.data | 51 |
| `c_CS` |  | fixed | c_CS = gamma - Re L'/L(1, chi_K) | s4.data | s4.data | 7 |
| `c_CS` |  | fixed | context: …$\Omega$.** $\Omega=e^{c_{\mathrm{CS}}}\cdot2\pi/\mathrm{rd}_E$, with $c_{\mathrm{CS}}=\gamma-\operatorname{Re}\frac{L'}{L}(1,\chi_K)$ the constant... | s5.defs.omega | s5.defs | 7 |
| `c_N` |  | fixed | the nonzero constant c_N of the seesaw identity | s5.defs.cN | s5.defs | 5 |
| `c_x` |  | fixed | the labels of a good family (c_x)_{x in C} | s5.defs.chosen | s5.defs | 15 |
| `D` | **R** | fixed | the dimension of the space of rows | s5.defs | s5.defs | 19 |
| `D` | **R** | fixed | the dimension of the space of rows [reserved] | Step 18 worker brief | paper | 19 |
| `d` |  | fixed | the fixed prime d = 7 mod 8 (parameter) | def.lambda | shared | 193 |
| `E` |  | fixed | the field E = K(zeta_{N_1}) | s4.data | s4.data | 342 |
| `E` |  | generic | context: …**The field and its places.** $E=K(\zeta_{N_1})$ is the field of the [[admissible data\|s4.data]]; it is a CM field, an… | s5.defs.field | s5.defs | 342 |
| `E_w` |  | generic | the completion of E at w | s5.defs.field | s5.defs | 53 |
| `e` |  | generic | e_j the determinant exponents; e a weight exponent (c, e); e_c label idempotents; e_V vacua | s5.defs.weights | s5.defs | 247 |
| `e` |  | generic | context: …ts $0$ and finite part $(\alpha y_i)_i$, so the exponential factor is $e^0=1$, the condition reads $y_i\in\widehat{\mathcal O}_E$ for every $i$, an… | s4.data.c0.inner | s4.data | 247 |
| `e_c` |  | fixed | the label idempotent of a label c | s5.defs.chosen | s5.defs | 21 |
| `e_c_x` |  | generic | context: …where $e_{c_x}(\mathfrak s_x)$ is the coefficient of $\mathfrak s_x$ in $e_{c_x}$.… | s5.defs.chosen | s5.defs | 9 |
| `e_j` |  | fixed | the determinant exponent of stage j | s5.defs.weights | s5.defs | 16 |
| `e_l` |  | generic | the discrete-series kernel product e_l | s5.defs.forms | s5.defs | 17 |
| `F` |  | generic | an automorphic form F: G -> C (generic letter for forms) | s5.defs.forms | s5.defs | 165 |
| `F_\varphi` |  | fixed | context: …iagram $\mathsf c_v$ in row $p$). For an algebraic form $\varphi$ put $F_\varphi(g)=(v^+)^*\,W\,\mathcal W_{\mathsf c,e}\bigl((\overline{(g_\infty^... | s5.defs.forms | s5.defs | 19 |
| `f` |  | fixed | the number of infinite places of E | s4.data | s4.data | 399 |
| `G` |  | fixed | G(s) = G_infty(s) x G_f; G = G(s) in s5.defs.forms | s5.defs.unitary | s5.defs | 277 |
| `G_\infty` |  | fixed | G_infty(s), the archimedean unitary group | s5.defs.unitary | s5.defs | 60 |
| `G_f` |  | fixed | G_f = U(1)(A_f), the finite unitary group | s5.defs.unitary | s5.defs | 231 |
| `g` |  | fixed | g = g_0 g_1 (the level of the rows) | s5.defs | s5.defs | 336 |
| `g_0` |  | fixed | the prime g_0 of the data | s4.data | s4.data | 54 |
| `g_1` |  | fixed | the prime g_1 of the data | s4.data | s4.data | 53 |
| `g_i` |  | fixed | the primes g_0, g_1 of the data | s4.data | s4.data | 22 |
| `g_x` |  | generic | context: …C\sqcup Q}GL_{Y_m}(k_{w_x})$ is the subgroup of families $(g_x)$ with $g_x=1$ for $x\in C$ and $g_x$ block upper triangular for the blocks $0,1,\do… | s5.defs.theta | s5.defs | 7 |
| `H` |  | generic | a subgroup H of prod GL_n(k_w) cutting out a level; H_vartheta the level of the last stage | s5.defs.forms | s5.defs | 76 |
| `H` |  | generic | context: …mitian form.* $A(\mathscr Z)=\|\operatorname{Im}(\bar o_1o_2)\|>0$, and $H(l,z)=\frac{\pi}{A(\mathscr Z)}\,z\,\bar l$ for $l,z\in\mathbb C$.… | s4.data.c0.cm | s4.data | 76 |
| `H_\vartheta` |  | fixed | the level of the last stage | s5.defs.theta | s5.defs | 13 |
| `h` |  | generic | context: …nite place $\tau$ and $h\in\mathbb N$, $\mathsf c_\tau(h)$ is: $a$ if $h=1$ and $\tau$ is a top, $0$ if $h=1$ and $\tau$ is not a top; otherwise… | s5.defs.weights | s5.defs | 247 |
| `h_2` |  | fixed | h_2 = r^8 | s5.defs | s5.defs | 36 |
| `h_c` |  | fixed | the class representative of c | s5.defs.poincare | s5.defs | 3 |
| `h_main` |  | fixed | the main amount h_main = m k U | s5.defs | s5.defs | 9 |
| `I` |  | generic | I = I(n, c), the Weyl indices | s5.defs.forms | s5.defs | 136 |
| `I_n` |  | generic | the standard definite space | s5.defs.unitary | s5.defs | 108 |
| `i` |  | generic | context: …10. *congruence:* $g_i\equiv1\pmod{N_1d}$ for $i=0,1$;… | s4.data | s4.data | 316 |
| `i_N` |  | fixed | i_N = c_N (inclusion of the ramified columns) | s5.defs.cN | s5.defs | 4 |
| `J_j` |  | fixed | the principal level on Y_j at P_vartheta | s5.defs.theta | s5.defs | 8 |
| `j` |  | generic | context: …r cases. The *determinant exponent* of stage $j$ is $e_j(\tau)=0$ for $j=0$ and $e_j(\tau)=\lfloor n_{j-1}/2\rfloor-w_j(\tau)\in\mathbb Z$ for $j… | s5.defs.weights | s5.defs | 297 |
| `K` |  | fixed | the field K = Q(sqrt(-d)); in Section 5 also K_0, K(w,H), K_col for levels | def.lambda | shared | 165 |
| `K` |  | generic | context: …group $H\subseteq\prod_iGL_n(k_{w_i})$, the *level cut out by $H$* is $K(w,H)=\{\mathsf k\in K_0:(\mathrm{red}_{w_i}\mathsf k)_i\in H\}$; for $H=\{... | s5.defs.unitary | s5.defs | 165 |
| `K_0` |  | fixed | K_0 = G_f cap GL_n(O-hat) | s5.defs.unitary | s5.defs | 151 |
| `K_col` |  | fixed | the column level | s5.defs.columns | s5.defs | 10 |
| `k` | **R** | fixed | the rank k = r + 1 - m | s4.data | s4.data | 100 |
| `k` | **R** | generic | context: …tegers and weights of the data.** For [[admissible data\|s4.data]] put $k=r+1-m$, $t=5r$, $h_2=r^8$, $\mathsf h=2h_2$, $n_j=k+j(t+1)$, $\varrho=\lf... | s5.defs.weights | s5.defs | 100 |
| `k` | **R** | fixed | the rank k = r + 1 - m [reserved] | Step 18 worker brief | paper | 100 |
| `k_w` |  | generic | the residue field O_w / w | s5.defs.field | s5.defs | 52 |
| `L_j` |  | fixed | lift j: L_{j+1}(F) = [K_0 : J_j] Lambda_j(F) | s5.defs.theta | s5.defs | 3 |
| `L_j+1` |  | fixed | context: …and *lift $j+1$* is $L_{j+1}(F)=[K_0:J_j]\cdot\Lambda_j(F)$, a form of type $p_{j+1}$ on $Y_{j+1}$ (by the same break).… | s5.defs.theta | s5.defs | 5 |
| `l` |  | fixed | a type family l = (l_v)_v of functions l_v: n -> Z (also the block index of chi_vartheta) | s5.defs.forms | s5.defs | 118 |
| `l'` |  | fixed | context: …, signs $t$), families $l=(l_\tau)_\tau$, $l_\tau:n\to\mathbb Z$, and $l'=(l'_\tau)_\tau$, $l'_\tau:n'\to\mathbb Z$, and integer weights $\mathrm{w... | s5.defs.theta.datum.defs | s5.defs | 13 |
| `l_v` |  | fixed | context: …njective, and for each $i\in n$ there is $p\in\{0,\dots,\#n-1\}$ with $l_v(i)=2(e_v+\lambda_v(p))+\#n-1-2p$, $\lambda_v(p)$ the weight of the diagr... | s5.defs.forms | s5.defs | 17 |
| `M_\omega` |  | fixed | M_omega = (N_0 d)^{eta+6} | s4.data | s4.data | 12 |
| `M_\omega` |  | fixed | context: …*Residue characters.* Let $M_\omega=(N_0d)^{\eta+6}$. For a chosen $w$ a character $T_w$ of $k_w^\times$ of order exactly… | s5.defs.chosen | s5.defs | 12 |
| `m` |  | fixed | the number of theta lifts, m = 2^{j+1}, sqrt x <= m <= 2 sqrt x | s4.data | s4.data | 243 |
| `m` |  | generic | context: …A *twist* is a tame character with $\psi_w\ne1$ for all $w\in Q$; an *$m$-fold twist* is a twist with $\psi_w^n\ne1$ for all $w\in Q$ and all $… | s5.defs.twist | s5.defs | 243 |
| `m'` |  | fixed | context: …\mathrm{tops}$ ([[Lemma 4.2.5\|s4.remeq.places]]). By condition 7 with $m'=N_03^{c'}$, every thick place has class $-1$ modulo $N_03^{c'}$. The ran... | s4.data | s4.data | 3 |
| `N` |  | fixed | the level prime N (N = 1 mod M_omega^2, lambda <= log N <= lambda + sqrt(log b)) | s5.defs.level | s5.defs | 115 |
| `N_0` |  | fixed | the parameter N_0 (Theorem 3.1) | s4.data | s4.data | 29 |
| `N_1` |  | fixed | N_1 = 3^{c'} 2^eta N_0 | s4.data | s4.data | 49 |
| `n` |  | generic | context: …da(n)$. Concretely, for $n\equiv1$ mod $M$: $\lambda_M(n)=2\log p$ if $n=p^j$ with $(p/d)=-1$ and $j$ odd; $\lambda_M(n)=\log d$ if $n$ is a power… | def.lambda | shared | 367 |
| `n` |  | generic | context: …$V$ be a standard hermitian space over $E$ with basis indexed by $I$, $n=\#I$, and $\mathcal S(V)$, $e_V$, $\varrho_V$, $\theta_V$, $[\,\cdot\,]$,… | s4.data.c0.inner | s4.data | 367 |
| `n` |  | generic | context: …**Hermitian spaces and unitary groups.** Let $n$ be a finite index set. For a commutative ring $R$ with involution and… | s5.defs.unitary | s5.defs | 367 |
| `n_0` |  | fixed | n_0 = #Y_m = r + mt | s5.defs.norm | s5.defs | 7 |
| `n_j` |  | fixed | n_j = k + j(t+1) | s5.defs.weights | s5.defs | 15 |
| `P` |  | generic | a system of places P | s5.defs.forms | s5.defs | 75 |
| `P_0` |  | fixed | the cyclotomic polynomial of order N_0 | s4.data | s4.data | 6 |
| `P_\vartheta` |  | fixed | the system of places of the twist | s5.defs.theta | s5.defs | 25 |
| `p` |  | generic | p_j the stage types (also primes p, pairs p of s5.C.tw.fit) | s5.defs.weights | s5.defs | 151 |
| `p` |  | generic | context: …e $p\mid N_0$, as $2$ and $3$ divide $18480$, which divides $N_0$; if $p=2$, $p\mid N_0/8$ as $N_0/8$ is even, and if $p$ is odd, $p\mid N_0=8\cd… | s4.data | s4.data | 151 |
| `p_j` |  | generic | the type p_j = (p_{j,tau}) of stage j | s5.defs.weights | s5.defs | 13 |
| `p_j,\tau` |  | generic | context: …if $a+1<k$ and $\varsigma_\tau(a)=h_2-w_{a+2-k}(\tau)$ otherwise; and $p_{j,\tau}(i)=2\varsigma_\tau(a)$. For $i$ with $\mathrm{lab}_j(i)=(l,b)$: $... | s5.defs.weights | s5.defs | 3 |
| `Q` |  | generic | the finite set of places of a tame character | s5.defs.twist | s5.defs | 83 |
| `q` |  | generic | context: …ng index $b$ and $q\in X_j$, $\mathrm{scl}_j(\bar\pi_N\pi_N)^{-1}$ if $q=\ast$ and $b=b'$ (only when $\mathsf l_j$ is odd), and $0$ otherwise; for s… | s5.defs.theta.spaces.defs | s5.defs | 68 |
| `q_w` |  | generic | the absolute norm #k_w of the finite place w | s5.defs.field | s5.defs | 46 |
| `r` |  | fixed | the rank r of the data, r = 3^{q+1}, x^5 <= r <= 3x^5 | s4.data | s4.data | 172 |
| `r_0` |  | fixed | context: …or $\mathscr Z_0$ in [[Chowla–Selberg\|s4.data.c0.cs]]. $s_1=s_0/u_0$, $r_0=\sqrt{2\pi/\sqrt d}>0$ (so $\|r_0\|^2=2\pi/\sqrt d$), and $\mathrm{per}... | s4.data.c0.scale | s4.data | 2 |
| `S_\mathsf{c}` |  | fixed | context: …{\mathsf c,e}(g)=\prod_v\det(g_v)^{e_v}\cdot S_{\mathsf c}(g)$, where $S_{\mathsf c}(g)$ is the $I\times I$ matrix by which $(g_v)_v$ acts on Weyl'... | s5.defs.forms | s5.defs | 13 |
| `s` |  | generic | context: …operatorname{Re}s>1$, continued to $\mathbb C$ (with a simple pole at $s=1$ when $\chi$ is principal). We write $\tilde L(s,\chi)=L(s,\chi)$ when… | def.L | shared | 140 |
| `s` |  | generic | context: …*From forms to algebraic forms.* Let $V=I_n$ (so $s=1$) and let $l$ be twice a Harish-Chandra parameter of $(\mathsf c,e)$ (… | s5.defs.forms | s5.defs | 140 |
| `s_1` |  | generic | context: …y the library for $\mathscr Z_0$ in [[Chowla–Selberg\|s4.data.c0.cs]]. $s_1=s_0/u_0$, $r_0=\sqrt{2\pi/\sqrt d}>0$ (so $\|r_0\|^2=2\pi/\sqrt d$), an... | s4.data.c0.scale | s4.data | 4 |
| `s_j` |  | generic | the signs s_j(i) of Y_j | s5.defs.weights | s5.defs | 10 |
| `T` | **R** | fixed | subsets of the finite group G (sans G); T_w the residue characters, T_1..T_j the copies (blocks) of {0..t-1} in Y_j [reserved] | Step 18 worker brief | paper | 12 |
| `T_j` |  | fixed | the copies T_1..T_j of {0..t-1} (blocks of Y_j) | s5.defs.weights | s5.defs | 1 |
| `T_w` |  | fixed | the residue character of order M_omega^2 at a chosen place | s5.defs.chosen | s5.defs | 3 |
| `t` |  | fixed | t = 5r (block size) | s5.defs.weights | s5.defs | 118 |
| `U` |  | generic | unitary groups U(J), U(k), U(r), U(1); U_n(E) | s5.defs.unitary | s5.defs | 144 |
| `U_n` |  | generic | context: …$, with all signs $+1$; its rational points in $G_f$ are the image of $U_n(E)=\{\digamma\in GL_n(E):\digamma^{\mathsf H}\digamma=1\}$. A space is *... | s5.defs.unitary | s5.defs | 46 |
| `u` |  | generic | the matrix u over the jmath-adic integers of the index | s5.defs | s5.defs | 227 |
| `V` |  | generic | context: …data inner product, the vacuum function and vacuum expansions.** Let $V$ be a standard hermitian space over $E$ with basis indexed by $I$, $n=… | s4.data.c0.inner | s4.data | 142 |
| `V` |  | generic | context: …hermitian space with a point* (of rank $\#n$ and signs $s$) is a pair $V=(J,x)$ with $J\in M_n(E)$ and $x\in GL_n(\mathbb A)$ such that $x^{\mathsf H… | s5.defs.unitary | s5.defs | 142 |
| `v` |  | generic | an infinite place of E | s5.defs.field | s5.defs | 258 |
| `v` |  | generic | context: …- *Finite images.* For a finite set $I$ and $v=(v_i)_{i\in I}\in E^I$, $v^\natural=(\alpha^{-1}v_i)_{i\in I}\in\mathbb A_f(E)^I$.… | s4.data.c0.frames | s4.data | 258 |
| `W` |  | generic | the Gram matrix W of s5.pair.defs | s5.defs.forms | s5.defs | 112 |
| `w` |  | generic | the nominal weight w(sigma) = a/x or a/x_1; in Section 5 also finite places w | s4.data | s4.data | 273 |
| `w` |  | generic | context: …**The level prime.** Let $w(\sigma)$ be the nominal weight of the [[admissible data\|s4.data]], $g=g_0g_1$,… | s5.defs.level | s5.defs | 273 |
| `w_0` |  | fixed | w_0(sigma) = b_1 + h_2 (thick) or b_2 + h_2 | s5.defs | s5.defs | 17 |
| `w_\tau` |  | fixed | the finite place of E seen by jmath at tau | s5.defs.integral | s5.defs | 7 |
| `w_j` |  | fixed | the weight w_j(sigma) = beta(sigma) + j h + h_2 | s5.defs.weights | s5.defs | 19 |
| `w_x` |  | fixed | the chosen place w of x = (i, w) in C | s5.defs.chosen | s5.defs | 95 |
| `X_0` |  | fixed | the index set {0..k-2} + {*} | s5.defs.weights | s5.defs | 41 |
| `X_j` |  | fixed | context: …**The index sets $X_j$.** *For $j\ge0$ let $X_j=\{0,\dots,n_j-2\}\sqcup\{\ast\}$, the $n_j-1$ indices $0,\dots,n_j-2$ (truncated subtraction) follo... | s5.defs.weights.card.shared.cardx | s5.defs | 34 |
| `x` |  | fixed | the scale x = e^{log x} of the admissible data | s4.data | s4.data | 317 |
| `x` |  | generic | context: …g_i\in w\}$ (the chosen places above $g_0$ and above $g_1$), and, for $x=(i,w)\in C$, $w_x=w$. Basic facts on $C$ (finite, $f$ places above each $g... | s5.defs.chosen | s5.defs | 317 |
| `x_1` |  | fixed | the scale x_1 = e^{log x_1} of the admissible data | s4.data | s4.data | 21 |
| `Y` |  | generic | Y_j the stage index sets / spaces | s5.defs.weights | s5.defs | 57 |
| `Y_0` |  | fixed | the hermitian space of stage 0 (rows live on it) | s5.defs.chosen | s5.defs | 75 |
| `Y_j` |  | generic | the index set and hermitian space of stage j | s5.defs.weights | s5.defs | 26 |
| `Y_m` |  | generic | context: …m)}_\vartheta(F)=L_m\circ\cdots\circ L_1(F)$, a form of type $p_m$ on $Y_m=I_{Y_m}$, and $\mathfrak J_\vartheta(F)=\varphi_{\Lambda^{(m)}_\vartheta... | s5.defs.theta | s5.defs | 47 |
| `z` |  | generic | the index z of R (s5.defs.columns: z_w the central translations) | s5.defs.weights | s5.defs | 194 |
| `z_w` |  | fixed | right translation by z_w (central translations); ramified columns = image of prod(1 - z_w) | s5.defs.columns | s5.defs | 7 |

## s5.defs (265 symbols)

| symbol | R | tier | meaning | defining node | scope | uses |
|---|---|---|---|---|---|---|
| `\beta` |  | fixed | beta(sigma) = b_1 (thick) or b_2 (s5.C.tw.fit (b): also a real denominator bound) | s5.defs.weights | s5.defs | 6 |
| `\chi_H` |  | generic | context: …chi_H$ from $\mathbb A^\times$ to $\{z\in\mathbb C:\|z\|=1\}$ such that $\chi_H(x)=1$ for every $x\in\mathbb A^\times$ that is the image $((\Phi_v(... | s5.defs.twist.exist.shared.heckechar | s5.defs | 1 |
| `\chi_\vartheta` |  | fixed | the character of the last stage | s5.defs.theta | s5.defs | 4 |
| `\delta` |  | generic | the index bound delta (index at most delta); delta_l its parts | s5.defs | s5.defs | 1 |
| `\delta_\ell` |  | generic | the function l -> delta_l of the index | s5.defs | s5.defs | 1 |
| `\ell` |  | generic | a prime l (index; Theorem C); in s5.scale, l = log b | s5.defs | s5.defs | 7 |
| `\Gamma_V` |  | generic | the rational points of the hermitian space V | s5.defs.unitary | s5.defs | 8 |
| `\jmath` | **R** | fixed | context: …\tau$ is applied to each entry of the $w_\tau$-component of $g^{-1}$, $\jmath(\xi)=(\jmath(\xi_b))_b$, and $\mathcal W_{\mathsf c,e}$ is that of [[... | s5.defs.integral | s5.defs | 3 |
| `\Lambda_j` |  | fixed | the theta lift integral | s5.defs.theta | s5.defs | 2 |
| `\lambda` |  | fixed | lambda = m (1/f) sum log w(v) + (m-1) log(g rd_E / 2pi) - (15/2) log b | s5.defs.level | s5.defs | 4 |
| `\mathbb{A}` |  | generic | the adeles of E (A_f the finite adeles) | s5.defs.field | s5.defs | 9 |
| `\mathbb{A}_f` |  | generic | the finite adeles of E | s5.defs.field | s5.defs | 12 |
| `\mathbb{C}_\ell` |  | generic | the completion of an algebraic closure of Q_l | s5.defs.field | s5.defs | 5 |
| `\mathbf{e}` | **R** | fixed | the good idempotent e^good | s5.defs.chosen | s5.defs | 5 |
| `\mathcal{C}` |  | fixed | context: …m,\mathsf c^Y)$, its level $K$ is $K(w,H_\vartheta)$, its classes are $\mathcal C=\Gamma\backslash G_f/K$ with $\Gamma$ the image of $U_{n_0}(E)$).... | s5.defs.norm | s5.defs | 1 |
| `\mathcal{L}` | **R** | fixed | the unit of error L = log b * B = f a (log b)^4 | s5.defs | s5.defs | 1 |
| `\mathcal{O}_E` |  | fixed | the ring of integers of E | s5.defs.field | s5.defs | 14 |
| `\mathcal{O}_\jmath` |  | fixed | the integers of jmath | s5.defs.integral | s5.defs | 1 |
| `\mathcal{O}_w` |  | generic | the ring of integers of E_w | s5.defs.field | s5.defs | 10 |
| `\mathcal{P}` |  | fixed | the Poincare series (only) | s5.defs.poincare | s5.defs | 5 |
| `\mathcal{S}_j` |  | fixed | the Schwartz-Bruhat space of Hom(Y_j, Y_{j+1}) | s5.defs.theta | s5.defs | 1 |
| `\mathcal{W}` |  | generic | W_{c,e}(g) = prod det(g_v)^{e_v} S_c(g), the Weyl module matrices | s5.defs.forms | s5.defs | 4 |
| `\mathcal{W}_\mathsf{c},e` |  | generic | context: …trices $g=(g_v)_v$, $g_v\in GL_n(R)$, over a commutative ring $R$ let $\mathcal W_{\mathsf c,e}(g)=\prod_v\det(g_v)^{e_v}\cdot S_{\mathsf c}(g)$, w... | s5.defs.forms | s5.defs | 9 |
| `\mathcal{W}_f` |  | generic | context: …*The finite part and the vacuum datum.* The *finite part* $\mathcal W_f$ of $\mathcal S$ is the span of the vectors $\mathrm{FH}(x)\mathrm{vac… | s5.defs.theta.datum.defs | s5.defs | 5 |
| `\mathfrak{J}` |  | fixed | J_vartheta, the lift to algebraic forms | s5.defs.theta | s5.defs | 0 |
| `\mathfrak{J}_\vartheta` |  | fixed | the algebraic form of the last stage | s5.defs.theta | s5.defs | 5 |
| `\mathfrak{m}` |  | fixed | context: ….* For $0\le j<m$: $\Upsilon_j=\mathrm{fn}_j\otimes \mathrm{vac}$ for $\mathfrak m=\mathfrak m_\vartheta$ (a modulus: [[the level ideals are moduli... | s5.defs.theta.datum.defs | s5.defs | 2 |
| `\mathfrak{m}_\vartheta` |  | fixed | the modulus of the twist | s5.defs.theta | s5.defs | 3 |
| `\mathfrak{s}` | **R** | fixed | elements of the finite group G | s5.defs.chosen | s5.defs | 8 |
| `\mathfrak{u}` |  | fixed | the splitting character restricted to U(1)(A) | s5.defs.twist | s5.defs | 5 |
| `\mathfrak{z}_w` |  | fixed | the norm-one central adele at w in Pi_N | s5.defs.columns | s5.defs | 2 |
| `\mathrm{Col}` |  | fixed | the space of columns | s5.defs.columns | s5.defs | 3 |
| `\mathrm{covol}` |  | fixed | the covolume covol_sigma | s5.defs | s5.defs | 2 |
| `\mathrm{cp}` |  | fixed | context: …ver $\mathrm{sg}(i)\ne\mathrm{sg}(i')$. The *centered parameters* are $\mathrm{cp}(r)=\mathrm{pr}(r)-2\mathrm g_1+\#\mathrm{Cl}$ and, for the swap,... | s5.defs.theta.datum.defs | s5.defs | 2 |
| `\mathrm{cp}'` |  | fixed | context: …{cp}(r)=\mathrm{pr}(r)-2\mathrm g_1+\#\mathrm{Cl}$ and, for the swap, $\mathrm{cp}'(c)=\mathrm{pr}'(c)-2\mathrm g_2+\#\mathrm{Rw}$. A row $r$ and a... | s5.defs.theta.datum.defs | s5.defs | 2 |
| `\mathrm{FH}` |  | fixed | context: …the finite adelic vectors $x$, where $\mathrm{vac}$ is the vacuum and $\mathrm{FH}(x)=\psi_f\bigl(\tfrac12c_0\jmath_0\alpha\bar\alpha x^*x\bigr)\ma... | s5.defs.theta.datum.defs | s5.defs | 4 |
| `\mathrm{Form}` |  | generic | Form_V(e), the forms of type e | s5.defs.forms | s5.defs | 0 |
| `\mathrm{gauge}` |  | fixed | the gauge of a vector | s5.defs.integral | s5.defs | 0 |
| `\mathrm{gauge}_\jmath` |  | fixed | context: …$$\mathrm{gauge}_\jmath(g,\xi)=\max_{b\in I}\Bigl\|\Bigl(\mathcal W_{\mathsf c,e}\bigl((\hat\varepsilon_\tau((g^{-1})_{w_\tau}))_\tau\bigr)\,\jmath... | s5.defs.integral | s5.defs | 1 |
| `\mathrm{Gm}` |  | fixed | context: …rm{Gm}$ over $\mathbb A_f$ is *unimodular over $\hat{\mathcal O}$* if $\mathrm{Gm}^{\mathsf H}=\mathrm{Gm}$ and $\mathrm{Gm}\in GL_{Y_j}(\hat{\math... | s5.defs.theta.spaces.defs | s5.defs | 3 |
| `\mathrm{Gr}_j` |  | fixed | context: …*Graded Gram matrix.* $\mathrm{Gr}_j$ has entry $1$ at $(p,p)$ for $p\in X_j$; at a pair of string indices… | s5.defs.theta.spaces.defs | s5.defs | 4 |
| `\mathrm{gw}` |  | fixed | context: …nitions of the grids\|s5.C.vol.rows.crude.grid.lib]], with the weights $\mathrm{gw}(1,j,Y_j)=\lfloor\#Y_j/2\rfloor-w_{j+1}$ and $\mathrm{gw}(1,j,Y_... | s5.defs.theta | s5.defs | 1 |
| `\mathrm{ix}_j` |  | fixed | context: …, let $X_j=\{0,\dots,n_j-2\}\sqcup\{\ast\}$ ($n_j$ elements), and let $\mathrm{ix}_j:X_j\sqcup\{0,\dots,\mathsf l_j-1\}\to Y_j$ be the bijection fi... | s5.defs.theta.spaces.defs | s5.defs | 3 |
| `\mathrm{JH}` |  | fixed | context: …ic for the rows and for the columns. For data as in *Correspondence*, $\mathrm{JH}(\mathrm{wt},\mathrm{wt}';l,l';s,t)=\prod_\tau \mathrm{Po}_\tau$,... | s5.defs.theta.datum.defs | s5.defs | 3 |
| `\mathrm{lab}` |  | generic | the bijection lab_j of Y_j | s5.defs.weights | s5.defs | 0 |
| `\mathrm{lab}_j` |  | generic | context: …*Signs and parameters of $Y_j$.* For $i\in Y_j$ with $\mathrm{lab}_j(i)=a\in\{0,\dots,r-1\}$: the sign $s_j(i)$ is $-1$ if $a-k-j\ge0$ and $a-k-j$ ... | s5.defs.weights | s5.defs | 2 |
| `\mathrm{LF}` |  | generic | the level forms LF(P, H, chi; c, e) | s5.defs.forms | s5.defs | 2 |
| `\mathrm{lift}` |  | generic | the fixed lift of residues lift(s) in K_0 | s5.defs.unitary | s5.defs | 5 |
| `\mathrm{nm}_\mathfrak{m}` |  | fixed | context: …W_f$ is $\mathrm{nm}_{\mathfrak m}(\mathrm{fn})(\mathrm{vac})$, where $\mathrm{nm}_{\mathfrak m}(\mathrm{fn})=\sum_y\mathrm c(y)\,\mathrm{He}(\alph... | s5.defs.theta.datum.defs | s5.defs | 2 |
| `\mathrm{num}` |  | generic | the numbering num: R -> {0..r-1} | s5.defs.weights | s5.defs | 2 |
| `\mathrm{Po}` |  | fixed | context: …*Joint harmonics.* $\mathrm{Po}$ is a *joint harmonic* for a Fock pair and $(\mathrm{pr},\mathrm{pr}')… | s5.defs.theta.datum.defs | s5.defs | 1 |
| `\mathrm{pr}` |  | fixed | context: …*Matching.* Let $\mathrm{pr}:\mathrm{Rw}\to\mathbb Z$, $\mathrm{pr}':\mathrm{Cl}\to\mathbb Z$. A vector $\mathrm{pr}$ on an… | s5.defs.theta.datum.defs | s5.defs | 2 |
| `\mathrm{rd}` |  | fixed | rd_E, the root discriminant of E | s5.defs.level | s5.defs | 0 |
| `\mathrm{rd}_E` |  | fixed | context: …L'}{L}(1,\chi_K)$ the constant of the [[admissible data\|s4.data]] and $\mathrm{rd}_E=\|\mathrm{disc}\,E\|^{1/[E:\mathbb Q]}$ the root discriminant... | s5.defs.omega | s5.defs | 4 |
| `\mathrm{red}` |  | generic | reduction mod w, red_w: K_0 -> GL_n(k_w) | s5.defs.unitary | s5.defs | 1 |
| `\mathrm{rk}` |  | fixed | context: …mathrm{pr}$ on $\mathrm{Rw}$ with signs $\mathrm{sg}_\mathrm{Rw}$ let $\mathrm{rk}^{\mathrm{all}}(i)=\#\{i':\mathrm{pr}(i')<\mathrm{pr}(i)\}-\#\{i'... | s5.defs.theta.datum.defs | s5.defs | 1 |
| `\mathrm{scl}_j` |  | fixed | context: …il data), let $\pi_N$ also denote its principal finite idele, and let $\mathrm{scl}_j=(A_g/\bar A_g)^{\lceil(m-j)/2\rceil}$ (so $\mathrm{scl}_j\ove... | s5.defs.theta.spaces.defs | s5.defs | 2 |
| `\mathrm{std}` |  | fixed | context: …athrm g_2,\mathrm g_1)$, with the same variables. The *standard pair* $\mathrm{std}(\mathrm{sg}_\mathrm{Rw},\mathrm{sg}_\mathrm{Cl};\mathrm g,\math... | s5.defs.theta.datum.defs | s5.defs | 2 |
| `\mathrm{vac}` |  | fixed | context: …mathrm{FH}(x)\mathrm{vac}$, over the finite adelic vectors $x$, where $\mathrm{vac}$ is the vacuum and $\mathrm{FH}(x)=\psi_f\bigl(\tfrac12c_0\jmat... | s5.defs.theta.datum.defs | s5.defs | 3 |
| `\mathrm{wt}` |  | fixed | context: …nd $l'=(l'_\tau)_\tau$, $l'_\tau:n'\to\mathbb Z$, and integer weights $\mathrm{wt}=(\mathrm{wt}_\tau)_\tau$, $\mathrm{wt}'=(\mathrm{wt}'_\tau)_\tau... | s5.defs.theta.datum.defs | s5.defs | 4 |
| `\mathrm{wt}'` |  | fixed | context: …mathbb Z$, and integer weights $\mathrm{wt}=(\mathrm{wt}_\tau)_\tau$, $\mathrm{wt}'=(\mathrm{wt}'_\tau)_\tau$, the parameters $l,l'$ *correspond* f... | s5.defs.theta.datum.defs | s5.defs | 4 |
| `\mathrm{wt}'_\tau` |  | fixed | context: …on_j$ with $\mathrm{wt}_\tau=\lfloor\#Y_j/2\rfloor-w_{j+1}(\tau)$ and $\mathrm{wt}'_\tau=\lfloor\#Y_{j+1}/2\rfloor-w_{j+1}(\tau)$. This is the datu... | s5.defs.theta.datum.defs | s5.defs | 3 |
| `\mathrm{wt}_\tau` |  | fixed | context: …t},\mathrm{wt}';p_j,p_{j+1};s_j,s_{j+1})\bigr)\otimes\Upsilon_j$ with $\mathrm{wt}_\tau=\lfloor\#Y_j/2\rfloor-w_{j+1}(\tau)$ and $\mathrm{wt}'_\tau... | s5.defs.theta.datum.defs | s5.defs | 3 |
| `\mathsf{c}` |  | fixed | the column weight c_tau(h) | s5.defs.weights | s5.defs | 17 |
| `\mathsf{c}'` |  | fixed | c'(h), the auxiliary column weight of the last stage | s5.defs.weights | s5.defs | 2 |
| `\mathsf{f}` |  | generic | the indices f_1..f_varrho, f*_1..f*_varrho of R | s5.defs.weights | s5.defs | 3 |
| `\mathsf{G}` |  | fixed | the finite group G = prod_{x in C} GL_R(k_{w_x}) | s5.defs.chosen | s5.defs | 6 |
| `\mathsf{h}` |  | fixed | h = 2 h_2 | s5.defs.weights | s5.defs | 6 |
| `\mathsf{l}_j` |  | fixed | context: …**The graded matrices.** Fix $0\le j<m$, let $\mathsf l_j=2\varrho+1-j$, let $X_j=\{0,\dots,n_j-2\}\sqcup\{\ast\}$ ($n_j$ elements), and let… | s5.defs.theta.spaces.defs | s5.defs | 4 |
| `\mathsf{R}` |  | fixed | the index set of r elements | s5.defs.weights | s5.defs | 7 |
| `\mathsf{U}` |  | fixed | the cost of one direction | s5.defs | s5.defs | 1 |
| `\mu` |  | generic | automorphic characters of U(1) (mu_vartheta, mu^flat, mu^omega, mu^0_j) | s5.defs.twist | s5.defs | 5 |
| `\nu` |  | generic | nu_j the characters of the lifts | s5.defs.twist | s5.defs | 0 |
| `\nu_j` |  | fixed | nu_j(vartheta) = mu^0_j mu_vartheta^j, the character of lift j | s5.defs.twist | s5.defs | 2 |
| `\Omega` |  | fixed | the period Omega = e^{c_CS} 2 pi / rd_E | s5.defs.omega | s5.defs | 2 |
| `\omega` |  | generic | the residue characters omega_w (s5.pair.defs: a weight omega) | s5.defs.chosen | s5.defs | 13 |
| `\omega_j` |  | fixed | the theta kernel: the twisted Weil representation of (Y_j, Y_{j+1}) | s5.defs.theta | s5.defs | 2 |
| `\omega_w` |  | fixed | omega_w = T_w^{M_omega} (1 off the chosen places) | s5.defs.chosen | s5.defs | 2 |
| `\Phi_j` |  | fixed | the datum Phi_j in S_j | s5.defs.theta | s5.defs | 3 |
| `\Phi_v` |  | generic | the fixed complex embedding of E inducing the infinite place v (CM type) | s5.defs.field | s5.defs | 11 |
| `\Pi_N` |  | fixed | the set of finite places containing pi_N | s5.defs.level | s5.defs | 6 |
| `\pi` |  | generic | the action pi of G on principal forms | s5.defs.chosen | s5.defs | 12 |
| `\pi_N` |  | fixed | pi_N in O_E with pi_N conj(pi_N) = N | s5.defs.level | s5.defs | 8 |
| `\pi_g` |  | fixed | pi_g in O_K with pi_g conj(pi_g) = g_0 g_1 | s5.defs.chosen | s5.defs | 6 |
| `\psi` |  | generic | the tame part psi = (psi_w)_w of a character | s5.defs.twist | s5.defs | 15 |
| `\psi_w` |  | generic | context: …ers $\psi_w$ of $k_w$, $\mu$ has *weight $e$ and tame part $\psi$* if $\psi_w=1$ for all but finitely many $w$ and $\mu(u)=\prod_vu_v^{e(v)}\prod_w... | s5.defs.twist | s5.defs | 5 |
| `\rho` |  | generic | right translation (rho(k)F)(g) = F(g(1,k)) | s5.defs.forms | s5.defs | 6 |
| `\Theta` |  | fixed | Theta_vartheta, the chain of twisted theta lifts | s5.defs | s5.defs | 0 |
| `\Theta_\vartheta` |  | fixed | the composite of the chain of theta lifts twisted by vartheta | s5.defs | s5.defs | 4 |
| `\theta_j` |  | fixed | the theta functional of Hom(Y_j, Y_{j+1}) | s5.defs.theta | s5.defs | 1 |
| `\Upsilon_j` |  | fixed | the finite datum of lift j | s5.defs.theta | s5.defs | 4 |
| `\varepsilon_\tau` |  | fixed | epsilon_tau: E -> C_l, x -> jmath(Phi_tau(bar x)) | s5.defs.integral | s5.defs | 1 |
| `\varphi` |  | generic | an algebraic form phi: G_f -> C^I | s5.defs.forms | s5.defs | 14 |
| `\varpi` |  | fixed | context: …**Unimodularity of the graded lattice.** *Let $0\le j<m$, let $A$ and $\varpi$ be units of $\mathbb A_f$ and $u$ an element of $\mathbb A_f$ with $u… | s5.defs.theta.spaces.unimod | s5.defs | 1 |
| `\varrho` |  | fixed | varrho = floor(m/2) - 1 (truncated) | s5.defs.weights | s5.defs | 4 |
| `\varsigma` |  | generic | the row parameter varsigma_tau(a) | s5.defs.weights | s5.defs | 3 |
| `\varsigma_\tau` |  | generic | context: …-j\ge0$ and $a-k-j$ is even, and $+1$ otherwise; the row parameter is $\varsigma_\tau(a)=\lfloor k/2\rfloor-1-a$ if $a+1<k$ and $\varsigma_\tau(a)=... | s5.defs.weights | s5.defs | 2 |
| `\vartheta` |  | generic | an m-fold twist (tame character) | s5.defs | s5.defs | 16 |
| `\Xi_c` |  | fixed | Green's class function of the label c | s5.defs.chosen | s5.defs | 1 |
| `A_g` |  | fixed | context: …*Graded lattice basis.* Let $A_g$ be the finite idele $\alpha/\pi_g$ of the statement (with $\pi_g$ the… | s5.defs.theta.spaces.defs | s5.defs | 2 |
| `a` |  | generic | context: …c\in \mathrm{Cl}}A_{ac}B_{bc}+\mathrm g_1[a=b]$, $[a=b]$ being $1$ if $a=b$ and $0$ otherwise, with $\mathrm s_{ab}=1$ if $\mathrm{sg}_\mathrm{Rw… | s5.defs.theta.datum.defs | s5.defs | 28 |
| `a'_j` |  | fixed | context: …t $a_j=\nu_{j+1}(\vartheta)\,\mathfrak u^{\lfloor\#Y_j/2\rfloor}$ and $a'_j=\nu_{j+1}(\vartheta)\,\mathfrak u^{\lfloor\#Y_{j+1}/2\rfloor}$. The *th... | s5.defs.theta | s5.defs | 2 |
| `a_j` |  | fixed | a_j = nu_{j+1}(vartheta) u^{floor(#Y_j/2)} | s5.defs.theta | s5.defs | 3 |
| `B_\mathfrak{s}` |  | fixed | kappa times the projected Poincare series | s5.defs.cN | s5.defs | 1 |
| `B_a` |  | fixed | the cut-off Bessel function | s5.defs.poincare | s5.defs | 4 |
| `b` |  | generic | context: …string indices $(b,c)$ the entry $1$ if $c=b'$ and $b\ne c$, $-N$ if $b=c=b'$, and $0$ otherwise; and $0$ between $X_j$ and the string.… | s5.defs.theta.spaces.defs | s5.defs | 19 |
| `b'` |  | fixed | context: …j=r+jt=\#Y_j$). Indices of $Y_j$ are written through $\mathrm{ix}_j$; $b'=\mathsf l_j-1-b$ for a string index $b$.… | s5.defs.theta.spaces.defs | s5.defs | 3 |
| `b_1` |  | fixed | the least multiple of N_1 that is >= a/x | s5.defs | s5.defs | 5 |
| `b_2` |  | fixed | the least multiple of N_1 that is >= a/x_1 | s5.defs | s5.defs | 5 |
| `C` |  | fixed | the set of chosen places (i, w) | s5.defs.chosen | s5.defs | 13 |
| `c` |  | generic | context: …for $p\in X_j$; at a pair of string indices $(b,c)$ the entry $1$ if $c=b'$ and $b\ne c$, $-N$ if $b=c=b'$, and $0$ otherwise; and $0$ between $X… | s5.defs.theta.spaces.defs | s5.defs | 17 |
| `c_CS` |  | fixed | context: …$\Omega$.** $\Omega=e^{c_{\mathrm{CS}}}\cdot2\pi/\mathrm{rd}_E$, with $c_{\mathrm{CS}}=\gamma-\operatorname{Re}\frac{L'}{L}(1,\chi_K)$ the constant... | s5.defs.omega | s5.defs | 1 |
| `c_N` |  | fixed | the nonzero constant c_N of the seesaw identity | s5.defs.cN | s5.defs | 2 |
| `c_x` |  | fixed | the labels of a good family (c_x)_{x in C} | s5.defs.chosen | s5.defs | 1 |
| `D` | **R** | fixed | the dimension of the space of rows | s5.defs | s5.defs | 2 |
| `E` |  | generic | context: …**The field and its places.** $E=K(\zeta_{N_1})$ is the field of the [[admissible data\|s4.data]]; it is a CM field, an… | s5.defs.field | s5.defs | 51 |
| `E_w` |  | generic | the completion of E at w | s5.defs.field | s5.defs | 9 |
| `e` |  | generic | e_j the determinant exponents; e a weight exponent (c, e); e_c label idempotents; e_V vacua | s5.defs.weights | s5.defs | 23 |
| `e_c` |  | fixed | the label idempotent of a label c | s5.defs.chosen | s5.defs | 1 |
| `e_c_x` |  | generic | context: …where $e_{c_x}(\mathfrak s_x)$ is the coefficient of $\mathfrak s_x$ in $e_{c_x}$.… | s5.defs.chosen | s5.defs | 1 |
| `e_j` |  | fixed | the determinant exponent of stage j | s5.defs.weights | s5.defs | 1 |
| `e_l` |  | generic | the discrete-series kernel product e_l | s5.defs.forms | s5.defs | 5 |
| `F` |  | generic | an automorphic form F: G -> C (generic letter for forms) | s5.defs.forms | s5.defs | 13 |
| `F_\varphi` |  | fixed | context: …iagram $\mathsf c_v$ in row $p$). For an algebraic form $\varphi$ put $F_\varphi(g)=(v^+)^*\,W\,\mathcal W_{\mathsf c,e}\bigl((\overline{(g_\infty^... | s5.defs.forms | s5.defs | 3 |
| `G` |  | fixed | G(s) = G_infty(s) x G_f; G = G(s) in s5.defs.forms | s5.defs.unitary | s5.defs | 27 |
| `G_\infty` |  | fixed | G_infty(s), the archimedean unitary group | s5.defs.unitary | s5.defs | 13 |
| `G_f` |  | fixed | G_f = U(1)(A_f), the finite unitary group | s5.defs.unitary | s5.defs | 17 |
| `g` |  | fixed | g = g_0 g_1 (the level of the rows) | s5.defs | s5.defs | 37 |
| `g_x` |  | generic | context: …C\sqcup Q}GL_{Y_m}(k_{w_x})$ is the subgroup of families $(g_x)$ with $g_x=1$ for $x\in C$ and $g_x$ block upper triangular for the blocks $0,1,\do… | s5.defs.theta | s5.defs | 2 |
| `H` |  | generic | a subgroup H of prod GL_n(k_w) cutting out a level; H_vartheta the level of the last stage | s5.defs.forms | s5.defs | 6 |
| `H_\vartheta` |  | fixed | the level of the last stage | s5.defs.theta | s5.defs | 4 |
| `h` |  | generic | context: …nite place $\tau$ and $h\in\mathbb N$, $\mathsf c_\tau(h)$ is: $a$ if $h=1$ and $\tau$ is a top, $0$ if $h=1$ and $\tau$ is not a top; otherwise… | s5.defs.weights | s5.defs | 13 |
| `h_2` |  | fixed | h_2 = r^8 | s5.defs | s5.defs | 7 |
| `h_c` |  | fixed | the class representative of c | s5.defs.poincare | s5.defs | 2 |
| `h_main` |  | fixed | the main amount h_main = m k U | s5.defs | s5.defs | 1 |
| `I` |  | generic | I = I(n, c), the Weyl indices | s5.defs.forms | s5.defs | 13 |
| `I_n` |  | generic | the standard definite space | s5.defs.unitary | s5.defs | 7 |
| `i_N` |  | fixed | i_N = c_N (inclusion of the ramified columns) | s5.defs.cN | s5.defs | 2 |
| `J_j` |  | fixed | the principal level on Y_j at P_vartheta | s5.defs.theta | s5.defs | 1 |
| `j` |  | generic | context: …r cases. The *determinant exponent* of stage $j$ is $e_j(\tau)=0$ for $j=0$ and $e_j(\tau)=\lfloor n_{j-1}/2\rfloor-w_j(\tau)\in\mathbb Z$ for $j… | s5.defs.weights | s5.defs | 24 |
| `K` |  | generic | context: …group $H\subseteq\prod_iGL_n(k_{w_i})$, the *level cut out by $H$* is $K(w,H)=\{\mathsf k\in K_0:(\mathrm{red}_{w_i}\mathsf k)_i\in H\}$; for $H=\{... | s5.defs.unitary | s5.defs | 16 |
| `K_0` |  | fixed | K_0 = G_f cap GL_n(O-hat) | s5.defs.unitary | s5.defs | 10 |
| `K_col` |  | fixed | the column level | s5.defs.columns | s5.defs | 1 |
| `k` | **R** | generic | context: …tegers and weights of the data.** For [[admissible data\|s4.data]] put $k=r+1-m$, $t=5r$, $h_2=r^8$, $\mathsf h=2h_2$, $n_j=k+j(t+1)$, $\varrho=\lf... | s5.defs.weights | s5.defs | 11 |
| `k_w` |  | generic | the residue field O_w / w | s5.defs.field | s5.defs | 11 |
| `L_j` |  | fixed | lift j: L_{j+1}(F) = [K_0 : J_j] Lambda_j(F) | s5.defs.theta | s5.defs | 0 |
| `L_j+1` |  | fixed | context: …and *lift $j+1$* is $L_{j+1}(F)=[K_0:J_j]\cdot\Lambda_j(F)$, a form of type $p_{j+1}$ on $Y_{j+1}$ (by the same break).… | s5.defs.theta | s5.defs | 1 |
| `l` |  | fixed | a type family l = (l_v)_v of functions l_v: n -> Z (also the block index of chi_vartheta) | s5.defs.forms | s5.defs | 19 |
| `l'` |  | fixed | context: …, signs $t$), families $l=(l_\tau)_\tau$, $l_\tau:n\to\mathbb Z$, and $l'=(l'_\tau)_\tau$, $l'_\tau:n'\to\mathbb Z$, and integer weights $\mathrm{w... | s5.defs.theta.datum.defs | s5.defs | 3 |
| `l_v` |  | fixed | context: …njective, and for each $i\in n$ there is $p\in\{0,\dots,\#n-1\}$ with $l_v(i)=2(e_v+\lambda_v(p))+\#n-1-2p$, $\lambda_v(p)$ the weight of the diagr... | s5.defs.forms | s5.defs | 5 |
| `M_\omega` |  | fixed | context: …*Residue characters.* Let $M_\omega=(N_0d)^{\eta+6}$. For a chosen $w$ a character $T_w$ of $k_w^\times$ of order exactly… | s5.defs.chosen | s5.defs | 6 |
| `m` |  | generic | context: …A *twist* is a tame character with $\psi_w\ne1$ for all $w\in Q$; an *$m$-fold twist* is a twist with $\psi_w^n\ne1$ for all $w\in Q$ and all $… | s5.defs.twist | s5.defs | 22 |
| `N` |  | fixed | the level prime N (N = 1 mod M_omega^2, lambda <= log N <= lambda + sqrt(log b)) | s5.defs.level | s5.defs | 14 |
| `n` |  | generic | context: …**Hermitian spaces and unitary groups.** Let $n$ be a finite index set. For a commutative ring $R$ with involution and… | s5.defs.unitary | s5.defs | 30 |
| `n_0` |  | fixed | n_0 = #Y_m = r + mt | s5.defs.norm | s5.defs | 2 |
| `n_j` |  | fixed | n_j = k + j(t+1) | s5.defs.weights | s5.defs | 3 |
| `P` |  | generic | a system of places P | s5.defs.forms | s5.defs | 5 |
| `P_\vartheta` |  | fixed | the system of places of the twist | s5.defs.theta | s5.defs | 3 |
| `p` |  | generic | p_j the stage types (also primes p, pairs p of s5.C.tw.fit) | s5.defs.weights | s5.defs | 16 |
| `p_j` |  | generic | the type p_j = (p_{j,tau}) of stage j | s5.defs.weights | s5.defs | 5 |
| `p_j,\tau` |  | generic | context: …if $a+1<k$ and $\varsigma_\tau(a)=h_2-w_{a+2-k}(\tau)$ otherwise; and $p_{j,\tau}(i)=2\varsigma_\tau(a)$. For $i$ with $\mathrm{lab}_j(i)=(l,b)$: $... | s5.defs.weights | s5.defs | 2 |
| `Q` |  | generic | the finite set of places of a tame character | s5.defs.twist | s5.defs | 12 |
| `q` |  | generic | context: …ng index $b$ and $q\in X_j$, $\mathrm{scl}_j(\bar\pi_N\pi_N)^{-1}$ if $q=\ast$ and $b=b'$ (only when $\mathsf l_j$ is odd), and $0$ otherwise; for s… | s5.defs.theta.spaces.defs | s5.defs | 6 |
| `q_w` |  | generic | the absolute norm #k_w of the finite place w | s5.defs.field | s5.defs | 8 |
| `S_\mathsf{c}` |  | fixed | context: …{\mathsf c,e}(g)=\prod_v\det(g_v)^{e_v}\cdot S_{\mathsf c}(g)$, where $S_{\mathsf c}(g)$ is the $I\times I$ matrix by which $(g_v)_v$ acts on Weyl'... | s5.defs.forms | s5.defs | 1 |
| `s` |  | generic | context: …*From forms to algebraic forms.* Let $V=I_n$ (so $s=1$) and let $l$ be twice a Harish-Chandra parameter of $(\mathsf c,e)$ (… | s5.defs.forms | s5.defs | 13 |
| `s_j` |  | generic | the signs s_j(i) of Y_j | s5.defs.weights | s5.defs | 6 |
| `T_j` |  | fixed | the copies T_1..T_j of {0..t-1} (blocks of Y_j) | s5.defs.weights | s5.defs | 1 |
| `T_w` |  | fixed | the residue character of order M_omega^2 at a chosen place | s5.defs.chosen | s5.defs | 2 |
| `t` |  | fixed | t = 5r (block size) | s5.defs.weights | s5.defs | 12 |
| `U` |  | generic | unitary groups U(J), U(k), U(r), U(1); U_n(E) | s5.defs.unitary | s5.defs | 13 |
| `U_n` |  | generic | context: …$, with all signs $+1$; its rational points in $G_f$ are the image of $U_n(E)=\{\digamma\in GL_n(E):\digamma^{\mathsf H}\digamma=1\}$. A space is *... | s5.defs.unitary | s5.defs | 7 |
| `u` |  | generic | the matrix u over the jmath-adic integers of the index | s5.defs | s5.defs | 27 |
| `V` |  | generic | context: …hermitian space with a point* (of rank $\#n$ and signs $s$) is a pair $V=(J,x)$ with $J\in M_n(E)$ and $x\in GL_n(\mathbb A)$ such that $x^{\mathsf H… | s5.defs.unitary | s5.defs | 13 |
| `v` |  | generic | an infinite place of E | s5.defs.field | s5.defs | 28 |
| `W` |  | generic | the Gram matrix W of s5.pair.defs | s5.defs.forms | s5.defs | 8 |
| `w` |  | generic | context: …**The level prime.** Let $w(\sigma)$ be the nominal weight of the [[admissible data\|s4.data]], $g=g_0g_1$,… | s5.defs.level | s5.defs | 33 |
| `w_0` |  | fixed | w_0(sigma) = b_1 + h_2 (thick) or b_2 + h_2 | s5.defs | s5.defs | 6 |
| `w_\tau` |  | fixed | the finite place of E seen by jmath at tau | s5.defs.integral | s5.defs | 1 |
| `w_j` |  | fixed | the weight w_j(sigma) = beta(sigma) + j h + h_2 | s5.defs.weights | s5.defs | 6 |
| `w_x` |  | fixed | the chosen place w of x = (i, w) in C | s5.defs.chosen | s5.defs | 12 |
| `X_0` |  | fixed | the index set {0..k-2} + {*} | s5.defs.weights | s5.defs | 5 |
| `X_j` |  | fixed | context: …**The index sets $X_j$.** *For $j\ge0$ let $X_j=\{0,\dots,n_j-2\}\sqcup\{\ast\}$, the $n_j-1$ indices $0,\dots,n_j-2$ (truncated subtraction) follo... | s5.defs.weights.card.shared.cardx | s5.defs | 4 |
| `x` |  | generic | context: …g_i\in w\}$ (the chosen places above $g_0$ and above $g_1$), and, for $x=(i,w)\in C$, $w_x=w$. Basic facts on $C$ (finite, $f$ places above each $g... | s5.defs.chosen | s5.defs | 38 |
| `Y` |  | generic | Y_j the stage index sets / spaces | s5.defs.weights | s5.defs | 4 |
| `Y_0` |  | fixed | the hermitian space of stage 0 (rows live on it) | s5.defs.chosen | s5.defs | 11 |
| `Y_j` |  | generic | the index set and hermitian space of stage j | s5.defs.weights | s5.defs | 10 |
| `Y_m` |  | generic | context: …m)}_\vartheta(F)=L_m\circ\cdots\circ L_1(F)$, a form of type $p_m$ on $Y_m=I_{Y_m}$, and $\mathfrak J_\vartheta(F)=\varphi_{\Lambda^{(m)}_\vartheta... | s5.defs.theta | s5.defs | 7 |
| `z` |  | generic | the index z of R (s5.defs.columns: z_w the central translations) | s5.defs.weights | s5.defs | 14 |
| `z_w` |  | fixed | right translation by z_w (central translations); ramified columns = image of prod(1 - z_w) | s5.defs.columns | s5.defs | 1 |
| `\chi_K` |  | fixed | the Legendre symbol mod d, chi_K(n) = (n/d) | def.lambda | shared | 2 |
| `\chi_K` |  | generic | context: …elf otherwise (those terms vanish anyway: every prime $p\mid N_1$ has $\chi_K(p)=1$ (every such $p$ divides $(d+1)/4$: since $d\equiv N_0/2-1\pmod{... | s4.data | s4.data | 2 |
| `\delta` |  | generic | context: …**Proof of Theorem 4.4.** Let $y_1,\dots,y_n$ and $\delta$ be as in Lemma 5.1, recall $D>0$ (Theorem B) and $\mathcal L=fa(\log… | s5.proof | s5 | 1 |
| `\ell` |  | generic | context: …or several variables). For $g\in\mathbb C[\![X]\!]$ and a linear form $\ell=\sum_yc_yz_y$ in finitely many variables, $g(\ell)$ is the power series... | s4.data.c0.cm | s4.data | 7 |
| `\eta` |  | generic | the exponent eta of the data (Section 5 poincare: also the frame element) | s4.data | s4.data | 8 |
| `\gamma` | **R** | fixed | Euler's constant [reserved] | Step 18 worker brief | paper | 2 |
| `\iota` | **R** | fixed | the isomorphism Phi = (Z/N_1)^x of s4.data; in Section 5 reserved for C = Qbar_l | s4.data | s4.data | 1 |
| `\iota` | **R** | fixed | isomorphisms C = Qbar_l (Theorem C) [reserved] | Step 18 worker brief | paper | 1 |
| `\jmath` | **R** | fixed | context: …\mathcal W_f(V)$ as in the statement of the constant of the jets. Let $\jmath\in E$ and $c_0\in E$ be the elements of the Weil data of $E$ (with $\... | s4.data.c0.inner | s4.data | 3 |
| `\jmath` | **R** | fixed | places of C above l, ring homomorphisms C -> C_l (the index) [reserved] | Step 18 worker brief | paper | 3 |
| `\kappa` | **R** | fixed | the rational number of Theorem A [reserved] | Step 18 worker brief | paper | 2 |
| `\Lambda` |  | generic | von Mangoldt's function (Section 5: Lambda_j the theta lift integral) | def.lambda | shared | 1 |
| `\lambda_v` |  | fixed | context: …_v:\mathbb N\to\mathbb N$ and $e_v\in\mathbb Z$. For $0\le p<N_n$ put $\lambda_v(p)=\sum_{p<h<N_n}\mathsf c_v(h)$ (the weight of the diagram $\math... | s5.shared.ishcparamhcparameter | s5 | 1 |
| `\mathbf{e}` | **R** | fixed | the good idempotent e^good (bold e; also e^triv) [reserved] | Step 18 worker brief | paper | 5 |
| `\mathcal{B}` | **R** | fixed | the budget B = f a (log b)^3 | s4.data | s4.data | 1 |
| `\mathcal{B}` | **R** | fixed | the budget B = f a (log b)^3 [reserved] | Step 18 worker brief | paper | 1 |
| `\mathcal{L}` | **R** | fixed | the unit of error L = log b * B = f a (log b)^4 [reserved] | Step 18 worker brief | paper | 1 |
| `\mathcal{W}_f` |  | generic | context: …rational vectors of $V$ to those of that space); and the finite part $\mathcal W_f(V)$ is the span of the translates of $e_V$ under the finite Heis... | s4.data.c0 | s4.data | 5 |
| `\mathfrak{s}` | **R** | fixed | elements of the finite group G (sans G) [reserved] | Step 18 worker brief | paper | 8 |
| `\mathrm{Lat}` |  | fixed | context: …*CM lattice for $d$* is a datum $\mathscr Z$ consisting of a lattice $\mathrm{Lat}(\mathscr Z)=\mathbb Zo_1+\mathbb Zo_2\subset\mathbb C$, with $o_... | s4.data.c0.cm | s4.data | 1 |
| `\mathrm{ord}_w` |  | fixed | context: …$\varpi_w\in E_w$: an element with $v_w(\varpi_w)=\exp(-1)$, that is $\mathrm{ord}_w(\varpi_w)=1$ in the notation of (a) of [[the integers of a com... | s5.shared.heckecharatunif | s5 | 4 |
| `\mathrm{sc}` |  | fixed | context: …\mathbb A_f(E)^I$, $\langle y\|x\rangle=\sum_{i\in I}\bar y_ix_i$, and $\mathrm{sc}(y)=\mathrm e_f\bigl(c_0\cdot\tfrac12\langle y\|y\rangle\bigr)$.… | s4.data.c0.inner | s4.data | 1 |
| `\mathrm{St}` |  | fixed | context: …is taken to be $0$ when infinitely many of its terms are nonzero. Let $\mathrm{St}(\mathrm{fn})=\{\mathsf v\in\mathsf H:\mathrm{fn}(\mathsf u\maths... | s5.shared.classintegraleqofle | s5 | 3 |
| `\mathrm{vac}` |  | fixed | context: …nents $x_{i,w}$ at the infinite places $w$ and finite part $x_{i,f}$: $\mathrm{vac}(x)=\exp\bigl(-\sum_i\sum_w\pi\operatorname{Im}(\Phi_w(\jmath))\... | s4.data.c0.inner | s4.data | 3 |
| `\mathsf{c}` |  | fixed | context: …i}$ and $n'=(n'_\tau)_{\tau\in\Phi}$ families of finite row sets, and $\mathsf c=(\mathsf c_\tau(h))_{\tau\in\Phi,\,h\in\mathbb N}$ natural numbers... | s5.shared.refl | s5 | 17 |
| `\mathsf{e}` |  | fixed | context: …in the sense of [[the coefficient lemma\|s5.A.projsize.coef]]: writing $\mathsf e(\mathfrak t)$ for the coefficient of $\mathfrak t\in\mathsf J$ in... | s5.shared.ischar | s5 | 1 |
| `\Phi` |  | generic | the group of infinite places of E; Phi_v the CM type embeddings (s5.defs.field) | s4.data | s4.data | 3 |
| `\Phi` |  | generic | context: …3. there is a meromorphic function $\Phi$ on $\mathbb C$ with $\Phi(s)=\int_0^\infty \mathcal E(v)e^{(1-s)v}\,dv$ for $\operatorname{Re}s>2$;… | def.polar | shared | 3 |
| `\pi_G` |  | fixed | algebraic integer of K with pi_G conj(pi_G) = g_0 g_1 (Section 5: pi_g) | s4.data | s4.data | 1 |
| `\psi_f` |  | generic | context: …y_i$ in the commutative ring $\mathbb A_f(E)$, the character value is $\psi_f(\jmath\alpha\bar\alpha\,c_0\tfrac12\langle y\|y\rangle)=\mathrm{sc}(y... | s4.data.c0.inner | s4.data | 3 |
| `\sigma` |  | generic | an infinite place of E (sigma, tau, rho thick places); Aut C in Section 5 | s4.data | s4.data | 13 |
| `\tau` |  | generic | an infinite place of E (a top) | s4.data | s4.data | 10 |
| `\xi` | **R** | fixed | Dirichlet characters [reserved] | Step 18 worker brief | paper | 1 |
| `\zeta` |  | generic | context: …ta\ge0$ be an integer, with $N_1=3^{c'}2^{\eta}N_0$, $E=K(\zeta)$ and $\zeta=\zeta_{N_1}$ formed from it as in [[the places as a group\|s4.remeq.id... | s5.shared.differentgeneral | s5 | 7 |
| `\zeta_N_1` |  | fixed | a primitive N_1-th root of unity | s4.data | s4.data | 2 |
| `A` |  | generic | context: …- *Area and hermitian form.* $A(\mathscr Z)=\|\operatorname{Im}(\bar o_1o_2)\|>0$, and $H(l,z)=\frac{\pi}{A(\mathscr Z)}\,z\,\bar l$ for $l,z\in\ma... | s4.data.c0.cm | s4.data | 3 |
| `a` |  | fixed | the least multiple of N_1 that is >= xb | s4.data | s4.data | 28 |
| `b` |  | fixed | the scale b = e^{log b} of the admissible data | s4.data | s4.data | 19 |
| `c` |  | fixed | the constant c = C_0 + (2d+6) + N_0 + \|c_CS\| + ... ; in Section 5 also labels c, c_x and column letters | s4.data | s4.data | 17 |
| `c'` |  | fixed | c' = floor(log_3 eta) + 5 | s4.data | s4.data | 4 |
| `c_CS` |  | fixed | c_CS = gamma - Re L'/L(1, chi_K) | s4.data | s4.data | 1 |
| `D` | **R** | fixed | the dimension of the space of rows [reserved] | Step 18 worker brief | paper | 2 |
| `d` |  | fixed | the fixed prime d = 7 mod 8 (parameter) | def.lambda | shared | 23 |
| `E` |  | fixed | the field E = K(zeta_{N_1}) | s4.data | s4.data | 51 |
| `E` |  | generic | context: …nent).** *Let $\eta\ge0$ be an integer, with $N_1=3^{c'}2^{\eta}N_0$, $E=K(\zeta)$ and $\zeta=\zeta_{N_1}$ formed from it as in [[the places as a g... | s5.shared.differentgeneral | s5 | 51 |
| `e` |  | generic | context: …ts $0$ and finite part $(\alpha y_i)_i$, so the exponential factor is $e^0=1$, the condition reads $y_i\in\widehat{\mathcal O}_E$ for every $i$, an… | s4.data.c0.inner | s4.data | 23 |
| `e'` |  | generic | context: …he pair theta kernel\|s5.C.vol.rows.crude.grid.lib.hom]]); let $e$ and $e'$ be functions on $G_\infty(s)$ and $G_\infty(s')$, and $\Phi_\star\in… | s5.shared.formrepformlift | s5 | 1 |
| `F` |  | generic | context: …_{N_1}$ its derivative, $\mathrm{dv}=\mathrm{cyc}'_{N_1}(\zeta)$, and $F=\mathbb Q(\zeta)\subseteq E$. Then:*… | s5.shared.differentgeneral | s5 | 13 |
| `f` |  | fixed | the number of infinite places of E | s4.data | s4.data | 43 |
| `g_0` |  | fixed | the prime g_0 of the data | s4.data | s4.data | 8 |
| `g_1` |  | fixed | the prime g_1 of the data | s4.data | s4.data | 8 |
| `g_i` |  | fixed | the primes g_0, g_1 of the data | s4.data | s4.data | 3 |
| `H` |  | generic | context: …mitian form.* $A(\mathscr Z)=\|\operatorname{Im}(\bar o_1o_2)\|>0$, and $H(l,z)=\frac{\pi}{A(\mathscr Z)}\,z\,\bar l$ for $l,z\in\mathbb C$.… | s4.data.c0.cm | s4.data | 6 |
| `i` |  | generic | context: …10. *congruence:* $g_i\equiv1\pmod{N_1d}$ for $i=0,1$;… | s4.data | s4.data | 30 |
| `K` |  | fixed | the field K = Q(sqrt(-d)); in Section 5 also K_0, K(w,H), K_col for levels | def.lambda | shared | 16 |
| `k` | **R** | fixed | the rank k = r + 1 - m | s4.data | s4.data | 11 |
| `k` | **R** | fixed | the rank k = r + 1 - m [reserved] | Step 18 worker brief | paper | 11 |
| `l` |  | generic | context: …$\mathrm{ew}:\mathrm{Tp}\to\mathbb Z$, $\mathrm{gp}\in\mathbb R$, and $l=(l_\tau)_{\tau\in\mathrm{Tp}}$ functions $l_\tau:n\to\mathbb Z$. Assume (h... | s5.shared.existsishcparamofle | s5 | 19 |
| `M_\omega` |  | fixed | M_omega = (N_0 d)^{eta+6} | s4.data | s4.data | 6 |
| `m` |  | fixed | the number of theta lifts, m = 2^{j+1}, sqrt x <= m <= 2 sqrt x | s4.data | s4.data | 22 |
| `N_0` |  | fixed | the parameter N_0 (Theorem 3.1) | s4.data | s4.data | 5 |
| `N_1` |  | fixed | N_1 = 3^{c'} 2^eta N_0 | s4.data | s4.data | 14 |
| `n` |  | generic | context: …da(n)$. Concretely, for $n\equiv1$ mod $M$: $\lambda_M(n)=2\log p$ if $n=p^j$ with $(p/d)=-1$ and $j$ odd; $\lambda_M(n)=\log d$ if $n$ is a power… | def.lambda | shared | 30 |
| `n` |  | generic | context: …$V$ be a standard hermitian space over $E$ with basis indexed by $I$, $n=\#I$, and $\mathcal S(V)$, $e_V$, $\varrho_V$, $\theta_V$, $[\,\cdot\,]$,… | s4.data.c0.inner | s4.data | 30 |
| `n` |  | generic | context: …ter with a lower bound comes from a weight).** *Let $\mathrm{Tp}$ and $n$ be finite index sets, $\mathrm{Nn}=\#n$, $s:n\to\{\pm1\}$ signs, $\ma… | s5.shared.existsishcparamofle | s5 | 30 |
| `n'` |  | fixed | context: …are reflexive.** *Let $\Phi$ be a set, $n=(n_\tau)_{\tau\in\Phi}$ and $n'=(n'_\tau)_{\tau\in\Phi}$ families of finite row sets, and $\mathsf c=(\ma... | s5.shared.refl | s5 | 2 |
| `p` |  | generic | context: …e $p\mid N_0$, as $2$ and $3$ divide $18480$, which divides $N_0$; if $p=2$, $p\mid N_0/8$ as $N_0/8$ is even, and if $p$ is odd, $p\mid N_0=8\cd… | s4.data | s4.data | 16 |
| `r` |  | fixed | the rank r of the data, r = 3^{q+1}, x^5 <= r <= 3x^5 | s4.data | s4.data | 15 |
| `s` |  | generic | context: …operatorname{Re}s>1$, continued to $\mathbb C$ (with a simple pole at $s=1$ when $\chi$ is principal). We write $\tilde L(s,\chi)=L(s,\chi)$ when… | def.L | shared | 13 |
| `V` |  | generic | context: …data inner product, the vacuum function and vacuum expansions.** Let $V$ be a standard hermitian space over $E$ with basis indexed by $I$, $n=… | s4.data.c0.inner | s4.data | 13 |
| `v` |  | generic | context: …- *Finite images.* For a finite set $I$ and $v=(v_i)_{i\in I}\in E^I$, $v^\natural=(\alpha^{-1}v_i)_{i\in I}\in\mathbb A_f(E)^I$.… | s4.data.c0.frames | s4.data | 28 |
| `v_w` |  | generic | context: …E$ the library fixes a uniformizer $\varpi_w\in E_w$: an element with $v_w(\varpi_w)=\exp(-1)$, that is $\mathrm{ord}_w(\varpi_w)=1$ in the notatio... | s5.shared.heckecharatunif | s5 | 3 |
| `w` |  | generic | the nominal weight w(sigma) = a/x or a/x_1; in Section 5 also finite places w | s4.data | s4.data | 33 |
| `x` |  | fixed | the scale x = e^{log x} of the admissible data | s4.data | s4.data | 38 |
| `x_1` |  | fixed | the scale x_1 = e^{log x_1} of the admissible data | s4.data | s4.data | 3 |

## s5.A (339 symbols)

| symbol | R | tier | meaning | defining node | scope | uses |
|---|---|---|---|---|---|---|
| `\boldsymbol{\xi}` |  | fixed | context: …*Points, cosets, updates.* A *family of real points* is $\boldsymbol\xi=(\xi_j)_{j\ge0}$ with $\xi_j\in G_\infty(s_j)$, the real points of $Y_j$; a... | s5.A.seesaw.defs | s5.A | 8 |
| `\jmath` | **R** | fixed | context: …ght). Put $t_b=(A\jmath(\xi))_b$ and $t'_b=(A\jmath(\xi'))_b$. *(H):* $\jmath(c\xi)=\jmath(c)\jmath(\xi)$ because $\jmath$ is a ring homomorphism, ... | s5.A.defs | s5.A | 25 |
| `\kappa` | **R** | fixed | the rational number of Theorem A | s5.A | s5.A | 2 |
| `\Lambda_j` |  | generic | context: …ery form of type $p_j$ on $Y_j$ is of rapid decay, and its theta lift $\Lambda_j(F)$ is a form of type $p_{j+1}$ on $Y_{j+1}$; (b) every form $\mat... | s5.A.seesaw.unfold.arrow | s5.A | 4 |
| `\lambda` |  | fixed | context: …\jmath(c)\|\,\|t_b\|$; and $\max_b(\lambda\|t_b\|)=\lambda\max_b\|t_b\|$ for $\lambda=\|\jmath(c)\|\ge0$. *(U):* $\jmath(\xi+\xi')=\jmath(\xi)+\jma... | s5.A.defs | s5.A | 7 |
| `\mathbf{b}` |  | fixed | context: …h $x$ the scale of the data; (G4) (joint invariance) for every family $\mathbf b=(b_j)_{j\ge0}$ with $b_j\in K^{(j)}$ for every $j$ and $b_j=1$ for... | s5.A.defs | s5.A | 6 |
| `\mathbf{q}` |  | fixed | context: …defs.chosen]]). For a tame character $\vartheta$, a *coset family* is $\mathbf q=(\mathbf q_j)_{j\ge0}$ with $\mathbf q_j$ a left coset of $J_j(\va... | s5.A.seesaw.defs | s5.A | 3 |
| `\mathbf{t}` |  | fixed | context: …he column level $K_{\mathrm{col}}$. A *translation tuple* is a family $\mathbf t=(\mathbf t_j)_{j\ge0}$, $\mathbf t_j$ a matrix of finite adeles of... | s5.A.defs | s5.A | 19 |
| `\mathbf{y}` |  | fixed | context: …infty(s_j)$, the real points of $Y_j$; a *family of finite points* is $\mathbf y=(\mathbf y_j)_{j\ge0}$ with $\mathbf y_j$ in the finite adelic uni... | s5.A.seesaw.defs | s5.A | 14 |
| `\mathbf{z}` |  | fixed | context: …\mathrm{gr}'$, $V$, $V'$, $s$, $\alpha$, $\Phi$, $P$, $\mathsf x$ and $\mathbf z$ be as in one unfolding step (the parent node), with index sets $\... | s5.A.seesaw.unfold.step.defs | s5.A | 11 |
| `\mathcal{O}_\jmath` |  | fixed | context: …x_{b'}\|t'_{b'}\|$; taking the maximum over $b$ gives (U). The integers $\mathcal O_\jmath=\{c\in\mathbb C:\|\jmath(c)\|\le1\}$ form a subring of $... | s5.A.defs | s5.A | 6 |
| `\mathcal{S}` |  | fixed | context: …hose weights come from [[the weight fact\|s5.defs.twist.weight]]; then $\mathcal S=\mathcal S^X_j$, $\omega=\omega^X_j$ and $\mathrm{Jet}=\mathrm{J... | s5.A.defs.chain.kernel.theta | s5.A | 25 |
| `\mathcal{S}_(j)` |  | fixed | context: …**The translated vacua, exactly.** Let $j\ge0$ and let $\mathcal S_{(j)}$ be the Schwartz-Bruhat space of $\mathrm{Hom}(I_{X_j},I_{X_{j+1}})$,… | s5.A.seesaw.defs.exact.vac.def | s5.A | 2 |
| `\mathrm{Ab}_aa` |  | fixed | context: …b}$ span the same $\hat{\mathcal O}$-lattice as those of $x_fy$), and $\mathrm{Ab}_{aa}=\mathrm{dia}_a$ for every string index $a$. Let $\mathrm a_... | s5.A.seesaw.unfold.cut.lines | s5.A | 2 |
| `\mathrm{Ab}_pq` |  | fixed | context: …hrm{dia}_a)_{0\le a<s}$ of elements of $\mathbb A_f^\times$ such that $\mathrm{Ab}_{pq}=0$ whenever $\mathrm{fo}(q)<\mathrm{fo}(p)$, $\mathrm{Ab}^{... | s5.A.seesaw.unfold.cut.lines | s5.A | 2 |
| `\mathrm{Ask}` |  | fixed | context: …with $\mathrm{Ask}(\tau)=\mathrm{Ask}_a(\tau)$ as in the data and $\mathsf U$ the cost of one direction.… | s5.A.defs | s5.A | 3 |
| `\mathrm{ask}_p` |  | fixed | context: …$$\mathrm{ask}_p(y,\sigma)=\frac{1-\chi_K(p)}2\sum_{e}\max\Bigl(\frac y{p^e}-w(-p^e\cdot\sigma),\,0\Bigr),$$… | s5.A.defs | s5.A | 3 |
| `\mathrm{a}_lat` |  | fixed | context: …and $\mathrm{Ab}_{aa}=\mathrm{dia}_a$ for every string index $a$. Let $\mathrm a_{\mathrm{lat}}=\alpha/\pi_g$ be the finite idele of the fact on th... | s5.A.seesaw.unfold.cut.lines | s5.A | 2 |
| `\mathrm{bc}` |  | fixed | context: …with $\mathrm{grade}'(b)<\mathrm{grade}(a)$. For matrices $M,M'$ put $\mathrm{bc}(M,M')=\psi_E\bigl(\tfrac{\jmath_W}2\operatorname{tr}(M'^{\sharp}M... | s5.A.seesaw.unfold.step.defs | s5.A | 2 |
| `\mathrm{Bes}` |  | fixed | context: …}}=xhx^{-1}$ (its matrix in rational coordinates). The *Bessel group* $\mathrm{Bes}(\mathrm{gr})$ is the group of $h\in G(s_V)$ such that $(h^{\mat... | s5.A.seesaw.defs | s5.A | 22 |
| `\mathrm{Bes}_f` |  | fixed | context: …$\mathrm{Bes}(\mathrm{gr})(E)=\Gamma_V\cap\mathrm{Bes}(\mathrm{gr})$; $\mathrm{Bes}_f(\mathrm{gr})=\{b\in G_f:(1,b)\in\mathrm{Bes}(\mathrm{gr})\}$.... | s5.A.seesaw.defs | s5.A | 9 |
| `\mathrm{ct}` |  | fixed | context: …- *The constant term.* $\mathrm{ct}(g,h)=\mathrm{ct}_{\mathrm{grade}'}\bigl(\omega_\alpha(g,h)f\bigr)(\mathrm{Str})$ (Lean Grading.constTermAtT, Li... | s5.A.seesaw.defs.exact.ct.def | s5.A | 5 |
| `\mathrm{ct}_j` |  | fixed | context: …where $\mathrm{ct}_j(g,h)$ is the library's constant term of $\omega_j(g,h)\Phi_j$ along the map… | s5.A.seesaw.defs | s5.A | 4 |
| `\mathrm{cut}` |  | fixed | context: …*The cut bound.* $\mathrm{cut}=g^{f\,n_m^2}$, with $g=g_0g_1$, $f$ the number of infinite places of $E$ and $n_m=k… | s5.A.seesaw.defs | s5.A | 8 |
| `\mathrm{dia}` |  | fixed | context: …matrix $\mathrm{Ab}\in GL_{Y_{\mathsf i}}(\mathbb A_f)$ and a family $\mathrm{dia}=(\mathrm{dia}_a)_{0\le a<s}$ of elements of $\mathbb A_f^\times$... | s5.A.seesaw.unfold.cut.lines | s5.A | 6 |
| `\mathrm{err}` |  | fixed | context: …dot\frac ap$ otherwise. The *allowed loss* of a natural number $p$ is $\mathrm{err}(p)=3\,\mathrm{loss}(p)$ if $p\in\mathrm{NS}$; $\mathrm{err}(p)=... | s5.A.defs | s5.A | 4 |
| `\mathrm{Ev}` |  | fixed | context: …d Weil action of $(Y_j,Y_{j+1})$ for the character of lift $j+1$; and $\mathrm{Ev}(\vartheta,\mathbf y)=\bigotimes_{i\le\varrho}\mathrm{Ev}_i(\vart... | s5.A.seesaw.defs | s5.A | 5 |
| `\mathrm{Ev}_i` |  | fixed | context: …gsOfY.lean:206, which is $0$ for $i>\varrho$). The evaluated datum is $\mathrm{Ev}_i(\vartheta,\mathbf y)=\mathrm{Eval}_R\bigl(\omega^f_{2i}(\mathb... | s5.A.seesaw.defs.exact.eval.def | s5.A | 10 |
| `\mathrm{fi}` |  | fixed | context: …$$\mathrm{fk}^{\mathsf H}J_V\,\mathrm{fk}=0,\qquad\mathrm{fl}^{\mathsf H}J_V\,\mathrm{fl}=0,\qquad\mathrm{fl}^{\mathsf H}J_V\,\mathrm{fk}=1,\qquad\... | s5.A.seesaw.defs.exact.eval.shared.spacesplitting | s5.A | 3 |
| `\mathrm{fk}` |  | fixed | context: …e $(\mathrm{fk},\mathrm{fl},\mathrm{fi})$ of matrices over $E$, where $\mathrm{fk}$ and $\mathrm{fl}$ have rows indexed by $\mathsf n$ and columns ... | s5.A.seesaw.defs.exact.eval.shared.spacesplitting | s5.A | 3 |
| `\mathrm{fl}` |  | fixed | context: …$$\mathrm{fk}^{\mathsf H}J_V\,\mathrm{fk}=0,\qquad\mathrm{fl}^{\mathsf H}J_V\,\mathrm{fl}=0,\qquad\mathrm{fl}^{\mathsf H}J_V\,\mathrm{fk}=1,\qquad\... | s5.A.seesaw.defs.exact.eval.shared.spacesplitting | s5.A | 5 |
| `\mathrm{fo}` |  | fixed | context: …[[the fact on the spaces\|s5.defs.theta.spaces]]). The *flag order* is $\mathrm{fo}(a)=4a+1$ for a string index $a$ and $\mathrm{fo}(p)=2s$ for $p\... | s5.A.seesaw.unfold.cut.lines | s5.A | 3 |
| `\mathrm{gain}` |  | fixed | context: …$$\mathrm{gain}(p)=m\Bigl(\sum_{\tau\in\mathrm{tops}}\mathrm{ask}_p(a,\tau)+k\,\mathrm{forced}(p)\Bigr).$$… | s5.A.defs | s5.A | 7 |
| `\mathrm{gauge}_\jmath` |  | fixed | context: …Indeed $\mathrm{gauge}_\jmath(g,\xi)=\max_b\|(A\,\jmath(\xi))_b\|$ for a matrix $A$ over $\mathbb C_\ell$ depending only on $g$ (and the… | s5.A.defs | s5.A | 20 |
| `\mathrm{gr}` |  | fixed | context: …ith signs $s_V$ ([[the unitary groups\|s5.defs.unitary]]). A *grading* $\mathrm{gr}$ of $V$ consists of a set $X$, a string length $s\in\mathbb N$,... | s5.A.seesaw.defs | s5.A | 27 |
| `\mathrm{incl}_X` |  | fixed | context: …-1)_{ik}=0$ whenever $\mathrm{grade}(i)\le\mathrm{grade}(k)$. The map $\mathrm{incl}_X=\mathrm{incl}^{\mathrm{gr}}_X$ from the adelic unitary group... | s5.A.seesaw.defs | s5.A | 8 |
| `\mathrm{Jet}` |  | fixed | context: …t.weight]]; then $\mathcal S=\mathcal S^X_j$, $\omega=\omega^X_j$ and $\mathrm{Jet}=\mathrm{Jet}_j$.… | s5.A.defs.chain.kernel.theta | s5.A | 2 |
| `\mathrm{loss}` |  | fixed | context: …number $p\ge1$ is *short* if $m\mid p-1$ or $m\mid p+1$. For $p\ge1$, $\mathrm{loss}(p)=f(\log b)^2\cdot\frac ap\cdot m$ if $p$ is short and $\math... | s5.A.defs | s5.A | 6 |
| `\mathrm{lt}_a` |  | fixed | context: …$$\mathrm{lt}_a=\bigl(\mathrm a_{\mathrm{lat}}/\overline{\mathrm a_{\mathrm{lat}}}\bigr)^{\mathrm{xp}_{\mathsf i}}\,\mathrm{cf}_a,\qquad \mathrm{cf... | s5.A.seesaw.unfold.cut.lines | s5.A | 4 |
| `\mathrm{NS}` |  | fixed | context: …*Nonsplit primes and gains.* $\mathrm{NS}$ is the set of primes $p<x_1$ with $\chi_K(p)\ne1$ ($\chi_K$ as in [[t… | s5.A.defs | s5.A | 8 |
| `\mathrm{per}` |  | fixed | context: …y the data for $\eta$, as in [[the constant of the jets\|s4.data.c0]]: $\mathrm{per}=s_1\,(2\pi/\sqrt d)^{1/2}/\Omega_0$, where $\Omega_0$ and $(2\... | s5.A.size.defs | s5.A | 4 |
| `\mathrm{Res}` |  | fixed | context: …aic forms on $I_{X_m}$ of weight $(\mathsf c,e_m)$. The *restriction* $\mathrm{Res}$ sends an algebraic form $F$ on $I_{X_m}$ of weight $(\mathsf c... | s5.A.defs | s5.A | 13 |
| `\mathrm{rev}'` |  | fixed | context: …if $\mathrm{wd}(\mathrm{rev}'(b))=-\mathrm{wd}(b)$ for all $b$, where $\mathrm{rev}'$ is the string reversal of $\mathrm{gr}'$ (it fixes the indice... | s5.A.seesaw.unfold.step.defs | s5.A | 2 |
| `\mathrm{RV}` |  | fixed | context: …rtheta,\mathbf y)\in\mathscr M$. For a translation tuple $\mathbf t$, $\mathrm{RV}(\mathbf t)=\bigotimes_{i\le\varrho}\tau_N\bigl(\Phi^{\mathbf t}_... | s5.A.seesaw.defs | s5.A | 5 |
| `\mathrm{sh}_gr` |  | fixed | context: …N_{\mathrm{gr}}$ and constant $c=c_{\mathrm{gr}}$, the *shift matrix* $\mathrm{sh}_{\mathrm{gr}}$ is the square matrix over $E$ on the index set of... | s5.A.seesaw.defs.exact.shift | s5.A | 3 |
| `\mathrm{Str}` |  | fixed | context: …- *The string map.* $\mathrm{Str}$ is the $\mathscr Q'\times\mathscr Q$ matrix over $E$, embedded in the… | s5.A.seesaw.defs.exact.ct.def | s5.A | 5 |
| `\mathrm{Str}_ba` |  | fixed | context: …index $b$ of $\mathrm{gr}'$ and a string index $a$ of $\mathrm{gr}$, $\mathrm{Str}_{ba}=0$ for $b\ne a$ and $\mathrm{Str}_{aa}=u_a v_a$, where $u_a... | s5.A.seesaw.unfold.step.defs | s5.A | 2 |
| `\mathrm{st}` |  | fixed | context: …*Height per row.* For a natural number $j$ let $\mathrm{st}(j)=\log(j!)-j\log(\Omega/g)$, with $g=g_0g_1$ and $\Omega$ [[the period\|s5.defs.omega]... | s5.A.defs | s5.A | 5 |
| `\mathrm{tf}` |  | fixed | context: …fn}(g)\text{ for all }g\in G_f\}$ is open. Let $\mathsf a\in G_f$ and $\mathrm{tf}(g)=\mathrm{fn}(g\mathsf a)$. Then $\mathrm{Stab}(\mathrm{tf})$ i... | s5.A.size.sum.classes.equiv.transl | s5.A | 3 |
| `\mathrm{vac}` |  | fixed | context: …meters.intVacuum, line 49). It lies in $\mathcal S^X_j=\mathcal W_f$: $\mathrm{vac}=\mathrm{FH}(0)\mathrm{vac}$ lies in $\mathcal W_f$ by its defin... | s5.A.seesaw.defs.exact.vac.def | s5.A | 2 |
| `\mathrm{wd}` |  | fixed | context: …* is a function $\mathrm{wd}:\mathscr Q'\to\mathbb Z$; it is *odd* if $\mathrm{wd}(\mathrm{rev}'(b))=-\mathrm{wd}(b)$ for all $b$, where $\mathrm{r... | s5.A.seesaw.unfold.step.defs | s5.A | 7 |
| `\mathrm{xp}_\mathsf{i}` |  | fixed | context: …rm{lat}}=\alpha/\pi_g$ be the finite idele of the fact on the spaces, $\mathrm{xp}_{\mathsf i}=\lfloor(m-\mathsf i+1)/2\rfloor$, and for a string i... | s5.A.seesaw.unfold.cut.lines | s5.A | 2 |
| `\mathscr{C}` |  | fixed | context: …athscr C:\mathscr X\to\mathbb C$ is *admissible for $(A;n,d,p,B)$* if $\mathscr C(\mathsf x)=0$ for $\mathsf x\notin A$, $d\,\mathscr C(\mathsf x)\... | s5.A.seesaw.defs | s5.A | 2 |
| `\mathscr{M}` |  | fixed | context: …initions for Theorem A\|s5.A.defs]]), which is bilinear in $(\Phi,F)$. $\mathscr M=\bigotimes_{i=0}^{\varrho}\bigl(\mathcal S^X_{2i}\otimes\mathcal... | s5.A.seesaw.defs | s5.A | 4 |
| `\mathscr{X}` |  | fixed | context: …*Admissible combinations.* Let $\mathscr X$ be a set, $A\subseteq\mathscr X$, $v:\mathscr X\to\mathscr V$ a map t… | s5.A.seesaw.defs | s5.A | 2 |
| `\mathsf{c}` |  | fixed | context: …c'_\tau(i)=0$ for $i<q$; $e^Y_\tau=e_\tau+\mathsf c'_\tau(\#n)$. Put $\mathsf c=\mathsf d+\mathsf c'$ (a weight on $I_{n^\sharp}$) and use $\mathsf... | s5.A.defs.chain.res.branch.exist | s5.A | 50 |
| `\mathsf{h}` |  | fixed | context: …integers and weights of the data\|s5.defs.weights]] ($k$, $t$, $h_2$, $\mathsf h=2h_2$, $n_j=k+j(t+1)$, $w_j$, the column weight $\mathsf c$, the k... | s5.A.size.defs | s5.A | 6 |
| `\mathsf{i}` |  | fixed | context: …i}\circ\cdots\circ L_1$ on principal forms on $Y_0$ (the identity for $\mathsf i=0$), so $\Lambda^{(m)}_\vartheta$ is that of [[the chain of theta ... | s5.A.seesaw.defs | s5.A | 15 |
| `\mathsf{O}` |  | fixed | context: …*Index dividing an element.* Let $\mathsf O$ be a commutative ring, $\mathfrak V$ an $\mathsf O$-module, $\mathfra… | s5.A.defs | s5.A | 3 |
| `\mathsf{p}` |  | fixed | context: …{fk},\mathrm{fl},\mathrm{fi})$ of $V$ over $V_0$ with frame index set $\mathsf p$ be as in [[splittings of a hermitian space\|s5.A.seesaw.defs.exac... | s5.A.seesaw.defs.exact.eval.shared.spacesplittinghomtarget | s5.A | 3 |
| `\mathsf{x}_j` |  | fixed | context: …$$\mathsf W^{\mathrm{gr}}_{j+1}[\vartheta,\varphi,\boldsymbol\xi,\mathbf y](h)=\int_{[\mathrm{Bes}(\mathrm{gr}_j)]}\mathsf W^{\mathrm{gr}_j}_j[\var... | s5.A.seesaw.defs | s5.A | 2 |
| `\omega` |  | generic | context: …weight fact\|s5.defs.twist.weight]]; then $\mathcal S=\mathcal S^X_j$, $\omega=\omega^X_j$ and $\mathrm{Jet}=\mathrm{Jet}_j$.… | s5.A.defs.chain.kernel.theta | s5.A | 33 |
| `\omega_\alpha` |  | generic | context: …alpha_n$ of $U(1)(\mathbb A)$, and $(g,h)\in G(s_V)\times G(s_{V'})$, $\omega_\alpha(g,h)=\alpha_{\mathscr Q}(\det h)\,\alpha_{\mathscr Q'}(\det g)... | s5.A.seesaw.defs.exact.ct.def | s5.A | 6 |
| `\omega_\mathbf{b}` |  | generic | context: …{\mathrm b}_i$). For $\mathbf b=(b_j)_{j\ge0}$ with $b_j\in K^{(j)}$, $\omega_{\mathbf b}=\bigotimes_i\bigl(\omega^X_{2i}(b_{2i},b_{2i+1})\otimes\o... | s5.A.seesaw.defs | s5.A | 3 |
| `\tau_N` |  | generic | context: …$$\tau_N=\sum_{\mathsf y}\mathrm{FH}(z_{\mathsf y})\otimes\mathrm{FH}(z'_{\mathsf y}),$$… | s5.A.seesaw.defs.exact.vac.def | s5.A | 9 |
| `\vartheta` |  | generic | context: …on the definite chain\|s5.A.defs.chain]]). A *good datum for a twist* $\vartheta=(\mu_\vartheta,Q,\psi)$ is such a $\Psi$ with: (G1) every tuple $\... | s5.A.defs | s5.A | 51 |
| `a` |  | generic | context: …ring, and for string indices $a,b$ its entry is $-N_{\mathrm{gr}}$ if $a=b=s-1-b$, $1$ if $a=s-1-b\ne b$, and $0$ otherwise. The *grade* of an inde... | s5.A.seesaw.defs | s5.A | 64 |
| `b` |  | generic | context: …gr}$ (string length $s$): $0$ if $b\ne a$ as numbers, and $u_av_a$ if $b=a$, with $u_a=1$ if "$s$ is odd" and "$2a+1<s$" are both true or both fa… | s5.A.seesaw.defs.exact.ct.def | s5.A | 47 |
| `b_j` |  | fixed | context: …ily $\mathbf b=(b_j)_{j\ge0}$ with $b_j\in K^{(j)}$ for every $j$ and $b_j=1$ for $j\ge m$, and every $\mathbb C$-linear map $\mathfrak f$ from $\b… | s5.A.defs | s5.A | 5 |
| `c` |  | generic | context: …e kernel of lift $j+1$: $n=X_j$, $n'=X_{j+1}$, $e=e_j$, $e'=e_{j+1}$, $c=\bar\pi_g\cdot\mathrm{per}$, the lift-weight condition is [[the proved lem... | s5.A.defs.chain.kernel.theta | s5.A | 40 |
| `E` |  | generic | context: …- *Mean over the rational vectors.* $E^{\mathscr Q'\times\mathscr Q}$, embedded diagonally, is a subgroup of the adelic vectors $\mathbb A^… | s5.A.seesaw.defs.exact.ct.def | s5.A | 72 |
| `e` |  | generic | context: …inear in $\Phi$. For the kernel of lift $j+1$: $n=X_j$, $n'=X_{j+1}$, $e=e_j$, $e'=e_{j+1}$, $c=\bar\pi_g\cdot\mathrm{per}$, the lift-weight condit… | s5.A.defs.chain.kernel.theta | s5.A | 36 |
| `e'` |  | generic | context: …$\Phi$. For the kernel of lift $j+1$: $n=X_j$, $n'=X_{j+1}$, $e=e_j$, $e'=e_{j+1}$, $c=\bar\pi_g\cdot\mathrm{per}$, the lift-weight condition is [[... | s5.A.defs.chain.kernel.theta | s5.A | 7 |
| `F` |  | generic | context: …5.defs.theta.datum.defs]]); an element $F\in\mathcal S$ has the value $F(y')=\theta(\mathrm{He}(y')F)$ at an adelic vector $y'$, $\theta$ the libra... | s5.A.seesaw.defs.exact.ct.def | s5.A | 30 |
| `f` |  | generic | context: …m{gr}'$ the grading of $Y_{j+1}$ of the stage function being defined, $f=\Phi_j$, and $\alpha_n=\nu_{j+1}(\vartheta)\,\mathfrak u^{\lfloor\#n/2\rfl... | s5.A.seesaw.defs.exact.ct.def | s5.A | 109 |
| `G'` |  | fixed | context: …**The quotient measure.** Let $G'$ be a group with a measurable space structure, $N\subseteq G'$ a subgr… | s5.A.seesaw.unfold.sum.qm | s5.A | 4 |
| `g` |  | generic | context: …atural number $j$ let $\mathrm{st}(j)=\log(j!)-j\log(\Omega/g)$, with $g=g_0g_1$ and $\Omega$ [[the period\|s5.defs.omega]]. The *height per row* is… | s5.A.defs | s5.A | 93 |
| `g_x` |  | generic | context: …1}$, and for each place $w_x$ of $P_\vartheta$ ($x\in C\sqcup Q$) let $g_x=\mathrm{red}_{w_x}\mathfrak a$ and $g'_x=\mathrm{red}_{w_x}\mathfrak a'$... | s5.A.seesaw.out.fac | s5.A | 4 |
| `H` |  | generic | context: …**Unfolding in stages.** *Let $G'$ and $H$ be locally compact, second countable, Hausdorff topological groups wi… | s5.A.seesaw.unfold.sum.stages | s5.A | 13 |
| `h` |  | generic | context: …i_N)^{-n_\tau}\,\mathsf b\,F(\mathrm{diag}(h,1))$ on $I_{Y_m}$, where $h\mapsto\mathrm{diag}(h,1)$ uses a fixed bijection of $Y_m$ with the indices... | s5.A.defs | s5.A | 66 |
| `h_0` |  | fixed | context: …$$h_0=m\Bigl(\sum_{\tau\in\mathrm{tops}}\bigl(\mathrm{st}(a)-\mathrm{Ask}(\tau)\bigr)+k\,\mathsf U\Bigr)-\#\mathrm{tops}\cdot a\log N ,$$… | s5.A.defs | s5.A | 4 |
| `i` |  | generic | context: …i+1}\to Y_{2i+2}$ (the middle pair for $i<\varrho$, the last pair for $i=\varrho$) applied to the product of the moved finite data $\omega^f_{2i}(\... | s5.A.seesaw.defs | s5.A | 57 |
| `J_j` |  | fixed | context: …rticular $m=2\varrho+2$ (Part 0 of the proof of the seesaw identity), $J_j=J_j(\vartheta)$ is the principal level at the places of $P_\vartheta$ on... | s5.A.seesaw.defs | s5.A | 5 |
| `j` |  | generic | context: …**The finite twisted Weil action, exactly.** Let $j\ge0$, $\vartheta$ a tame character, and $\nu_{j+1}(\vartheta)$ the charact… | s5.A.seesaw.defs.exact.weil.def | s5.A | 61 |
| `M'` |  | fixed | context: …W}2\operatorname{tr}(M'^{\sharp}M)\bigr)$, $M'^\sharp$ the adjoint of $M'$ for the hermitian forms of $V$ and $V'$ (the library's bicharacter of… | s5.A.seesaw.unfold.step.defs | s5.A | 2 |
| `m` |  | generic | context: …s]] and of [[the definitions for Theorem A\|s5.A.defs]]; in particular $m=2\varrho+2$ (Part 0 of the proof of the seesaw identity), $J_j=J_j(\varth... | s5.A.seesaw.defs | s5.A | 59 |
| `N_gr` |  | fixed | context: …of real and finite points. For a grading $\mathrm{gr}$ of $Y_0$ with $N_{\mathrm{gr}}=N$ and string length $2\varrho+1$,… | s5.A.seesaw.defs | s5.A | 12 |
| `n` |  | generic | context: …ps, hence $\mathbb C$-linear in $\Phi$. For the kernel of lift $j+1$: $n=X_j$, $n'=X_{j+1}$, $e=e_j$, $e'=e_{j+1}$, $c=\bar\pi_g\cdot\mathrm{per}$,… | s5.A.defs.chain.kernel.theta | s5.A | 53 |
| `n'` |  | fixed | context: …$\mathbb C$-linear in $\Phi$. For the kernel of lift $j+1$: $n=X_j$, $n'=X_{j+1}$, $e=e_j$, $e'=e_{j+1}$, $c=\bar\pi_g\cdot\mathrm{per}$, the lift-... | s5.A.defs.chain.kernel.theta | s5.A | 8 |
| `n_\tau` |  | fixed | context: …$$n_\tau=\sum_{h:\ 0<h<n_m}\bigl(\mathsf c_\tau(h)\mathbin{\dot-}\mathsf c'(h)\bigr)+e_m(\tau)\in\mathbb Z ;$$… | s5.A.size.defs | s5.A | 6 |
| `n_j` |  | fixed | context: …chain and good data.* For every $j\ge0$ let $X_j$ be an index set of $n_j=k+j(t+1)$ elements, $n_j-1$ indices and one last index $\ast$ ($X_0$ is t... | s5.A.defs | s5.A | 12 |
| `n_m` |  | fixed | context: …_m^2}$, with $g=g_0g_1$, $f$ the number of infinite places of $E$ and $n_m=k+m(t+1)$.… | s5.A.seesaw.defs | s5.A | 18 |
| `P` |  | generic | context: …n $P$ on $G(s_V)$ is *generic for $\mathrm{gr}$* if it is continuous, $P(\digamma h)=P(h)$ for $\digamma\in\mathrm{Bes}(\mathrm{gr})(E)$, and $P(uh... | s5.A.seesaw.defs | s5.A | 11 |
| `p` |  | generic | context: …the sum over the integers $e\ge1$ with $e$ odd or $p=d$, with $w$ and $-p^e\cdot\sigma$ as in the data. Only finitely many te… | s5.A.defs | s5.A | 27 |
| `Q` |  | generic | context: …rtheta$ and every place $\jmath$ of $\mathbb C$ above $\ell$; (G3) if $Q=\emptyset$, $\sum_{\mathbf t}\|\sigma(\Psi(\mathbf t))\|\le\exp(x^{60})$ f... | s5.A.defs | s5.A | 17 |
| `s` |  | generic | context: …**The lines at a stage.** Let $0\le\mathsf i\le2\varrho+1$, $s=2\varrho+1-\mathsf i$ the string length of $\mathrm{gr}_{\mathsf i}$, and $G_f$ the ... | s5.A.seesaw.unfold.cut.lines | s5.A | 30 |
| `u` |  | generic | context: …C5) (Normalization.) Let $a,\mathfrak Z\in\mathbb C$ and $d\ne0$; put $u=(a\mathfrak Z/d)^{-1}$ if $a\mathfrak Z\ne0$ and $u=1$ if $a\mathfrak Z=0$... | s5.A.seesaw.comb | s5.A | 35 |
| `u_a` |  | generic | context: …length $s$): $0$ if $b\ne a$ as numbers, and $u_av_a$ if $b=a$, with $u_a=1$ if "$s$ is odd" and "$2a+1<s$" are both true or both false and $u_a=c… | s5.A.seesaw.defs.exact.ct.def | s5.A | 3 |
| `V` |  | generic | context: …*Gradings and Bessel groups.* Let $V=(J,x)$ be a hermitian space with a point on an index set $\mathscr Q$ with s… | s5.A.seesaw.defs | s5.A | 41 |
| `V''` |  | fixed | context: …**The finite evaluation of a pair of arrows, exactly.** Let $V,V',V''$ be hermitian spaces with a point with gradings $\mathrm{gr},\mathrm{g… | s5.A.seesaw.defs.exact.eval.def | s5.A | 3 |
| `V_0` |  | fixed | context: …a point over $E$ on a finite index set $\mathsf n$ with signs $s_V$, $V_0=(J_{V_0},x_{V_0})$ one on a finite index set $\mathsf n_0$ with signs $s_... | s5.A.seesaw.defs.exact.eval.shared.spacesplitting | s5.A | 3 |
| `X` |  | generic | context: …f i}$ is the grading of $Y_{\mathsf i}$ fixed once in the proof, with $X=X_{\mathsf i}$, string length $2\varrho+1-\mathsf i$ and $N_{\mathrm{gr}_{... | s5.A.seesaw.defs | s5.A | 35 |
| `X_2i` |  | fixed | context: …- *The sum $\tau_N$.* For $i\ge0$, write $X_{2i}=X^\circ\sqcup\{\ast\}$ and $X_{2i+2}=X^{\circ\circ}\sqcup\{\ast\}$ with $\ast$ the last inde… | s5.A.seesaw.defs.exact.vac.def | s5.A | 10 |
| `X_2i+2` |  | fixed | context: …sum $\tau_N$.* For $i\ge0$, write $X_{2i}=X^\circ\sqcup\{\ast\}$ and $X_{2i+2}=X^{\circ\circ}\sqcup\{\ast\}$ with $\ast$ the last index. $\tau_N$ i... | s5.A.seesaw.defs.exact.vac.def | s5.A | 6 |
| `X_j` |  | fixed | context: …*The definite chain and good data.* For every $j\ge0$ let $X_j$ be an index set of $n_j=k+j(t+1)$ elements, $n_j-1$ indices and one l… | s5.A.defs | s5.A | 30 |
| `x_f` |  | fixed | context: …f i}$ ([[the objects of the seesaw proof\|s5.A.seesaw.defs]]), and let $x_f\in GL_{Y_{\mathsf i}}(\mathbb A_f)$ be the finite part of the point of ... | s5.A.seesaw.unfold.cut.lines | s5.A | 5 |
| `z` |  | generic | context: …C$. A vector $z\in\mathscr V$ lies in $\mathrm{Adm}(v,A;n,d,p,B)$ if $z=\sum_{\mathsf x}\mathscr C(\mathsf x)v(\mathsf x)$ for some such $\mathscr ... | s5.A.seesaw.defs | s5.A | 37 |
| `\beta` |  | fixed | beta(sigma) = b_1 (thick) or b_2 (s5.C.tw.fit (b): also a real denominator bound) | s5.defs.weights | s5.defs | 7 |
| `\chi_K` |  | fixed | the Legendre symbol mod d, chi_K(n) = (n/d) | def.lambda | shared | 6 |
| `\chi_K` |  | generic | context: …elf otherwise (those terms vanish anyway: every prime $p\mid N_1$ has $\chi_K(p)=1$ (every such $p$ divides $(d+1)/4$: since $d\equiv N_0/2-1\pmod{... | s4.data | s4.data | 6 |
| `\chi_\vartheta` |  | fixed | the character of the last stage | s5.defs.theta | s5.defs | 1 |
| `\delta` |  | generic | the index bound delta (index at most delta); delta_l its parts | s5.defs | s5.defs | 7 |
| `\delta` |  | generic | context: …**Proof of Theorem 4.4.** Let $y_1,\dots,y_n$ and $\delta$ be as in Lemma 5.1, recall $D>0$ (Theorem B) and $\mathcal L=fa(\log… | s5.proof | s5 | 7 |
| `\delta_\ell` |  | generic | the function l -> delta_l of the index | s5.defs | s5.defs | 1 |
| `\ell` |  | generic | a prime l (index; Theorem C); in s5.scale, l = log b | s5.defs | s5.defs | 27 |
| `\ell` |  | generic | context: …or several variables). For $g\in\mathbb C[\![X]\!]$ and a linear form $\ell=\sum_yc_yz_y$ in finitely many variables, $g(\ell)$ is the power series... | s4.data.c0.cm | s4.data | 27 |
| `\eta` |  | generic | the exponent eta of the data (Section 5 poincare: also the frame element) | s4.data | s4.data | 2 |
| `\Gamma_V` |  | generic | the rational points of the hermitian space V | s5.defs.unitary | s5.defs | 5 |
| `\iota` | **R** | fixed | the isomorphism Phi = (Z/N_1)^x of s4.data; in Section 5 reserved for C = Qbar_l | s4.data | s4.data | 1 |
| `\iota` | **R** | fixed | isomorphisms C = Qbar_l (Theorem C) [reserved] | Step 18 worker brief | paper | 1 |
| `\jmath` | **R** | fixed | context: …\mathcal W_f(V)$ as in the statement of the constant of the jets. Let $\jmath\in E$ and $c_0\in E$ be the elements of the Weil data of $E$ (with $\... | s4.data.c0.inner | s4.data | 25 |
| `\jmath` | **R** | fixed | context: …\tau$ is applied to each entry of the $w_\tau$-component of $g^{-1}$, $\jmath(\xi)=(\jmath(\xi_b))_b$, and $\mathcal W_{\mathsf c,e}$ is that of [[... | s5.defs.integral | s5.defs | 25 |
| `\jmath` | **R** | fixed | places of C above l, ring homomorphisms C -> C_l (the index) [reserved] | Step 18 worker brief | paper | 25 |
| `\kappa` | **R** | fixed | the rational number of Theorem A [reserved] | Step 18 worker brief | paper | 2 |
| `\Lambda` |  | generic | von Mangoldt's function (Section 5: Lambda_j the theta lift integral) | def.lambda | shared | 10 |
| `\Lambda_j` |  | fixed | the theta lift integral | s5.defs.theta | s5.defs | 4 |
| `\lambda` |  | fixed | lambda = m (1/f) sum log w(v) + (m-1) log(g rd_E / 2pi) - (15/2) log b | s5.defs.level | s5.defs | 7 |
| `\mathbb{A}` |  | generic | the adeles of E (A_f the finite adeles) | s5.defs.field | s5.defs | 12 |
| `\mathbb{A}_f` |  | generic | the finite adeles of E | s5.defs.field | s5.defs | 14 |
| `\mathbb{C}_\ell` |  | generic | the completion of an algebraic closure of Q_l | s5.defs.field | s5.defs | 8 |
| `\mathbf{e}` | **R** | fixed | the good idempotent e^good | s5.defs.chosen | s5.defs | 6 |
| `\mathbf{e}` | **R** | fixed | the good idempotent e^good (bold e; also e^triv) [reserved] | Step 18 worker brief | paper | 6 |
| `\mathcal{B}` | **R** | fixed | the budget B = f a (log b)^3 | s4.data | s4.data | 5 |
| `\mathcal{B}` | **R** | fixed | the budget B = f a (log b)^3 [reserved] | Step 18 worker brief | paper | 5 |
| `\mathcal{C}` |  | fixed | context: …m,\mathsf c^Y)$, its level $K$ is $K(w,H_\vartheta)$, its classes are $\mathcal C=\Gamma\backslash G_f/K$ with $\Gamma$ the image of $U_{n_0}(E)$).... | s5.defs.norm | s5.defs | 3 |
| `\mathcal{L}` | **R** | fixed | the unit of error L = log b * B = f a (log b)^4 | s5.defs | s5.defs | 1 |
| `\mathcal{L}` | **R** | fixed | the unit of error L = log b * B = f a (log b)^4 [reserved] | Step 18 worker brief | paper | 1 |
| `\mathcal{O}_E` |  | fixed | the ring of integers of E | s5.defs.field | s5.defs | 16 |
| `\mathcal{O}_\jmath` |  | fixed | the integers of jmath | s5.defs.integral | s5.defs | 6 |
| `\mathcal{O}_w` |  | generic | the ring of integers of E_w | s5.defs.field | s5.defs | 11 |
| `\mathcal{P}` |  | fixed | the Poincare series (only) | s5.defs.poincare | s5.defs | 6 |
| `\mathcal{S}_j` |  | fixed | the Schwartz-Bruhat space of Hom(Y_j, Y_{j+1}) | s5.defs.theta | s5.defs | 4 |
| `\mathcal{W}` |  | generic | W_{c,e}(g) = prod det(g_v)^{e_v} S_c(g), the Weyl module matrices | s5.defs.forms | s5.defs | 2 |
| `\mathcal{W}_\mathsf{c},e` |  | generic | context: …trices $g=(g_v)_v$, $g_v\in GL_n(R)$, over a commutative ring $R$ let $\mathcal W_{\mathsf c,e}(g)=\prod_v\det(g_v)^{e_v}\cdot S_{\mathsf c}(g)$, w... | s5.defs.forms | s5.defs | 6 |
| `\mathcal{W}_f` |  | generic | context: …rational vectors of $V$ to those of that space); and the finite part $\mathcal W_f(V)$ is the span of the translates of $e_V$ under the finite Heis... | s4.data.c0 | s4.data | 7 |
| `\mathcal{W}_f` |  | generic | context: …*The finite part and the vacuum datum.* The *finite part* $\mathcal W_f$ of $\mathcal S$ is the span of the vectors $\mathrm{FH}(x)\mathrm{vac… | s5.defs.theta.datum.defs | s5.defs | 7 |
| `\mathfrak{J}_\vartheta` |  | fixed | the algebraic form of the last stage | s5.defs.theta | s5.defs | 6 |
| `\mathfrak{s}` | **R** | fixed | elements of the finite group G | s5.defs.chosen | s5.defs | 8 |
| `\mathfrak{s}` | **R** | fixed | elements of the finite group G (sans G) [reserved] | Step 18 worker brief | paper | 8 |
| `\mathfrak{u}` |  | fixed | the splitting character restricted to U(1)(A) | s5.defs.twist | s5.defs | 5 |
| `\mathfrak{z}_w` |  | fixed | the norm-one central adele at w in Pi_N | s5.defs.columns | s5.defs | 2 |
| `\mathrm{Ask}` |  | fixed | Ask_y(tau), the weighted prime sum | s4.data | s4.data | 3 |
| `\mathrm{Ask}_y` |  | fixed | context: …$$\mathrm{Ask}_y(\tau)=\sum_{\nu=1}^{a}\Lambda(\nu)\bigl(1-\chi_K(\nu)\bigr)\max\Bigl(\frac y\nu-w(-\nu\cdot\tau),\,0\Bigr),\qquad \mathrm{Ask}(\ta... | s4.data | s4.data | 1 |
| `\mathrm{cl}` |  | generic | cl_{m'}(sigma), the class of iota(sigma) mod m' | s4.data | s4.data | 3 |
| `\mathrm{Col}` |  | fixed | the space of columns | s5.defs.columns | s5.defs | 9 |
| `\mathrm{FH}` |  | fixed | context: …the finite adelic vectors $x$, where $\mathrm{vac}$ is the vacuum and $\mathrm{FH}(x)=\psi_f\bigl(\tfrac12c_0\jmath_0\alpha\bar\alpha x^*x\bigr)\ma... | s5.defs.theta.datum.defs | s5.defs | 3 |
| `\mathrm{gauge}_\jmath` |  | fixed | context: …$$\mathrm{gauge}_\jmath(g,\xi)=\max_{b\in I}\Bigl\|\Bigl(\mathcal W_{\mathsf c,e}\bigl((\hat\varepsilon_\tau((g^{-1})_{w_\tau}))_\tau\bigr)\,\jmath... | s5.defs.integral | s5.defs | 20 |
| `\mathrm{mainAsk}` |  | fixed | mainAsk = a(log a - 1 - c_CS - bar w) | s4.data | s4.data | 1 |
| `\mathrm{ord}_w` |  | fixed | context: …$\varpi_w\in E_w$: an element with $v_w(\varpi_w)=\exp(-1)$, that is $\mathrm{ord}_w(\varpi_w)=1$ in the notation of (a) of [[the integers of a com... | s5.shared.heckecharatunif | s5 | 8 |
| `\mathrm{per}` |  | fixed | context: …_0/u_0$, $r_0=\sqrt{2\pi/\sqrt d}>0$ (so $\|r_0\|^2=2\pi/\sqrt d$), and $\mathrm{per}=s_1r_0/\Omega_0$, the scale of the derivatives of the stateme... | s4.data.c0.scale | s4.data | 4 |
| `\mathrm{pr}` |  | fixed | context: …*Matching.* Let $\mathrm{pr}:\mathrm{Rw}\to\mathbb Z$, $\mathrm{pr}':\mathrm{Cl}\to\mathbb Z$. A vector $\mathrm{pr}$ on an… | s5.defs.theta.datum.defs | s5.defs | 3 |
| `\mathrm{rd}_E` |  | fixed | context: …L'}{L}(1,\chi_K)$ the constant of the [[admissible data\|s4.data]] and $\mathrm{rd}_E=\|\mathrm{disc}\,E\|^{1/[E:\mathbb Q]}$ the root discriminant... | s5.defs.omega | s5.defs | 1 |
| `\mathrm{red}` |  | generic | reduction mod w, red_w: K_0 -> GL_n(k_w) | s5.defs.unitary | s5.defs | 1 |
| `\mathrm{rem}` |  | fixed | rem = sum over tops of (Ask(tau) - mainAsk) | s4.data | s4.data | 2 |
| `\mathrm{St}` |  | fixed | context: …is taken to be $0$ when infinitely many of its terms are nonzero. Let $\mathrm{St}(\mathrm{fn})=\{\mathsf v\in\mathsf H:\mathrm{fn}(\mathsf u\maths... | s5.shared.classintegraleqofle | s5 | 1 |
| `\mathrm{TK}` |  | fixed | context: …**Lemma (lifts of forms commute with right translation).** *Let $\mathrm{TK}=(\omega,\theta)$ be a theta kernel for hermitian spaces with a point $... | s5.shared.formrepformlift | s5 | 1 |
| `\mathrm{tops}` |  | fixed | the tops: infinite places tau with cl_{N_0}(tau) = 1 | s4.data | s4.data | 3 |
| `\mathrm{vac}` |  | fixed | context: …nents $x_{i,w}$ at the infinite places $w$ and finite part $x_{i,f}$: $\mathrm{vac}(x)=\exp\bigl(-\sum_i\sum_w\pi\operatorname{Im}(\Phi_w(\jmath))\... | s4.data.c0.inner | s4.data | 2 |
| `\mathrm{vac}` |  | fixed | context: …mathrm{FH}(x)\mathrm{vac}$, over the finite adelic vectors $x$, where $\mathrm{vac}$ is the vacuum and $\mathrm{FH}(x)=\psi_f\bigl(\tfrac12c_0\jmat... | s5.defs.theta.datum.defs | s5.defs | 2 |
| `\mathrm{wt}` |  | fixed | context: …nd $l'=(l'_\tau)_\tau$, $l'_\tau:n'\to\mathbb Z$, and integer weights $\mathrm{wt}=(\mathrm{wt}_\tau)_\tau$, $\mathrm{wt}'=(\mathrm{wt}'_\tau)_\tau... | s5.defs.theta.datum.defs | s5.defs | 2 |
| `\mathrm{wt}'` |  | fixed | context: …mathbb Z$, and integer weights $\mathrm{wt}=(\mathrm{wt}_\tau)_\tau$, $\mathrm{wt}'=(\mathrm{wt}'_\tau)_\tau$, the parameters $l,l'$ *correspond* f... | s5.defs.theta.datum.defs | s5.defs | 2 |
| `\mathsf{c}` |  | fixed | the column weight c_tau(h) | s5.defs.weights | s5.defs | 50 |
| `\mathsf{c}` |  | fixed | context: …i}$ and $n'=(n'_\tau)_{\tau\in\Phi}$ families of finite row sets, and $\mathsf c=(\mathsf c_\tau(h))_{\tau\in\Phi,\,h\in\mathbb N}$ natural numbers... | s5.shared.refl | s5 | 50 |
| `\mathsf{c}'` |  | fixed | c'(h), the auxiliary column weight of the last stage | s5.defs.weights | s5.defs | 5 |
| `\mathsf{e}` |  | fixed | context: …in the sense of [[the coefficient lemma\|s5.A.projsize.coef]]: writing $\mathsf e(\mathfrak t)$ for the coefficient of $\mathfrak t\in\mathsf J$ in... | s5.shared.ischar | s5 | 5 |
| `\mathsf{f}` |  | generic | the indices f_1..f_varrho, f*_1..f*_varrho of R | s5.defs.weights | s5.defs | 1 |
| `\mathsf{G}` |  | fixed | the finite group G = prod_{x in C} GL_R(k_{w_x}) | s5.defs.chosen | s5.defs | 10 |
| `\mathsf{h}` |  | fixed | h = 2 h_2 | s5.defs.weights | s5.defs | 6 |
| `\mathsf{R}` |  | fixed | the index set of r elements | s5.defs.weights | s5.defs | 4 |
| `\mathsf{U}` |  | fixed | the cost of one direction | s5.defs | s5.defs | 4 |
| `\mu` |  | generic | automorphic characters of U(1) (mu_vartheta, mu^flat, mu^omega, mu^0_j) | s5.defs.twist | s5.defs | 1 |
| `\nu` |  | generic | nu_j the characters of the lifts | s5.defs.twist | s5.defs | 3 |
| `\Omega` |  | fixed | the period Omega = e^{c_CS} 2 pi / rd_E | s5.defs.omega | s5.defs | 8 |
| `\omega` |  | generic | the residue characters omega_w (s5.pair.defs: a weight omega) | s5.defs.chosen | s5.defs | 33 |
| `\omega_j` |  | fixed | the theta kernel: the twisted Weil representation of (Y_j, Y_{j+1}) | s5.defs.theta | s5.defs | 12 |
| `\Phi` |  | generic | the group of infinite places of E; Phi_v the CM type embeddings (s5.defs.field) | s4.data | s4.data | 37 |
| `\Phi` |  | generic | context: …3. there is a meromorphic function $\Phi$ on $\mathbb C$ with $\Phi(s)=\int_0^\infty \mathcal E(v)e^{(1-s)v}\,dv$ for $\operatorname{Re}s>2$;… | def.polar | shared | 37 |
| `\Phi_j` |  | fixed | the datum Phi_j in S_j | s5.defs.theta | s5.defs | 11 |
| `\Phi_v` |  | generic | the fixed complex embedding of E inducing the infinite place v (CM type) | s5.defs.field | s5.defs | 9 |
| `\phi` |  | generic | phi = cl_{2^{eta+1}} (three-term condition) | s4.data | s4.data | 1 |
| `\Pi_N` |  | fixed | the set of finite places containing pi_N | s5.defs.level | s5.defs | 9 |
| `\pi` |  | generic | the action pi of G on principal forms | s5.defs.chosen | s5.defs | 8 |
| `\pi_N` |  | fixed | pi_N in O_E with pi_N conj(pi_N) = N | s5.defs.level | s5.defs | 13 |
| `\pi_g` |  | fixed | pi_g in O_K with pi_g conj(pi_g) = g_0 g_1 | s5.defs.chosen | s5.defs | 21 |
| `\psi` |  | generic | the tame part psi = (psi_w)_w of a character | s5.defs.twist | s5.defs | 17 |
| `\psi_f` |  | generic | context: …y_i$ in the commutative ring $\mathbb A_f(E)$, the character value is $\psi_f(\jmath\alpha\bar\alpha\,c_0\tfrac12\langle y\|y\rangle)=\mathrm{sc}(y... | s4.data.c0.inner | s4.data | 1 |
| `\psi_w` |  | generic | context: …ers $\psi_w$ of $k_w$, $\mu$ has *weight $e$ and tame part $\psi$* if $\psi_w=1$ for all but finitely many $w$ and $\mu(u)=\prod_vu_v^{e(v)}\prod_w... | s5.defs.twist | s5.defs | 2 |
| `\rho` |  | generic | right translation (rho(k)F)(g) = F(g(1,k)) | s5.defs.forms | s5.defs | 2 |
| `\sigma` |  | generic | an infinite place of E (sigma, tau, rho thick places); Aut C in Section 5 | s4.data | s4.data | 36 |
| `\tau` |  | generic | an infinite place of E (a top) | s4.data | s4.data | 23 |
| `\Theta_\vartheta` |  | fixed | the composite of the chain of theta lifts twisted by vartheta | s5.defs | s5.defs | 1 |
| `\theta_j` |  | fixed | the theta functional of Hom(Y_j, Y_{j+1}) | s5.defs.theta | s5.defs | 6 |
| `\Upsilon_j` |  | fixed | the finite datum of lift j | s5.defs.theta | s5.defs | 8 |
| `\upsilon` |  | generic | primitive N_0-th roots of unity | s4.data | s4.data | 1 |
| `\varepsilon_\tau` |  | fixed | epsilon_tau: E -> C_l, x -> jmath(Phi_tau(bar x)) | s5.defs.integral | s5.defs | 2 |
| `\varphi` |  | generic | an algebraic form phi: G_f -> C^I | s5.defs.forms | s5.defs | 33 |
| `\varrho` |  | fixed | varrho = floor(m/2) - 1 (truncated) | s5.defs.weights | s5.defs | 29 |
| `\varsigma` |  | generic | the row parameter varsigma_tau(a) | s5.defs.weights | s5.defs | 2 |
| `\vartheta` |  | generic | an m-fold twist (tame character) | s5.defs | s5.defs | 51 |
| `\Xi_c` |  | fixed | Green's class function of the label c | s5.defs.chosen | s5.defs | 1 |
| `\xi` | **R** | fixed | Dirichlet characters [reserved] | Step 18 worker brief | paper | 20 |
| `\zeta` |  | generic | context: …ta\ge0$ be an integer, with $N_1=3^{c'}2^{\eta}N_0$, $E=K(\zeta)$ and $\zeta=\zeta_{N_1}$ formed from it as in [[the places as a group\|s4.remeq.id... | s5.shared.differentgeneral | s5 | 1 |
| `A` |  | generic | context: …- *Area and hermitian form.* $A(\mathscr Z)=\|\operatorname{Im}(\bar o_1o_2)\|>0$, and $H(l,z)=\frac{\pi}{A(\mathscr Z)}\,z\,\bar l$ for $l,z\in\ma... | s4.data.c0.cm | s4.data | 17 |
| `A_g` |  | fixed | context: …*Graded lattice basis.* Let $A_g$ be the finite idele $\alpha/\pi_g$ of the statement (with $\pi_g$ the… | s5.defs.theta.spaces.defs | s5.defs | 2 |
| `a` |  | fixed | the least multiple of N_1 that is >= xb | s4.data | s4.data | 64 |
| `a` |  | generic | context: …c\in \mathrm{Cl}}A_{ac}B_{bc}+\mathrm g_1[a=b]$, $[a=b]$ being $1$ if $a=b$ and $0$ otherwise, with $\mathrm s_{ab}=1$ if $\mathrm{sg}_\mathrm{Rw… | s5.defs.theta.datum.defs | s5.defs | 64 |
| `a'_j` |  | fixed | context: …t $a_j=\nu_{j+1}(\vartheta)\,\mathfrak u^{\lfloor\#Y_j/2\rfloor}$ and $a'_j=\nu_{j+1}(\vartheta)\,\mathfrak u^{\lfloor\#Y_{j+1}/2\rfloor}$. The *th... | s5.defs.theta | s5.defs | 5 |
| `a_j` |  | fixed | a_j = nu_{j+1}(vartheta) u^{floor(#Y_j/2)} | s5.defs.theta | s5.defs | 5 |
| `B_\mathfrak{s}` |  | fixed | kappa times the projected Poincare series | s5.defs.cN | s5.defs | 1 |
| `B_a` |  | fixed | the cut-off Bessel function | s5.defs.poincare | s5.defs | 3 |
| `b` |  | fixed | the scale b = e^{log b} of the admissible data | s4.data | s4.data | 47 |
| `b` |  | generic | context: …string indices $(b,c)$ the entry $1$ if $c=b'$ and $b\ne c$, $-N$ if $b=c=b'$, and $0$ otherwise; and $0$ between $X_j$ and the string.… | s5.defs.theta.spaces.defs | s5.defs | 47 |
| `b'` |  | fixed | context: …j=r+jt=\#Y_j$). Indices of $Y_j$ are written through $\mathrm{ix}_j$; $b'=\mathsf l_j-1-b$ for a string index $b$.… | s5.defs.theta.spaces.defs | s5.defs | 3 |
| `b_1` |  | fixed | the least multiple of N_1 that is >= a/x | s5.defs | s5.defs | 4 |
| `b_2` |  | fixed | the least multiple of N_1 that is >= a/x_1 | s5.defs | s5.defs | 4 |
| `C` |  | fixed | the set of chosen places (i, w) | s5.defs.chosen | s5.defs | 26 |
| `C_0` |  | fixed | the constant of the jets (s4.data.c0) | s4.data | s4.data | 1 |
| `c` |  | fixed | the constant c = C_0 + (2d+6) + N_0 + \|c_CS\| + ... ; in Section 5 also labels c, c_x and column letters | s4.data | s4.data | 40 |
| `c` |  | generic | context: …for $p\in X_j$; at a pair of string indices $(b,c)$ the entry $1$ if $c=b'$ and $b\ne c$, $-N$ if $b=c=b'$, and $0$ otherwise; and $0$ between $X… | s5.defs.theta.spaces.defs | s5.defs | 40 |
| `c'` |  | fixed | c' = floor(log_3 eta) + 5 | s4.data | s4.data | 7 |
| `c_CS` |  | fixed | c_CS = gamma - Re L'/L(1, chi_K) | s4.data | s4.data | 2 |
| `c_CS` |  | fixed | context: …$\Omega$.** $\Omega=e^{c_{\mathrm{CS}}}\cdot2\pi/\mathrm{rd}_E$, with $c_{\mathrm{CS}}=\gamma-\operatorname{Re}\frac{L'}{L}(1,\chi_K)$ the constant... | s5.defs.omega | s5.defs | 2 |
| `c_N` |  | fixed | the nonzero constant c_N of the seesaw identity | s5.defs.cN | s5.defs | 1 |
| `c_x` |  | fixed | the labels of a good family (c_x)_{x in C} | s5.defs.chosen | s5.defs | 2 |
| `d` |  | fixed | the fixed prime d = 7 mod 8 (parameter) | def.lambda | shared | 47 |
| `E` |  | fixed | the field E = K(zeta_{N_1}) | s4.data | s4.data | 72 |
| `E` |  | generic | context: …**The field and its places.** $E=K(\zeta_{N_1})$ is the field of the [[admissible data\|s4.data]]; it is a CM field, an… | s5.defs.field | s5.defs | 72 |
| `E` |  | generic | context: …nent).** *Let $\eta\ge0$ be an integer, with $N_1=3^{c'}2^{\eta}N_0$, $E=K(\zeta)$ and $\zeta=\zeta_{N_1}$ formed from it as in [[the places as a g... | s5.shared.differentgeneral | s5 | 72 |
| `E_w` |  | generic | the completion of E at w | s5.defs.field | s5.defs | 6 |
| `e` |  | generic | e_j the determinant exponents; e a weight exponent (c, e); e_c label idempotents; e_V vacua | s5.defs.weights | s5.defs | 36 |
| `e` |  | generic | context: …ts $0$ and finite part $(\alpha y_i)_i$, so the exponential factor is $e^0=1$, the condition reads $y_i\in\widehat{\mathcal O}_E$ for every $i$, an… | s4.data.c0.inner | s4.data | 36 |
| `e'` |  | generic | context: …he pair theta kernel\|s5.C.vol.rows.crude.grid.lib.hom]]); let $e$ and $e'$ be functions on $G_\infty(s)$ and $G_\infty(s')$, and $\Phi_\star\in… | s5.shared.formrepformlift | s5 | 7 |
| `e_c` |  | fixed | the label idempotent of a label c | s5.defs.chosen | s5.defs | 2 |
| `e_c_x` |  | generic | context: …where $e_{c_x}(\mathfrak s_x)$ is the coefficient of $\mathfrak s_x$ in $e_{c_x}$.… | s5.defs.chosen | s5.defs | 2 |
| `e_j` |  | fixed | the determinant exponent of stage j | s5.defs.weights | s5.defs | 15 |
| `e_l` |  | generic | the discrete-series kernel product e_l | s5.defs.forms | s5.defs | 1 |
| `F` |  | generic | an automorphic form F: G -> C (generic letter for forms) | s5.defs.forms | s5.defs | 30 |
| `F` |  | generic | context: …_{N_1}$ its derivative, $\mathrm{dv}=\mathrm{cyc}'_{N_1}(\zeta)$, and $F=\mathbb Q(\zeta)\subseteq E$. Then:*… | s5.shared.differentgeneral | s5 | 30 |
| `F_\varphi` |  | fixed | context: …iagram $\mathsf c_v$ in row $p$). For an algebraic form $\varphi$ put $F_\varphi(g)=(v^+)^*\,W\,\mathcal W_{\mathsf c,e}\bigl((\overline{(g_\infty^... | s5.defs.forms | s5.defs | 2 |
| `f` |  | fixed | the number of infinite places of E | s4.data | s4.data | 109 |
| `G` |  | fixed | G(s) = G_infty(s) x G_f; G = G(s) in s5.defs.forms | s5.defs.unitary | s5.defs | 62 |
| `G_\infty` |  | fixed | G_infty(s), the archimedean unitary group | s5.defs.unitary | s5.defs | 14 |
| `G_f` |  | fixed | G_f = U(1)(A_f), the finite unitary group | s5.defs.unitary | s5.defs | 68 |
| `g` |  | fixed | g = g_0 g_1 (the level of the rows) | s5.defs | s5.defs | 93 |
| `g_0` |  | fixed | the prime g_0 of the data | s4.data | s4.data | 16 |
| `g_1` |  | fixed | the prime g_1 of the data | s4.data | s4.data | 16 |
| `g_i` |  | fixed | the primes g_0, g_1 of the data | s4.data | s4.data | 2 |
| `g_x` |  | generic | context: …C\sqcup Q}GL_{Y_m}(k_{w_x})$ is the subgroup of families $(g_x)$ with $g_x=1$ for $x\in C$ and $g_x$ block upper triangular for the blocks $0,1,\do… | s5.defs.theta | s5.defs | 4 |
| `H` |  | generic | a subgroup H of prod GL_n(k_w) cutting out a level; H_vartheta the level of the last stage | s5.defs.forms | s5.defs | 13 |
| `H` |  | generic | context: …mitian form.* $A(\mathscr Z)=\|\operatorname{Im}(\bar o_1o_2)\|>0$, and $H(l,z)=\frac{\pi}{A(\mathscr Z)}\,z\,\bar l$ for $l,z\in\mathbb C$.… | s4.data.c0.cm | s4.data | 13 |
| `h` |  | generic | context: …nite place $\tau$ and $h\in\mathbb N$, $\mathsf c_\tau(h)$ is: $a$ if $h=1$ and $\tau$ is a top, $0$ if $h=1$ and $\tau$ is not a top; otherwise… | s5.defs.weights | s5.defs | 66 |
| `h_2` |  | fixed | h_2 = r^8 | s5.defs | s5.defs | 7 |
| `h_main` |  | fixed | the main amount h_main = m k U | s5.defs | s5.defs | 2 |
| `I` |  | generic | I = I(n, c), the Weyl indices | s5.defs.forms | s5.defs | 33 |
| `I_n` |  | generic | the standard definite space | s5.defs.unitary | s5.defs | 14 |
| `i` |  | generic | context: …10. *congruence:* $g_i\equiv1\pmod{N_1d}$ for $i=0,1$;… | s4.data | s4.data | 57 |
| `i_N` |  | fixed | i_N = c_N (inclusion of the ramified columns) | s5.defs.cN | s5.defs | 1 |
| `J_j` |  | fixed | the principal level on Y_j at P_vartheta | s5.defs.theta | s5.defs | 5 |
| `j` |  | generic | context: …r cases. The *determinant exponent* of stage $j$ is $e_j(\tau)=0$ for $j=0$ and $e_j(\tau)=\lfloor n_{j-1}/2\rfloor-w_j(\tau)\in\mathbb Z$ for $j… | s5.defs.weights | s5.defs | 61 |
| `K` |  | fixed | the field K = Q(sqrt(-d)); in Section 5 also K_0, K(w,H), K_col for levels | def.lambda | shared | 39 |
| `K` |  | generic | context: …group $H\subseteq\prod_iGL_n(k_{w_i})$, the *level cut out by $H$* is $K(w,H)=\{\mathsf k\in K_0:(\mathrm{red}_{w_i}\mathsf k)_i\in H\}$; for $H=\{... | s5.defs.unitary | s5.defs | 39 |
| `K'` |  | fixed | context: …thsf q\mathsf u\in K'\}$, and let the* class sum *of $\mathrm{fn}$ at $K'$ be*… | s5.shared.classintegraleqofle | s5 | 1 |
| `K_0` |  | fixed | K_0 = G_f cap GL_n(O-hat) | s5.defs.unitary | s5.defs | 44 |
| `K_col` |  | fixed | the column level | s5.defs.columns | s5.defs | 4 |
| `k` | **R** | fixed | the rank k = r + 1 - m | s4.data | s4.data | 23 |
| `k` | **R** | generic | context: …tegers and weights of the data.** For [[admissible data\|s4.data]] put $k=r+1-m$, $t=5r$, $h_2=r^8$, $\mathsf h=2h_2$, $n_j=k+j(t+1)$, $\varrho=\lf... | s5.defs.weights | s5.defs | 23 |
| `k` | **R** | fixed | the rank k = r + 1 - m [reserved] | Step 18 worker brief | paper | 23 |
| `k_w` |  | generic | the residue field O_w / w | s5.defs.field | s5.defs | 3 |
| `L_j` |  | fixed | lift j: L_{j+1}(F) = [K_0 : J_j] Lambda_j(F) | s5.defs.theta | s5.defs | 2 |
| `L_j+1` |  | fixed | context: …and *lift $j+1$* is $L_{j+1}(F)=[K_0:J_j]\cdot\Lambda_j(F)$, a form of type $p_{j+1}$ on $Y_{j+1}$ (by the same break).… | s5.defs.theta | s5.defs | 4 |
| `l` |  | fixed | a type family l = (l_v)_v of functions l_v: n -> Z (also the block index of chi_vartheta) | s5.defs.forms | s5.defs | 6 |
| `l` |  | generic | context: …$\mathrm{ew}:\mathrm{Tp}\to\mathbb Z$, $\mathrm{gp}\in\mathbb R$, and $l=(l_\tau)_{\tau\in\mathrm{Tp}}$ functions $l_\tau:n\to\mathbb Z$. Assume (h... | s5.shared.existsishcparamofle | s5 | 6 |
| `l'` |  | fixed | context: …, signs $t$), families $l=(l_\tau)_\tau$, $l_\tau:n\to\mathbb Z$, and $l'=(l'_\tau)_\tau$, $l'_\tau:n'\to\mathbb Z$, and integer weights $\mathrm{w... | s5.defs.theta.datum.defs | s5.defs | 1 |
| `m` |  | fixed | the number of theta lifts, m = 2^{j+1}, sqrt x <= m <= 2 sqrt x | s4.data | s4.data | 59 |
| `m` |  | generic | context: …A *twist* is a tame character with $\psi_w\ne1$ for all $w\in Q$; an *$m$-fold twist* is a twist with $\psi_w^n\ne1$ for all $w\in Q$ and all $… | s5.defs.twist | s5.defs | 59 |
| `N` |  | fixed | the level prime N (N = 1 mod M_omega^2, lambda <= log N <= lambda + sqrt(log b)) | s5.defs.level | s5.defs | 45 |
| `N_0` |  | fixed | the parameter N_0 (Theorem 3.1) | s4.data | s4.data | 6 |
| `N_1` |  | fixed | N_1 = 3^{c'} 2^eta N_0 | s4.data | s4.data | 11 |
| `n` |  | generic | context: …da(n)$. Concretely, for $n\equiv1$ mod $M$: $\lambda_M(n)=2\log p$ if $n=p^j$ with $(p/d)=-1$ and $j$ odd; $\lambda_M(n)=\log d$ if $n$ is a power… | def.lambda | shared | 53 |
| `n` |  | generic | context: …$V$ be a standard hermitian space over $E$ with basis indexed by $I$, $n=\#I$, and $\mathcal S(V)$, $e_V$, $\varrho_V$, $\theta_V$, $[\,\cdot\,]$,… | s4.data.c0.inner | s4.data | 53 |
| `n` |  | generic | context: …**Hermitian spaces and unitary groups.** Let $n$ be a finite index set. For a commutative ring $R$ with involution and… | s5.defs.unitary | s5.defs | 53 |
| `n` |  | generic | context: …ter with a lower bound comes from a weight).** *Let $\mathrm{Tp}$ and $n$ be finite index sets, $\mathrm{Nn}=\#n$, $s:n\to\{\pm1\}$ signs, $\ma… | s5.shared.existsishcparamofle | s5 | 53 |
| `n'` |  | fixed | context: …are reflexive.** *Let $\Phi$ be a set, $n=(n_\tau)_{\tau\in\Phi}$ and $n'=(n'_\tau)_{\tau\in\Phi}$ families of finite row sets, and $\mathsf c=(\ma... | s5.shared.refl | s5 | 8 |
| `n_0` |  | fixed | n_0 = #Y_m = r + mt | s5.defs.norm | s5.defs | 2 |
| `n_j` |  | fixed | n_j = k + j(t+1) | s5.defs.weights | s5.defs | 12 |
| `P` |  | generic | a system of places P | s5.defs.forms | s5.defs | 11 |
| `P_0` |  | fixed | the cyclotomic polynomial of order N_0 | s4.data | s4.data | 3 |
| `P_\vartheta` |  | fixed | the system of places of the twist | s5.defs.theta | s5.defs | 7 |
| `p` |  | generic | p_j the stage types (also primes p, pairs p of s5.C.tw.fit) | s5.defs.weights | s5.defs | 27 |
| `p` |  | generic | context: …e $p\mid N_0$, as $2$ and $3$ divide $18480$, which divides $N_0$; if $p=2$, $p\mid N_0/8$ as $N_0/8$ is even, and if $p$ is odd, $p\mid N_0=8\cd… | s4.data | s4.data | 27 |
| `p_j` |  | generic | the type p_j = (p_{j,tau}) of stage j | s5.defs.weights | s5.defs | 6 |
| `p_j,\tau` |  | generic | context: …if $a+1<k$ and $\varsigma_\tau(a)=h_2-w_{a+2-k}(\tau)$ otherwise; and $p_{j,\tau}(i)=2\varsigma_\tau(a)$. For $i$ with $\mathrm{lab}_j(i)=(l,b)$: $... | s5.defs.weights | s5.defs | 1 |
| `Q` |  | generic | the finite set of places of a tame character | s5.defs.twist | s5.defs | 17 |
| `q` |  | generic | context: …ng index $b$ and $q\in X_j$, $\mathrm{scl}_j(\bar\pi_N\pi_N)^{-1}$ if $q=\ast$ and $b=b'$ (only when $\mathsf l_j$ is odd), and $0$ otherwise; for s… | s5.defs.theta.spaces.defs | s5.defs | 13 |
| `q_w` |  | generic | the absolute norm #k_w of the finite place w | s5.defs.field | s5.defs | 4 |
| `r` |  | fixed | the rank r of the data, r = 3^{q+1}, x^5 <= r <= 3x^5 | s4.data | s4.data | 18 |
| `r_0` |  | fixed | context: …or $\mathscr Z_0$ in [[Chowla–Selberg\|s4.data.c0.cs]]. $s_1=s_0/u_0$, $r_0=\sqrt{2\pi/\sqrt d}>0$ (so $\|r_0\|^2=2\pi/\sqrt d$), and $\mathrm{per}... | s4.data.c0.scale | s4.data | 2 |
| `S_\mathsf{c}` |  | fixed | context: …{\mathsf c,e}(g)=\prod_v\det(g_v)^{e_v}\cdot S_{\mathsf c}(g)$, where $S_{\mathsf c}(g)$ is the $I\times I$ matrix by which $(g_v)_v$ acts on Weyl'... | s5.defs.forms | s5.defs | 2 |
| `s` |  | generic | context: …operatorname{Re}s>1$, continued to $\mathbb C$ (with a simple pole at $s=1$ when $\chi$ is principal). We write $\tilde L(s,\chi)=L(s,\chi)$ when… | def.L | shared | 30 |
| `s` |  | generic | context: …*From forms to algebraic forms.* Let $V=I_n$ (so $s=1$) and let $l$ be twice a Harish-Chandra parameter of $(\mathsf c,e)$ (… | s5.defs.forms | s5.defs | 30 |
| `s_1` |  | generic | context: …y the library for $\mathscr Z_0$ in [[Chowla–Selberg\|s4.data.c0.cs]]. $s_1=s_0/u_0$, $r_0=\sqrt{2\pi/\sqrt d}>0$ (so $\|r_0\|^2=2\pi/\sqrt d$), an... | s4.data.c0.scale | s4.data | 1 |
| `s_j` |  | generic | the signs s_j(i) of Y_j | s5.defs.weights | s5.defs | 3 |
| `T` | **R** | fixed | subsets of the finite group G (sans G); T_w the residue characters, T_1..T_j the copies (blocks) of {0..t-1} in Y_j [reserved] | Step 18 worker brief | paper | 1 |
| `t` |  | fixed | t = 5r (block size) | s5.defs.weights | s5.defs | 21 |
| `U` |  | generic | unitary groups U(J), U(k), U(r), U(1); U_n(E) | s5.defs.unitary | s5.defs | 18 |
| `U_n` |  | generic | context: …$, with all signs $+1$; its rational points in $G_f$ are the image of $U_n(E)=\{\digamma\in GL_n(E):\digamma^{\mathsf H}\digamma=1\}$. A space is *... | s5.defs.unitary | s5.defs | 2 |
| `u` |  | generic | the matrix u over the jmath-adic integers of the index | s5.defs | s5.defs | 35 |
| `V` |  | generic | context: …data inner product, the vacuum function and vacuum expansions.** Let $V$ be a standard hermitian space over $E$ with basis indexed by $I$, $n=… | s4.data.c0.inner | s4.data | 41 |
| `V` |  | generic | context: …hermitian space with a point* (of rank $\#n$ and signs $s$) is a pair $V=(J,x)$ with $J\in M_n(E)$ and $x\in GL_n(\mathbb A)$ such that $x^{\mathsf H… | s5.defs.unitary | s5.defs | 41 |
| `v` |  | generic | an infinite place of E | s5.defs.field | s5.defs | 30 |
| `v` |  | generic | context: …- *Finite images.* For a finite set $I$ and $v=(v_i)_{i\in I}\in E^I$, $v^\natural=(\alpha^{-1}v_i)_{i\in I}\in\mathbb A_f(E)^I$.… | s4.data.c0.frames | s4.data | 30 |
| `W` |  | generic | the Gram matrix W of s5.pair.defs | s5.defs.forms | s5.defs | 22 |
| `w` |  | generic | the nominal weight w(sigma) = a/x or a/x_1; in Section 5 also finite places w | s4.data | s4.data | 36 |
| `w` |  | generic | context: …**The level prime.** Let $w(\sigma)$ be the nominal weight of the [[admissible data\|s4.data]], $g=g_0g_1$,… | s5.defs.level | s5.defs | 36 |
| `w_0` |  | fixed | w_0(sigma) = b_1 + h_2 (thick) or b_2 + h_2 | s5.defs | s5.defs | 3 |
| `w_\tau` |  | fixed | the finite place of E seen by jmath at tau | s5.defs.integral | s5.defs | 2 |
| `w_j` |  | fixed | the weight w_j(sigma) = beta(sigma) + j h + h_2 | s5.defs.weights | s5.defs | 3 |
| `w_x` |  | fixed | the chosen place w of x = (i, w) in C | s5.defs.chosen | s5.defs | 13 |
| `X_0` |  | fixed | the index set {0..k-2} + {*} | s5.defs.weights | s5.defs | 16 |
| `X_j` |  | fixed | context: …**The index sets $X_j$.** *For $j\ge0$ let $X_j=\{0,\dots,n_j-2\}\sqcup\{\ast\}$, the $n_j-1$ indices $0,\dots,n_j-2$ (truncated subtraction) follo... | s5.defs.weights.card.shared.cardx | s5.defs | 30 |
| `x` |  | fixed | the scale x = e^{log x} of the admissible data | s4.data | s4.data | 47 |
| `x` |  | generic | context: …g_i\in w\}$ (the chosen places above $g_0$ and above $g_1$), and, for $x=(i,w)\in C$, $w_x=w$. Basic facts on $C$ (finite, $f$ places above each $g... | s5.defs.chosen | s5.defs | 47 |
| `x_1` |  | fixed | the scale x_1 = e^{log x_1} of the admissible data | s4.data | s4.data | 7 |
| `Y` |  | generic | Y_j the stage index sets / spaces | s5.defs.weights | s5.defs | 20 |
| `Y_0` |  | fixed | the hermitian space of stage 0 (rows live on it) | s5.defs.chosen | s5.defs | 17 |
| `Y_j` |  | generic | the index set and hermitian space of stage j | s5.defs.weights | s5.defs | 13 |
| `Y_m` |  | generic | context: …m)}_\vartheta(F)=L_m\circ\cdots\circ L_1(F)$, a form of type $p_m$ on $Y_m=I_{Y_m}$, and $\mathfrak J_\vartheta(F)=\varphi_{\Lambda^{(m)}_\vartheta... | s5.defs.theta | s5.defs | 26 |
| `z` |  | generic | the index z of R (s5.defs.columns: z_w the central translations) | s5.defs.weights | s5.defs | 37 |
| `z_w` |  | fixed | right translation by z_w (central translations); ramified columns = image of prod(1 - z_w) | s5.defs.columns | s5.defs | 1 |

## s5.B (254 symbols)

| symbol | R | tier | meaning | defining node | scope | uses |
|---|---|---|---|---|---|---|
| `\Gamma` |  | fixed | context: …**Compactness and discreteness.** *Let $n$, $G_f$ and $\Gamma$ be as in [[the compact set meeting every class\|s5.B.col.idx.fin.cocpt… | s5.B.col.idx.fin.top | s5.B | 11 |
| `\Gamma_\mathsf{R}` |  | fixed | context: …reindexing the mass).** *Let $G_f^{\mathsf R}$, $K_0^{\mathsf R}$ and $\Gamma_{\mathsf R}$ be the finite adelic unitary group of $I_{\mathsf R}$, i... | s5.B.fill.mass.reindex | s5.B | 3 |
| `\lambda_\circ` |  | fixed | context: …$$\lambda_\circ=\frac1{\mathrm{vol}_K\cdot\mathrm{cv}_S},$$… | s5.B.fill.moment.defs | s5.B | 4 |
| `\mathbb{C}` |  | fixed | context: …he integral of a function with values in the finite-dimensional space $\mathbb C^{\mathsf I_{\mathrm B}\times\mathsf I_{\mathrm B}}$ for the produc... | s5.B.fill.moment.trace.defs | s5.B | 51 |
| `\mathbf{e}` | **R** | fixed | context: …$$\mathbf e^{(i)}=\sum_{(c_x)\ \text{good above }g_i}\ \sum_{\mathfrak a\in\mathsf G^{(i)}}\Bigl(\prod_{x\in C^{(i)}}e_{c_x}(\mathfrak a_x)\Bigr)\m... | s5.B.fill.moment.defs | s5.B | 9 |
| `\mathcal{C}_col` |  | fixed | context: …(iii) *The classes and the images of rational elements.* $\mathcal C_{\mathrm{col}}$ and the fixed representatives $\mathrm{rep}(c)\in G_f$ of the ... | s5.B.fill.moment.trace.defs | s5.B | 7 |
| `\mathcal{P}` |  | fixed | context: …$ there, $\mathcal P\varphi=\mathcal P^\flat(\varphi^\flat)$, that is $\mathcal P=\mathcal P^\flat\circ\kappa_{\mathrm{col}}$.… | s5.B.fill.defs | s5.B | 9 |
| `\mathcal{R}` |  | fixed | context: …$W$ the Gram matrix, and for $x=(x_v)_v\in\prod_vU_n(\mathbb C)$ let $\mathcal R(x)=\mathcal W_{\mathsf c,e}\bigl((\overline{x_v})_v\bigr)$. Then $... | s5.B.fill.mass.fdeg.coef | s5.B | 7 |
| `\mathcal{Y}_0` |  | fixed | context: …*(c) Steep parameters.* Let $\mathcal Y_0$ be a finite set, $\mathrm{Mx}\in\mathbb N$, $\mathrm{eb}:\mathcal Y_0… | s5.B.col.idx.sys.exist.fun.defs | s5.B | 4 |
| `\mathcal{Y}_1` |  | fixed | context: …*(d) Two-factor maps.* Let further $\mathcal Y_1=\mathcal Y$ with signs $\mathrm{sn}_1=\mathrm{sn}$ and parameter $\mathrm{lq}_1$,… | s5.B.col.idx.sys.exist.fun.defs | s5.B | 3 |
| `\mathfrak{t}` |  | fixed | context: …C^{(i)}}GL_{\mathsf R}(k_{w_x})$. For $\mathfrak t\in\mathsf G$ write $\mathfrak t^{(i)}=(\mathfrak t_x)_{x\in C^{(i)}}\in\mathsf G^{(i)}$. The *in... | s5.B.fill.moment.defs | s5.B | 18 |
| `\mathrm{ad}_0` |  | fixed | context: …$\mathrm{sd}\in\{0,1\}$ and $\mathrm{Mx}\in GL_{\mathsf R}(k_{w_x})$: $\mathrm{ad}_0(\mathrm{Mx})=\mathrm{Mx}$ and $\mathrm{ad}_1(\mathrm{Mx})=\mat... | s5.B.fill.moment.second.defs | s5.B | 2 |
| `\mathrm{ad}_1` |  | fixed | context: …L_{\mathsf R}(k_{w_x})$: $\mathrm{ad}_0(\mathrm{Mx})=\mathrm{Mx}$ and $\mathrm{ad}_1(\mathrm{Mx})=\mathrm{Jg}_x^{-1}(\mathrm{Mx}^{\mathsf T})^{-1}\... | s5.B.fill.moment.second.defs | s5.B | 2 |
| `\mathrm{Amp}_Ts` |  | fixed | context: …$$\mathrm{Amp}_{\mathrm{Ts}}(c,\mathfrak t,c')=\sum_{\digamma\in \mathrm{Ts}\cap\mathrm{Trm}(c,\mathfrak t,c')}\mathrm{am}(c,c',\digamma)\ \in\math... | s5.B.fill.moment.trace.defs | s5.B | 2 |
| `\mathrm{am}` |  | fixed | context: …$$\mathrm{am}(c,c',\digamma)=\int_{\prod_vG_1}\bigl\lfloor\mathrm{cf}_c(y)\,\mathrm{cf}_{c'}(\digamma_\infty^{-1}y)\bigr\rfloor\,\mathrm{ke}_\digam... | s5.B.fill.moment.trace.defs | s5.B | 3 |
| `\mathrm{aq}` |  | fixed | context: …at $(\mathrm{si}(\mathrm{aq}'),\mathrm{fi}(\mathrm{aq}))$ are $1$ if $\mathrm{aq}=\mathrm{aq}'$ and $0$ otherwise, whose block on the middle index ... | s5.B.fill.moment.second.fix.main.shared.orbitpoint | s5.B | 3 |
| `\mathrm{Bs}` |  | fixed | context: …j]$ whenever $\mathrm{lev}(j)\le\mathrm{lev}(i)$). The *Bessel group* $\mathrm{Bs}$ is the set of $s\in G_1$ that are unitriangular on the frame: $... | s5.B.col.idx.sys.conds | s5.B | 7 |
| `\mathrm{cv}_S` |  | fixed | context: …$$\mathrm{cv}_S=\Bigl(\frac{g_S^{2\mathrm{ue}_S+\mathrm r_S}}{N_S^{k_S}}\Bigr)^{f}\cdot\frac{\|\mathrm{disc}\,E\|^{\mathrm r_S/4}}{\mathrm{vol}(\ha... | s5.B.fill.moment.defs | s5.B | 10 |
| `\mathrm{dv}` |  | fixed | context: …(vii) *Fixing sets.* An *assignment* $\mathrm{dv}$ gives each $x\in C^{(0)}$ a pair $\mathrm{dv}(x)=(\mathrm{sd}_x,\vec… | s5.B.fill.moment.second.defs | s5.B | 6 |
| `\mathrm{Egy}` |  | fixed | context: …$$\mathrm{Egy}(F,\mathsf{Qg})=\sum_{c\in\mathcal C_{\mathrm{col}}}\ \sum_{c'\in\mathcal C_{\mathrm{col}}}\ \sum_{\mathfrak s\in\mathsf{Qg}}\frac{\\... | s5.B.fill.moment.trace.defs | s5.B | 3 |
| `\mathrm{En}` |  | fixed | context: …$$\mathrm{Gm}_{\mathfrak t}(a,a')=\bigl\langle\pi(\mathfrak t)\mathcal P^\sharp\mathbf 1_{a'},\,\mathcal P^\sharp\mathbf 1_a\bigr\rangle=\lambda_\c... | s5.B.fill.moment.defs | s5.B | 5 |
| `\mathrm{fr}` |  | fixed | context: …frame.* $\mathrm{fr}:\{0,\dots,\mathrm r_S\}\to\mathsf R$ is the map $\mathrm{fr}(j)=\mathsf e_{j+1}$ for $j<\mathrm r_S$ and $\mathrm{fr}(\mathrm ... | s5.B.fill.moment.second.defs | s5.B | 7 |
| `\mathrm{fsp}_S` |  | fixed | context: …$$\mathrm{cv}_S=\Bigl(\frac{g_S^{2\mathrm{ue}_S+\mathrm r_S}}{N_S^{k_S}}\Bigr)^{f}\cdot\frac{\|\mathrm{disc}\,E\|^{\mathrm r_S/4}}{\mathrm{vol}(\ha... | s5.B.fill.moment.defs | s5.B | 3 |
| `\mathrm{Fx}_x` |  | fixed | context: …\{0,1\}$ and a nonzero $\vec p\in k_{w_x}^{\{0,\dots,\mathrm r_S\}}$, $\mathrm{Fx}_x(\mathrm{sd},\vec p)=\{\mathfrak t\in\mathsf G:\ \mathrm{ad}_{\... | s5.B.fill.moment.second.defs | s5.B | 2 |
| `\mathrm{Gm}_\mathfrak{t}` |  | fixed | context: …$$\mathrm{Gm}_{\mathfrak t}(a,a')=\bigl\langle\pi(\mathfrak t)\mathcal P^\sharp\mathbf 1_{a'},\,\mathcal P^\sharp\mathbf 1_a\bigr\rangle=\lambda_\c... | s5.B.fill.moment.defs | s5.B | 4 |
| `\mathrm{gm}` |  | fixed | context: …igr)+z/N_S=\vec e_{\mathrm{ko}}$, so $\mathrm L^{-1}=\mathrm L'$. Let $U_S(\mathbb A_f)=\{\mathrm{gm}\in GL_{\mathsf R}(\mathbb A_f):\mathrm{gm}^{\... | s5.B.fill.moment.trace.defs | s5.B | 3 |
| `\mathrm{gp}` |  | fixed | context: …) $\|l(i)\|\le3a$ for every $i\in\mathsf R$; (P3) $\mathrm{hp}$ has gap $\mathrm{gp}$ for the signs $1$, for every real number $\mathrm{gp}$; (P4) ... | s5.B.col.idx.sys.exist.fun.par | s5.B | 3 |
| `\mathrm{gr}` |  | fixed | context: …Q$ with signs $s_V$ ([[the unitary groups\|s5.defs.unitary]]), and let $\mathrm{gr}$ be a grading of $V$ in the sense of [[the objects of the seesa... | s5.B.fill.moment.trace.off.shared.gradingc | s5.B | 2 |
| `\mathrm{hp}` |  | fixed | context: …ibrary's fixed bijection $\mathrm{nu}:X_0\to\{0,\dots,k-1\}$, and put $\mathrm{hp}(i)=2\mathrm{dw}_v(\mathrm{nu}(i))+k-1-2\,\mathrm{nu}(i)$ with $\... | s5.B.col.idx.sys.exist.fun.defs | s5.B | 3 |
| `\mathrm{in}` |  | fixed | context: …(B1) for $i\le\varrho$, all $p,q$ and $c_1\in\mathbb C$, the function $\mathrm{in}(c)=\mathrm{wave}(c_1 c)\,J_{i+1}(p[i\mapsto\mathrm u(c)],q[i\map... | s5.B.col.idx.sys.conds | s5.B | 2 |
| `\mathrm{Jg}_x` |  | fixed | context: …blocks $\{\mathsf e_j\}$ and $\{\mathsf e^*_j\}$ by identity blocks ($\mathrm{Jg}_x(\mathsf e_j,\mathsf e^*_j)=\mathrm{Jg}_x(\mathsf e^*_j,\mathsf ... | s5.B.fill.moment.second.defs | s5.B | 2 |
| `\mathrm{jp}` |  | fixed | context: …}_2)$ a homomorphism and $\mathrm{pf}:\mathrm{Gp}\to\mathbb C$. Write $\mathrm{jp}(s)=(\mathrm{jp}_1(s),\mathrm{jp}_2(s))$, $\mathrm{so}(s)=(\mathr... | s5.B.col.idx.sys.exist.fun.defs | s5.B | 3 |
| `\mathrm{lev}` |  | fixed | context: …oup, the Bessel group and the character.* Give the indices the levels $\mathrm{lev}(a)=a-1$, $\mathrm{lev}(a^*)=2\varrho-(a-1)$ for $1\le a\le\varr... | s5.B.col.idx.sys.conds | s5.B | 2 |
| `\mathrm{Lp}` |  | fixed | context: …rm{um}-1)\mathrm{Em}_2^{\mathsf H}\bigr)$. The *Laplace integrand* is $\mathrm{Lp}(s)=\psi_{\mathrm{lq}_1}(\mathrm{jp}_1(s))\,\overline{\psi_{\math... | s5.B.col.idx.sys.exist.fun.defs | s5.B | 4 |
| `\mathrm{lq}` |  | fixed | context: …Mx}-1\}\to\mathcal Y$ a bijection and $\mathrm{Bd}$ real. A parameter $\mathrm{lq}$ for the signs $\mathrm{sn}$ is *steep for $\mathrm{Bd}$ and $\m... | s5.B.col.idx.sys.exist.fun.defs | s5.B | 7 |
| `\mathrm{L}` |  | fixed | context: …(\overline{\mathrm{pb}_S}/N_S)z\bigr)+z/N_S=\vec e_{\mathrm{ko}}$, so $\mathrm L^{-1}=\mathrm L'$. Let $U_S(\mathbb A_f)=\{\mathrm{gm}\in GL_{\math... | s5.B.fill.moment.trace.defs | s5.B | 2 |
| `\mathrm{mass}_r` |  | fixed | context: …$$\mathrm{mass}_r=\sum_{c\in\Gamma_r\backslash G_f^{(r)}/K_0^{(r)}}\frac1{\#\{\digamma\in\Gamma_r:\mathrm{rep}(c)^{-1}\digamma\,\mathrm{rep}(c)\in ... | s5.B.fill.defs | s5.B | 9 |
| `\mathrm{ms}` |  | fixed | context: …wo open subgroups of $G_f$. For an open subgroup $L\subseteq K_0$ put $\mathrm{ms}(L)=\sum_{c\in\Gamma\backslash G_f/L}1/\#\{\digamma\in\Gamma:\mat... | s5.B.fill.mass.index | s5.B | 3 |
| `\mathrm{n}_\mathrmf` |  | fixed | context: …the data\|s5.defs.weights]], the index set $X_0$ (with $k=\#X_0$), and $\mathrm n_{\mathrm f}=\varrho+1$. All objects below are written for these; ... | s5.B.col.idx.sys.conds | s5.B | 7 |
| `\mathrm{PF}` |  | fixed | context: …(iv) *The normalized series.* $\mathrm{PF}$ is the space of principal forms on $Y_0$ ([[the rows\|s5.defs.chosen]]… | s5.B.fill.moment.defs | s5.B | 5 |
| `\mathrm{pf}` |  | fixed | context: …jp}_1(s)-1)=\operatorname{tr}(\mathrm{jp}_2(s)-1)$ for all $s$; (TF3) $\mathrm{pf}(st)=\mathrm{pf}(s)+\mathrm{pf}(t)$; (TF4) $\operatorname{Re}\mat... | s5.B.col.idx.sys.exist.fun.defs | s5.B | 3 |
| `\mathrm{ph}` |  | fixed | context: …rm{fr}(y^{-1}\omega y),h)$ (here $U(\operatorname{diag}1)=U(k)$), and $\mathrm{ph}(\omega,h)=\mathrm{srs}(\omega)-\overline{\mathrm{srs}(\omega)}$.… | s5.B.col.idx.sys.exist.fun.defs | s5.B | 5 |
| `\mathrm{Pl}` |  | fixed | context: …mathrm{Fx}_x(\mathrm{dv}(x))$ for every $x\in\mathrm{Pl}$, and either $\mathrm{Pl}=C^{(0)}$ or there is $x\in C^{(0)}$ with $\mathrm{lm}_{\mathrm{o... | s5.B.fill.moment.second.defs | s5.B | 9 |
| `\mathrm{Pt}` |  | fixed | context: …le of $g_0g_1$ integral off $\mathrm{Pt}$, and let a filling level at $\mathrm{Pt}$ be given. For every $\mathrm{Pl}\subseteq C^{(0)}$ and assignme... | s5.B.fill.moment.second.fix.main.sys | s5.B | 7 |
| `\mathrm{red}` |  | generic | context: …, and $\mathrm{red}:K_{\mathrm{lat}}\to\mathsf G$ is the homomorphism $\mathrm{red}(\mathrm{kl})=(\mathrm{kl}\bmod w_x)_{x\in C}$ reducing every en... | s5.B.fill.moment.trace.defs | s5.B | 2 |
| `\mathrm{Rg}` |  | fixed | context: …**Shapes, split Gram matrices and the orbit point.** Let $\mathrm{Rg}$ be a commutative ring with an involution $\star$ (Mathlib's StarRing:… | s5.B.fill.moment.second.fix.main.shared.orbitpoint | s5.B | 3 |
| `\mathrm{Sg}` |  | fixed | context: …*(e) The graph group.* $\mathrm{Sg}=\{(\omega,h)\in G_1\times U(k):\mathrm{toB}(h)^{-1}\omega\in\mathrm{Un}\}$, a subgroup of $G_1\times U(k)$ (a c... | s5.B.col.idx.sys.exist.fun.defs | s5.B | 4 |
| `\mathrm{Sh}` |  | fixed | context: …*(i) Shapes.* A *shape* $\mathrm{Sh}$ is a natural number $\mathrm{hr}$, a finite index set $\mathrm{Kx}$ a… | s5.B.fill.moment.second.fix.main.shared.orbitpoint | s5.B | 2 |
| `\mathrm{size}` |  | fixed | context: …*(d) Size and cut.* For $y\in G_1$, $\mathrm{size}(y)=\inf_{s\in\mathrm{Bs}}\bigl(\\|sy\\|+1\bigr)$, $\\|\cdot\\|$ the operator norm on $\mathbb C^... | s5.B.col.idx.sys.conds | s5.B | 5 |
| `\mathrm{sn}` |  | fixed | context: …ame{diag}(\mathrm{sn})\omega=\operatorname{diag}(\mathrm{sn})\}$; for $\mathrm{sn}=1$ this is the unitary group. $\mathrm{lq}$ *has gap* $\mathrm{g... | s5.B.col.idx.sys.exist.fun.defs | s5.B | 2 |
| `\mathrm{sn}_1` |  | fixed | context: …d) Two-factor maps.* Let further $\mathcal Y_1=\mathcal Y$ with signs $\mathrm{sn}_1=\mathrm{sn}$ and parameter $\mathrm{lq}_1$, $\mathcal Y_2$ a f... | s5.B.col.idx.sys.exist.fun.defs | s5.B | 2 |
| `\mathrm{sn}_2` |  | fixed | context: …(s)+\mathrm{pf}(t)$; (TF4) $\operatorname{Re}\mathrm{pf}(s)=0$; (TF5) $\mathrm{sn}_2(\mathrm{tm}(\mathrm{xo}))=1$ and $\mathrm{LK}(\mathrm{lq}_2)(\... | s5.B.col.idx.sys.exist.fun.defs | s5.B | 2 |
| `\mathrm{srs}` |  | fixed | context: …olumns of $\mathrm{toB}(h)$ are identity columns). For $s\in G_1$ let $\mathrm{srs}(s)=\sum_{a=1}^{\varrho}s_{o_a,o_{a+1}}$ (the entries just above... | s5.B.col.idx.sys.conds | s5.B | 2 |
| `\mathrm{Th}` |  | fixed | context: …\frac{\mathrm{vol}U(k)}{\mathrm{vol}U(r)}\cdot\frac{2\pi^k}{(k-1)!}$; $\mathrm{Th}=\frac{\mathrm{vol}U(k)}{\mathrm{vol}U(r)}\pi^{(2\varrho+1)k}$; $... | s5.B.col.idx.sys.conds | s5.B | 3 |
| `\mathrm{Tr}` |  | fixed | context: …}_S^2$. Then the energy over $\mathrm{Om}$ of the amplitude sums over $\mathrm{Tr}$ for the cut Bessel functions is at most $w'+\mathrm{Cb}\,b^{-30... | s5.B.fill.moment.second.fix.main.pairs | s5.B | 4 |
| `\mathrm{tr}` |  | fixed | context: …(TF1) $\mathrm{Ph}(\mathrm{so}(s))=\mathrm{pf}(s)$ for all $s$; (TF2) $\operatorname{tr}(\mathrm{jp}_1(s)-1)=\operatorname{tr}(\mathrm{jp}_2(s)-1)$... | s5.B.col.idx.sys.exist.fun.defs | s5.B | 2 |
| `\mathrm{ue}_S` |  | fixed | context: …infinite place $v$ of $E$), $f$ the number of infinite places of $E$, $\mathrm{ue}_S=\sum_{p=0}^{\mathrm r_S-1}(2p+k_S+1)$ and $\mathrm{vol}(\hat{\... | s5.B.fill.moment.defs | s5.B | 2 |
| `\mathrm{Un}` |  | fixed | context: …, and $\mathrm{lev}=\varrho$ on $X_0\cup\{z\}$. The *unipotent group* $\mathrm{Un}$ is the set of $u\in G_1$ that are block upper triangular for $\... | s5.B.col.idx.sys.conds | s5.B | 3 |
| `\mathrm{vol}` |  | fixed | context: …aces of $E$, $\mathrm{ue}_S=\sum_{p=0}^{\mathrm r_S-1}(2p+k_S+1)$ and $\mathrm{vol}(\hat{\mathcal O})=2^{r_2(E)}/\sqrt{\|\mathrm{disc}\,E\|}$ ($r_2... | s5.B.fill.moment.defs | s5.B | 5 |
| `\mathrm{vol}_K` |  | fixed | context: …]]) of finite dimension ([[finiteness fact\|s5.defs.chosen.dim]]). Let $\mathrm{vol}_K$ be the Haar volume of the principal level of the filling da... | s5.B.fill.moment.defs | s5.B | 4 |
| `\mathrm{Zf}_x` |  | fixed | context: …=(\mathrm{Jg}_x\mathrm{Mx})(\mathrm{fr}(j),\mathrm{fr}(j'))$, that is $\mathrm{Zf}_x(\mathrm{Mx})=\mathrm{Fr}^{\mathsf T}\mathrm{Jg}_x\mathrm{Mx}\,... | s5.B.fill.moment.second.defs | s5.B | 2 |
| `\mathsf{G}` |  | fixed | context: …d before ramification.** (i) *The factor groups.* With $C$, $w_x$ and $\mathsf G=\prod_{x\in C}GL_{\mathsf R}(k_{w_x})$ as in [[the chosen places\|... | s5.B.fill.moment.defs | s5.B | 27 |
| `\mathsf{I}` |  | fixed | context: …*(e) Bessel functions.* Let $\mathsf I$ be a finite set and $\mathrm{Rep}_v$ a homomorphism from $U(k)$ to th… | s5.B.col.idx.sys.conds | s5.B | 5 |
| `\mathsf{I}'` |  | fixed | context: …integral, taken to be $0$ when the integrand is not integrable). Let $\mathsf I'$ be finite, $\mathrm{Rep}$ a homomorphism from $U(k)$ to the unita... | s5.B.col.idx.sys.exist.fun.defs | s5.B | 7 |
| `\mathsf{n}` |  | fixed | context: …te-dimensional complex vector spaces, $\mathsf a=\dim\mathcal V\ge1$, $\mathsf n=\dim\mathcal H$; let $\mathcal I$ be a set, $\beta_i:\mathcal V\to... | s5.B.few | s5.B | 3 |
| `\mathsf{R}` |  | fixed | context: …*(a) The real group.* The index set is $\mathsf R=\{1,\dots,\varrho\}\sqcup X_0\sqcup\{z\}\sqcup\{1^*,\dots,\varrho^*\}$ (the indices $\mathsf f_a$... | s5.B.col.idx.sys.conds | s5.B | 22 |
| `\mathsf{Sb}` |  | fixed | context: …ction of an invertible matrix over $\hat{\mathcal O}$ is invertible). $\mathsf{Sb}=\mathrm{red}(K_{\mathrm{lat}}\cap\mathrm{Bs}(\mathbb A_f))$, a s... | s5.B.fill.moment.trace.defs | s5.B | 4 |
| `\mathsf{Vt}_i'` |  | fixed | context: …f the Bessel group\|s5.B.fill.moment.trace.off]]); for $i'\in\{0,1\}$, $\mathsf{Vt}_{i'}=\{\mathfrak s\in\mathsf G:\ \mathfrak s^{(i')}=\mathfrak t... | s5.B.fill.moment.trace.defs | s5.B | 3 |
| `\nu_Sg` |  | generic | context: …es U(k)$ (a closed subgroup), with the subspace topology. Its measure $\nu_{\mathrm{Sg}}$ is the image of the product of $du$ on $\mathrm{Un}$ and ... | s5.B.col.idx.sys.exist.fun.defs | s5.B | 4 |
| `\Phi_v` |  | generic | context: …is $\mathrm{Dg}_v^{-\mathsf H}J_1\mathrm{Dg}_v^{-1}=\Phi_v(J_S)$; as $\Phi_v(\bar y)=\overline{\Phi_v(y)}$ for $y\in E$ ([[the field and its places... | s5.B.fill.moment.trace.defs | s5.B | 9 |
| `C` |  | generic | context: …{\mathsf R}(k_{w_x})$ as in [[the chosen places\|s5.defs.chosen]], let $C^{(i)}=\{x\in C:x=(i,w)\text{ for some }w\}$ for $i\in\{0,1\}$, so that $C... | s5.B.fill.moment.defs | s5.B | 22 |
| `c` |  | generic | context: …ut}\}$ and all $y$, $c(y)\,\\|W_\star(y)\\|\le A_{\mathrm m}(y)$, where $c(y)=1$ if $W_{\mathrm{full}}(y)=W_{\mathrm{cut}}(y)$ and $c(y)=b^{3r^3f}$... | s5.B.col.idx.sys.conds | s5.B | 19 |
| `G_1` |  | fixed | context: …z)$, and $0$ elsewhere; write $\mathrm{hm}(u,u')=u^{\mathsf H}J_1u'$. $G_1=\{g\in GL_{\mathsf R}(\mathbb C):g^{\mathsf H}J_1g=J_1\}$, a closed subg... | s5.B.col.idx.sys.conds | s5.B | 11 |
| `g` |  | generic | context: …=(\mathsf c_\tau)_{\tau\in\mathrm{Pl}}$ a weight on these places, and $g=(g_\tau)_\tau$, $h=(h_\tau)_\tau$ families of square complex matrices with... | s5.B.col.idx.free.mult | s5.B | 23 |
| `h` |  | generic | context: …\tau\in\mathrm{Pl}}$ a weight on these places, and $g=(g_\tau)_\tau$, $h=(h_\tau)_\tau$ families of square complex matrices with index set $n$, one... | s5.B.col.idx.free.mult | s5.B | 22 |
| `I` |  | generic | context: …**The change of coordinates.** *Let $I=I(X_0,\mathsf c)$ be the Weyl indices of the column weight and $\mathsf I_{\mathrm B}$… | s5.B.col.idx.wb | s5.B | 16 |
| `i` |  | generic | context: …athrm{lev}$ with identity diagonal blocks (writing $[i=j]$ for $1$ if $i=j$ and $0$ otherwise: $u_{ij}=[i=j]$ whenever $\mathrm{lev}(j)\le\mathrm… | s5.B.col.idx.sys.conds | s5.B | 43 |
| `J_S` |  | fixed | context: …(i) *The rational group and its Bessel group.* $J_S$ is the hermitian $\mathsf R\times\mathsf R$ matrix over $E$ pairing $… | s5.B.fill.moment.trace.defs | s5.B | 2 |
| `j` |  | generic | context: …^{\mathsf R\times\{0,\dots,\mathrm r_S\}}$ is the matrix whose column $j$ is the basis vector at $\mathrm{fr}(j)$ (the same letter is used for… | s5.B.fill.moment.second.defs | s5.B | 36 |
| `K` |  | generic | context: …initeness of classes\|s5.B.col.idx.fin]], with $n=\{0,\dots,r-1\}$ and $K=K_0^{(r)}$, which is open ([[openness of the levels\|s5.B.fill.mass.open]... | s5.B.fill.defs | s5.B | 21 |
| `K_0` |  | fixed | context: …elic unitary group $G_f^{(r)}$, $\Gamma_r$ the image of $U_r(E)$, and $K_0^{(r)}=G_f^{(r)}\cap GL_r(\hat{\mathcal O})$,… | s5.B.fill.defs | s5.B | 18 |
| `K_ch` |  | fixed | context: …mathsf R}$, $\Gamma_{\mathsf R}$ the image of $U_{\mathsf R}(E)$, and $K_{\mathrm{ch}}=\{\mathsf k\in K_0:\mathrm{red}_{w_x}\mathsf k=1\ \text{for ... | s5.B.fill.mass.aut | s5.B | 3 |
| `K_col` |  | fixed | context: …**The column level is a level.** *$K_{\mathrm{col}}$ is a subgroup of $G_f$ (the finite adelic unitary group of $I_{X_0}$)… | s5.B.col.idx.open | s5.B | 5 |
| `K_lat` |  | fixed | context: …t}}_S$ satisfying the condition of (i) with entries in $\mathbb A_f$. $K_{\mathrm{lat}}=U^{\mathrm{lat}}_S\cap GL_{\mathsf R}(\hat{\mathcal O})$, a... | s5.B.fill.moment.trace.defs | s5.B | 2 |
| `k` | **R** | generic | context: …and weights of the data\|s5.defs.weights]], the index set $X_0$ (with $k=\#X_0$), and $\mathrm n_{\mathrm f}=\varrho+1$. All objects below are writte… | s5.B.col.idx.sys.conds | s5.B | 15 |
| `k_S` |  | fixed | context: …pread\|s5.B.fill.moment.defs]]), a finite index set $\mathsf K_S$ with $k_S=\#\mathsf K_S$ elements, and an element $\mathsf o\in\mathsf K_S$. Its ... | s5.B.fill.moment.second.defs | s5.B | 14 |
| `l` |  | generic | context: …t, $(\mathsf c,e)$ a weight with Weyl indices $I=I(n,\mathsf c)$, and $l=(l_v)_v$ a family of injective functions $l_v:n\to\mathbb Z$. The library'... | s5.B.fill.mass.fdeg.hv | s5.B | 12 |
| `n` |  | generic | context: …h group is finite by [[finiteness of classes\|s5.B.col.idx.fin]], with $n=\{0,\dots,r-1\}$ and $K=K_0^{(r)}$, which is open ([[openness of the leve... | s5.B.fill.defs | s5.B | 27 |
| `R` |  | generic | context: …el.** *Let $\mathrm{Tr}$, $\mathrm{Om}$, $X$, $\mathrm{Cb}$, $w'$ and $R$ be as in [[the reduction to the link energy\|s5.B.fill.moment.second.f… | s5.B.fill.moment.second.fix.main.pairs | s5.B | 4 |
| `r` |  | generic | context: …a$ of [[the integers and weights of the data\|s5.defs.weights]]), with $r=\#\mathsf R=2\varrho+k+1$; write $e_a,e^*_a$ for the basis vectors of the... | s5.B.col.idx.sys.conds | s5.B | 29 |
| `U` |  | generic | context: …a *parameter* is a function $\mathrm{lq}:\mathcal Y\to\mathbb Z$, and $U(\operatorname{diag}\mathrm{sn})=\{\omega\in GL_{\mathcal Y}(\mathbb C):\om... | s5.B.col.idx.sys.exist.fun.defs | s5.B | 22 |
| `U_S` |  | generic | context: …1$ on the diagonal of $X_0$, to $-N_S$ at $(z,z)$, and $0$ elsewhere. $U_S(E)=\{\digamma\in GL_{\mathsf R}(E):\digamma^{\mathsf H}J_S\digamma=J_S\}... | s5.B.fill.moment.trace.defs | s5.B | 7 |
| `u` |  | generic | context: …ch that every $c_x$ is a label with no root $u\in k_{w_x}$ satisfying $u^{M_\omega}=1$ and at least one $c_x$ is primitive (labels, primitive label... | s5.B.fill.moment.defs | s5.B | 11 |
| `V` |  | generic | context: …**The constant of a grading.** Let $V$ be a hermitian space with a point on a finite index set $\mathscr Q$… | s5.B.fill.moment.trace.off.shared.gradingc | s5.B | 4 |
| `V_()` |  | fixed | context: …e finite words $\mathrm{wd}$ in the pairs $(i,j)\in\mathsf R^2$, with $V_{()}=W$, such that every $V_{\mathrm{wd}}$ is a Bessel function for $\math... | s5.B.col.idx.sys.conds | s5.B | 2 |
| `W` |  | generic | context: …easurable and bounded ($\\|W(y)\\|\le C$ for one $C$ and all $y$), with $W(uy)=\mathrm{wave}(\mathrm{srs}(u))\,W(y)$ for $u\in\mathrm{Un}$ and $W(\... | s5.B.col.idx.sys.conds | s5.B | 9 |
| `W_full` |  | generic | context: …ll $y$, $c(y)\,\\|W_\star(y)\\|\le A_{\mathrm m}(y)$, where $c(y)=1$ if $W_{\mathrm{full}}(y)=W_{\mathrm{cut}}(y)$ and $c(y)=b^{3r^3f}$ otherwise; ... | s5.B.col.idx.sys.conds | s5.B | 3 |
| `w_p` |  | generic | context: …c\ne0$ and $\mathrm u(0)=1$. For $p:\mathbb N\to\mathbb C^\times$ let $w_p\in G_1$ send $e_a\mapsto p_{a-1}e^*_a$ and $e^*_a\mapsto\bar p_{a-1}^{-1... | s5.B.col.idx.sys.conds | s5.B | 3 |
| `X_0` |  | fixed | context: …parameter of $(\mathsf c_v,0)$ at the place $v$ alone, a parameter on $X_0$ for the signs $1$. $v^+\in\mathbb C^{I^{\mathrm W}_v}$ is the library… | s5.B.col.idx.sys.exist.fun.defs | s5.B | 19 |
| `y` |  | generic | context: …des.* For a Bessel coordinate $\mathrm q\in\mathsf I_{\mathrm B}$ and $y=(y_v)_v\in\prod_vG_1$ let $W_{\mathrm q}(y)=\prod_vW_{\mathrm{full},v}(y_v... | s5.B.fill.moment.trace.defs | s5.B | 21 |
| `\beta` |  | fixed | beta(sigma) = b_1 (thick) or b_2 (s5.C.tw.fit (b): also a real denominator bound) | s5.defs.weights | s5.defs | 3 |
| `\delta` |  | generic | the index bound delta (index at most delta); delta_l its parts | s5.defs | s5.defs | 2 |
| `\delta` |  | generic | context: …**Proof of Theorem 4.4.** Let $y_1,\dots,y_n$ and $\delta$ be as in Lemma 5.1, recall $D>0$ (Theorem B) and $\mathcal L=fa(\log… | s5.proof | s5 | 2 |
| `\ell` |  | generic | a prime l (index; Theorem C); in s5.scale, l = log b | s5.defs | s5.defs | 1 |
| `\ell` |  | generic | context: …or several variables). For $g\in\mathbb C[\![X]\!]$ and a linear form $\ell=\sum_yc_yz_y$ in finitely many variables, $g(\ell)$ is the power series... | s4.data.c0.cm | s4.data | 1 |
| `\Lambda` |  | generic | von Mangoldt's function (Section 5: Lambda_j the theta lift integral) | def.lambda | shared | 2 |
| `\lambda` |  | fixed | lambda = m (1/f) sum log w(v) + (m-1) log(g rd_E / 2pi) - (15/2) log b | s5.defs.level | s5.defs | 3 |
| `\lambda_v` |  | fixed | context: …_v:\mathbb N\to\mathbb N$ and $e_v\in\mathbb Z$. For $0\le p<N_n$ put $\lambda_v(p)=\sum_{p<h<N_n}\mathsf c_v(h)$ (the weight of the diagram $\math... | s5.shared.ishcparamhcparameter | s5 | 2 |
| `\mathbb{A}_f` |  | generic | the finite adeles of E | s5.defs.field | s5.defs | 11 |
| `\mathbf{e}` | **R** | fixed | the good idempotent e^good | s5.defs.chosen | s5.defs | 9 |
| `\mathbf{e}` | **R** | fixed | the good idempotent e^good (bold e; also e^triv) [reserved] | Step 18 worker brief | paper | 9 |
| `\mathcal{O}_E` |  | fixed | the ring of integers of E | s5.defs.field | s5.defs | 5 |
| `\mathcal{O}_w` |  | generic | the ring of integers of E_w | s5.defs.field | s5.defs | 2 |
| `\mathcal{P}` |  | fixed | the Poincare series (only) | s5.defs.poincare | s5.defs | 9 |
| `\mathcal{W}` |  | generic | W_{c,e}(g) = prod det(g_v)^{e_v} S_c(g), the Weyl module matrices | s5.defs.forms | s5.defs | 1 |
| `\mathcal{W}_\mathsf{c},e` |  | generic | context: …trices $g=(g_v)_v$, $g_v\in GL_n(R)$, over a commutative ring $R$ let $\mathcal W_{\mathsf c,e}(g)=\prod_v\det(g_v)^{e_v}\cdot S_{\mathsf c}(g)$, w... | s5.defs.forms | s5.defs | 3 |
| `\mathfrak{s}` | **R** | fixed | elements of the finite group G | s5.defs.chosen | s5.defs | 11 |
| `\mathfrak{s}` | **R** | fixed | elements of the finite group G (sans G) [reserved] | Step 18 worker brief | paper | 11 |
| `\mathfrak{z}_w` |  | fixed | the norm-one central adele at w in Pi_N | s5.defs.columns | s5.defs | 2 |
| `\mathrm{Col}` |  | fixed | the space of columns | s5.defs.columns | s5.defs | 8 |
| `\mathrm{gb}` |  | fixed | context: …thbb Z$. Assume that for every $\tau\in\mathrm{Tp}$, $l_\tau$ has gap $\mathrm{gb}$ for the signs $s$ (as in (a) of [[the definitions for the Besse... | s5.shared.existsishcparamofhasgap | s5 | 1 |
| `\mathrm{Gm}` |  | fixed | context: …rm{Gm}$ over $\mathbb A_f$ is *unimodular over $\hat{\mathcal O}$* if $\mathrm{Gm}^{\mathsf H}=\mathrm{Gm}$ and $\mathrm{Gm}\in GL_{Y_j}(\hat{\math... | s5.defs.theta.spaces.defs | s5.defs | 4 |
| `\mathrm{Gp}` |  | fixed | context: …**Idempotent kernels.** Let $\mathrm{Gp}$ be a group with a topology and a measure space structure (a $\sigma$-… | s5.shared.isidempotentkernel | s5 | 4 |
| `\mathrm{gp}` |  | fixed | context: …l_\tau:n\to\mathbb Z$. Assume (hc) for every $\tau$, $l_\tau$ has gap $\mathrm{gp}$ for the signs $s$ (as in (a) of [[the definitions of the system... | s5.shared.existsishcparamofle | s5 | 3 |
| `\mathrm{lift}` |  | generic | the fixed lift of residues lift(s) in K_0 | s5.defs.unitary | s5.defs | 3 |
| `\mathrm{num}` |  | generic | the numbering num: R -> {0..r-1} | s5.defs.weights | s5.defs | 4 |
| `\mathrm{pr}` |  | fixed | context: …*Matching.* Let $\mathrm{pr}:\mathrm{Rw}\to\mathbb Z$, $\mathrm{pr}':\mathrm{Cl}\to\mathbb Z$. A vector $\mathrm{pr}$ on an… | s5.defs.theta.datum.defs | s5.defs | 1 |
| `\mathrm{red}` |  | generic | reduction mod w, red_w: K_0 -> GL_n(k_w) | s5.defs.unitary | s5.defs | 2 |
| `\mathrm{rk}` |  | fixed | context: …mathrm{pr}$ on $\mathrm{Rw}$ with signs $\mathrm{sg}_\mathrm{Rw}$ let $\mathrm{rk}^{\mathrm{all}}(i)=\#\{i':\mathrm{pr}(i')<\mathrm{pr}(i)\}-\#\{i'... | s5.defs.theta.datum.defs | s5.defs | 1 |
| `\mathrm{St}` |  | fixed | context: …is taken to be $0$ when infinitely many of its terms are nonzero. Let $\mathrm{St}(\mathrm{fn})=\{\mathsf v\in\mathsf H:\mathrm{fn}(\mathsf u\maths... | s5.shared.classintegraleqofle | s5 | 3 |
| `\mathrm{tops}` |  | fixed | the tops: infinite places tau with cl_{N_0}(tau) = 1 | s4.data | s4.data | 2 |
| `\mathrm{wt}` |  | fixed | context: …nd $l'=(l'_\tau)_\tau$, $l'_\tau:n'\to\mathbb Z$, and integer weights $\mathrm{wt}=(\mathrm{wt}_\tau)_\tau$, $\mathrm{wt}'=(\mathrm{wt}'_\tau)_\tau... | s5.defs.theta.datum.defs | s5.defs | 1 |
| `\mathsf{c}` |  | fixed | the column weight c_tau(h) | s5.defs.weights | s5.defs | 15 |
| `\mathsf{c}` |  | fixed | context: …i}$ and $n'=(n'_\tau)_{\tau\in\Phi}$ families of finite row sets, and $\mathsf c=(\mathsf c_\tau(h))_{\tau\in\Phi,\,h\in\mathbb N}$ natural numbers... | s5.shared.refl | s5 | 15 |
| `\mathsf{e}` |  | fixed | context: …in the sense of [[the coefficient lemma\|s5.A.projsize.coef]]: writing $\mathsf e(\mathfrak t)$ for the coefficient of $\mathfrak t\in\mathsf J$ in... | s5.shared.ischar | s5 | 2 |
| `\mathsf{f}` |  | generic | the indices f_1..f_varrho, f*_1..f*_varrho of R | s5.defs.weights | s5.defs | 1 |
| `\mathsf{G}` |  | fixed | the finite group G = prod_{x in C} GL_R(k_{w_x}) | s5.defs.chosen | s5.defs | 27 |
| `\mathsf{R}` |  | fixed | the index set of r elements | s5.defs.weights | s5.defs | 22 |
| `\mathsf{U}` |  | fixed | the cost of one direction | s5.defs | s5.defs | 1 |
| `\omega` |  | generic | the residue characters omega_w (s5.pair.defs: a weight omega) | s5.defs.chosen | s5.defs | 5 |
| `\Phi_v` |  | generic | the fixed complex embedding of E inducing the infinite place v (CM type) | s5.defs.field | s5.defs | 9 |
| `\Pi_N` |  | fixed | the set of finite places containing pi_N | s5.defs.level | s5.defs | 5 |
| `\pi` |  | generic | the action pi of G on principal forms | s5.defs.chosen | s5.defs | 13 |
| `\pi_N` |  | fixed | pi_N in O_E with pi_N conj(pi_N) = N | s5.defs.level | s5.defs | 3 |
| `\pi_g` |  | fixed | pi_g in O_K with pi_g conj(pi_g) = g_0 g_1 | s5.defs.chosen | s5.defs | 3 |
| `\psi` |  | generic | the tame part psi = (psi_w)_w of a character | s5.defs.twist | s5.defs | 6 |
| `\rho` |  | generic | right translation (rho(k)F)(g) = F(g(1,k)) | s5.defs.forms | s5.defs | 3 |
| `\sigma` |  | generic | an infinite place of E (sigma, tau, rho thick places); Aut C in Section 5 | s4.data | s4.data | 7 |
| `\tau` |  | generic | an infinite place of E (a top) | s4.data | s4.data | 3 |
| `\upsilon` |  | generic | primitive N_0-th roots of unity | s4.data | s4.data | 1 |
| `\varphi` |  | generic | an algebraic form phi: G_f -> C^I | s5.defs.forms | s5.defs | 12 |
| `\varrho` |  | fixed | varrho = floor(m/2) - 1 (truncated) | s5.defs.weights | s5.defs | 8 |
| `A` |  | generic | context: …- *Area and hermitian form.* $A(\mathscr Z)=\|\operatorname{Im}(\bar o_1o_2)\|>0$, and $H(l,z)=\frac{\pi}{A(\mathscr Z)}\,z\,\bar l$ for $l,z\in\ma... | s4.data.c0.cm | s4.data | 19 |
| `A_g` |  | fixed | context: …*Graded lattice basis.* Let $A_g$ be the finite idele $\alpha/\pi_g$ of the statement (with $\pi_g$ the… | s5.defs.theta.spaces.defs | s5.defs | 1 |
| `a` |  | fixed | the least multiple of N_1 that is >= xb | s4.data | s4.data | 27 |
| `a` |  | generic | context: …c\in \mathrm{Cl}}A_{ac}B_{bc}+\mathrm g_1[a=b]$, $[a=b]$ being $1$ if $a=b$ and $0$ otherwise, with $\mathrm s_{ab}=1$ if $\mathrm{sg}_\mathrm{Rw… | s5.defs.theta.datum.defs | s5.defs | 27 |
| `a_1` |  | fixed | context: …r), and two complex numbers $\mathrm{tq}=\mathrm{tq}(\mathscr Z)$ and $a_1=a_1(\mathscr Z)$, such that, with $\wp$ the Weierstrass function and $g_... | s4.data.c0.cm | s4.data | 4 |
| `B_a` |  | fixed | the cut-off Bessel function | s5.defs.poincare | s5.defs | 1 |
| `b` |  | fixed | the scale b = e^{log b} of the admissible data | s4.data | s4.data | 34 |
| `b` |  | generic | context: …string indices $(b,c)$ the entry $1$ if $c=b'$ and $b\ne c$, $-N$ if $b=c=b'$, and $0$ otherwise; and $0$ between $X_j$ and the string.… | s5.defs.theta.spaces.defs | s5.defs | 34 |
| `b'` |  | fixed | context: …j=r+jt=\#Y_j$). Indices of $Y_j$ are written through $\mathrm{ix}_j$; $b'=\mathsf l_j-1-b$ for a string index $b$.… | s5.defs.theta.spaces.defs | s5.defs | 1 |
| `C` |  | fixed | the set of chosen places (i, w) | s5.defs.chosen | s5.defs | 22 |
| `c` |  | fixed | the constant c = C_0 + (2d+6) + N_0 + \|c_CS\| + ... ; in Section 5 also labels c, c_x and column letters | s4.data | s4.data | 19 |
| `c` |  | generic | context: …for $p\in X_j$; at a pair of string indices $(b,c)$ the entry $1$ if $c=b'$ and $b\ne c$, $-N$ if $b=c=b'$, and $0$ otherwise; and $0$ between $X… | s5.defs.theta.spaces.defs | s5.defs | 19 |
| `c'` |  | fixed | c' = floor(log_3 eta) + 5 | s4.data | s4.data | 9 |
| `c_N` |  | fixed | the nonzero constant c_N of the seesaw identity | s5.defs.cN | s5.defs | 1 |
| `c_x` |  | fixed | the labels of a good family (c_x)_{x in C} | s5.defs.chosen | s5.defs | 3 |
| `D` | **R** | fixed | the dimension of the space of rows | s5.defs | s5.defs | 6 |
| `D` | **R** | fixed | the dimension of the space of rows [reserved] | Step 18 worker brief | paper | 6 |
| `d` |  | fixed | the fixed prime d = 7 mod 8 (parameter) | def.lambda | shared | 11 |
| `E` |  | fixed | the field E = K(zeta_{N_1}) | s4.data | s4.data | 36 |
| `E` |  | generic | context: …**The field and its places.** $E=K(\zeta_{N_1})$ is the field of the [[admissible data\|s4.data]]; it is a CM field, an… | s5.defs.field | s5.defs | 36 |
| `E` |  | generic | context: …nent).** *Let $\eta\ge0$ be an integer, with $N_1=3^{c'}2^{\eta}N_0$, $E=K(\zeta)$ and $\zeta=\zeta_{N_1}$ formed from it as in [[the places as a g... | s5.shared.differentgeneral | s5 | 36 |
| `E_w` |  | generic | the completion of E at w | s5.defs.field | s5.defs | 1 |
| `e` |  | generic | e_j the determinant exponents; e a weight exponent (c, e); e_c label idempotents; e_V vacua | s5.defs.weights | s5.defs | 17 |
| `e` |  | generic | context: …ts $0$ and finite part $(\alpha y_i)_i$, so the exponential factor is $e^0=1$, the condition reads $y_i\in\widehat{\mathcal O}_E$ for every $i$, an… | s4.data.c0.inner | s4.data | 17 |
| `e'` |  | generic | context: …he pair theta kernel\|s5.C.vol.rows.crude.grid.lib.hom]]); let $e$ and $e'$ be functions on $G_\infty(s)$ and $G_\infty(s')$, and $\Phi_\star\in… | s5.shared.formrepformlift | s5 | 2 |
| `e_c` |  | fixed | the label idempotent of a label c | s5.defs.chosen | s5.defs | 1 |
| `e_c_x` |  | generic | context: …where $e_{c_x}(\mathfrak s_x)$ is the coefficient of $\mathfrak s_x$ in $e_{c_x}$.… | s5.defs.chosen | s5.defs | 3 |
| `e_l` |  | generic | the discrete-series kernel product e_l | s5.defs.forms | s5.defs | 1 |
| `F` |  | generic | an automorphic form F: G -> C (generic letter for forms) | s5.defs.forms | s5.defs | 15 |
| `F` |  | generic | context: …_{N_1}$ its derivative, $\mathrm{dv}=\mathrm{cyc}'_{N_1}(\zeta)$, and $F=\mathbb Q(\zeta)\subseteq E$. Then:*… | s5.shared.differentgeneral | s5 | 15 |
| `F_\varphi` |  | fixed | context: …iagram $\mathsf c_v$ in row $p$). For an algebraic form $\varphi$ put $F_\varphi(g)=(v^+)^*\,W\,\mathcal W_{\mathsf c,e}\bigl((\overline{(g_\infty^... | s5.defs.forms | s5.defs | 1 |
| `f` |  | fixed | the number of infinite places of E | s4.data | s4.data | 33 |
| `G` |  | fixed | G(s) = G_infty(s) x G_f; G = G(s) in s5.defs.forms | s5.defs.unitary | s5.defs | 26 |
| `G_\infty` |  | fixed | G_infty(s), the archimedean unitary group | s5.defs.unitary | s5.defs | 1 |
| `G_f` |  | fixed | G_f = U(1)(A_f), the finite unitary group | s5.defs.unitary | s5.defs | 20 |
| `g` |  | fixed | g = g_0 g_1 (the level of the rows) | s5.defs | s5.defs | 23 |
| `g_0` |  | fixed | the prime g_0 of the data | s4.data | s4.data | 14 |
| `g_1` |  | fixed | the prime g_1 of the data | s4.data | s4.data | 13 |
| `g_i` |  | fixed | the primes g_0, g_1 of the data | s4.data | s4.data | 6 |
| `H` |  | generic | a subgroup H of prod GL_n(k_w) cutting out a level; H_vartheta the level of the last stage | s5.defs.forms | s5.defs | 13 |
| `H` |  | generic | context: …mitian form.* $A(\mathscr Z)=\|\operatorname{Im}(\bar o_1o_2)\|>0$, and $H(l,z)=\frac{\pi}{A(\mathscr Z)}\,z\,\bar l$ for $l,z\in\mathbb C$.… | s4.data.c0.cm | s4.data | 13 |
| `h` |  | generic | context: …nite place $\tau$ and $h\in\mathbb N$, $\mathsf c_\tau(h)$ is: $a$ if $h=1$ and $\tau$ is a top, $0$ if $h=1$ and $\tau$ is not a top; otherwise… | s5.defs.weights | s5.defs | 22 |
| `h_c` |  | fixed | the class representative of c | s5.defs.poincare | s5.defs | 1 |
| `I` |  | generic | I = I(n, c), the Weyl indices | s5.defs.forms | s5.defs | 16 |
| `I_n` |  | generic | the standard definite space | s5.defs.unitary | s5.defs | 8 |
| `i` |  | generic | context: …10. *congruence:* $g_i\equiv1\pmod{N_1d}$ for $i=0,1$;… | s4.data | s4.data | 43 |
| `i_N` |  | fixed | i_N = c_N (inclusion of the ramified columns) | s5.defs.cN | s5.defs | 1 |
| `j` |  | generic | context: …r cases. The *determinant exponent* of stage $j$ is $e_j(\tau)=0$ for $j=0$ and $e_j(\tau)=\lfloor n_{j-1}/2\rfloor-w_j(\tau)\in\mathbb Z$ for $j… | s5.defs.weights | s5.defs | 36 |
| `K` |  | fixed | the field K = Q(sqrt(-d)); in Section 5 also K_0, K(w,H), K_col for levels | def.lambda | shared | 21 |
| `K` |  | generic | context: …group $H\subseteq\prod_iGL_n(k_{w_i})$, the *level cut out by $H$* is $K(w,H)=\{\mathsf k\in K_0:(\mathrm{red}_{w_i}\mathsf k)_i\in H\}$; for $H=\{... | s5.defs.unitary | s5.defs | 21 |
| `K'` |  | fixed | context: …thsf q\mathsf u\in K'\}$, and let the* class sum *of $\mathrm{fn}$ at $K'$ be*… | s5.shared.classintegraleqofle | s5 | 4 |
| `K_0` |  | fixed | K_0 = G_f cap GL_n(O-hat) | s5.defs.unitary | s5.defs | 18 |
| `K_col` |  | fixed | the column level | s5.defs.columns | s5.defs | 5 |
| `k` | **R** | fixed | the rank k = r + 1 - m | s4.data | s4.data | 15 |
| `k` | **R** | generic | context: …tegers and weights of the data.** For [[admissible data\|s4.data]] put $k=r+1-m$, $t=5r$, $h_2=r^8$, $\mathsf h=2h_2$, $n_j=k+j(t+1)$, $\varrho=\lf... | s5.defs.weights | s5.defs | 15 |
| `k` | **R** | fixed | the rank k = r + 1 - m [reserved] | Step 18 worker brief | paper | 15 |
| `k_w` |  | generic | the residue field O_w / w | s5.defs.field | s5.defs | 2 |
| `l` |  | fixed | a type family l = (l_v)_v of functions l_v: n -> Z (also the block index of chi_vartheta) | s5.defs.forms | s5.defs | 12 |
| `l` |  | generic | context: …$\mathrm{ew}:\mathrm{Tp}\to\mathbb Z$, $\mathrm{gp}\in\mathbb R$, and $l=(l_\tau)_{\tau\in\mathrm{Tp}}$ functions $l_\tau:n\to\mathbb Z$. Assume (h... | s5.shared.existsishcparamofle | s5 | 12 |
| `l'` |  | fixed | context: …, signs $t$), families $l=(l_\tau)_\tau$, $l_\tau:n\to\mathbb Z$, and $l'=(l'_\tau)_\tau$, $l'_\tau:n'\to\mathbb Z$, and integer weights $\mathrm{w... | s5.defs.theta.datum.defs | s5.defs | 2 |
| `l_v` |  | fixed | context: …njective, and for each $i\in n$ there is $p\in\{0,\dots,\#n-1\}$ with $l_v(i)=2(e_v+\lambda_v(p))+\#n-1-2p$, $\lambda_v(p)$ the weight of the diagr... | s5.defs.forms | s5.defs | 6 |
| `M_\omega` |  | fixed | M_omega = (N_0 d)^{eta+6} | s4.data | s4.data | 1 |
| `M_\omega` |  | fixed | context: …*Residue characters.* Let $M_\omega=(N_0d)^{\eta+6}$. For a chosen $w$ a character $T_w$ of $k_w^\times$ of order exactly… | s5.defs.chosen | s5.defs | 1 |
| `N` |  | fixed | the level prime N (N = 1 mod M_omega^2, lambda <= log N <= lambda + sqrt(log b)) | s5.defs.level | s5.defs | 9 |
| `N_0` |  | fixed | the parameter N_0 (Theorem 3.1) | s4.data | s4.data | 2 |
| `N_1` |  | fixed | N_1 = 3^{c'} 2^eta N_0 | s4.data | s4.data | 1 |
| `n` |  | generic | context: …da(n)$. Concretely, for $n\equiv1$ mod $M$: $\lambda_M(n)=2\log p$ if $n=p^j$ with $(p/d)=-1$ and $j$ odd; $\lambda_M(n)=\log d$ if $n$ is a power… | def.lambda | shared | 27 |
| `n` |  | generic | context: …$V$ be a standard hermitian space over $E$ with basis indexed by $I$, $n=\#I$, and $\mathcal S(V)$, $e_V$, $\varrho_V$, $\theta_V$, $[\,\cdot\,]$,… | s4.data.c0.inner | s4.data | 27 |
| `n` |  | generic | context: …**Hermitian spaces and unitary groups.** Let $n$ be a finite index set. For a commutative ring $R$ with involution and… | s5.defs.unitary | s5.defs | 27 |
| `n` |  | generic | context: …ter with a lower bound comes from a weight).** *Let $\mathrm{Tp}$ and $n$ be finite index sets, $\mathrm{Nn}=\#n$, $s:n\to\{\pm1\}$ signs, $\ma… | s5.shared.existsishcparamofle | s5 | 27 |
| `P` |  | generic | a system of places P | s5.defs.forms | s5.defs | 3 |
| `p` |  | generic | p_j the stage types (also primes p, pairs p of s5.C.tw.fit) | s5.defs.weights | s5.defs | 12 |
| `p` |  | generic | context: …e $p\mid N_0$, as $2$ and $3$ divide $18480$, which divides $N_0$; if $p=2$, $p\mid N_0/8$ as $N_0/8$ is even, and if $p$ is odd, $p\mid N_0=8\cd… | s4.data | s4.data | 12 |
| `p_j` |  | generic | the type p_j = (p_{j,tau}) of stage j | s5.defs.weights | s5.defs | 1 |
| `Q` |  | generic | the finite set of places of a tame character | s5.defs.twist | s5.defs | 1 |
| `q` |  | generic | context: …ng index $b$ and $q\in X_j$, $\mathrm{scl}_j(\bar\pi_N\pi_N)^{-1}$ if $q=\ast$ and $b=b'$ (only when $\mathsf l_j$ is odd), and $0$ otherwise; for s… | s5.defs.theta.spaces.defs | s5.defs | 7 |
| `r` |  | fixed | the rank r of the data, r = 3^{q+1}, x^5 <= r <= 3x^5 | s4.data | s4.data | 29 |
| `S_\mathsf{c}` |  | fixed | context: …{\mathsf c,e}(g)=\prod_v\det(g_v)^{e_v}\cdot S_{\mathsf c}(g)$, where $S_{\mathsf c}(g)$ is the $I\times I$ matrix by which $(g_v)_v$ acts on Weyl'... | s5.defs.forms | s5.defs | 2 |
| `s` |  | generic | context: …operatorname{Re}s>1$, continued to $\mathbb C$ (with a simple pole at $s=1$ when $\chi$ is principal). We write $\tilde L(s,\chi)=L(s,\chi)$ when… | def.L | shared | 10 |
| `s` |  | generic | context: …*From forms to algebraic forms.* Let $V=I_n$ (so $s=1$) and let $l$ be twice a Harish-Chandra parameter of $(\mathsf c,e)$ (… | s5.defs.forms | s5.defs | 10 |
| `T` | **R** | fixed | subsets of the finite group G (sans G); T_w the residue characters, T_1..T_j the copies (blocks) of {0..t-1} in Y_j [reserved] | Step 18 worker brief | paper | 1 |
| `t` |  | fixed | t = 5r (block size) | s5.defs.weights | s5.defs | 1 |
| `U` |  | generic | unitary groups U(J), U(k), U(r), U(1); U_n(E) | s5.defs.unitary | s5.defs | 22 |
| `U_n` |  | generic | context: …$, with all signs $+1$; its rational points in $G_f$ are the image of $U_n(E)=\{\digamma\in GL_n(E):\digamma^{\mathsf H}\digamma=1\}$. A space is *... | s5.defs.unitary | s5.defs | 11 |
| `u` |  | generic | the matrix u over the jmath-adic integers of the index | s5.defs | s5.defs | 11 |
| `V` |  | generic | context: …data inner product, the vacuum function and vacuum expansions.** Let $V$ be a standard hermitian space over $E$ with basis indexed by $I$, $n=… | s4.data.c0.inner | s4.data | 4 |
| `V` |  | generic | context: …hermitian space with a point* (of rank $\#n$ and signs $s$) is a pair $V=(J,x)$ with $J\in M_n(E)$ and $x\in GL_n(\mathbb A)$ such that $x^{\mathsf H… | s5.defs.unitary | s5.defs | 4 |
| `v` |  | generic | an infinite place of E | s5.defs.field | s5.defs | 39 |
| `v` |  | generic | context: …- *Finite images.* For a finite set $I$ and $v=(v_i)_{i\in I}\in E^I$, $v^\natural=(\alpha^{-1}v_i)_{i\in I}\in\mathbb A_f(E)^I$.… | s4.data.c0.frames | s4.data | 39 |
| `W` |  | generic | the Gram matrix W of s5.pair.defs | s5.defs.forms | s5.defs | 9 |
| `w` |  | generic | the nominal weight w(sigma) = a/x or a/x_1; in Section 5 also finite places w | s4.data | s4.data | 14 |
| `w` |  | generic | context: …**The level prime.** Let $w(\sigma)$ be the nominal weight of the [[admissible data\|s4.data]], $g=g_0g_1$,… | s5.defs.level | s5.defs | 14 |
| `w_0` |  | fixed | w_0(sigma) = b_1 + h_2 (thick) or b_2 + h_2 | s5.defs | s5.defs | 3 |
| `w_j` |  | fixed | the weight w_j(sigma) = beta(sigma) + j h + h_2 | s5.defs.weights | s5.defs | 1 |
| `w_x` |  | fixed | the chosen place w of x = (i, w) in C | s5.defs.chosen | s5.defs | 14 |
| `X_0` |  | fixed | the index set {0..k-2} + {*} | s5.defs.weights | s5.defs | 19 |
| `x` |  | fixed | the scale x = e^{log x} of the admissible data | s4.data | s4.data | 36 |
| `x` |  | generic | context: …g_i\in w\}$ (the chosen places above $g_0$ and above $g_1$), and, for $x=(i,w)\in C$, $w_x=w$. Basic facts on $C$ (finite, $f$ places above each $g... | s5.defs.chosen | s5.defs | 36 |
| `Y` |  | generic | Y_j the stage index sets / spaces | s5.defs.weights | s5.defs | 2 |
| `Y_0` |  | fixed | the hermitian space of stage 0 (rows live on it) | s5.defs.chosen | s5.defs | 18 |
| `z` |  | generic | the index z of R (s5.defs.columns: z_w the central translations) | s5.defs.weights | s5.defs | 10 |
| `z_w` |  | fixed | right translation by z_w (central translations); ramified columns = image of prod(1 - z_w) | s5.defs.columns | s5.defs | 5 |

## s5.C (251 symbols)

| symbol | R | tier | meaning | defining node | scope | uses |
|---|---|---|---|---|---|---|
| `\mathbb{I}` |  | fixed | context: …0$ only for $z=0$, and $\\|t\\|=\|t\|_\ell$ for $t\in\mathbb Q_\ell$. Let $\mathbb I$ be the set of pairs $(\ell,\iota)$ with $\ell$ a prime and $\... | s5.C.ht.def | s5.C | 30 |
| `\mathbb{Q}_\ell` |  | fixed | context: …mily indexed by $\ell$-adic identifications.** For a prime $\ell$ let $\mathbb Q_\ell$ be the field of $\ell$-adic numbers with its absolute value ... | s5.C.ht.def | s5.C | 15 |
| `\mathrm{TK}` |  | fixed | context: …on of a lift, for a translated datum proportional to another).** *Let $\mathrm{TK}=(\omega,\theta)$, $S$, $S'$, $X_\circ$, $e$, $e'$, the arrow $\P... | s5.C.shared.formrepformliftofeqsmul | s5.C | 9 |
| `F` |  | generic | context: …* *Let $H\in\mathbb C$ be nonzero and algebraic over $\mathbb Q$, let $F=\mathbb Q(H)\subseteq\mathbb C$, $n=[F:\mathbb Q]$, and $N=N_{F/\mathbb Q}... | s5.C.ht.emb | s5.C | 101 |
| `l` |  | generic | context: …ows $n_\tau=n$ at every $\tau\in\Phi$, with complex coefficients. Let $l=(l_\tau)_{\tau\in\Phi}$ be any family of functions $l_\tau:n\to\mathbb Z$,... | s5.C.shared.starhighestvector | s5.C | 74 |
| `N` |  | generic | context: …bb Q$, let $F=\mathbb Q(H)\subseteq\mathbb C$, $n=[F:\mathbb Q]$, and $N=N_{F/\mathbb Q}(H)\in\mathbb Q$ the norm of $H$ from $F$ to $\mathbb Q$. L... | s5.C.ht.emb | s5.C | 42 |
| `n` |  | generic | context: …d algebraic over $\mathbb Q$, let $F=\mathbb Q(H)\subseteq\mathbb C$, $n=[F:\mathbb Q]$, and $N=N_{F/\mathbb Q}(H)\in\mathbb Q$ the norm of $H$ fro... | s5.C.ht.emb | s5.C | 236 |
| `R` |  | generic | context: …h $\iota$ exist: apply Lemma [[the extension lemma\|s5.C.ht.ext]] with $R=\mathbb Q$, $f$ the inclusion $\mathbb Q\to\mathbb C$ and $g$ the unique ... | s5.C.ht.def | s5.C | 44 |
| `u_2` |  | generic | context: …ar-ordered ring (Mathlib's StarOrderedRing: $u_1\le u_2$ exactly when $u_2=u_1+\mathrm{nn}$ for some $\mathrm{nn}$ in the additive closure of the e... | s5.C.shared.fockpairingstarselfpos | s5.C | 6 |
| `y` |  | generic | context: …A family $y=(y_{\ell,\iota})_{(\ell,\iota)\in\mathbb I}$ of complex numbers has **height at most** $c\in\mathbb R$ if there ar… | s5.C.ht.def | s5.C | 179 |
| `z` |  | generic | context: …e are used: it is multiplicative, $\\|z\\|\ge0$ with $\\|z\\|=0$ only for $z=0$, and $\\|t\\|=\|t\|_\ell$ for $t\in\mathbb Q_\ell$. Let $\mathbb I$... | s5.C.ht.def | s5.C | 128 |
| `\beta` |  | fixed | beta(sigma) = b_1 (thick) or b_2 (s5.C.tw.fit (b): also a real denominator bound) | s5.defs.weights | s5.defs | 27 |
| `\chi_\vartheta` |  | fixed | the character of the last stage | s5.defs.theta | s5.defs | 3 |
| `\delta` |  | generic | the index bound delta (index at most delta); delta_l its parts | s5.defs | s5.defs | 8 |
| `\delta` |  | generic | context: …**Proof of Theorem 4.4.** Let $y_1,\dots,y_n$ and $\delta$ be as in Lemma 5.1, recall $D>0$ (Theorem B) and $\mathcal L=fa(\log… | s5.proof | s5 | 8 |
| `\delta_\ell` |  | generic | the function l -> delta_l of the index | s5.defs | s5.defs | 2 |
| `\ell` |  | generic | a prime l (index; Theorem C); in s5.scale, l = log b | s5.defs | s5.defs | 106 |
| `\ell` |  | generic | context: …or several variables). For $g\in\mathbb C[\![X]\!]$ and a linear form $\ell=\sum_yc_yz_y$ in finitely many variables, $g(\ell)$ is the power series... | s4.data.c0.cm | s4.data | 106 |
| `\eta` |  | generic | the exponent eta of the data (Section 5 poincare: also the frame element) | s4.data | s4.data | 21 |
| `\Gamma_V` |  | generic | the rational points of the hermitian space V | s5.defs.unitary | s5.defs | 8 |
| `\iota` | **R** | fixed | the isomorphism Phi = (Z/N_1)^x of s4.data; in Section 5 reserved for C = Qbar_l | s4.data | s4.data | 51 |
| `\iota` | **R** | fixed | isomorphisms C = Qbar_l (Theorem C) [reserved] | Step 18 worker brief | paper | 51 |
| `\jmath` | **R** | fixed | context: …\mathcal W_f(V)$ as in the statement of the constant of the jets. Let $\jmath\in E$ and $c_0\in E$ be the elements of the Weil data of $E$ (with $\... | s4.data.c0.inner | s4.data | 21 |
| `\jmath` | **R** | fixed | context: …\tau$ is applied to each entry of the $w_\tau$-component of $g^{-1}$, $\jmath(\xi)=(\jmath(\xi_b))_b$, and $\mathcal W_{\mathsf c,e}$ is that of [[... | s5.defs.integral | s5.defs | 21 |
| `\jmath` | **R** | fixed | places of C above l, ring homomorphisms C -> C_l (the index) [reserved] | Step 18 worker brief | paper | 21 |
| `\kappa` | **R** | fixed | the rational number of Theorem A [reserved] | Step 18 worker brief | paper | 1 |
| `\Lambda` |  | generic | von Mangoldt's function (Section 5: Lambda_j the theta lift integral) | def.lambda | shared | 21 |
| `\Lambda_j` |  | fixed | the theta lift integral | s5.defs.theta | s5.defs | 1 |
| `\lambda` |  | fixed | lambda = m (1/f) sum log w(v) + (m-1) log(g rd_E / 2pi) - (15/2) log b | s5.defs.level | s5.defs | 16 |
| `\lambda_v` |  | fixed | context: …_v:\mathbb N\to\mathbb N$ and $e_v\in\mathbb Z$. For $0\le p<N_n$ put $\lambda_v(p)=\sum_{p<h<N_n}\mathsf c_v(h)$ (the weight of the diagram $\math... | s5.shared.ishcparamhcparameter | s5 | 1 |
| `\mathbb{A}` |  | generic | the adeles of E (A_f the finite adeles) | s5.defs.field | s5.defs | 37 |
| `\mathbb{A}_f` |  | generic | the finite adeles of E | s5.defs.field | s5.defs | 28 |
| `\mathbb{C}_\ell` |  | generic | the completion of an algebraic closure of Q_l | s5.defs.field | s5.defs | 22 |
| `\mathbf{e}` | **R** | fixed | the good idempotent e^good | s5.defs.chosen | s5.defs | 23 |
| `\mathbf{e}` | **R** | fixed | the good idempotent e^good (bold e; also e^triv) [reserved] | Step 18 worker brief | paper | 23 |
| `\mathcal{B}` | **R** | fixed | the budget B = f a (log b)^3 | s4.data | s4.data | 4 |
| `\mathcal{B}` | **R** | fixed | the budget B = f a (log b)^3 [reserved] | Step 18 worker brief | paper | 4 |
| `\mathcal{C}` |  | fixed | context: …m,\mathsf c^Y)$, its level $K$ is $K(w,H_\vartheta)$, its classes are $\mathcal C=\Gamma\backslash G_f/K$ with $\Gamma$ the image of $U_{n_0}(E)$).... | s5.defs.norm | s5.defs | 5 |
| `\mathcal{L}` | **R** | fixed | the unit of error L = log b * B = f a (log b)^4 | s5.defs | s5.defs | 3 |
| `\mathcal{L}` | **R** | fixed | the unit of error L = log b * B = f a (log b)^4 [reserved] | Step 18 worker brief | paper | 3 |
| `\mathcal{O}_E` |  | fixed | the ring of integers of E | s5.defs.field | s5.defs | 59 |
| `\mathcal{O}_\jmath` |  | fixed | the integers of jmath | s5.defs.integral | s5.defs | 2 |
| `\mathcal{O}_w` |  | generic | the ring of integers of E_w | s5.defs.field | s5.defs | 50 |
| `\mathcal{P}` |  | fixed | the Poincare series (only) | s5.defs.poincare | s5.defs | 1 |
| `\mathcal{W}` |  | generic | W_{c,e}(g) = prod det(g_v)^{e_v} S_c(g), the Weyl module matrices | s5.defs.forms | s5.defs | 20 |
| `\mathcal{W}_\mathsf{c},e` |  | generic | context: …trices $g=(g_v)_v$, $g_v\in GL_n(R)$, over a commutative ring $R$ let $\mathcal W_{\mathsf c,e}(g)=\prod_v\det(g_v)^{e_v}\cdot S_{\mathsf c}(g)$, w... | s5.defs.forms | s5.defs | 28 |
| `\mathcal{W}_f` |  | generic | context: …rational vectors of $V$ to those of that space); and the finite part $\mathcal W_f(V)$ is the span of the translates of $e_V$ under the finite Heis... | s4.data.c0 | s4.data | 6 |
| `\mathcal{W}_f` |  | generic | context: …*The finite part and the vacuum datum.* The *finite part* $\mathcal W_f$ of $\mathcal S$ is the span of the vectors $\mathrm{FH}(x)\mathrm{vac… | s5.defs.theta.datum.defs | s5.defs | 6 |
| `\mathfrak{J}_\vartheta` |  | fixed | the algebraic form of the last stage | s5.defs.theta | s5.defs | 8 |
| `\mathfrak{m}` |  | fixed | context: ….* For $0\le j<m$: $\Upsilon_j=\mathrm{fn}_j\otimes \mathrm{vac}$ for $\mathfrak m=\mathfrak m_\vartheta$ (a modulus: [[the level ideals are moduli... | s5.defs.theta.datum.defs | s5.defs | 22 |
| `\mathfrak{m}_\vartheta` |  | fixed | the modulus of the twist | s5.defs.theta | s5.defs | 10 |
| `\mathfrak{s}` | **R** | fixed | elements of the finite group G | s5.defs.chosen | s5.defs | 23 |
| `\mathfrak{s}` | **R** | fixed | elements of the finite group G (sans G) [reserved] | Step 18 worker brief | paper | 23 |
| `\mathfrak{u}` |  | fixed | the splitting character restricted to U(1)(A) | s5.defs.twist | s5.defs | 31 |
| `\mathfrak{z}_w` |  | fixed | the norm-one central adele at w in Pi_N | s5.defs.columns | s5.defs | 2 |
| `\mathrm{cl}` |  | generic | cl_{m'}(sigma), the class of iota(sigma) mod m' | s4.data | s4.data | 7 |
| `\mathrm{cn}` |  | fixed | context: ….** *Let $n,n'$ be finite index sets, $\mathrm{Tp}$ a finite set, and $\mathrm{cn}=(\mathrm{cn}_\tau)_{\tau\in\mathrm{Tp}}$ a family of functions $... | s5.shared.sumdiagramweighteqboxes | s5 | 1 |
| `\mathrm{covol}` |  | fixed | the covolume covol_sigma | s5.defs | s5.defs | 4 |
| `\mathrm{cp}` |  | fixed | context: …ver $\mathrm{sg}(i)\ne\mathrm{sg}(i')$. The *centered parameters* are $\mathrm{cp}(r)=\mathrm{pr}(r)-2\mathrm g_1+\#\mathrm{Cl}$ and, for the swap,... | s5.defs.theta.datum.defs | s5.defs | 1 |
| `\mathrm{cp}'` |  | fixed | context: …{cp}(r)=\mathrm{pr}(r)-2\mathrm g_1+\#\mathrm{Cl}$ and, for the swap, $\mathrm{cp}'(c)=\mathrm{pr}'(c)-2\mathrm g_2+\#\mathrm{Rw}$. A row $r$ and a... | s5.defs.theta.datum.defs | s5.defs | 1 |
| `\mathrm{ek}` |  | fixed | context: …is continuous; (2) $\mathrm{ek}$ is integrable for $\mathrm{vm}$; (3) $\mathrm{ek}(\mathrm{gq}^{-1})=\overline{\mathrm{ek}(\mathrm{gq})}$ for every... | s5.shared.isidempotentkernel | s5 | 1 |
| `\mathrm{fin}` |  | fixed | context: …- *Finite Heisenberg operators.* For $y\in\mathbb A_f(E)^I$, $\mathrm{fin}(y)=\mathrm{sc}(y)\,\varrho_V([y])$; $\mathcal W_f(V)$ is the span of the... | s4.data.c0.inner | s4.data | 2 |
| `\mathrm{gauge}` |  | fixed | the gauge of a vector | s5.defs.integral | s5.defs | 5 |
| `\mathrm{gauge}_\jmath` |  | fixed | context: …$$\mathrm{gauge}_\jmath(g,\xi)=\max_{b\in I}\Bigl\|\Bigl(\mathcal W_{\mathsf c,e}\bigl((\hat\varepsilon_\tau((g^{-1})_{w_\tau}))_\tau\bigr)\,\jmath... | s5.defs.integral | s5.defs | 11 |
| `\mathrm{gb}` |  | fixed | context: …thbb Z$. Assume that for every $\tau\in\mathrm{Tp}$, $l_\tau$ has gap $\mathrm{gb}$ for the signs $s$ (as in (a) of [[the definitions for the Besse... | s5.shared.existsishcparamofhasgap | s5 | 1 |
| `\mathrm{Gm}` |  | fixed | context: …rm{Gm}$ over $\mathbb A_f$ is *unimodular over $\hat{\mathcal O}$* if $\mathrm{Gm}^{\mathsf H}=\mathrm{Gm}$ and $\mathrm{Gm}\in GL_{Y_j}(\hat{\math... | s5.defs.theta.spaces.defs | s5.defs | 1 |
| `\mathrm{gp}` |  | fixed | context: …l_\tau:n\to\mathbb Z$. Assume (hc) for every $\tau$, $l_\tau$ has gap $\mathrm{gp}$ for the signs $s$ (as in (a) of [[the definitions of the system... | s5.shared.existsishcparamofle | s5 | 9 |
| `\mathrm{Gr}_j` |  | fixed | context: …*Graded Gram matrix.* $\mathrm{Gr}_j$ has entry $1$ at $(p,p)$ for $p\in X_j$; at a pair of string indices… | s5.defs.theta.spaces.defs | s5.defs | 1 |
| `\mathrm{gw}` |  | fixed | context: …nitions of the grids\|s5.C.vol.rows.crude.grid.lib]], with the weights $\mathrm{gw}(1,j,Y_j)=\lfloor\#Y_j/2\rfloor-w_{j+1}$ and $\mathrm{gw}(1,j,Y_... | s5.defs.theta | s5.defs | 5 |
| `\mathrm{lab}_j` |  | generic | context: …*Signs and parameters of $Y_j$.* For $i\in Y_j$ with $\mathrm{lab}_j(i)=a\in\{0,\dots,r-1\}$: the sign $s_j(i)$ is $-1$ if $a-k-j\ge0$ and $a-k-j$ ... | s5.defs.weights | s5.defs | 2 |
| `\mathrm{LF}` |  | generic | the level forms LF(P, H, chi; c, e) | s5.defs.forms | s5.defs | 5 |
| `\mathrm{lift}` |  | generic | the fixed lift of residues lift(s) in K_0 | s5.defs.unitary | s5.defs | 11 |
| `\mathrm{Nn}` |  | fixed | context: …$ a family of functions $\mathrm{cn}_\tau:\mathbb N\to\mathbb N$. Put $\mathrm{Nn}=\#n$ and $\mathrm{Nn}'=\#n'$, and for $\tau\in\mathrm{Tp}$ and $... | s5.shared.sumdiagramweighteqboxes | s5 | 6 |
| `\mathrm{num}` |  | generic | the numbering num: R -> {0..r-1} | s5.defs.weights | s5.defs | 8 |
| `\mathrm{ord}_w` |  | fixed | context: …$\varpi_w\in E_w$: an element with $v_w(\varpi_w)=\exp(-1)$, that is $\mathrm{ord}_w(\varpi_w)=1$ in the notation of (a) of [[the integers of a com... | s5.shared.heckecharatunif | s5 | 13 |
| `\mathrm{per}` |  | fixed | context: …_0/u_0$, $r_0=\sqrt{2\pi/\sqrt d}>0$ (so $\|r_0\|^2=2\pi/\sqrt d$), and $\mathrm{per}=s_1r_0/\Omega_0$, the scale of the derivatives of the stateme... | s4.data.c0.scale | s4.data | 2 |
| `\mathrm{Po}` |  | fixed | context: …*Joint harmonics.* $\mathrm{Po}$ is a *joint harmonic* for a Fock pair and $(\mathrm{pr},\mathrm{pr}')… | s5.defs.theta.datum.defs | s5.defs | 4 |
| `\mathrm{rd}_E` |  | fixed | context: …L'}{L}(1,\chi_K)$ the constant of the [[admissible data\|s4.data]] and $\mathrm{rd}_E=\|\mathrm{disc}\,E\|^{1/[E:\mathbb Q]}$ the root discriminant... | s5.defs.omega | s5.defs | 2 |
| `\mathrm{red}` |  | generic | reduction mod w, red_w: K_0 -> GL_n(k_w) | s5.defs.unitary | s5.defs | 3 |
| `\mathrm{rk}` |  | fixed | context: …mathrm{pr}$ on $\mathrm{Rw}$ with signs $\mathrm{sg}_\mathrm{Rw}$ let $\mathrm{rk}^{\mathrm{all}}(i)=\#\{i':\mathrm{pr}(i')<\mathrm{pr}(i)\}-\#\{i'... | s5.defs.theta.datum.defs | s5.defs | 7 |
| `\mathrm{sc}` |  | fixed | context: …\mathbb A_f(E)^I$, $\langle y\|x\rangle=\sum_{i\in I}\bar y_ix_i$, and $\mathrm{sc}(y)=\mathrm e_f\bigl(c_0\cdot\tfrac12\langle y\|y\rangle\bigr)$.… | s4.data.c0.inner | s4.data | 2 |
| `\mathrm{sgn}` |  | fixed | context: …scr Z}(z)$ for $l\in\mathrm{Lat}(\mathscr Z)$, $z\in\mathbb C$, where $\mathrm{sgn}(l)=1$ if $l/2\in\mathrm{Lat}(\mathscr Z)$ and $\mathrm{sgn}(l)=... | s4.data.c0.cm | s4.data | 7 |
| `\mathrm{std}` |  | fixed | context: …athrm g_2,\mathrm g_1)$, with the same variables. The *standard pair* $\mathrm{std}(\mathrm{sg}_\mathrm{Rw},\mathrm{sg}_\mathrm{Cl};\mathrm g,\math... | s5.defs.theta.datum.defs | s5.defs | 1 |
| `\mathrm{St}` |  | fixed | context: …is taken to be $0$ when infinitely many of its terms are nonzero. Let $\mathrm{St}(\mathrm{fn})=\{\mathsf v\in\mathsf H:\mathrm{fn}(\mathsf u\maths... | s5.shared.classintegraleqofle | s5 | 3 |
| `\mathrm{TK}` |  | fixed | context: …**Lemma (lifts of forms commute with right translation).** *Let $\mathrm{TK}=(\omega,\theta)$ be a theta kernel for hermitian spaces with a point $... | s5.shared.formrepformlift | s5 | 9 |
| `\mathrm{tops}` |  | fixed | the tops: infinite places tau with cl_{N_0}(tau) = 1 | s4.data | s4.data | 4 |
| `\mathrm{vac}` |  | fixed | context: …nents $x_{i,w}$ at the infinite places $w$ and finite part $x_{i,f}$: $\mathrm{vac}(x)=\exp\bigl(-\sum_i\sum_w\pi\operatorname{Im}(\Phi_w(\jmath))\... | s4.data.c0.inner | s4.data | 4 |
| `\mathrm{vac}` |  | fixed | context: …mathrm{FH}(x)\mathrm{vac}$, over the finite adelic vectors $x$, where $\mathrm{vac}$ is the vacuum and $\mathrm{FH}(x)=\psi_f\bigl(\tfrac12c_0\jmat... | s5.defs.theta.datum.defs | s5.defs | 4 |
| `\mathrm{wt}` |  | fixed | context: …nd $l'=(l'_\tau)_\tau$, $l'_\tau:n'\to\mathbb Z$, and integer weights $\mathrm{wt}=(\mathrm{wt}_\tau)_\tau$, $\mathrm{wt}'=(\mathrm{wt}'_\tau)_\tau... | s5.defs.theta.datum.defs | s5.defs | 11 |
| `\mathrm{wt}'` |  | fixed | context: …mathbb Z$, and integer weights $\mathrm{wt}=(\mathrm{wt}_\tau)_\tau$, $\mathrm{wt}'=(\mathrm{wt}'_\tau)_\tau$, the parameters $l,l'$ *correspond* f... | s5.defs.theta.datum.defs | s5.defs | 3 |
| `\mathsf{c}` |  | fixed | the column weight c_tau(h) | s5.defs.weights | s5.defs | 64 |
| `\mathsf{c}` |  | fixed | context: …i}$ and $n'=(n'_\tau)_{\tau\in\Phi}$ families of finite row sets, and $\mathsf c=(\mathsf c_\tau(h))_{\tau\in\Phi,\,h\in\mathbb N}$ natural numbers... | s5.shared.refl | s5 | 64 |
| `\mathsf{c}'` |  | fixed | c'(h), the auxiliary column weight of the last stage | s5.defs.weights | s5.defs | 6 |
| `\mathsf{e}` |  | fixed | context: …in the sense of [[the coefficient lemma\|s5.A.projsize.coef]]: writing $\mathsf e(\mathfrak t)$ for the coefficient of $\mathfrak t\in\mathsf J$ in... | s5.shared.ischar | s5 | 3 |
| `\mathsf{f}` |  | generic | the indices f_1..f_varrho, f*_1..f*_varrho of R | s5.defs.weights | s5.defs | 10 |
| `\mathsf{G}` |  | fixed | the finite group G = prod_{x in C} GL_R(k_{w_x}) | s5.defs.chosen | s5.defs | 16 |
| `\mathsf{h}` |  | fixed | h = 2 h_2 | s5.defs.weights | s5.defs | 12 |
| `\mathsf{R}` |  | fixed | the index set of r elements | s5.defs.weights | s5.defs | 23 |
| `\mathsf{U}` |  | fixed | the cost of one direction | s5.defs | s5.defs | 4 |
| `\mu` |  | generic | automorphic characters of U(1) (mu_vartheta, mu^flat, mu^omega, mu^0_j) | s5.defs.twist | s5.defs | 26 |
| `\nu` |  | generic | nu_j the characters of the lifts | s5.defs.twist | s5.defs | 14 |
| `\nu_j` |  | fixed | nu_j(vartheta) = mu^0_j mu_vartheta^j, the character of lift j | s5.defs.twist | s5.defs | 2 |
| `\omega` |  | generic | the residue characters omega_w (s5.pair.defs: a weight omega) | s5.defs.chosen | s5.defs | 38 |
| `\omega_w` |  | fixed | omega_w = T_w^{M_omega} (1 off the chosen places) | s5.defs.chosen | s5.defs | 7 |
| `\Phi` |  | generic | the group of infinite places of E; Phi_v the CM type embeddings (s5.defs.field) | s4.data | s4.data | 22 |
| `\Phi` |  | generic | context: …3. there is a meromorphic function $\Phi$ on $\mathbb C$ with $\Phi(s)=\int_0^\infty \mathcal E(v)e^{(1-s)v}\,dv$ for $\operatorname{Re}s>2$;… | def.polar | shared | 22 |
| `\Phi_v` |  | generic | the fixed complex embedding of E inducing the infinite place v (CM type) | s5.defs.field | s5.defs | 16 |
| `\phi` |  | generic | phi = cl_{2^{eta+1}} (three-term condition) | s4.data | s4.data | 19 |
| `\pi` |  | generic | the action pi of G on principal forms | s5.defs.chosen | s5.defs | 44 |
| `\pi_G` |  | fixed | algebraic integer of K with pi_G conj(pi_G) = g_0 g_1 (Section 5: pi_g) | s4.data | s4.data | 1 |
| `\pi_N` |  | fixed | pi_N in O_E with pi_N conj(pi_N) = N | s5.defs.level | s5.defs | 1 |
| `\pi_g` |  | fixed | pi_g in O_K with pi_g conj(pi_g) = g_0 g_1 | s5.defs.chosen | s5.defs | 5 |
| `\psi` |  | generic | the tame part psi = (psi_w)_w of a character | s5.defs.twist | s5.defs | 47 |
| `\psi_f` |  | generic | context: …y_i$ in the commutative ring $\mathbb A_f(E)$, the character value is $\psi_f(\jmath\alpha\bar\alpha\,c_0\tfrac12\langle y\|y\rangle)=\mathrm{sc}(y... | s4.data.c0.inner | s4.data | 2 |
| `\psi_w` |  | generic | context: …ers $\psi_w$ of $k_w$, $\mu$ has *weight $e$ and tame part $\psi$* if $\psi_w=1$ for all but finitely many $w$ and $\mu(u)=\prod_vu_v^{e(v)}\prod_w... | s5.defs.twist | s5.defs | 15 |
| `\rho` |  | generic | right translation (rho(k)F)(g) = F(g(1,k)) | s5.defs.forms | s5.defs | 46 |
| `\sigma` |  | generic | an infinite place of E (sigma, tau, rho thick places); Aut C in Section 5 | s4.data | s4.data | 45 |
| `\tau` |  | generic | an infinite place of E (a top) | s4.data | s4.data | 63 |
| `\Theta` |  | fixed | Theta_vartheta, the chain of twisted theta lifts | s5.defs | s5.defs | 1 |
| `\Theta_\vartheta` |  | fixed | the composite of the chain of theta lifts twisted by vartheta | s5.defs | s5.defs | 4 |
| `\theta_j` |  | fixed | the theta functional of Hom(Y_j, Y_{j+1}) | s5.defs.theta | s5.defs | 6 |
| `\varepsilon_\tau` |  | fixed | epsilon_tau: E -> C_l, x -> jmath(Phi_tau(bar x)) | s5.defs.integral | s5.defs | 4 |
| `\varphi` |  | generic | an algebraic form phi: G_f -> C^I | s5.defs.forms | s5.defs | 40 |
| `\varpi` |  | fixed | context: …**Unimodularity of the graded lattice.** *Let $0\le j<m$, let $A$ and $\varpi$ be units of $\mathbb A_f$ and $u$ an element of $\mathbb A_f$ with $u… | s5.defs.theta.spaces.unimod | s5.defs | 3 |
| `\varrho` |  | fixed | varrho = floor(m/2) - 1 (truncated) | s5.defs.weights | s5.defs | 4 |
| `\varsigma` |  | generic | the row parameter varsigma_tau(a) | s5.defs.weights | s5.defs | 14 |
| `\varsigma_\tau` |  | generic | context: …-j\ge0$ and $a-k-j$ is even, and $+1$ otherwise; the row parameter is $\varsigma_\tau(a)=\lfloor k/2\rfloor-1-a$ if $a+1<k$ and $\varsigma_\tau(a)=... | s5.defs.weights | s5.defs | 7 |
| `\vartheta` |  | generic | an m-fold twist (tame character) | s5.defs | s5.defs | 119 |
| `\Xi_c` |  | fixed | Green's class function of the label c | s5.defs.chosen | s5.defs | 8 |
| `\xi` | **R** | fixed | Dirichlet characters [reserved] | Step 18 worker brief | paper | 20 |
| `\zeta` |  | generic | context: …ta\ge0$ be an integer, with $N_1=3^{c'}2^{\eta}N_0$, $E=K(\zeta)$ and $\zeta=\zeta_{N_1}$ formed from it as in [[the places as a group\|s4.remeq.id... | s5.shared.differentgeneral | s5 | 6 |
| `\zeta_N_1` |  | fixed | a primitive N_1-th root of unity | s4.data | s4.data | 2 |
| `A` |  | generic | context: …- *Area and hermitian form.* $A(\mathscr Z)=\|\operatorname{Im}(\bar o_1o_2)\|>0$, and $H(l,z)=\frac{\pi}{A(\mathscr Z)}\,z\,\bar l$ for $l,z\in\ma... | s4.data.c0.cm | s4.data | 63 |
| `A_g` |  | fixed | context: …*Graded lattice basis.* Let $A_g$ be the finite idele $\alpha/\pi_g$ of the statement (with $\pi_g$ the… | s5.defs.theta.spaces.defs | s5.defs | 1 |
| `a` |  | fixed | the least multiple of N_1 that is >= xb | s4.data | s4.data | 126 |
| `a` |  | generic | context: …c\in \mathrm{Cl}}A_{ac}B_{bc}+\mathrm g_1[a=b]$, $[a=b]$ being $1$ if $a=b$ and $0$ otherwise, with $\mathrm s_{ab}=1$ if $\mathrm{sg}_\mathrm{Rw… | s5.defs.theta.datum.defs | s5.defs | 126 |
| `a'_j` |  | fixed | context: …t $a_j=\nu_{j+1}(\vartheta)\,\mathfrak u^{\lfloor\#Y_j/2\rfloor}$ and $a'_j=\nu_{j+1}(\vartheta)\,\mathfrak u^{\lfloor\#Y_{j+1}/2\rfloor}$. The *th... | s5.defs.theta | s5.defs | 1 |
| `a_1` |  | fixed | context: …r), and two complex numbers $\mathrm{tq}=\mathrm{tq}(\mathscr Z)$ and $a_1=a_1(\mathscr Z)$, such that, with $\wp$ the Weierstrass function and $g_... | s4.data.c0.cm | s4.data | 3 |
| `a_j` |  | fixed | a_j = nu_{j+1}(vartheta) u^{floor(#Y_j/2)} | s5.defs.theta | s5.defs | 2 |
| `b` |  | fixed | the scale b = e^{log b} of the admissible data | s4.data | s4.data | 107 |
| `b` |  | generic | context: …string indices $(b,c)$ the entry $1$ if $c=b'$ and $b\ne c$, $-N$ if $b=c=b'$, and $0$ otherwise; and $0$ between $X_j$ and the string.… | s5.defs.theta.spaces.defs | s5.defs | 107 |
| `b'` |  | fixed | context: …j=r+jt=\#Y_j$). Indices of $Y_j$ are written through $\mathrm{ix}_j$; $b'=\mathsf l_j-1-b$ for a string index $b$.… | s5.defs.theta.spaces.defs | s5.defs | 9 |
| `b_1` |  | fixed | the least multiple of N_1 that is >= a/x | s5.defs | s5.defs | 20 |
| `b_2` |  | fixed | the least multiple of N_1 that is >= a/x_1 | s5.defs | s5.defs | 5 |
| `C` |  | fixed | the set of chosen places (i, w) | s5.defs.chosen | s5.defs | 53 |
| `C_0` |  | fixed | the constant of the jets (s4.data.c0) | s4.data | s4.data | 1 |
| `c` |  | fixed | the constant c = C_0 + (2d+6) + N_0 + \|c_CS\| + ... ; in Section 5 also labels c, c_x and column letters | s4.data | s4.data | 109 |
| `c` |  | generic | context: …for $p\in X_j$; at a pair of string indices $(b,c)$ the entry $1$ if $c=b'$ and $b\ne c$, $-N$ if $b=c=b'$, and $0$ otherwise; and $0$ between $X… | s5.defs.theta.spaces.defs | s5.defs | 109 |
| `c'` |  | fixed | c' = floor(log_3 eta) + 5 | s4.data | s4.data | 26 |
| `c_x` |  | fixed | the labels of a good family (c_x)_{x in C} | s5.defs.chosen | s5.defs | 9 |
| `D` | **R** | fixed | the dimension of the space of rows | s5.defs | s5.defs | 9 |
| `D` | **R** | fixed | the dimension of the space of rows [reserved] | Step 18 worker brief | paper | 9 |
| `d` |  | fixed | the fixed prime d = 7 mod 8 (parameter) | def.lambda | shared | 93 |
| `E` |  | fixed | the field E = K(zeta_{N_1}) | s4.data | s4.data | 164 |
| `E` |  | generic | context: …**The field and its places.** $E=K(\zeta_{N_1})$ is the field of the [[admissible data\|s4.data]]; it is a CM field, an… | s5.defs.field | s5.defs | 164 |
| `E` |  | generic | context: …nent).** *Let $\eta\ge0$ be an integer, with $N_1=3^{c'}2^{\eta}N_0$, $E=K(\zeta)$ and $\zeta=\zeta_{N_1}$ formed from it as in [[the places as a g... | s5.shared.differentgeneral | s5 | 164 |
| `E_w` |  | generic | the completion of E at w | s5.defs.field | s5.defs | 35 |
| `e` |  | generic | e_j the determinant exponents; e a weight exponent (c, e); e_c label idempotents; e_V vacua | s5.defs.weights | s5.defs | 155 |
| `e` |  | generic | context: …ts $0$ and finite part $(\alpha y_i)_i$, so the exponential factor is $e^0=1$, the condition reads $y_i\in\widehat{\mathcal O}_E$ for every $i$, an… | s4.data.c0.inner | s4.data | 155 |
| `e'` |  | generic | context: …he pair theta kernel\|s5.C.vol.rows.crude.grid.lib.hom]]); let $e$ and $e'$ be functions on $G_\infty(s)$ and $G_\infty(s')$, and $\Phi_\star\in… | s5.shared.formrepformlift | s5 | 30 |
| `e_c` |  | fixed | the label idempotent of a label c | s5.defs.chosen | s5.defs | 17 |
| `e_c_x` |  | generic | context: …where $e_{c_x}(\mathfrak s_x)$ is the coefficient of $\mathfrak s_x$ in $e_{c_x}$.… | s5.defs.chosen | s5.defs | 3 |
| `e_l` |  | generic | the discrete-series kernel product e_l | s5.defs.forms | s5.defs | 10 |
| `F` |  | generic | an automorphic form F: G -> C (generic letter for forms) | s5.defs.forms | s5.defs | 101 |
| `F` |  | generic | context: …_{N_1}$ its derivative, $\mathrm{dv}=\mathrm{cyc}'_{N_1}(\zeta)$, and $F=\mathbb Q(\zeta)\subseteq E$. Then:*… | s5.shared.differentgeneral | s5 | 101 |
| `F_\varphi` |  | fixed | context: …iagram $\mathsf c_v$ in row $p$). For an algebraic form $\varphi$ put $F_\varphi(g)=(v^+)^*\,W\,\mathcal W_{\mathsf c,e}\bigl((\overline{(g_\infty^... | s5.defs.forms | s5.defs | 13 |
| `f` |  | fixed | the number of infinite places of E | s4.data | s4.data | 189 |
| `G` |  | fixed | G(s) = G_infty(s) x G_f; G = G(s) in s5.defs.forms | s5.defs.unitary | s5.defs | 151 |
| `G_\infty` |  | fixed | G_infty(s), the archimedean unitary group | s5.defs.unitary | s5.defs | 29 |
| `G_f` |  | fixed | G_f = U(1)(A_f), the finite unitary group | s5.defs.unitary | s5.defs | 120 |
| `g` |  | fixed | g = g_0 g_1 (the level of the rows) | s5.defs | s5.defs | 166 |
| `g_0` |  | fixed | the prime g_0 of the data | s4.data | s4.data | 15 |
| `g_1` |  | fixed | the prime g_1 of the data | s4.data | s4.data | 15 |
| `g_i` |  | fixed | the primes g_0, g_1 of the data | s4.data | s4.data | 11 |
| `g_x` |  | generic | context: …C\sqcup Q}GL_{Y_m}(k_{w_x})$ is the subgroup of families $(g_x)$ with $g_x=1$ for $x\in C$ and $g_x$ block upper triangular for the blocks $0,1,\do… | s5.defs.theta | s5.defs | 1 |
| `H` |  | generic | a subgroup H of prod GL_n(k_w) cutting out a level; H_vartheta the level of the last stage | s5.defs.forms | s5.defs | 41 |
| `H` |  | generic | context: …mitian form.* $A(\mathscr Z)=\|\operatorname{Im}(\bar o_1o_2)\|>0$, and $H(l,z)=\frac{\pi}{A(\mathscr Z)}\,z\,\bar l$ for $l,z\in\mathbb C$.… | s4.data.c0.cm | s4.data | 41 |
| `H_\vartheta` |  | fixed | the level of the last stage | s5.defs.theta | s5.defs | 9 |
| `h` |  | generic | context: …nite place $\tau$ and $h\in\mathbb N$, $\mathsf c_\tau(h)$ is: $a$ if $h=1$ and $\tau$ is a top, $0$ if $h=1$ and $\tau$ is not a top; otherwise… | s5.defs.weights | s5.defs | 127 |
| `h_2` |  | fixed | h_2 = r^8 | s5.defs | s5.defs | 21 |
| `h_main` |  | fixed | the main amount h_main = m k U | s5.defs | s5.defs | 2 |
| `I` |  | generic | I = I(n, c), the Weyl indices | s5.defs.forms | s5.defs | 64 |
| `I_n` |  | generic | the standard definite space | s5.defs.unitary | s5.defs | 77 |
| `i` |  | generic | context: …10. *congruence:* $g_i\equiv1\pmod{N_1d}$ for $i=0,1$;… | s4.data | s4.data | 165 |
| `J_j` |  | fixed | the principal level on Y_j at P_vartheta | s5.defs.theta | s5.defs | 2 |
| `j` |  | generic | context: …r cases. The *determinant exponent* of stage $j$ is $e_j(\tau)=0$ for $j=0$ and $e_j(\tau)=\lfloor n_{j-1}/2\rfloor-w_j(\tau)\in\mathbb Z$ for $j… | s5.defs.weights | s5.defs | 161 |
| `K` |  | fixed | the field K = Q(sqrt(-d)); in Section 5 also K_0, K(w,H), K_col for levels | def.lambda | shared | 75 |
| `K` |  | generic | context: …group $H\subseteq\prod_iGL_n(k_{w_i})$, the *level cut out by $H$* is $K(w,H)=\{\mathsf k\in K_0:(\mathrm{red}_{w_i}\mathsf k)_i\in H\}$; for $H=\{... | s5.defs.unitary | s5.defs | 75 |
| `K'` |  | fixed | context: …thsf q\mathsf u\in K'\}$, and let the* class sum *of $\mathrm{fn}$ at $K'$ be*… | s5.shared.classintegraleqofle | s5 | 18 |
| `K_0` |  | fixed | K_0 = G_f cap GL_n(O-hat) | s5.defs.unitary | s5.defs | 76 |
| `k` | **R** | fixed | the rank k = r + 1 - m | s4.data | s4.data | 45 |
| `k` | **R** | generic | context: …tegers and weights of the data.** For [[admissible data\|s4.data]] put $k=r+1-m$, $t=5r$, $h_2=r^8$, $\mathsf h=2h_2$, $n_j=k+j(t+1)$, $\varrho=\lf... | s5.defs.weights | s5.defs | 45 |
| `k` | **R** | fixed | the rank k = r + 1 - m [reserved] | Step 18 worker brief | paper | 45 |
| `k_w` |  | generic | the residue field O_w / w | s5.defs.field | s5.defs | 35 |
| `L_j` |  | fixed | lift j: L_{j+1}(F) = [K_0 : J_j] Lambda_j(F) | s5.defs.theta | s5.defs | 1 |
| `l` |  | fixed | a type family l = (l_v)_v of functions l_v: n -> Z (also the block index of chi_vartheta) | s5.defs.forms | s5.defs | 74 |
| `l` |  | generic | context: …$\mathrm{ew}:\mathrm{Tp}\to\mathbb Z$, $\mathrm{gp}\in\mathbb R$, and $l=(l_\tau)_{\tau\in\mathrm{Tp}}$ functions $l_\tau:n\to\mathbb Z$. Assume (h... | s5.shared.existsishcparamofle | s5 | 74 |
| `l'` |  | fixed | context: …, signs $t$), families $l=(l_\tau)_\tau$, $l_\tau:n\to\mathbb Z$, and $l'=(l'_\tau)_\tau$, $l'_\tau:n'\to\mathbb Z$, and integer weights $\mathrm{w... | s5.defs.theta.datum.defs | s5.defs | 6 |
| `l_v` |  | fixed | context: …njective, and for each $i\in n$ there is $p\in\{0,\dots,\#n-1\}$ with $l_v(i)=2(e_v+\lambda_v(p))+\#n-1-2p$, $\lambda_v(p)$ the weight of the diagr... | s5.defs.forms | s5.defs | 4 |
| `M_\omega` |  | fixed | M_omega = (N_0 d)^{eta+6} | s4.data | s4.data | 5 |
| `M_\omega` |  | fixed | context: …*Residue characters.* Let $M_\omega=(N_0d)^{\eta+6}$. For a chosen $w$ a character $T_w$ of $k_w^\times$ of order exactly… | s5.defs.chosen | s5.defs | 5 |
| `m` |  | fixed | the number of theta lifts, m = 2^{j+1}, sqrt x <= m <= 2 sqrt x | s4.data | s4.data | 154 |
| `m` |  | generic | context: …A *twist* is a tame character with $\psi_w\ne1$ for all $w\in Q$; an *$m$-fold twist* is a twist with $\psi_w^n\ne1$ for all $w\in Q$ and all $… | s5.defs.twist | s5.defs | 154 |
| `m'` |  | fixed | context: …\mathrm{tops}$ ([[Lemma 4.2.5\|s4.remeq.places]]). By condition 7 with $m'=N_03^{c'}$, every thick place has class $-1$ modulo $N_03^{c'}$. The ran... | s4.data | s4.data | 3 |
| `N` |  | fixed | the level prime N (N = 1 mod M_omega^2, lambda <= log N <= lambda + sqrt(log b)) | s5.defs.level | s5.defs | 42 |
| `N_0` |  | fixed | the parameter N_0 (Theorem 3.1) | s4.data | s4.data | 9 |
| `N_1` |  | fixed | N_1 = 3^{c'} 2^eta N_0 | s4.data | s4.data | 15 |
| `n` |  | generic | context: …da(n)$. Concretely, for $n\equiv1$ mod $M$: $\lambda_M(n)=2\log p$ if $n=p^j$ with $(p/d)=-1$ and $j$ odd; $\lambda_M(n)=\log d$ if $n$ is a power… | def.lambda | shared | 236 |
| `n` |  | generic | context: …$V$ be a standard hermitian space over $E$ with basis indexed by $I$, $n=\#I$, and $\mathcal S(V)$, $e_V$, $\varrho_V$, $\theta_V$, $[\,\cdot\,]$,… | s4.data.c0.inner | s4.data | 236 |
| `n` |  | generic | context: …**Hermitian spaces and unitary groups.** Let $n$ be a finite index set. For a commutative ring $R$ with involution and… | s5.defs.unitary | s5.defs | 236 |
| `n` |  | generic | context: …ter with a lower bound comes from a weight).** *Let $\mathrm{Tp}$ and $n$ be finite index sets, $\mathrm{Nn}=\#n$, $s:n\to\{\pm1\}$ signs, $\ma… | s5.shared.existsishcparamofle | s5 | 236 |
| `n'` |  | fixed | context: …are reflexive.** *Let $\Phi$ be a set, $n=(n_\tau)_{\tau\in\Phi}$ and $n'=(n'_\tau)_{\tau\in\Phi}$ families of finite row sets, and $\mathsf c=(\ma... | s5.shared.refl | s5 | 54 |
| `P` |  | generic | a system of places P | s5.defs.forms | s5.defs | 49 |
| `P_\vartheta` |  | fixed | the system of places of the twist | s5.defs.theta | s5.defs | 15 |
| `p` |  | generic | p_j the stage types (also primes p, pairs p of s5.C.tw.fit) | s5.defs.weights | s5.defs | 81 |
| `p` |  | generic | context: …e $p\mid N_0$, as $2$ and $3$ divide $18480$, which divides $N_0$; if $p=2$, $p\mid N_0/8$ as $N_0/8$ is even, and if $p$ is odd, $p\mid N_0=8\cd… | s4.data | s4.data | 81 |
| `Q` |  | generic | the finite set of places of a tame character | s5.defs.twist | s5.defs | 47 |
| `q` |  | generic | context: …ng index $b$ and $q\in X_j$, $\mathrm{scl}_j(\bar\pi_N\pi_N)^{-1}$ if $q=\ast$ and $b=b'$ (only when $\mathsf l_j$ is odd), and $0$ otherwise; for s… | s5.defs.theta.spaces.defs | s5.defs | 41 |
| `q_w` |  | generic | the absolute norm #k_w of the finite place w | s5.defs.field | s5.defs | 34 |
| `r` |  | fixed | the rank r of the data, r = 3^{q+1}, x^5 <= r <= 3x^5 | s4.data | s4.data | 108 |
| `S_\mathsf{c}` |  | fixed | context: …{\mathsf c,e}(g)=\prod_v\det(g_v)^{e_v}\cdot S_{\mathsf c}(g)$, where $S_{\mathsf c}(g)$ is the $I\times I$ matrix by which $(g_v)_v$ acts on Weyl'... | s5.defs.forms | s5.defs | 8 |
| `s` |  | generic | context: …operatorname{Re}s>1$, continued to $\mathbb C$ (with a simple pole at $s=1$ when $\chi$ is principal). We write $\tilde L(s,\chi)=L(s,\chi)$ when… | def.L | shared | 80 |
| `s` |  | generic | context: …*From forms to algebraic forms.* Let $V=I_n$ (so $s=1$) and let $l$ be twice a Harish-Chandra parameter of $(\mathsf c,e)$ (… | s5.defs.forms | s5.defs | 80 |
| `s_1` |  | generic | context: …y the library for $\mathscr Z_0$ in [[Chowla–Selberg\|s4.data.c0.cs]]. $s_1=s_0/u_0$, $r_0=\sqrt{2\pi/\sqrt d}>0$ (so $\|r_0\|^2=2\pi/\sqrt d$), an... | s4.data.c0.scale | s4.data | 2 |
| `T` | **R** | fixed | subsets of the finite group G (sans G); T_w the residue characters, T_1..T_j the copies (blocks) of {0..t-1} in Y_j [reserved] | Step 18 worker brief | paper | 8 |
| `T_w` |  | fixed | the residue character of order M_omega^2 at a chosen place | s5.defs.chosen | s5.defs | 1 |
| `t` |  | fixed | t = 5r (block size) | s5.defs.weights | s5.defs | 77 |
| `U` |  | generic | unitary groups U(J), U(k), U(r), U(1); U_n(E) | s5.defs.unitary | s5.defs | 87 |
| `U_n` |  | generic | context: …$, with all signs $+1$; its rational points in $G_f$ are the image of $U_n(E)=\{\digamma\in GL_n(E):\digamma^{\mathsf H}\digamma=1\}$. A space is *... | s5.defs.unitary | s5.defs | 26 |
| `u` |  | generic | the matrix u over the jmath-adic integers of the index | s5.defs | s5.defs | 143 |
| `V` |  | generic | context: …data inner product, the vacuum function and vacuum expansions.** Let $V$ be a standard hermitian space over $E$ with basis indexed by $I$, $n=… | s4.data.c0.inner | s4.data | 80 |
| `V` |  | generic | context: …hermitian space with a point* (of rank $\#n$ and signs $s$) is a pair $V=(J,x)$ with $J\in M_n(E)$ and $x\in GL_n(\mathbb A)$ such that $x^{\mathsf H… | s5.defs.unitary | s5.defs | 80 |
| `v` |  | generic | an infinite place of E | s5.defs.field | s5.defs | 145 |
| `v` |  | generic | context: …- *Finite images.* For a finite set $I$ and $v=(v_i)_{i\in I}\in E^I$, $v^\natural=(\alpha^{-1}v_i)_{i\in I}\in\mathbb A_f(E)^I$.… | s4.data.c0.frames | s4.data | 145 |
| `v_w` |  | generic | context: …E$ the library fixes a uniformizer $\varpi_w\in E_w$: an element with $v_w(\varpi_w)=\exp(-1)$, that is $\mathrm{ord}_w(\varpi_w)=1$ in the notatio... | s5.shared.heckecharatunif | s5 | 4 |
| `W` |  | generic | the Gram matrix W of s5.pair.defs | s5.defs.forms | s5.defs | 65 |
| `w` |  | generic | the nominal weight w(sigma) = a/x or a/x_1; in Section 5 also finite places w | s4.data | s4.data | 177 |
| `w` |  | generic | context: …**The level prime.** Let $w(\sigma)$ be the nominal weight of the [[admissible data\|s4.data]], $g=g_0g_1$,… | s5.defs.level | s5.defs | 177 |
| `w_0` |  | fixed | w_0(sigma) = b_1 + h_2 (thick) or b_2 + h_2 | s5.defs | s5.defs | 1 |
| `w_\tau` |  | fixed | the finite place of E seen by jmath at tau | s5.defs.integral | s5.defs | 4 |
| `w_j` |  | fixed | the weight w_j(sigma) = beta(sigma) + j h + h_2 | s5.defs.weights | s5.defs | 9 |
| `w_x` |  | fixed | the chosen place w of x = (i, w) in C | s5.defs.chosen | s5.defs | 55 |
| `X_0` |  | fixed | the index set {0..k-2} + {*} | s5.defs.weights | s5.defs | 1 |
| `x` |  | fixed | the scale x = e^{log x} of the admissible data | s4.data | s4.data | 172 |
| `x` |  | generic | context: …g_i\in w\}$ (the chosen places above $g_0$ and above $g_1$), and, for $x=(i,w)\in C$, $w_x=w$. Basic facts on $C$ (finite, $f$ places above each $g... | s5.defs.chosen | s5.defs | 172 |
| `x_1` |  | fixed | the scale x_1 = e^{log x_1} of the admissible data | s4.data | s4.data | 8 |
| `Y` |  | generic | Y_j the stage index sets / spaces | s5.defs.weights | s5.defs | 25 |
| `Y_0` |  | fixed | the hermitian space of stage 0 (rows live on it) | s5.defs.chosen | s5.defs | 29 |
| `Y_j` |  | generic | the index set and hermitian space of stage j | s5.defs.weights | s5.defs | 3 |
| `Y_m` |  | generic | context: …m)}_\vartheta(F)=L_m\circ\cdots\circ L_1(F)$, a form of type $p_m$ on $Y_m=I_{Y_m}$, and $\mathfrak J_\vartheta(F)=\varphi_{\Lambda^{(m)}_\vartheta... | s5.defs.theta | s5.defs | 14 |
| `z` |  | generic | the index z of R (s5.defs.columns: z_w the central translations) | s5.defs.weights | s5.defs | 128 |

## s5.C.vol (419 symbols)

| symbol | R | tier | meaning | defining node | scope | uses |
|---|---|---|---|---|---|---|
| `\alpha` |  | fixed | context: …ctors indexed by $p$. Let $\jmath_0$, $c_0\in E$ and the finite idele $\alpha$ be the elements of the Weil data of $E$ and $\psi_f$ the additive cha… | s5.C.vol.rows.crude.grid.lib.prim.data | s5.C.vol | 14 |
| `\beta` |  | fixed | context: …or.** *(5)* For a finite index set $p'$ and signs $s_{p'}$ on it, let $\beta^{\rm F}(z,z')=\exp\bigl(((z')^*\operatorname{diag}(s_{p'})z-z^*\operat... | s5.C.vol.rows.crude.grid.lib.prim.fock | s5.C.vol | 17 |
| `\beta_s_\circ` |  | fixed | context: …- *Cocycle, vacuum, measure.* The Heisenberg cocycle of the signs is $\beta_{s_\circ}(y,y')=\psi_{\mathbb A}\bigl(\tfrac{\jmath_0}2\,(y')^*\mathrm{... | s5.C.vol.rows.crude.grid.lib.prim.data | s5.C.vol | 2 |
| `\boldsymbol{\psi}` |  | fixed | context: …rtheta$ lies in $\mathrm{nl}_\vartheta(\langle z;j,m\rangle)$. A pair $\boldsymbol\psi=(\boldsymbol\psi_0,\boldsymbol\psi_1)$ with $\boldsymbol\psi... | s5.C.vol.rows.crude.period | s5.C.vol | 6 |
| `\chi` |  | generic | context: …ist]]), $\psi_w\ne1$ exactly for the places $w$ of $\mathfrak m$, and $\chi^{\rm sq}(x)=\prod_{w}\psi_w(x\bmod w)$ for $x\in\mathcal O_E/\mathfrak ... | s5.C.vol.rows.inj.data.desc.law | s5.C.vol | 18 |
| `\chi'` |  | generic | context: …or* a modulus $\mathfrak M$ *with weight* $e$ *and residue character* $\chi'$ in the sense of the library (Lean's IsTameFor).… | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 6 |
| `\jmath` | **R** | fixed | context: …math^{\mathrm c})$ and $Y\in\mathrm{Int}_{\ell,\iota}(\jmath)$, where $\jmath^{\mathrm c}(z)=\jmath(\bar z)$;*… | s5.C.vol.rows.onedet | s5.C.vol | 20 |
| `\jmath_0` |  | fixed | context: …ry]]); $\mathbb A^p$ is the set of adelic vectors indexed by $p$. Let $\jmath_0$, $c_0\in E$ and the finite idele $\alpha$ be the elements of the W... | s5.C.vol.rows.crude.grid.lib.prim.data | s5.C.vol | 3 |
| `\kappa_0` |  | fixed | context: …*The vacuum scale.* $\kappa_0$ is the nonzero complex number $\mathsf q$ of part (i) of [[the consta… | s5.C.vol.rows.crude.period.lib.vac | s5.C.vol | 3 |
| `\lambda` |  | fixed | context: …{infinite places})\times p}$, and its first minimum cut off at $1$ is $\lambda(V')=\inf\bigl(\{1\}\cup\{\text{length of }v:\ v\in\mathrm{Lt}(V'),\ ... | s5.C.vol.rows.crude.grid.lib.prim.ht | s5.C.vol | 2 |
| `\mathbb{L}` |  | fixed | context: …**The theta integral.** Let $\mathbb W$ and $\mathbb L$ be hermitian spaces with a point on finite index sets $\mathsf n$ and… | s5.C.vol.rows.inj.data.desc.shared.thetaintegral | s5.C.vol | 2 |
| `\mathbb{T}` |  | fixed | context: …**The adjointness of the first arrow.** *Let $\mathbb S$ and $\mathbb T$ be hermitian spaces with a point on finite index sets $\mathsf n$ and… | s5.C.vol.rows.inj.data.desc.adj | s5.C.vol | 8 |
| `\mathbb{V}_i,n` |  | fixed | context: …*Spaces.* $\mathbb V_{i,n}$ is the hermitian space with a point ([[the unitary groups\|s5.defs.uni… | s5.C.vol.rows.inj.defs | s5.C.vol | 4 |
| `\mathbb{W}` |  | fixed | context: …**The theta integral.** Let $\mathbb W$ and $\mathbb L$ be hermitian spaces with a point on finite index sets… | s5.C.vol.rows.inj.data.desc.shared.thetaintegral | s5.C.vol | 2 |
| `\mathbb{X}` |  | fixed | context: …thrm{gw}(z,j,\mathrm{Ix}_{z;j,m})$ (by (E1)), $c=1\cdot\mathrm{per}$, $\mathbb X=\chi^{\rm gr}_\vartheta(z,j,\mathrm{Ix}_{z;j,m})$, $\mathbb X'=\ch... | s5.C.vol.rows.crude.period.lib.theta | s5.C.vol | 6 |
| `\mathbb{X}'` |  | fixed | context: …{per}$, $\mathbb X=\chi^{\rm gr}_\vartheta(z,j,\mathrm{Ix}_{z;j,m})$, $\mathbb X'=\chi^{\rm gr}_\vartheta(z,j,\mathrm{Ix}_{z;j+1,m})$, whose weight... | s5.C.vol.rows.crude.period.lib.theta | s5.C.vol | 6 |
| `\mathbf{e}` | **R** | fixed | context: …**Lemma (the good idempotent is central).** *$\mathbf e^{\mathrm{good}}$ ([[the rows\|s5.defs.chosen]]) is a central idempotent of $\mathbb C[\… | s5.C.vol.rows.good.central | s5.C.vol | 10 |
| `\mathbf{N}_n` |  | fixed | context: …*Weights and embeddings.* $\mathbf N_n=\#GL_{Y_n}(\mathcal O_E/\mathfrak m_\vartheta)$, a positive integer (the *orders of the triangle*). $\mathbf... | s5.C.vol.rows.inj.defs | s5.C.vol | 11 |
| `\mathbf{T}` |  | fixed | context: …s monotone on positive semidefinite matrices).** *Let $\mathbf S$ and $\mathbf T$ be complex matrices indexed by $\mathbf J\times\mathbf J$, $\math... | s5.C.vol.rows.gram.mono | s5.C.vol | 3 |
| `\mathbf{Z}_\vartheta` |  | fixed | context: …m formula for the chain).** *For every $m$-fold twist $\vartheta$ let $\mathbf Z_\vartheta=\mathfrak C_{0,m}\circ\mathbf j_0$, the weighted chain o... | s5.C.vol.rows.inj.norm | s5.C.vol | 4 |
| `\mathcal{D}` |  | fixed | context: …el $K$, in the sense of the definition two levels up, with data space $\mathcal D=\mathcal W_f$, representation $\omega$ and map $\mathrm J$; that ... | s5.C.vol.rows.crude.period.lib.theta | s5.C.vol | 2 |
| `\mathcal{S}` |  | fixed | context: …]]) on finite index sets $n$ and $n'$, with signs $s$ and $s'$. Write $\mathcal S(V)$, $\omega_V$ and $\theta_V$ for the library's data space, Weil... | s5.C.vol.rows.crude.grid.lib.hom | s5.C.vol | 11 |
| `\mathcal{V}_j` |  | fixed | context: …fold twist $\vartheta$ and $1\le j\le m$, the *volume of lift $j$* is $\mathcal V_j(\vartheta)=\mathrm{nd}\bigl(\theta^*_{j,\vartheta^j}\bigr)^2$, ... | s5.C.vol.def | s5.C.vol | 4 |
| `\mathcal{W}_f` |  | generic | context: …vol.rows.crude.grid.lib.hom]]), a standard space on $n'\times n$, and $\mathcal W_f=\mathcal W_f(V_\circ)$ for its finite part, the span of the tra... | s5.C.vol.rows.crude.period.lib.theta | s5.C.vol | 6 |
| `\mathcal{Z}` |  | fixed | context: …$$\mathcal Z(\vartheta)=\mathrm{nd}(\Theta_\vartheta)^2 ,$$… | s5.C.vol.def | s5.C.vol | 4 |
| `\mathfrak{C}_i,0` |  | fixed | context: …hsf R$ for every $i$, so these types agree. The *weighted chains* are $\mathfrak C_{i,0}=\mathrm{id}$ and $\mathfrak C_{i,n+1}=\mathbf N_n\,\mathbf... | s5.C.vol.rows.inj.defs | s5.C.vol | 4 |
| `\mathfrak{C}_i,n+1` |  | fixed | context: …agree. The *weighted chains* are $\mathfrak C_{i,0}=\mathrm{id}$ and $\mathfrak C_{i,n+1}=\mathbf N_n\,\mathbf l_{i,n}\circ\mathfrak C_{i,n}$.… | s5.C.vol.rows.inj.defs | s5.C.vol | 5 |
| `\mathfrak{M}_\vartheta` |  | fixed | context: …- *Moduli.* $\mathfrak M_\vartheta$ is the level modulus of exponent $2$ (the library's level modulus) of… | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 4 |
| `\mathfrak{m}` |  | fixed | context: …**The modular datum.** *Moduli.* A *modulus* $\mathfrak m$ is a nonzero ideal of $\mathcal O_E$ that is never contained in both… | s5.C.vol.rows.crude.grid.lib.datum | s5.C.vol | 16 |
| `\mathfrak{m}_\vartheta` |  | fixed | context: …$m$-fold twist $\vartheta$ let $\mathfrak m^z_\vartheta$ be the ideal $\mathfrak m_\vartheta=\prod_{x\in C}w_x\cdot\prod_{w\in Q}w$ of [[the chain ... | s5.C.vol.rows.crude.initial.desc | s5.C.vol | 10 |
| `\mathfrak{m}_\vartheta'` |  | fixed | context: …of places $Q$ ([[the twists of Theorem C\|s5.C.tw.fit]], (a)), and put $\mathfrak m_{\vartheta'}=\prod_{x\in C}w_x\cdot\prod_{w\in Q}w$; for an $m$... | s5.C.vol.ratio.factor.rallis.terms | s5.C.vol | 5 |
| `\mathfrak{p}` |  | fixed | context: …- *Gram factor.* $\mathfrak p(\vartheta)$ is the Gram factor of the first auxiliary pair $O_1(\vartheta)$ of [[… | s5.C.vol.ratio.factor.tri | s5.C.vol | 7 |
| `\mathrm{al}_\vartheta` |  | fixed | context: …hrm{bg}_\vartheta=\mu^0_j\mu_\vartheta\,\mathfrak u^{\mathrm{be}_j}$; $\mathrm{al}_\vartheta=\mathrm{ct}_\vartheta\,\mathrm{cr}_j$; $\mathrm{rc}_\v... | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 3 |
| `\mathrm{be}_j` |  | fixed | context: …- *Characters.* $\mathrm{be}_j=j+\lfloor(t+k-1)/2\rfloor$; $\mathrm{ct}_\vartheta=(\mu^\omega)^j\mu_\vartheta$; $\mathrm{cr}_j=… | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 3 |
| `\mathrm{bg}_\vartheta` |  | fixed | context: …t\,\mathfrak u^{\,m+\mathrm{be}_j-j\mathsf h}$ (an integer exponent); $\mathrm{bg}_\vartheta=\mu^0_j\mu_\vartheta\,\mathfrak u^{\mathrm{be}_j}$; $\... | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 3 |
| `\mathrm{Bi}_j` |  | fixed | context: …($r$ elements); $\mathrm{Ci}=\mathrm{Fin}(2m)\sqcup\mathrm{Fin}(m)$; $\mathrm{Bi}_j=(\mathrm{Rw}\sqcup(\mathrm{Fin}(j)\sqcup\mathrm{Fin}(2m+(m-j)))... | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 6 |
| `\mathrm{bj}` |  | fixed | context: …hsf b$ there taken by $\mathsf d\sqcup\mathsf b$ and $\mathsf a$, and $\mathrm{bj}=\mathrm{sw}$). Then for every complex function $p$ on the $\math... | s5.C.vol.rows.inj.data.desc.next | s5.C.vol | 5 |
| `\mathrm{cc}_j` |  | fixed | context: …- *Constants.* $\mathrm{cc}_j=\#\mathrm{Gm}\cdot g^{\mathrm{loss}}\cdot\overline{\mathrm{ls}}$, with $\mathrm{Gm}$ the congruence group of the untw... | s5.C.vol.ratio.lift.cmp.obj | s5.C.vol | 3 |
| `\mathrm{Ci}` |  | fixed | context: …of $W_j$ ([[the spaces W_j\|s5.C.tw.exist.apt.def.W]]) ($r$ elements); $\mathrm{Ci}=\mathrm{Fin}(2m)\sqcup\mathrm{Fin}(m)$; $\mathrm{Bi}_j=(\mathrm... | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 7 |
| `\mathrm{cr}_j` |  | fixed | context: …+k-1)/2\rfloor$; $\mathrm{ct}_\vartheta=(\mu^\omega)^j\mu_\vartheta$; $\mathrm{cr}_j=\mu^\flat\,\mathfrak u^{\,m+\mathrm{be}_j-j\mathsf h}$ (an int... | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 3 |
| `\mathrm{Cs}_\vartheta'` |  | fixed | context: …of rank $r$ of [[the Hecke algebra\|s5.C.tw.exist.finite.hecke]], let $\mathrm{Cs}_{\vartheta'}$ be the set of cosets $gH$ of $G_f$ modulo the libr... | s5.C.vol.ratio.factor.rallis.terms | s5.C.vol | 5 |
| `\mathrm{ct}_\vartheta` |  | fixed | context: …- *Characters.* $\mathrm{be}_j=j+\lfloor(t+k-1)/2\rfloor$; $\mathrm{ct}_\vartheta=(\mu^\omega)^j\mu_\vartheta$; $\mathrm{cr}_j=\mu^\flat\,\mathfrak... | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 4 |
| `\mathrm{dm}_y` |  | fixed | context: …$$\mathrm{dm}_y=\mathrm{md}\bigl(\mathrm{Gs}_{z;a,b},\mathrm{Gs}_{z;a,b+1};\ n\mapsto\chi^{\rm gr}_\vartheta(1-z,b,n);\ -p^{\rm gr}_{z;a,b+1},-p^{\... | s5.C.vol.rows.crude.grid | s5.C.vol | 2 |
| `\mathrm{dpf}` |  | fixed | context: …athrm{dg}_j$, and the generator of $\mathrm{gm}_\vartheta$ exists, so $\mathrm{dpf}$ is defined; $\mathrm{dpf}$, the lifts $\mathrm{kl}$, the end c... | s5.C.vol.rows.crude.period.facts | s5.C.vol | 5 |
| `\mathrm{dr}_i` |  | fixed | context: …- *Determinant rows.* $\mathrm{dr}_i=(\mathrm{dr}_{i,\tau,\mathrm{lx}})_{\tau,\ \mathrm{lx}\in\mathrm{Dx}_\tau}$, complex matrices with rows $\math... | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 2 |
| `\mathrm{dtm}` |  | fixed | context: …U(n')(\det g)^{-1}\omega_{\mathrm{Hom}(S,S')}(\mathrm{oh}(g,h))$, and $\mathrm{dtm}=\mathrm{dtm}_{S,S',\mathfrak m}(\Psi,\mathbb H)$ ([[the modular... | s5.C.vol.rows.crude.grid.lib.moves | s5.C.vol | 5 |
| `\mathrm{dtm}_S,S',\mathfrak{m}` |  | fixed | context: …$$\mathrm{dtm}_{S,S',\mathfrak m}(\Psi,P)=\mathrm{int}_{\mathrm{Hom}(S,S')}\bigl(v_P,\ \mathrm{vd}_{S,S',\mathfrak m}(\Psi)\bigr),$$… | s5.C.vol.rows.crude.grid.lib.datum | s5.C.vol | 4 |
| `\mathrm{dt}` |  | fixed | context: …t $\mathbb Y,\mathbb Y'$ be automorphic characters of $U(1)$, and let $\mathrm{dt}\in\mathcal S(\mathrm{Hom}(\mathbb W,\mathbb L))$, with the space... | s5.C.vol.rows.inj.data.desc.shared.thetaintegral | s5.C.vol | 8 |
| `\mathrm{Dx}_\tau` |  | fixed | context: …weight $k^+$ of the untwisted auxiliary pair $O_j(1)$ at $\tau$, and $\mathrm{Dx}_\tau=\bigl(\bigsqcup_{h<k+j-1}\mathrm{Fin}(k^+_\tau(h))\bigr)\sqc... | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 3 |
| `\mathrm{ec}` |  | fixed | context: …')=g_{P'}^{-1}S(P,P')\,g_P$. For a finite set $\mathrm{Es}$ of edges, $\mathrm{ec}(g,\mathrm{Es})=\prod_{(P,P')\in \mathrm{Es}}\chi^{\rm e}_{(P,P')... | s5.C.vol.rows.crude.tidy | s5.C.vol | 2 |
| `\mathrm{ep}` |  | fixed | context: …$$\mathrm{ep}(\mathscr G,\boldsymbol\psi)=\mathscr G\Bigl(S\mapsto\text{class integral over }h\text{ of level }K^{\rm end}_{\vartheta,0,m}\text{ of... | s5.C.vol.rows.crude.period | s5.C.vol | 6 |
| `\mathrm{fin}` |  | fixed | context: …gl(\jmath_0\alpha\bar\alpha\,c_0\tfrac12\langle y\|y\rangle\bigr)$ and $\mathrm{fin}(y)=\mathrm{sc}(y)\varrho_V([y])$ ([[the data inner product and... | s5.C.vol.rows.crude.grid.lib.prim.name | s5.C.vol | 2 |
| `\mathrm{Fl}` |  | fixed | context: …hi^{\rm sq},\mathrm{bj},c_\circ,\mathrm{Fl},\mathrm{Fr})$ says: (SL1) $\mathrm{Fl}(\mathrm{gk}X)=\chi^{\rm sq}(\det\mathrm{gk})\,\mathrm{Fl}(X)$ fo... | s5.C.vol.rows.inj.data.desc.law | s5.C.vol | 3 |
| `\mathrm{fl}_\vartheta` |  | fixed | context: …g}(x_\star,(1,\mathrm{fl}_\vartheta^{\,j}))$ of $G(s_{1;j,j})$, where $\mathrm{fl}_\vartheta=\bar u/u\in U(1)(\mathbb A_f)$ with $u$ the Weil-data ... | s5.C.vol.rows.crude.period | s5.C.vol | 5 |
| `\mathrm{Fn}_i` |  | fixed | context: …- *Natural forms and table theta.* $\mathrm{Fn}_i$ ($i\in\mathrm{Mb}_j$) is the natural form of the choice $i$, a functi… | s5.C.vol.ratio.lift.cmp.obj | s5.C.vol | 6 |
| `\mathrm{Fr}` |  | fixed | context: …$ for $\mathrm{gk}\in GL_{\mathsf a}(\mathrm{Rg})$ and all $X$; (SL2) $\mathrm{Fr}(Z\mathrm{gk})=\chi^{\rm sq}(\det\mathrm{gk})\,\mathrm{Fr}(Z)$ fo... | s5.C.vol.rows.inj.data.desc.law | s5.C.vol | 3 |
| `\mathrm{GF}_z;a,b` |  | fixed | context: …,b}(i)=1$ and $\mathrm{nn}$ where $s_{z;a,b}(i)=-1$. The *grid forms* $\mathrm{GF}_{z;a,b}$ are the forms of type $-p^{\rm gr}_{z;a,b}$ on $\mathrm... | s5.C.vol.rows.crude.grid | s5.C.vol | 5 |
| `\mathrm{gf}_j` |  | fixed | context: …- *Gram factors.* $\mathrm{gf}_j(\vartheta')$ is the Gram factor of $O_j(\vartheta')$, the complex number… | s5.C.vol.ratio.factor.rallis.terms | s5.C.vol | 4 |
| `\mathrm{gm}_1` |  | fixed | context: …w\in Q}w$ of [[the chain of theta lifts\|s5.defs.theta]] if $z=0$, and $\mathrm{gm}_1=\prod_{x\in C}w_x^{\,b_1}$ if $z=1$ (the modulus of the trivi... | s5.C.vol.rows.crude.initial.desc | s5.C.vol | 4 |
| `\mathrm{gm}_\vartheta` |  | fixed | context: …e modulus.* For an $m$-fold twist $\vartheta=(\mu_\vartheta,Q,\psi)$, $\mathrm{gm}_\vartheta=\prod_{x\in C}w_x^{\,b_1}\cdot\prod_{w\in Q}w$, an ide... | s5.C.vol.rows.crude.grid | s5.C.vol | 9 |
| `\mathrm{gp}` |  | fixed | context: …real point $\mathbf h$ of stage $j$ there is $\beta\in\mathbb C$ with $\mathrm{gp}(\mathscr G',q_\star,j,\mathbf h)=\beta\,\mathrm{tg}(q_\star)$ fo... | s5.C.vol.rows.crude.tidy | s5.C.vol | 9 |
| `\mathrm{Gram}` |  | fixed | context: …*$\mathrm{Gram}(z)$ as in [[the volumes\|s5.C.vol.def]]. The two automorphisms used are $\… | s5.C.vol.rows.gram | s5.C.vol | 3 |
| `\mathrm{gw}` |  | fixed | context: …hrm{Ix}_{z;j+1,m}$ over $\mathrm{gw}(z,j,\mathrm{Ix}_{z;j+1,m})$, and $\mathrm{gw}(z,j,\mathrm{Ix}_{z;j,m})=e^{\rm end}_z(j+1)$; (E2) for every $j\... | s5.C.vol.rows.crude.period | s5.C.vol | 5 |
| `\mathrm{hk}_j` |  | fixed | context: …- *Hook number.* $\mathrm{hk}_j$ is the hook number of the weight $k^-$ of the tables in the rank of t… | s5.C.vol.ratio.lift.cmp.obj | s5.C.vol | 9 |
| `\mathrm{Hom}` |  | fixed | context: …*The space of maps.* $\mathrm{Hom}(S,S')$ is the hermitian space with a point on the index set $n'\times n$ who… | s5.C.vol.rows.crude.grid.lib.hom | s5.C.vol | 14 |
| `\mathrm{hp}` |  | fixed | context: …}_j=\mathrm{Fin}(2m+(m-j))\sqcup\mathrm{Fin}(6m+1)\sqcup\mathrm{Ci}$; $\mathrm{hp}=h_2-\lfloor(t+1)/2\rfloor$; for an infinite place $\tau$ and $h<... | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 2 |
| `\mathrm{ht}_V` |  | fixed | context: …(s_\circ)$, $V$ moved by $g$ is the space $(J,xg)$, and the height is $\mathrm{ht}_V(g)=\lambda\bigl((J,xg)\bigr)^{-1}$.… | s5.C.vol.rows.crude.grid.lib.prim.ht | s5.C.vol | 3 |
| `\mathrm{inc}_\mathsf{a},\mathsf{b}` |  | fixed | context: …*The inclusion matrix.* $\mathrm{inc}_{\mathsf a,\mathsf b}$ is the $(\mathsf a\sqcup\mathsf b)\times\mathsf a$ matrix over $\math… | s5.C.vol.rows.inj.data.desc.law | s5.C.vol | 3 |
| `\mathrm{int}_V` |  | fixed | context: …real Heisenberg group of $\mathbb C^{p'}$) and the integrated vector $\mathrm{int}_V(v,f)=\int v(y)\varrho_V(y)f\,dy$ over real vectors $y$ in Fock... | s5.C.vol.rows.crude.grid.lib.prim | s5.C.vol | 5 |
| `\mathrm{Ix}_1;0,0` |  | fixed | context: …}\to\mathrm{Ix}_{1;a,a}$ is fixed once: the identity for $a=0$ (where $\mathrm{Ix}_{1;0,0}$ is the base $\mathsf R\sqcup\{\ast\}$), and for $a\ge1$... | s5.C.vol.rows.crude.grid | s5.C.vol | 2 |
| `\mathrm{Ix}_z;a,b` |  | fixed | context: …n\mathbb N$; $z=0$ is the grid $V$, $z=1$ the grid $Z$. Its index set $\mathrm{Ix}_{z;a,b}$ is the disjoint union of the *base* (the index set $\ma... | s5.C.vol.rows.crude.grid | s5.C.vol | 5 |
| `\mathrm{jd}_i,n` |  | fixed | context: …$$\mathrm{jd}_{i,n}=\mathrm{jh}\bigl(\mathrm{wd}^{(i)}_n,\mathrm{wd}^{(i)}_{n+1},-\mathrm{pt}_{i+1,n},-\mathrm{pt}_{i,n+1},\mathrm{st}_{i+1,n},\mat... | s5.C.vol.rows.inj.data.desc.obj | s5.C.vol | 3 |
| `\mathrm{jh}` |  | fixed | context: …$$\mathrm{jh}(\mathrm{wt},\mathrm{wt}',\mathrm{pa},\mathrm{pa}',\mathrm{so},\mathrm{ta})=\prod_wP_w\bigl((X_{w,i,j})_{i,j}\bigr),$$… | s5.C.vol.rows.crude.grid.lib.jh | s5.C.vol | 7 |
| `\mathrm{jl}_i,n` |  | fixed | context: …$$\mathrm{jl}_{i,n}=\mathrm{jh}\bigl(\mathrm{wt}^{(n+i)}_{n},\mathrm{wt}^{(n+i)}_{n+1},\mathrm{pt}_{i,n},\mathrm{pt}_{i,n+1},\mathrm{st}_{i,n},\mat... | s5.C.vol.rows.inj.data.desc.obj | s5.C.vol | 3 |
| `\mathrm{Jt}_c` |  | fixed | context: …d in $F$ (that is, $P(\partial)F$ at $0$). For $f\in\mathcal W_f$ let $\mathrm{Jt}_c(f)$ be the jet series of $f$ with scale $c$ ([[the constant of... | s5.C.vol.rows.crude.period.lib.theta | s5.C.vol | 2 |
| `\mathrm{kp}` |  | fixed | context: …mathsf n\to\mathbb Z$ over the infinite places), its *kernel pair* is $\mathrm{kp}(l)=(e_l,e_{-l})$, with $e_l$ the discrete-series kernel of [[for... | s5.C.vol.rows.inj.data.desc.ef | s5.C.vol | 8 |
| `\mathrm{ky}` |  | fixed | context: …groups\|s5.defs.unitary]]. A *kernel pair* on $G_\infty(s)$ is a pair $\mathrm{ky}=(\mathrm{ky}_0,\mathrm{ky}_1)$ of complex functions on $G_\infty... | s5.C.vol.rows.inj.data.desc.ef | s5.C.vol | 3 |
| `\mathrm{LF}_\vartheta` |  | generic | context: …ess fact\|s5.defs.chosen.dim]]). For an $m$-fold twist $\vartheta$ let $\mathrm{LF}_\vartheta=\mathrm{LF}(P_\vartheta,H_\vartheta,\chi_\vartheta;\m... | s5.C.vol.def | s5.C.vol | 7 |
| `\mathrm{li}_S` |  | fixed | context: …nverse; one exists by LinearMap.exists_leftInverse_of_injective). Let $\mathrm{li}_S=\mathrm{li}$ of the inclusion of $\mathrm{Rap}_S$ into the fun... | s5.C.vol.rows.crude.grid.lib.flift | s5.C.vol | 3 |
| `\mathrm{li}_S',e'` |  | fixed | context: …the functions on $G(s)$, and, for a function $e'$ on $G_\infty(s')$, $\mathrm{li}_{S',e'}=\mathrm{li}$ of the inclusion of $\mathrm{Form}_{S'}(e')$... | s5.C.vol.rows.crude.grid.lib.flift | s5.C.vol | 3 |
| `\mathrm{lm}_y` |  | fixed | context: …$$\mathrm{lm}_y=\mathrm{ml}\bigl(\mathrm{Gs}_{z;a,b},\mathrm{Gs}_{z;a+1,b};\ n\mapsto\chi^{\rm gr}_\vartheta(z,a,n);\ -p^{\rm gr}_{z;a,b},-p^{\rm g... | s5.C.vol.rows.crude.grid | s5.C.vol | 2 |
| `\mathrm{Lvp}` |  | fixed | context: …, an automorphic character $\mu_\circ$ of $U(1)$ and $e\in\mathbb N$, $\mathrm{Lvp}(\mathfrak m,\mu_\circ,e)=\mathrm{LP}_S(\mu_\circ,e)$, where $S$... | s5.C.vol.rows.inj.data.desc.law | s5.C.vol | 3 |
| `\mathrm{Lx}_j` |  | fixed | context: …athrm{Fin}(j)\sqcup\mathrm{Fin}(2m+(m-j))))\sqcup\mathrm{Fin}(6m+1)$; $\mathrm{Lx}_j=\mathrm{Fin}(2m+(m-j))\sqcup\mathrm{Fin}(6m+1)\sqcup\mathrm{Ci... | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 3 |
| `\mathrm{lx}` |  | fixed | context: …m{Fin}(2m)$ and columns $\mathrm{Fin}(k+j-1)\sqcup\mathrm{Lx}_j$: for $\mathrm{lx}=(h,q)$, the entry at $(\mathrm{ar},\mathrm{cx})$ is $1$ if $\mat... | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 2 |
| `\mathrm{Mb}_j` |  | fixed | context: …- *Indices.* $\mathrm{Mb}_j$ is the set of *choices* (Lean's member index) of lift $j$; the *small… | s5.C.vol.ratio.lift.cmp.obj | s5.C.vol | 10 |
| `\mathrm{md}` |  | fixed | context: …$$\mathrm{md}(S,S';\mathbb U;e',e;\mathbb H;\Psi)=\mathrm{tlf}_{\mathrm{PK}^{\rm sw},e',e}(\mathrm{dtm}):\mathrm{Form}_{S'}(e')\to\mathrm{Form}_S(e... | s5.C.vol.rows.crude.grid.lib.moves | s5.C.vol | 10 |
| `\mathrm{ml}` |  | fixed | context: …$$\mathrm{ml}(S,S';\mathbb U;e,e';\mathbb H;\Psi)=\mathrm{tlf}_{\mathrm{PK},e,e'}(\mathrm{dtm}):\mathrm{Form}_S(e)\to\mathrm{Form}_{S'}(e'),$$… | s5.C.vol.rows.crude.grid.lib.moves | s5.C.vol | 7 |
| `\mathrm{MP}_fb,jb` |  | fixed | context: …$$\mathrm{MP}_{\mathrm{fb},\mathrm{jb}}(\eta')=\prod_\tau\mathrm{lmi}_\tau(\mathrm{jb}\circ\mathrm{inr},\mathrm{fb}\circ\mathrm{inr})^{\#\mathrm{It... | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 2 |
| `\mathrm{Mp}_i` |  | fixed | context: …riables ($\tau$, $\mathrm{Bi}_j$, $\mathrm{Ci}\sqcup\mathrm{Bi}_j$)); $\mathrm{Mp}_i=\mathrm{MP}_{\mathrm{id},\mathrm{rg}_j}(\mathrm{dr}_i)$ for th... | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 3 |
| `\mathrm{mt}` |  | fixed | context: …m{Ci}\sqcup\mathrm{Bi}_j)}(\mathcal O/\mathfrak M_\vartheta)$ sending $\mathrm{mt}=(\mathrm{mt}_1\,\|\,\mathrm{mt}_2)$ ($\mathrm{mt}_1$ the columns... | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 2 |
| `\mathrm{nc}` |  | fixed | context: …m{Ya}\to\{\pm1\}$ and $\mathrm{sb}:\mathrm{Yb}\to\{\pm1\}$ signs, and $\mathrm{nc}(\mathrm{sa})=\#\{\mathrm{xa}\in\mathrm{Ya}:\mathrm{sa}(\mathrm{x... | s5.C.vol.ratio.factor.chain.gram.shared.negcountsumelim | s5.C.vol | 4 |
| `\mathrm{nd}` |  | fixed | context: …mal basis of $u(R)$ with as many elements, when $u$ is injective, and $\mathrm{nd}(u)=0$ when $u$ is not injective (Mathlib's definition; its value... | s5.C.vol.def | s5.C.vol | 7 |
| `\mathrm{nmg}_V,A` |  | fixed | context: …$$\mathrm{nmg}_{V,A}(\Psi)=\mathrm{HC}_A(c_\Psi)=\sum_yc_\Psi(y)\,\varrho_V([\mathrm{idem}_{A\cup\bar A}y])\circ P^A,$$… | s5.C.vol.rows.crude.grid.lib.prim.name | s5.C.vol | 5 |
| `\mathrm{nn}` |  | fixed | context: …*Spaces and forms.* Let $\mathrm{nn}\in\mathbb A^\times$ be the idele fixed by the library that is $1$ at the infinite places… | s5.C.vol.rows.crude.grid | s5.C.vol | 6 |
| `\mathrm{num}` |  | generic | context: …dots,t-1\}$. Its *signs with offset $i$* are, on $a\in\mathsf R$ with $\mathrm{num}(a)=c$: $-1$ if $i+c'+\min(c'-i,n)$ is odd and $+1$ otherwise, w... | s5.C.vol.rows.inj.defs | s5.C.vol | 3 |
| `\mathrm{od}_n` |  | fixed | context: …- *Orders.* For $n\ge0$, $\mathrm{od}_n(\vartheta)=\#GL_{r+nt}(\mathcal O_E/\mathfrak m_\vartheta)$, the number of invertible $(r+nt)\times(r+nt)$ ... | s5.C.vol.ratio.factor.tri | s5.C.vol | 5 |
| `\mathrm{PK}` |  | fixed | context: …2\in\Gamma_{S'}$ and all $g,h,\Phi_\star$. The *pair theta kernel* is $\mathrm{PK}(S,S';\mathbb X,\mathbb X')=\bigl(\omega^{S,S'}_{\mathbb X,\mathb... | s5.C.vol.rows.crude.grid.lib.hom | s5.C.vol | 5 |
| `\mathrm{Pl}` |  | fixed | context: …**The signed L-value product.** Let $\mathrm{Pl}$ be a finite set of finite places of $E$ ([[the field and its places\|s… | s5.C.vol.rows.inj.data.desc.shared.lvalueprodint | s5.C.vol | 6 |
| `\mathrm{pm}_S` |  | fixed | context: …,b+1)$ for $b<m$, $e$ the vertical edge at $(0,b)$. The *path map* is $\mathrm{pm}_S(z,0,b)=\mathrm{ld}_S(z,b)$ and $\mathrm{pm}_S(z,a+1,b)=\mathrm... | s5.C.vol.rows.crude.grid | s5.C.vol | 5 |
| `\mathrm{Pn}_i` |  | fixed | context: …$$\mathrm{Pn}_i=\mathrm{rn}_{\mathrm{inl},\mathrm{id}}(\mathrm{LnP}_j)\cdot\mathrm{rn}_{\mathrm{inr},\mathrm{id}}\Bigl(\prod_\tau\prod_{\mathrm{kw}... | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 3 |
| `\mathrm{pt}_i,n` |  | fixed | context: …s the kernel pair $(e_{\mathrm{pt}_{i,n}},e_{-\mathrm{pt}_{i,n}})$ of $\mathrm{pt}_{i,n}$ for the signs $\mathrm{st}_{i,n}$ ([[edge families\|s5.C.... | s5.C.vol.rows.inj.data.desc.obj | s5.C.vol | 3 |
| `\mathrm{Qd}_i` |  | fixed | context: …- *The polynomials.* $\mathrm{Qd}_i=\mathrm{rn}_{\mathrm{id},\mathrm{rg}_j\circ\mathrm{inl}}\bigl(\mathrm{SD}_{\mathrm{pe}_j}(\mathrm{dr}_i)\bigr)$... | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 3 |
| `\mathrm{Rap}_S` |  | fixed | context: …h is $0$ when the integrand is not integrable). The *rapid functions* $\mathrm{Rap}_S$ are the automorphic functions $y$ on $G(s)$ ([[forms\|s5.def... | s5.C.vol.rows.crude.grid.lib.flift | s5.C.vol | 4 |
| `\mathrm{rc}_\vartheta` |  | fixed | context: …matrix inverse ($0$ when $\mathrm{mt}_2$ is not invertible, and then $\mathrm{rc}_\vartheta(\det \mathrm{mt}_2)=0$). For $g\in G(W_j)$ and $i\in\ma... | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 3 |
| `\mathrm{Rg}` |  | fixed | context: …**Partners and the square law.** Let $\mathrm{Rg}$ be a commutative ring and $\mathsf a,\mathsf b,\mathsf d$ finite inde… | s5.C.vol.rows.inj.data.desc.law | s5.C.vol | 4 |
| `\mathrm{rn}_inr` |  | fixed | context: …to $X_{\tau,\mathrm{mp}_1(\mathrm{ra}),\mathrm{mp}_2(\mathrm{cw})}$; $\mathrm{rn}_{\mathrm{inr}}=\mathrm{rn}_{\mathrm{inr},\mathrm{id}}$ with $\mat... | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 3 |
| `\mathrm{rp}_\tau` |  | fixed | context: …*Parameters.* For an infinite place $\tau$ and $0\le i<r+z$ let $\mathrm{rp}_\tau(i)=\lfloor k/2\rfloor-1-i$ if $i+1<k$ and $\mathrm{rp}_\tau(i)=h_... | s5.C.vol.rows.crude.grid | s5.C.vol | 4 |
| `\mathrm{rv}` |  | fixed | context: …where $\mathrm{rv}(z)\in\mathbb A^p$ is the adelic vector with finite part $0$ and, at the infinite place… | s5.C.vol.rows.crude.grid.lib.prim.fock | s5.C.vol | 2 |
| `\mathrm{Rw}` |  | fixed | context: …- *Index sets.* $\mathrm{Rw}$ is the index set of $W_j$ ([[the spaces W_j\|s5.C.tw.exist.apt.def.W]]… | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 5 |
| `\mathrm{sc}` |  | fixed | context: …he adelic vector with real part $0$ and finite part $(\alpha y_i)_i$, $\mathrm{sc}(y)=\psi_f\bigl(\jmath_0\alpha\bar\alpha\,c_0\tfrac12\langle y\|y... | s5.C.vol.rows.crude.grid.lib.prim.name | s5.C.vol | 2 |
| `\mathrm{SD}_eb` |  | fixed | context: …*stacked determinant product* of a family $(A_{\tau,\mathrm{lx}})$ is $\mathrm{SD}_{\mathrm{eb}}(A)=\prod_\tau\prod_{\mathrm{lx}\in\mathrm{It}_\tau... | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 2 |
| `\mathrm{sg}` |  | fixed | context: …*Signs.* For natural numbers $j,\alpha$ put $\mathrm{sg}(j,\alpha)=(-1)^{\alpha+\min(\alpha,j)}$. The signs $s_{z;a,b}:\mathrm{Ix}_{z;a,b}\to\{\pm1... | s5.C.vol.rows.crude.grid | s5.C.vol | 6 |
| `\mathrm{Sp}` |  | fixed | context: …*$\mathrm{Sp}$ the set of places of $\mathfrak M$, $\mathrm{LP}$ as in (K1) of the l… | s5.C.vol.ratio.lift.cmp.line.carrier | s5.C.vol | 3 |
| `\mathrm{tb}_\vartheta` |  | fixed | context: …*Short sums.* Let $\mathrm{tb}_\vartheta=\#(\mathcal O_E/\mathrm{gm}_\vartheta)^{(2n_m)^2}$. A grid datum $\mathscr G\in\mathrm{GD}_\vartheta$ is a... | s5.C.vol.rows.crude.tidy | s5.C.vol | 2 |
| `\mathrm{TK}` |  | fixed | context: …t $X_\circ$ be a complex normed space (not necessarily complete). Let $\mathrm{TK}=(\omega,\theta)$ consist of a homomorphism $\omega$ from $G(s)\t... | s5.C.vol.ratio.factor.chain.gram.shared.thetakernelliftomegaleft | s5.C.vol | 6 |
| `\mathrm{tk}_\vartheta,z,j` |  | fixed | context: …*The end chains.* For $z\in\{0,1\}$ and $j<m$ the *end kernel* $\mathrm{tk}_{\vartheta,z,j}$ is the theta kernel of [[the library definitions of th... | s5.C.vol.rows.crude.period | s5.C.vol | 6 |
| `\mathrm{to}_z,\vartheta` |  | fixed | context: …rows.crude.grid]], *The modulus*). For $b\in\mathbb N$ the *order* is $\mathrm{to}_{z,\vartheta}(b)=\#GL_{\mathrm{Ix}_{z;0,b}}(\mathcal O_E/\mathfr... | s5.C.vol.rows.crude.initial.desc | s5.C.vol | 3 |
| `\mathrm{vd}` |  | fixed | context: …athcal O_E/\mathfrak m$ with rows indexed by $n'$ and columns by $n$, $\mathrm{vd}(\Psi)=\mathrm{vd}_{I_n,I_{n'},\mathfrak m}(\Psi)$ of [[the modul... | s5.C.vol.rows.crude.period.lib.vac | s5.C.vol | 4 |
| `\mathrm{wl}_i` |  | fixed | context: …roup of the untwisted splitting and $\mathrm{ls}$ the line scale, and $\mathrm{wl}_i=\overline{\mathrm{ws}_{L_i}}$, with $\mathrm{ws}_{L_i}$ the We... | s5.C.vol.ratio.lift.cmp.obj | s5.C.vol | 3 |
| `\mathrm{wt}` |  | fixed | context: …ition two levels up), $\mathrm{hm}(d,c,l;P,P')$ is $\mathrm{jh}$ with $\mathrm{wt}=\mathrm{gw}(c,l,\mathrm{Ix}(P))$, $\mathrm{wt}'=\mathrm{gw}(c,l,... | s5.C.vol.rows.crude.grid.lib.jh | s5.C.vol | 6 |
| `\mathrm{wt}'` |  | fixed | context: …is $\mathrm{jh}$ with $\mathrm{wt}=\mathrm{gw}(c,l,\mathrm{Ix}(P))$, $\mathrm{wt}'=\mathrm{gw}(c,l,\mathrm{Ix}(P'))$ (here $c$ and $l$ are the bit ... | s5.C.vol.rows.crude.grid.lib.jh | s5.C.vol | 3 |
| `\mathrm{Xc}_cq` |  | fixed | context: …- *Carrier.* For a character $\mathrm{cq}$ of $U(1)$, $\mathrm{Xc}_{\mathrm{cq}}(h)=\mathrm{CS}_{\mathrm{Kf}_{\mathrm{Fin}(m)}}\bigl(\mathrm{hz}\ma... | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 2 |
| `\mathscr{G}` |  | fixed | context: …artheta$ is the space of grid data. A family of grid data is a choice $\mathscr G=(\mathscr G_\vartheta)_\vartheta$ with $\mathscr G_\vartheta\in\m... | s5.C.vol.rows.crude.grid | s5.C.vol | 14 |
| `\mathscr{I}` |  | fixed | context: …Let $\mathscr I$ be a set and $\mathrm{ca}$ a family assigning to each $\mathrm{tw}\in… | s5.C.vol.rows.inj.data.desc.ef | s5.C.vol | 3 |
| `\mathsf{c}_\tau` |  | fixed | context: …f c,e)$ is a *lift weight from $n$ to $n'$ over $e_b$* if $\#n<\#n'$, $\mathsf c_\tau(h)=0$ for every $\tau$ and every $h$ with $\#n<h<\#n'$, and $... | s5.C.vol.rows.crude.period | s5.C.vol | 5 |
| `\mathsf{f}` |  | generic | context: …A^p\to\mathbb C$ that are integrable for $\mu_{\rm vac}$ and satisfy $\mathsf f(y)=\int\mathsf f(y')\,\beta_{s_\circ}(y',y)\,\mathrm{vac}(y-y')\,d\... | s5.C.vol.rows.crude.grid.lib.prim.data | s5.C.vol | 5 |
| `\mathsf{n}` |  | fixed | context: …**Edge families.** Let $\mathsf n,\mathsf n'$ be finite index sets with signs $s:\mathsf n\to\{\pm1\}$ and $s':\mat… | s5.C.vol.rows.inj.data.desc.ef | s5.C.vol | 10 |
| `\mathsf{n}'` |  | fixed | context: …**Edge families.** Let $\mathsf n,\mathsf n'$ be finite index sets with signs $s:\mathsf n\to\{\pm1\}$ and $s':\mat… | s5.C.vol.rows.inj.data.desc.ef | s5.C.vol | 4 |
| `\mathsf{n}_\circ` |  | fixed | context: …*Partners.* Let $\mathsf n_\circ$ be a finite index set and $\mathrm{bj}:\mathsf b\sqcup\mathsf a\to\ma… | s5.C.vol.rows.inj.data.desc.law | s5.C.vol | 4 |
| `\mu` |  | generic | context: …*$\mu$-edges and edge characters.* An edge $(\langle z;a,b\rangle,\langle z'… | s5.C.vol.rows.crude.tidy | s5.C.vol | 11 |
| `\omega` |  | generic | context: …nel $\mathrm{TK}^{\rm sw}=(\omega^{\rm sw},\theta)$ for $(S',S)$ with $\omega^{\rm sw}(h,g)=\omega(g,h)$.… | s5.C.vol.rows.crude.grid.lib.hom | s5.C.vol | 26 |
| `\Psi` |  | fixed | context: …m{gm}_\vartheta$, $\mathbb H$ is the joint harmonic $\mathrm{hm}$ and $\Psi=\mathbf 1_y$.… | s5.C.vol.rows.crude.grid.lib.moves | s5.C.vol | 13 |
| `\Psi'` |  | fixed | context: …where $\Psi'(u)=\Psi(\text{the matrix of }u)$ for vectors $u$ on $n'\times n$ ([[the space of maps\|s5.C.vol.rows.cr… | s5.C.vol.rows.crude.grid.lib.datum | s5.C.vol | 3 |
| `\Psi_\rmL` |  | fixed | context: …k}}$ for some $\mathrm{gk}\in GL_{\mathsf n_\circ}(\mathrm{Rg})$, and $\Psi_{\rm L}(\mathrm{lr}_{\mathrm{gk}})=\chi^{\rm sq}(\det\mathrm{gk})\,\Psi... | s5.C.vol.rows.inj.data.desc.law | s5.C.vol | 4 |
| `\psi` |  | generic | context: …q}$* if $\mathfrak m$ has at least one place and there is a tame part $\psi=(\psi_w)_w$ such that $\mu_\circ$ has weight $\mathrm{wm}$ and tame par... | s5.C.vol.rows.inj.data.desc.law | s5.C.vol | 13 |
| `\theta` |  | fixed | context: …ther with a bounded linear functional $\theta$ on $X_\circ$ such that $\theta(\omega(q_1g,q_2h)\Phi_\star)=\theta(\omega(g,h)\Phi_\star)$ for $q_1\... | s5.C.vol.rows.crude.grid.lib.hom | s5.C.vol | 25 |
| `\theta_V` |  | fixed | context: …$n'$, with signs $s$ and $s'$. Write $\mathcal S(V)$, $\omega_V$ and $\theta_V$ for the library's data space, Weil representation of $G(\text{signs o… | s5.C.vol.rows.crude.grid.lib.hom | s5.C.vol | 4 |
| `\vartheta` |  | generic | context: …t layer, by name, with the properties stated in the breaks below. Let $\vartheta$ be an $m$-fold twist.… | s5.C.vol.ratio.factor.tri | s5.C.vol | 78 |
| `\vartheta'` |  | generic | context: …s terms, the triangle terms and the Gram factors, used by name.** Let $\vartheta'$ be a tame character with set of places $Q$ ([[the twists of Theo... | s5.C.vol.ratio.factor.rallis.terms | s5.C.vol | 10 |
| `A` |  | generic | context: …thrm{idem}_Ax_i$ lies in $\hat{\mathcal O}$, and $0$ otherwise, where $A$ is the set of places of $\mathfrak m$; it is linear in $\Psi$.… | s5.C.vol.rows.crude.grid.lib.datum | s5.C.vol | 18 |
| `a` |  | generic | context: …es of the weight $k^-$ of the tables. A table is indexed by the pairs $a=(i,a_2)$ ($g_a=g_{a_2}$ in (K4)).… | s5.C.vol.ratio.lift.cmp.obj | s5.C.vol | 55 |
| `B` |  | generic | context: …*The end period.* $B^{\rm br}$ is the integer matrix, with rows indexed by the Weyl indices of $(\ma… | s5.C.vol.rows.crude.period | s5.C.vol | 19 |
| `b` |  | generic | context: …S(z,b):\mathrm{GF}_{z;0,m}\to\mathrm{GF}_{z;0,b}$ is the identity for $b=m$, $0$ for $b>m$, and $\mathrm{dm}_{S(e)}\circ\mathrm{ld}_S(z,b+1)$ for… | s5.C.vol.rows.crude.grid | s5.C.vol | 55 |
| `c` |  | generic | context: …'=e^{\rm end}_z(j+1)=\mathrm{gw}(z,j,\mathrm{Ix}_{z;j,m})$ (by (E1)), $c=1\cdot\mathrm{per}$, $\mathbb X=\chi^{\rm gr}_\vartheta(z,j,\mathrm{Ix}_{z... | s5.C.vol.rows.crude.period.lib.theta | s5.C.vol | 42 |
| `c'` |  | fixed | context: …}(a)=c$: $-1$ if $i+c'+\min(c'-i,n)$ is odd and $+1$ otherwise, where $c'=c+1-k$ and both subtractions are truncated at $0$; and $+1$ on every inde... | s5.C.vol.rows.inj.defs | s5.C.vol | 9 |
| `c_\Psi` |  | fixed | context: …s exists_generalized_inverse, for any linear map over a field). Write $c_\Psi=\mathrm{gi}_A(\Psi)$; so $\mathrm{Scb}_A(c_\Psi)=\Psi$ whenever $\Psi... | s5.C.vol.rows.crude.grid.lib.prim.name | s5.C.vol | 3 |
| `e` |  | generic | context: …A character $\mu$ is *tame for* a modulus $\mathfrak M$ *with weight* $e$ *and residue character* $\chi'$ in the sense of the library (Lean's I… | s5.C.vol.ratio.lift.cmp.line.obj | s5.C.vol | 87 |
| `e'` |  | generic | context: …}_z,e^{\rm end}_z(j))$, $e_b=\mathrm{gw}(z,j,\mathrm{Ix}_{z;j+1,m})$, $e'=e^{\rm end}_z(j+1)=\mathrm{gw}(z,j,\mathrm{Ix}_{z;j,m})$ (by (E1)), $c=1\... | s5.C.vol.rows.crude.period.lib.theta | s5.C.vol | 20 |
| `e_b` |  | generic | context: …kernel for $(\mathsf c,e)=(\mathsf c^{\rm end}_z,e^{\rm end}_z(j))$, $e_b=\mathrm{gw}(z,j,\mathrm{Ix}_{z;j+1,m})$, $e'=e^{\rm end}_z(j+1)=\mathrm{g... | s5.C.vol.rows.crude.period.lib.theta | s5.C.vol | 3 |
| `G_f` |  | fixed | context: …hfrak m_\vartheta$ of [[the chain of theta lifts\|s5.defs.theta]]. Let $G_f$ be the finite adelic group of rank $r$ of [[the Hecke algebra\|s5.C.tw… | s5.C.vol.ratio.factor.rallis.terms | s5.C.vol | 51 |
| `g` |  | generic | context: …to the conjugates of the line multipliers and to $\boldsymbol\tau_a$ ($g=g_0g_1$; the loss, the glued lattices, the line multipliers and the line s... | s5.C.vol.ratio.lift.cmp.obj | s5.C.vol | 79 |
| `g_a` |  | fixed | context: …ght $k^-$ of the tables. A table is indexed by the pairs $a=(i,a_2)$ ($g_a=g_{a_2}$ in (K4)).… | s5.C.vol.ratio.lift.cmp.obj | s5.C.vol | 5 |
| `g_cs` |  | fixed | context: …of such places, and for $\mathrm{cs}\in\mathrm{Cs}_{\vartheta'}$ let $g_{\mathrm{cs}}\in G_f$ be the library's chosen representative of $\mathrm{cs... | s5.C.vol.ratio.factor.rallis.terms | s5.C.vol | 2 |
| `I` |  | generic | context: …constant of the jets\|s4.data.c0]] for the standard space of rank one ($I=$ a single point), for the exponent $\eta$ of the data and for the cons… | s5.C.vol.rows.crude.period.lib.vac | s5.C.vol | 45 |
| `I_Ix_z;j+1,m` |  | generic | context: …ds\|s5.C.vol.rows.crude.period.lib]] from $I_{\mathrm{Ix}_{z;j,m}}$ to $I_{\mathrm{Ix}_{z;j+1,m}}$ for the lift weight (E1) at $j$, the scale $1\cd... | s5.C.vol.rows.crude.period | s5.C.vol | 3 |
| `I_n'` |  | generic | context: …hsf c,e,e_b,e';c;\mathbb X,\mathbb X';K)$ is the kernel from $I_n$ to $I_{n'}$ for the weights $(\mathsf c,e)$, $(\mathsf c,e')$ and the level $K$,… | s5.C.vol.rows.crude.period.lib.theta | s5.C.vol | 9 |
| `i` |  | generic | context: …ith $\mathrm{ws}_{L_i}$ the Weil scalar of the glued lattice $L_i$ of $i$ for the trivial twist. None of them depends on a twist.… | s5.C.vol.ratio.lift.cmp.obj | s5.C.vol | 79 |
| `j` |  | generic | context: …\vartheta')$ and $[K_0:K_O]$ the index of $K_O\cap K_0$ in $K_0$. For $j=1$ this is the Gram factor of [[the objects of the triangle\|s5.C.vol.rat… | s5.C.vol.ratio.factor.rallis.terms | s5.C.vol | 89 |
| `K` |  | generic | context: …hrm E$ of the elementary matrices of $p$ on a space, a vector $P$ is *$K$-highest of weight $\mathrm{kw}$ for $l_\circ$* if $\mathrm E_{aa}P=\m… | s5.C.vol.rows.crude.grid.lib.jh | s5.C.vol | 46 |
| `l` |  | generic | context: …*Matching.* Let $l$ be an integer vector on $\mathrm{Rw}$ and $l'$ one on $\mathrm{Cn}$,… | s5.C.vol.rows.crude.grid.lib.jh | s5.C.vol | 42 |
| `l'` |  | fixed | context: …athrm{Tp}\to\mathbb Z$, and let $l=(l_\tau)_{\tau\in\mathrm{Tp}}$ and $l'=(l'_\tau)_{\tau\in\mathrm{Tp}}$ be functions $l_\tau:n\to\mathbb Z$ and $... | s5.C.vol.rows.crude.period.facts.shared.ishcparamparamscorrespondiff | s5.C.vol | 6 |
| `n` |  | generic | context: …**The theta kernel of a definite pair.** Let $n$, $n'$ be finite index sets, $(\mathsf c,e)$ a lift weight from $n$ to… | s5.C.vol.rows.crude.period.lib.theta | s5.C.vol | 104 |
| `O_j` |  | fixed | context: …the coset kernel sum of the Lean proof (defined in its folder New) of $O_j(\vartheta)$ for the big character of $\vartheta$, the stacked matrix of ... | s5.C.vol.ratio.lift.cmp.obj | s5.C.vol | 15 |
| `P` |  | generic | context: …*Node levels.* For a node $P=\langle z;a,b\rangle$, the subgroup $\mathrm{nl}_\vartheta(P)\subseteq GL_{\mathrm{Ix}(P)}(… | s5.C.vol.rows.crude.grid | s5.C.vol | 19 |
| `p` |  | generic | context: …thsf d\sqcup\mathsf b)\times(\mathsf a\sqcup\mathsf b)$ matrices with $p^+(X)=p(-X_{11})/\#\mathrm{Mat}_{\mathsf d\times\mathsf b}(\mathrm{Rg})$ if... | s5.C.vol.rows.inj.data.desc.law | s5.C.vol | 41 |
| `p'` |  | generic | context: …h a point $V$ on $p$ with signs $s_\circ$, the Fock space is taken on $p'=(\text{infinite places})\times p$ with the signs $(\tau,i)\mapsto s_\circ... | s5.C.vol.rows.crude.grid.lib.prim.fock | s5.C.vol | 2 |
| `Q` |  | generic | context: …t, hence a tame character) and the exponent $b_1$. For $\vartheta=1$ ($Q=\emptyset$) this shows that $\mathrm{gm}_1$ is a modulus; $\mathcal O_E/\m... | s5.C.vol.rows.crude.grid | s5.C.vol | 27 |
| `q_\star` |  | fixed | context: …j$, such that for every complex function $\mathrm{tg}$ on the triples $q_\star=(\vartheta,F^\star,\phi)$ ($F^\star\in\mathrm{GF}_{0;0,m}$, $\phi\in... | s5.C.vol.rows.crude.tidy | s5.C.vol | 5 |
| `R` |  | generic | context: …**The Schur matrix.** *(8)* Let $R$ be a commutative ring and, for each infinite place $\tau$, finite row… | s5.C.vol.rows.crude.grid.lib.prim.schur | s5.C.vol | 14 |
| `S` |  | generic | context: …**The kernel form.** Let $S$ and $S'$ be hermitian spaces with a point on finite index sets $\math… | s5.C.vol.ratio.lift.cmp.shared.modkernelbilinapply | s5.C.vol | 36 |
| `S_\mathsf{c}` |  | fixed | context: …, $\xi\mapsto\sum_j\xi_j\,\mathrm b_j\,\mathrm{dp}$. The Schur matrix $S_{\mathsf c}(z)$ is the $I(n',\mathsf c)\times I(n,\mathsf c)$ matrix whose... | s5.C.vol.rows.crude.grid.lib.prim.schur | s5.C.vol | 5 |
| `s` |  | generic | context: …1})\|$ for every tame character $\vartheta$ with set of places $Q$ and $s=\pm1$). Moreover: (a) every $p_{i,z}$ is ramified; (b) if $7\lfloor m/2\rfl… | s5.C.vol.ratio.lift.hecke.pairs | s5.C.vol | 31 |
| `s_1;a,a` |  | generic | context: …the base $\mathsf R\sqcup\{\ast\}$), and for $a\ge1$ a bijection with $s_{1;a,a}(\mathrm{dg}_a(i))=s_{0;a,a}(i)$ and $s_{1;a,a}(\mathrm{dg}_a(\ast)... | s5.C.vol.rows.crude.grid | s5.C.vol | 2 |
| `s_z;a,b` |  | generic | context: …\alpha,j)}$. The signs $s_{z;a,b}:\mathrm{Ix}_{z;a,b}\to\{\pm1\}$ are $s_{z;a,b}(i)=\mathrm{sg}\bigl(b,\ \mathrm{no}(i)+1\dot-k\bigr)$ for $i$ in t... | s5.C.vol.rows.crude.grid | s5.C.vol | 5 |
| `U` |  | generic | context: …i\le m$, $y\in\mathfrak F_{0,0}$ (a form of type $p_0$ on $Y_0$), and $U=\mathfrak C_{0,i}(y)\in\mathfrak F_{0,i}$, the weighted chain of [[the tri... | s5.C.vol.rows.crude.initial.adjoint | s5.C.vol | 37 |
| `u` |  | generic | context: …an algebraic form $\varphi$ of a weight $(\mathsf c,e)$ on $I_n$ is *$u$-small integral* if (i) $\mathrm{gauge}_\jmath(g,\varphi(g))\le1$ for… | s5.C.vol.rows.crude.small | s5.C.vol | 55 |
| `V` |  | generic | context: …exist.finite.comm]], and the right side lies in $\mathrm{Gd}(V)$. For $V=Y_0$ it is an endomorphism of the rows.… | s5.C.vol.ratio.factor.tri | s5.C.vol | 39 |
| `V'` |  | fixed | context: …**The height.** *(7)* For a hermitian space with a point $V'=(J,x')$ on $p$, its lattice is $\mathrm{Lt}(V')=\{v\in E^p:\ $the finite part… | s5.C.vol.rows.crude.grid.lib.prim.ht | s5.C.vol | 6 |
| `v` |  | generic | context: …s $v:\mathbb C^{p'}\to\mathbb C$ integrable for $\mu_{\rm real}$ with $v(z)=\int v(z')\,\beta^{\rm F}(z',z)\,\mathrm{gau}(z-z')\,d\mu_{\rm real}(z'... | s5.C.vol.rows.crude.grid.lib.prim.fock | s5.C.vol | 54 |
| `v_P` |  | generic | context: …a complex polynomial $P$ in variables indexed by $p$, the Fock vector $v_P$ is the function $x\mapsto P(\mathrm{hc}(x))\exp(-x^*x/2)$ on $\mathbb… | s5.C.vol.rows.crude.grid.lib.datum | s5.C.vol | 2 |
| `X` |  | generic | context: …r $\mathrm{bj}$ and $\chi^{\rm sq}$) if $\Psi_{\rm L}(X)\ne0$ implies $X=\mathrm{lr}_{\mathrm{gk}}$ for some $\mathrm{gk}\in GL_{\mathsf n_\circ}(\... | s5.C.vol.rows.inj.data.desc.law | s5.C.vol | 13 |
| `X_\circ` |  | fixed | context: …a^{S,S'}_{\mathbb X,\mathbb X'},\theta_{\mathrm{Hom}(S,S')}\bigr)$ on $X_\circ=\mathcal S(\mathrm{Hom}(S,S'))$ (a theta kernel by [[the facts behin... | s5.C.vol.rows.crude.grid.lib.hom | s5.C.vol | 8 |
| `x` |  | generic | context: …rm{lfn}_{\mathfrak m}(\Psi)$ is the function on finite adelic vectors $x=(x_i)_{i\in p}$ with $\mathrm{lfn}_{\mathfrak m}(\Psi)(x)=\Psi\bigl((\math... | s5.C.vol.rows.crude.grid.lib.datum | s5.C.vol | 80 |
| `Y_n+1` |  | generic | context: …}\end{pmatrix}$, in blocks for $Y_{n+2}=Y_{n+1}\sqcup\mathrm{Bk}$ and $Y_{n+1}=Y_n\sqcup\mathrm{Bk}$, given by $\mathrm{nx}(\mathrm{dt})(\mathrm{ym... | s5.C.vol.ratio.factor.chain.gram.desc | s5.C.vol | 7 |
| `y` |  | generic | context: ….forms]]), $\Phi_\star\in X_\circ$ and $\mathrm{pt}\in G(s)$, and put $y^{\mathrm{pt}}(g)=y(g\,\mathrm{pt}^{-1})$. Then, as functions on $G(s')$,*… | s5.C.vol.ratio.factor.chain.gram.shared.thetakernelliftomegaleft | s5.C.vol | 73 |
| `y_\tau` |  | fixed | context: …$ and $a+b$ is odd, and $y_\tau(i)$ if $z=0$ and $a+b$ is even, where $y_\tau(i)=2\,\mathrm{rp}_\tau(\mathrm{no}(i))$ on the base, $y_\tau(l,h)=2w_... | s5.C.vol.rows.crude.grid | s5.C.vol | 6 |
| `Z` |  | generic | context: …rm{ds}^1_{1,0}:\mathrm{GF}_{1;0,m}\to\mathrm{GF}_{1;0,0}$ of the grid $Z$ for the trivial twist ([[the descents of the first column\|s5.C.vol.ro… | s5.C.vol.rows.crude.initial.onto | s5.C.vol | 13 |
| `z` |  | generic | context: …iple $\langle z;a,b\rangle$ with $z\in\{0,1\}$ and $a,b\in\mathbb N$; $z=0$ is the grid $V$, $z=1$ the grid $Z$. Its index set $\mathrm{Ix}_{z;a,… | s5.C.vol.rows.crude.grid | s5.C.vol | 66 |
| `z_\tau` |  | generic | context: …mathsf c}(z)$ the Schur matrix of the family of $n'\times n$ matrices $z_\tau=(z_{(\tau,b,b')})_{b,b'}$ of variables ([[the primitives\|s5.C.vol.ro... | s5.C.vol.rows.crude.period.lib.theta | s5.C.vol | 3 |
| `\beta` |  | fixed | beta(sigma) = b_1 (thick) or b_2 (s5.C.tw.fit (b): also a real denominator bound) | s5.defs.weights | s5.defs | 17 |
| `\chi_\vartheta` |  | fixed | the character of the last stage | s5.defs.theta | s5.defs | 3 |
| `\delta` |  | generic | the index bound delta (index at most delta); delta_l its parts | s5.defs | s5.defs | 5 |
| `\delta` |  | generic | context: …**Proof of Theorem 4.4.** Let $y_1,\dots,y_n$ and $\delta$ be as in Lemma 5.1, recall $D>0$ (Theorem B) and $\mathcal L=fa(\log… | s5.proof | s5 | 5 |
| `\delta_\ell` |  | generic | the function l -> delta_l of the index | s5.defs | s5.defs | 2 |
| `\ell` |  | generic | a prime l (index; Theorem C); in s5.scale, l = log b | s5.defs | s5.defs | 32 |
| `\ell` |  | generic | context: …or several variables). For $g\in\mathbb C[\![X]\!]$ and a linear form $\ell=\sum_yc_yz_y$ in finitely many variables, $g(\ell)$ is the power series... | s4.data.c0.cm | s4.data | 32 |
| `\eta` |  | generic | the exponent eta of the data (Section 5 poincare: also the frame element) | s4.data | s4.data | 12 |
| `\Gamma_V` |  | generic | the rational points of the hermitian space V | s5.defs.unitary | s5.defs | 3 |
| `\iota` | **R** | fixed | the isomorphism Phi = (Z/N_1)^x of s4.data; in Section 5 reserved for C = Qbar_l | s4.data | s4.data | 16 |
| `\iota` | **R** | fixed | isomorphisms C = Qbar_l (Theorem C) [reserved] | Step 18 worker brief | paper | 16 |
| `\jmath` | **R** | fixed | context: …\mathcal W_f(V)$ as in the statement of the constant of the jets. Let $\jmath\in E$ and $c_0\in E$ be the elements of the Weil data of $E$ (with $\... | s4.data.c0.inner | s4.data | 20 |
| `\jmath` | **R** | fixed | context: …\tau$ is applied to each entry of the $w_\tau$-component of $g^{-1}$, $\jmath(\xi)=(\jmath(\xi_b))_b$, and $\mathcal W_{\mathsf c,e}$ is that of [[... | s5.defs.integral | s5.defs | 20 |
| `\jmath` | **R** | fixed | places of C above l, ring homomorphisms C -> C_l (the index) [reserved] | Step 18 worker brief | paper | 20 |
| `\Lambda` |  | generic | von Mangoldt's function (Section 5: Lambda_j the theta lift integral) | def.lambda | shared | 3 |
| `\Lambda_j` |  | fixed | the theta lift integral | s5.defs.theta | s5.defs | 1 |
| `\lambda` |  | fixed | lambda = m (1/f) sum log w(v) + (m-1) log(g rd_E / 2pi) - (15/2) log b | s5.defs.level | s5.defs | 2 |
| `\mathbb{A}` |  | generic | the adeles of E (A_f the finite adeles) | s5.defs.field | s5.defs | 17 |
| `\mathbb{A}_f` |  | generic | the finite adeles of E | s5.defs.field | s5.defs | 7 |
| `\mathbb{C}_\ell` |  | generic | the completion of an algebraic closure of Q_l | s5.defs.field | s5.defs | 14 |
| `\mathbb{I}` |  | fixed | context: …0$ only for $z=0$, and $\\|t\\|=\|t\|_\ell$ for $t\in\mathbb Q_\ell$. Let $\mathbb I$ be the set of pairs $(\ell,\iota)$ with $\ell$ a prime and $\... | s5.C.ht.def | s5.C | 9 |
| `\mathbb{Q}_\ell` |  | fixed | context: …mily indexed by $\ell$-adic identifications.** For a prime $\ell$ let $\mathbb Q_\ell$ be the field of $\ell$-adic numbers with its absolute value ... | s5.C.ht.def | s5.C | 1 |
| `\mathbf{e}` | **R** | fixed | the good idempotent e^good | s5.defs.chosen | s5.defs | 10 |
| `\mathbf{e}` | **R** | fixed | the good idempotent e^good (bold e; also e^triv) [reserved] | Step 18 worker brief | paper | 10 |
| `\mathcal{B}` | **R** | fixed | the budget B = f a (log b)^3 | s4.data | s4.data | 3 |
| `\mathcal{B}` | **R** | fixed | the budget B = f a (log b)^3 [reserved] | Step 18 worker brief | paper | 3 |
| `\mathcal{C}` |  | fixed | context: …m,\mathsf c^Y)$, its level $K$ is $K(w,H_\vartheta)$, its classes are $\mathcal C=\Gamma\backslash G_f/K$ with $\Gamma$ the image of $U_{n_0}(E)$).... | s5.defs.norm | s5.defs | 3 |
| `\mathcal{L}` | **R** | fixed | the unit of error L = log b * B = f a (log b)^4 | s5.defs | s5.defs | 2 |
| `\mathcal{L}` | **R** | fixed | the unit of error L = log b * B = f a (log b)^4 [reserved] | Step 18 worker brief | paper | 2 |
| `\mathcal{O}_E` |  | fixed | the ring of integers of E | s5.defs.field | s5.defs | 37 |
| `\mathcal{O}_\jmath` |  | fixed | the integers of jmath | s5.defs.integral | s5.defs | 2 |
| `\mathcal{O}_w` |  | generic | the ring of integers of E_w | s5.defs.field | s5.defs | 10 |
| `\mathcal{W}` |  | generic | W_{c,e}(g) = prod det(g_v)^{e_v} S_c(g), the Weyl module matrices | s5.defs.forms | s5.defs | 14 |
| `\mathcal{W}_\mathsf{c},e` |  | generic | context: …trices $g=(g_v)_v$, $g_v\in GL_n(R)$, over a commutative ring $R$ let $\mathcal W_{\mathsf c,e}(g)=\prod_v\det(g_v)^{e_v}\cdot S_{\mathsf c}(g)$, w... | s5.defs.forms | s5.defs | 21 |
| `\mathcal{W}_f` |  | generic | context: …rational vectors of $V$ to those of that space); and the finite part $\mathcal W_f(V)$ is the span of the translates of $e_V$ under the finite Heis... | s4.data.c0 | s4.data | 6 |
| `\mathcal{W}_f` |  | generic | context: …*The finite part and the vacuum datum.* The *finite part* $\mathcal W_f$ of $\mathcal S$ is the span of the vectors $\mathrm{FH}(x)\mathrm{vac… | s5.defs.theta.datum.defs | s5.defs | 6 |
| `\mathfrak{J}_\vartheta` |  | fixed | the algebraic form of the last stage | s5.defs.theta | s5.defs | 8 |
| `\mathfrak{m}` |  | fixed | context: ….* For $0\le j<m$: $\Upsilon_j=\mathrm{fn}_j\otimes \mathrm{vac}$ for $\mathfrak m=\mathfrak m_\vartheta$ (a modulus: [[the level ideals are moduli... | s5.defs.theta.datum.defs | s5.defs | 16 |
| `\mathfrak{m}_\vartheta` |  | fixed | the modulus of the twist | s5.defs.theta | s5.defs | 10 |
| `\mathfrak{s}` | **R** | fixed | elements of the finite group G | s5.defs.chosen | s5.defs | 3 |
| `\mathfrak{s}` | **R** | fixed | elements of the finite group G (sans G) [reserved] | Step 18 worker brief | paper | 3 |
| `\mathfrak{u}` |  | fixed | the splitting character restricted to U(1)(A) | s5.defs.twist | s5.defs | 18 |
| `\mathrm{cn}` |  | fixed | context: ….** *Let $n,n'$ be finite index sets, $\mathrm{Tp}$ a finite set, and $\mathrm{cn}=(\mathrm{cn}_\tau)_{\tau\in\mathrm{Tp}}$ a family of functions $... | s5.shared.sumdiagramweighteqboxes | s5 | 1 |
| `\mathrm{covol}` |  | fixed | the covolume covol_sigma | s5.defs | s5.defs | 3 |
| `\mathrm{cp}` |  | fixed | context: …ver $\mathrm{sg}(i)\ne\mathrm{sg}(i')$. The *centered parameters* are $\mathrm{cp}(r)=\mathrm{pr}(r)-2\mathrm g_1+\#\mathrm{Cl}$ and, for the swap,... | s5.defs.theta.datum.defs | s5.defs | 1 |
| `\mathrm{cp}'` |  | fixed | context: …{cp}(r)=\mathrm{pr}(r)-2\mathrm g_1+\#\mathrm{Cl}$ and, for the swap, $\mathrm{cp}'(c)=\mathrm{pr}'(c)-2\mathrm g_2+\#\mathrm{Rw}$. A row $r$ and a... | s5.defs.theta.datum.defs | s5.defs | 1 |
| `\mathrm{fin}` |  | fixed | context: …- *Finite Heisenberg operators.* For $y\in\mathbb A_f(E)^I$, $\mathrm{fin}(y)=\mathrm{sc}(y)\,\varrho_V([y])$; $\mathcal W_f(V)$ is the span of the... | s4.data.c0.inner | s4.data | 2 |
| `\mathrm{gauge}` |  | fixed | the gauge of a vector | s5.defs.integral | s5.defs | 5 |
| `\mathrm{gauge}_\jmath` |  | fixed | context: …$$\mathrm{gauge}_\jmath(g,\xi)=\max_{b\in I}\Bigl\|\Bigl(\mathcal W_{\mathsf c,e}\bigl((\hat\varepsilon_\tau((g^{-1})_{w_\tau}))_\tau\bigr)\,\jmath... | s5.defs.integral | s5.defs | 11 |
| `\mathrm{Gm}` |  | fixed | context: …rm{Gm}$ over $\mathbb A_f$ is *unimodular over $\hat{\mathcal O}$* if $\mathrm{Gm}^{\mathsf H}=\mathrm{Gm}$ and $\mathrm{Gm}\in GL_{Y_j}(\hat{\math... | s5.defs.theta.spaces.defs | s5.defs | 1 |
| `\mathrm{gp}` |  | fixed | context: …l_\tau:n\to\mathbb Z$. Assume (hc) for every $\tau$, $l_\tau$ has gap $\mathrm{gp}$ for the signs $s$ (as in (a) of [[the definitions of the system... | s5.shared.existsishcparamofle | s5 | 9 |
| `\mathrm{Gr}_j` |  | fixed | context: …*Graded Gram matrix.* $\mathrm{Gr}_j$ has entry $1$ at $(p,p)$ for $p\in X_j$; at a pair of string indices… | s5.defs.theta.spaces.defs | s5.defs | 1 |
| `\mathrm{gw}` |  | fixed | context: …nitions of the grids\|s5.C.vol.rows.crude.grid.lib]], with the weights $\mathrm{gw}(1,j,Y_j)=\lfloor\#Y_j/2\rfloor-w_{j+1}$ and $\mathrm{gw}(1,j,Y_... | s5.defs.theta | s5.defs | 5 |
| `\mathrm{lab}_j` |  | generic | context: …*Signs and parameters of $Y_j$.* For $i\in Y_j$ with $\mathrm{lab}_j(i)=a\in\{0,\dots,r-1\}$: the sign $s_j(i)$ is $-1$ if $a-k-j\ge0$ and $a-k-j$ ... | s5.defs.weights | s5.defs | 2 |
| `\mathrm{LF}` |  | generic | the level forms LF(P, H, chi; c, e) | s5.defs.forms | s5.defs | 2 |
| `\mathrm{lift}` |  | generic | the fixed lift of residues lift(s) in K_0 | s5.defs.unitary | s5.defs | 3 |
| `\mathrm{Nn}` |  | fixed | context: …$ a family of functions $\mathrm{cn}_\tau:\mathbb N\to\mathbb N$. Put $\mathrm{Nn}=\#n$ and $\mathrm{Nn}'=\#n'$, and for $\tau\in\mathrm{Tp}$ and $... | s5.shared.sumdiagramweighteqboxes | s5 | 6 |
| `\mathrm{num}` |  | generic | the numbering num: R -> {0..r-1} | s5.defs.weights | s5.defs | 3 |
| `\mathrm{per}` |  | fixed | context: …_0/u_0$, $r_0=\sqrt{2\pi/\sqrt d}>0$ (so $\|r_0\|^2=2\pi/\sqrt d$), and $\mathrm{per}=s_1r_0/\Omega_0$, the scale of the derivatives of the stateme... | s4.data.c0.scale | s4.data | 2 |
| `\mathrm{Po}` |  | fixed | context: …*Joint harmonics.* $\mathrm{Po}$ is a *joint harmonic* for a Fock pair and $(\mathrm{pr},\mathrm{pr}')… | s5.defs.theta.datum.defs | s5.defs | 4 |
| `\mathrm{rk}` |  | fixed | context: …mathrm{pr}$ on $\mathrm{Rw}$ with signs $\mathrm{sg}_\mathrm{Rw}$ let $\mathrm{rk}^{\mathrm{all}}(i)=\#\{i':\mathrm{pr}(i')<\mathrm{pr}(i)\}-\#\{i'... | s5.defs.theta.datum.defs | s5.defs | 1 |
| `\mathrm{sc}` |  | fixed | context: …\mathbb A_f(E)^I$, $\langle y\|x\rangle=\sum_{i\in I}\bar y_ix_i$, and $\mathrm{sc}(y)=\mathrm e_f\bigl(c_0\cdot\tfrac12\langle y\|y\rangle\bigr)$.… | s4.data.c0.inner | s4.data | 2 |
| `\mathrm{sgn}` |  | fixed | context: …scr Z}(z)$ for $l\in\mathrm{Lat}(\mathscr Z)$, $z\in\mathbb C$, where $\mathrm{sgn}(l)=1$ if $l/2\in\mathrm{Lat}(\mathscr Z)$ and $\mathrm{sgn}(l)=... | s4.data.c0.cm | s4.data | 1 |
| `\mathrm{std}` |  | fixed | context: …athrm g_2,\mathrm g_1)$, with the same variables. The *standard pair* $\mathrm{std}(\mathrm{sg}_\mathrm{Rw},\mathrm{sg}_\mathrm{Cl};\mathrm g,\math... | s5.defs.theta.datum.defs | s5.defs | 1 |
| `\mathrm{TK}` |  | fixed | context: …**Lemma (lifts of forms commute with right translation).** *Let $\mathrm{TK}=(\omega,\theta)$ be a theta kernel for hermitian spaces with a point $... | s5.shared.formrepformlift | s5 | 6 |
| `\mathrm{TK}` |  | fixed | context: …on of a lift, for a translated datum proportional to another).** *Let $\mathrm{TK}=(\omega,\theta)$, $S$, $S'$, $X_\circ$, $e$, $e'$, the arrow $\P... | s5.C.shared.formrepformliftofeqsmul | s5.C | 6 |
| `\mathrm{tops}` |  | fixed | the tops: infinite places tau with cl_{N_0}(tau) = 1 | s4.data | s4.data | 3 |
| `\mathrm{vac}` |  | fixed | context: …nents $x_{i,w}$ at the infinite places $w$ and finite part $x_{i,f}$: $\mathrm{vac}(x)=\exp\bigl(-\sum_i\sum_w\pi\operatorname{Im}(\Phi_w(\jmath))\... | s4.data.c0.inner | s4.data | 1 |
| `\mathrm{vac}` |  | fixed | context: …mathrm{FH}(x)\mathrm{vac}$, over the finite adelic vectors $x$, where $\mathrm{vac}$ is the vacuum and $\mathrm{FH}(x)=\psi_f\bigl(\tfrac12c_0\jmat... | s5.defs.theta.datum.defs | s5.defs | 1 |
| `\mathrm{wt}` |  | fixed | context: …nd $l'=(l'_\tau)_\tau$, $l'_\tau:n'\to\mathbb Z$, and integer weights $\mathrm{wt}=(\mathrm{wt}_\tau)_\tau$, $\mathrm{wt}'=(\mathrm{wt}'_\tau)_\tau... | s5.defs.theta.datum.defs | s5.defs | 6 |
| `\mathrm{wt}'` |  | fixed | context: …mathbb Z$, and integer weights $\mathrm{wt}=(\mathrm{wt}_\tau)_\tau$, $\mathrm{wt}'=(\mathrm{wt}'_\tau)_\tau$, the parameters $l,l'$ *correspond* f... | s5.defs.theta.datum.defs | s5.defs | 3 |
| `\mathsf{c}` |  | fixed | the column weight c_tau(h) | s5.defs.weights | s5.defs | 48 |
| `\mathsf{c}` |  | fixed | context: …i}$ and $n'=(n'_\tau)_{\tau\in\Phi}$ families of finite row sets, and $\mathsf c=(\mathsf c_\tau(h))_{\tau\in\Phi,\,h\in\mathbb N}$ natural numbers... | s5.shared.refl | s5 | 48 |
| `\mathsf{c}'` |  | fixed | c'(h), the auxiliary column weight of the last stage | s5.defs.weights | s5.defs | 6 |
| `\mathsf{e}` |  | fixed | context: …in the sense of [[the coefficient lemma\|s5.A.projsize.coef]]: writing $\mathsf e(\mathfrak t)$ for the coefficient of $\mathfrak t\in\mathsf J$ in... | s5.shared.ischar | s5 | 1 |
| `\mathsf{f}` |  | generic | the indices f_1..f_varrho, f*_1..f*_varrho of R | s5.defs.weights | s5.defs | 5 |
| `\mathsf{G}` |  | fixed | the finite group G = prod_{x in C} GL_R(k_{w_x}) | s5.defs.chosen | s5.defs | 4 |
| `\mathsf{h}` |  | fixed | h = 2 h_2 | s5.defs.weights | s5.defs | 7 |
| `\mathsf{R}` |  | fixed | the index set of r elements | s5.defs.weights | s5.defs | 10 |
| `\mathsf{U}` |  | fixed | the cost of one direction | s5.defs | s5.defs | 4 |
| `\mu` |  | generic | automorphic characters of U(1) (mu_vartheta, mu^flat, mu^omega, mu^0_j) | s5.defs.twist | s5.defs | 11 |
| `\nu` |  | generic | nu_j the characters of the lifts | s5.defs.twist | s5.defs | 4 |
| `\nu_j` |  | fixed | nu_j(vartheta) = mu^0_j mu_vartheta^j, the character of lift j | s5.defs.twist | s5.defs | 2 |
| `\omega` |  | generic | the residue characters omega_w (s5.pair.defs: a weight omega) | s5.defs.chosen | s5.defs | 26 |
| `\omega_w` |  | fixed | omega_w = T_w^{M_omega} (1 off the chosen places) | s5.defs.chosen | s5.defs | 1 |
| `\Phi` |  | generic | the group of infinite places of E; Phi_v the CM type embeddings (s5.defs.field) | s4.data | s4.data | 11 |
| `\Phi` |  | generic | context: …3. there is a meromorphic function $\Phi$ on $\mathbb C$ with $\Phi(s)=\int_0^\infty \mathcal E(v)e^{(1-s)v}\,dv$ for $\operatorname{Re}s>2$;… | def.polar | shared | 11 |
| `\Phi_v` |  | generic | the fixed complex embedding of E inducing the infinite place v (CM type) | s5.defs.field | s5.defs | 8 |
| `\phi` |  | generic | phi = cl_{2^{eta+1}} (three-term condition) | s4.data | s4.data | 17 |
| `\pi` |  | generic | the action pi of G on principal forms | s5.defs.chosen | s5.defs | 7 |
| `\pi_G` |  | fixed | algebraic integer of K with pi_G conj(pi_G) = g_0 g_1 (Section 5: pi_g) | s4.data | s4.data | 1 |
| `\pi_N` |  | fixed | pi_N in O_E with pi_N conj(pi_N) = N | s5.defs.level | s5.defs | 1 |
| `\pi_g` |  | fixed | pi_g in O_K with pi_g conj(pi_g) = g_0 g_1 | s5.defs.chosen | s5.defs | 5 |
| `\psi` |  | generic | the tame part psi = (psi_w)_w of a character | s5.defs.twist | s5.defs | 13 |
| `\psi_f` |  | generic | context: …y_i$ in the commutative ring $\mathbb A_f(E)$, the character value is $\psi_f(\jmath\alpha\bar\alpha\,c_0\tfrac12\langle y\|y\rangle)=\mathrm{sc}(y... | s4.data.c0.inner | s4.data | 2 |
| `\psi_w` |  | generic | context: …ers $\psi_w$ of $k_w$, $\mu$ has *weight $e$ and tame part $\psi$* if $\psi_w=1$ for all but finitely many $w$ and $\mu(u)=\prod_vu_v^{e(v)}\prod_w... | s5.defs.twist | s5.defs | 3 |
| `\rho` |  | generic | right translation (rho(k)F)(g) = F(g(1,k)) | s5.defs.forms | s5.defs | 10 |
| `\sigma` |  | generic | an infinite place of E (sigma, tau, rho thick places); Aut C in Section 5 | s4.data | s4.data | 20 |
| `\tau` |  | generic | an infinite place of E (a top) | s4.data | s4.data | 42 |
| `\Theta_\vartheta` |  | fixed | the composite of the chain of theta lifts twisted by vartheta | s5.defs | s5.defs | 4 |
| `\varepsilon_\tau` |  | fixed | epsilon_tau: E -> C_l, x -> jmath(Phi_tau(bar x)) | s5.defs.integral | s5.defs | 4 |
| `\varphi` |  | generic | an algebraic form phi: G_f -> C^I | s5.defs.forms | s5.defs | 15 |
| `\varrho` |  | fixed | varrho = floor(m/2) - 1 (truncated) | s5.defs.weights | s5.defs | 2 |
| `\varsigma` |  | generic | the row parameter varsigma_tau(a) | s5.defs.weights | s5.defs | 3 |
| `\varsigma_\tau` |  | generic | context: …-j\ge0$ and $a-k-j$ is even, and $+1$ otherwise; the row parameter is $\varsigma_\tau(a)=\lfloor k/2\rfloor-1-a$ if $a+1<k$ and $\varsigma_\tau(a)=... | s5.defs.weights | s5.defs | 3 |
| `\vartheta` |  | generic | an m-fold twist (tame character) | s5.defs | s5.defs | 78 |
| `\xi` | **R** | fixed | Dirichlet characters [reserved] | Step 18 worker brief | paper | 7 |
| `\zeta` |  | generic | context: …ta\ge0$ be an integer, with $N_1=3^{c'}2^{\eta}N_0$, $E=K(\zeta)$ and $\zeta=\zeta_{N_1}$ formed from it as in [[the places as a group\|s4.remeq.id... | s5.shared.differentgeneral | s5 | 1 |
| `A` |  | generic | context: …- *Area and hermitian form.* $A(\mathscr Z)=\|\operatorname{Im}(\bar o_1o_2)\|>0$, and $H(l,z)=\frac{\pi}{A(\mathscr Z)}\,z\,\bar l$ for $l,z\in\ma... | s4.data.c0.cm | s4.data | 18 |
| `A_g` |  | fixed | context: …*Graded lattice basis.* Let $A_g$ be the finite idele $\alpha/\pi_g$ of the statement (with $\pi_g$ the… | s5.defs.theta.spaces.defs | s5.defs | 1 |
| `a` |  | fixed | the least multiple of N_1 that is >= xb | s4.data | s4.data | 55 |
| `a` |  | generic | context: …c\in \mathrm{Cl}}A_{ac}B_{bc}+\mathrm g_1[a=b]$, $[a=b]$ being $1$ if $a=b$ and $0$ otherwise, with $\mathrm s_{ab}=1$ if $\mathrm{sg}_\mathrm{Rw… | s5.defs.theta.datum.defs | s5.defs | 55 |
| `a'_j` |  | fixed | context: …t $a_j=\nu_{j+1}(\vartheta)\,\mathfrak u^{\lfloor\#Y_j/2\rfloor}$ and $a'_j=\nu_{j+1}(\vartheta)\,\mathfrak u^{\lfloor\#Y_{j+1}/2\rfloor}$. The *th... | s5.defs.theta | s5.defs | 1 |
| `a_1` |  | fixed | context: …r), and two complex numbers $\mathrm{tq}=\mathrm{tq}(\mathscr Z)$ and $a_1=a_1(\mathscr Z)$, such that, with $\wp$ the Weierstrass function and $g_... | s4.data.c0.cm | s4.data | 2 |
| `a_j` |  | fixed | a_j = nu_{j+1}(vartheta) u^{floor(#Y_j/2)} | s5.defs.theta | s5.defs | 1 |
| `b` |  | fixed | the scale b = e^{log b} of the admissible data | s4.data | s4.data | 55 |
| `b` |  | generic | context: …string indices $(b,c)$ the entry $1$ if $c=b'$ and $b\ne c$, $-N$ if $b=c=b'$, and $0$ otherwise; and $0$ between $X_j$ and the string.… | s5.defs.theta.spaces.defs | s5.defs | 55 |
| `b'` |  | fixed | context: …j=r+jt=\#Y_j$). Indices of $Y_j$ are written through $\mathrm{ix}_j$; $b'=\mathsf l_j-1-b$ for a string index $b$.… | s5.defs.theta.spaces.defs | s5.defs | 6 |
| `b_1` |  | fixed | the least multiple of N_1 that is >= a/x | s5.defs | s5.defs | 14 |
| `b_2` |  | fixed | the least multiple of N_1 that is >= a/x_1 | s5.defs | s5.defs | 2 |
| `C` |  | fixed | the set of chosen places (i, w) | s5.defs.chosen | s5.defs | 29 |
| `C_0` |  | fixed | the constant of the jets (s4.data.c0) | s4.data | s4.data | 1 |
| `c` |  | fixed | the constant c = C_0 + (2d+6) + N_0 + \|c_CS\| + ... ; in Section 5 also labels c, c_x and column letters | s4.data | s4.data | 42 |
| `c` |  | generic | context: …for $p\in X_j$; at a pair of string indices $(b,c)$ the entry $1$ if $c=b'$ and $b\ne c$, $-N$ if $b=c=b'$, and $0$ otherwise; and $0$ between $X… | s5.defs.theta.spaces.defs | s5.defs | 42 |
| `c'` |  | fixed | c' = floor(log_3 eta) + 5 | s4.data | s4.data | 9 |
| `c_x` |  | fixed | the labels of a good family (c_x)_{x in C} | s5.defs.chosen | s5.defs | 1 |
| `D` | **R** | fixed | the dimension of the space of rows | s5.defs | s5.defs | 8 |
| `D` | **R** | fixed | the dimension of the space of rows [reserved] | Step 18 worker brief | paper | 8 |
| `d` |  | fixed | the fixed prime d = 7 mod 8 (parameter) | def.lambda | shared | 53 |
| `E` |  | fixed | the field E = K(zeta_{N_1}) | s4.data | s4.data | 68 |
| `E` |  | generic | context: …**The field and its places.** $E=K(\zeta_{N_1})$ is the field of the [[admissible data\|s4.data]]; it is a CM field, an… | s5.defs.field | s5.defs | 68 |
| `E` |  | generic | context: …nent).** *Let $\eta\ge0$ be an integer, with $N_1=3^{c'}2^{\eta}N_0$, $E=K(\zeta)$ and $\zeta=\zeta_{N_1}$ formed from it as in [[the places as a g... | s5.shared.differentgeneral | s5 | 68 |
| `E_w` |  | generic | the completion of E at w | s5.defs.field | s5.defs | 2 |
| `e` |  | generic | e_j the determinant exponents; e a weight exponent (c, e); e_c label idempotents; e_V vacua | s5.defs.weights | s5.defs | 87 |
| `e` |  | generic | context: …ts $0$ and finite part $(\alpha y_i)_i$, so the exponential factor is $e^0=1$, the condition reads $y_i\in\widehat{\mathcal O}_E$ for every $i$, an… | s4.data.c0.inner | s4.data | 87 |
| `e'` |  | generic | context: …he pair theta kernel\|s5.C.vol.rows.crude.grid.lib.hom]]); let $e$ and $e'$ be functions on $G_\infty(s)$ and $G_\infty(s')$, and $\Phi_\star\in… | s5.shared.formrepformlift | s5 | 20 |
| `e_c_x` |  | generic | context: …where $e_{c_x}(\mathfrak s_x)$ is the coefficient of $\mathfrak s_x$ in $e_{c_x}$.… | s5.defs.chosen | s5.defs | 1 |
| `e_l` |  | generic | the discrete-series kernel product e_l | s5.defs.forms | s5.defs | 5 |
| `F` |  | generic | an automorphic form F: G -> C (generic letter for forms) | s5.defs.forms | s5.defs | 40 |
| `F` |  | generic | context: …_{N_1}$ its derivative, $\mathrm{dv}=\mathrm{cyc}'_{N_1}(\zeta)$, and $F=\mathbb Q(\zeta)\subseteq E$. Then:*… | s5.shared.differentgeneral | s5 | 40 |
| `F` |  | generic | context: …* *Let $H\in\mathbb C$ be nonzero and algebraic over $\mathbb Q$, let $F=\mathbb Q(H)\subseteq\mathbb C$, $n=[F:\mathbb Q]$, and $N=N_{F/\mathbb Q}... | s5.C.ht.emb | s5.C | 40 |
| `F_\varphi` |  | fixed | context: …iagram $\mathsf c_v$ in row $p$). For an algebraic form $\varphi$ put $F_\varphi(g)=(v^+)^*\,W\,\mathcal W_{\mathsf c,e}\bigl((\overline{(g_\infty^... | s5.defs.forms | s5.defs | 5 |
| `f` |  | fixed | the number of infinite places of E | s4.data | s4.data | 72 |
| `G` |  | fixed | G(s) = G_infty(s) x G_f; G = G(s) in s5.defs.forms | s5.defs.unitary | s5.defs | 67 |
| `G_\infty` |  | fixed | G_infty(s), the archimedean unitary group | s5.defs.unitary | s5.defs | 22 |
| `G_f` |  | fixed | G_f = U(1)(A_f), the finite unitary group | s5.defs.unitary | s5.defs | 51 |
| `g` |  | fixed | g = g_0 g_1 (the level of the rows) | s5.defs | s5.defs | 79 |
| `g_0` |  | fixed | the prime g_0 of the data | s4.data | s4.data | 7 |
| `g_1` |  | fixed | the prime g_1 of the data | s4.data | s4.data | 7 |
| `g_i` |  | fixed | the primes g_0, g_1 of the data | s4.data | s4.data | 6 |
| `g_x` |  | generic | context: …C\sqcup Q}GL_{Y_m}(k_{w_x})$ is the subgroup of families $(g_x)$ with $g_x=1$ for $x\in C$ and $g_x$ block upper triangular for the blocks $0,1,\do… | s5.defs.theta | s5.defs | 1 |
| `H` |  | generic | a subgroup H of prod GL_n(k_w) cutting out a level; H_vartheta the level of the last stage | s5.defs.forms | s5.defs | 9 |
| `H` |  | generic | context: …mitian form.* $A(\mathscr Z)=\|\operatorname{Im}(\bar o_1o_2)\|>0$, and $H(l,z)=\frac{\pi}{A(\mathscr Z)}\,z\,\bar l$ for $l,z\in\mathbb C$.… | s4.data.c0.cm | s4.data | 9 |
| `H_\vartheta` |  | fixed | the level of the last stage | s5.defs.theta | s5.defs | 9 |
| `h` |  | generic | context: …nite place $\tau$ and $h\in\mathbb N$, $\mathsf c_\tau(h)$ is: $a$ if $h=1$ and $\tau$ is a top, $0$ if $h=1$ and $\tau$ is not a top; otherwise… | s5.defs.weights | s5.defs | 48 |
| `h_2` |  | fixed | h_2 = r^8 | s5.defs | s5.defs | 7 |
| `h_main` |  | fixed | the main amount h_main = m k U | s5.defs | s5.defs | 1 |
| `I` |  | generic | I = I(n, c), the Weyl indices | s5.defs.forms | s5.defs | 45 |
| `I_n` |  | generic | the standard definite space | s5.defs.unitary | s5.defs | 33 |
| `i` |  | generic | context: …10. *congruence:* $g_i\equiv1\pmod{N_1d}$ for $i=0,1$;… | s4.data | s4.data | 79 |
| `J_j` |  | fixed | the principal level on Y_j at P_vartheta | s5.defs.theta | s5.defs | 2 |
| `j` |  | generic | context: …r cases. The *determinant exponent* of stage $j$ is $e_j(\tau)=0$ for $j=0$ and $e_j(\tau)=\lfloor n_{j-1}/2\rfloor-w_j(\tau)\in\mathbb Z$ for $j… | s5.defs.weights | s5.defs | 89 |
| `K` |  | fixed | the field K = Q(sqrt(-d)); in Section 5 also K_0, K(w,H), K_col for levels | def.lambda | shared | 46 |
| `K` |  | generic | context: …group $H\subseteq\prod_iGL_n(k_{w_i})$, the *level cut out by $H$* is $K(w,H)=\{\mathsf k\in K_0:(\mathrm{red}_{w_i}\mathsf k)_i\in H\}$; for $H=\{... | s5.defs.unitary | s5.defs | 46 |
| `K'` |  | fixed | context: …thsf q\mathsf u\in K'\}$, and let the* class sum *of $\mathrm{fn}$ at $K'$ be*… | s5.shared.classintegraleqofle | s5 | 2 |
| `K_0` |  | fixed | K_0 = G_f cap GL_n(O-hat) | s5.defs.unitary | s5.defs | 35 |
| `k` | **R** | fixed | the rank k = r + 1 - m | s4.data | s4.data | 28 |
| `k` | **R** | generic | context: …tegers and weights of the data.** For [[admissible data\|s4.data]] put $k=r+1-m$, $t=5r$, $h_2=r^8$, $\mathsf h=2h_2$, $n_j=k+j(t+1)$, $\varrho=\lf... | s5.defs.weights | s5.defs | 28 |
| `k` | **R** | fixed | the rank k = r + 1 - m [reserved] | Step 18 worker brief | paper | 28 |
| `k_w` |  | generic | the residue field O_w / w | s5.defs.field | s5.defs | 11 |
| `L_j` |  | fixed | lift j: L_{j+1}(F) = [K_0 : J_j] Lambda_j(F) | s5.defs.theta | s5.defs | 1 |
| `l` |  | fixed | a type family l = (l_v)_v of functions l_v: n -> Z (also the block index of chi_vartheta) | s5.defs.forms | s5.defs | 42 |
| `l` |  | generic | context: …$\mathrm{ew}:\mathrm{Tp}\to\mathbb Z$, $\mathrm{gp}\in\mathbb R$, and $l=(l_\tau)_{\tau\in\mathrm{Tp}}$ functions $l_\tau:n\to\mathbb Z$. Assume (h... | s5.shared.existsishcparamofle | s5 | 42 |
| `l` |  | generic | context: …ows $n_\tau=n$ at every $\tau\in\Phi$, with complex coefficients. Let $l=(l_\tau)_{\tau\in\Phi}$ be any family of functions $l_\tau:n\to\mathbb Z$,... | s5.C.shared.starhighestvector | s5.C | 42 |
| `l'` |  | fixed | context: …, signs $t$), families $l=(l_\tau)_\tau$, $l_\tau:n\to\mathbb Z$, and $l'=(l'_\tau)_\tau$, $l'_\tau:n'\to\mathbb Z$, and integer weights $\mathrm{w... | s5.defs.theta.datum.defs | s5.defs | 6 |
| `l_v` |  | fixed | context: …njective, and for each $i\in n$ there is $p\in\{0,\dots,\#n-1\}$ with $l_v(i)=2(e_v+\lambda_v(p))+\#n-1-2p$, $\lambda_v(p)$ the weight of the diagr... | s5.defs.forms | s5.defs | 3 |
| `m` |  | fixed | the number of theta lifts, m = 2^{j+1}, sqrt x <= m <= 2 sqrt x | s4.data | s4.data | 108 |
| `m` |  | generic | context: …A *twist* is a tame character with $\psi_w\ne1$ for all $w\in Q$; an *$m$-fold twist* is a twist with $\psi_w^n\ne1$ for all $w\in Q$ and all $… | s5.defs.twist | s5.defs | 108 |
| `N` |  | fixed | the level prime N (N = 1 mod M_omega^2, lambda <= log N <= lambda + sqrt(log b)) | s5.defs.level | s5.defs | 14 |
| `N` |  | generic | context: …bb Q$, let $F=\mathbb Q(H)\subseteq\mathbb C$, $n=[F:\mathbb Q]$, and $N=N_{F/\mathbb Q}(H)\in\mathbb Q$ the norm of $H$ from $F$ to $\mathbb Q$. L... | s5.C.ht.emb | s5.C | 14 |
| `N_0` |  | fixed | the parameter N_0 (Theorem 3.1) | s4.data | s4.data | 4 |
| `N_1` |  | fixed | N_1 = 3^{c'} 2^eta N_0 | s4.data | s4.data | 6 |
| `n` |  | generic | context: …da(n)$. Concretely, for $n\equiv1$ mod $M$: $\lambda_M(n)=2\log p$ if $n=p^j$ with $(p/d)=-1$ and $j$ odd; $\lambda_M(n)=\log d$ if $n$ is a power… | def.lambda | shared | 104 |
| `n` |  | generic | context: …$V$ be a standard hermitian space over $E$ with basis indexed by $I$, $n=\#I$, and $\mathcal S(V)$, $e_V$, $\varrho_V$, $\theta_V$, $[\,\cdot\,]$,… | s4.data.c0.inner | s4.data | 104 |
| `n` |  | generic | context: …**Hermitian spaces and unitary groups.** Let $n$ be a finite index set. For a commutative ring $R$ with involution and… | s5.defs.unitary | s5.defs | 104 |
| `n` |  | generic | context: …ter with a lower bound comes from a weight).** *Let $\mathrm{Tp}$ and $n$ be finite index sets, $\mathrm{Nn}=\#n$, $s:n\to\{\pm1\}$ signs, $\ma… | s5.shared.existsishcparamofle | s5 | 104 |
| `n` |  | generic | context: …d algebraic over $\mathbb Q$, let $F=\mathbb Q(H)\subseteq\mathbb C$, $n=[F:\mathbb Q]$, and $N=N_{F/\mathbb Q}(H)\in\mathbb Q$ the norm of $H$ fro... | s5.C.ht.emb | s5.C | 104 |
| `n'` |  | fixed | context: …are reflexive.** *Let $\Phi$ be a set, $n=(n_\tau)_{\tau\in\Phi}$ and $n'=(n'_\tau)_{\tau\in\Phi}$ families of finite row sets, and $\mathsf c=(\ma... | s5.shared.refl | s5 | 24 |
| `P` |  | generic | a system of places P | s5.defs.forms | s5.defs | 19 |
| `P_\vartheta` |  | fixed | the system of places of the twist | s5.defs.theta | s5.defs | 10 |
| `p` |  | generic | p_j the stage types (also primes p, pairs p of s5.C.tw.fit) | s5.defs.weights | s5.defs | 41 |
| `p` |  | generic | context: …e $p\mid N_0$, as $2$ and $3$ divide $18480$, which divides $N_0$; if $p=2$, $p\mid N_0/8$ as $N_0/8$ is even, and if $p$ is odd, $p\mid N_0=8\cd… | s4.data | s4.data | 41 |
| `Q` |  | generic | the finite set of places of a tame character | s5.defs.twist | s5.defs | 27 |
| `q` |  | generic | context: …ng index $b$ and $q\in X_j$, $\mathrm{scl}_j(\bar\pi_N\pi_N)^{-1}$ if $q=\ast$ and $b=b'$ (only when $\mathsf l_j$ is odd), and $0$ otherwise; for s… | s5.defs.theta.spaces.defs | s5.defs | 17 |
| `q_w` |  | generic | the absolute norm #k_w of the finite place w | s5.defs.field | s5.defs | 9 |
| `R` |  | generic | context: …h $\iota$ exist: apply Lemma [[the extension lemma\|s5.C.ht.ext]] with $R=\mathbb Q$, $f$ the inclusion $\mathbb Q\to\mathbb C$ and $g$ the unique ... | s5.C.ht.def | s5.C | 14 |
| `r` |  | fixed | the rank r of the data, r = 3^{q+1}, x^5 <= r <= 3x^5 | s4.data | s4.data | 52 |
| `S_\mathsf{c}` |  | fixed | context: …{\mathsf c,e}(g)=\prod_v\det(g_v)^{e_v}\cdot S_{\mathsf c}(g)$, where $S_{\mathsf c}(g)$ is the $I\times I$ matrix by which $(g_v)_v$ acts on Weyl'... | s5.defs.forms | s5.defs | 5 |
| `s` |  | generic | context: …operatorname{Re}s>1$, continued to $\mathbb C$ (with a simple pole at $s=1$ when $\chi$ is principal). We write $\tilde L(s,\chi)=L(s,\chi)$ when… | def.L | shared | 31 |
| `s` |  | generic | context: …*From forms to algebraic forms.* Let $V=I_n$ (so $s=1$) and let $l$ be twice a Harish-Chandra parameter of $(\mathsf c,e)$ (… | s5.defs.forms | s5.defs | 31 |
| `s_1` |  | generic | context: …y the library for $\mathscr Z_0$ in [[Chowla–Selberg\|s4.data.c0.cs]]. $s_1=s_0/u_0$, $r_0=\sqrt{2\pi/\sqrt d}>0$ (so $\|r_0\|^2=2\pi/\sqrt d$), an... | s4.data.c0.scale | s4.data | 1 |
| `T` | **R** | fixed | subsets of the finite group G (sans G); T_w the residue characters, T_1..T_j the copies (blocks) of {0..t-1} in Y_j [reserved] | Step 18 worker brief | paper | 1 |
| `t` |  | fixed | t = 5r (block size) | s5.defs.weights | s5.defs | 38 |
| `U` |  | generic | unitary groups U(J), U(k), U(r), U(1); U_n(E) | s5.defs.unitary | s5.defs | 37 |
| `U_n` |  | generic | context: …$, with all signs $+1$; its rational points in $G_f$ are the image of $U_n(E)=\{\digamma\in GL_n(E):\digamma^{\mathsf H}\digamma=1\}$. A space is *... | s5.defs.unitary | s5.defs | 19 |
| `u` |  | generic | the matrix u over the jmath-adic integers of the index | s5.defs | s5.defs | 55 |
| `u_2` |  | generic | context: …ar-ordered ring (Mathlib's StarOrderedRing: $u_1\le u_2$ exactly when $u_2=u_1+\mathrm{nn}$ for some $\mathrm{nn}$ in the additive closure of the e... | s5.C.shared.fockpairingstarselfpos | s5.C | 1 |
| `V` |  | generic | context: …data inner product, the vacuum function and vacuum expansions.** Let $V$ be a standard hermitian space over $E$ with basis indexed by $I$, $n=… | s4.data.c0.inner | s4.data | 39 |
| `V` |  | generic | context: …hermitian space with a point* (of rank $\#n$ and signs $s$) is a pair $V=(J,x)$ with $J\in M_n(E)$ and $x\in GL_n(\mathbb A)$ such that $x^{\mathsf H… | s5.defs.unitary | s5.defs | 39 |
| `v` |  | generic | an infinite place of E | s5.defs.field | s5.defs | 54 |
| `v` |  | generic | context: …- *Finite images.* For a finite set $I$ and $v=(v_i)_{i\in I}\in E^I$, $v^\natural=(\alpha^{-1}v_i)_{i\in I}\in\mathbb A_f(E)^I$.… | s4.data.c0.frames | s4.data | 54 |
| `v_w` |  | generic | context: …E$ the library fixes a uniformizer $\varpi_w\in E_w$: an element with $v_w(\varpi_w)=\exp(-1)$, that is $\mathrm{ord}_w(\varpi_w)=1$ in the notatio... | s5.shared.heckecharatunif | s5 | 1 |
| `W` |  | generic | the Gram matrix W of s5.pair.defs | s5.defs.forms | s5.defs | 34 |
| `w` |  | generic | the nominal weight w(sigma) = a/x or a/x_1; in Section 5 also finite places w | s4.data | s4.data | 58 |
| `w` |  | generic | context: …**The level prime.** Let $w(\sigma)$ be the nominal weight of the [[admissible data\|s4.data]], $g=g_0g_1$,… | s5.defs.level | s5.defs | 58 |
| `w_0` |  | fixed | w_0(sigma) = b_1 + h_2 (thick) or b_2 + h_2 | s5.defs | s5.defs | 1 |
| `w_\tau` |  | fixed | the finite place of E seen by jmath at tau | s5.defs.integral | s5.defs | 4 |
| `w_j` |  | fixed | the weight w_j(sigma) = beta(sigma) + j h + h_2 | s5.defs.weights | s5.defs | 4 |
| `w_x` |  | fixed | the chosen place w of x = (i, w) in C | s5.defs.chosen | s5.defs | 21 |
| `X_0` |  | fixed | the index set {0..k-2} + {*} | s5.defs.weights | s5.defs | 1 |
| `x` |  | fixed | the scale x = e^{log x} of the admissible data | s4.data | s4.data | 80 |
| `x` |  | generic | context: …g_i\in w\}$ (the chosen places above $g_0$ and above $g_1$), and, for $x=(i,w)\in C$, $w_x=w$. Basic facts on $C$ (finite, $f$ places above each $g... | s5.defs.chosen | s5.defs | 80 |
| `x_1` |  | fixed | the scale x_1 = e^{log x_1} of the admissible data | s4.data | s4.data | 4 |
| `Y` |  | generic | Y_j the stage index sets / spaces | s5.defs.weights | s5.defs | 10 |
| `Y_0` |  | fixed | the hermitian space of stage 0 (rows live on it) | s5.defs.chosen | s5.defs | 25 |
| `Y_j` |  | generic | the index set and hermitian space of stage j | s5.defs.weights | s5.defs | 3 |
| `Y_m` |  | generic | context: …m)}_\vartheta(F)=L_m\circ\cdots\circ L_1(F)$, a form of type $p_m$ on $Y_m=I_{Y_m}$, and $\mathfrak J_\vartheta(F)=\varphi_{\Lambda^{(m)}_\vartheta... | s5.defs.theta | s5.defs | 14 |
| `y` |  | generic | context: …A family $y=(y_{\ell,\iota})_{(\ell,\iota)\in\mathbb I}$ of complex numbers has **height at most** $c\in\mathbb R$ if there ar… | s5.C.ht.def | s5.C | 73 |
| `z` |  | generic | the index z of R (s5.defs.columns: z_w the central translations) | s5.defs.weights | s5.defs | 66 |
| `z` |  | generic | context: …e are used: it is multiplicative, $\\|z\\|\ge0$ with $\\|z\\|=0$ only for $z=0$, and $\\|t\\|=\|t\|_\ell$ for $t\in\mathbb Q_\ell$. Let $\mathbb I$... | s5.C.ht.def | s5.C | 66 |

## s5.C.tw (369 symbols)

| symbol | R | tier | meaning | defining node | scope | uses |
|---|---|---|---|---|---|---|
| `\alpha` |  | fixed | context: …composition group of $A$ is the set of $\alpha\in\mathrm{Gal}_E$ with $\alpha(A)=A$; the inertia group of $A$ is the set of $\alpha$ in the decompo... | s5.C.tw.exist.denom.op.ribet.deftri.obj | s5.C.tw | 28 |
| `\boldsymbol{\kappa}_O` |  | fixed | context: …ters and the theta kernel.* $\boldsymbol\phi_O=\mathfrak u^{r_-}$ and $\boldsymbol\kappa_O=\mu_O\,\mathfrak u^{\lfloor n'/2\rfloor}$ ($\mathfrak u$... | s5.C.tw.exist.lifts.adj.def | s5.C.tw | 11 |
| `\boldsymbol{\phi}_O` |  | fixed | context: …- *Characters and the theta kernel.* $\boldsymbol\phi_O=\mathfrak u^{r_-}$ and $\boldsymbol\kappa_O=\mu_O\,\mathfrak u^{\lfloor n'/2\rfloor}$ ($… | s5.C.tw.exist.lifts.adj.def | s5.C.tw | 11 |
| `\chi` |  | generic | context: …lo the maximal ideal at every $w\in Q'\setminus(T'\cup\bar T')$, with $\chi(\mathrm{Art}(x))=\eta(x/\bar x)$ for all finite ideles $x$. It is an *a... | s5.C.tw.exist.twist.defs | s5.C.tw | 15 |
| `\chi_O` |  | generic | context: …rows and columns in $\mathrm{inc}$ is invertible at twist places, and $\chi_O(h)=\prod_{x\in Q_O}\psi^O_{w_x}(\det h_x^{00})^{-1}$. $K(O)=K(w,H_O)$... | s5.C.tw.exist.lifts.adj.def | s5.C.tw | 10 |
| `\ell` |  | generic | context: …g $E$, with its profinite topology. For a finite index set $n_R$, an *$\ell$-adic representation with index set $n_R$* is a group homomorphism $R:… | s5.C.tw.exist.rowgood.def | s5.C.tw | 66 |
| `\Gamma'` |  | fixed | context: …$\mathbb Q_p$, with its Krull topology (Mathlib, krullTopology). Let $\Gamma'$ be a group. A *structure of group over $G_p$* on $\Gamma'$ consists o… | s5.C.tw.exist.rowone.col.char.shared.overgptogp | s5.C.tw | 5 |
| `\jmath_\iota` |  | fixed | context: …a subspace, $\beta\in\mathbb R$, and $(\ell,\iota)\in\mathbb I$; let $\jmath_\iota:\mathbb C\to\mathbb C_\ell$ be $\iota$ followed by the inclusion... | s5.C.tw.fit | s5.C.tw | 5 |
| `\Lambda` |  | generic | context: …up of $E$ with coefficients $(\mathcal O/l^n)(-e)$ is this module for $\Lambda=\mathcal O$, and its length is its length as an $\mathcal O$-module.… | s5.C.tw.exist.budget.sha.shared.shaodd | s5.C.tw | 18 |
| `\mathbf{e}` | **R** | fixed | context: …vartheta)$, the formula of [[the chosen places\|s5.defs.chosen]] reads $\mathbf e^{\mathrm{good}}=\sum_ce_c$ over the good families $c$. For $O=O_p... | s5.C.tw.exist.apt.def | s5.C.tw | 13 |
| `\mathcal{O}` |  | fixed | context: …*Balanced lattices.* Let $\mathcal O$ be a coefficient ring, $S'$ a finite set of finite places, $u:\mathrm… | s5.C.tw.exist.twist.defs | s5.C.tw | 42 |
| `\mathcal{O}'` |  | fixed | context: …- *Trace ideals.* Let $\mathcal O'\to L'$ be commutative rings, $Y'$ a set, $\mathcal K$ a finite set, $\mathca… | s5.C.tw.exist.denom.op.ribet.defs | s5.C.tw | 4 |
| `\mathfrak{g}` |  | fixed | context: …every $x$. For $\mathfrak g\in\mathrm{Gal}(\overline{\mathbb Q}/E)$, $\mathfrak g^c=c\,\mathfrak g\,c\in\mathrm{Gal}(\overline{\mathbb Q}/E)$.… | s5.C.tw.exist.budget.sha.shared.shaodd | s5.C.tw | 12 |
| `\mathfrak{m}` |  | fixed | context: …- (D2) *Lift.* A *modulus* $\mathfrak m$, its set of places $\mathrm{pl}(\mathfrak m)$ and its reduction $\mat… | s5.C.tw.exist.lifts.adj.def.lib | s5.C.tw | 6 |
| `\mathfrak{n}_x` |  | fixed | context: …*Twisted labels.* For $x\in C_O$ let $\mathfrak n_x=\mathrm{nm}\bigl((\psi^O_{w_x})^{-1}\bigr)\in k_{w_x}^\times$. For $c_x=\sum_{i=0}^nc_{x,i}X^i$... | s5.C.tw.exist.apt.def | s5.C.tw | 2 |
| `\mathfrak{T}_w,i` |  | fixed | context: …cts on principal forms\|s5.C.tw.exist.finite.hecke.facts]]); otherwise $\mathfrak T_{w,i}=0$.… | s5.C.tw.exist.finite.hecke | s5.C.tw | 8 |
| `\mathfrak{w}` |  | fixed | context: …l to $1$ at every chosen place. An element of $\mathbb T$ is a family $\mathfrak w=(\mathfrak w_V)_V$, one linear endomorphism $\mathfrak w_V$ of $... | s5.C.tw.exist.finite.hecke | s5.C.tw | 7 |
| `\mathrm{bt}` |  | fixed | context: …thrm{bt}\in\mathcal J$ such that for every $\mathsf x\in\mathcal X'$: $\mathrm{bt}(\mathsf x)=0$ and every coefficient of $\mathsf f(\mathsf x)$ at... | s5.C.tw.exist.denom.op.ribet.defs | s5.C.tw | 2 |
| `\mathrm{cf}` |  | fixed | context: …d by $K_w$ under $\pi$. For a subspace $\mathrm V$ of $k_w^{\,b}$ let $\mathrm{cf}(X,\mathrm V)=(-X)^{\dim\mathrm V}q_w^{\binom{\dim\mathrm V}{2}}$... | s5.C.tw.exist.lifts.line.hecke.sum | s5.C.tw | 5 |
| `\mathrm{cyc}` |  | fixed | context: …k g\in \mathrm{Ine}_A$, if $e=0$; $\mathfrak g\in \mathrm{Dec}_A$ and $\mathrm{cyc}(\mathfrak g)=1$, if $e\ne0$;… | s5.C.tw.exist.budget.sha.shared.shaodd | s5.C.tw | 18 |
| `\mathrm{cy}` |  | fixed | context: …_1d})$ is a $\mathbb Q$-algebra homomorphism fixed by the library and $\mathrm{cy}$ is the inclusion of the subfield $\mathbb Q(\zeta_{N_1d})\subse... | s5.C.tw.exist.denom.op.ribet.num.emb | s5.C.tw | 6 |
| `\mathrm{dc}` |  | fixed | context: …$; (coboundaries) for every $\mathcal O$ and $e$ with $0<e<t''$, with $\mathrm{dc}(\alpha)=\mathrm{cyc}^{-1}(\alpha)^e-1$: $4\,\mathrm{dc}(\alpha_{... | s5.C.tw.exist.denom.op.ribet.deftri | s5.C.tw | 2 |
| `\mathrm{diag}` |  | fixed | context: …- *The action of $\mathsf G_O$.* For $\mathfrak s\in\mathsf G_O$ let $\mathrm{diag}(\mathfrak s,1)\in\prod_{x\in C_O\sqcup Q_O}GL_n(k_{w_x})$ be, a... | s5.C.tw.exist.lifts.adj.def | s5.C.tw | 13 |
| `\mathrm{Ef}_w` |  | fixed | context: …y $w$, it lies in $\mathrm{Ef}_w(\mathrm{eg}^{\mathrm{Is}}_w)$, where $\mathrm{Ef}_w(\mathrm{eg})$ is the space of forms $\mathsf f$ spherical at $... | s5.C.tw.exist.denom.op.ribet.defs | s5.C.tw | 2 |
| `\mathrm{eg}` |  | fixed | context: …or each isotypic component $\mathrm{Is}$ the library chooses a family $\mathrm{eg}^{\mathrm{Is}}=(\mathrm{eg}^{\mathrm{Is}}_{w,i})$ of eigenvalues ... | s5.C.tw.exist.denom.op.ribet.defs | s5.C.tw | 2 |
| `\mathrm{eg}_i` |  | fixed | context: …_i$, and $\mathrm{eg}_iy=T_{w,i}y=\mathrm{eg}'_iy$ with $y\ne0$ gives $\mathrm{eg}_i=\mathrm{eg}'_i$ for every $i$; so $H_w$ and $H'_w$ are the Hec... | s5.C.tw.exist.rowgood.def | s5.C.tw | 6 |
| `\mathrm{Eig}_q` |  | fixed | context: …nite place and a natural number) to $\mathbb C$. Its *part* in $V$ is $\mathrm{Eig}_q(V)=\{y\in\mathrm{Pr}(V):\mathfrak T_{w,i}y=q(w,i)\,y\text{ fo... | s5.C.tw.exist.finite.hecke | s5.C.tw | 9 |
| `\mathrm{Es}_\mathsf{B}` |  | fixed | context: …- *Eigensystems.* $\mathrm{Es}_{\mathsf B}(L)$ is the set of isotypic components $\mathrm{Is}$ that contain a nonzer… | s5.C.tw.exist.denom.op.ribet.defs | s5.C.tw | 7 |
| `\mathrm{Fm}` |  | fixed | context: …- (D1) *Integrated datum.* $\mathrm{Fm}$ is the Fock space of the signs $(\tau,i)\mapsto s_\circ(i)$, $\mu_{\m… | s5.C.tw.exist.lifts.adj.def.lib | s5.C.tw | 3 |
| `\mathrm{fv}` |  | fixed | context: …h $A=S$ in [[the naming map\|s5.C.vol.rows.crude.grid.lib.prim.name]]: $\mathrm{fv}(y)=[y]$, the adelic vector with real part $0$ and finite part $... | s5.C.tw.exist.lifts.adj.def.lib | s5.C.tw | 2 |
| `\mathrm{Gal}` |  | fixed | context: …atural numbers. Write $B=\Lambda/l^n\Lambda$, a $\Lambda$-module, and $\mathrm{Gal}(\overline{\mathbb Q}/E)$ for the group of field automorphisms o... | s5.C.tw.exist.budget.sha.shared.shaodd | s5.C.tw | 17 |
| `\mathrm{Gd}` |  | fixed | context: …s}\pi_V(\mathfrak s)$ on $\mathbb C[\mathsf G]$. The *good forms* are $\mathrm{Gd}(V)=\pi_V(\mathbf e^{\mathrm{good}})\mathrm{Pr}(V)$; on $Y_0$ the... | s5.C.tw.exist.finite.hecke | s5.C.tw | 8 |
| `\mathrm{g}_S` |  | fixed | context: …supported functions $\mathrm{co}$ on $\mathbb A_f^{\,\mathrm{ix}_V}$; $\mathrm g_S=\mathrm{gi}_S$, the generalized inverse; and $\mathrm{name}_S=\m... | s5.C.tw.exist.lifts.adj.def.lib | s5.C.tw | 2 |
| `\mathrm{g}_\mathrmV` |  | fixed | context: …here; put $\mathrm g^+_{\mathrm V}=[c_{\mathrm V}^{\mathsf T}]_w$ and $\mathrm g_{\mathrm V}=[c_{\mathrm V}]_w$. Then for every $X\in\mathbb C$: $H... | s5.C.tw.exist.lifts.line.hecke.sum | s5.C.tw | 4 |
| `\mathrm{hc}_S` |  | fixed | context: …part $\alpha y$ ($\alpha$ the finite idele of the Weil data of $E$); $\mathrm{hc}_S=\mathrm{HC}_S$, so $\mathrm{hc}_S(\mathrm{co})=\sum_y\mathrm{co... | s5.C.tw.exist.lifts.adj.def.lib | s5.C.tw | 2 |
| `\mathrm{inc}` |  | fixed | context: …mathsf R\sqcup\{0,\dots,t-1\}$ is the inclusion of the first summand, $\mathrm{inc}(i)=i$ for $i\in\mathsf R$, the same for every $\vartheta$ and $... | s5.C.tw.exist.apt.def | s5.C.tw | 7 |
| `\mathrm{it}` |  | fixed | context: …d $w$, applied entrywise to matrices. For $h\in GL_n(E_{\bar w})$ put $\mathrm{it}(h)=c_{\bar w}(h^{-1})^{\mathsf T}$, and for $g\in GL_n(E_w)$ put... | s5.C.tw.exist.finite.spec.lib.adj.star.it | s5.C.tw | 3 |
| `\mathrm{it}'` |  | fixed | context: …{it}(h)=c_{\bar w}(h^{-1})^{\mathsf T}$, and for $g\in GL_n(E_w)$ put $\mathrm{it}'(g)=c_w(g^{-1})^{\mathsf T}$. Then: (F0) $\mathrm{ord}_w(c_{\bar... | s5.C.tw.exist.finite.spec.lib.adj.star.it | s5.C.tw | 3 |
| `\mathrm{lf}_\mathfrak{m}` |  | fixed | context: …the set of $w$ with $\mathfrak m\subseteq\mathfrak p_w$. The lift is $\mathrm{lf}_{\mathfrak m}=\mathrm{lfn}_{\mathfrak m}$ of the same node: for a... | s5.C.tw.exist.lifts.adj.def.lib | s5.C.tw | 3 |
| `\mathrm{mr}_\mathfrak{m}` |  | fixed | context: …ak m$, its set of places $\mathrm{pl}(\mathfrak m)$ and its reduction $\mathrm{mr}_{\mathfrak m}=\mathrm{red}_{\mathfrak m}:\hat{\mathcal O}\to\mat... | s5.C.tw.exist.lifts.adj.def.lib | s5.C.tw | 2 |
| `\mathrm{name}_S` |  | fixed | context: …rm{ix}_V}$; $\mathrm g_S=\mathrm{gi}_S$, the generalized inverse; and $\mathrm{name}_S=\mathrm{nmg}_{V,S}=\mathrm{hc}_S\circ\mathrm g_S$, from comp... | s5.C.tw.exist.lifts.adj.def.lib | s5.C.tw | 2 |
| `\mathrm{nl}_\mathcal{O}` |  | fixed | context: …r a finite-length $\mathcal O$-module $X$, its *normalized length* is $\mathrm{nl}_{\mathcal O}(X)=\mathrm{length}_{\mathcal O}(X)\cdot v_\ell(\var... | s5.C.tw.exist.twist.defs | s5.C.tw | 7 |
| `\mathrm{Nm}` |  | fixed | context: …\in Q$, and $gN$ is prime to $\prod_{w\in Q}q_w$. Its *level norm* is $\mathrm{Nm}(\vartheta)=\prod_{w\in Q}q_w$. It is a *twist* if moreover $\psi... | s5.C.tw.fit | s5.C.tw | 2 |
| `\mathrm{Nr}_Is` |  | fixed | context: …\in\mathrm{Es}_{\mathsf B}(\mathsf w)$, the normalized representation $\mathrm{Nr}_{\mathrm{Is}}$ is a labelled column for $O$ of exponent $t_O$, j... | s5.C.tw.exist.denom.op.ribet.base | s5.C.tw | 7 |
| `\mathrm{ord}_w` |  | fixed | context: …\mathrm{ord}_w\bigl((h^{-1})_{ab}\bigr)\ge-1$ for all $a,b\in n$, and $\mathrm{ord}_w(\det h)=i$.… | s5.C.tw.exist.finite.hecke.facts.top | s5.C.tw | 13 |
| `\mathrm{Pr}` |  | fixed | context: …- *Principal forms.* $\mathrm{Pr}(V)$ is the space of forms on $V$ ([[forms\|s5.defs.forms]]) of the type $2… | s5.C.tw.exist.finite.hecke | s5.C.tw | 22 |
| `\mathrm{rt}` |  | fixed | context: …rm{va}_A(y)\le1$. (c) Every $\mathrm{rt}\in\overline{\mathbb Q}$ with $\mathrm{rt}^{\mathsf n}=1$ for some natural number $\mathsf n\ge1$ has $\mat... | s5.C.tw.exist.denom.op.ribet.shared.existsinertiacycchareq.int | s5.C.tw | 7 |
| `\mathrm{sgn}` |  | fixed | context: …\overline{\sigma(y)}$, and $v_\sigma$ the infinite place of $\sigma$. $\mathrm{sgn}(\sigma)=1$ if $\sigma$ is the embedding that the library fixes ... | s5.C.tw.exist.rowgood.def | s5.C.tw | 5 |
| `\mathrm{tH}_w,\lambda` |  | fixed | context: …Y)=\sum_{i=0}^{r'}(-Y)^iq_w^{\,i(i-1)/2}\,q(w,i)$; for $\lambda\ge0$, $\mathrm{tH}_{w,\lambda}(Y)=\prod_{l=0}^{\lambda-1}\bigl(1-q_w^{\,l}Y\bigr)$.… | s5.C.tw.exist.lifts.def | s5.C.tw | 6 |
| `\mathrm{tol}` |  | fixed | context: …norm, and the argument below uses $P'_w=P_w$ only at such places. Fix $\mathrm{tol}>0$ and let $X_P$ be the set of Frobenius data at which the coef... | s5.C.tw.exist.rowgood.def | s5.C.tw | 2 |
| `\mathrm{tr}` |  | fixed | context: …f the matrices $R(\mathfrak g)$, $\mathfrak g\in\mathrm{Gal}_E$, with $\operatorname{tr}(yR(\mathfrak g))=0$ for all $\mathfrak g $ is $0$.… | s5.C.tw.exist.rowgood.def | s5.C.tw | 16 |
| `\mathrm{ty}` |  | fixed | context: …sf i))$ with $\mathsf z(\tau_i)=0$, and $\mathsf z(\varphi_i)=0$ when $\mathrm{ty}(i)=\mathrm{ty}(\mathsf i)$, for all $i<\mathsf i$, has $\ell^{h'... | s5.C.tw.exist.denom.op.ribet.deftri | s5.C.tw | 6 |
| `\mathrm{vac}` |  | fixed | context: …y)=\varrho_V(y)$ the Heisenberg operator of an adelic vector $y$, and $\mathrm{vac}=e_V$ the vacuum. For a set $S$ of finite places, $e_S=\mathrm{i... | s5.C.tw.exist.lifts.adj.def.lib | s5.C.tw | 3 |
| `\mathrm{val}` |  | fixed | context: …rm{Gal}$ and $c_b\in\overline{\mathbb Q}_\ell$ with $\\|c_b\\|\le1$ and $\mathrm{val}(Q',\chi)=\sum_bc_b\chi(h_b)$ for every $\chi$; (V2) for $Q'$,... | s5.C.tw.exist.twist.defs | s5.C.tw | 2 |
| `\mathrm{vc}` |  | fixed | context: …milies.* For a finite set $S'$, a *value family for $S'$* is a family $\mathrm{vc}=(\mathrm{vc}_a)_a$ of continuous characters $\mathrm{Gal}\to\ove... | s5.C.tw.exist.twist.defs | s5.C.tw | 2 |
| `\mathrm{vd}_\mathfrak{m}` |  | fixed | context: …rows indexed by the index set of $V_2$ and columns by that of $V_1$, $\mathrm{vd}_{\mathfrak m}(\Psi)=\mathrm{name}_{\mathrm{pl}(\mathfrak m)}\bigl... | s5.C.tw.exist.lifts.adj.def.lib | s5.C.tw | 3 |
| `\mathrm{wt}` |  | fixed | context: …and rows\|s5.C.tw.exist.rowgood.def]] for this $(\ell,\iota)$; weights $\mathrm{wt}=(\mathsf c,e)$ ($\mathsf c_v(h)\in\mathbb N$ the number of colu... | s5.C.tw.exist.rowgood.shared.sphericalcompat | s5.C.tw | 5 |
| `\mathscr{J}` |  | fixed | context: …: every form of type $e$ on $S$ is rapidly decreasing and its lift by $\mathscr J$ is a form of type $e'$ on $S^+$. If a form $y$ of type $e$ on $S... | s5.C.tw.exist.lifts.transfer.hecke | s5.C.tw | 8 |
| `\mathscr{J}_O` |  | fixed | context: …- *The datum.* For $\xi\in\mathbb C^{I_O}$, $\mathscr J_O(\xi)=v_{P_\xi}\otimes\Upsilon_O$ is the datum whose infinite part is the library's Fock v... | s5.C.tw.exist.lifts.adj.def | s5.C.tw | 13 |
| `\mathscr{K}_g` |  | fixed | context: …For $g\in G_f$ of $I_1$, the *kernel form* $\mathscr K_g\in F(O)$ is $\mathscr K_g(h)=\mathrm{jet}\bigl(\mathscr W_O((1,g),(1,h))\Upsilon_O\bigr)$,... | s5.C.tw.exist.lifts.adj.def | s5.C.tw | 5 |
| `\mathscr{W}_O` |  | fixed | context: …inear functional $\mathbb M$ on data (the theta functional). We write $\mathscr W_O(g,h)$ with $g=(g_\infty,g_f)$ and $h=(h_\infty,h_f)$, and $(1,\... | s5.C.tw.exist.lifts.adj.def | s5.C.tw | 23 |
| `\mathsf{B}` |  | fixed | context: …bb N$, a *base level with constant $\mathsf n_{\mathsf B}$* is a pair $\mathsf B=(S_{\mathsf B},Y_{\mathsf B})$ of a finite set $S_{\mathsf B}$ of ... | s5.C.tw.exist.denom.op.ribet.defs | s5.C.tw | 7 |
| `\mathsf{c}_O` |  | fixed | context: …**Jet fact.** *For $O=O_p(\vartheta)$, the jet map of the weight $\mathsf c_O$ is a linear map from the data of the pair theta kernel of $O$ to $\ma… | s5.C.tw.exist.lifts.adj.def.wd.jet | s5.C.tw | 15 |
| `\mathsf{d}_cs` |  | fixed | context: …{rp}_{\mathrm{cs}})$ whose class is $\mathrm{cs}$: the natural number $\mathsf d_{\mathrm{cs}}$ is the dimension of $\mathrm{cs}$, and the endomorp... | s5.C.tw.exist.apt.orth.label.shared.simclassofeqiff | s5.C.tw | 5 |
| `\mathsf{f}` |  | generic | context: …mathsf f:\Lambda\to\mathbb C_\ell$ such that for every $z\in\Lambda$, $\mathsf f(\rho_\Lambda(h)z)=\chi(h)^{-u}\,\mathsf j(h)(\mathsf f(z))$ for al... | s5.C.tw.exist.denom.op.ribet.cols.loss.defect.defs | s5.C.tw | 5 |
| `\mathsf{G}` |  | fixed | context: …s ([[characters of U(1) and twists\|s5.defs.twist]]); the finite group $\mathsf G=\prod_{x\in C}GL_r(k_{w_x})$ over the chosen places and the good ... | s5.C.tw.fit | s5.C.tw | 12 |
| `\mathsf{G}_O` |  | fixed | context: …_w=1$ at every place $w$ that is not a place of $O$. The finite group $\mathsf G_O=\prod_{x\in C_O}GL_{r'}(k_{w_x})$ acts on $F(O)$, and so does $\... | s5.C.tw.exist.apt.def | s5.C.tw | 14 |
| `\mathsf{h}` |  | fixed | context: …tion of the [[definitions of Section 5\|s5.defs]]; in addition $t=5r$, $\mathsf h=2h_2$, $g=g_0g_1$, $\mathcal B=fa(\log b)^3$ and… | s5.C.tw.fit | s5.C.tw | 5 |
| `\mathsf{j}` |  | fixed | context: …omorphism $\mathsf j:\Gamma'\to G_p$ and the condition that the image $\mathsf j(\Gamma')$ is an open subset of $G_p$. The homomorphism $\mathsf j$... | s5.C.tw.exist.rowone.col.char.shared.overgptogp | s5.C.tw | 10 |
| `\mathsf{K}'` |  | fixed | context: …\mathsf n$-th root of unity, $\mathsf K=\mathbb Q(\mathrm{rt}_0)$ and $\mathsf K'=\mathbb Q(\mathrm{rt}_0^{\ell^{\mathrm{rr}}})\subseteq\mathsf K$ ... | s5.C.tw.exist.denom.op.ribet.shared.existsinertiacycchareq.prime | s5.C.tw | 3 |
| `\mathsf{k}_\mathfrak{s}` |  | fixed | context: …inc}$ and as the identity on the others, and $1$ at twist places; let $\mathsf k_{\mathfrak s}=\mathrm{lift}(\mathrm{diag}(\mathfrak s,1))\in K_0$ ... | s5.C.tw.exist.lifts.adj.def | s5.C.tw | 4 |
| `\mathsf{n}` |  | fixed | context: …ge1$ and $\mathsf n'\ge1$ natural numbers with $\ell\nmid\mathsf n'$, $\mathsf n=\ell^{\mathrm{rr}}\mathsf n'$, $\mathrm{rt}_0\in\overline{\mathbb ... | s5.C.tw.exist.denom.op.ribet.shared.existsinertiacycchareq.prime | s5.C.tw | 7 |
| `\mathsf{u}` |  | fixed | context: …Ribet element coefficient for $\mathcal J$, the Ribet determinant of $\mathsf u$ for the normalizer of $(\alpha_\pi,\alpha_{\mathrm{cy}}^{-1},\zeta... | s5.C.tw.exist.denom.op.ribet.cols | s5.C.tw | 4 |
| `\mathsf{z}` |  | fixed | context: …O,\{w_{i'}:i'\in\mathcal K\},\mathsf m,\mathrm{ty}(\mathsf i))$ with $\mathsf z(\tau_i)=0$, and $\mathsf z(\varphi_i)=0$ when $\mathrm{ty}(i)=\math... | s5.C.tw.exist.denom.op.ribet.deftri | s5.C.tw | 5 |
| `\mu` |  | generic | context: …**The Frobenius value of a character in a rank.** Let $\mu$ be an automorphic character of $U(1)$ ([[characters of U(1) and twist… | s5.C.tw.exist.denom.op.ribet.shared.autcharfrobvalue | s5.C.tw | 15 |
| `\mu_O` |  | generic | context: …c}(i)=i$ for $i\in\mathsf R$, the same for every $\vartheta$ and $j$; $\mu_O=\mu^0_j\mu_\vartheta$ and $\psi^O=\omega^j\psi_\vartheta$. Hence $\mat... | s5.C.tw.exist.apt.def | s5.C.tw | 17 |
| `\mu_V` |  | generic | context: …rtheta$, every auxiliary pair $V$ with the same index sets as $O$ and $\mu_V=\mu_O\mu_\vartheta$, every $y\in F(V)$ that lifts $q'$ ([[spherical fo... | s5.C.tw.exist.rowgood.def | s5.C.tw | 5 |
| `\omega` |  | generic | context: …finite places above $g_0$ or $g_1$, and the residue-field characters $\omega=(\omega_w)_w$ (of order $M_\omega$ at chosen places, trivial elsewhere... | s5.C.tw.fit | s5.C.tw | 11 |
| `\pi` |  | generic | context: …s of the cosets\|s5.C.tw.exist.finite.hecke.facts.cosets]]). On forms, $\pi=\rho$, right translation.… | s5.C.tw.exist.finite.hecke.facts.top | s5.C.tw | 36 |
| `\pi'` |  | generic | context: …$\mathsf s:\mathsf A\to\mathsf A$ a ring homomorphism. Let $\pi$ and $\pi'$ be representations of $G_f$ on $\mathsf A$-modules $\mathsf X$ and $\… | s5.C.tw.exist.shared.mapheckesplit | s5.C.tw | 6 |
| `\pi_V` |  | generic | context: …Pr}(V)$, $\pi_V(\mathfrak s)F=\rho(\mathrm{lift}(\mathfrak s))F$, and $\pi_V(\sum_{\mathfrak s}a_{\mathfrak s}\mathfrak s)=\sum_{\mathfrak s}a_{\ma... | s5.C.tw.exist.finite.hecke | s5.C.tw | 7 |
| `\psi` |  | generic | context: …with a *weight* (a function on the infinite places) and a *tame part* $\psi=(\psi_w)_w$, $\psi_w$ a character of the residue field at $w$ ([[charac... | s5.C.tw.fit | s5.C.tw | 34 |
| `\psi'` |  | generic | context: …^{m'}\mathrm{cc}_3(h)=h\cdot\psi'-\psi'$ for all $h\in\Gamma'$, where $\psi'$ is viewed as an element of $(\Lambda'\otimes\Lambda)^\vee(1)$ (the Ta… | s5.C.tw.exist.denom.op.ribet.cols.loss.defect.defs | s5.C.tw | 8 |
| `\psi_\barw` |  | generic | context: …d twists\|s5.defs.twist]]), and $w$ a finite place with $\psi_w=1$ and $\psi_{\bar w}=1$. For a finite idele $\mathfrak y$ let $\tilde{\mathfrak y}... | s5.C.tw.exist.shared.charunramifiedat | s5.C.tw | 3 |
| `\psi_\vartheta,w` |  | generic | context: …with set $Q$ and tame part $\psi_\vartheta$, and a chosen place $w$, $\psi_{\vartheta,w}=1$.*… | s5.C.tw.exist.apt.omega | s5.C.tw | 3 |
| `\psi_w` |  | generic | context: …art $\psi$, together with a finite set $Q$ of finite places such that $\psi_w=1$ for $w\notin Q$, $\bar w\notin Q$ for $w\in Q$, and $gN$ is prime to… | s5.C.tw.fit | s5.C.tw | 11 |
| `\rho'` |  | generic | context: …hi(h)$ for all $h$; let $u'$ be $u$ with entries in $\mathcal O'$ and $\rho'=\chi'u'$. Then: $u'$ is a lattice in $R$ over $\mathcal O'$; $\chi(\ma... | s5.C.tw.exist.twist.trans | s5.C.tw | 4 |
| `\rho_p` |  | generic | context: …$$\rho_p(\vartheta,s)=\frac{\bigl\|L^{C\cup Q}\bigl(z,(\nu\vartheta^s)^{-1}\bigr)\bigr\|}{\bigl\|L^{C}\bigl(z,\nu^{-1}\bigr)\bigr\|},$$… | s5.C.tw.fit | s5.C.tw | 4 |
| `\Sigma` |  | fixed | context: …$ defined by the library as $\Sigma_{\mathfrak t}\circ\Lambda$, where $\Sigma:\bigoplus_{\mathrm{Is}\in\mathrm{Es}_{\mathsf B}(L)}\mathrm{Is}\to\ma... | s5.C.tw.exist.denom.op.ribet.defs | s5.C.tw | 2 |
| `\sigma` |  | generic | context: …(\mathrm{Nj}-1-j)$ and $\mathrm{jv}_j=\mathrm{Nj}-1-\mathrm{uj}_j$ if $\sigma=\Phi_{v_\sigma}$, $\mathrm{jv}_j=\mathrm{uj}_j$ otherwise.… | s5.C.tw.exist.rowgood.shared.sphericalcompat | s5.C.tw | 16 |
| `\tau` |  | generic | context: …m{ty},h',c'')$ (any families $w=(w_{\mathsf i})$ of finite places and $\tau=(\tau_{\mathsf i})$, $\varphi=(\varphi_{\mathsf i})$ of elements of $\m... | s5.C.tw.exist.denom.op.ribet.defs | s5.C.tw | 17 |
| `\tau_\mathsf{i}` |  | generic | context: …'=\mathsf i$ included), and $m''$ divides $q_{w_{\mathsf i}}-1$. Then $\tau_{\mathsf i}$ denotes the tame generator at $\mathcal A_{\mathsf i}$, $\... | s5.C.tw.exist.denom.op.ribet.defs | s5.C.tw | 7 |
| `\theta` |  | fixed | context: …**(d) Fit families.** Let $\theta$ assign to each $(\ell,\iota)\in\mathbb I$ an $m$-fold twist $\theta_\… | s5.C.tw.fit | s5.C.tw | 11 |
| `\Upsilon_O` |  | fixed | context: …idue matrices from the vacuum (the places of the modulus that defines $\Upsilon_O$ are the places of $O$). (b) For a finite set $\mathcal P$ of fin... | s5.C.tw.exist.lifts.transfer.vac.name | s5.C.tw | 13 |
| `\varepsilon` |  | fixed | context: …ring of $\ell$-typical Witt vectors, $[\cdot]$ the Teichmüller lift, $\varepsilon=(1,\zeta_\ell,\zeta_{\ell^2},\dots)\in\mathcal O_{\mathbb C_\ell}... | s5.C.tw.exist.denom.op.ribet.cols.loss.defect.defs | s5.C.tw | 5 |
| `\varepsilon_O` |  | fixed | context: …hfrak s,1))\in K_0$ ([[the unitary groups\|s5.defs.unitary]]); and let $\varepsilon_O(\mathfrak s)=\prod_{x\in C_O}\psi^O_{w_x}(\det\mathfrak s_x)$... | s5.C.tw.exist.lifts.adj.def | s5.C.tw | 7 |
| `\varphi` |  | generic | context: …s $w=(w_{\mathsf i})$ of finite places and $\tau=(\tau_{\mathsf i})$, $\varphi=(\varphi_{\mathsf i})$ of elements of $\mathrm{Gal}_E$, indexed by a... | s5.C.tw.exist.denom.op.ribet.defs | s5.C.tw | 25 |
| `\varrho` |  | fixed | context: …mes used in this part of the page. $\mathcal S(V)$ is the data space, $\varrho(y)=\varrho_V(y)$ the Heisenberg operator of an adelic vector $y$, an... | s5.C.tw.exist.lifts.adj.def.lib | s5.C.tw | 2 |
| `\vartheta` |  | generic | context: …{Ps}$ of primes, such that for every $(\ell,\iota)\in\mathbb I$, with $\vartheta=\theta_\iota^{\,j}$: $Z_j(\vartheta)$ has denominator at most $\ma... | s5.C.tw.fit | s5.C.tw | 40 |
| `\Xi_p` |  | fixed | context: …[the well-definedness facts\|s5.C.tw.exist.lifts.adj.def.wd]](b)); and $\Xi_p(\vartheta)=\mathrm{Cls}[g\mapsto\mathscr K_g]$.… | s5.C.tw.exist.lifts.adj.def | s5.C.tw | 8 |
| `\xi` | **R** | fixed | context: …power of a chosen $\varepsilon^{1/\ell}$), $\mu=[\varepsilon]-1$ and $\xi=\sum_{0\le i<\ell}[\varepsilon^{1/\ell}]^i$ (so $\xi\,([\varepsilon^{1/\e... | s5.C.tw.exist.denom.op.ribet.cols.loss.defect.defs | s5.C.tw | 12 |
| `A` |  | generic | context: …$\ell$ if the valuation of $\ell$ is $<1$. The decomposition group of $A$ is the set of $\alpha\in\mathrm{Gal}_E$ with $\alpha(A)=A$; the inert… | s5.C.tw.exist.denom.op.ribet.deftri.obj | s5.C.tw | 43 |
| `a` |  | generic | context: …r every space $V$ as above, for which there is one finite combination $a=\sum_ga_gg$ of elements $g\in G_f^\circ$ with $\mathfrak w_VF=\sum_ga_g\,\... | s5.C.tw.exist.finite.hecke | s5.C.tw | 65 |
| `B` |  | generic | context: …h a $\mathbb Z_l$-algebra structure, and $e,n$ natural numbers. Write $B=\Lambda/l^n\Lambda$, a $\Lambda$-module, and $\mathrm{Gal}(\overline{\math... | s5.C.tw.exist.budget.sha.shared.shaodd | s5.C.tw | 17 |
| `B_0` |  | fixed | context: …$$B_0=\frac{\mathcal B}{m\,k}.$$… | s5.C.tw.fit | s5.C.tw | 4 |
| `c` |  | generic | context: …chosen places $(w_x)_{x\in C_O}$ and smaller space of rank $r'$, and $c=(c_x)_x$ a label family for $O$. For $x\in C_O$ let $\bar k_x$ be the libra... | s5.C.tw.exist.rowgood.def | s5.C.tw | 61 |
| `c_\mathrmV` |  | fixed | context: …$ of $k_w^{\,n}$ with $j=\dim\mathrm V$, the library's representative $c_{\mathrm V}$ is defined as follows: the library fixes a set $\mathrm{sx}_{... | s5.C.tw.exist.lifts.line.hecke.sum.cos.rep | s5.C.tw | 4 |
| `c_x` |  | generic | context: …_{w_x})$ by (R2), $\mathbf e^{\mathrm{triv}}=e_c$ for the family with $c_x=X-1$ at every $x\in C$ (labels of degree $1$).… | s5.C.tw.exist.apt.def | s5.C.tw | 8 |
| `d` |  | generic | context: …inator at most $\beta$ at $\iota$* (for $O$ and $\mathbf e$) if, with $d=\dim Z$: for all forms $y_1,\dots,y_d$ integral at every ring homomorphism... | s5.C.tw.fit | s5.C.tw | 39 |
| `E` |  | generic | context: …**Spherical compatibility at a place.** Let $E$ be the field of the data, with the embeddings $\Phi_v$ of [[the field… | s5.C.tw.exist.rowgood.shared.sphericalcompat | s5.C.tw | 95 |
| `e` |  | generic | context: …ich some place $A$ above $l$ has: $\mathfrak g\in \mathrm{Ine}_A$, if $e=0$; $\mathfrak g\in \mathrm{Dec}_A$ and $\mathrm{cyc}(\mathfrak g)=1$, i… | s5.C.tw.exist.budget.sha.shared.shaodd | s5.C.tw | 59 |
| `e'` |  | generic | context: …and $e'$ functions on their infinite groups, $P$ an edge from $e$ to $e'$ for the real Weil representation of the pair with weights $\mathrm{wt… | s5.C.tw.exist.lifts.adj.arrow.isarrow | s5.C.tw | 9 |
| `e_O` |  | generic | context: …h weight $-c$ and integer $z$, and $O=O_p(1)$ (so $r'=1$, $t_O=2z-1$, $e_O=-c$). Then the family $J^\flat$ with $J^\flat(\sigma)=\bigl\{0-\bigl((1-t… | s5.C.tw.exist.rowone.type | s5.C.tw | 17 |
| `e_c` |  | generic | context: …$$e_c=\sum_{\mathfrak s\in\mathsf G_O}\Bigl(\prod_{x\in C_O}e_{c_x}(\mathfrak s_x)\Bigr)\mathfrak s\in\mathbb C[\mathsf G_O],$$… | s5.C.tw.exist.apt.def | s5.C.tw | 17 |
| `F` |  | fixed | F(O), F(V): the finite-dimensional space of algebraic forms on the larger space of an auxiliary pair | s5.C.tw.fit | s5.C.tw | 59 |
| `f` |  | generic | context: …nce a linear or a conjugate-linear map). Then $L$ of the class sum of $f$ is the class sum of $L\circ f$. In particular the class sum is linear… | s5.C.tw.exist.lifts.line.cls | s5.C.tw | 113 |
| `f'` |  | fixed | context: …N$, is a *tame exponent at $A$* (for a place $A$ above $w_x$, degree $f'=r'!$) if $s$ lies in the inertia group of $A$ and, for some $\varpi$ whose… | s5.C.tw.exist.rowgood.def | s5.C.tw | 4 |
| `G_\ell` |  | fixed | context: …**The objects of the defect at one place.** Throughout, $G_\ell=\operatorname{Gal}(\overline{\mathbb Q}_\ell/\mathbb Q_\ell)$, $\mathbb C_\ell$ is ... | s5.C.tw.exist.denom.op.ribet.cols.loss.defect.defs | s5.C.tw | 3 |
| `G_f` |  | fixed | context: …- *The Hecke algebra.* Let $G_f^{\circ}\subseteq G_f$ be the subgroup of elements equal to $1$ at every chosen place. An el… | s5.C.tw.exist.finite.hecke | s5.C.tw | 69 |
| `G_p` |  | fixed | context: …closure of $\mathbb Q_p$ fixed by Mathlib (Mathlib, PadicAlgCl), and $G_p=\operatorname{Gal}(\overline{\mathbb Q}_p/\mathbb Q_p)$ is the group of f... | s5.C.tw.exist.rowone.col.char.shared.overgptogp | s5.C.tw | 2 |
| `g` |  | generic | context: …nitions of Section 5\|s5.defs]]; in addition $t=5r$, $\mathsf h=2h_2$, $g=g_0g_1$, $\mathcal B=fa(\log b)^3$ and… | s5.C.tw.fit | s5.C.tw | 83 |
| `H_w` |  | generic | context: …$ is an eigenform with Hecke polynomials $H$ and also with $H'$, then $H_w=H'_w$ for all but finitely many $w$ of prime norm. Indeed, the two finit... | s5.C.tw.exist.rowgood.def | s5.C.tw | 13 |
| `h` |  | generic | context: …functional). We write $\mathscr W_O(g,h)$ with $g=(g_\infty,g_f)$ and $h=(h_\infty,h_f)$, and $(1,\mathsf k)$ for the point with infinite component... | s5.C.tw.exist.lifts.adj.def | s5.C.tw | 75 |
| `h_2` |  | fixed | context: …p is large.** *For [[admissible data\|s4.data]], $k+t+1\le h_2$, where $h_2=r^8$ ([[the integers and weights of the data\|s5.defs.weights]]).*… | s5.C.tw.exist.finite.hecke.facts.gap.shared.kaddtaddoneleh2 | s5.C.tw | 14 |
| `j` |  | generic | context: …ary: for some ring homomorphism $j:\overline{\mathbb Q}\to\mathbb C$, $j(c(x))=\overline{j(x)}$ for every $x$. For $\mathfrak g\in\mathrm{Gal}(\ove... | s5.C.tw.exist.budget.sha.shared.shaodd | s5.C.tw | 65 |
| `K` |  | generic | context: …of $E$, $H$ a subgroup of $\prod_{i\in\mathrm{Js}}GL_n(k_{u_i})$, and $K(u,H)=\{\mathsf k\in K_0:(\mathrm{red}_{u_i}\mathsf k)_{i\in\mathrm{Js}}\in... | s5.C.tw.exist.lifts.sph.shared.maxcompactatlelevelof | s5.C.tw | 28 |
| `K''` |  | fixed | context: …place with $w\ne\bar w$, $i\in\mathbb N$, $K'=GL_n(\mathcal O_w)$ and $K''=GL_n(\mathcal O_{\bar w})$, and let $c_{\bar w}:E_{\bar w}\to E_w$ and $... | s5.C.tw.exist.finite.spec.lib.adj.star.it | s5.C.tw | 5 |
| `K_w` |  | fixed | context: …s and Hecke operators.* For a finite place $w$, $q_w$ is its norm and $K_w$ is the subgroup of $K_0$ of the elements equal to $1$ at every finite… | s5.C.tw.exist.denom.op.ribet.shared.hasheckepolyatofmemeigenformsat | s5.C.tw | 28 |
| `k` | **R** | generic | context: …olumns\|s5.defs.columns]]. Fix $(\ell,\iota)\in\mathbb I$. The numbers $k=r+1-m$, $t$, $h_2$ and the weights $w_j$ are those of [[the integers and ... | s5.C.tw.exist.rowgood.def | s5.C.tw | 13 |
| `L` |  | generic | context: …- *Forms of a level.* For a family $L=(L_{\mathsf i})_{\mathsf i}$ of finite places, $\mathrm{Lv}_{\mathsf B}(L)$ is the space of forms… | s5.C.tw.exist.denom.op.ribet.defs | s5.C.tw | 23 |
| `l` |  | generic | context: …**The odd Tate–Shafarevich module.** Let $l$ be a prime, $E$ a CM number field with an embedding into $\overline{\… | s5.C.tw.exist.budget.sha.shared.shaodd | s5.C.tw | 31 |
| `M` |  | generic | context: …that $R$ has Selmer length at most its allowance for $\psi$, $Q$ and $M=\lfloor r\beta_\ell\rfloor+1$. Then $Z$ has [[denominator at most\|s5.C.tw.... | s5.C.tw.exist.denom | s5.C.tw | 10 |
| `m` |  | generic | context: …It is a *twist* if moreover $\psi_w\ne1$ for every $w\in Q$, and an *$m$-fold twist* if $\psi_w^{\,n}\ne1$ for every $w\in Q$ and every $1\le… | s5.C.tw.fit | s5.C.tw | 41 |
| `m'` |  | fixed | context: …_\ell$ and acts on its residue field as $z\mapsto z^{\ell^{m'}}$; for $m'=0$ this means $s'$ lies in the inertia group. A polynomial $P$ over $\ma… | s5.C.tw.exist.denom.op.ribet.cols.loss.defect.defs | s5.C.tw | 2 |
| `N_low` |  | fixed | context: …for every $\sigma$, $N_{\mathrm{low}}(\sigma)\cdot k\le r''m$, where $N_{\mathrm{low}}(\sigma)$ is the number of elements $u$ of $J(\sigma)$, count... | s5.C.tw.exist.rowgood.def | s5.C.tw | 2 |
| `n` |  | generic | context: …sqrt x>1$ ([[the data\|s4.data]]: $m\in[\sqrt x,2\sqrt x]$ and $x>1$), $n=1$ is allowed, so an $m$-fold twist is itself a twist. The trivial twist… | s5.C.tw.fit | s5.C.tw | 122 |
| `n'` |  | fixed | context: …; its larger space has index set $\mathsf R\sqcup\{0,\dots,t-1\}$, so $n'=r+t$; its embedding $\mathrm{inc}$ of the index set $\mathsf R$ of $W_j$ i… | s5.C.tw.exist.apt.def | s5.C.tw | 30 |
| `O` |  | generic | context: …**(b) Denominators.** Let $O$ be an auxiliary pair, $\mathrm{rk}(O)$ the rank of its smaller space,… | s5.C.tw.fit | s5.C.tw | 79 |
| `O_j` |  | fixed | context: …theta$ as in (a) below and $1\le j\le m$, the $j$-th *auxiliary pair* $O_j(\vartheta)$ (an indefinite hermitian space $W_j$ of rank $r$ and the def... | s5.C.tw.fit | s5.C.tw | 19 |
| `O_p` |  | fixed | context: …rank and a character $\vartheta$, the *line datum*: an auxiliary pair $O_p(\vartheta)$ for the lift from $U(1)$ to $U(2z)$ of the character $\nu\va... | s5.C.tw.fit | s5.C.tw | 17 |
| `P` |  | generic | context: …onding $\sigma$); $P$ *kills $s$ at $A$* (if $\ell$ is a unit at $A$, $P(R(s))=0$; and the library's killing condition holds for every Weil pair of... | s5.C.tw.exist.rowgood.def | s5.C.tw | 26 |
| `P_q,w` |  | generic | context: …- For an eigensystem $q$, $P_{q,w}(Y)=\sum_{i=0}^{r'}(-Y)^iq_w^{\,i(i-1)/2}\,q(w,i)$; for $\lambda\ge0$, $\mathrm{tH}_{w,\lambda}(Y)=\prod_{l=0}^{\... | s5.C.tw.exist.lifts.def | s5.C.tw | 2 |
| `p` |  | generic | context: …**(c) Pairs.** A *pair* $p$ is a unitary character $\nu$ of $U(1)(\mathbb A_E)$ of weight $-c$, $… | s5.C.tw.fit | s5.C.tw | 38 |
| `Q` |  | generic | context: …ed, so an $m$-fold twist is itself a twist. The trivial twist $1$ has $Q=\emptyset$.… | s5.C.tw.fit | s5.C.tw | 17 |
| `q` |  | generic | context: …mathfrak T_{w,i}y=q(w,i)\,y\text{ for all }(w,i)\}$, a subspace; the *$q$-part* of a subspace $N\subseteq\mathrm{Pr}(V)$ is $N\cap\mathrm{Eig}_… | s5.C.tw.exist.finite.hecke | s5.C.tw | 21 |
| `q_w` |  | generic | context: …whose letters are used here: the finite places $w$ of $E$, with norm $q_w=\#(\mathcal O_E/w)$, conjugate $\bar w$ and residue field $k_w$ ([[the fi... | s5.C.tw.fit | s5.C.tw | 25 |
| `R` |  | generic | context: …- *Trace form.* $R$ has a *non-degenerate trace form* if every $y$ in the $\overline{\mat… | s5.C.tw.exist.rowgood.def | s5.C.tw | 26 |
| `r'` |  | fixed | context: …spaces W_j\|s5.C.tw.exist.apt.def.W]]), with index set $\mathsf R$, so $r'=r$; its larger space has index set $\mathsf R\sqcup\{0,\dots,t-1\}$, so… | s5.C.tw.exist.apt.def | s5.C.tw | 22 |
| `r_-` |  | fixed | context: …the grid\|s5.C.vol.rows.crude.grid]]. Its number of negative signs is $r_-=m-j$: as $\mathrm{num}$ is a bijection onto $\{0,\dots,r-1\}$, the $i$ wit… | s5.C.tw.exist.apt.def.W | s5.C.tw | 9 |
| `S` |  | generic | context: …d, if $v$ lies above neither $g_0$ nor $g_1$, $R$ is good at $A$. For $S=\emptyset$ this is asked at every finite place.… | s5.C.tw.exist.rowgood.def | s5.C.tw | 34 |
| `S'` |  | fixed | context: …**Arrow theorem.** *Let $S$ and $S'$ be hermitian spaces with a point, $e$ and $e'$ functions on their inf… | s5.C.tw.exist.lifts.adj.arrow.isarrow | s5.C.tw | 7 |
| `s` |  | generic | context: …\mathbb N$, $s\in\mathrm{Gal}_E$ is a $q$-Frobenius element at $A$ if $s(A)=A$ and $v_A(s(y)-y^q)<1$ for every $y\in\overline{\mathbb Q}$ with $v_A(… | s5.C.tw.exist.rowgood.shared.sphericalcompat | s5.C.tw | 43 |
| `t` |  | generic | context: …the notation of the [[definitions of Section 5\|s5.defs]]; in addition $t=5r$, $\mathsf h=2h_2$, $g=g_0g_1$, $\mathcal B=fa(\log b)^3$ and… | s5.C.tw.fit | s5.C.tw | 34 |
| `t_O` |  | fixed | context: …iary pair whose smaller space has index set $r_O$ with $r'$ elements, $t_O=n'-r'$, and $q'$ a Hecke eigensystem. An $\ell$-adic representation $R^\... | s5.C.tw.exist.rowgood.def | s5.C.tw | 11 |
| `t_V` |  | fixed | context: …$t_V$ the difference of the ranks of $V$ ($t_V=t_O$, as the index sets are those of $O$).… | s5.C.tw.exist.rowgood.def | s5.C.tw | 3 |
| `U` |  | generic | context: …[[the coprimality lemma\|s5.C.tw.exist.coprime]]), $\psi$ *comes from $U(1)$ for the places above $\ell$ and $Q$*, that is: $\psi$ is locally cons… | s5.C.tw.exist.twist | s5.C.tw | 49 |
| `u` |  | generic | context: …\mathcal O$-lattice $u$ of $R$, the $\mathcal O$-span of the matrices $u(\mathfrak g)$ is the whole matrix ring, and there are $\mathfrak g\in\math... | s5.C.tw.exist.rowgood.def | s5.C.tw | 85 |
| `V'` |  | fixed | context: …**Trace transfer.** *Let $V$ and $V'$ be spaces of rank $r$ whose signs satisfy (G) of [[the gap fact\|s5.C.… | s5.C.tw.exist.finite.det.trace | s5.C.tw | 4 |
| `v_\ell` |  | generic | context: …on of height\|s5.C.ht.def]]. For $z\in\overline{\mathbb Q}_\ell$ write $v_\ell(z)=-\log\\|z\\|/\log\ell$ ($v_\ell(0)=\infty$), so $v_\ell(\ell)=1$.... | s5.C.tw.fit | s5.C.tw | 10 |
| `v_\mathcal{O}` |  | generic | context: …fty\}$. $v_{\mathcal O}$ is the normalized valuation of $\mathcal O$ ($v_{\mathcal O}(\varpi)=1$), and $\mathrm{nl}_{\mathcal O}(v_{\mathcal O}(x))... | s5.C.tw.exist.twist.defs | s5.C.tw | 7 |
| `v_w` |  | generic | context: …of $E$. (a) For $x\in E_w$, $x\ne0$, put $\mathrm{ord}_w(x)=-n$ where $v_w(x)=\exp(n)$, and $\mathrm{ord}_w(0)=+\infty$; there is $\varpi_w\in E_w$... | s5.C.tw.exist.finite.hecke.facts.cosets.top.int | s5.C.tw | 3 |
| `w` |  | generic | context: …**The library's Hecke operators at a split place.** Let $w$ be a finite place of $E$, $E_w$ the completion, $\mathcal O_w$ its ri… | s5.C.tw.exist.finite.hecke.facts.top | s5.C.tw | 117 |
| `w_x` |  | generic | context: …_w$ ([[the field and its places\|s5.defs.field]]); the *chosen places* $w_x$, $x\in C$, finitely many finite places above $g_0$ or $g_1$, and the… | s5.C.tw.fit | s5.C.tw | 34 |
| `X` |  | generic | context: …C$), both by [[the lemma that E is a CM field\|s5.defs.field.cm]]; and $X$ denotes the integer this lemma gives for $N=N_1d$ and $t=5r$.… | s5.C.tw.exist.budget.sha | s5.C.tw | 72 |
| `X'` |  | fixed | context: …ficient condition for $P$ holds; it contains most Frobenius data. Let $X'$ be the set of data $(w,A,s)\in X_P$ with $w\notin\mathrm{Ex}$; at the… | s5.C.tw.exist.rowgood.def | s5.C.tw | 3 |
| `x` |  | generic | context: …uation.* For $x\in\overline{\mathbb Q}_\ell$, $v^+_\ell(x)=\infty$ if $x=0$ and $v^+_\ell(x)=\max(v_\ell(x),0)$ otherwise, with $v_\ell$ of [[the… | s5.C.tw.exist.twist.defs | s5.C.tw | 87 |
| `y` |  | generic | context: …** *Let $E$ be a CM field contained in $\mathbb Q(\zeta_N)$, $t\ge0$, $y=N+t+3$, and for $1\le e<t$ let $X^{\mathrm{Sk}}_e$ be an integer as in [[the… | s5.C.tw.exist.budget.sha.odd | s5.C.tw | 96 |
| `Z` |  | generic | context: …hogonal to $\mathbf e\,F(O)\cap\ker H_w(X_w(O))\cap Z^\perp$. We say *$Z$ has denominator at most $\beta$ at $\iota$* (for $O$ and $\mathbf e$)… | s5.C.tw.fit | s5.C.tw | 8 |
| `Z_f` |  | fixed | context: …- *Crystalline cocycles.* $Z_f(\Lambda)$ is the $\mathcal O$-module of functions $\mathrm{cc}:\Gamma'\to\Lambd… | s5.C.tw.exist.denom.op.ribet.cols.loss.defect.defs | s5.C.tw | 3 |
| `Z_j` |  | fixed | context: …ch $(\ell,\iota)\in\mathbb I$ an $m$-fold twist $\theta_\iota$. Write $Z_j(\vartheta)=\theta^*_{j,\vartheta}(\text{good forms on }W_j)\subseteq F(O... | s5.C.tw.fit | s5.C.tw | 3 |
| `z` |  | generic | context: …(S2) $z(\mathfrak g\mathfrak h)=z(\mathfrak g)+\mathrm{cyc}^{-e}_\Lambda(\mathfrak g)\,z(\mathfrak h)$ for all $\mathfrak g,\mathfrak h$ (a cocycle... | s5.C.tw.exist.budget.sha.shared.shaodd | s5.C.tw | 58 |
| `z_+` |  | generic | context: …e inertia group at a place over a place of $S_0\setminus P_\ell$, and $z_+=z_\star$, $z_-=(z_\star^{\,c})^{-1}$. Let $\mathcal O$ be a coefficient ... | s5.C.tw.exist.twist.gen | s5.C.tw | 3 |
| `\beta` |  | fixed | beta(sigma) = b_1 (thick) or b_2 (s5.C.tw.fit (b): also a real denominator bound) | s5.defs.weights | s5.defs | 9 |
| `\delta` |  | generic | the index bound delta (index at most delta); delta_l its parts | s5.defs | s5.defs | 2 |
| `\delta` |  | generic | context: …**Proof of Theorem 4.4.** Let $y_1,\dots,y_n$ and $\delta$ be as in Lemma 5.1, recall $D>0$ (Theorem B) and $\mathcal L=fa(\log… | s5.proof | s5 | 2 |
| `\ell` |  | generic | a prime l (index; Theorem C); in s5.scale, l = log b | s5.defs | s5.defs | 66 |
| `\ell` |  | generic | context: …or several variables). For $g\in\mathbb C[\![X]\!]$ and a linear form $\ell=\sum_yc_yz_y$ in finitely many variables, $g(\ell)$ is the power series... | s4.data.c0.cm | s4.data | 66 |
| `\eta` |  | generic | the exponent eta of the data (Section 5 poincare: also the frame element) | s4.data | s4.data | 8 |
| `\Gamma_V` |  | generic | the rational points of the hermitian space V | s5.defs.unitary | s5.defs | 5 |
| `\iota` | **R** | fixed | the isomorphism Phi = (Z/N_1)^x of s4.data; in Section 5 reserved for C = Qbar_l | s4.data | s4.data | 27 |
| `\iota` | **R** | fixed | isomorphisms C = Qbar_l (Theorem C) [reserved] | Step 18 worker brief | paper | 27 |
| `\jmath` | **R** | fixed | context: …\mathcal W_f(V)$ as in the statement of the constant of the jets. Let $\jmath\in E$ and $c_0\in E$ be the elements of the Weil data of $E$ (with $\... | s4.data.c0.inner | s4.data | 1 |
| `\jmath` | **R** | fixed | context: …\tau$ is applied to each entry of the $w_\tau$-component of $g^{-1}$, $\jmath(\xi)=(\jmath(\xi_b))_b$, and $\mathcal W_{\mathsf c,e}$ is that of [[... | s5.defs.integral | s5.defs | 1 |
| `\jmath` | **R** | fixed | places of C above l, ring homomorphisms C -> C_l (the index) [reserved] | Step 18 worker brief | paper | 1 |
| `\kappa` | **R** | fixed | the rational number of Theorem A [reserved] | Step 18 worker brief | paper | 1 |
| `\Lambda` |  | generic | von Mangoldt's function (Section 5: Lambda_j the theta lift integral) | def.lambda | shared | 18 |
| `\lambda` |  | fixed | lambda = m (1/f) sum log w(v) + (m-1) log(g rd_E / 2pi) - (15/2) log b | s5.defs.level | s5.defs | 14 |
| `\lambda_v` |  | fixed | context: …_v:\mathbb N\to\mathbb N$ and $e_v\in\mathbb Z$. For $0\le p<N_n$ put $\lambda_v(p)=\sum_{p<h<N_n}\mathsf c_v(h)$ (the weight of the diagram $\math... | s5.shared.ishcparamhcparameter | s5 | 1 |
| `\mathbb{A}` |  | generic | the adeles of E (A_f the finite adeles) | s5.defs.field | s5.defs | 19 |
| `\mathbb{A}_f` |  | generic | the finite adeles of E | s5.defs.field | s5.defs | 21 |
| `\mathbb{C}_\ell` |  | generic | the completion of an algebraic closure of Q_l | s5.defs.field | s5.defs | 8 |
| `\mathbb{I}` |  | fixed | context: …0$ only for $z=0$, and $\\|t\\|=\|t\|_\ell$ for $t\in\mathbb Q_\ell$. Let $\mathbb I$ be the set of pairs $(\ell,\iota)$ with $\ell$ a prime and $\... | s5.C.ht.def | s5.C | 15 |
| `\mathbb{Q}_\ell` |  | fixed | context: …mily indexed by $\ell$-adic identifications.** For a prime $\ell$ let $\mathbb Q_\ell$ be the field of $\ell$-adic numbers with its absolute value ... | s5.C.ht.def | s5.C | 10 |
| `\mathbf{e}` | **R** | fixed | the good idempotent e^good | s5.defs.chosen | s5.defs | 13 |
| `\mathbf{e}` | **R** | fixed | the good idempotent e^good (bold e; also e^triv) [reserved] | Step 18 worker brief | paper | 13 |
| `\mathcal{B}` | **R** | fixed | the budget B = f a (log b)^3 | s4.data | s4.data | 1 |
| `\mathcal{B}` | **R** | fixed | the budget B = f a (log b)^3 [reserved] | Step 18 worker brief | paper | 1 |
| `\mathcal{C}` |  | fixed | context: …m,\mathsf c^Y)$, its level $K$ is $K(w,H_\vartheta)$, its classes are $\mathcal C=\Gamma\backslash G_f/K$ with $\Gamma$ the image of $U_{n_0}(E)$).... | s5.defs.norm | s5.defs | 2 |
| `\mathcal{O}_E` |  | fixed | the ring of integers of E | s5.defs.field | s5.defs | 22 |
| `\mathcal{O}_w` |  | generic | the ring of integers of E_w | s5.defs.field | s5.defs | 39 |
| `\mathcal{P}` |  | fixed | the Poincare series (only) | s5.defs.poincare | s5.defs | 1 |
| `\mathcal{W}` |  | generic | W_{c,e}(g) = prod det(g_v)^{e_v} S_c(g), the Weyl module matrices | s5.defs.forms | s5.defs | 6 |
| `\mathcal{W}_\mathsf{c},e` |  | generic | context: …trices $g=(g_v)_v$, $g_v\in GL_n(R)$, over a commutative ring $R$ let $\mathcal W_{\mathsf c,e}(g)=\prod_v\det(g_v)^{e_v}\cdot S_{\mathsf c}(g)$, w... | s5.defs.forms | s5.defs | 7 |
| `\mathfrak{m}` |  | fixed | context: ….* For $0\le j<m$: $\Upsilon_j=\mathrm{fn}_j\otimes \mathrm{vac}$ for $\mathfrak m=\mathfrak m_\vartheta$ (a modulus: [[the level ideals are moduli... | s5.defs.theta.datum.defs | s5.defs | 6 |
| `\mathfrak{s}` | **R** | fixed | elements of the finite group G | s5.defs.chosen | s5.defs | 20 |
| `\mathfrak{s}` | **R** | fixed | elements of the finite group G (sans G) [reserved] | Step 18 worker brief | paper | 20 |
| `\mathfrak{u}` |  | fixed | the splitting character restricted to U(1)(A) | s5.defs.twist | s5.defs | 12 |
| `\mathfrak{z}_w` |  | fixed | the norm-one central adele at w in Pi_N | s5.defs.columns | s5.defs | 1 |
| `\mathrm{cl}` |  | generic | cl_{m'}(sigma), the class of iota(sigma) mod m' | s4.data | s4.data | 5 |
| `\mathrm{ek}` |  | fixed | context: …is continuous; (2) $\mathrm{ek}$ is integrable for $\mathrm{vm}$; (3) $\mathrm{ek}(\mathrm{gq}^{-1})=\overline{\mathrm{ek}(\mathrm{gq})}$ for every... | s5.shared.isidempotentkernel | s5 | 1 |
| `\mathrm{gb}` |  | fixed | context: …thbb Z$. Assume that for every $\tau\in\mathrm{Tp}$, $l_\tau$ has gap $\mathrm{gb}$ for the signs $s$ (as in (a) of [[the definitions for the Besse... | s5.shared.existsishcparamofhasgap | s5 | 1 |
| `\mathrm{LF}` |  | generic | the level forms LF(P, H, chi; c, e) | s5.defs.forms | s5.defs | 3 |
| `\mathrm{lift}` |  | generic | the fixed lift of residues lift(s) in K_0 | s5.defs.unitary | s5.defs | 8 |
| `\mathrm{num}` |  | generic | the numbering num: R -> {0..r-1} | s5.defs.weights | s5.defs | 5 |
| `\mathrm{ord}_w` |  | fixed | context: …$\varpi_w\in E_w$: an element with $v_w(\varpi_w)=\exp(-1)$, that is $\mathrm{ord}_w(\varpi_w)=1$ in the notation of (a) of [[the integers of a com... | s5.shared.heckecharatunif | s5 | 13 |
| `\mathrm{rd}_E` |  | fixed | context: …L'}{L}(1,\chi_K)$ the constant of the [[admissible data\|s4.data]] and $\mathrm{rd}_E=\|\mathrm{disc}\,E\|^{1/[E:\mathbb Q]}$ the root discriminant... | s5.defs.omega | s5.defs | 2 |
| `\mathrm{red}` |  | generic | reduction mod w, red_w: K_0 -> GL_n(k_w) | s5.defs.unitary | s5.defs | 3 |
| `\mathrm{rk}` |  | fixed | context: …mathrm{pr}$ on $\mathrm{Rw}$ with signs $\mathrm{sg}_\mathrm{Rw}$ let $\mathrm{rk}^{\mathrm{all}}(i)=\#\{i':\mathrm{pr}(i')<\mathrm{pr}(i)\}-\#\{i'... | s5.defs.theta.datum.defs | s5.defs | 6 |
| `\mathrm{sgn}` |  | fixed | context: …scr Z}(z)$ for $l\in\mathrm{Lat}(\mathscr Z)$, $z\in\mathbb C$, where $\mathrm{sgn}(l)=1$ if $l/2\in\mathrm{Lat}(\mathscr Z)$ and $\mathrm{sgn}(l)=... | s4.data.c0.cm | s4.data | 5 |
| `\mathrm{St}` |  | fixed | context: …is taken to be $0$ when infinitely many of its terms are nonzero. Let $\mathrm{St}(\mathrm{fn})=\{\mathsf v\in\mathsf H:\mathrm{fn}(\mathsf u\maths... | s5.shared.classintegraleqofle | s5 | 3 |
| `\mathrm{TK}` |  | fixed | context: …**Lemma (lifts of forms commute with right translation).** *Let $\mathrm{TK}=(\omega,\theta)$ be a theta kernel for hermitian spaces with a point $... | s5.shared.formrepformlift | s5 | 2 |
| `\mathrm{TK}` |  | fixed | context: …on of a lift, for a translated datum proportional to another).** *Let $\mathrm{TK}=(\omega,\theta)$, $S$, $S'$, $X_\circ$, $e$, $e'$, the arrow $\P... | s5.C.shared.formrepformliftofeqsmul | s5.C | 2 |
| `\mathrm{tops}` |  | fixed | the tops: infinite places tau with cl_{N_0}(tau) = 1 | s4.data | s4.data | 1 |
| `\mathrm{vac}` |  | fixed | context: …nents $x_{i,w}$ at the infinite places $w$ and finite part $x_{i,f}$: $\mathrm{vac}(x)=\exp\bigl(-\sum_i\sum_w\pi\operatorname{Im}(\Phi_w(\jmath))\... | s4.data.c0.inner | s4.data | 3 |
| `\mathrm{vac}` |  | fixed | context: …mathrm{FH}(x)\mathrm{vac}$, over the finite adelic vectors $x$, where $\mathrm{vac}$ is the vacuum and $\mathrm{FH}(x)=\psi_f\bigl(\tfrac12c_0\jmat... | s5.defs.theta.datum.defs | s5.defs | 3 |
| `\mathrm{wt}` |  | fixed | context: …nd $l'=(l'_\tau)_\tau$, $l'_\tau:n'\to\mathbb Z$, and integer weights $\mathrm{wt}=(\mathrm{wt}_\tau)_\tau$, $\mathrm{wt}'=(\mathrm{wt}'_\tau)_\tau... | s5.defs.theta.datum.defs | s5.defs | 5 |
| `\mathsf{c}` |  | fixed | the column weight c_tau(h) | s5.defs.weights | s5.defs | 13 |
| `\mathsf{c}` |  | fixed | context: …i}$ and $n'=(n'_\tau)_{\tau\in\Phi}$ families of finite row sets, and $\mathsf c=(\mathsf c_\tau(h))_{\tau\in\Phi,\,h\in\mathbb N}$ natural numbers... | s5.shared.refl | s5 | 13 |
| `\mathsf{e}` |  | fixed | context: …in the sense of [[the coefficient lemma\|s5.A.projsize.coef]]: writing $\mathsf e(\mathfrak t)$ for the coefficient of $\mathfrak t\in\mathsf J$ in... | s5.shared.ischar | s5 | 2 |
| `\mathsf{f}` |  | generic | the indices f_1..f_varrho, f*_1..f*_varrho of R | s5.defs.weights | s5.defs | 5 |
| `\mathsf{G}` |  | fixed | the finite group G = prod_{x in C} GL_R(k_{w_x}) | s5.defs.chosen | s5.defs | 12 |
| `\mathsf{h}` |  | fixed | h = 2 h_2 | s5.defs.weights | s5.defs | 5 |
| `\mathsf{R}` |  | fixed | the index set of r elements | s5.defs.weights | s5.defs | 13 |
| `\mu` |  | generic | automorphic characters of U(1) (mu_vartheta, mu^flat, mu^omega, mu^0_j) | s5.defs.twist | s5.defs | 15 |
| `\nu` |  | generic | nu_j the characters of the lifts | s5.defs.twist | s5.defs | 9 |
| `\omega` |  | generic | the residue characters omega_w (s5.pair.defs: a weight omega) | s5.defs.chosen | s5.defs | 11 |
| `\omega_w` |  | fixed | omega_w = T_w^{M_omega} (1 off the chosen places) | s5.defs.chosen | s5.defs | 6 |
| `\Phi` |  | generic | the group of infinite places of E; Phi_v the CM type embeddings (s5.defs.field) | s4.data | s4.data | 7 |
| `\Phi` |  | generic | context: …3. there is a meromorphic function $\Phi$ on $\mathbb C$ with $\Phi(s)=\int_0^\infty \mathcal E(v)e^{(1-s)v}\,dv$ for $\operatorname{Re}s>2$;… | def.polar | shared | 7 |
| `\Phi_v` |  | generic | the fixed complex embedding of E inducing the infinite place v (CM type) | s5.defs.field | s5.defs | 8 |
| `\phi` |  | generic | phi = cl_{2^{eta+1}} (three-term condition) | s4.data | s4.data | 1 |
| `\pi` |  | generic | the action pi of G on principal forms | s5.defs.chosen | s5.defs | 36 |
| `\psi` |  | generic | the tame part psi = (psi_w)_w of a character | s5.defs.twist | s5.defs | 34 |
| `\psi_w` |  | generic | context: …ers $\psi_w$ of $k_w$, $\mu$ has *weight $e$ and tame part $\psi$* if $\psi_w=1$ for all but finitely many $w$ and $\mu(u)=\prod_vu_v^{e(v)}\prod_w... | s5.defs.twist | s5.defs | 11 |
| `\rho` |  | generic | right translation (rho(k)F)(g) = F(g(1,k)) | s5.defs.forms | s5.defs | 35 |
| `\sigma` |  | generic | an infinite place of E (sigma, tau, rho thick places); Aut C in Section 5 | s4.data | s4.data | 16 |
| `\tau` |  | generic | an infinite place of E (a top) | s4.data | s4.data | 17 |
| `\Theta` |  | fixed | Theta_vartheta, the chain of twisted theta lifts | s5.defs | s5.defs | 1 |
| `\theta_j` |  | fixed | the theta functional of Hom(Y_j, Y_{j+1}) | s5.defs.theta | s5.defs | 6 |
| `\varphi` |  | generic | an algebraic form phi: G_f -> C^I | s5.defs.forms | s5.defs | 25 |
| `\varpi` |  | fixed | context: …**Unimodularity of the graded lattice.** *Let $0\le j<m$, let $A$ and $\varpi$ be units of $\mathbb A_f$ and $u$ an element of $\mathbb A_f$ with $u… | s5.defs.theta.spaces.unimod | s5.defs | 3 |
| `\varrho` |  | fixed | varrho = floor(m/2) - 1 (truncated) | s5.defs.weights | s5.defs | 2 |
| `\varsigma` |  | generic | the row parameter varsigma_tau(a) | s5.defs.weights | s5.defs | 11 |
| `\varsigma_\tau` |  | generic | context: …-j\ge0$ and $a-k-j$ is even, and $+1$ otherwise; the row parameter is $\varsigma_\tau(a)=\lfloor k/2\rfloor-1-a$ if $a+1<k$ and $\varsigma_\tau(a)=... | s5.defs.weights | s5.defs | 4 |
| `\vartheta` |  | generic | an m-fold twist (tame character) | s5.defs | s5.defs | 40 |
| `\Xi_c` |  | fixed | Green's class function of the label c | s5.defs.chosen | s5.defs | 8 |
| `\xi` | **R** | fixed | Dirichlet characters [reserved] | Step 18 worker brief | paper | 12 |
| `\zeta` |  | generic | context: …ta\ge0$ be an integer, with $N_1=3^{c'}2^{\eta}N_0$, $E=K(\zeta)$ and $\zeta=\zeta_{N_1}$ formed from it as in [[the places as a group\|s4.remeq.id... | s5.shared.differentgeneral | s5 | 5 |
| `\zeta_N_1` |  | fixed | a primitive N_1-th root of unity | s4.data | s4.data | 2 |
| `A` |  | generic | context: …- *Area and hermitian form.* $A(\mathscr Z)=\|\operatorname{Im}(\bar o_1o_2)\|>0$, and $H(l,z)=\frac{\pi}{A(\mathscr Z)}\,z\,\bar l$ for $l,z\in\ma... | s4.data.c0.cm | s4.data | 43 |
| `a` |  | fixed | the least multiple of N_1 that is >= xb | s4.data | s4.data | 65 |
| `a` |  | generic | context: …c\in \mathrm{Cl}}A_{ac}B_{bc}+\mathrm g_1[a=b]$, $[a=b]$ being $1$ if $a=b$ and $0$ otherwise, with $\mathrm s_{ab}=1$ if $\mathrm{sg}_\mathrm{Rw… | s5.defs.theta.datum.defs | s5.defs | 65 |
| `a_1` |  | fixed | context: …r), and two complex numbers $\mathrm{tq}=\mathrm{tq}(\mathscr Z)$ and $a_1=a_1(\mathscr Z)$, such that, with $\wp$ the Weierstrass function and $g_... | s4.data.c0.cm | s4.data | 1 |
| `b` |  | fixed | the scale b = e^{log b} of the admissible data | s4.data | s4.data | 48 |
| `b` |  | generic | context: …string indices $(b,c)$ the entry $1$ if $c=b'$ and $b\ne c$, $-N$ if $b=c=b'$, and $0$ otherwise; and $0$ between $X_j$ and the string.… | s5.defs.theta.spaces.defs | s5.defs | 48 |
| `b'` |  | fixed | context: …j=r+jt=\#Y_j$). Indices of $Y_j$ are written through $\mathrm{ix}_j$; $b'=\mathsf l_j-1-b$ for a string index $b$.… | s5.defs.theta.spaces.defs | s5.defs | 2 |
| `b_1` |  | fixed | the least multiple of N_1 that is >= a/x | s5.defs | s5.defs | 6 |
| `b_2` |  | fixed | the least multiple of N_1 that is >= a/x_1 | s5.defs | s5.defs | 3 |
| `C` |  | fixed | the set of chosen places (i, w) | s5.defs.chosen | s5.defs | 22 |
| `c` |  | fixed | the constant c = C_0 + (2d+6) + N_0 + \|c_CS\| + ... ; in Section 5 also labels c, c_x and column letters | s4.data | s4.data | 61 |
| `c` |  | generic | context: …for $p\in X_j$; at a pair of string indices $(b,c)$ the entry $1$ if $c=b'$ and $b\ne c$, $-N$ if $b=c=b'$, and $0$ otherwise; and $0$ between $X… | s5.defs.theta.spaces.defs | s5.defs | 61 |
| `c'` |  | fixed | c' = floor(log_3 eta) + 5 | s4.data | s4.data | 14 |
| `c_x` |  | fixed | the labels of a good family (c_x)_{x in C} | s5.defs.chosen | s5.defs | 8 |
| `d` |  | fixed | the fixed prime d = 7 mod 8 (parameter) | def.lambda | shared | 39 |
| `E` |  | fixed | the field E = K(zeta_{N_1}) | s4.data | s4.data | 95 |
| `E` |  | generic | context: …**The field and its places.** $E=K(\zeta_{N_1})$ is the field of the [[admissible data\|s4.data]]; it is a CM field, an… | s5.defs.field | s5.defs | 95 |
| `E` |  | generic | context: …nent).** *Let $\eta\ge0$ be an integer, with $N_1=3^{c'}2^{\eta}N_0$, $E=K(\zeta)$ and $\zeta=\zeta_{N_1}$ formed from it as in [[the places as a g... | s5.shared.differentgeneral | s5 | 95 |
| `E_w` |  | generic | the completion of E at w | s5.defs.field | s5.defs | 33 |
| `e` |  | generic | e_j the determinant exponents; e a weight exponent (c, e); e_c label idempotents; e_V vacua | s5.defs.weights | s5.defs | 59 |
| `e` |  | generic | context: …ts $0$ and finite part $(\alpha y_i)_i$, so the exponential factor is $e^0=1$, the condition reads $y_i\in\widehat{\mathcal O}_E$ for every $i$, an… | s4.data.c0.inner | s4.data | 59 |
| `e'` |  | generic | context: …he pair theta kernel\|s5.C.vol.rows.crude.grid.lib.hom]]); let $e$ and $e'$ be functions on $G_\infty(s)$ and $G_\infty(s')$, and $\Phi_\star\in… | s5.shared.formrepformlift | s5 | 9 |
| `e_c` |  | fixed | the label idempotent of a label c | s5.defs.chosen | s5.defs | 17 |
| `e_c_x` |  | generic | context: …where $e_{c_x}(\mathfrak s_x)$ is the coefficient of $\mathfrak s_x$ in $e_{c_x}$.… | s5.defs.chosen | s5.defs | 2 |
| `e_l` |  | generic | the discrete-series kernel product e_l | s5.defs.forms | s5.defs | 5 |
| `F` |  | generic | an automorphic form F: G -> C (generic letter for forms) | s5.defs.forms | s5.defs | 59 |
| `F` |  | generic | context: …_{N_1}$ its derivative, $\mathrm{dv}=\mathrm{cyc}'_{N_1}(\zeta)$, and $F=\mathbb Q(\zeta)\subseteq E$. Then:*… | s5.shared.differentgeneral | s5 | 59 |
| `F` |  | generic | context: …* *Let $H\in\mathbb C$ be nonzero and algebraic over $\mathbb Q$, let $F=\mathbb Q(H)\subseteq\mathbb C$, $n=[F:\mathbb Q]$, and $N=N_{F/\mathbb Q}... | s5.C.ht.emb | s5.C | 59 |
| `F_\varphi` |  | fixed | context: …iagram $\mathsf c_v$ in row $p$). For an algebraic form $\varphi$ put $F_\varphi(g)=(v^+)^*\,W\,\mathcal W_{\mathsf c,e}\bigl((\overline{(g_\infty^... | s5.defs.forms | s5.defs | 8 |
| `f` |  | fixed | the number of infinite places of E | s4.data | s4.data | 113 |
| `G` |  | fixed | G(s) = G_infty(s) x G_f; G = G(s) in s5.defs.forms | s5.defs.unitary | s5.defs | 82 |
| `G_\infty` |  | fixed | G_infty(s), the archimedean unitary group | s5.defs.unitary | s5.defs | 7 |
| `G_f` |  | fixed | G_f = U(1)(A_f), the finite unitary group | s5.defs.unitary | s5.defs | 69 |
| `g` |  | fixed | g = g_0 g_1 (the level of the rows) | s5.defs | s5.defs | 83 |
| `g_0` |  | fixed | the prime g_0 of the data | s4.data | s4.data | 8 |
| `g_1` |  | fixed | the prime g_1 of the data | s4.data | s4.data | 8 |
| `g_i` |  | fixed | the primes g_0, g_1 of the data | s4.data | s4.data | 5 |
| `H` |  | generic | a subgroup H of prod GL_n(k_w) cutting out a level; H_vartheta the level of the last stage | s5.defs.forms | s5.defs | 26 |
| `H` |  | generic | context: …mitian form.* $A(\mathscr Z)=\|\operatorname{Im}(\bar o_1o_2)\|>0$, and $H(l,z)=\frac{\pi}{A(\mathscr Z)}\,z\,\bar l$ for $l,z\in\mathbb C$.… | s4.data.c0.cm | s4.data | 26 |
| `h` |  | generic | context: …nite place $\tau$ and $h\in\mathbb N$, $\mathsf c_\tau(h)$ is: $a$ if $h=1$ and $\tau$ is a top, $0$ if $h=1$ and $\tau$ is not a top; otherwise… | s5.defs.weights | s5.defs | 75 |
| `h_2` |  | fixed | h_2 = r^8 | s5.defs | s5.defs | 14 |
| `I` |  | generic | I = I(n, c), the Weyl indices | s5.defs.forms | s5.defs | 17 |
| `I_n` |  | generic | the standard definite space | s5.defs.unitary | s5.defs | 44 |
| `i` |  | generic | context: …10. *congruence:* $g_i\equiv1\pmod{N_1d}$ for $i=0,1$;… | s4.data | s4.data | 81 |
| `j` |  | generic | context: …r cases. The *determinant exponent* of stage $j$ is $e_j(\tau)=0$ for $j=0$ and $e_j(\tau)=\lfloor n_{j-1}/2\rfloor-w_j(\tau)\in\mathbb Z$ for $j… | s5.defs.weights | s5.defs | 65 |
| `K` |  | fixed | the field K = Q(sqrt(-d)); in Section 5 also K_0, K(w,H), K_col for levels | def.lambda | shared | 28 |
| `K` |  | generic | context: …group $H\subseteq\prod_iGL_n(k_{w_i})$, the *level cut out by $H$* is $K(w,H)=\{\mathsf k\in K_0:(\mathrm{red}_{w_i}\mathsf k)_i\in H\}$; for $H=\{... | s5.defs.unitary | s5.defs | 28 |
| `K'` |  | fixed | context: …thsf q\mathsf u\in K'\}$, and let the* class sum *of $\mathrm{fn}$ at $K'$ be*… | s5.shared.classintegraleqofle | s5 | 15 |
| `K_0` |  | fixed | K_0 = G_f cap GL_n(O-hat) | s5.defs.unitary | s5.defs | 41 |
| `k` | **R** | fixed | the rank k = r + 1 - m | s4.data | s4.data | 13 |
| `k` | **R** | generic | context: …tegers and weights of the data.** For [[admissible data\|s4.data]] put $k=r+1-m$, $t=5r$, $h_2=r^8$, $\mathsf h=2h_2$, $n_j=k+j(t+1)$, $\varrho=\lf... | s5.defs.weights | s5.defs | 13 |
| `k` | **R** | fixed | the rank k = r + 1 - m [reserved] | Step 18 worker brief | paper | 13 |
| `k_w` |  | generic | the residue field O_w / w | s5.defs.field | s5.defs | 23 |
| `l` |  | fixed | a type family l = (l_v)_v of functions l_v: n -> Z (also the block index of chi_vartheta) | s5.defs.forms | s5.defs | 31 |
| `l` |  | generic | context: …$\mathrm{ew}:\mathrm{Tp}\to\mathbb Z$, $\mathrm{gp}\in\mathbb R$, and $l=(l_\tau)_{\tau\in\mathrm{Tp}}$ functions $l_\tau:n\to\mathbb Z$. Assume (h... | s5.shared.existsishcparamofle | s5 | 31 |
| `l` |  | generic | context: …ows $n_\tau=n$ at every $\tau\in\Phi$, with complex coefficients. Let $l=(l_\tau)_{\tau\in\Phi}$ be any family of functions $l_\tau:n\to\mathbb Z$,... | s5.C.shared.starhighestvector | s5.C | 31 |
| `l_v` |  | fixed | context: …njective, and for each $i\in n$ there is $p\in\{0,\dots,\#n-1\}$ with $l_v(i)=2(e_v+\lambda_v(p))+\#n-1-2p$, $\lambda_v(p)$ the weight of the diagr... | s5.defs.forms | s5.defs | 1 |
| `M_\omega` |  | fixed | M_omega = (N_0 d)^{eta+6} | s4.data | s4.data | 5 |
| `M_\omega` |  | fixed | context: …*Residue characters.* Let $M_\omega=(N_0d)^{\eta+6}$. For a chosen $w$ a character $T_w$ of $k_w^\times$ of order exactly… | s5.defs.chosen | s5.defs | 5 |
| `m` |  | fixed | the number of theta lifts, m = 2^{j+1}, sqrt x <= m <= 2 sqrt x | s4.data | s4.data | 41 |
| `m` |  | generic | context: …A *twist* is a tame character with $\psi_w\ne1$ for all $w\in Q$; an *$m$-fold twist* is a twist with $\psi_w^n\ne1$ for all $w\in Q$ and all $… | s5.defs.twist | s5.defs | 41 |
| `m'` |  | fixed | context: …\mathrm{tops}$ ([[Lemma 4.2.5\|s4.remeq.places]]). By condition 7 with $m'=N_03^{c'}$, every thick place has class $-1$ modulo $N_03^{c'}$. The ran... | s4.data | s4.data | 2 |
| `N` |  | fixed | the level prime N (N = 1 mod M_omega^2, lambda <= log N <= lambda + sqrt(log b)) | s5.defs.level | s5.defs | 25 |
| `N` |  | generic | context: …bb Q$, let $F=\mathbb Q(H)\subseteq\mathbb C$, $n=[F:\mathbb Q]$, and $N=N_{F/\mathbb Q}(H)\in\mathbb Q$ the norm of $H$ from $F$ to $\mathbb Q$. L... | s5.C.ht.emb | s5.C | 25 |
| `N_0` |  | fixed | the parameter N_0 (Theorem 3.1) | s4.data | s4.data | 5 |
| `N_1` |  | fixed | N_1 = 3^{c'} 2^eta N_0 | s4.data | s4.data | 9 |
| `n` |  | generic | context: …da(n)$. Concretely, for $n\equiv1$ mod $M$: $\lambda_M(n)=2\log p$ if $n=p^j$ with $(p/d)=-1$ and $j$ odd; $\lambda_M(n)=\log d$ if $n$ is a power… | def.lambda | shared | 122 |
| `n` |  | generic | context: …$V$ be a standard hermitian space over $E$ with basis indexed by $I$, $n=\#I$, and $\mathcal S(V)$, $e_V$, $\varrho_V$, $\theta_V$, $[\,\cdot\,]$,… | s4.data.c0.inner | s4.data | 122 |
| `n` |  | generic | context: …**Hermitian spaces and unitary groups.** Let $n$ be a finite index set. For a commutative ring $R$ with involution and… | s5.defs.unitary | s5.defs | 122 |
| `n` |  | generic | context: …ter with a lower bound comes from a weight).** *Let $\mathrm{Tp}$ and $n$ be finite index sets, $\mathrm{Nn}=\#n$, $s:n\to\{\pm1\}$ signs, $\ma… | s5.shared.existsishcparamofle | s5 | 122 |
| `n` |  | generic | context: …d algebraic over $\mathbb Q$, let $F=\mathbb Q(H)\subseteq\mathbb C$, $n=[F:\mathbb Q]$, and $N=N_{F/\mathbb Q}(H)\in\mathbb Q$ the norm of $H$ fro... | s5.C.ht.emb | s5.C | 122 |
| `n'` |  | fixed | context: …are reflexive.** *Let $\Phi$ be a set, $n=(n_\tau)_{\tau\in\Phi}$ and $n'=(n'_\tau)_{\tau\in\Phi}$ families of finite row sets, and $\mathsf c=(\ma... | s5.shared.refl | s5 | 30 |
| `P` |  | generic | a system of places P | s5.defs.forms | s5.defs | 26 |
| `P_\vartheta` |  | fixed | the system of places of the twist | s5.defs.theta | s5.defs | 5 |
| `p` |  | generic | p_j the stage types (also primes p, pairs p of s5.C.tw.fit) | s5.defs.weights | s5.defs | 38 |
| `p` |  | generic | context: …e $p\mid N_0$, as $2$ and $3$ divide $18480$, which divides $N_0$; if $p=2$, $p\mid N_0/8$ as $N_0/8$ is even, and if $p$ is odd, $p\mid N_0=8\cd… | s4.data | s4.data | 38 |
| `Q` |  | generic | the finite set of places of a tame character | s5.defs.twist | s5.defs | 17 |
| `q` |  | generic | context: …ng index $b$ and $q\in X_j$, $\mathrm{scl}_j(\bar\pi_N\pi_N)^{-1}$ if $q=\ast$ and $b=b'$ (only when $\mathsf l_j$ is odd), and $0$ otherwise; for s… | s5.defs.theta.spaces.defs | s5.defs | 21 |
| `q_w` |  | generic | the absolute norm #k_w of the finite place w | s5.defs.field | s5.defs | 25 |
| `R` |  | generic | context: …h $\iota$ exist: apply Lemma [[the extension lemma\|s5.C.ht.ext]] with $R=\mathbb Q$, $f$ the inclusion $\mathbb Q\to\mathbb C$ and $g$ the unique ... | s5.C.ht.def | s5.C | 26 |
| `r` |  | fixed | the rank r of the data, r = 3^{q+1}, x^5 <= r <= 3x^5 | s4.data | s4.data | 51 |
| `S_\mathsf{c}` |  | fixed | context: …{\mathsf c,e}(g)=\prod_v\det(g_v)^{e_v}\cdot S_{\mathsf c}(g)$, where $S_{\mathsf c}(g)$ is the $I\times I$ matrix by which $(g_v)_v$ acts on Weyl'... | s5.defs.forms | s5.defs | 3 |
| `s` |  | generic | context: …operatorname{Re}s>1$, continued to $\mathbb C$ (with a simple pole at $s=1$ when $\chi$ is principal). We write $\tilde L(s,\chi)=L(s,\chi)$ when… | def.L | shared | 43 |
| `s` |  | generic | context: …*From forms to algebraic forms.* Let $V=I_n$ (so $s=1$) and let $l$ be twice a Harish-Chandra parameter of $(\mathsf c,e)$ (… | s5.defs.forms | s5.defs | 43 |
| `s_1` |  | generic | context: …y the library for $\mathscr Z_0$ in [[Chowla–Selberg\|s4.data.c0.cs]]. $s_1=s_0/u_0$, $r_0=\sqrt{2\pi/\sqrt d}>0$ (so $\|r_0\|^2=2\pi/\sqrt d$), an... | s4.data.c0.scale | s4.data | 1 |
| `T` | **R** | fixed | subsets of the finite group G (sans G); T_w the residue characters, T_1..T_j the copies (blocks) of {0..t-1} in Y_j [reserved] | Step 18 worker brief | paper | 7 |
| `T_w` |  | fixed | the residue character of order M_omega^2 at a chosen place | s5.defs.chosen | s5.defs | 1 |
| `t` |  | fixed | t = 5r (block size) | s5.defs.weights | s5.defs | 34 |
| `U` |  | generic | unitary groups U(J), U(k), U(r), U(1); U_n(E) | s5.defs.unitary | s5.defs | 49 |
| `U_n` |  | generic | context: …$, with all signs $+1$; its rational points in $G_f$ are the image of $U_n(E)=\{\digamma\in GL_n(E):\digamma^{\mathsf H}\digamma=1\}$. A space is *... | s5.defs.unitary | s5.defs | 7 |
| `u` |  | generic | the matrix u over the jmath-adic integers of the index | s5.defs | s5.defs | 85 |
| `u_2` |  | generic | context: …ar-ordered ring (Mathlib's StarOrderedRing: $u_1\le u_2$ exactly when $u_2=u_1+\mathrm{nn}$ for some $\mathrm{nn}$ in the additive closure of the e... | s5.C.shared.fockpairingstarselfpos | s5.C | 4 |
| `V` |  | generic | context: …data inner product, the vacuum function and vacuum expansions.** Let $V$ be a standard hermitian space over $E$ with basis indexed by $I$, $n=… | s4.data.c0.inner | s4.data | 40 |
| `V` |  | generic | context: …hermitian space with a point* (of rank $\#n$ and signs $s$) is a pair $V=(J,x)$ with $J\in M_n(E)$ and $x\in GL_n(\mathbb A)$ such that $x^{\mathsf H… | s5.defs.unitary | s5.defs | 40 |
| `v` |  | generic | an infinite place of E | s5.defs.field | s5.defs | 86 |
| `v` |  | generic | context: …- *Finite images.* For a finite set $I$ and $v=(v_i)_{i\in I}\in E^I$, $v^\natural=(\alpha^{-1}v_i)_{i\in I}\in\mathbb A_f(E)^I$.… | s4.data.c0.frames | s4.data | 86 |
| `v_w` |  | generic | context: …E$ the library fixes a uniformizer $\varpi_w\in E_w$: an element with $v_w(\varpi_w)=\exp(-1)$, that is $\mathrm{ord}_w(\varpi_w)=1$ in the notatio... | s5.shared.heckecharatunif | s5 | 3 |
| `W` |  | generic | the Gram matrix W of s5.pair.defs | s5.defs.forms | s5.defs | 30 |
| `w` |  | generic | the nominal weight w(sigma) = a/x or a/x_1; in Section 5 also finite places w | s4.data | s4.data | 117 |
| `w` |  | generic | context: …**The level prime.** Let $w(\sigma)$ be the nominal weight of the [[admissible data\|s4.data]], $g=g_0g_1$,… | s5.defs.level | s5.defs | 117 |
| `w_j` |  | fixed | the weight w_j(sigma) = beta(sigma) + j h + h_2 | s5.defs.weights | s5.defs | 5 |
| `w_x` |  | fixed | the chosen place w of x = (i, w) in C | s5.defs.chosen | s5.defs | 34 |
| `x` |  | fixed | the scale x = e^{log x} of the admissible data | s4.data | s4.data | 87 |
| `x` |  | generic | context: …g_i\in w\}$ (the chosen places above $g_0$ and above $g_1$), and, for $x=(i,w)\in C$, $w_x=w$. Basic facts on $C$ (finite, $f$ places above each $g... | s5.defs.chosen | s5.defs | 87 |
| `x_1` |  | fixed | the scale x_1 = e^{log x_1} of the admissible data | s4.data | s4.data | 4 |
| `Y` |  | generic | Y_j the stage index sets / spaces | s5.defs.weights | s5.defs | 14 |
| `Y_0` |  | fixed | the hermitian space of stage 0 (rows live on it) | s5.defs.chosen | s5.defs | 4 |
| `y` |  | generic | context: …A family $y=(y_{\ell,\iota})_{(\ell,\iota)\in\mathbb I}$ of complex numbers has **height at most** $c\in\mathbb R$ if there ar… | s5.C.ht.def | s5.C | 96 |
| `z` |  | generic | the index z of R (s5.defs.columns: z_w the central translations) | s5.defs.weights | s5.defs | 58 |
| `z` |  | generic | context: …e are used: it is multiplicative, $\\|z\\|\ge0$ with $\\|z\\|=0$ only for $z=0$, and $\\|t\\|=\|t\|_\ell$ for $t\in\mathbb Q_\ell$. Let $\mathbb I$... | s5.C.ht.def | s5.C | 58 |

## s5.scale (126 symbols)

| symbol | R | tier | meaning | defining node | scope | uses |
|---|---|---|---|---|---|---|
| `\beta` |  | fixed | context: …\in E$ be the primitive $N_1$-th root of unity with $E=K(\zeta)$, and $\beta=P_1'(\zeta)$. Then: (i) $\zeta,\beta\in\mathcal O_E$, and $\beta\beta_... | s5.scale.rd.cyc | s5.scale | 4 |
| `\ell` |  | generic | l = log b (Lemma 5.2) | s5.scale.defs | s5.scale | 8 |
| `\eta` |  | generic | context: …p layer's definition of the data): $\eta\le32X$, and $m=2^{j+1}$ with $\eta=22(j+1)$ for some integer $j\ge0$. So $\eta\ge22$ and… | s5.scale.defs | s5.scale | 6 |
| `\mathcal{O}_L_2` |  | fixed | context: …of $\mathcal O_{L_2}$ defined in Mathlib (the inverse of the dual of $\mathcal O_{L_2}$ for the trace form of $L_2/L_1$); only the facts below are ... | s5.scale.rd.defs | s5.scale | 2 |
| `\mathfrak{D}` |  | fixed | context: …athcal O_{L_2}$. $(\alpha)(\alpha')=(\alpha\alpha')$. The *different* $\mathfrak D(L_2/L_1)$ is the ideal of $\mathcal O_{L_2}$ defined in Mathlib ... | s5.scale.rd.defs | s5.scale | 6 |
| `\mathfrak{f}` |  | fixed | context: …D(L_2/L_1)=(g'(x))$. If $\mathcal O_{L_1}[x]=\mathcal O_{L_2}$, then $\mathfrak f=\mathcal O_{L_2}$.… | s5.scale.rd.defs | s5.scale | 2 |
| `\mathrm{mult}` |  | fixed | context: …al* if $\mathrm{emb}_v(L)\subseteq\mathbb R$, and its multiplicity is $\mathrm{mult}(v)=1$ if $v$ is real and $2$ otherwise. $\mathrm{disc}\,L\in\m... | s5.scale.rd.defs | s5.scale | 2 |
| `\mathrm{rd}_E` |  | fixed | context: …*The period $\Omega$.* With $\mathrm{rd}_E=\|\mathrm{disc}\,E\|^{1/[E:\mathbb Q]}$ the root discriminant of $E$,… | s5.scale.defs | s5.scale | 5 |
| `\Omega` |  | fixed | context: …$$\Omega=e^{c_{\mathrm{CS}}}\cdot\frac{2\pi}{\mathrm{rd}_E}.$$… | s5.scale.defs | s5.scale | 5 |
| `\Phi_n` |  | generic | context: …imal polynomial over $\mathbb Z$. (c) For a prime $p$ with $p\mid n$: $\Phi_n(Y^p)=\Phi_{np}(Y)$.… | s5.scale.rd.defs | s5.scale | 2 |
| `a` |  | generic | context: …- *$a$.* $a$ is the least multiple of $N_1$ that is $\ge xb$, so $xb\le a<xb… | s5.scale.sizes | s5.scale | 7 |
| `c` |  | generic | context: …$$c=C_0+(2d+6)+N_0+\|c_{\mathrm{CS}}\|+\sum_{\upsilon}\bigl\|\log\|P_0'(\upsilon)\|\bigr\|,$$… | s5.scale.defs | s5.scale | 6 |
| `c_CS` |  | fixed | context: …atural number fixed elsewhere in the proof (it does not matter here), $c_{\mathrm{CS}}=\gamma-\operatorname{Re}\frac{L'}{L}(1,\chi_K)$ is the const... | s5.scale.defs | s5.scale | 4 |
| `E` |  | generic | context: …d $\mathbb Q(\mu)$, and its ring of integers is $\mathbb Z[\mu]$. For $E=K(\zeta)$, the field of the [[admissible data\|s4.data]] ($\zeta$ a primit... | s5.scale.rd.defs | s5.scale | 10 |
| `f` |  | generic | context: …- *$f$ and $N_1$.* $f=\varphi(N_0)\,\#\mathrm{tops}$ (top layer), and $1\le\… | s5.scale.sizes | s5.scale | 6 |
| `g` |  | generic | context: …$L_1\subseteq L_2$ and $x\in\mathcal O_{L_2}$ with $L_1[x]=L_2$, let $g\in\mathcal O_{L_1}[Y]$ be the minimal polynomial of $x$ over $\mathcal O_{L... | s5.scale.rd.defs | s5.scale | 7 |
| `J` |  | generic | context: …ined in $I$ and in $J$, since each $ab$ lies in both. $I\mid J$ means $J=II'$ for some ideal $I'$; then $J\subseteq I$. For number fields $L_1\subs… | s5.scale.rd.defs | s5.scale | 2 |
| `m` |  | generic | context: …(listed in the top layer's definition of the data): $\eta\le32X$, and $m=2^{j+1}$ with $\eta=22(j+1)$ for some integer $j\ge0$. So $\eta\ge22$ and… | s5.scale.defs | s5.scale | 5 |
| `N` |  | generic | context: …- (M5) *Discriminant and norms.* For a number field $L$: $N(\mathfrak D(L/\mathbb Q))=\|\mathrm{disc}\,L\|$, where $N$ is the absolute norm of idea... | s5.scale.rd.defs | s5.scale | 2 |
| `P_0` |  | generic | context: …* *Put $\mathrm{td}=3^{c'}2^{\eta}$, so $N_1=\mathrm{td}N_0$, and let $P_0=\Phi_{N_0}$. For every infinite place $v$ of $E$, $\upsilon_v=\mathrm{em... | s5.scale.rd.place | s5.scale | 3 |
| `p` |  | generic | context: …n the setting of (M2), $g(x)=0$, and if $p\in\mathcal O_{L_1}[Y]$ has $p(x)=0$, then $p=gh$ for some $h\in\mathcal O_{L_1}[Y]$.… | s5.scale.rd.defs | s5.scale | 5 |
| `v` |  | generic | context: …of $L$ there is a field embedding $\mathrm{emb}_v:L\to\mathbb C$ with $v(\alpha)=\|\mathrm{emb}_v(\alpha)\|$ for all $\alpha\in L$; $v$ is *real* i... | s5.scale.rd.defs | s5.scale | 5 |
| `w` |  | generic | context: …- *$w(\sigma)$.* $w(\sigma)$ is $a/x$ or $a/x_1$. As $x\le x_1$: $w(\sigma)\le a/x\l… | s5.scale.sizes | s5.scale | 6 |
| `X` |  | fixed | X = log x (Lemma 5.2) | s5.scale.defs | s5.scale | 5 |
| `X_1` |  | fixed | X_1 = log x_1 (Lemma 5.2) | s5.scale.defs | s5.scale | 3 |
| `y` |  | generic | context: …L_2}$ with $L_1[x]=L_2$, $p\in\mathcal O_{L_1}[Y]$ with $p(x)=0$, and $y=p'(x)$. If $\mathfrak D(L_2/L_1)\subseteq(y)$, then $\mathfrak D(L_2/L_1)=(y… | s5.scale.rd.gen | s5.scale | 6 |
| `\beta` |  | fixed | beta(sigma) = b_1 (thick) or b_2 (s5.C.tw.fit (b): also a real denominator bound) | s5.defs.weights | s5.defs | 4 |
| `\chi_K` |  | fixed | the Legendre symbol mod d, chi_K(n) = (n/d) | def.lambda | shared | 2 |
| `\chi_K` |  | generic | context: …elf otherwise (those terms vanish anyway: every prime $p\mid N_1$ has $\chi_K(p)=1$ (every such $p$ divides $(d+1)/4$: since $d\equiv N_0/2-1\pmod{... | s4.data | s4.data | 2 |
| `\ell` |  | generic | a prime l (index; Theorem C); in s5.scale, l = log b | s5.defs | s5.defs | 8 |
| `\ell` |  | generic | context: …or several variables). For $g\in\mathbb C[\![X]\!]$ and a linear form $\ell=\sum_yc_yz_y$ in finitely many variables, $g(\ell)$ is the power series... | s4.data.c0.cm | s4.data | 8 |
| `\eta` |  | generic | the exponent eta of the data (Section 5 poincare: also the frame element) | s4.data | s4.data | 6 |
| `\gamma` | **R** | fixed | Euler's constant [reserved] | Step 18 worker brief | paper | 1 |
| `\Lambda` |  | generic | von Mangoldt's function (Section 5: Lambda_j the theta lift integral) | def.lambda | shared | 1 |
| `\mathcal{B}` | **R** | fixed | the budget B = f a (log b)^3 | s4.data | s4.data | 2 |
| `\mathcal{B}` | **R** | fixed | the budget B = f a (log b)^3 [reserved] | Step 18 worker brief | paper | 2 |
| `\mathcal{L}` | **R** | fixed | the unit of error L = log b * B = f a (log b)^4 | s5.defs | s5.defs | 2 |
| `\mathcal{L}` | **R** | fixed | the unit of error L = log b * B = f a (log b)^4 [reserved] | Step 18 worker brief | paper | 2 |
| `\mathcal{O}_E` |  | fixed | the ring of integers of E | s5.defs.field | s5.defs | 2 |
| `\mathrm{Ask}` |  | fixed | Ask_y(tau), the weighted prime sum | s4.data | s4.data | 2 |
| `\mathrm{Ask}_y` |  | fixed | context: …$$\mathrm{Ask}_y(\tau)=\sum_{\nu=1}^{a}\Lambda(\nu)\bigl(1-\chi_K(\nu)\bigr)\max\Bigl(\frac y\nu-w(-\nu\cdot\tau),\,0\Bigr),\qquad \mathrm{Ask}(\ta... | s4.data | s4.data | 2 |
| `\mathrm{dv}_1` |  | fixed | context: …*(i) $\zeta,\mathrm{dv}\in\mathcal O_E$, and $\mathrm{dv}\,\mathrm{dv}_1=N_1$ for some $\mathrm{dv}_1\in\mathcal O_E$; in particular $\mathrm{dv}\n… | s5.shared.differentgeneral | s5 | 1 |
| `\mathrm{mainAsk}` |  | fixed | mainAsk = a(log a - 1 - c_CS - bar w) | s4.data | s4.data | 2 |
| `\mathrm{rd}_E` |  | fixed | context: …L'}{L}(1,\chi_K)$ the constant of the [[admissible data\|s4.data]] and $\mathrm{rd}_E=\|\mathrm{disc}\,E\|^{1/[E:\mathbb Q]}$ the root discriminant... | s5.defs.omega | s5.defs | 5 |
| `\mathrm{rem}` |  | fixed | rem = sum over tops of (Ask(tau) - mainAsk) | s4.data | s4.data | 2 |
| `\mathrm{tops}` |  | fixed | the tops: infinite places tau with cl_{N_0}(tau) = 1 | s4.data | s4.data | 4 |
| `\mathsf{U}` |  | fixed | the cost of one direction | s5.defs | s5.defs | 2 |
| `\mu` |  | generic | automorphic characters of U(1) (mu_vartheta, mu^flat, mu^omega, mu^0_j) | s5.defs.twist | s5.defs | 1 |
| `\nu` |  | generic | nu_j the characters of the lifts | s5.defs.twist | s5.defs | 1 |
| `\Omega` |  | fixed | the period Omega = e^{c_CS} 2 pi / rd_E | s5.defs.omega | s5.defs | 5 |
| `\pi` |  | generic | the action pi of G on principal forms | s5.defs.chosen | s5.defs | 2 |
| `\psi` |  | generic | the tame part psi = (psi_w)_w of a character | s5.defs.twist | s5.defs | 1 |
| `\sigma` |  | generic | an infinite place of E (sigma, tau, rho thick places); Aut C in Section 5 | s4.data | s4.data | 5 |
| `\tau` |  | generic | an infinite place of E (a top) | s4.data | s4.data | 3 |
| `\upsilon` |  | generic | primitive N_0-th roots of unity | s4.data | s4.data | 1 |
| `\varphi` |  | generic | an algebraic form phi: G_f -> C^I | s5.defs.forms | s5.defs | 2 |
| `\varpi` |  | fixed | context: …**Unimodularity of the graded lattice.** *Let $0\le j<m$, let $A$ and $\varpi$ be units of $\mathbb A_f$ and $u$ an element of $\mathbb A_f$ with $u… | s5.defs.theta.spaces.unimod | s5.defs | 5 |
| `\zeta` |  | generic | context: …ta\ge0$ be an integer, with $N_1=3^{c'}2^{\eta}N_0$, $E=K(\zeta)$ and $\zeta=\zeta_{N_1}$ formed from it as in [[the places as a group\|s4.remeq.id... | s5.shared.differentgeneral | s5 | 4 |
| `\zeta_N_1` |  | fixed | a primitive N_1-th root of unity | s4.data | s4.data | 1 |
| `A` |  | generic | context: …- *Area and hermitian form.* $A(\mathscr Z)=\|\operatorname{Im}(\bar o_1o_2)\|>0$, and $H(l,z)=\frac{\pi}{A(\mathscr Z)}\,z\,\bar l$ for $l,z\in\ma... | s4.data.c0.cm | s4.data | 1 |
| `a` |  | fixed | the least multiple of N_1 that is >= xb | s4.data | s4.data | 7 |
| `a` |  | generic | context: …c\in \mathrm{Cl}}A_{ac}B_{bc}+\mathrm g_1[a=b]$, $[a=b]$ being $1$ if $a=b$ and $0$ otherwise, with $\mathrm s_{ab}=1$ if $\mathrm{sg}_\mathrm{Rw… | s5.defs.theta.datum.defs | s5.defs | 7 |
| `a_1` |  | fixed | context: …r), and two complex numbers $\mathrm{tq}=\mathrm{tq}(\mathscr Z)$ and $a_1=a_1(\mathscr Z)$, such that, with $\wp$ the Weierstrass function and $g_... | s4.data.c0.cm | s4.data | 1 |
| `a_j` |  | fixed | a_j = nu_{j+1}(vartheta) u^{floor(#Y_j/2)} | s5.defs.theta | s5.defs | 1 |
| `b` |  | fixed | the scale b = e^{log b} of the admissible data | s4.data | s4.data | 9 |
| `b` |  | generic | context: …string indices $(b,c)$ the entry $1$ if $c=b'$ and $b\ne c$, $-N$ if $b=c=b'$, and $0$ otherwise; and $0$ between $X_j$ and the string.… | s5.defs.theta.spaces.defs | s5.defs | 9 |
| `b_1` |  | fixed | the least multiple of N_1 that is >= a/x | s5.defs | s5.defs | 1 |
| `b_2` |  | fixed | the least multiple of N_1 that is >= a/x_1 | s5.defs | s5.defs | 1 |
| `C_0` |  | fixed | the constant of the jets (s4.data.c0) | s4.data | s4.data | 1 |
| `c` |  | fixed | the constant c = C_0 + (2d+6) + N_0 + \|c_CS\| + ... ; in Section 5 also labels c, c_x and column letters | s4.data | s4.data | 6 |
| `c` |  | generic | context: …for $p\in X_j$; at a pair of string indices $(b,c)$ the entry $1$ if $c=b'$ and $b\ne c$, $-N$ if $b=c=b'$, and $0$ otherwise; and $0$ between $X… | s5.defs.theta.spaces.defs | s5.defs | 6 |
| `c'` |  | fixed | c' = floor(log_3 eta) + 5 | s4.data | s4.data | 4 |
| `c_CS` |  | fixed | c_CS = gamma - Re L'/L(1, chi_K) | s4.data | s4.data | 4 |
| `c_CS` |  | fixed | context: …$\Omega$.** $\Omega=e^{c_{\mathrm{CS}}}\cdot2\pi/\mathrm{rd}_E$, with $c_{\mathrm{CS}}=\gamma-\operatorname{Re}\frac{L'}{L}(1,\chi_K)$ the constant... | s5.defs.omega | s5.defs | 4 |
| `d` |  | fixed | the fixed prime d = 7 mod 8 (parameter) | def.lambda | shared | 8 |
| `E` |  | fixed | the field E = K(zeta_{N_1}) | s4.data | s4.data | 10 |
| `E` |  | generic | context: …**The field and its places.** $E=K(\zeta_{N_1})$ is the field of the [[admissible data\|s4.data]]; it is a CM field, an… | s5.defs.field | s5.defs | 10 |
| `E` |  | generic | context: …nent).** *Let $\eta\ge0$ be an integer, with $N_1=3^{c'}2^{\eta}N_0$, $E=K(\zeta)$ and $\zeta=\zeta_{N_1}$ formed from it as in [[the places as a g... | s5.shared.differentgeneral | s5 | 10 |
| `e` |  | generic | e_j the determinant exponents; e a weight exponent (c, e); e_c label idempotents; e_V vacua | s5.defs.weights | s5.defs | 7 |
| `e` |  | generic | context: …ts $0$ and finite part $(\alpha y_i)_i$, so the exponential factor is $e^0=1$, the condition reads $y_i\in\widehat{\mathcal O}_E$ for every $i$, an… | s4.data.c0.inner | s4.data | 7 |
| `F` |  | generic | an automorphic form F: G -> C (generic letter for forms) | s5.defs.forms | s5.defs | 1 |
| `F` |  | generic | context: …_{N_1}$ its derivative, $\mathrm{dv}=\mathrm{cyc}'_{N_1}(\zeta)$, and $F=\mathbb Q(\zeta)\subseteq E$. Then:*… | s5.shared.differentgeneral | s5 | 1 |
| `f` |  | fixed | the number of infinite places of E | s4.data | s4.data | 6 |
| `g` |  | fixed | g = g_0 g_1 (the level of the rows) | s5.defs | s5.defs | 7 |
| `g_0` |  | fixed | the prime g_0 of the data | s4.data | s4.data | 1 |
| `g_1` |  | fixed | the prime g_1 of the data | s4.data | s4.data | 1 |
| `h` |  | generic | context: …nite place $\tau$ and $h\in\mathbb N$, $\mathsf c_\tau(h)$ is: $a$ if $h=1$ and $\tau$ is a top, $0$ if $h=1$ and $\tau$ is not a top; otherwise… | s5.defs.weights | s5.defs | 2 |
| `h_2` |  | fixed | h_2 = r^8 | s5.defs | s5.defs | 1 |
| `h_main` |  | fixed | the main amount h_main = m k U | s5.defs | s5.defs | 2 |
| `I` |  | generic | I = I(n, c), the Weyl indices | s5.defs.forms | s5.defs | 1 |
| `i` |  | generic | context: …10. *congruence:* $g_i\equiv1\pmod{N_1d}$ for $i=0,1$;… | s4.data | s4.data | 2 |
| `j` |  | generic | context: …r cases. The *determinant exponent* of stage $j$ is $e_j(\tau)=0$ for $j=0$ and $e_j(\tau)=\lfloor n_{j-1}/2\rfloor-w_j(\tau)\in\mathbb Z$ for $j… | s5.defs.weights | s5.defs | 4 |
| `K` |  | fixed | the field K = Q(sqrt(-d)); in Section 5 also K_0, K(w,H), K_col for levels | def.lambda | shared | 7 |
| `K` |  | generic | context: …group $H\subseteq\prod_iGL_n(k_{w_i})$, the *level cut out by $H$* is $K(w,H)=\{\mathsf k\in K_0:(\mathrm{red}_{w_i}\mathsf k)_i\in H\}$; for $H=\{... | s5.defs.unitary | s5.defs | 7 |
| `k` | **R** | fixed | the rank k = r + 1 - m | s4.data | s4.data | 4 |
| `k` | **R** | generic | context: …tegers and weights of the data.** For [[admissible data\|s4.data]] put $k=r+1-m$, $t=5r$, $h_2=r^8$, $\mathsf h=2h_2$, $n_j=k+j(t+1)$, $\varrho=\lf... | s5.defs.weights | s5.defs | 4 |
| `k` | **R** | fixed | the rank k = r + 1 - m [reserved] | Step 18 worker brief | paper | 4 |
| `m` |  | fixed | the number of theta lifts, m = 2^{j+1}, sqrt x <= m <= 2 sqrt x | s4.data | s4.data | 5 |
| `m` |  | generic | context: …A *twist* is a tame character with $\psi_w\ne1$ for all $w\in Q$; an *$m$-fold twist* is a twist with $\psi_w^n\ne1$ for all $w\in Q$ and all $… | s5.defs.twist | s5.defs | 5 |
| `N` |  | fixed | the level prime N (N = 1 mod M_omega^2, lambda <= log N <= lambda + sqrt(log b)) | s5.defs.level | s5.defs | 2 |
| `N_0` |  | fixed | the parameter N_0 (Theorem 3.1) | s4.data | s4.data | 6 |
| `N_1` |  | fixed | N_1 = 3^{c'} 2^eta N_0 | s4.data | s4.data | 5 |
| `n` |  | generic | context: …da(n)$. Concretely, for $n\equiv1$ mod $M$: $\lambda_M(n)=2\log p$ if $n=p^j$ with $(p/d)=-1$ and $j$ odd; $\lambda_M(n)=\log d$ if $n$ is a power… | def.lambda | shared | 3 |
| `n` |  | generic | context: …$V$ be a standard hermitian space over $E$ with basis indexed by $I$, $n=\#I$, and $\mathcal S(V)$, $e_V$, $\varrho_V$, $\theta_V$, $[\,\cdot\,]$,… | s4.data.c0.inner | s4.data | 3 |
| `n` |  | generic | context: …**Hermitian spaces and unitary groups.** Let $n$ be a finite index set. For a commutative ring $R$ with involution and… | s5.defs.unitary | s5.defs | 3 |
| `n` |  | generic | context: …ter with a lower bound comes from a weight).** *Let $\mathrm{Tp}$ and $n$ be finite index sets, $\mathrm{Nn}=\#n$, $s:n\to\{\pm1\}$ signs, $\ma… | s5.shared.existsishcparamofle | s5 | 3 |
| `P` |  | generic | a system of places P | s5.defs.forms | s5.defs | 2 |
| `P_0` |  | fixed | the cyclotomic polynomial of order N_0 | s4.data | s4.data | 3 |
| `p` |  | generic | p_j the stage types (also primes p, pairs p of s5.C.tw.fit) | s5.defs.weights | s5.defs | 5 |
| `p` |  | generic | context: …e $p\mid N_0$, as $2$ and $3$ divide $18480$, which divides $N_0$; if $p=2$, $p\mid N_0/8$ as $N_0/8$ is even, and if $p$ is odd, $p\mid N_0=8\cd… | s4.data | s4.data | 5 |
| `Q` |  | generic | the finite set of places of a tame character | s5.defs.twist | s5.defs | 1 |
| `q` |  | generic | context: …ng index $b$ and $q\in X_j$, $\mathrm{scl}_j(\bar\pi_N\pi_N)^{-1}$ if $q=\ast$ and $b=b'$ (only when $\mathsf l_j$ is odd), and $0$ otherwise; for s… | s5.defs.theta.spaces.defs | s5.defs | 1 |
| `r` |  | fixed | the rank r of the data, r = 3^{q+1}, x^5 <= r <= 3x^5 | s4.data | s4.data | 1 |
| `s` |  | generic | context: …operatorname{Re}s>1$, continued to $\mathbb C$ (with a simple pole at $s=1$ when $\chi$ is principal). We write $\tilde L(s,\chi)=L(s,\chi)$ when… | def.L | shared | 1 |
| `s` |  | generic | context: …*From forms to algebraic forms.* Let $V=I_n$ (so $s=1$) and let $l$ be twice a Harish-Chandra parameter of $(\mathsf c,e)$ (… | s5.defs.forms | s5.defs | 1 |
| `t` |  | fixed | t = 5r (block size) | s5.defs.weights | s5.defs | 6 |
| `u` |  | generic | the matrix u over the jmath-adic integers of the index | s5.defs | s5.defs | 2 |
| `v` |  | generic | an infinite place of E | s5.defs.field | s5.defs | 5 |
| `v` |  | generic | context: …- *Finite images.* For a finite set $I$ and $v=(v_i)_{i\in I}\in E^I$, $v^\natural=(\alpha^{-1}v_i)_{i\in I}\in\mathbb A_f(E)^I$.… | s4.data.c0.frames | s4.data | 5 |
| `w` |  | generic | the nominal weight w(sigma) = a/x or a/x_1; in Section 5 also finite places w | s4.data | s4.data | 6 |
| `w` |  | generic | context: …**The level prime.** Let $w(\sigma)$ be the nominal weight of the [[admissible data\|s4.data]], $g=g_0g_1$,… | s5.defs.level | s5.defs | 6 |
| `w_0` |  | fixed | w_0(sigma) = b_1 + h_2 (thick) or b_2 + h_2 | s5.defs | s5.defs | 4 |
| `x` |  | fixed | the scale x = e^{log x} of the admissible data | s4.data | s4.data | 12 |
| `x` |  | generic | context: …g_i\in w\}$ (the chosen places above $g_0$ and above $g_1$), and, for $x=(i,w)\in C$, $w_x=w$. Basic facts on $C$ (finite, $f$ places above each $g... | s5.defs.chosen | s5.defs | 12 |
| `x_1` |  | fixed | the scale x_1 = e^{log x_1} of the admissible data | s4.data | s4.data | 3 |
| `Y` |  | generic | Y_j the stage index sets / spaces | s5.defs.weights | s5.defs | 4 |

## s5.pair (63 symbols)

| symbol | R | tier | meaning | defining node | scope | uses |
|---|---|---|---|---|---|---|
| `\mathcal{C}` |  | fixed | context: …*Classes and weights.* Let $\mathcal C=\Gamma\backslash G_f/K$ be the set of double cosets $\Gamma gK$, choose a representative $g_c… | s5.pair.defs | s5.pair | 2 |
| `\mathrm{toPoly}` |  | fixed | context: …athrm{toPoly}(v')\rangle=h_\omega\sum_{i,j\in I}v_iW_{ij}v'_j$, where $\mathrm{toPoly}(v)=\sum_i(Wv)_i\mathrm b_i$, $\langle\cdot,\cdot\rangle$ is ... | s5.pair.gram.pair | s5.pair | 5 |
| `\mu_c` |  | generic | context: …hoose a representative $g_c\in G_f$ of each $c\in\mathcal C$, and put $\mu_c=1/\#\bigl(\Gamma\cap g_cKg_c^{-1}\bigr)$. By the [[finiteness lemma\|s... | s5.pair.defs | s5.pair | 2 |
| `\sigma` |  | generic | context: …r $\sigma\in\operatorname{Aut}\mathbb C$ and $v\in\mathbb C^I$, write $\sigma(v)=(\sigma(v_a))_{a\in I}$: $\sigma$ is applied to each coordinate.… | s5.pair.defs | s5.pair | 2 |
| `A_il` |  | fixed | context: …$$A_{il}=\sum_{c\in\mathcal C}\mu_c\,\sigma\bigl(z_i(g_c)\bigr)^*\,W\,\sigma\bigl(z_l(g_c)\bigr).$$… | s5.pair.defs | s5.pair | 2 |
| `I` |  | generic | context: …f groups $GL_{n_0}$ over residue fields at finitely many places). Let $I$ be the finite set of Weyl indices of weight $\omega$ (tuples of stand… | s5.pair.defs | s5.pair | 8 |
| `N_W` |  | fixed | context: …\,v_b$ (conjugate linear in $u$, linear in $v$), and the Gram norm is $N_W(u)=\operatorname{Re}(u^*Wu)$.… | s5.pair.defs | s5.pair | 2 |
| `W` |  | generic | context: …eyl indices of weight $\omega$ (tuples of standard tableaux), and let $W$ be the $I\times I$ integer Gram matrix of Weyl's lattice of weight $\… | s5.pair.defs | s5.pair | 8 |
| `\beta` |  | fixed | beta(sigma) = b_1 (thick) or b_2 (s5.C.tw.fit (b): also a real denominator bound) | s5.defs.weights | s5.defs | 5 |
| `\mathbb{A}_f` |  | generic | the finite adeles of E | s5.defs.field | s5.defs | 1 |
| `\mathcal{C}` |  | fixed | context: …m,\mathsf c^Y)$, its level $K$ is $K(w,H_\vartheta)$, its classes are $\mathcal C=\Gamma\backslash G_f/K$ with $\Gamma$ the image of $U_{n_0}(E)$).... | s5.defs.norm | s5.defs | 2 |
| `\mathrm{covol}` |  | fixed | the covolume covol_sigma | s5.defs | s5.defs | 1 |
| `\mu` |  | generic | automorphic characters of U(1) (mu_vartheta, mu^flat, mu^omega, mu^0_j) | s5.defs.twist | s5.defs | 1 |
| `\omega` |  | generic | the residue characters omega_w (s5.pair.defs: a weight omega) | s5.defs.chosen | s5.defs | 7 |
| `\sigma` |  | generic | an infinite place of E (sigma, tau, rho thick places); Aut C in Section 5 | s4.data | s4.data | 2 |
| `\tau` |  | generic | an infinite place of E (a top) | s4.data | s4.data | 2 |
| `A` |  | generic | context: …- *Area and hermitian form.* $A(\mathscr Z)=\|\operatorname{Im}(\bar o_1o_2)\|>0$, and $H(l,z)=\frac{\pi}{A(\mathscr Z)}\,z\,\bar l$ for $l,z\in\ma... | s4.data.c0.cm | s4.data | 2 |
| `a` |  | fixed | the least multiple of N_1 that is >= xb | s4.data | s4.data | 4 |
| `a` |  | generic | context: …c\in \mathrm{Cl}}A_{ac}B_{bc}+\mathrm g_1[a=b]$, $[a=b]$ being $1$ if $a=b$ and $0$ otherwise, with $\mathrm s_{ab}=1$ if $\mathrm{sg}_\mathrm{Rw… | s5.defs.theta.datum.defs | s5.defs | 4 |
| `b` |  | fixed | the scale b = e^{log b} of the admissible data | s4.data | s4.data | 2 |
| `b` |  | generic | context: …string indices $(b,c)$ the entry $1$ if $c=b'$ and $b\ne c$, $-N$ if $b=c=b'$, and $0$ otherwise; and $0$ between $X_j$ and the string.… | s5.defs.theta.spaces.defs | s5.defs | 2 |
| `c` |  | fixed | the constant c = C_0 + (2d+6) + N_0 + \|c_CS\| + ... ; in Section 5 also labels c, c_x and column letters | s4.data | s4.data | 4 |
| `c` |  | generic | context: …for $p\in X_j$; at a pair of string indices $(b,c)$ the entry $1$ if $c=b'$ and $b\ne c$, $-N$ if $b=c=b'$, and $0$ otherwise; and $0$ between $X… | s5.defs.theta.spaces.defs | s5.defs | 4 |
| `E` |  | fixed | the field E = K(zeta_{N_1}) | s4.data | s4.data | 1 |
| `E` |  | generic | context: …**The field and its places.** $E=K(\zeta_{N_1})$ is the field of the [[admissible data\|s4.data]]; it is a CM field, an… | s5.defs.field | s5.defs | 1 |
| `E` |  | generic | context: …nent).** *Let $\eta\ge0$ be an integer, with $N_1=3^{c'}2^{\eta}N_0$, $E=K(\zeta)$ and $\zeta=\zeta_{N_1}$ formed from it as in [[the places as a g... | s5.shared.differentgeneral | s5 | 1 |
| `f` |  | fixed | the number of infinite places of E | s4.data | s4.data | 9 |
| `G` |  | fixed | G(s) = G_infty(s) x G_f; G = G(s) in s5.defs.forms | s5.defs.unitary | s5.defs | 2 |
| `G_f` |  | fixed | G_f = U(1)(A_f), the finite unitary group | s5.defs.unitary | s5.defs | 3 |
| `g` |  | fixed | g = g_0 g_1 (the level of the rows) | s5.defs | s5.defs | 2 |
| `H` |  | generic | a subgroup H of prod GL_n(k_w) cutting out a level; H_vartheta the level of the last stage | s5.defs.forms | s5.defs | 2 |
| `H` |  | generic | context: …mitian form.* $A(\mathscr Z)=\|\operatorname{Im}(\bar o_1o_2)\|>0$, and $H(l,z)=\frac{\pi}{A(\mathscr Z)}\,z\,\bar l$ for $l,z\in\mathbb C$.… | s4.data.c0.cm | s4.data | 2 |
| `h` |  | generic | context: …nite place $\tau$ and $h\in\mathbb N$, $\mathsf c_\tau(h)$ is: $a$ if $h=1$ and $\tau$ is a top, $0$ if $h=1$ and $\tau$ is not a top; otherwise… | s5.defs.weights | s5.defs | 2 |
| `I` |  | generic | I = I(n, c), the Weyl indices | s5.defs.forms | s5.defs | 8 |
| `i` |  | generic | context: …10. *congruence:* $g_i\equiv1\pmod{N_1d}$ for $i=0,1$;… | s4.data | s4.data | 9 |
| `j` |  | generic | context: …r cases. The *determinant exponent* of stage $j$ is $e_j(\tau)=0$ for $j=0$ and $e_j(\tau)=\lfloor n_{j-1}/2\rfloor-w_j(\tau)\in\mathbb Z$ for $j… | s5.defs.weights | s5.defs | 5 |
| `K` |  | fixed | the field K = Q(sqrt(-d)); in Section 5 also K_0, K(w,H), K_col for levels | def.lambda | shared | 3 |
| `K` |  | generic | context: …group $H\subseteq\prod_iGL_n(k_{w_i})$, the *level cut out by $H$* is $K(w,H)=\{\mathsf k\in K_0:(\mathrm{red}_{w_i}\mathsf k)_i\in H\}$; for $H=\{... | s5.defs.unitary | s5.defs | 3 |
| `K_0` |  | fixed | K_0 = G_f cap GL_n(O-hat) | s5.defs.unitary | s5.defs | 2 |
| `k` | **R** | fixed | the rank k = r + 1 - m | s4.data | s4.data | 1 |
| `k` | **R** | generic | context: …tegers and weights of the data.** For [[admissible data\|s4.data]] put $k=r+1-m$, $t=5r$, $h_2=r^8$, $\mathsf h=2h_2$, $n_j=k+j(t+1)$, $\varrho=\lf... | s5.defs.weights | s5.defs | 1 |
| `k` | **R** | fixed | the rank k = r + 1 - m [reserved] | Step 18 worker brief | paper | 1 |
| `l` |  | fixed | a type family l = (l_v)_v of functions l_v: n -> Z (also the block index of chi_vartheta) | s5.defs.forms | s5.defs | 2 |
| `l` |  | generic | context: …$\mathrm{ew}:\mathrm{Tp}\to\mathbb Z$, $\mathrm{gp}\in\mathbb R$, and $l=(l_\tau)_{\tau\in\mathrm{Tp}}$ functions $l_\tau:n\to\mathbb Z$. Assume (h... | s5.shared.existsishcparamofle | s5 | 2 |
| `n` |  | generic | context: …da(n)$. Concretely, for $n\equiv1$ mod $M$: $\lambda_M(n)=2\log p$ if $n=p^j$ with $(p/d)=-1$ and $j$ odd; $\lambda_M(n)=\log d$ if $n$ is a power… | def.lambda | shared | 3 |
| `n` |  | generic | context: …$V$ be a standard hermitian space over $E$ with basis indexed by $I$, $n=\#I$, and $\mathcal S(V)$, $e_V$, $\varrho_V$, $\theta_V$, $[\,\cdot\,]$,… | s4.data.c0.inner | s4.data | 3 |
| `n` |  | generic | context: …**Hermitian spaces and unitary groups.** Let $n$ be a finite index set. For a commutative ring $R$ with involution and… | s5.defs.unitary | s5.defs | 3 |
| `n` |  | generic | context: …ter with a lower bound comes from a weight).** *Let $\mathrm{Tp}$ and $n$ be finite index sets, $\mathrm{Nn}=\#n$, $s:n\to\{\pm1\}$ signs, $\ma… | s5.shared.existsishcparamofle | s5 | 3 |
| `n_0` |  | fixed | n_0 = #Y_m = r + mt | s5.defs.norm | s5.defs | 3 |
| `P` |  | generic | a system of places P | s5.defs.forms | s5.defs | 4 |
| `p` |  | generic | p_j the stage types (also primes p, pairs p of s5.C.tw.fit) | s5.defs.weights | s5.defs | 1 |
| `p` |  | generic | context: …e $p\mid N_0$, as $2$ and $3$ divide $18480$, which divides $N_0$; if $p=2$, $p\mid N_0/8$ as $N_0/8$ is even, and if $p$ is odd, $p\mid N_0=8\cd… | s4.data | s4.data | 1 |
| `Q` |  | generic | the finite set of places of a tame character | s5.defs.twist | s5.defs | 4 |
| `T` | **R** | fixed | subsets of the finite group G (sans G); T_w the residue characters, T_1..T_j the copies (blocks) of {0..t-1} in Y_j [reserved] | Step 18 worker brief | paper | 1 |
| `u` |  | generic | the matrix u over the jmath-adic integers of the index | s5.defs | s5.defs | 4 |
| `v` |  | generic | an infinite place of E | s5.defs.field | s5.defs | 6 |
| `v` |  | generic | context: …- *Finite images.* For a finite set $I$ and $v=(v_i)_{i\in I}\in E^I$, $v^\natural=(\alpha^{-1}v_i)_{i\in I}\in\mathbb A_f(E)^I$.… | s4.data.c0.frames | s4.data | 6 |
| `W` |  | generic | the Gram matrix W of s5.pair.defs | s5.defs.forms | s5.defs | 8 |
| `w` |  | generic | the nominal weight w(sigma) = a/x or a/x_1; in Section 5 also finite places w | s4.data | s4.data | 2 |
| `w` |  | generic | context: …**The level prime.** Let $w(\sigma)$ be the nominal weight of the [[admissible data\|s4.data]], $g=g_0g_1$,… | s5.defs.level | s5.defs | 2 |
| `x` |  | fixed | the scale x = e^{log x} of the admissible data | s4.data | s4.data | 6 |
| `x` |  | generic | context: …g_i\in w\}$ (the chosen places above $g_0$ and above $g_1$), and, for $x=(i,w)\in C$, $w_x=w$. Basic facts on $C$ (finite, $f$ places above each $g... | s5.defs.chosen | s5.defs | 6 |
| `z` |  | generic | the index z of R (s5.defs.columns: z_w the central translations) | s5.defs.weights | s5.defs | 2 |

## s6 (0 symbols)

| symbol | R | tier | meaning | defining node | scope | uses |
|---|---|---|---|---|---|---|
