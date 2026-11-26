# Step 10 - progress report (26 Nov 2026)

Sources: status table "Step 10 - status table 26 Nov 2026_v5.tsv"; paper source "Step 11 - paper source, top layer 26 Nov 2026_v14.txt"; extraction "Step 10 - compact rewrite units 26 Nov 2026_v1.json" (compact rewrite, commit 72fead1).

## 1. The whole proof part (219 files of New, weighted by code lines)

    [#######-----------------------]  22.0%   (5,478 of 24,850 code lines, weighted)

Files: 21 reviewed, 32 drafted, 48 read, 118 not started.

## 2. By the theorem each layer serves

| target | files | code lines | progress | reviewed / drafted / read / not started |
|-|-|-|-|-|
| Theorem B | 54 | 7,769 |   5.7% | 1 / 1 / 10 / 42 |
| Theorem C | 61 | 6,100 |  29.8% | 6 / 12 / 15 / 28 |
| Theorem A | 50 | 5,194 |  29.8% | 3 / 13 / 12 / 22 |
| Theorem C (twists) | 42 | 4,730 |  15.4% | 3 / 2 / 11 / 26 |
| Data (Lemma 4.1) | 7 | 694 |  83.5% | 3 / 4 / 0 / 0 |
| Spine (Sections 2 to 5) | 5 | 363 | 100.0% | 5 / 0 / 0 / 0 |

## 3. The top layer (nodes of the paper source)

Steps (proved, cited or break): 371; closed (proved or cited): 218; open breaks: 153. Top-layer steps: 20, of which open: 0.

| open break | what closes it |
|-|-|
| s2.jutila.theta | to write: the two transformation formulas, Lean's gaussianTheta_poisson_summation and norm_gaussianTheta_functional_equation (Lib/Analytic/DirichletTheta/MellinTheta.lean), from Poisson summation for x ↦ x^j e^{−πx²} (po |
| s2.jutila.pv | to write: Lean's polya_vinogradov (Lib/Analytic/PolyaVinogradov/PolyaVinogradov.lean), with the bound for primitive characters that it uses. A genuinely separate classical theorem (G. Pólya 1918, I. M. Vinogradov 1918; t |
| s4.data.c0 | to write from New/Curve (ConjugateGenerator.lean and its imports ThetaProducts, FrameSections; the Galois action on CM theta functions and on the finite Weil representation is proved in Lean, in a file whose header names |
| s4.exist.gprimes.split | Lib results, not written here: (a) is FinPlace.exists_natCast_mem (the primes over pℤ form a nonempty set); (b) is QuadField.prime_inert_or_eq_mul (from N(pO_K) = p² and the factorization of pO_K); (c) is QuadField.q_eq_ |
| s4.exist.gprimes.norm | Lib result QuadField.absNorm_span_eq_mul_star, not written here: N(yO_K) = |N_{K/ℚ}(y)| (Mathlib's absolute norm of a principal ideal), and N_{K/ℚ}(y) = y ȳ = |y|² ≥ 0 for K imaginary quadratic. |
| s4.exist.thick.lte | Lib result two_pow_le_of_pow_eq_one, not written here: by lifting the exponent at 2 (Lean's two_pow_dvd_or_of_pow_eq_one, through Mathlib's Int.two_pow_sub_pow'), 2^η divides (q₀ − 1)o or (q₀ + 1)o; both are nonzero sinc |
| s4.exist.primes | Lib result exists_prime_modEq_one_log_mem, not written here (its proof uses a small zero-free disc at s = 1 for the characters mod M^{s₁}, Lean's eventually_mul_norm_deriv_entireL_lt). The Lean file describes it as a wea |
| s5.defs.unitary.lift | to write from exists_reduceFamily_eq (Lib): at a place $w$ with $\bar w\ne w$ the unitary group is $GL_n(E_w)$ through the $w$-component, so $K_0\to GL_n(k_w)$ is onto; the lifts at different $w_i$ are taken independentl |
| s5.defs.forms.space | to write from Lib/Adelic/Reduction/Defs.lean: linear combinations of bounded automorphic functions are bounded automorphic (map₂) and R(e) is linear; right translation commutes with left translation and with R(e) (comp_m |
| s5.defs.forms.alg | to write from isForm_ofAlgForm and toAlgForm (Lib): $F_\varphi$ is a form of type $l$ (Schur orthogonality for the discrete-series kernel on a compact group), injectivity (the highest vector is cyclic), surjectivity (the |
| s5.defs.weights.card | to write from card_rowIndex and BlockIndex.card: $\#\mathsf R=2\varrho+1+k$ (Shape.besselIndexEquiv), and $2\varrho+2=m$ (m_eq_two_mul_varrho_add_two, from $m=2^{j+1}\ge2$ even) with $m\le r$ (from $m\le2\sqrt x$ and $r\ |
| s5.defs.chosen.dim | to write from isCuspKernel_paramW (the type kernel is a cusp kernel, by the gap of the parameter) and the library's Space.finite_levelSpace (forms of a cusp-kernel type at an open level form a finite-dimensional space).  |
| s5.defs.chosen.fin | to write from finite_isChosen (finitely many prime factors of $\bar\pi_g$), q_eq_g and q_eq_of_modEq_one ($g_i\equiv1$ mod $N_1d$ splits completely), card_chosenPlace and nonempty_infinitePlace_equiv_finPlace (the infini |
| s5.defs.chosen.act | to write from apply_liftResidue_eq and levelRep (Lib): two lifts of $\mathfrak s$ differ by an element of the principal level, which fixes $F$; the multiplicativity follows by the same argument applied to $\mathrm{lift}( |
| s5.defs.level.window | to write: (1) logLevelTarget_mem_Icc, from the size bounds $1\le w(v)\le b^2$, $b^2\le g\,\mathrm{rd}_E/2\pi\le b^{27}$ and $99\log b\le m\log b$ (Magnitudes, le_of_hasLogBound); (2) the two inputs used in def N, $100\lo |
| s5.defs.twist.weight | to write from mu₀_hasWeight and hasWeight_liftChar: weights and tame parts multiply under products of characters (HasWeight.mul, HasWeight.zpow), $\mathfrak u^{-\mathsf h}\mu^\omega$ has weight $-\mathsf h$ and tame part |
| s5.defs.twist.exist | to write from exists_char_hasWeight (the infinity type $-a\,w_0$ and the tame part are trivial on the norm-one units of $E$, which are roots of unity $\zeta^i$: writing $w_0(\sigma)=\beta(\sigma)+h_2$, each $\beta(\sigma |
| s5.defs.theta.places | to write from levelPlaces: the chosen places are apart (isConjApart_chosen); $Q$ is apart from itself by its field star_notMem; a place $w$ of $Q$ or with $\bar w\in Q$ contains the level norm of $\vartheta$, which is pr |
| s5.defs.theta.char | to write: for block upper triangular matrices the diagonal block $l$ of a product is the product of the diagonal blocks $l$ (Lean blockHom, Lib/General/LinearAlgebra/ExtendColumns.lean), $\det$ is multiplicative, each $\ |
| s5.defs.theta.spaces | to write: the exact definitions of gradedGram and gradedLatticeBasis (New/Seesaw/LatticeAndTorsionDefs.lean and imports), of the grading indexEquivY, and the proof of exists_spaceY (signs of the graded form match $s_j$:  |
| s5.defs.theta.datum | to write: the definitions of the archimedean joint harmonic (gridHarmonic, polyVector, Space.integrated: New/Exchange and Lib/Weil/Construction) and of the vacuum datum (vacuumDatum, Lib/Weil/DualPair/TwoLineTerms.lean), |
| s5.defs.theta.target | to write from isStd_spaceY (case j ≥ m of exists_spaceY), isHCParam_Y (New/Exchange/AlgebraicPartDefs.lean), and algFormRep_iota: an element $k$ of $K_0$ block upper triangular at the places of $P_\vartheta$ multiplies t |
| s5.defs.integral.ext | to write from placeOfEmb, natCast_mem_placeOfEmb and exists_placeOfEmb_extension (Lib): the pulled-back absolute value is a nonarchimedean place of $E$ equivalent to the $w_\varepsilon$-adic one, so $\varepsilon$ is unif |
| s5.defs.columns.gen | to write from exists_centralGen: $k_w$ has $N$ elements ($w\in \Pi_N$ has degree one, isSplitLevel_piPlaces), $k_w^\times$ is cyclic of order $N-1$, lift a generator to $x\in\mathcal O_w^\times$ and put $\mathfrak z=x/\b |
| s5.defs.poincare.series | to write: the definitions of the filling data D.filling (New/Filling/FillingData.lean and Setup.lean: classes, h_c, η, classCutoff, besselFn, realHomeo, finiteEquiv), and the proofs of filling_fits, tsum_cutBessel_le (un |
| s5.A.defs.chain.level.open | to write from isOpen_principalLevel (Lib): $K(\boldsymbol\alpha)$ is the intersection of $G_f$ with the congruence subgroup of $GL_{\mathsf n}(\hat{\mathcal O})$ of the ideal $\boldsymbol\alpha\hat{\mathcal O}$; this ide |
| s5.A.defs.chain.kernel | to write: (1) Lean's Data.liftKernel is the library's thetaKernel for the definite pair $(I_{X_j},I_{X_{j+1}})$, applied to the lift-weight condition (the proved sibling node, Lean Data.isLiftWeight_kappa), to the scale  |
| s5.A.defs.chain.lift | to write from Kernel.lift and Kernel.integrand_mem_smoothInvariants (Lib): (a) for a rational point $\gamma$, $\omega(\gamma g,h)=\omega(\gamma,1)\omega(g,h)$ and (K1) with $\delta=1$ move $\mathcal W_{\mathsf c,e}$ from |
| s5.A.defs.chain.res.branch | to write: (1) the hypotheses of exists_branching_matrix for the weights of the data: $\mathsf c=\gamma'+\mathsf c'$ with $\mathsf c'$ the kept columns ($\mathsf c'(h)=h_2-\lfloor(t+1)/2\rfloor$ for $h\ge k$ with $t+1\mid |
| s5.A.defs.chain.res.cont | to write from the library's U.isClosedEmbedding_mat: the topology of $G_f$ is that of a subspace of the matrices over $\mathbb A_f$ (a closed embedding), so a map into $G_f(I_{X_m})$ is continuous when each matrix entry  |
| s5.A.seesaw.defs.exact | to write in words: Data.gradingY (indexEquivY, the constant −(ȷ·gProd·ϖ)⁻¹), Data.lastGrading, Grading.shift, Grading.constTerm and constTermAtT (quotMean over rational vectors of the Heisenberg-translated datum restrict |
| s5.A.seesaw.unfold.cut | to write from exists_stage_cut (New/Seesaw/SeesawTheorem.lean:30) and its inputs: the general cut lemma exists_cut_coverMultiplicity_dvd (New/Seesaw/IntegralAsCosetSum.lean:26: a finite stable set of cosets from a compac |
| s5.A.seesaw.unfold.sum | to write from Grading.exists_integral_eq_sum_over_cut (New/Seesaw/IntegralAsCosetSum.lean:67): unfold the integral over $\mathrm{Bes}(E)\backslash G$ in stages through $[\mathrm{Bes}]$ and the finite part of the Bessel g |
| s5.A.seesaw.unfold.step | to write from integral_besselGroup_unfold (Lib/Weil/Periods/UnfoldingStep.lean:359) and its inputs in that file (exists_splitting_constTerm, tsum_integral_eq_of_not_survives, integral_tsum_block, integral_quotMeasure_eq_ |
| s5.A.seesaw.unfold.arrow | to write from Data.isArrow_datumY: the archimedean datum is a joint harmonic whose parameters correspond on the grid (paramsCorrespond_grid, New/Exchange), so it is an edge from the discrete-series type $p_j$ to $p_{j+1} |
| s5.A.seesaw.unfold.adj | to write from IsArrow.integral_mul_formLift_swap and IsArrow.coe_formLift (Lib/Weil/Lift/Arrow.lean), given the two arrows of [[the arrows of the chain|s5.A.seesaw.unfold.arrow]]: the lift and the descent agree with the  |
| s5.A.seesaw.unfold.poinc | to write from integral_poincare, applied with Δ = Γ_{Y_0} and with Δ = Bes(gr)(E) ⊆ Γ_{Y_0} (each gives the sum over a of φ♭_a ∫_G 𝐳·B_a, by folding the sum over Δ into the integral over Δ∖G, integral_quotMeasure_tsum, w |
| s5.A.seesaw.unfold.gen | to write from isGeneric_unfoldStage by induction on $\mathsf i$: the Poincaré series over the rational Bessel points is generic (Filling.Fits.isGeneric_poincare, with the constant of $\mathrm{gr}_0$ matched to the fillin |
| s5.A.seesaw.unfold.small | to write from the second bullet of exists_isAdmissibleComb_unfolding: for $Q=\emptyset$ the level norm is $1$, so by (T2) every element of $\mathscr T_\vartheta$ is a coset in $K_0$, and $J_{\mathsf i}(\vartheta)$ is the |
| s5.A.seesaw.unfold.bessel | to write: (a) the rational coordinate matrix of $\mathrm{incl}_X(h)$ is block diagonal with blocks $h$ and $1$ (ratCoordMatrix_inclX), so for a string index $\mathsf i$ the column $\mathsf i$ of $\mathrm{incl}_X(h)^{\mat |
| s5.A.seesaw.vac | to write from exists_isAdmissibleComb_reducedVacuum (New/Seesaw/GoodDatumExists.lean) and the evaluation files New/Seesaw/AdmissibleEvaluation.lean, EdgePair.lean and PairTensorData.lean: each moved finite datum $\omega^ |
| s5.A.seesaw.last | to write from part (ii) of exists_last_stage_map: the integral of $F\overline\Xi$ is a class integral on $I_{X}$ of a matrix coefficient of $\psi$ at $\mathrm{diag}(h,1)$ against $\overline\Xi$; by Schur orthogonality on |
| s5.A.seesaw.even | to write from unfoldStage_even (New/Seesaw/UnfoldingStages.lean) at $i=\varrho$ for the last pair, whose point map R.embX is $h\mapsto\mathrm{diag}(h,1)$ (lastPair, New/Seesaw/EdgePair.lean and PairTensorData.lean): afte |
| s5.A.seesaw.good | to write from exists_isGoodDatum_of_invariant: each $\mathrm{RV}(\mathbf t)$ is an admissible combination of pure tensors of translated vacua with translations admissible for $nN$, denominator $1$ and size $\le N^{f\,n_m |
| s5.A.seesaw.out | to write from evaluatedDatum_out: $[\mathbf y]^\circ_j=\mathbf y_ju_j$ with $u_j\in J_j(\vartheta)$, and $\omega^f_j(u_j,u_{j+1})$ fixes $\Upsilon_j$, since the factor of thetaKernelY_omega_upsilonY (New/Seesaw/GradingsO |
| s5.A.seesaw.inv | to write from the first bullet of Data.seesaw and ArrowPair.finEval_inclXFin (New/Seesaw/EdgePair.lean): the finite evaluation of a pair intertwines the twisted Weil action of $\mathrm{incl}_{X,f}(b)$ on the indefinite d |
| s5.A.seesaw.conj | to write from IsForm.conj: conjugation keeps continuity, left invariance, the open stabilizer and boundedness (IsAutomorphic.conj), and $R(\bar e)\overline F=\overline{R(e)F}=\overline F$ by conjugating the integral. Ent |
| s5.A.short.span | to write from span_isShort_eq_top (New/Columns/ChainValuation.lean) at the column level with N = N₁d: (1) the column level is free (classAut_columnLevel_eq_bot, New/Columns/ColumnDefs.lean: Γ ∩ gK_col g⁻¹ is trivial for  |
| s5.A.short.gauge | to write from weylGauge_mul and Kf_le_localLevel (Lib): $(g\mathsf k)^{-1}=\mathsf k^{-1}g^{-1}$ and $\mathcal W_{\mathsf c,e}$ is multiplicative, so the matrix of the gauge at $g\mathsf k$ is $\mathcal W_{\mathsf c,e}$  |
| s5.A.short.scalar | to write from scalarFin_centralGen_mem (New/Columns/ChainValuation.lean): $\mathfrak z_w$ is a norm-one finite adele, so $(\mathfrak z_w1)^{\mathsf H}(\mathfrak z_w1)=\bar{\mathfrak z}_w\mathfrak z_w1=1$ and $\mathfrak z |
| s5.A.short.card | to write from card_piPlaces (New/Columns/ColumnDefs.lean) and Parameters.nonempty_infinitePlace_equiv_finPlace (New/Data/WeilDataOfE.lean), applied to p = N (with N_modEq_one) and a = π_N, c = 1 ($\pi_N\bar\pi_N=N$, π_mu |
| s5.A.size.res | to write from weylNormSq_restrictToY_le (New/Seesaw/LiftCharacters.lean): (1) the scalar factor of $\mathrm{Res}$: after $\sigma$, $|\sigma(\Phi_\tau(\bar\pi_N))|^2=N$ (from $\pi_N\bar\pi_N=N$ and $\sigma\circ\Phi_\tau$  |
| s5.A.size.sum | to write from exists_chain_eq_sum (New/Columns/ChainValuation.lean): by the joint invariance (G4) of $\Psi$, the combined chain is computed stage by stage as a finite sum over the classes of each stage (IsJointlyInvarian |
| s5.A.size.jet | to write from norm_jet_le_of_isAdmissibleComb (New/Rows/MemberKernels.lean): by duality for the Gram norm (sqrt_weylNormSq_le_of_dual, Lib) it suffices to bound each coefficient of the Schur jet; a jet of a theta functio |
| s5.A.size.norm | to write from the library (weylNormSq_nonneg, weylNormSq_comp_smul, Lib/GLn/Branching/BranchingVector.lean; sqrt_weylNormSq_sum_le, Lib/Adelic/CuspForms/ClassReps.lean): (i) from positive definiteness of $W$ ([[the Gram  |
| s5.A.size.classes | to write from card_stdClasses_le_exp (New/Columns/SizeEstimates.lean): $K^{(j)}$ contains the principal level at the integer $g\,N$ (principalLevel_le_columnLevel, as $\bar\pi_g\pi_N$ divides $gN$), $\#X_j=n_j\le n_m$, s |
| s5.A.div.ns | to write from the branch p ∈ nonsplitPrimes of exists_indexDvd_Bmu_divisible (New/Columns/LocalStatement.lean). If ℓ is served (IsServed, New/Curve/LiveSum.lean: (ℓ/d) = −1, ℓ is not short, and the order of −ℓ modulo N₀  |
| s5.A.div.N | to write from exists_indexDvd_fourierOp_pow (New/Seesaw/LiftCharacters.lean) and gaugeLe_Bmu_at_N (New/Columns/TwistedHeckeType.lean): 𝓜_N is the set of columns whose image under the (ϱ+1)-th power of the Fourier operato |
| s5.A.div.other | to write from Data.IsGoodDatum.gaugeLe_one (New/Columns/LocalStatement.lean): the restriction keeps gauge bounds at primes ℓ ≠ N (Data.GaugeLe.restrictToY, New/Seesaw/LiftCharacters.lean); the chain is a sum over classes |
| s5.A.projsize.expand.equi | to write: (a) from the construction of Data.ι as the composite of the linear lifts liftY (one for each stage) and the library's linear map toAlgForm (the correspondence of forms and algebraic forms); (b) from Data.iota_p |
| s5.A.projsize.coef.central | to write from isCentralProj_sum_tupleIdem (Lib): each label idempotent $e_c$ is a central idempotent of $\mathbb C[GL_r(k)]$, and $e_ce_{c'}=0$ for $c\ne c'$ (labelIdem_orthogonal, from Green's orthogonality relations);  |
| s5.A.projsize.classes | to write from card_stdClasses_le_exp and card_stdClasses_le_exp_mul_log (New/Columns/SizeEstimates.lean): (1) $\bar\pi_g\pi_N$ divides $gN$ in $\mathcal O_E$ ($g=\pi_g\bar\pi_g$, $N=\pi_N\bar\pi_N$), so $K$ contains the  |
| s5.A.projint.coef.char | to write from IsCentralProj.isChar and IsChar.isIntegral (Lib): (1) $\mathfrak t\mapsto\#\mathsf J\cdot\mathsf e(\mathfrak t)$ is the character of a finite-dimensional complex representation of $\mathsf J$ (it is a class |
| s5.A.projint.translate | to write from weylGauge_mul (Lib): the gauge at $gk$ uses $\mathcal W_{\mathsf c,e}$ at $\hat\varepsilon_\tau\bigl((k^{-1}g^{-1})_{w_\tau}\bigr)$, which is $\mathcal W_{\mathsf c,e}(\hat\varepsilon_\tau(k^{-1}_{w_\tau})) |
| s5.B.col.idx.open | to write from isLevel_columnLevel (New/Columns/ColumnDefs.lean): $K_{\mathrm{col}}$ is the intersection of the principal level at the chosen places (a level, levelOf_le_Kf) with a congruence subgroup, so it is a subgroup |
| s5.B.col.idx.fin | to write from Space.hasFiniteType_of_isLevel (Lib): for a definite space some compact $C\subseteq G_f$ has $G_f=\Gamma C$ (exists_isCompact_finitePart), a compact set meets finitely many cosets of the open subgroup $K$,  |
| s5.B.col.idx.aut | to write from classAut_columnLevel_eq_bot and classAut_eq_bot_of_le_chosenLevel (New/Data/ChosenPlaceLevels.lean), with the library's neatness lemma classAut_eq_bot (Lib/Shimura/IntegralModel/NeatLevel.lean:328), whose h |
| s5.B.col.idx.free | to write from freeLevelEquiv (Lib): injectivity because $\varphi(\gamma\,\mathrm{rep}(c)\,k)=\mathcal W_{\mathsf c,e}(\overline{\gamma})\varphi(\mathrm{rep}(c))$ determines $\varphi$ from its values at the representative |
| s5.B.col.idx.sys.exist | to write from Data.exists_besselSystem (New/Filling/FillingData.lean) and the folders RealPlace and DiscreteSeries (BesselExistence, BesselCut, BandLimits, OpenCellBound), as listed in [[the map of the filling theorem|s5 |
| s5.B.col.idx.wb | to write from Fits.weylBesselEquiv (New/Filling/ColumnCoords.lean): at each infinite place $v$ the mutually inverse matrices of [[existence of Bessel systems|s5.B.col.idx.sys.exist]]; their Kronecker products over the pl |
| s5.B.fill.moment | to write: (a) the instantiation of Fits.exists_translate_finrank_comap_le (New/Filling/Moments.lean) in Data.ramifiedColumns_fill_rows: the representation of the filling data's group GRes on the principal forms through $ |
| s5.B.fill.mass | to write from Data.finrank_rows_le_mass (New/Filling/RowDimension.lean): the rows have the dimension of the good forms (finrank_rows_eq_finrank_goodForms, New/Trace/GoodFormTransfer.lean), at most that of all forms of pr |
| s5.B.fill.ramify.ker | to write from finrank_ker_one_sub_centralGen_le (New/Columns/ChainValuation.lean): the columns fixed by $z_w$ are the forms fixed by the larger level $K'$ generated by $K_{\mathrm{col}}$ and $\mathfrak z_w\cdot1$, which  |
| s5.C.ht.ext | to write (Steinitz): $R$ is a domain (it embeds in a field), so $f$ and $g$ extend to its fraction field $F_0$, which is countable; choose transcendence bases $B\subseteq\mathbb C$ and $B'\subseteq L$ over $F_0$; since $ |
| s5.C.tw.exist.budget.sha | a result of the Lean library, to be written in its layer or cited: the library's header names B. Mazur and A. Wiles, Class fields of abelian extensions of Q, Invent. Math. 76 (1984), and C. Greither, Ann. Inst. Fourier 4 |
| s5.C.tw.exist.budget.cl | a result of the Lean library, to be written: from Minkowski's bound, every ideal class contains an integral ideal $I$ with $\mathrm{N}I\le\sqrt{|\mathrm{disc}\,F|}\,(4/\pi)^{r_2}n!/n^n$; then count such ideals by the nat |
| s5.C.tw.exist.finite.hecke.facts.gap | to write: for $Y_0$, hasGap_signsY_paramW, the case $(i,j)=(0,0)$ of hasGap_gridParam (New/Exchange/GridParameters.lean), whose proof is a case analysis on the grid blocks with D.card_gridIndex_mod_two and D.w_add_gap_le |
| s5.C.tw.exist.finite.hecke.facts.kernel | two results of the Lean library, to be written in their layer: isCuspKernel_typeKernel (if every $l_\tau$ has the large gap $500(\#n)^3+B$, the product kernel $e_l$ is a cusp kernel of order $B$: an idempotent kernel wit |
| s5.C.tw.exist.finite.hecke.facts.open | a result of the Lean library, to be written in its layer: for $a=\prod_iq_{w_i}\ne0$, which lies in every $w_i$, the principal congruence subgroup $\{k\in K_0:k\equiv1\bmod a\}$ is open in $G_f$ and lies in $K(w,H)$ (an  |
| s5.C.tw.exist.finite.hecke.facts.split | a result of the Lean library, to be written in its layer: with $L(h)$ the adelic matrix equal to $h$ at $w$ and $1$ elsewhere, $\mathrm{spl}_w(h)=L(h)\,L(h^{-1})^{\mathsf H}$; $L(h^{-1})^{\mathsf H}$ is $1$ at every plac |
| s5.C.tw.exist.finite.hecke.facts.cosets | a result of the Lean library, to be written in its layer: $\mathrm{Dc}_{w,i}$ is empty or a single double coset $GL_n(\mathcal O_w)\,h\,GL_n(\mathcal O_w)$ (basicDoubleCoset_eq), and a double coset of the compact open su |
| s5.C.tw.exist.finite.hecke.facts.level | a result of the Lean library, to be written in its layer (the case $\chi=1$ of heckeSplit_mem_levelSpace): for $k\in K\subseteq K_0$ the component $k_w$ lies in $GL_n(\mathcal O_w)$ (mem_Kf_iff), and on vectors fixed by  |
| s5.C.tw.exist.finite.comm.comp | a result of the Lean library, to be written in its layer: (i) and (ii) because $G_f\subseteq GL_n(\mathbb A_f)$ and the operations of $\mathbb A_f$ are taken place by place (Gf.atPlace, Gf.ext); (iii) from $g^{\mathsf H} |
| s5.C.tw.exist.finite.spec.lib | a result of the Lean library, to be written in its layer: on vectors fixed by $K_w$ and $K_u$ the operators $T_{w,i}$ and $T_{u,j}$ commute (heckeSplit_comm), and the adjoint of $T_{w,i}$ for $B$ is $T_{\bar w,i}$ (hecke |
| s5.C.tw.exist.finite.det.rigid | to write from Data.hasRigidLabels_spaceW (New/Trace/LabelRigidity.lean): Data.occurringLabels_subsingleton (New/GaloisRep/LabelUniqueness.lean) applied to the single theta lift from $W_j$ for the trivial twist (Data.auxL |
| s5.C.tw.exist.finite.det.trace | to write from Data.trace_heckeOnGood_eq (New/Trace/GoodFormTransfer.lean). New inputs: Data.finite_eigenPart, Data.exists_hecke_proj_eigenPart, Data.iSup_eigenPart, Data.principalRep_mem_eigenPart (New/Selmer/FitTwists.l |
| s5.C.tw.exist.finite.det.charpoly | a result of the Lean library, the case $S=\emptyset$ of charpoly_eq_mul_of_trace_pow_add (Lib/GaloisRep/Pseudocharacter/FibreSum.lean), to be written in its layer: $\operatorname{tr}(\mathbf H^k)=\sum_\alpha\alpha^k$ ove |
| s5.C.tw.exist.finite.tame.unit | a result of the Lean library, to be written in its layer: from $u\bar u=1$, the component at $w$ gives $u_w\cdot c(u_{\bar w})=1$ with $c:E_{\bar w}\to E_w$ the conjugation, which maps the integers of $E_{\bar w}$ onto t |
| s5.C.tw.exist.finite.tame.class | a result of the Lean library, to be written in its layer: $U_S$ is open in $U(1)(\mathbb A)$ (isOpen_integralU1); the map $y\mapsto y/\bar y$ from the finite ideles onto the finite part of $U(1)(\mathbb A)$ (Hilbert 90,  |
| s5.C.tw.exist.rowgood | to write from New/Selmer/RowsExist.lean (exists_hasRow_auxPair, which rests on exists_row_for_all_twists of the same file) and its imports: the Galois representation of a theta lift is an irreducible block plus a string  |
| s5.C.tw.exist.rowone | to write: exists_row_for_all_twists (New/Selmer/RowsExist.lean) applied to the trivial one-dimensional column (the trivial representation, jumps $\{0\}$ at every embedding, labels $X-1$), with its hypotheses: aptness of  |
| s5.C.tw.exist.twist | to write from New/Selmer/TwistForRows.lean and the files it rests on: TwistTheorem.lean (exists_anticyclotomic_twist: tied conditions at new primes shrink Selmer groups), RootsOfUnityPoints.lean and LinePointPowers.lean  |
| s5.C.tw.exist.denom | to write from New/Selmer/DenominatorBound.lean and the files it rests on: Ribet's method with congruent blocks and tied auxiliary primes (RibetCramer.lean, RibetFirstOrder.lean, RibetElement.lean: ribet_columns), the def |
| s5.C.tw.exist.span.intertw.pet | a result of the Lean library, to be written in its layer: the invariant measure on $\Gamma_V\backslash G(s)$ is invariant under right translation by $(1,k)$ (integral_comp_mul_right, Lib/Adelic/CuspForms/Petersson.lean), |
| s5.C.tw.exist.apt.def.name.faith | a result of the Lean library, to be written in its layer: every element of $\bar k^\times$ is a root of unity of order prime to the characteristic $p$; the Teichmüller map sends it to a root of unity of the same order in |
| s5.C.tw.exist.apt.orth.label.green | a result of the Lean library, to be written in its layer: Green's theorem that $\Xi_c$ is an irreducible character of $GL_n(k)$ (J. A. Green, The characters of the finite general linear groups, Trans. Amer. Math. Soc. 80 |
| s5.C.tw.exist.apt.orth.label.ortho | a result of the Lean library, to be written in its layer: rankInner_labelChar (Lib/LocalGL/Shintani/LabelCharacters.lean) gives the value $0$ for distinct labels in the library's inner product rankInner, and Hall.classIn |
| s5.C.tw.exist.lifts.adj.def.wd | to write: (a) from AuxPair.chosenGLRep (New/Rows/StackedDeterminants.lean) and the library's levelRep and apply_liftResidue_eq: $\mathrm{diag}(\mathfrak s,1)$ normalizes $H_O$ and fixes $\chi_O$, so translation by $k_{\m |
| s5.C.tw.exist.lifts.adj.range | to write from Data.exists_theta_to_principalForms (New/Selmer/FitTwists.lean): by [[the theta map as a conjugate descent|s5.C.tw.exist.lifts.adj.desc]] and [[the arrow facts|s5.C.tw.exist.lifts.adj.arrow]](a), $\theta_O\ |
| s5.C.tw.exist.lifts.adj.arrow | to write: (a) from Data.fitsParams_auxPair (New/Exchange/AlgebraicPartDefs.lean, the matching of the real types) and AuxPair.FitsParams.isEdge, AuxPair.isHCParam_paramV (New/Forms/AuxiliaryPair.lean), then the library's  |
| s5.C.tw.exist.lifts.adj.fock | to write from AuxPair.pairWeil_fockDatum (New/Forms/AuxiliaryPair.lean) with infinite component $1$ (the real Weil representation at $1$ is the identity, and the conjugate Weyl representation at $1$ is the identity): the |
| s5.C.tw.exist.lifts.adj.desc | to write from AuxPair.theta_eq_smul_star_lift_swap (New/Forms/AuxiliaryPair.lean): the library's integral_mul_eq_classIntegral and classIntegral_eq_classSum turn the integral defining $\Lambda^\vee_O$ into a class sum ov |
| s5.C.tw.exist.lifts.adj.pet | to write from LevelPlaces.LevelForm.inner_eq_petersson (New/Exchange/AlgebraicPartDefs.lean): the Petersson integral of $\overline{F_\varphi}F_{\varphi'}$ over $[I_n]$ is computed by the library's integral_mul_eq_classIn |
| s5.C.tw.exist.lifts.adj.trans | a result of the Lean library (IsArrow.inner_formLift_adjoint, Lib/Weil/Lift/Arrow.lean), applied with the two arrows of [[the arrow facts|s5.C.tw.exist.lifts.adj.arrow]](a): by Fubini on $[W]\times[I_n]$ (the library's i |
| s5.C.tw.exist.lifts.transfer.hecke | a result of the Lean library, to be written in its layer (the library's header calls it the Eichler commutation relation of Hecke polynomials through theta lifts at split places, a known result): the Hecke polynomial ope |
| s5.C.tw.exist.lifts.transfer.unram | results of the Lean library, to be written in their layer: (i) AutChar.HasWeight.charUnramifiedAt (the value of the base change at a local unit at $w$ is $\psi_w\psi_{\bar w}^{-1}$ of its residue, by exists_baseChange_fi |
| s5.C.tw.exist.lifts.transfer.vac | results of the Lean library: (i) projOn_name_vacElem (a datum named at a finite set $S$ from the vacuum is the vacuum at every place outside $S\cup\bar S$), with places_levelModulus (the places of the modulus of $O$ are  |
| s5.C.tw.exist.lifts.line.translate | to write from LValueData.trivialLift_eq_stdClassSum_translate and LValueData.kernelForm_invariant (New/Exchange/AlgebraicPartDefs.lean): $u\mapsto\mathscr K_u$ is invariant under the rational points of $I_1$ on the left  |
| s5.C.tw.exist.lifts.line.hecke | a result of the Lean library, to be written in its layer, with [[the transfer theorem|s5.C.tw.exist.lifts.transfer.hecke]] (the same Eichler commutation relation, stated for an equivariant linear map). Lean: hecke_transf |
| s5.C.tw.exist.lifts.line.triv | a result of the Lean library: on a fixed vector each $T_{w,i}$ acts by the number of cosets in its double coset, the number of $i$-dimensional subspaces of $k_w^{\,a}$; the Hecke polynomial is then the $q$-binomial expan |
| s5.C.tw.exist.line.green.lib | a result of the Lean library, to be written in its layer: in rank $1$, Green's cuspidal function of a degree-one polynomial $X-a$ is $-1$ times the character of $k^\times$ whose name is $a$ (the faithful character compos |
| s5.C.tw.exist.line.inner.kernel | to write from LValueData.theta_eq_inner_kernelForm (New/Exchange/AlgebraicPartDefs.lean): both sides are class sums over $\Gamma\backslash G_f/K(O)$; at each $h$ the summand of $\theta_O$, $\overline{\mathbb M(\mathscr W |
| s5.C.tw.exist.line.theta.ups | to write from AuxPair.pairWeil_upsilon with $j=1$ (New/Forms/AuxiliaryPair.lean): the finite part acts on $\Upsilon_O$ alone (library: pairWeil_integrated_fin), and on the vacuum datum named by the function of residue ma |
| s5.C.tw.exist.line.theta.equiv | a result of the Lean library (ThetaKernel.lift_equivariant for the swapped kernel, Lib/Weil/DualPair/Lift.lean): substitute $h\mapsto hk''$ in $\int_{[I_n]}\mathbb M(\mathscr W_O(gl,h)\mathscr J)F(h)\,dh$ (right invarian |
| s5.C.tw.exist.line.theta.alg | results of the Lean library: (i) isAutomorphic_algFormCoeff (continuity, the rational transformation law, an open stabilizer), with complex conjugation preserving automorphy; (ii) algFormCoeff_algFormRep, from the formul |
| s5.C.tw.exist.line.inv.trans | a result of the Lean library: the inner product of $F(O)$ is $[K_0:K(O)]$ times the class integral over $\Gamma\backslash G_f/K_0$ of $g\mapsto\varphi(g)^*W\varphi'(g)$ (LevelForm.innerAt, innerAt_eq_stdClassSum), and th |
| s5.C.vol.ratio.factor.rallis | to write from Data.auxLift_injective_and_hasSum_inner (New/Exchange/CharacterLiftNorm.lean: injectivity of θ*_{j,ϑ} on Pr(W_j) for every tame ϑ, and ⟨θ*x, θ*y⟩ = Ra_j·𝔭·(sum over cosets γ of the Rallis terms of lift j),  |
| s5.C.vol.ratio.factor.chain | to write from exists_isTriangle (New/Exchange/TriangleArrows.lean: the lifts triLift, the orders triangleOrder, the cost CostsSquares and the passages triNegEquiv form a triangle in the sense of IsTriangle, with its squa |
| s5.C.vol.ratio.factor.index | to write from stdLevelIndex_lastResLevel_eq (New/Exchange/ChainNorms.lean), whose statement has #(O_E/𝔪_ϑ^{(0)}) (Lean card (D.𝔪 ϑ 0).ResRing) in place of Nm(ϑ), and card_𝔪 (New/Exchange/CostOfSquares.lean) with exponent |
| s5.C.vol.ratio.factor.det | to write from det_heckeOnGood_eq and finrank_rows_eq_finrank_goodForms (New/Trace/GoodFormTransfer.lean), with hasRigidLabels_spaceW and hasRigidLabels_spaceY_zero (New/Trace/LabelRigidity.lean): for spaces with rigid la |
| s5.C.vol.ratio.lift.cmp | to write from exists_comparison_forms (New/Rows/ComparisonForms.lean) and the files it rests on (New/Rows/Carrier.lean, GluedFormTheta.lean, NaturalFormNear.lean, Separation.lean, SparseThetaSum.lean, LineCoordinates.lea |
| s5.C.vol.ratio.lift.arch | to write from norm_det_compressedGramOp_arch_le (New/Rows/LiftVolumeHeight.lean): write $\sigma(\det\mathrm{Cg}_\vartheta)$ as the product of the $\dim Z_j(\vartheta)$ roots of the characteristic polynomial (End.det_eq_p |
| s5.C.vol.ratio.lift.padic | to write from norm_det_compressedGramOp_padic_le (New/Rows/LiftVolumeHeight.lean): choose integral normalizing scalars for the small classes (exists_mul_mem_integralAbove); build the tables f_a dual to the integral struc |
| s5.C.vol.ratio.lift.hecke | to write from heightLe_inv_heckeValueProd_div (New/Rows/HeckeValueHeight.lean): by Pair.lValueProd_eq (New/Exchange/TriangleLevelExponent.lean) each factor of $\mathrm{Hv}_j(\vartheta)/\mathrm{Hv}_j(1)$ is a power of $\m |
| s5.C.vol.rows.crude.grid.facts | to write: (a) is card_gridIndex (card_congr gridBlockEquiv); (b) is the defining clause of gridSpace and of GridIndex at z = false, a = 0 (the index set of Y_j is GridIndex false 0 j); (c) is isStd_gridSpace (New/Seesaw/ |
| s5.C.vol.rows.crude.grid.lib | definitions to be written from Lib: modLift and modDescent (Lib/SiegelWeil/RallisInner/SharpData.lean) through formLift (Lib/Weil/Lift/Arrow.lean), pairThetaKer (Lib/Weil/DualPair/PairReal.lean), modDatum and polyVector; |
| s5.C.vol.rows.crude.period.facts | to write: (a) from the construction of Data.endWeightData (New/Exchange/GridMove.lean: exists_isHCParam_of_le, Lib, applied to the parameters −gridParam z 0 j m with the indicator column weight D.h − D.t − [z] on the ran |
| s5.C.vol.rows.crude.period.lib | definitions to be written from Lib: thetaKernel (Lib/Weil/CompactLift/BranchingPeriod.lean, through pairWeilFinite, schurJet, jetSeries, finitePart) and vacuumDatum (Lib/Weil/DualPair/TwoLineTerms.lean, through Modulus.l |
| s5.C.vol.rows.crude.period.branch | to write from exists_branching_pairing (New/Seesaw/PairTensorData.lean) with the hypotheses of Data.endBranching (New/Exchange/GridMove.lean): gridDiagEquiv_spec le_rfl, gridSigns_eq_one le_rfl, (D.endWeightData _).2.2.2 |
| s5.C.vol.rows.crude.delta.fact | to write from deltaForm (Lib/Adelic/CuspForms/DeltaForms.lean): finiteness from exists_transporter (the rational points meet the compact open set gK⁻¹x⁻¹ in a finite set, HasFiniteType), the transformation law under U_n( |
| s5.C.vol.rows.crude.initial | to write from Data.exists_isTidy_integral_eq_gridPeriod (New/Exchange/CrudeRows.lean) and the files it rests on (New/Exchange/RowsReached.lean, New/Exchange/GridFirstColumns.lean): the restriction rt is built from the bo |
| s5.C.vol.rows.crude.climb.step | to write from Data.hasRoute_succ (New/Exchange/CrudeRows.lean) and the files it rests on (New/Exchange/GridMove.lean, New/Exchange/SquareLawFourier.lean, New/Exchange/BlockPartners.lean and the seesaw identity seesaw_per |
| s5.C.vol.rows.crude.end | to write from gridPeriod_eq_endPeriod (New/Exchange/GridFirstColumns.lean): (1) for each $z$ and $j\le m$ there is $c$ such that $\mathrm{pm}_S(z,j,m)(F)=F_{\eta}$ with $\eta=(c\,\mathrm{ix}_\vartheta(\langle z;j,m\rangl |
| s5.C.vol.rows.crude.endint | to write from Data.exists_mul_endPeriod_mem_embValRing (New/Exchange/CrudeRows.lean): $N_\star=\prod_\tau(g^{b_1}N_1)^{m|L_\tau|}\cdot(\nu^m)^2$ with $L$ the exponents of the branching pairing and $\nu$ the integer that  |
| s5.C.vol.rows.crude.endsize | to write from Data.endPeriod_le (New/Exchange/CrudeRows.lean): by tidiness the end period is a sum of at most $\mathrm{tb}_1^{\,4m+2m^2}$ terms of absolute value at most the product of the class counts ($\le e^{x^{99}b^2 |
| s5.C.vol.rows.crude.dual | to write from exists_dual_pairing_of_isHCParam (Lib/GLn/Dual/DualWeights.lean, the dual of a Weyl module by Jacobi's complementary minors) for (i) to (iv), with $H$ = hookNumber $\mathsf c'$ (rankAt n), and from hookNumb |
| s5.C.vol.rows.crude.classint | to write from integral_mul_eq_classIntegral (Lib/Adelic/CuspForms/AlgebraicForms.lean, Schur orthogonality for the archimedean integral, integral_eq_classIntegral_of_isLevel) and classIntegral_eq_classSum (Lib/Adelic/Hec |
| s5.C.vol.rows.crude.deltasum | to write from classSum_deltaForm (Lib/Adelic/CuspForms/DeltaForms.lean): the delta form vanishes off the class of $x$; at the representative $g_c=\gamma_0xk_0$ of that class its value is the sum over the $\#(\Gamma\cap g |
| s5.C.vol.rows.crude.deltagauge | to write from weylGauge_deltaForm_le and weylGauge_le_one_iff (Lib/Adelic/CuspForms/ClassReps.lean): (a) the gauge is ultrametric for sums (weylGauge_sum_le), invariant under $\gamma$ on the left (weylGauge_embFin) and u |
| s5.C.vol.rows.crude.deltasize | to write from weylNormSq_deltaForm_le (Lib/Adelic/CuspForms/ClassReps.lean): the square root of the Gram norm satisfies the triangle inequality; the sum has at most $\#(\Gamma\cap xKx^{-1})$ terms; each term $\chi(\cdot) |
| s5.C.vol.rows.crude.gaugetest | to write from weylGauge_le_one_of_integralAbove (Lib/Adelic/CuspForms/ClassReps.lean): for $g\in G_f$ choose $\gamma\in U_n(E)$ with $\gamma g$ integral above $\ell$ (weak approximation, exists_mul_mem_integralAbove); th |
| s5.C.vol.rows.crude.levels | to write: (a) from the proof of E in Data.crude_rows (New/Exchange/CrudeRows.lean): $\mathrm{nl}_\vartheta(\langle0;0,m\rangle)=\{1\}$, so $k\in K^{\rm end}_{\vartheta,0,0}$ reduces to $1$ modulo $\mathrm{gm}_\vartheta$, |
| s5.C.vol.rows.crude.free | to write from classAut_eq_bot_of_le_chosenLevel (New/Data/ChosenPlaceLevels.lean): an element of $\Gamma\cap gKg^{-1}$ is a unitary matrix over $E$ of finite order whose reductions at the chosen places are $1$; the chose |
| s5.C.vol.rows.crude.span | to write from span_isShort_eq_top (New/Columns/ChainValuation.lean) at $n=\mathrm{Ix}_{1;0,m}$, $K=K^{\rm gr}$, $N=N_1d$: (1) $K^{\rm gr}$ lies in the principal level at the chosen places (principalLevel_le_chosenLevel,  |
| s5.C.vol.rows.crude.box | to write from boxes_endWeightData_le (New/Exchange/GridMove.lean): the boxes and determinant exponents of a weight are bounded by the size of its Harish-Chandra parameter (boxes_le_of_isHCParam, Lib), the parameters $p^{ |
| s5.C.vol.rows.crude.size | to write: the left side equals $K'^2$ with $K'=(M_\star^{M_\star})^3e^{x^{99}b^2}e^{x^{200}b^2}e^{x^{99}b^2/2}$, as $2\bigl(x^{99}b^2+\tfrac12x^{99}b^2\bigr)+2x^{200}b^2=3x^{99}b^2+2x^{200}b^2$, which is Lean's goal $K'^ |
| s5.C.vol.rows.free.neat | to write from classAut_eq_bot and IsSignedFrameFor.eq_one_of_congr_large_norm (Lib/Shimura/IntegralModel/NeatLevel.lean): an element of $\Gamma\cap gKg^{-1}$ is $\gamma\in U_{\mathsf n}(E)$ with $g^{-1}\gamma g\in K$, so |
| s5.C.vol.rows.intpair.gauge | to write from gramForm_mem_embValRing (Lib): with $\gamma$ from exists_mul_mem_integralAbove (an element adapted to $g$ and $\ell$), the two gauge conditions say that the coordinates of $u$ and of $v$ transformed by the  |
| s5.C.vol.rows.inj.norm | to write from Data.inner_iotaAtLevel (New/Exchange/ChainNorms.lean) and LevelPlaces.LevelForm.inner_eq_petersson (New/Exchange/AlgebraicPartDefs.lean:76, a declaration of the proof part, not of the library): the class su |
| s5.C.vol.rows.inj.data | to write from Data.exists_isTriangle with z = false (New/Exchange/TriangleArrows.lean) and IsTriangle.weightedChain_descent (New/Exchange/TriangleNorms.lean), with the objects of [[the triangle of a twist|s5.C.vol.rows.i |
| s5.C.vol.rows.good.contr | to write from IsCentralProj.sum_norm_conv_le (Lib): $H$ acts on $\ell^2(H',V)$ by $(tF)(u)=F(\phi(t)^{-1}u)$, unitarily; the operator $F\mapsto\sum_te_t\,tF$ is idempotent ($e^2=e$) and self-adjoint (the coefficients sat |
| s5.pair.finite | to write from Space.hasFiniteType_of_isLevel: (1) the level is open and contained in the maximal compact $K_0$, hence open and compact (instance IsLevel (levelOf w H)); (2) for a definite space there is a compact $C\subs |
| s5.pair.gram | to write from weylGram_posDef: (1) $W$ has integer entries (it is the integer Gram matrix weylGram, viewed over $\mathbb C$), and $W^{\mathsf T}=W$ (weylGram_isSymm); (2) for $u\in\mathbb C^I$ let $p=\sum_i(Wu)_i\mathfra |

## 4. Files in progress

| module | target | code lines | status | note |
|-|-|-|-|-|
| New.Columns.ChainValuation | Theorem A | 233 | drafted | 18 of 33 declarations named in checked layers (v14) |
| New.Columns.ColumnDefs | Theorem A | 54 | drafted | 15 of 18 declarations named in checked layers (v14) |
| New.Columns.JetExponentBound | Theorem A | 149 | read | 3 of 26 declarations named in checked layers (v14) |
| New.Columns.LocalStatement | Theorem A | 224 | drafted | 7 of 12 declarations named in checked layers (v14) |
| New.Columns.SizeEstimates | Theorem A | 67 | reviewed | 10 of 10 declarations named in checked layers (v14) |
| New.Columns.TwistedHeckeType | Theorem A | 192 | read | 1 of 5 declarations named in checked layers (v14) |
| New.Core.ClassCountBound | Theorem A | 27 | reviewed | 1 of 1 declarations named in checked layers (v14) |
| New.Core.ModuleIndex | Theorem A | 36 | drafted | 6 of 10 declarations named in checked layers (v14) |
| New.Curve.ConjugateGenerator | Theorem A | 68 | read | 1 of 3 declarations named in checked layers (v14) |
| New.Curve.ConjugatesOfJets | Theorem A | 166 | read | 0 of 12 declarations named in checked layers (v14) |
| New.Curve.IntegralVacuum | Theorem A | 56 | read | 1 of 11 declarations named in checked layers (v14) |
| New.Curve.LiveSum | Theorem A | 38 | drafted | 10 of 20 declarations named in checked layers (v14) |
| New.Curve.PeriodDefs | Theorem A | 27 | drafted | 5 of 7 declarations named in checked layers (v14) |
| New.Data.AdmissibleData | Data (Lemma 4.1) | 61 | reviewed | 12 of 31 declarations named in checked layers (v14) |
| New.Data.ChosenPlaceLevels | Data (Lemma 4.1) | 55 | drafted | 9 of 16 declarations named in checked layers (v14) |
| New.Data.DataExist | Data (Lemma 4.1) | 85 | reviewed | 3 of 3 declarations named in checked layers (v14) |
| New.Data.Different | Data (Lemma 4.1) | 204 | reviewed | 37 of 65 declarations named in checked layers (v14) |
| New.Data.Magnitudes | Data (Lemma 4.1) | 112 | drafted | 21 of 31 declarations named in checked layers (v14) |
| New.Data.Weights | Data (Lemma 4.1) | 29 | drafted | 3 of 7 declarations named in checked layers (v14) |
| New.Data.WeilDataOfE | Data (Lemma 4.1) | 148 | drafted | 2 of 31 declarations named in checked layers (v14) |
| New.DiscreteSeries.BesselExistence | Theorem B | 169 | read | 0 of 15 declarations named in checked layers (v14) |
| New.Endgame.LongForms | Spine (Sections 2 to 5) | 58 | reviewed | 4 of 4 declarations named in checked layers (v14) |
| New.Endgame.OneSidedCriterion | Spine (Sections 2 to 5) | 63 | reviewed | 3 of 3 declarations named in checked layers (v14) |
| New.Endgame.PrimeError | Spine (Sections 2 to 5) | 68 | reviewed | 9 of 9 declarations named in checked layers (v14) |
| New.Endgame.ShortAndEnough | Spine (Sections 2 to 5) | 110 | reviewed | 13 of 13 declarations named in checked layers (v14) |
| New.Exchange.AlgebraicPartDefs | Theorem C | 154 | drafted | 20 of 36 declarations named in checked layers (v14) |
| New.Exchange.ChainNorms | Theorem C | 35 | reviewed | 3 of 3 declarations named in checked layers (v14) |
| New.Exchange.CharacterLiftNorm | Theorem C | 174 | drafted | 8 of 13 declarations named in checked layers (v14) |
| New.Exchange.CostOfSquares | Theorem C | 37 | read | 2 of 7 declarations named in checked layers (v14) |
| New.Exchange.CrudeModularData | Theorem C | 64 | read | 6 of 19 declarations named in checked layers (v14) |
| New.Exchange.CrudeRows | Theorem C | 204 | reviewed | 7 of 7 declarations named in checked layers (v14) |
| New.Exchange.GridFirstColumns | Theorem C | 227 | read | 1 of 9 declarations named in checked layers (v14) |
| New.Exchange.GridModuli | Theorem C | 77 | read | 7 of 24 declarations named in checked layers (v14) |
| New.Exchange.GridMove | Theorem C | 166 | drafted | 36 of 44 declarations named in checked layers (v14) |
| New.Exchange.GridParameters | Theorem C | 101 | drafted | 13 of 25 declarations named in checked layers (v14) |
| New.Exchange.LValueRatio | Theorem C | 20 | drafted | 5 of 9 declarations named in checked layers (v14) |
| New.Exchange.SquareLawFourier | Theorem C | 152 | read | 1 of 20 declarations named in checked layers (v14) |
| New.Exchange.TriangleArrows | Theorem C | 140 | drafted | 7 of 9 declarations named in checked layers (v14) |
| New.Exchange.TriangleLevelExponent | Theorem C | 90 | read | 1 of 16 declarations named in checked layers (v14) |
| New.Exchange.TriangleNorms | Theorem C | 42 | reviewed | 5 of 5 declarations named in checked layers (v14) |
| New.Filling.BesselSystem | Theorem B | 53 | read | 4 of 16 declarations named in checked layers (v14) |
| New.Filling.ColumnCoords | Theorem B | 33 | read | 2 of 6 declarations named in checked layers (v14) |
| New.Filling.DegreeBounds | Theorem B | 54 | read | 1 of 4 declarations named in checked layers (v14) |
| New.Filling.FillingData | Theorem B | 110 | read | 2 of 7 declarations named in checked layers (v14) |
| New.Filling.FillingTheorem | Theorem B | 29 | reviewed | 3 of 3 declarations named in checked layers (v14) |
| New.Filling.Moments | Theorem B | 291 | read | 1 of 6 declarations named in checked layers (v14) |
| New.Filling.PoincareSeries | Theorem B | 125 | read | 7 of 20 declarations named in checked layers (v14) |
| New.Filling.RowDimension | Theorem B | 16 | drafted | 1 of 2 declarations named in checked layers (v14) |
| New.Filling.Setup | Theorem B | 191 | read | 8 of 77 declarations named in checked layers (v14) |
| New.Forms.AuxiliaryPair | Theorem C | 108 | read | 6 of 15 declarations named in checked layers (v14) |
| New.GaloisRep.LabelUniqueness | Theorem C | 45 | read | 0 of 2 declarations named in checked layers (v14) |
| New.Heights.Heights | Theorem C | 35 | reviewed | 7 of 9 declarations named in checked layers (v14) |
| New.Heights.OneDeterminant | Theorem C | 102 | read | 4 of 9 declarations named in checked layers (v14) |
| New.Lift.ExponentLattices | Theorem C (twists) | 181 | read | 1 of 31 declarations named in checked layers (v14) |
| New.Main | Spine (Sections 2 to 5) | 64 | reviewed | 4 of 5 declarations named in checked layers (v14) |
| New.RealPlace.FloorKernels | Theorem B | 72 | read | 1 of 14 declarations named in checked layers (v14) |
| New.RealPlace.Size | Theorem B | 112 | read | 1 of 26 declarations named in checked layers (v14) |
| New.Rows.CartanIntegrality | Theorem C | 49 | read | 1 of 3 declarations named in checked layers (v14) |
| New.Rows.ComparisonForms | Theorem C | 164 | read | 3 of 13 declarations named in checked layers (v14) |
| New.Rows.HeckeValueHeight | Theorem C | 192 | read | 1 of 8 declarations named in checked layers (v14) |
| New.Rows.LiftVolumeHeight | Theorem C | 89 | reviewed | 6 of 6 declarations named in checked layers (v14) |
| New.Rows.MemberKernels | Theorem C | 157 | read | 2 of 16 declarations named in checked layers (v14) |
| New.Rows.MonomialCoefficientVector | Theorem C | 65 | drafted | 3 of 5 declarations named in checked layers (v14) |
| New.Rows.RowVolume | Theorem C | 50 | drafted | 6 of 8 declarations named in checked layers (v14) |
| New.Rows.SemiInvariantNorm | Theorem C | 11 | drafted | 1 of 2 declarations named in checked layers (v14) |
| New.Rows.Separation | Theorem C | 167 | read | 1 of 13 declarations named in checked layers (v14) |
| New.Rows.StackedDeterminants | Theorem C | 177 | read | 21 of 53 declarations named in checked layers (v14) |
| New.Seesaw.AdmissibleComb | Theorem A | 54 | drafted | 8 of 12 declarations named in checked layers (v14) |
| New.Seesaw.BesselGeneric | Theorem A | 89 | read | 3 of 7 declarations named in checked layers (v14) |
| New.Seesaw.EdgePair | Theorem A | 180 | read | 5 of 21 declarations named in checked layers (v14) |
| New.Seesaw.GoodDatumExists | Theorem A | 110 | read | 2 of 5 declarations named in checked layers (v14) |
| New.Seesaw.GradingsOfY | Theorem A | 126 | drafted | 23 of 33 declarations named in checked layers (v14) |
| New.Seesaw.IndexTypes | Theorem A | 146 | drafted | 36 of 65 declarations named in checked layers (v14) |
| New.Seesaw.IntegralAsCosetSum | Theorem A | 81 | drafted | 3 of 5 declarations named in checked layers (v14) |
| New.Seesaw.IntegralAway | Theorem A | 19 | read | 1 of 4 declarations named in checked layers (v14) |
| New.Seesaw.LatticeAndTorsionDefs | Theorem A | 25 | drafted | 4 of 7 declarations named in checked layers (v14) |
| New.Seesaw.LiftCharacters | Theorem A | 134 | read | 3 of 16 declarations named in checked layers (v14) |
| New.Seesaw.LinesStep | Theorem A | 80 | drafted | 1 of 2 declarations named in checked layers (v14) |
| New.Seesaw.NamesAtSplitLevel | Theorem A | 323 | read | 7 of 62 declarations named in checked layers (v14) |
| New.Seesaw.PairTensorData | Theorem A | 127 | read | 14 of 29 declarations named in checked layers (v14) |
| New.Seesaw.SeesawTheorem | Theorem A | 109 | reviewed | 3 of 3 declarations named in checked layers (v14) |
| New.Seesaw.UnfoldingStages | Theorem A | 90 | drafted | 5 of 6 declarations named in checked layers (v14) |
| New.Selmer.AptTupleDefs | Theorem C (twists) | 60 | read | 4 of 13 declarations named in checked layers (v14) |
| New.Selmer.AptTuples | Theorem C (twists) | 51 | read | 1 of 13 declarations named in checked layers (v14) |
| New.Selmer.Corepresentable | Theorem C (twists) | 185 | read | 1 of 22 declarations named in checked layers (v14) |
| New.Selmer.DenominatorBound | Theorem C (twists) | 139 | drafted | 1 of 2 declarations named in checked layers (v14) |
| New.Selmer.DeterminantBound | Theorem C (twists) | 74 | read | 2 of 17 declarations named in checked layers (v14) |
| New.Selmer.FitTwists | Theorem C (twists) | 151 | drafted | 25 of 33 declarations named in checked layers (v14) |
| New.Selmer.FitTwistsExist | Theorem C (twists) | 47 | reviewed | 1 of 1 declarations named in checked layers (v14) |
| New.Selmer.HeckeStableSubspaces | Theorem C (twists) | 92 | read | 3 of 7 declarations named in checked layers (v14) |
| New.Selmer.LevelPlacesChosen | Theorem C (twists) | 49 | read | 3 of 13 declarations named in checked layers (v14) |
| New.Selmer.RankOneDenominator | Theorem C (twists) | 43 | read | 1 of 6 declarations named in checked layers (v14) |
| New.Selmer.RibetElement | Theorem C (twists) | 176 | read | 1 of 5 declarations named in checked layers (v14) |
| New.Selmer.RowsExist | Theorem C (twists) | 61 | reviewed | 2 of 2 declarations named in checked layers (v14) |
| New.Selmer.TrianglePrimes | Theorem C (twists) | 99 | read | 0 of 1 declarations named in checked layers (v14) |
| New.Selmer.TwistForRows | Theorem C (twists) | 49 | reviewed | 1 of 1 declarations named in checked layers (v14) |
| New.Selmer.ValueFamilies | Theorem C (twists) | 119 | read | 1 of 6 declarations named in checked layers (v14) |
| New.Trace.BadShare | Theorem C | 90 | drafted | 4 of 6 declarations named in checked layers (v14) |
| New.Trace.GoodFormTransfer | Theorem C | 84 | reviewed | 5 of 5 declarations named in checked layers (v14) |
| New.Trace.GoodIdempotent | Theorem C | 83 | drafted | 18 of 28 declarations named in checked layers (v14) |
| New.Trace.LabelRigidity | Theorem C | 33 | drafted | 2 of 4 declarations named in checked layers (v14) |
