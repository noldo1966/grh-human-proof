# The Riemann Hypothesis and GRH for Dirichlet L-functions: a human-language proof from the compact Lean proof

**Arnoldo Miranda**

## 1. Introduction

**What this paper is.** Levent Alpöge announced in November 2026 (alpo.ge/remark.pdf) a proof, written in the proof assistant Lean with the AI system Claude, of the Riemann Hypothesis and of the Generalized Riemann Hypothesis (GRH) for Dirichlet $L$-functions. On 25 November 2026 Luke Sernau, with colleagues at Anthropic and Claude, released a shorter rewriting of that proof (the repository grh-lean), in two editions with the same statements. This paper gives the proof of the compact edition in human language. Lean's kernel accepts the compact edition with only the three standard axioms; we rebuilt it on our own machine on 25 November 2026 (Arizona time): the axiom check of the five theorems printed only propext, Classical.choice and Quot.sound, and Lean's checker replayed all 794 modules through the kernel without a failure. Mathlib's own compiled files came from Mathlib's cache and were not rechecked. The build report is published with this paper. That is a check by machine. This paper is the check by reading.

**How it is built.** The top layer, printed here, is the proof read straight through. Behind every line is a "+" that opens a layer with the details, and every layer has its own "+", with no floor. Every step ends in one of three ways: proved on the page, a cited published theorem, or a marked open break. **This is a living document:** open breaks are stated as lemmas, never as facts, and the layers below them are being written and published as they are finished.

**Theorem 1.1.** *For every modulus $N\ge1$ and every Dirichlet character $\chi$ mod $N$, $L(s,\chi)$ $\ne0$ whenever $\operatorname{Re}s>\tfrac12$, except at $s=1$ when $\chi$ is principal.*

**Corollary 1.2.** *(a) For every Dirichlet character $\chi$, every zero of $L(s,\chi)$ with $0<\operatorname{Re}s<1$ has $\operatorname{Re}s=\tfrac12$. (b) (The Riemann Hypothesis.) Every zero $s\ne1$ of $\zeta$ other than $-2,-4,-6,\dots$ has $\operatorname{Re}s=\tfrac12$.*

These are the statements of the file Statements.lean of the Lean proof, which imports only Mathlib: Theorem 1.1 is DirichletLNonvanishingRightOfHalf, Corollary 1.2(a) is DirichletLZerosOnLine, and (b) is RiemannZetaZerosOnLine, which Mathlib's RiemannHypothesis unfolds to. Theorem 1.1 is proved in Section 3 from Theorem 3.1; Corollary 1.2 is proved in Section 3.

**The foundation and what remains open.** The proof on the page rests on one foundation, (F1), and on a list of named open steps, (F2); nothing else is assumed, and no step above them is left unproved without a mark.
- (F1) Mathlib at the pinned commit 56a0058: its definitions (among them $\zeta$, Dirichlet characters and $L(s,\chi)$) and the theorems it proves, each named where it is used.
- (F2) Named open steps, not assumptions. Every result of the Lean proof that is used above and is not yet written on the page is a node with status *break*: it states its claim in full and names the Lean declarations that prove it, in the proof part (folder New) or in the background library (folder Lib). This version has 346 open breaks, 210 on New and 136 on Lib: 12 under the constant $C_0$ of the data, 2 under Lemma 4.1, 30 under the definitions of Section 5, 70 under Theorem A, 53 under Theorem B, 174 under Theorem C and 5 under Lemma 5.0. Two steps cite published theorems instead (both from Serre, Linear Representations of Finite Groups, under the labels). Theorem 1.1 and Corollary 1.2 are therefore proved on the page conditionally on these named breaks (their proofs reach 346 of them through the layers and the anchors); every other step is proved on the page from (F1). The results of the Lean proof enter the spine at Lemma 2.1 (transform of the remainder) and Lemma 2.2 (Landau's lemma, in the form the Lean proof proves), both now proved in their layers from Mathlib; at Lemma 2.3 (one good twist), proved in its layer, including the theta transformation in absolute value and the Pólya–Vinogradov inequality with an explicit constant, with no break below it; at Lemma 3.2 (symmetry of zeros), proved in its layer from Mathlib alone; at Lemma 4.1 (data exist), written in its layer, with Lemma 4.1.8 (a prime $\equiv1$ in a long window) now proved there, from 2 library results marked as breaks below it (a zero-free disc at $1$, uniform in the modulus); at Lemma 5.0 (the pairing matrix), proved in its layer from 5 library facts marked as breaks there; at the data, through the constant $C_0$ used to define $c$ (the constant of the jets, now proved in its layer from 12 marked breaks, 8 of them library results such as the law of complex multiplication for theta functions and the Chowla–Selberg formula); in the definitions of $\tilde L$, $\chi_K$, the norms and the covolume; and below Theorems A, B and C, whose proofs are written in their layers from the breaks marked there.
The road: Section 2 turns a one-sided bound for a weighted prime count into a zero-free half-plane; Section 3 reduces Theorem 1.1 to that bound (Theorem 3.1) and proves Corollary 1.2; Section 4 proves Theorem 3.1 from one inequality, (⋆); Section 5 proves (⋆) from Theorems A, B and C; Section 6 describes what the layers below Theorems A, B and C contain.

## 2. A one-sided bound gives a zero-free half-plane

Throughout this section $d$ is a prime $\equiv7\pmod 8$ and $M\ge1$ is prime to $d$; $\lambda_M$ and $R_M$ are as defined. The point is that the weights are $\ge0$: only an **upper** bound for $R_M$ is needed to exclude zeros, by Landau's lemma.

**Lemma 2.1 (the transform of the remainder).** *The function $\mathcal E(v)=R_M(e^v)$ is polar with residue function*
$$\mathrm{res}(\rho)=\frac{1}{\varphi(M)\,\rho(1-\rho)}\sum_{\xi\bmod M}\Bigl(\operatorname{ord}_{\rho}\tilde L(\cdot,\xi)-\operatorname{ord}_{\rho}\tilde L(\cdot,\xi\chi_K)\Bigr)\quad(\rho\ne0,1),\qquad \mathrm{res}(0)=\mathrm{res}(1)=0,$$
*$\operatorname{ord}_\rho$ denoting the order of vanishing at $\rho$. In particular the transform $\Phi$ of $\mathcal E$ has no pole at $s=1$; and the number inside $\operatorname{Re}$ in the definition of $c_M$ is real.*

*Proof.* Throughout, $d$ is a prime $\equiv7\pmod 8$, $M\ge1$ is prime to $d$, $\lambda=\lambda_M$ is the weight, and $\xi$ runs over the Dirichlet characters mod $M$; $\xi\chi_K$ is the character mod $Md$ of Lemma 2.1.2, $n\mapsto\xi(n)\chi_K(n)$. Write
$$D(s)=\sum_{\xi\bmod M}\Bigl(\frac{\tilde L'}{\tilde L}(s,\xi\chi_K)-\frac{\tilde L'}{\tilde L}(s,\xi)\Bigr),\qquad \ell(s)=\frac{D(s)-1}{\varphi(M)} .$$
The number inside $\operatorname{Re}$ in the definition of $c_M$ (definition of the remainder) is exactly $\ell(1)$, so $c_M=\operatorname{Re}\ell(1)$, a real number. Let $Z$ be the set of points where at least one of the finitely many entire functions $\tilde L(\cdot,\xi)$, $\tilde L(\cdot,\xi\chi_K)$ vanishes, let $\Omega=\mathbb C\setminus(Z\cup\{0\})$, and define
$$G(s)=\frac{\ell(s)}{s}-c_M\quad(s\in\Omega),\qquad \Phi(s)=\frac{G(s)}{s-1}\quad(s\in\Omega,\ s\ne1).$$
We check the five conditions of the definition of polar for $\mathcal E$, $\Phi$ and $\mathrm{res}$.

*Conditions 1 and 2.* $\mathcal E$ is measurable and $|\mathcal E(v)|\le(|c_M|+5)e^v$ for $v\ge0$, by Lemma 2.1.1(c). So condition 2 holds with $C=|c_M|+5$.

*Condition 3.* $\Phi$ is meromorphic on $\mathbb C$ by Lemma 2.1.4(c), and $\Phi(s)=\int_0^\infty\mathcal E(v)e^{(1-s)v}\,dv$ for $\operatorname{Re}s>2$ by Lemma 2.1.6.

*Condition 4.* For $s\in\Omega$, $s\ne1$, the definition of $\Phi$ gives $(s-1)\Phi(s)=G(s)$. By Lemma 2.1.4(a),(b), $\Omega$ is an open set containing the closed half-plane $\operatorname{Re}s\ge1$ and $G$ is analytic on $\Omega$. So $G$ is the required extension of $(s-1)\Phi(s)$, and its value at $s=1$ is $G(1)=0$ by Lemma 2.1.7.

*Condition 5 at $\rho=1$.* Since $1\in\Omega$ and $\Omega$ is open, every $s\ne1$ close enough to $1$ lies in $\Omega$, and there $(s-1)\Phi(s)=G(s)$. As $G$ is continuous at $1$ with $G(1)=0$, $(s-1)\Phi(s)\to0=\mathrm{res}(1)$ as $s\to1$, $s\ne1$.

*Condition 5 at $\rho\ne1$, $\operatorname{Re}\rho>0$.* Then also $\rho\ne0$. By Lemma 2.1.4(d) there is $r>0$ such that every $s$ with $0<|s-\rho|<r$ lies in $\Omega$ and is $\ne1$. For such $s$, multiplying the definitions of $\Phi$, $G$, $\ell$ and $D$ by $s-\rho$,
$$(s-\rho)\Phi(s)=\frac{1}{s-1}\Bigl(\frac{(s-\rho)\ell(s)}{s}-c_M\,(s-\rho)\Bigr),$$
$$(s-\rho)\ell(s)=\frac{1}{\varphi(M)}\Bigl(\sum_{\xi\bmod M}\Bigl((s-\rho)\frac{\tilde L'}{\tilde L}(s,\xi\chi_K)-(s-\rho)\frac{\tilde L'}{\tilde L}(s,\xi)\Bigr)-(s-\rho)\Bigr).$$
As $s\to\rho$, $s\ne\rho$: by Lemma 2.1.3(iii), applied to each $\tilde L(\cdot,\psi)$, each term $(s-\rho)\frac{\tilde L'}{\tilde L}(s,\psi)$ tends to $\operatorname{ord}_\rho\tilde L(\cdot,\psi)$, and $(s-\rho)\to0$; so
$$(s-\rho)\ell(s)\to\frac{1}{\varphi(M)}\sum_{\xi\bmod M}\Bigl(\operatorname{ord}_\rho\tilde L(\cdot,\xi\chi_K)-\operatorname{ord}_\rho\tilde L(\cdot,\xi)\Bigr).$$
Further $s\to\rho\ne0$, $c_M(s-\rho)\to0$ and $s-1\to\rho-1\ne0$. Hence
$$(s-\rho)\Phi(s)\to\frac{1}{(\rho-1)\,\rho\,\varphi(M)}\sum_{\xi}\Bigl(\operatorname{ord}_\rho\tilde L(\cdot,\xi\chi_K)-\operatorname{ord}_\rho\tilde L(\cdot,\xi)\Bigr)=\frac{1}{\varphi(M)\,\rho(1-\rho)}\sum_{\xi}\Bigl(\operatorname{ord}_\rho\tilde L(\cdot,\xi)-\operatorname{ord}_\rho\tilde L(\cdot,\xi\chi_K)\Bigr),$$
where the last step multiplies numerator and denominator by $-1$ and uses $-(\rho-1)=1-\rho$. The right side is $\mathrm{res}(\rho)$.

So $\mathcal E$ is polar with residue function $\mathrm{res}$. The value $\mathrm{res}(0)=0$ enters no condition, since condition 5 concerns only $\operatorname{Re}\rho>0$. $\Phi$ has no pole at $1$: by condition 5 at $\rho=1$, $(s-1)\Phi(s)\to0$, and by condition 4, $\Phi(s)=G(s)/(s-1)$ near $1$ with $G$ analytic at $1$ and $G(1)=0$, so $\Phi$ extends analytically to $s=1$ (with value $G'(1)$). Finally, the number inside $\operatorname{Re}$ in the definition of $c_M$ is $\ell(1)$, which is real by Lemma 2.1.7. $\square$

**Lemma 2.2 (Landau).** *Let $\mathcal E$ be polar with residue function $\mathrm{res}$, let $\beta>0$, suppose $\operatorname{Re}\,\mathrm{res}(x)\ge0$ for every real $x>\beta$, and suppose $\mathcal E(v)\le e^{(\beta-1)v}$ for all large $v$. Then $\mathrm{res}(\rho)=0$ for every $\rho$ with $\operatorname{Re}\rho>\beta$.*
This is Landau's theorem that a Laplace transform of a function of one sign has a singularity at the real point of its abscissa of convergence, in a form that allows real simple poles of non-negative residue.

*Proof.* Let $C$ and $\Phi$ be as in the definition of polar (conditions 2, 3 and 5 are used; condition 4 is not), and choose a real $Y$ with $\mathcal E(v)\le e^{(\beta-1)v}$ for every $v\ge Y$. Put
$$K=\max\bigl(1,\ |C|\,e^{2Y}\bigr),\qquad f(v)=Ke^{\beta v}-\mathcal E(v)e^{v},\qquad \Psi(s)=\frac{K}{s-\beta}-\Phi(s).$$
*Convention.* As in the Lean definition, $\Phi$ is a function $\mathbb C\to\mathbb C$ that is meromorphic at every point: at a pole it has some complex value, which the argument never uses. Condition 3 does use values of $\Phi$, but only at points with $\operatorname{Re}s>2$, and $\Phi$ has no pole there: for $\operatorname{Re}s>2$, condition 3 and condition 2 give $|\Phi(s)|\le\int_0^\infty Ce^{v}e^{(1-\operatorname{Re}s)v}\,dv=\frac{C}{\operatorname{Re}s-2}$, so $\Phi$ is bounded near every such point, while near a pole $|\Phi|$ tends to infinity. Condition 5 and every limit below depend only on values near a point, not at it. The same holds for $\Psi$, with an arbitrary value at $s=\beta$. So $\Psi(s)$ is a complex number for every $s$.

Claim 1 shows $f(v)\ge0$ for $v>0$; it defines the measure $\mu$ with density $f$ on $(0,\infty)$, the set $S$ of real $t$ with $\int_0^\infty e^{-tv}f(v)\,dv<\infty$, and the transform $M(s)=\int_0^\infty e^{-sv}f(v)\,dv$. Claim 2 shows $M=\Psi$ where $\operatorname{Re}s>2$ and $\operatorname{Re}s>\beta$. Claim 3 defines $a=\sup\bigl(\{\beta\}\cup(\mathbb R\setminus S)\bigr)$ (this is the only definition of $a$ used; Claim 3 also shows $a=\max(\beta,\inf S)$, the larger of $\beta$ and the abscissa $\inf S$ of the gloss, but that identity is not used), shows $\beta\le a\le 2+\beta$, and shows that $M$ is analytic on the half-plane $H_a=\{s:\operatorname{Re}s>a\}$. Claim 4 shows that $\Psi$ is meromorphic on $\mathbb C$ and continues the equality $M=\Psi$ to punctured discs inside $H_a$ around every point of $H_a$. Claim 5 shows that $(s-\rho)\Psi(s)\to-\mathrm{res}(\rho)$ at every $\rho$ with $\operatorname{Re}\rho>\beta$. Since $\beta\le a$, either $a=\beta$ or $a>\beta$. Claim 6 proves the conclusion of the lemma when $a=\beta$, and Claim 7 shows that $a>\beta$ is impossible (this is Landau's argument: a non-negative integrand forces a singularity of the transform at the real point $a$, and the hypothesis on the residues removes it). So $a=\beta$, and Claim 6 proves the lemma. $\square$

**Lemma 2.3 (one good twist).** *Let $\beta>\tfrac12$, $y\ge0$, and let $\alpha$ be a unit mod $M$ such that every prime $d\equiv \alpha\pmod M$ satisfies $d\equiv7\pmod8$ and is prime to $M$. Then some prime $d\equiv \alpha\pmod M$ has $\tilde L(s,\xi\chi_K)\ne0$ for every character $\xi$ mod $M$ and every $s$ with $\operatorname{Re}s\ge\beta$, $|\operatorname{Im}s|\le y$ (here $K=\mathbb Q(\sqrt{-d})$).*

*Proof.* The analytic work is in the layer below (2.3.1 to 2.3.12); what follows is counting. The road: for each character $\xi$ mod $M$, the primes $d$ for which some $\tilde L(s,\xi\chi_K)$ vanishes in the box number $O(x^{1-\mathsf r/2})$ up to $x$ (Lemma 2.3.12); if every prime of the class were of this kind for some $\xi$, the primes of the class would be too few for Dirichlet's divergence of $\sum_{p\equiv\alpha}\log p/p$.

Since $\beta>\tfrac12$, the number $\min(1,\beta-\tfrac12)$ is positive; put $\mathsf r=\min(1,\beta-\tfrac12)/10$. Then $0<9\mathsf r<\min(1,\beta-\tfrac12)$, so
$$\tfrac12+9\mathsf r<\beta\qquad\text{and}\qquad 0<\mathsf r<\tfrac19 .$$
Suppose, for a contradiction, that the lemma is false: for every prime $d\equiv\alpha\pmod M$ there are a character $\xi$ mod $M$ and an $s$ with $\operatorname{Re}s\ge\beta$, $|\operatorname{Im}s|\le y$ and $\tilde L(s,\xi\chi_K)=0$.

*Part 1 (every prime of the class is exceptional).* For a character $\xi$ mod $M$ and an integer $x\ge1$ let $B_\xi(x)$ be the set of Lemma 2.3.12, formed with this $\mathsf r$ and this $y$. Let $d\le x$ be a prime with $d\equiv\alpha\pmod M$. By the hypothesis of the lemma, $d\equiv7\pmod8$ and $d$ is prime to $M$. By the assumption there are $\xi$ and $s$ with $\operatorname{Re}s\ge\beta>\tfrac12+9\mathsf r$, $|\operatorname{Im}s|\le y$ and $\tilde L(s,\xi\chi_K)=0$. So $d\in B_\xi(x)$ for this $\xi$. Let $P(x)$ be the number of primes $d\le x$ with $d\equiv\alpha\pmod M$. Every such prime lies in the union of the sets $B_\xi(x)$ over the $\varphi(M)$ characters $\xi$ mod $M$, and the number of elements of a finite union is at most the sum of the numbers of elements, so
$$P(x)\le\sum_{\xi\bmod M}\#B_\xi(x).$$

*Part 2 (a power bound for $P$).* By Lemma 2.3.12, for each $\xi$ there are a real $A_\xi\ge0$ and an integer $x_\xi\ge1$ with $\#B_\xi(x)\le A_\xi x^{1-\mathsf r/2}$ for every integer $x\ge x_\xi$. Put $A=\sum_\xi A_\xi$ and $x_1=\max_\xi x_\xi$ (finitely many $\xi$). For every integer $x\ge x_1$, Part 1 and these bounds give
$$P(x)\le\sum_\xi A_\xi x^{1-\mathsf r/2}=A\,x^{1-\mathsf r/2}.$$

*Part 3 (the series $\sum_{p\equiv\alpha}\log p/p$ converges).* Choose an integer $k_0\ge0$ with $2^{k_0}\ge x_1$. For an integer $k\ge k_0$ let $\Sigma_k$ be the sum of $\log p/p$ over the primes $p\equiv\alpha\pmod M$ with $2^k<p\le2^{k+1}$.
- *The number of terms.* These primes are among the primes counted by $P(2^{k+1})$, and $2^{k+1}\ge2^{k_0}\ge x_1$, so by Part 2 there are at most $A\,2^{(k+1)(1-\mathsf r/2)}$ of them.
- *The size of a term.* For real $u\ge0$ and $\epsilon>0$, $\log u\le u^{\epsilon}/\epsilon$ (F1); with $\epsilon=\mathsf r/4$, $\log p\le\frac{4}{\mathsf r} p^{\mathsf r/4}$, so $\frac{\log p}{p}\le\frac{4}{\mathsf r} p^{\mathsf r/4-1}$. The exponent $\mathsf r/4-1$ is negative (as $\mathsf r<\frac19$), and $p>2^k$, so $p^{\mathsf r/4-1}\le(2^k)^{\mathsf r/4-1}$.
- *The block.* Multiplying,
$$\Sigma_k\le A\,2^{(k+1)(1-\mathsf r/2)}\cdot\frac{4}{\mathsf r}\,2^{k(\mathsf r/4-1)}=\frac{4A}{\mathsf r}\,2^{1-\mathsf r/2}\,2^{k\left((1-\mathsf r/2)+(\mathsf r/4-1)\right)}=\frac{4A}{\mathsf r}\,2^{1-\mathsf r/2}\,2^{-k\mathsf r/4}.$$
Let $S_0$ be the (finite) sum of $\log p/p$ over the primes $p\le2^{k_0}$ with $p\equiv\alpha$. For any integer $N'\ge1$, choose $k_1\ge k_0$ with $2^{k_1}\ge N'$; every prime $p\le N'$ with $p\equiv\alpha$ lies in $[1,2^{k_0}]$ or in exactly one interval $(2^k,2^{k+1}]$ with $k_0\le k<k_1$. All terms are $\ge0$, so the sum $S(N')$ of $\log p/p$ over the primes $p\le N'$, $p\equiv\alpha$, satisfies
$$S(N')\le S_0+\sum_{k=k_0}^{k_1-1}\Sigma_k\le S_0+\frac{4A}{\mathsf r}\,2^{1-\mathsf r/2}\sum_{k\ge0}\bigl(2^{-\mathsf r/4}\bigr)^k=S_0+\frac{4A}{\mathsf r}\cdot\frac{2^{1-\mathsf r/2}}{1-2^{-\mathsf r/4}},$$
a geometric series with ratio $2^{-\mathsf r/4}\in(0,1)$. So the partial sums of the series of non-negative terms $\sum_{p\equiv\alpha}\log p/p$ are bounded, and the series converges (F1).

*Part 4 (the contradiction).* Mathlib proves (F1), for a unit $\alpha$ mod $M$, that the series $\sum_{n\ge1}a_n/n$ diverges, where $a_n=\Lambda(n)$ if $n$ is a prime with $n\equiv\alpha\pmod M$ and $a_n=0$ otherwise (this is the analytic heart of Dirichlet's theorem on primes in progressions). For a prime $n$, $\Lambda(n)=\log n$ (F1). So this series is the series $\sum_{p\equiv\alpha}\log p/p$ of Part 3, which converges. This contradiction proves the lemma. $\square$

**Proposition 2.4 (one-sided criterion).** *Let $\beta>\tfrac12$ and let $\alpha$ be a unit mod $M$ such that every prime $d\equiv \alpha\pmod M$ satisfies $d\equiv7\pmod8$, is prime to $M$, and has $R_M(x)\le x^{\beta-1}$ for all large $x$ (with $R_M$ formed with this $d$). Then $\tilde L(\rho,\chi)\ne0$ for every character $\chi$ mod $M$ and every $\rho$ with $\operatorname{Re}\rho>\beta$.*

*Proof.* Fix $\chi$ and $\rho$ with $\operatorname{Re}\rho>\beta$. If $\operatorname{Re}\rho>1$ there is nothing to prove (F1), so let $\beta<\operatorname{Re}\rho\le1$. By Lemma 2.3 with $y=|\operatorname{Im}\rho|$ choose a prime $d\equiv \alpha$ such that
$$\tilde L(s,\xi\chi_K)\ne0\quad\text{for all }\xi\bmod M,\ \operatorname{Re}s\ge\beta,\ |\operatorname{Im}s|\le|\operatorname{Im}\rho|.\tag{2.1}$$
Let $\mathcal E(v)=R_M(e^v)$, polar with the residue function $\mathrm{res}$ of Lemma 2.1. We check the hypotheses of Lemma 2.2.

*Growth.* By hypothesis $R_M(x)\le x^{\beta-1}$ for large $x$, so $\mathcal E(v)\le e^{(\beta-1)v}$ for large $v$.

*Sign of the residues at real points.* Let $x>\beta$ be real. If $x=1$: $\mathrm{res}(1)=0$ by Lemma 2.1. If $x>1$: no $\tilde L(\cdot,\xi)$ or $\tilde L(\cdot,\xi\chi_K)$ vanishes at $x$, since $\operatorname{Re}x>1$ (F1), so all orders are $0$ and $\mathrm{res}(x)=0$. If $\beta<x<1$: by (2.1) (with $s=x$, $|\operatorname{Im}x|=0$), $\operatorname{ord}_x\tilde L(\cdot,\xi\chi_K)=0$, so
$$\mathrm{res}(x)=\frac{1}{\varphi(M)\,x(1-x)}\sum_\xi\operatorname{ord}_x\tilde L(\cdot,\xi)\ \ge 0,$$
since $x(1-x)>0$ and orders of vanishing are $\ge0$. In every case $\operatorname{Re}\,\mathrm{res}(x)\ge0$.

Lemma 2.2 (with $\beta>\tfrac12>0$) now gives $\mathrm{res}(\rho)=0$. If $\rho=1$, then $\tilde L(1,\chi)\ne0$ (for principal $\chi$: Mathlib defines the entire form by $\tilde L(s,\chi)=(s-1)L(s,\chi)$ for $s\ne1$ and $\tilde L(1,\chi)=\prod_{p\mid M}(1-p^{-1})$, the product over the primes dividing $M$, and proves that $(s-1)L(s,\chi)\to\prod_{p\mid M}(1-p^{-1})$ as $s\to1$, $s\ne1$, so this value is the residue of $L(s,\chi)$ at $1$; Mathlib's identity $\varphi(M)\prod_{p\mid M}p=M\prod_{p\mid M}(p-1)$, divided by the positive integer $M\prod_{p\mid M}p$, gives $\frac{\varphi(M)}{M}=\prod_{p\mid M}\frac{p-1}{p}=\prod_{p\mid M}(1-p^{-1})$; and $\varphi(M)\ge1$, since $1$ is prime to $M$; so $\tilde L(1,\chi)=\varphi(M)/M>0$; for the others, (F1)), and we are done. So let $\rho\ne1$; also $\rho\ne0$, so $\rho(1-\rho)\ne0$. By (2.1) at $s=\rho$, the second sum in $\mathrm{res}(\rho)$ vanishes. Hence
$$\sum_{\xi\bmod M}\operatorname{ord}_\rho\tilde L(\cdot,\xi)=0 .$$
Every term is $\ge0$, so every term is $0$; in particular $\operatorname{ord}_\rho\tilde L(\cdot,\chi)=0$, that is, $\tilde L(\rho,\chi)\ne0$. $\square$

## 3. The reduction to one bound, and the proof of the theorems

**Theorem 3.1 (the one-sided bound).** *Let $N_0$ be a positive multiple of $18480=2^4\cdot3\cdot5\cdot7\cdot11$, and let $d$ be a prime with $d\equiv N_0/2-1\pmod{N_0}$. Let $0<\varepsilon<\tfrac1{100}$. Then $R_{N_0}(x)\le x^{8\varepsilon-1/2}$ for all large $x$.*
The proof occupies Sections 4 and 5. Here we only note that the hypotheses make sense: $16\mid N_0$, so $N_0/2\equiv0\pmod 8$ and $d\equiv-1\equiv7\pmod8$; and $d$ is prime to $N_0$ because $d\equiv N_0/2-1$ is odd and $\gcd(N_0/2-1,N_0)=1$ (a common divisor divides $2\cdot(N_0/2-1)-N_0=-2$, and $N_0/2-1$ is odd).

**Proof of Theorem 1.1.** Let $\chi$ be a character mod $q$ and $\rho$ a zero of $L(\cdot,\chi)$ with $\operatorname{Re}\rho>\tfrac12$, $\rho\ne1$ if $\chi$ is principal; we derive a contradiction. Put
$$\varepsilon=\frac{\min(\operatorname{Re}\rho,1)-\tfrac12}{51},\qquad \beta=8\varepsilon+\tfrac12 .$$
Then $0<\varepsilon\le\frac{1/2}{51}<\frac1{100}$, and $\beta-\tfrac12=8\varepsilon<51\varepsilon\le\operatorname{Re}\rho-\tfrac12$, so $\tfrac12<\beta<\operatorname{Re}\rho$.

*Change of modulus.* Let $N_0=18480\,q$ and let $\chi'$ be the character mod $N_0$ induced by $\chi$. Then $L(s,\chi')=L(s,\chi)\prod_{p\mid N_0,\ p\nmid q}(1-\chi(p)p^{-s})$ for every $s$ with $\chi\ne1$ or $s\ne1$ (Mathlib, DirichletCharacter.LFunction_changeLevel, whose product runs over all primes $p\mid N_0$; the factors with $p\mid q$ equal $1$, since $\chi(p)=0$ for them). This applies at $s=\rho$, as $\rho\ne1$ if $\chi$ is principal; so $L(\rho,\chi')=0$. And $\chi'$ is principal exactly when $\chi$ is (Mathlib, DirichletCharacter.changeLevel_eq_one_iff), so $\tilde L(\rho,\chi')=0$ (when $\chi$ is principal, $\rho\ne1$ and $\tilde L(\rho,\chi')=(\rho-1)L(\rho,\chi')=0$).

*The class.* Let $\alpha=N_0/2-1=9240q-1$. Then $\alpha^2=N_0(N_0/4-1)+1\equiv1\pmod{N_0}$ (as $4\mid N_0$), so $\alpha$ is a unit mod $N_0$. Every prime $d\equiv \alpha\pmod{N_0}$ satisfies the hypotheses of Theorem 3.1 with this $N_0$, so $d\equiv7\pmod8$, $d$ is prime to $N_0$, and (Theorem 3.1 with our $\varepsilon$) $R_{N_0}(x)\le x^{8\varepsilon-1/2}=x^{\beta-1}$ for all large $x$.

Proposition 2.4 with $M=N_0$ and this $\beta$ gives $\tilde L(\rho,\chi')\ne0$, a contradiction. $\square$

**Proof of Corollary 1.2.** (a) Let $L(s,\chi)=0$ with $0<\operatorname{Re}s<1$. By Theorem 1.1, $\operatorname{Re}s\le\tfrac12$. Mathlib's gamma factor of $\chi$ is $\Gamma_{\mathbb R}(s)$ if $\chi$ is even and $\Gamma_{\mathbb R}(s+1)$ if $\chi$ is odd, where $\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)$; and $\Gamma_{\mathbb R}(z)\ne0$ whenever $\operatorname{Re}z>0$ (Mathlib, Gammaℝ_ne_zero_of_re_pos). Since $\operatorname{Re}s>0$ and $\operatorname{Re}(s+1)>0$, the gamma factor of $\chi$ does not vanish at $s$. Also $\operatorname{Re}s\ne0$ and $s\ne1$. So Lemma 3.2 gives $L(1-s,\chi^{-1})=0$. If $\operatorname{Re}s<\tfrac12$, then $\operatorname{Re}(1-s)>\tfrac12$ and $1-s\ne1$, and Theorem 1.1 for $\chi^{-1}$ is contradicted. So $\operatorname{Re}s=\tfrac12$.

(b) Let $\zeta(s)=0$, $s\ne1$, $s\notin\{-2,-4,\dots\}$. Let $Z$ be Mathlib's completed zeta function (completedRiemannZeta), the continuation of $\Gamma_{\mathbb R}(s)\zeta(s)$ with $\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)$. We use four facts from Mathlib: $Z(1-s)=Z(s)$ (completedRiemannZeta_one_sub); $\zeta(s)=Z(s)/\Gamma_{\mathbb R}(s)$ for $s\ne0$ (riemannZeta_def_of_ne_zero), where Mathlib gives $\Gamma_{\mathbb R}$ the value $0$ at its poles; $\Gamma_{\mathbb R}(s)=0$ exactly when $s\in\{0,-2,-4,\dots\}$ (Gammaℝ_eq_zero_iff); and $\zeta(0)=-\tfrac12$ (riemannZeta_zero). Also the $L$-function of the trivial character mod $1$ is $\zeta$ (LFunction_modOne_eq).
- Theorem 1.1 at $s$ (the trivial character mod $1$, and $s\ne1$) gives $\operatorname{Re}s\le\tfrac12$.
- $s\ne0$, because $\zeta(0)=-\tfrac12\ne0$. So $0=\zeta(s)=Z(s)/\Gamma_{\mathbb R}(s)$, and $\Gamma_{\mathbb R}(s)\ne0$ because $s\notin\{0,-2,-4,\dots\}$; hence $Z(s)=0$, and so $Z(1-s)=0$.
- $\operatorname{Re}(1-s)=1-\operatorname{Re}s\ge\tfrac12>0$, so $1-s\ne0$ and $\Gamma_{\mathbb R}(1-s)\ne0$ (Gammaℝ_ne_zero_of_re_pos). Hence $\zeta(1-s)=Z(1-s)/\Gamma_{\mathbb R}(1-s)=0$.
- Theorem 1.1 at $1-s$ (where $1-s\ne1$, as $s\ne0$) gives $\operatorname{Re}(1-s)\le\tfrac12$, that is, $\operatorname{Re}s\ge\tfrac12$.

Hence $\operatorname{Re}s=\tfrac12$. $\square$

**Lemma 3.2 (symmetry of zeros).** *Let $\chi$ be a Dirichlet character, $L(s,\chi)=0$, $\operatorname{Re}s\ne0$ and $s\ne1$. Then either the gamma factor of $\chi$ vanishes at $s$ (as Mathlib defines it), or $L(1-s,\chi^{-1})=0$.*

Here $\chi$ is a character mod $q$ for an integer $q\ge1$, and the gamma factor $\Gamma_\chi$, the completed function $\widehat L$, the induced characters $\psi{\uparrow}q$ and the conventions on division are those of the conventions of this proof.

*Proof.* Since $\operatorname{Re}s\ne0$ and $\operatorname{Re}0=0$, we have $s\ne0$. By Lemma 3.2.1 there are a divisor $q^\sharp\ge1$ of $q$ and a primitive character $\chi^\sharp$ mod $q^\sharp$ with $\chi=\chi^\sharp{\uparrow}q$; moreover $\Gamma_\chi(t)=\Gamma_{\chi^\sharp}(t)$ for every $t\in\mathbb C$, $\chi^{-1}=(\chi^\sharp)^{-1}{\uparrow}q$, and $(\chi^\sharp)^{-1}$ is primitive mod $q^\sharp$.

*Part 1: $L(s,\chi^\sharp)=0$.* Since $s\ne1$, (C3) of the conventions applies to $\psi=\chi^\sharp$ at $s$:
$$0=L(s,\chi)=L(s,\chi^\sharp{\uparrow}q)=L(s,\chi^\sharp)\,P(s),\qquad P(s)=\prod_{p\mid q}\bigl(1-\chi^\sharp(p)p^{-s}\bigr),$$
the product over the primes $p$ dividing $q$. By Lemma 3.2.2 (with $\psi=\chi^\sharp$, $n=q$, and $\operatorname{Re}s\ne0$), $P(s)\ne0$. A product of two complex numbers is $0$ only if one factor is $0$, so $L(s,\chi^\sharp)=0$. (For a prime $p$ dividing $q^\sharp$ with $q^\sharp>1$, $p$ is not a unit mod $q^\sharp$, so $\chi^\sharp(p)=0$ and the factor at $p$ is $1$; so the factors that can matter are those at the primes dividing $q$ but not $q^\sharp$, and by Lemma 3.2.2 none of them vanishes off the line $\operatorname{Re}s=0$.)

*Part 2: the alternative.* If $\Gamma_\chi(s)=0$, the first alternative of the lemma holds and we are done. So let $\Gamma_\chi(s)\ne0$; then $\Gamma_{\chi^\sharp}(s)=\Gamma_\chi(s)\ne0$. By (C1) for $\chi^\sharp$ at $s$ (allowed because $s\ne0$),
$$0=L(s,\chi^\sharp)=\frac{\widehat L(s,\chi^\sharp)}{\Gamma_{\chi^\sharp}(s)} .$$
The denominator is not $0$, so multiplying both sides by it gives $\widehat L(s,\chi^\sharp)=0$.

*Part 3: the functional equation.* Apply (C2) to the primitive character $(\chi^\sharp)^{-1}$ mod $q^\sharp$, at the point $s$:
$$\widehat L\bigl(1-s,(\chi^\sharp)^{-1}\bigr)=(q^\sharp)^{\,s-1/2}\,W\bigl((\chi^\sharp)^{-1}\bigr)\,\widehat L\bigl(s,((\chi^\sharp)^{-1})^{-1}\bigr).$$
In a group $(g^{-1})^{-1}=g$, so $((\chi^\sharp)^{-1})^{-1}=\chi^\sharp$, and the last factor is $\widehat L(s,\chi^\sharp)=0$ by Part 2. Hence $\widehat L(1-s,(\chi^\sharp)^{-1})=0$, whatever the values of $(q^\sharp)^{s-1/2}$ and of the root number $W((\chi^\sharp)^{-1})$. (This direction of the argument needs no property of the root number; in particular it does not need $W\ne0$, which would be needed only to go back from $1-s$ to $s$.)

*Part 4: back to $L$.* Since $s\ne1$, $1-s\ne0$, so (C1) applies to $(\chi^\sharp)^{-1}$ at $1-s$:
$$L\bigl(1-s,(\chi^\sharp)^{-1}\bigr)=\frac{\widehat L(1-s,(\chi^\sharp)^{-1})}{\Gamma_{(\chi^\sharp)^{-1}}(1-s)}=\frac{0}{\Gamma_{(\chi^\sharp)^{-1}}(1-s)}=0,$$
by the convention $0/b=0$ for every $b$, including $b=0$; so no information about $\Gamma_{(\chi^\sharp)^{-1}}(1-s)$ is needed.

*Part 5: back to the modulus $q$.* Since $s\ne0$, $1-s\ne1$, so (C3) applies to $\psi=(\chi^\sharp)^{-1}$ at $1-s$:
$$L(1-s,\chi^{-1})=L\bigl(1-s,(\chi^\sharp)^{-1}{\uparrow}q\bigr)=L\bigl(1-s,(\chi^\sharp)^{-1}\bigr)\prod_{p\mid q}\bigl(1-(\chi^\sharp)^{-1}(p)\,p^{-(1-s)}\bigr)=0\cdot\prod_{p\mid q}(\cdots)=0,$$
by Part 4. (No nonvanishing of this product is needed, and none could be claimed in general: its factors may vanish when $\operatorname{Re}(1-s)=0$, that is, when $\operatorname{Re}s=1$.) So the second alternative holds. $\square$

## 4. The one-sided bound from the inequality (⋆)

**The data.** Fix $N_0$ and $d$ as in Theorem 3.1 (the *parameters*). For a large scale $x$ the proof chooses *admissible data*: objects as follows, subject to the fifteen conditions below. This is the one definition of admissible data in the paper; every statement "for admissible data" assumes all fifteen conditions.
- Three real numbers $\log x$, $\log b$, $\log x_1$, with the *scales* $x=e^{\log x}$, $b=e^{\log b}$, $x_1=e^{\log x_1}$.
- Three integers $\eta,m,r\ge0$: the *exponent*, the number of theta lifts and the rank. From $\eta$: $c'=\lfloor\log_3\eta\rfloor+5$ ($c'=5$ if $\eta=0$), $N_1=3^{c'}2^{\eta}N_0$, $M_\omega=(N_0d)^{\eta+6}$, and the field $E=K(\zeta_{N_1})$, $\zeta_{N_1}$ a primitive $N_1$-th root of unity.
- A finite set of *thick* infinite places of $E$.
- Two natural numbers $g_0,g_1$ and an algebraic integer $\pi_G$ of $K$.

The infinite places of $E$ form a finite commutative group $\Phi$, identified with $(\mathbb Z/N_1)^\times$ by an isomorphism $\mathrm{pc}$; the group law and $\mathrm{pc}$ are constructed from $E$ and one embedding of $E$ into $\mathbb C$, fixed once for the whole paper, and both facts are Lemma 4.2.3. $f$ denotes the number of infinite places, and for a divisor $m'$ of $N_1$, $\mathrm{cl}_{m'}(\sigma)\in(\mathbb Z/m')^\times$ is the class of $\mathrm{pc}(\sigma)$ modulo $m'$. The conditions are:
1. *exponent bound:* $\eta\le32\log x$;
2. *scale conditions:* $10^{12}c\le\log\log b$, $100\log\log b\le\log x$, $10^6\log x\le\log x_1$, $10^6\log x_1\le\log b$, $6\log\log x_1\le\log\log b$, with the constant $c$ defined below;
3. *size of $m$:* $\sqrt x\le m\le2\sqrt x$;
4. *size of $r$:* $x^5\le r\le3x^5$;
5. *shape of $m$:* $m=2^{j+1}$ and $\eta=22(j+1)$ for some integer $j\ge0$;
6. *shape of $r$:* $r=3^{q+1}$ for some integer $q\ge0$;
7. *classes of thick places:* for every divisor $m'$ of $N_1$ that divides $N_03^{c'}$, every thick $\sigma$ has $\mathrm{cl}_{m'}(\sigma)=-1$;
8. *three-term condition:* with $\phi=\mathrm{cl}_{2^{\eta+1}}:\Phi\to(\mathbb Z/2^{\eta+1})^\times$ ($2^{\eta+1}\mid N_1$, Lemma 4.1.3(iii)), for all integers $i_1,i_2$ with $0<i_1<i_2\le324\eta$ and all thick $\sigma,\tau,\rho$: if $\phi(\tau/\sigma)^{i_2}=\phi(\rho/\sigma)^{i_1}$ then $\phi(\tau/\sigma)=1$ (quotients taken in the group $\Phi$);
9. *$g_0,g_1$ are prime;*
10. *congruence:* $g_i\equiv1\pmod{N_1d}$ for $i=0,1$;
11. *strong congruence:* $M_\omega^2$ divides $g_i-1$ for $i=0,1$;
12. *distinct:* $g_0\ne g_1$;
13. *size of $g_i$:* $b^{10}\le g_i\le b^{11}$ for $i=0,1$;
14. *norm:* $\pi_G\,\bar\pi_G=g_0g_1$, the bar denoting complex conjugation (the nontrivial automorphism of $K$);
15. *primes in short windows:* for every real $U$ with $100\log b\le U\le2^\eta$ there is a prime $p\equiv1\pmod{M_\omega^2}$ with $U\le\log p\le U+\sqrt{\log b}$.

*The constant $c$.* $c=C_0+(2d+6)+N_0+|c_{\mathrm{CS}}|+\sum_\upsilon\bigl|\log|P_0'(\upsilon)|\bigr|$ depends only on $N_0$ and $d$: $C_0$ is a natural number depending only on $N_0$ and $d$, given by an existence statement of the proof part (the constant of the jets, a marked break), so that $C_0$ rests on that break; $c_{\mathrm{CS}}$ is the constant defined below, $P_0$ is the cyclotomic polynomial of order $N_0$, and $\upsilon$ runs over the primitive $N_0$-th roots of unity. Every summand is $\ge0$, and $c\ge N_0\ge18480$, so $c>0$; then the first scale condition gives $\log\log b>0$, so $\log b>1$, and the other scale conditions give $0<\log x\le\log x_1\le\log b$, that is, $1<x\le x_1\le b$, together with $(\log b)^{100}\le x$, $x^{10^6}\le x_1$ and $x_1^{10^6}\le b$.

*Objects defined from the data.* The *tops* are the infinite places $\tau$ with $\mathrm{cl}_{N_0}(\tau)=1$; their number is $\#\mathrm{tops}=3^{c'}2^\eta$ (Lemma 4.1.3(ii)), so $\#\mathrm{tops}\ge1$, and $f=\varphi(N_0)\,\#\mathrm{tops}$ (Lemma 4.2.5). By condition 7 with $m'=N_03^{c'}$, every thick place has class $-1$ modulo $N_03^{c'}$. The rank is $k=r+1-m$, and $a$ is the least multiple of $N_1$ that is $\ge xb$ (so $a\ge xb>0$). The level prime $N$ of Section 5 is chosen from the data there (by condition 15); it is not part of the data.

For an infinite place $\sigma$ let $w(\sigma)=a/x$ if $\sigma$ is thick and $a/x_1$ otherwise. For real $y$ define
$$\mathrm{Ask}_y(\tau)=\sum_{\nu=1}^{a}\Lambda(\nu)\bigl(1-\chi_K(\nu)\bigr)\max\Bigl(\frac y\nu-w(-\nu\cdot\tau),\,0\Bigr),\qquad \mathrm{Ask}(\tau)=\mathrm{Ask}_a(\tau),$$
where $-\nu\cdot\tau$ is the place obtained from $\tau$ by the class of $-\nu$ in $(\mathbb Z/N_1)^\times$ when $\nu$ is prime to $N_1$, and is $\tau$ itself otherwise (those terms vanish anyway: every prime $p\mid N_1$ has $\chi_K(p)=1$ (every such $p$ divides $(d+1)/4$: since $d\equiv N_0/2-1\pmod{N_0}$, $d+1=N_0/2+lN_0=\frac{N_0}8\cdot4(2l+1)$ for an integer $l$, so $(d+1)/4=\frac{N_0}8(2l+1)$, where $N_0/8$ is an even integer because $16\mid N_0$; $p$ divides $N_1=3^{c'}2^\eta N_0$, so (Euclid's lemma) $p\mid3$, $p\mid2$ or $p\mid N_0$, and in each case $p\mid N_0$, as $2$ and $3$ divide $18480$, which divides $N_0$; if $p=2$, $p\mid N_0/8$ as $N_0/8$ is even, and if $p$ is odd, $p\mid N_0=8\cdot\frac{N_0}8$ and $\gcd(p,8)=1$ give $p\mid N_0/8$; so $p\mid(d+1)/4$. Hence $p\mid d+1$, that is $-d\equiv1\pmod p$; for odd $p$ (then $p\ne d$, since $d$ is prime to $N_0$), quadratic reciprocity with $d\equiv3\pmod4$ gives $(p/d)=(-d/p)=(1/p)=1$, and for $p=2$, $(2/d)=1$ because $d\equiv7\pmod8$), so $\Lambda(\nu)(1-\chi_K(\nu))=0$ when $\gcd(\nu,N_1)>1$). Let $\mathrm{mainAsk}=a\bigl(\log a-1-c_{\mathrm{CS}}-\bar w\bigr)$, with $c_{\mathrm{CS}}=\gamma-\operatorname{Re}\frac{L'}{L}(1,\chi_K)$ ($\gamma$ Euler's constant) and $\bar w$ the mean of $\log w$ over all $f$ places, and
$$\mathrm{rem}=\sum_{\tau\in\mathrm{tops}}\bigl(\mathrm{Ask}(\tau)-\mathrm{mainAsk}\bigr),\qquad \mathcal B=f\,a\,(\log b)^3 .$$

**Lemma 4.1 (data exist).** *Let $0<\varepsilon<\tfrac1{100}$. For all large $x$ there are admissible data with scale $x$, $\log x_1=x^{\varepsilon/6}\ge(10^6\log x)^2$, $\log\log b=\varepsilon\log x$ (so $\log b=x^{\varepsilon}$), and $\#\mathrm{thick}\ge\#\mathrm{tops}/\log b$.*

*Proof.* The objects to be constructed, with every condition they must meet, are listed in the definition of admissible data. Throughout, $\log$ is the natural logarithm, $h_K\ge1$ is the class number of $K=\mathbb Q(\sqrt{-d})$, and we use that the places form a group (Lemma 4.2.3, proved in its layer), which the data node itself uses to define the classes of places.

*The constants.* Fix $\varepsilon$ with $0<\varepsilon<\tfrac1{100}$. Fix an integer $n$ with $n>\max\bigl(594N_0d/\varepsilon,\ 6\bigr)$. Then $n\ge7$, and multiplying $n>594N_0d/\varepsilon$ by $\varepsilon/6>0$ gives $n\varepsilon/6>99N_0d$. The modulus $N_0d$ is a multiple of $4$ (as $16\mid N_0$), so Lemma 4.1.8 applies to the modulus $N_0d$ and the exponent $A=n$; let $W_0$ be its threshold. Lemma 4.1.1 gives $\ell_0$ and $x_0=e^{\ell_0}$ such that for every $x\ge x_0$ the number $\ell=\log x$ satisfies $\ell\ge\ell_0$, $x=e^\ell$, and the conditions (L1) to (L7) there hold for $\ell$ and $W=e^{\varepsilon\ell/6}$. Note $W=e^{\varepsilon\ell/6}=x^{\varepsilon/6}$ and $W^6=e^{\varepsilon\ell}=x^{\varepsilon}$: for $x>0$ and real $y$ the real power is $x^{y}=e^{y\log x}$ (Mathlib), so $x^{\varepsilon/6}=e^{(\varepsilon/6)\ell}=W$; and $(x^{\varepsilon/6})^6=x^{6\cdot\varepsilon/6}=x^{\varepsilon}$ (Mathlib), while $W^6=(e^{\varepsilon\ell/6})^6=e^{6\cdot\varepsilon\ell/6}=e^{\varepsilon\ell}$.

*The choices.* Let $x\ge x_0$, $\ell=\log x$, $W=x^{\varepsilon/6}$. Take the integers $j,q,\eta,\theta$ of Lemma 4.1.2, and put
$$\log x:=\ell,\qquad \log x_1:=W,\qquad \log b:=W^6,\qquad m:=2^{j+1},\qquad r:=3^{q+1},$$
with $\eta=22(j+1)$ the exponent. With this $\eta$ let $c'=\lfloor\log_3\eta\rfloor+5$, $N_1=3^{c'}2^\eta N_0$, $E=K(\zeta_{N_1})$, $\Phi$ its group of infinite places, and $M_\omega=(N_0d)^{\eta+6}$, as in the data. Take $g_0,g_1,\pi_G$ from Lemma 4.1.4 and the thick places $\mathrm{thick}:=T$ from Lemma 4.1.6 (both apply, since $\ell\ge\ell_0$).

*The fields.* We check each condition of admissible data in turn.
- *Exponent bound.* $\eta\le32\ell=32\log x$ by Lemma 4.1.2(a).
- *Scale conditions.* Here $\log\log b=\log(W^6)=6\log W=6\cdot\varepsilon\ell/6=\varepsilon\ell$, and $\log\log x_1=\log W=\varepsilon\ell/6$. (1) $10^{12}c\le\varepsilon\ell/6$ by (L6), and $\varepsilon\ell/6\le\varepsilon\ell$ as $\varepsilon\ell\ge0$; so $10^{12}c\le\log\log b$. (2) $100\log\log b=100\varepsilon\ell\le\ell=\log x$, because $100\varepsilon<1$ and $\ell>0$. (3) By (L3) and $\ell\ge1$: $\log x_1=W\ge10^{12}\ell^2=10^6\ell\cdot10^6\ell\ge10^6\ell=10^6\log x$. (4) By (L5), $W\ge10^6$, so $10^6\log x_1=10^6W\le W\cdot W=W^2\le W^6=\log b$ (the last step by Lemma 4.1.1, $W\ge1$). (5) $6\log\log x_1=6\cdot\varepsilon\ell/6=\varepsilon\ell=\log\log b$.
- *$m$ and $r$.* $e^{\log x/2}=e^{\ell/2}$ and $e^{5\log x}=e^{5\ell}$. By the choice of $j$, $e^{\ell/2}<2^{j+1}=m$ and $m=2\cdot2^j\le2e^{\ell/2}$; so $e^{\ell/2}\le m\le2e^{\ell/2}$. By the choice of $q$, $e^{5\ell}<3^{q+1}=r$ and $r=3\cdot3^q\le3e^{5\ell}$. Further $m=2^{j+1}$ with $\eta=22(j+1)$, and $r=3^{q+1}$.
- *Thick places.* The classes condition and the three-term condition are Lemma 4.1.6(a) and (b).
- *The primes $g_0,g_1$ and $\pi_G$.* Lemma 4.1.4 gives: $g_0,g_1$ prime, $g_0\ne g_1$, $M_\omega^2\mid g_i-1$, $g_i\equiv1\pmod{N_1d}$, $b^{10}\le g_i\le b^{11}$ (where $b=e^{\log b}=e^{W^6}$), and $\pi_G\bar\pi_G=g_0g_1$.
- *Primes in short windows.* This is Lemma 4.1.7.

So these are admissible data.

*The further claims.* The scale is $e^{\log x}=e^\ell=x$. $\log x_1=W=x^{\varepsilon/6}$, and $(10^6\log x)^2=10^{12}\ell^2\le W=\log x_1$ by (L3). $\log\log b=\varepsilon\ell=\varepsilon\log x$ (computed above), and $\log b=W^6=x^\varepsilon$. Finally $\#\mathrm{thick}=\#T\ge\#\mathrm{tops}/W^6=\#\mathrm{tops}/\log b$ by Lemma 4.1.6(c). This holds for every $x\ge x_0$, that is, for all large $x$. $\square$

**Lemma 4.2 (the remainder as prime sums).** *For admissible data,*
$$\mathrm{rem}=a\Bigl(\#\mathrm{thick}\,\bigl(R_{N_0}(x)-R_{N_0}(x_1)\bigr)+\#\mathrm{tops}\;R_1(x_1)\Bigr).$$

*Proof.* Write $(t)_+=\max(t,0)$ for real $t$. Since every integer is $\equiv1\pmod 1$, the non-split weight for the modulus $1$ is $\lambda_1(\nu)=\Lambda(\nu)\bigl(1-\chi_K(\nu)\bigr)$ for every $\nu\ge1$, so the definition of $\mathrm{Ask}$ reads
$$\mathrm{Ask}(\tau)=\sum_{\nu=1}^{a}\lambda_1(\nu)\Bigl(\frac a\nu-w(-\nu\cdot\tau)\Bigr)_+ .$$
Put
$$\Sigma_{\mathrm{main}}=\#\mathrm{thick}\,\frac{\log x-\log x_1}{\varphi(N_0)}+\#\mathrm{tops}\,\bigl(\log x_1-1-c_{\mathrm{CS}}\bigr),\qquad \Sigma_R=\#\mathrm{thick}\,\bigl(R_{N_0}(x)-R_{N_0}(x_1)\bigr)+\#\mathrm{tops}\,R_1(x_1).$$
The proof has two computations, each a lemma below:
- the sum of the asks: $\sum_{\tau\in\mathrm{tops}}\mathrm{Ask}(\tau)=a\,(\Sigma_R+\Sigma_{\mathrm{main}})$;
- the sum of the main terms: $\#\mathrm{tops}\cdot\mathrm{mainAsk}=a\,\Sigma_{\mathrm{main}}$.

*The final algebra.* The set of tops is finite and $\mathrm{mainAsk}$ does not depend on $\tau$, so splitting the sum of differences into a difference of sums and summing the constant $\#\mathrm{tops}$ times,
$$\mathrm{rem}=\sum_{\tau\in\mathrm{tops}}\bigl(\mathrm{Ask}(\tau)-\mathrm{mainAsk}\bigr)=\sum_{\tau\in\mathrm{tops}}\mathrm{Ask}(\tau)-\#\mathrm{tops}\cdot\mathrm{mainAsk}=a\,(\Sigma_R+\Sigma_{\mathrm{main}})-a\,\Sigma_{\mathrm{main}}=a\,\Sigma_R ,$$
which is the statement. $\square$

**Lemma 4.3 (a good second scale in every long window).** *If $\mathcal E$ and $\mathcal E'$ are polar, then for all large $t$ and every $X\in[0,e^t]$ there is $u\in[t,t^2]$ with $\mathcal E(u)-X\,\mathcal E'(u)\le e^{-t}$.*

*Proof.* The proof has two steps. The first step (Lemma 4.3.3) bounds the moments $\int_0^\infty v^k e^{-3v}\mathcal E(v)\,dv$ by $k!\,t/R^k$ for a fixed $R>3$, using the Taylor coefficients of the transform at $s=4$. The second step (Lemma 4.3.6) uses these moments with $k=\lceil t^2/9\rceil$: if $\mathcal E-X\mathcal E'$ exceeded $e^{-t}$ on all of $[t,t^2]$, an auxiliary integral would be both $\ge0$ and $<0$.

Apply Lemma 4.3.3 to $\mathcal E$ and to $\mathcal E'$: it gives numbers $\epsilon_{\mathcal E}>0$ and $\epsilon_{\mathcal E'}>0$. Fix one real $R$ with
$$3<R<\min\bigl(3+\epsilon_{\mathcal E},\,3+\epsilon_{\mathcal E'},\,4\bigr).$$
Lemma 4.3.3 for $\mathcal E$ and for $\mathcal E'$, at this $R$, gives thresholds $t_{\mathcal E}$ and $t_{\mathcal E'}$. Since $R>3$ and $\log$ is strictly increasing, $\log R-\log3>0$, and we may put
$$t_0=\max\Bigl(t_{\mathcal E},\ t_{\mathcal E'},\ 9,\ \frac{99}{\log R-\log 3}\Bigr).$$
Let $t\ge t_0$. Then $t\ge t_{\mathcal E}$ and $t\ge t_{\mathcal E'}$, so by Lemma 4.3.3 both $\mathcal E$ and $\mathcal E'$ satisfy, with this $t$ and this $R$, the bounds (i) and (ii) there. Also $t\ge9$, and $t\ge 99/(\log R-\log3)$ gives $t(\log R-\log 3)\ge99$ (multiply by $\log R-\log3>0$). Finally $3<R<4$. These are exactly the hypotheses of Lemma 4.3.6, which gives, for every $X\in[0,e^t]$, some $u\in[t,t^2]$ with $\mathcal E(u)-X\,\mathcal E'(u)\le e^{-t}$. As $t\ge t_0$ was arbitrary, this holds for all large $t$. $\square$

**Theorem 4.4 (the inequality (⋆)).** *For admissible data,*
$$m\cdot\mathrm{rem}\ \le\ (\log b)^2\,\mathcal B=f\,a\,(\log b)^5 .\tag{⋆}$$
Proved in Section 5 (the proof of Theorem 4.4) from Lemmas 5.1 and 5.2 and Theorems A, B and C. Theorems A, B and C and Lemmas 5.1 and 5.2 are proved in their layers; the open inputs of this theorem are the breaks marked in the layers of Section 5 (below Theorems A, B and C, below Lemma 5.0, and in the definitions of Section 5), and the break on the constant of the jets, on which the definition of the data rests.

**Proof of Theorem 3.1.** Let $0<\varepsilon<\tfrac1{100}$. Lemma 4.3 applied to $\mathcal E(v)=R_{N_0}(e^v)$ and $\mathcal E'(v)=R_1(e^v)$, both polar by Lemma 2.1 ($d\equiv7$ mod 8 is prime to $N_0$ and to $1$), gives $t_0$ such that for all $t\ge t_0$ and all $X\in[0,e^t]$ some $u\in[t,t^2]$ has
$$R_{N_0}(e^u)-X\,R_1(e^u)\le e^{-t}.\tag{4.1}$$
Let $x$ be large, so large that $t=10^6\log x\ge t_0$, and take data from Lemma 4.1. Then $\#\mathrm{thick}\ge\#\mathrm{tops}/\log b>0$ (as $\#\mathrm{tops}\ge1$, Lemma 4.2.5, and $\log b=x^\varepsilon>0$). Put $X=\#\mathrm{tops}/\#\mathrm{thick}$. Then $0\le X\le\log b=x^{\varepsilon}\le x^{10^6}=e^{t}$, so (4.1) gives $u\in[t,t^2]$.

*Re-choosing the second scale.* Replace $\log x_1$ by $u$ and keep everything else. The conditions on the scales in which $x_1$ appears stay true: $10^6\log x=t\le u$; and $u\le t^2=(10^6\log x)^2\le\log x_1$ (Lemma 4.1), so $10^6u\le10^6\log x_1\le\log b$ and $6\log\log(e^u)\le6\log\log x_1\le\log\log b$. Of the fifteen conditions of admissible data, only condition 2 (the scale conditions) involves $x_1$: conditions 1, 3, 4 and 5 involve $\log x$, $\eta$, $m$ and $r$; condition 6 involves $r$; conditions 7 and 8 involve the thick places and $\eta$; conditions 9 to 12 involve $g_0$, $g_1$, $\eta$, $N_0$ and $d$; condition 13 involves $g_0$, $g_1$ and $\log b$; condition 14 involves $\pi_G$, $g_0$ and $g_1$; and condition 15 involves $\log b$ and $\eta$. The constant $c$ depends only on $N_0$ and $d$. So we have admissible data $\mathcal D'$ with $x_1=e^u$ and the same $x$, $b$, $m$, $a$, tops and thick places.

*The identity.* Divide Lemma 4.2 for $\mathcal D'$ by $a\,\#\mathrm{thick}>0$ and solve for $R_{N_0}(x)$:
$$R_{N_0}(x)=\frac{m\cdot\mathrm{rem}}{m\,a\,\#\mathrm{thick}}+\Bigl(R_{N_0}(x_1)-\frac{\#\mathrm{tops}}{\#\mathrm{thick}}R_1(x_1)\Bigr).$$
*The two terms.* By (⋆) for $\mathcal D'$ and $\mathcal B=fa(\log b)^3$, the first term is at most $\dfrac{f(\log b)^5}{m\,\#\mathrm{thick}}$. With $f=\varphi(N_0)\#\mathrm{tops}$ (Lemma 4.2.5), $\#\mathrm{thick}\ge\#\mathrm{tops}/\log b$ and $m\ge\sqrt x$, this is at most $\varphi(N_0)(\log b)^6x^{-1/2}=\varphi(N_0)\,x^{6\varepsilon-1/2}$. By (4.1), the second term is at most $e^{-t}=x^{-10^6}$. Hence
$$R_{N_0}(x)\le\varphi(N_0)\,x^{6\varepsilon-1/2}+x^{-10^6}\le\bigl(\varphi(N_0)+1\bigr)x^{6\varepsilon-1/2}\le x^{8\varepsilon-1/2}$$
as soon as $x^{2\varepsilon}\ge\varphi(N_0)+1$; the middle step uses $x^{-10^6}\le x^{6\varepsilon-1/2}$ for $x\ge1$. This holds for all large $x$. $\square$

## 5. The inequality (⋆) from Theorems A, B and C

**One covolume bounded from both sides.** The objects are automorphic forms on unitary groups over $E$. *Columns* are algebraic modular forms on a definite unitary group $U(k)$; *rows* are forms of discrete-series type on an indefinite unitary group $U(r)$, cut out by the good idempotent (they are not required to be cuspidal), of level $g=g_0g_1$; let $D$ be the dimension of the space of rows. A chain of $m$ theta lifts sends a row to forms on unitary groups of growing rank, twisted by an $m$-fold twist $\vartheta$ (the $j$-th lift uses $\mu^0_j\vartheta^j$); write $\Theta_\vartheta$ for the composite. For a family of rows one measures the *covolume* of its lifts (a Gram determinant, at every automorphism of $\mathbb C$) and its *index* (how far the lifts are from integral, prime by prime). Theorems A and B give a family whose covolume is small; Theorem C says every such family has large covolume. The main amount $h_{\mathrm{main}}$ appears in both bounds and cancels, and what is left is (⋆).

**Definitions for this section.** Write $D$ for the dimension of the space of rows. Let $b_1,b_2$ be the least multiples of $N_1$ that are $\ge a/x$ and $\ge a/x_1$, let $h_2=r^8$, and let $w_0(\sigma)=b_1+h_2$ if $\sigma$ is thick and $w_0(\sigma)=b_2+h_2$ otherwise. The *cost of one direction* is
$$\mathsf U=\sum_\sigma\Bigl(\log\bigl(w_0(\sigma)!\bigr)-w_0(\sigma)\log(\Omega/g)\Bigr)-\sum_\sigma\mathrm{Ask}_{w(\sigma)}(\sigma),$$
over all infinite places $\sigma$, where $g=g_0g_1$ and $\Omega$ is a period of $E$ built from a Chowla–Selberg constant. The *main amount* is $h_{\mathrm{main}}=m\,k\,\mathsf U$, and $\mathcal L=\log b\cdot\mathcal B=fa(\log b)^4$ is the unit of error.

A family $y_1,\dots,y_n$ of rows has *index at most* $\delta$ if there is a function $\ell\mapsto \delta_\ell$ from the natural numbers to the reals with $\sum_{\ell\in U}\delta_\ell\le\delta$ for every finite set $U$ of natural numbers, such that for every prime $\ell$, every place $\jmath$ of $\mathbb C$ above $\ell$ (a ring homomorphism $\mathbb C\to\mathbb C_\ell$; the letter $\iota$ is kept, on the whole page, for the isomorphisms $\mathbb C\cong\overline{\mathbb Q}_\ell$ of Theorem C, and embeddings of fields into $\mathbb C$ are written $\Phi_v$ (or $\mathrm{emb}_v$ in the layer of Lemma 5.2.1)) and every $m$-fold twist $\vartheta$ whose level norm is prime to $\ell$, some matrix $u$ over the $\jmath$-adic integers with $|\det u|_\jmath\ge \exp(-\delta_\ell)$ turns $(y_i)$ into rows whose twisted lifts $\Theta_\vartheta\bigl(\sum_j u_{ij}y_j\bigr)$ are $\jmath$-integral.

For forms $z_1,\dots,z_n$ and $\sigma\in\operatorname{Aut}\mathbb C$, the *pairing matrix at $\sigma$* is the $n\times n$ matrix of the pairing of the $z_i$ at the conjugate $\sigma$; its diagonal entries are the squared norms $\|z_i\|^2_\sigma$ and it is positive semidefinite (Lemma 5.0). The squared *covolume* $\mathrm{covol}^2_\sigma(z)$ is the absolute value of its determinant.

**Theorem A (short forms).** *For admissible data there is a rational $\kappa>0$ such that, with $B_{\mathfrak s}=\kappa\cdot(\text{projected Poincaré series at }\mathfrak s)$ for $\mathfrak s$ in the finite group $\mathsf G=\prod_{x\in C}GL_r(k_{w_x})$, over the chosen places $w_x$ above $g_0$ and $g_1$ (the chosen places):*
*(a) the integral ramified columns $\varphi$ with $\|\Theta_1B_{\mathfrak s}\varphi\|^2_\sigma\le\exp\bigl(h_{\mathrm{main}}-m\cdot\mathrm{rem}+\mathcal L\bigr)$ for all $\mathfrak s$ and $\sigma$ span the ramified columns;*
*(b) for every $T\subseteq\mathsf G$, every finite family in $\bigcup_{\mathfrak s\in T}B_{\mathfrak s}(\text{integral ramified columns})$ has index at most $\#T\cdot\dim(\text{columns})\cdot\mathcal B$.*

*Proof.* The objects used below (the set $\mathrm{NS}$ of nonsplit primes, $\mathrm{gain}$, $\mathrm{gain}^\ast$, $\mathrm{err}$, the height per row $h_0$, good data $\Psi$ and the maps $B^\Psi_\vartheta$, the gauge facts, the integral columns $\mathrm{Col}^{\mathrm{int}}_\jmath$ at a place $\jmath$, and the phrase "has index dividing") are those of the definitions for Theorem A. Columns, ramified columns, integral ramified columns, rows, $\mathfrak J_\vartheta$, $\Theta_\vartheta$, the Poincaré series $\mathcal P$, $c_N$ and the projected Poincaré series are those of the definitions of Section 5; $\mathrm{Col}$ is the space of columns and $\dim\mathrm{Col}$ its complex dimension. For a principal form $\mathsf F$ on $Y_0$ and $\mathfrak s\in\mathsf G$ write
$$\mathsf P_{\mathfrak s}(\mathsf F)=\#\mathsf G\cdot\pi(\mathbf e^{\mathrm{good}})\bigl(\pi(\mathfrak s)\mathsf F\bigr),$$
a row; $\mathsf P_{\mathfrak s}$ is $\mathbb C$-linear, since $\pi(\mathfrak s)$ and $\pi(\mathbf e^{\mathrm{good}})$ are. Since $i_N\varphi=c_N\varphi$, the projected Poincaré series at $\mathfrak s$ is $\varphi\mapsto\mathsf P_{\mathfrak s}(\mathcal P(c_N\varphi))$.

*Part 1: the rational $\kappa$.* Let $U_0=\mathrm{NS}\cup\{N\}$. It is a finite set of primes: $\mathrm{NS}$ consists of primes below $x_1$, and $N$ is prime (the level prime). For every natural number $\ell$ put
$$\mathfrak k_\ell=\bigl\lfloor\mathrm{err}(\ell)-\mathrm{gain}^\ast(\ell)\bigr\rfloor\in\mathbb Z .$$
If $\ell\notin U_0$, then $\ell\notin\mathrm{NS}$ and $\ell\ne N$, so $\mathrm{err}(\ell)=0$ and $\mathrm{gain}^\ast(\ell)=0$ by their definitions, and $\mathfrak k_\ell=\lfloor0\rfloor=0$. By the lemma on a rational with given valuations, applied to the finite set $U_0$ of primes and to $\ell\mapsto\mathfrak k_\ell$, the number $\kappa=\prod_{\ell\in U_0}\ell^{\mathfrak k_\ell}$ is a rational number with
$$\kappa>0,\qquad \log\kappa=\sum_{\ell\in U_0}\mathfrak k_\ell\log\ell,\qquad |\kappa|=\ell^{-\mathfrak k_\ell}\ \text{in }\mathbb C_\ell\ \text{for every prime }\ell .\tag{A.1}$$
This $\kappa$ is the rational of the theorem, and $B_{\mathfrak s}=\kappa\cdot(\text{projected Poincaré series at }\mathfrak s)$.

*Part 2: two consequences of (A.1).* (i) For $\ell\in U_0$, $\mathfrak k_\ell\le\mathrm{err}(\ell)-\mathrm{gain}^\ast(\ell)$, because $\lfloor y\rfloor\le y$ for real $y$, and $\log\ell>0$, because $\ell\ge2$. Multiplying by $\log\ell$ and summing over $U_0$,
$$\log\kappa\le\sum_{\ell\in U_0}\mathrm{err}(\ell)\log\ell-\sum_{\ell\in U_0}\mathrm{gain}^\ast(\ell)\log\ell=\sum_{\ell\in U_0}\mathrm{err}(\ell)\log\ell-\sum_{p\in\mathrm{NS}}\mathrm{gain}(p)\log p ,$$
the equality because $\mathrm{NS}\subseteq U_0$, $\mathrm{gain}^\ast=\mathrm{gain}$ on $\mathrm{NS}$ and $\mathrm{gain}^\ast=0$ on $U_0\setminus\mathrm{NS}$. By the sum of the allowed losses, applied to the finite set $U_0$ of positive integers, $\sum_{\ell\in U_0}\mathrm{err}(\ell)\log\ell\le\mathcal B$. Hence
$$2\log\kappa+2\sum_{p\in\mathrm{NS}}\mathrm{gain}(p)\log p\le2\mathcal B .\tag{A.2}$$
(ii) For a prime $\ell$ put $\mathfrak r_\ell=\bigl\lceil\mathrm{gain}^\ast(\ell)-\mathrm{err}(\ell)\bigr\rceil\in\mathbb Z$. Since $\lceil y\rceil<y+1$ for real $y$,
$$\mathfrak r_\ell<\mathrm{gain}^\ast(\ell)-\mathrm{err}(\ell)+1 ,\tag{A.3}$$
and since $\lceil-y\rceil=-\lfloor y\rfloor$ (with $y=\mathrm{err}(\ell)-\mathrm{gain}^\ast(\ell)$), $\mathfrak r_\ell=-\mathfrak k_\ell$. A ring homomorphism $\alpha$ out of $\mathbb C$ fixes every rational number: $\alpha(1)=1$, so $\alpha(n)=n$ for every integer $n$, and $\alpha(u/n)=\alpha(u)/\alpha(n)=u/n$ for integers $u$ and $n\ne0$. So for every place $\jmath$ of $\mathbb C$ above $\ell$, $\jmath(\kappa)=\kappa$ and $\jmath(\ell^{-\mathfrak r_\ell})=\ell^{\mathfrak k_\ell}$ in $\mathbb C_\ell$; the absolute value of $\mathbb C_\ell$ is multiplicative and $|\ell|=1/\ell$ (the lemma on a rational with given valuations, first paragraph of its proof), so $|\ell^{\mathfrak k_\ell}|=\ell^{-\mathfrak k_\ell}$. With (A.1):
$$|\jmath(\kappa)|=\ell^{-\mathfrak k_\ell}=|\jmath(\ell^{-\mathfrak r_\ell})| .\tag{A.4}$$
Likewise $\sigma(\kappa)=\kappa$ for every $\sigma\in\operatorname{Aut}\mathbb C$.

*Part 3: the seesaw data.* By the definition of $c_N$ (the projected Poincaré series), for every twist $\vartheta$ there is a good datum $\Psi$ for $\vartheta$ with $\mathfrak J_\vartheta(\mathcal P(c_N\varphi))=B^\Psi_\vartheta\varphi$ for every ramified column $\varphi$; for each twist $\vartheta$ fix one such datum, $\Psi_\vartheta$. Then
$$\mathfrak J_\vartheta\bigl(\mathcal P(c_N\varphi)\bigr)=B^{\Psi_\vartheta}_\vartheta\varphi\qquad\text{for every twist }\vartheta\text{ and every ramified column }\varphi .\tag{A.5}$$
The trivial twist $1$ and every $m$-fold twist are twists (twists: the condition $\psi_w\ne1$ for $w\in Q$ is empty when $Q=\emptyset$, and an $m$-fold twist is a twist by definition), so (A.5) applies to them. For a ramified column $\varphi$ and $\mathfrak s\in\mathsf G$, $\kappa\varphi$ is a ramified column (the ramified columns are a complex subspace), and by linearity of $\mathcal P$ and $\mathsf P_{\mathfrak s}$,
$$B_{\mathfrak s}\varphi=\kappa\,\mathsf P_{\mathfrak s}\bigl(\mathcal P(c_N\varphi)\bigr)=\mathsf P_{\mathfrak s}\bigl(\mathcal P(c_N\kappa\varphi)\bigr).\tag{A.6}$$
Finally, for a row $y$ and an $m$-fold twist $\vartheta$, $\Theta_\vartheta y$ is $\mathfrak J_\vartheta(y)$ regarded as a level form (the chain of theta lifts), so $\Theta_\vartheta$ is linear and has the same values, hence the same gauges, as $\mathfrak J_\vartheta$.

*Part 4: proof of (a).* Let $S_0$ be the set of ramified columns $\varphi$ that are $\jmath$-integral for every prime $\ell$ and every place $\jmath$ of $\mathbb C$ above $\ell$, and satisfy $N_W\bigl(\sigma(\varphi(g))\bigr)\le e^{\mathcal B}$ for every $\sigma\in\operatorname{Aut}\mathbb C$ and every $g\in G_f$ (here $N_W$ is the Gram norm of the definitions for Lemma 5.0 for the weight $(\mathsf c,0)$ of the columns). By short columns span, $S_0$ spans the ramified columns. Every element of $S_0$ is an integral ramified column (columns). We show: for $\varphi\in S_0$, $\mathfrak s\in\mathsf G$ and $\sigma\in\operatorname{Aut}\mathbb C$,
$$\|\Theta_1B_{\mathfrak s}\varphi\|^2_\sigma\le\exp\bigl(h_{\mathrm{main}}-m\cdot\mathrm{rem}+\mathcal L\bigr).\tag{A.7}$$
Then the set of (a) contains $S_0$ and is contained in the ramified columns, so its span contains the span of $S_0$, which is all ramified columns, and (a) holds.

Fix $\varphi\in S_0$, $\mathfrak s$ and $\sigma$, and put $\varphi'=\kappa\varphi$, a column. For $g\in G_f$, $\sigma(\varphi'(g))=\sigma(\kappa)\sigma(\varphi(g))=\kappa\,\sigma(\varphi(g))$ (Part 2), and for $u\in\mathbb C^I$ and real $\kappa$, $N_W(\kappa u)=\operatorname{Re}\bigl((\kappa u)^*W(\kappa u)\bigr)=\kappa^2N_W(u)$. So
$$N_W\bigl(\sigma(\varphi'(g))\bigr)=\kappa^2N_W\bigl(\sigma(\varphi(g))\bigr)\le\kappa^2e^{\mathcal B}=\exp(2\log\kappa+\mathcal B),$$
using $\kappa>0$. By the size bound for the definite chain, applied to the good datum $\Psi_1$ for the trivial twist, to $\sigma$, to the column $\varphi'$ and to the real number $\mathsf E=2\log\kappa+\mathcal B$, for every $h$ in the finite adelic group of $I_{Y_m}$
$$N_W\bigl(\sigma(B^{\Psi_1}_1\varphi'(h))\bigr)\le e^{\mathsf E''},\qquad \mathsf E''=2\log\kappa+\mathcal B+h_0+2\sum_{p\in\mathrm{NS}}\mathrm{gain}(p)\log p+\mathcal B ,$$
with $N_W$ now for the weight $(\mathsf c^Y,e_m)$. Let $\mathsf F=\mathcal P(c_N\varphi')$, a principal form on $Y_0$. By (A.5) for $\vartheta=1$, $\mathfrak J_1(\mathsf F)=B^{\Psi_1}_1\varphi'$, so $N_W\bigl(\sigma(\mathfrak J_1(\mathsf F)(h))\bigr)\le e^{\mathsf E''}$ for every $h$. By the size bound for the projection to rows, applied to $\sigma$, $\mathfrak s$, $\mathsf E''$ and $\mathsf F$, $\|\mathfrak J_1(\mathsf P_{\mathfrak s}\mathsf F)\|^2_\sigma\le\exp(x^{99}+\mathsf E'')$. By (A.6) and Part 3, $\Theta_1B_{\mathfrak s}\varphi=\Theta_1\mathsf P_{\mathfrak s}(\mathsf F)$, which is $\mathfrak J_1(\mathsf P_{\mathfrak s}\mathsf F)$ as a level form, so
$$\|\Theta_1B_{\mathfrak s}\varphi\|^2_\sigma\le\exp\bigl(x^{99}+\mathsf E''\bigr).$$
Now bound the exponent. By (A.2), $\mathsf E''\le h_0+4\mathcal B$. By the height per row, $h_0\le h_{\mathrm{main}}-m\cdot\mathrm{rem}+\mathcal B$. Next, $\mathcal B=fa(\log b)^3\ge xb>0$, since $f\ge1$, $a\ge xb>0$ (5.2.3) and $\log b\ge1$; and $b\ge x^{98}$ (5.2.2, N3), so $xb\ge x^{99}$ and $x^{99}\le\mathcal B$. As $\log b\ge38\ge6$ (N6), $x^{99}+5\mathcal B\le6\mathcal B\le\log b\cdot\mathcal B=\mathcal L$. Together,
$$x^{99}+\mathsf E''\le h_{\mathrm{main}}-m\cdot\mathrm{rem}+x^{99}+5\mathcal B\le h_{\mathrm{main}}-m\cdot\mathrm{rem}+\mathcal L ,$$
and since $\exp$ is increasing, (A.7) follows.

*Part 5: proof of (b).* Let $T\subseteq\mathsf G$ and let $y_1,\dots,y_n$ be rows, each of the form $B_{\mathfrak s}\varphi$ with $\mathfrak s\in T$ and $\varphi$ an integral ramified column. Define $\delta_0=0$ and, for $\ell\ge1$,
$$\delta_\ell=\#T\cdot\dim\mathrm{Col}\cdot\mathrm{err}(\ell)\log\ell .$$
*The sums.* For a finite set $U$ of natural numbers, $\sum_{\ell\in U}\delta_\ell=\#T\cdot\dim\mathrm{Col}\cdot\sum_{\ell\in U,\ \ell\ge1}\mathrm{err}(\ell)\log\ell\le\#T\cdot\dim\mathrm{Col}\cdot\mathcal B$, by the sum of the allowed losses for the finite set $U\setminus\{0\}$ of positive integers and because $\#T\cdot\dim\mathrm{Col}\ge0$.

*The matrices.* Fix a prime $\ell$, a place $\jmath$ of $\mathbb C$ above $\ell$, and an $m$-fold twist $\vartheta$ whose level norm is prime to $\ell$. We find an $n\times n$ matrix $u$ over $\mathcal O_\jmath$ with $|\det u|_\jmath\ge\exp(-\delta_\ell)$ such that $\Theta_\vartheta\bigl(\sum_ju_{ij}y_j\bigr)$ is $\jmath$-integral for every $i$; with the sums, this is the statement that $y_1,\dots,y_n$ have index at most $\#T\cdot\dim\mathrm{Col}\cdot\mathcal B$.

By (A.3), divisibility of the definite chain applies to $\ell$, $\jmath$ and the integer $\mathfrak r_\ell$: there are a natural number $\mathfrak e_\ell\le\mathrm{err}(\ell)\cdot\dim\mathrm{Col}$ and an $\mathcal O_\jmath$-submodule $\mathcal M$ of $\mathrm{Col}$ such that $(\mathrm{Col}^{\mathrm{int}}_\jmath,\mathcal M)$ has index dividing $\ell^{\mathfrak e_\ell}$, and $\ell^{-\mathfrak r_\ell}B^\Psi_{\vartheta'}\psi$ is $\jmath$-integral for every twist $\vartheta'$ with level norm prime to $\ell$, every good datum $\Psi$ for $\vartheta'$ and every ramified column $\psi\in\mathcal M$.

Let $\mathsf M$ be the set of ramified columns that are $\jmath$-integral, and $\mathsf Y$ the set of rows $y$ with $\Theta_\vartheta y$ $\jmath$-integral. The ramified columns and the rows are complex spaces, hence $\mathcal O_\jmath$-modules by restriction of scalars. $\mathsf M$ is the intersection of the ramified columns with $\mathrm{Col}^{\mathrm{int}}_\jmath$, an intersection of two $\mathcal O_\jmath$-submodules of $\mathrm{Col}$ (gauge facts of the definitions for Theorem A), so it is an $\mathcal O_\jmath$-submodule. The $\jmath$-integral level forms are an $\mathcal O_\jmath$-submodule (gauge facts), $\Theta_\vartheta$ is $\mathbb C$-linear, hence $\mathcal O_\jmath$-linear, and $\mathsf Y$ is the preimage of that submodule under $\Theta_\vartheta$; the preimage of a submodule under a linear map is a submodule, so $\mathsf Y$ is an $\mathcal O_\jmath$-submodule of the rows. For $\mathfrak s\in T$ the map $\mathfrak v_{\mathfrak s}=B_{\mathfrak s}$ from the ramified columns to the rows is $\mathbb C$-linear, hence $\mathcal O_\jmath$-linear.

*Claim: for every $\mathfrak s\in T$, $(\mathsf M,\mathfrak v_{\mathfrak s}^{-1}(\mathsf Y))$ has index dividing $\ell^{\mathfrak e_\ell}$.* Let $\varphi_1,\dots,\varphi_{\mathfrak n}\in\mathsf M$. They lie in $\mathrm{Col}^{\mathrm{int}}_\jmath$, so there is an $\mathfrak n\times\mathfrak n$ matrix $u'$ over $\mathcal O_\jmath$ with $\det u'\mid\ell^{\mathfrak e_\ell}$ in $\mathcal O_\jmath$ and $\psi_i=\sum_ju'_{ij}\varphi_j\in\mathcal M$ for every $i$. Each $\psi_i$ is a ramified column (a complex combination of ramified columns). Put $\mathsf F_i=\mathcal P(c_N\psi_i)$. By (A.5) for $\vartheta$ and (A.4), for every $g$,
$$\mathrm{gauge}_\jmath\bigl(g,\kappa\,\mathfrak J_\vartheta(\mathsf F_i)(g)\bigr)=|\jmath(\kappa)|\,\mathrm{gauge}_\jmath\bigl(g,B^{\Psi_\vartheta}_\vartheta\psi_i(g)\bigr)=|\jmath(\ell^{-\mathfrak r_\ell})|\,\mathrm{gauge}_\jmath\bigl(g,B^{\Psi_\vartheta}_\vartheta\psi_i(g)\bigr)=\mathrm{gauge}_\jmath\bigl(g,\ell^{-\mathfrak r_\ell}B^{\Psi_\vartheta}_\vartheta\psi_i(g)\bigr)\le1 ,$$
the first and third equalities by the homogeneity (H) of the gauge, the inequality by the choice of $\mathcal M$ (with $\vartheta'=\vartheta$, which is a twist with level norm prime to $\ell$, and $\Psi=\Psi_\vartheta$). So $\kappa\,\mathfrak J_\vartheta(\mathsf F_i)$ is $\jmath$-integral, and by integrality of the projection to rows (with $a=\kappa$ and the principal form $\mathsf F_i$) so is $\kappa\,\mathfrak J_\vartheta(\mathsf P_{\mathfrak s}\mathsf F_i)$. By (A.6) and Part 3, $\Theta_\vartheta(\mathfrak v_{\mathfrak s}\psi_i)=\Theta_\vartheta\bigl(\kappa\mathsf P_{\mathfrak s}\mathsf F_i\bigr)$ has the values of $\kappa\,\mathfrak J_\vartheta(\mathsf P_{\mathfrak s}\mathsf F_i)$, so it is $\jmath$-integral: $\psi_i\in\mathfrak v_{\mathfrak s}^{-1}(\mathsf Y)$. This proves the claim.

By the claim and the index of a sum of images (with the ring $\mathsf O=\mathcal O_\jmath$, $\mathfrak V$ the ramified columns, $\mathfrak U$ the rows, $\mathfrak M=\mathsf M$, $\mathfrak N=\mathsf Y$, the maps $\mathfrak v_{\mathfrak s}$ for $\mathfrak s$ in the index set $\mathsf S=T$, the finite set $\mathsf s=T$, and $\mathsf z=\ell^{\mathfrak e_\ell}$), the pair $(\mathfrak W_T,\mathsf Y)$ has index dividing $(\ell^{\mathfrak e_\ell})^{\#T}=\ell^{\mathfrak e_\ell\#T}$, where $\mathfrak W_T$ is the $\mathcal O_\jmath$-span of $\mathsf Y$ and the sets $\mathfrak v_{\mathfrak s}(\mathsf M)$, $\mathfrak s\in T$. Each $y_i$ is $\mathfrak v_{\mathfrak s}\varphi$ with $\mathfrak s\in T$ and $\varphi$ an integral ramified column, which is $\jmath$-integral by definition, so $\varphi\in\mathsf M$ and $y_i\in\mathfrak W_T$. Hence there is an $n\times n$ matrix $u$ over $\mathcal O_\jmath$ with $\det u\mid\ell^{\mathfrak e_\ell\#T}$ in $\mathcal O_\jmath$ and $\sum_ju_{ij}y_j\in\mathsf Y$, that is, $\Theta_\vartheta\bigl(\sum_ju_{ij}y_j\bigr)$ is $\jmath$-integral, for every $i$.

*The determinant.* Write $\ell^{\mathfrak e_\ell\#T}=\det u\cdot\mathsf w$ with $\mathsf w\in\mathcal O_\jmath$. Then $|\jmath(\ell)|^{\mathfrak e_\ell\#T}=|\jmath(\det u)|\,|\jmath(\mathsf w)|\le|\jmath(\det u)|$, as $|\jmath(\mathsf w)|\le1$. Since $\jmath(\ell)=\ell$ and $|\ell|=1/\ell$ in $\mathbb C_\ell$ (Part 2),
$$|\det u|_\jmath=|\jmath(\det u)|\ge\ell^{-\mathfrak e_\ell\#T}=\exp\bigl(-\mathfrak e_\ell\,\#T\log\ell\bigr)\ge\exp\bigl(-\mathrm{err}(\ell)\dim\mathrm{Col}\cdot\#T\log\ell\bigr)=\exp(-\delta_\ell),$$
the second inequality because $\mathfrak e_\ell\le\mathrm{err}(\ell)\dim\mathrm{Col}$, $\#T\log\ell\ge0$ and $\exp$ is increasing. This proves (b). $\square$

**Theorem B (enough forms).** *For admissible data, columns and rows are non-zero, and there is $T\subseteq\mathsf G$ with $\#T\cdot\dim(\text{columns})\le5D\log(1+b^2)$ such that the images of the projected Poincaré series at $\mathfrak s\in T$ span a space of dimension at least $(1-4/b^2)D$.*

*Proof.* *Notation.* $\mathrm{Col}$ is the space of columns, $\Pi_N$ the set of places dividing $\pi_N$ and $z_w$ ($w\in\Pi_N$) the translations of the columns; put $\mathcal R=\prod_{w\in\Pi_N}(1-z_w)$, a linear map $\mathrm{Col}\to\mathrm{Col}$ whose image is, by definition, the space of ramified columns. $\mathcal P$ is that of the Poincaré series, and the nonzero constant $c_N$ and $i_N$ are those of the constant and the inclusion, and $\pi$, $\mathbf e^{\mathrm{good}}$ and the rows are those of the rows. For $\mathfrak s\in\mathsf G$ let
$$\beta_{\mathfrak s}:\mathrm{Col}\to\text{rows},\qquad \beta_{\mathfrak s}(\psi)=\#\mathsf G\cdot\pi(\mathbf e^{\mathrm{good}})\Bigl(\pi(\mathfrak s)\,\mathcal P\bigl(c_N\,\mathcal R\psi\bigr)\Bigr).$$
It is linear, as the composite of the linear maps $\mathcal R$, multiplication by $c_N$, $\mathcal P$, $\pi(\mathfrak s)$, $\pi(\mathbf e^{\mathrm{good}})$ and multiplication by $\#\mathsf G$; its values lie in the rows, because the rows are the image of $\pi(\mathbf e^{\mathrm{good}})$ and that image is a subspace (so it contains $\#\mathsf G$ times each of its elements).

*Part 1: columns and rows are nonzero.* By the columns are nonzero, $\mathrm{Col}$ is finite-dimensional and $\dim\mathrm{Col}\ge1$. By the finiteness fact the rows are finite-dimensional, and by the rows are nonzero, $D\ge1$. This is the first assertion.

*Part 2: the family is spread.* By the admissible data, $b>1$, so $b^{-2}>0$ and $(b^{-2})^{-1}=b^2$. By the filling theorem, applied with $c=c_N$ (which is nonzero by its choice in the constant and the inclusion), the family $(\beta_{\mathfrak s})_{\mathfrak s\in\mathsf G}$ is $b^{-2}$-spread in the sense of few translates, for $\mathcal V=\mathrm{Col}$ and $\mathcal H$ the rows (so $\mathsf a=\dim\mathrm{Col}$ and $\mathsf n=D$).

*Part 3: few translates.* The hypotheses of few translates hold with index set $\mathcal I=\mathsf G$, $\mathcal V=\mathrm{Col}$ (finite-dimensional, $\mathsf a\ge1$, Part 1), $\mathcal H$ the rows (finite-dimensional, Part 1), the maps $\beta_{\mathfrak s}$ and $\epsilon=b^{-2}>0$ (Part 2). So there is a finite set $T\subseteq\mathsf G$ with
$$\#T\cdot\dim\mathrm{Col}\le5D\log\bigl(1+(b^{-2})^{-1}\bigr)=5D\log(1+b^2)\quad\text{and}\quad\Bigl(1-\frac4{b^2}\Bigr)D=(1-4b^{-2})D\le\dim\mathcal T_T,$$
where $\mathcal T_T=\sum_{\mathfrak s\in T}\beta_{\mathfrak s}(\mathrm{Col})$.

*Part 4: comparison with the projected Poincaré series.* Let $\mathfrak s\in T$ and $\psi\in\mathrm{Col}$. Then $\varphi=\mathcal R\psi$ is a ramified column, and $i_N\varphi=c_N\varphi=c_N\mathcal R\psi$ as a column, so
$$\beta_{\mathfrak s}(\psi)=\#\mathsf G\cdot\pi(\mathbf e^{\mathrm{good}})\Bigl(\pi(\mathfrak s)\,\mathcal P(i_N\varphi)\Bigr),$$
which is the value at $\varphi$ of the projected Poincaré series at $\mathfrak s$. Hence $\beta_{\mathfrak s}(\mathrm{Col})$ is contained in the image $\mathcal J_{\mathfrak s}$ of the projected Poincaré series at $\mathfrak s$, and therefore $\mathcal T_T=\sum_{\mathfrak s\in T}\beta_{\mathfrak s}(\mathrm{Col})\subseteq\sum_{\mathfrak s\in T}\mathcal J_{\mathfrak s}$, since the right side is a subspace containing every $\beta_{\mathfrak s}(\mathrm{Col})$, $\mathfrak s\in T$. Both are subspaces of the finite-dimensional space of rows, so the dimension of the larger is at least that of the smaller (Mathlib, Submodule.finrank_mono), and
$$\dim\sum_{\mathfrak s\in T}\mathcal J_{\mathfrak s}\ \ge\ \dim\mathcal T_T\ \ge\ \Bigl(1-\frac4{b^2}\Bigr)D .$$
With $\#T\cdot\dim\mathrm{Col}\le5D\log(1+b^2)$ from Part 3, this is the second assertion. $\square$

**Theorem C (integral forms are long).** *Let $y_1,\dots,y_n$ be linearly independent rows with $n\ge(1-4/b^2)D$, of index at most $\delta$, whose untwisted lifts satisfy $\mathrm{covol}^2_\sigma(\Theta_1y)\le e^V$ for every $\sigma\in\operatorname{Aut}\mathbb C$. Then*
$$D\bigl(h_{\mathrm{main}}-3\mathcal L\bigr)\le V+2\delta .$$

*Proof.* The volumes $\mathcal Z(\vartheta)$ of the lifts are those of the volumes. By the existence of a fit family there is a fit family of twists $\theta$; fix it. The trivial twist $1$ is an $m$-fold twist (its set of places is empty, so the conditions on its tame part are empty), and each $\theta_\iota$ is an $m$-fold twist; so by the factorization of the volume, $\mathcal Z(1)\ne0$ and $\mathcal Z(\theta_\iota)\ne0$ for every $(\ell,\iota)\in\mathbb I$. For $(\ell,\iota)\in\mathbb I$ put
$$r_{\ell,\iota}=\frac{\mathcal Z(\theta_\iota)}{\mathcal Z(1)},\qquad s_{\ell,\iota}=\frac{\mathcal Z(1)^2}{\mathcal Z(\theta_\iota)^2}.$$

*Part 1: the rows.* The hypotheses of the theorem are those of the lemma on the rows for $y_1,\dots,y_n$, $\delta$, $V$, and $\theta$ is fit. So the family $r=(r_{\ell,\iota})$ has height at most $V+2\delta+Db$. By the lemma on powers with exponent $2$, the family $r^2$ has height at most $2(V+2\delta+Db)$.

*Part 2: the squared ratio.* By the lemma on the squared ratio for the fit family $\theta$, the family $s=(s_{\ell,\iota})$ has height at most $2D(2\mathcal L-h_{\mathrm{main}})$.

*Part 3: the product formula.* By the lemma on products, the family $r^2s$ has height at most
$$c_{\mathrm C}=2(V+2\delta+Db)+2D(2\mathcal L-h_{\mathrm{main}}).$$
For every $(\ell,\iota)$, since $\mathcal Z(\theta_\iota)\ne0$ and $\mathcal Z(1)\ne0$,
$$r_{\ell,\iota}^2\,s_{\ell,\iota}=\frac{\mathcal Z(\theta_\iota)^2}{\mathcal Z(1)^2}\cdot\frac{\mathcal Z(1)^2}{\mathcal Z(\theta_\iota)^2}=1 .$$
So $r^2s$ is the constant family $1$, and the constant family $1$ has height at most $c_{\mathrm C}$ (by monotonicity with $c'=c_{\mathrm C}$, the two families being equal term by term, so that the condition on the absolute values holds with equality). By the product formula for heights, $c_{\mathrm C}\ge0$:
$$0\le 2V+4\delta+2Db+4D\mathcal L-2Dh_{\mathrm{main}} .\tag{C.1}$$

*Part 4: the comparison.* By (iii) of the size comparisons, $b\le\mathcal L$; as $D\ge0$ (a dimension), $Db\le D\mathcal L$, so $2Db\le2D\mathcal L$. Putting this into (C.1),
$$0\le 2V+4\delta+2D\mathcal L+4D\mathcal L-2Dh_{\mathrm{main}}=2V+4\delta+6D\mathcal L-2Dh_{\mathrm{main}} .$$
Adding $2Dh_{\mathrm{main}}-6D\mathcal L$ to both sides gives $2Dh_{\mathrm{main}}-6D\mathcal L\le2V+4\delta$, and dividing by $2$, $Dh_{\mathrm{main}}-3D\mathcal L\le V+2\delta$, that is, $D(h_{\mathrm{main}}-3\mathcal L)\le V+2\delta$. $\square$

**Lemma 5.0 (the pairing matrix).** *For forms $z_1,\dots,z_n$ and $\sigma\in\operatorname{Aut}\mathbb C$, the pairing matrix of the $z_i$ at $\sigma$ is positive semidefinite, and its $i$-th diagonal entry is $\|z_i\|^2_\sigma$.*

Here the forms, the pairing matrix and $\|z\|^2_\sigma$ are those of the definitions for this lemma; in the statement the diagonal entry, a complex number, is real, and it equals the real number $\|z_i\|^2_\sigma$. A complex $n\times n$ matrix $A$ is *positive semidefinite* if $A^*=A$ and $x^*Ax$ is a real number $\ge0$ for every $x\in\mathbb C^n$.

*Proof.* Write $\mathcal C$ for the finite set of classes, $g_c$ for the representative and $\mu_c>0$ for the weight of the class $c$, $I$ for the finite index set of the values and $W$ for the Gram matrix, all as in the definitions. For $c\in\mathcal C$ and $i=1,\dots,n$ put $v_{c,i}=\sigma(z_i(g_c))\in\mathbb C^I$, and let $T_c$ be the $I\times n$ matrix whose $i$-th column is $v_{c,i}$, that is $(T_c)_{a i}=\sigma\bigl(z_i(g_c)_a\bigr)$. Let $A$ be the pairing matrix.

*Part 1: $A$ is a weighted sum of the matrices $T_c^*WT_c$.* For $i,l\in\{1,\dots,n\}$, the $(i,l)$ entry of $T_c^*WT_c$ is
$$\bigl(T_c^*WT_c\bigr)_{il}=\sum_{a,b\in I}\overline{(T_c)_{ai}}\,W_{ab}\,(T_c)_{bl}=v_{c,i}^*\,W\,v_{c,l}.$$
The $(i,l)$ entry of $A$ is by definition $A_{il}=\sum_{c\in\mathcal C}\mu_c\,v_{c,i}^*Wv_{c,l}$, a finite sum since $\mathcal C$ is finite. Comparing entry by entry,
$$A=\sum_{c\in\mathcal C}\mu_c\,T_c^*WT_c .\tag{5.0.1}$$

*Part 2: each $T_c^*WT_c$ is positive semidefinite.* By the Gram matrix lemma, $W$ has integer (hence real) entries, $W^{\mathsf T}=W$, and $u^*Wu$ is a real number $>0$ for every nonzero $u\in\mathbb C^I$; for $u=0$, $u^*Wu=0$. So $W^*=\overline{W}^{\mathsf T}=W^{\mathsf T}=W$, and $u^*Wu$ is real and $\ge0$ for every $u\in\mathbb C^I$. Now $(T_c^*WT_c)^*=T_c^*W^*(T_c^*)^*=T_c^*WT_c$. For $x\in\mathbb C^n$ put $u=T_cx\in\mathbb C^I$; then $u^*=x^*T_c^*$, so
$$x^*\bigl(T_c^*WT_c\bigr)x=(T_cx)^*\,W\,(T_cx)=u^*Wu,$$
which is real and $\ge0$.

*Part 3: $A$ is positive semidefinite.* The weights $\mu_c$ are real, so by (5.0.1) $A^*=\sum_c\overline{\mu_c}\,(T_c^*WT_c)^*=\sum_c\mu_c\,T_c^*WT_c=A$, using Part 2. For $x\in\mathbb C^n$, multiplying (5.0.1) by $x^*$ on the left and $x$ on the right,
$$x^*Ax=\sum_{c\in\mathcal C}\mu_c\,x^*\bigl(T_c^*WT_c\bigr)x ,$$
a finite sum of terms each of which is a real number $\mu_c>0$ times a real number $\ge0$ (Part 2). So $x^*Ax$ is real and $\ge0$, and $A$ is positive semidefinite.

*Part 4: the diagonal.* Take $l=i$ in Part 1: $A_{ii}=\sum_{c}\mu_c\,v_{c,i}^*Wv_{c,i}$. By Part 2 (with $u=v_{c,i}$) each $v_{c,i}^*Wv_{c,i}$ is a real number $\ge0$, so it equals its real part, and $A_{ii}$, a sum of real numbers $\ge0$ with real weights $\mu_c>0$, is a real number $\ge0$. Taking real parts, and using that the real part of a sum is the sum of the real parts and that $\operatorname{Re}(\mu w)=\mu\operatorname{Re}w$ for real $\mu$,
$$A_{ii}=\operatorname{Re}A_{ii}=\sum_{c\in\mathcal C}\mu_c\,\operatorname{Re}\bigl(v_{c,i}^*Wv_{c,i}\bigr)=\sum_{c\in\mathcal C}\mu_c\,N_W\bigl(\sigma(z_i(g_c))\bigr)=\|z_i\|^2_\sigma ,$$
the last two equalities by the definitions of $N_W$ and of $\|z_i\|^2_\sigma$. $\square$

**Lemma 5.1 (the family).** *For admissible data there are $n$ linearly independent rows $y_1,\dots,y_n$ with $n\ge(1-4/b^2)D$, of index at most $\delta$ for some $\delta\le5D\log(1+b^2)\,\mathcal B$, such that $\mathrm{covol}^2_\sigma(\Theta_1y)\le\exp\bigl(n(h_{\mathrm{main}}-m\cdot\mathrm{rem}+\mathcal L)\bigr)$ for every $\sigma$.*

*Proof.* Take $\kappa$, $B$ and the spanning set $S$ of integral ramified columns from Theorem A, and $T$ from Theorem B. Let $Y=\{B_{\mathfrak s}\varphi: \mathfrak s\in T,\ \varphi\in S\}$. Since $S$ spans the ramified columns and $\kappa\ne0$, the span of $Y$ equals the span of the images of the projected Poincaré series at $\mathfrak s\in T$, which has dimension at least $(1-4/b^2)D$ by Theorem B. That span lies in the rows, a space of finite dimension $D$; a spanning set of a finite-dimensional space contains a basis of it, so choose a basis $y_1,\dots,y_n$ of that span from among the elements of $Y$; then the $y_i$ are independent and $n\ge(1-4/b^2)D$.

*Index.* Each $y_i$ lies in $\bigcup_{\mathfrak s\in T}B_{\mathfrak s}(\text{integral ramified columns})$, so by Theorem A(b) the family has index at most $\delta:=\#T\cdot\dim(\text{columns})\cdot\mathcal B$, and $\delta\le5D\log(1+b^2)\,\mathcal B$ by Theorem B, since $\mathcal B=fa(\log b)^3>0$ ($f\ge1$, $a\ge xb>0$ by 5.2.3, and $\log b\ge38$ by 5.2.2).

*Covolume.* Each $y_i=B_{\mathfrak s}\varphi$ with $\varphi\in S$, so $\|\Theta_1y_i\|^2_\sigma\le e^{h}$ with $h=h_{\mathrm{main}}-m\cdot\mathrm{rem}+\mathcal L$, by Theorem A(a). By Lemma 5.0 the pairing matrix of $\Theta_1y$ at $\sigma$ is positive semidefinite with diagonal entries $\|\Theta_1y_i\|^2_\sigma$, so by Hadamard's inequality the absolute value of its determinant is at most the product of the diagonal entries. The covolume is the absolute value of that determinant (the squared norm and the covolume), so $\mathrm{covol}^2_\sigma(\Theta_1y)\le\prod_i\|\Theta_1y_i\|^2_\sigma\le e^{nh}$. $\square$

**Lemma 5.2 (comparison of sizes).** *For admissible data:* (i) $|h_{\mathrm{main}}|+m\,|\mathrm{rem}|\le b^2x^{99}$; (ii) $4\mathcal L+4x^{99}+10\log(1+b^2)\,\mathcal B\le(\log b)^2\mathcal B$.
*Proof.* Write $\ell=\log b$. *The inputs.* From the scale conditions (5.2.2): $x\ge94$, $x\ge100$, $b\ge x^{98}$, $\ell\ge38$ and $\ell\le b$. The sizes of the data (5.2.3): $0<m\le2x^{1/2}$, $1\le k\le3x^5$, $1\le f\le x^{14}$, $\#\mathrm{tops}\le x^{13}$, $xb\le a\le2xb$, $0\le\log a\le2\ell$, and $0<w(\sigma)\le2b$ with $0\le\log w(\sigma)\le2\ell$ for every place $\sigma$. For every place $\sigma$, $|\log(w_0(\sigma)!)-w_0(\sigma)\log(\Omega/g)|\le100\,b\ell$ (5.2.6, which uses $|\log(\Omega/g)|\le23\ell$ from 5.2.4, and that uses $x^{10}\le\mathrm{rd}_E\le x^{12}$ from 5.2.1); and $0\le\mathrm{Ask}_y(\tau)\le2ay$ for $y\ge0$ (5.2.5).

*(i)* (5.2.7). By the definition of the main amount, $\mathsf U$ is the sum over the $f$ places of the factorial terms minus the sum of the $\mathrm{Ask}_{w(\sigma)}(\sigma)$, and $0\le\mathrm{Ask}_{w(\sigma)}(\sigma)\le2a\,w(\sigma)\le2\cdot2xb\cdot2b=8xb^2$. So
$$|\mathsf U|\le f\bigl(100b\ell+8xb^2\bigr)\le f(100+8x)b^2\le9xfb^2\le9x^{15}b^2,$$
using $\ell\le b$, $100\le x$ and $f\le x^{14}$, and so $|h_{\mathrm{main}}|=mk|\mathsf U|\le2x^{1/2}\cdot3x^5\cdot9x^{15}b^2=54x^{41/2}b^2$. Next, $\mathrm{mainAsk}=a(\log a-1-c_{\mathrm{CS}}-\bar w)$ with $0\le\log a\le2\ell$, $|c_{\mathrm{CS}}|\le\ell$ (5.2.0, 5.2.2), $0\le\bar w\le2\ell$ and $1\le\ell$, so $|\mathrm{mainAsk}|\le a(2\ell+1+\ell+2\ell)\le6a\ell\le6\cdot2xb\cdot b=12xb^2$; and $0\le\mathrm{Ask}(\tau)=\mathrm{Ask}_a(\tau)\le2a^2\le8x^2b^2$. Hence $|\mathrm{Ask}(\tau)-\mathrm{mainAsk}|\le8x^2b^2+12xb^2\le20x^2b^2$ (as $x\le x^2$); summing over at most $x^{13}$ tops, $|\mathrm{rem}|\le20x^{15}b^2$, and $m|\mathrm{rem}|\le2x^{1/2}\cdot20x^{15}b^2=40x^{31/2}b^2$. As $x\ge1$ and $94\le x$,
$$|h_{\mathrm{main}}|+m|\mathrm{rem}|\le(54+40)x^{41/2}b^2=94x^{41/2}b^2\le x^{43/2}b^2\le b^2x^{99}.$$
*(ii)* (5.2.8). $\mathcal B=fa\ell^3\ge1\cdot xb\cdot1=xb>0$, and $xb\ge x\cdot x^{98}=x^{99}$, so $4x^{99}\le4\mathcal B\le4\ell\mathcal B$; $\mathcal L=\ell\mathcal B$; and, as $b\ge1$, $\log(1+b^2)\le\log(2b^2)=\log2+2\ell\le3\ell$ (as $\log2\le1\le\ell$), so $10\log(1+b^2)\mathcal B\le30\ell\mathcal B$. Adding,
$$4\mathcal L+4x^{99}+10\log(1+b^2)\,\mathcal B\le(4+4+30)\,\ell\mathcal B=38\,\ell\mathcal B\le\ell^2\mathcal B=(\log b)^2\mathcal B,$$
since $\ell\ge38$ and $\ell\mathcal B>0$. $\square$ Each step is written out, with its reason, in the node named at it.

**Proof of Theorem 4.4.** Let $y_1,\dots,y_n$ and $\delta$ be as in Lemma 5.1, recall $D>0$ (Theorem B) and $\mathcal L=fa(\log b)^4$, and put
$$h=h_{\mathrm{main}}-m\cdot\mathrm{rem}+\mathcal L .$$
*Lower bound.* Theorem C with $V=nh$ gives
$$D\,(h_{\mathrm{main}}-3\mathcal L)\le nh+2\delta=D\,h+(D-n)(-h)+2\delta .\tag{5.1}$$
*Bounding the two extra terms.* First, $-h=-h_{\mathrm{main}}+m\cdot\mathrm{rem}-\mathcal L\le|h_{\mathrm{main}}|+m|\mathrm{rem}|\le b^2x^{99}$ by Lemma 5.2(i), since $-h_{\mathrm{main}}\le|h_{\mathrm{main}}|$, $m\cdot\mathrm{rem}\le m|\mathrm{rem}|$ (as $m\ge1$) and $\mathcal L>0$; here $\mathcal L=fa(\log b)^4>0$ because $f\ge1$, $a\ge xb>0$ (5.2.3) and $\log b\ge38$ (5.2.2). Second, $0\le D-n$ (independent rows in a space of dimension $D$) and $D-n\le\frac4{b^2}D$ (Lemma 5.1). So $(D-n)(-h)\le(D-n)\,b^2x^{99}\le\frac4{b^2}D\cdot b^2x^{99}=4Dx^{99}$. Third, $2\delta\le10\,D\log(1+b^2)\,\mathcal B$. Putting these into (5.1):
$$D\,(h_{\mathrm{main}}-3\mathcal L)\le D\Bigl(h_{\mathrm{main}}-m\cdot\mathrm{rem}+\mathcal L+4x^{99}+10\log(1+b^2)\,\mathcal B\Bigr).$$
*Cancellation.* Divide by $D>0$; $h_{\mathrm{main}}$ cancels:
$$m\cdot\mathrm{rem}\le4\mathcal L+4x^{99}+10\log(1+b^2)\,\mathcal B\le(\log b)^2\mathcal B,$$
the last step by Lemma 5.2(ii). $\square$

## 6. What the layers below Theorems A, B and C contain

**The work that remains, in the order it will be written.** The proof part of the compact Lean proof has 219 files (24,850 lines of code, 1,571 lemmas and theorems); its background library has 573 files (51,280 lines of code). Here a line of code is a line that is neither blank nor inside a comment, as counted by our extraction script; the totals agree with the 76,000 lines the repository's README reports. The spine above is written from the files New/Main.lean and New/Endgame (four files), with definitions from New/Data (AdmissibleData, Different, DataExist), New/Heights/Heights.lean and New/Endgame's library imports, and with the size comparisons of New/Data/Magnitudes.lean (read for Lemma 5.2). The rest serve the three theorems. Below, a layer *reaches* a break when the break lies below a node of the layer, or below a node that a node of the layer anchors or (in the spine) names in its text, its own title excepted, transitively; from a definition node its child definition nodes and child orientation nodes are not followed, and its other children (the breaks and proved facts below it) are; anchors in break lines are followed, and anchors to orientation nodes (maps and overviews, which prove nothing) are not. These counts are computed by the merge script from the node list.
- **Theorem A** (short forms), whose proof is written in its layer from 70 marked breaks, all in the layers of these nodes, each a break itself or a node with breaks below it (the number of breaks in each is in parentheses): definitions for Theorem A (5), the seesaw identity for twists (48), short columns span (4), the size bound for the definite chain (2), divisibility of the definite chain (6), the size bound for the projection to rows (4) and integrality of the projection to rows (1); it anchors no break of Theorem C's layer directly, and its layer *reaches* 143 breaks: 70 of its own, 12 of the constant $C_0$ of the data, 30 of the definitions of Section 5, 19 of Theorem B, 7 of Theorem C and 5 of Lemma 5.0; folders Curve, Columns, TwistedHecke, Core and Seesaw, and the choice of the level prime.
- **Theorem B** (enough forms), whose proof is written in its layer from 53 marked breaks, all in the layers of these nodes, each a break itself or a node with breaks below it: the columns are nonzero (16) and filling theorem (translates of the Poincaré series fill the rows) (37); it anchors no break of Theorems A or C directly, but, through $c_N$ and $\mathcal P$, its layer *reaches* 175 breaks: 53 of its own, 12 of the constant $C_0$ of the data, 30 of the definitions of Section 5, 68 of Theorem A, 7 of Theorem C and 5 of Lemma 5.0; folders Filling, RealPlace and DiscreteSeries.
- **Theorem C** (integral forms are long), whose proof is written in its layer from 81 marked breaks on volumes (the heights are proved in their layer, with no break below them), all in the layers of these nodes, each a break itself or a node with breaks below it: the squared ratio of volumes (31) and the rows give a bounded ratio (50); and from the existence of a fit family of twists, written in its layer from 93 marked breaks (listed below); 174 breaks in all; its nodes anchor no break of Theorem A's layer directly, and its layer *reaches* 344 breaks: 174 of its own, 12 of the constant $C_0$ of the data, 30 of the definitions of Section 5, 70 of Theorem A, 53 of Theorem B and 5 of Lemma 5.0; folders Heights, Rows, Exchange, Trace, GaloisRep, Forms, SiegelWeil and Weil, and for the twists Selmer, Patching and Lift. The Selmer input rests on the bound for the odd part of Tate–Shafarevich groups of abelian CM fields (after Mazur–Wiles and Greither) and on Ribet's method.
- **The data** (Lemma 4.1, written in its layer apart from 2 library results in marked breaks; the constant $C_0$ of the data, proved in its layer from 12 marked breaks) and **the remaining analysis** (Lemmas 2.1, 2.2, 2.3, 3.2, 4.1, 4.2, 4.3 and 5.2 are written in their layers; Lemma 2.3 has no break below it, Lemma 3.2 rests on Mathlib alone): folders Data, Endgame and Seesaw, and the library files they import.
The definitions of Section 5 are written in their layer, with the facts they need marked as 30 breaks there (the nodes of their layer, taken together, *reach* 141 breaks: 30 of its own, 12 of the constant $C_0$ of the data, 68 of Theorem A, 19 of Theorem B, 7 of Theorem C and 5 of Lemma 5.0), and the twists under Theorem C are written in their layer from 93 marked breaks, all in the layers of these nodes, each a break itself or a node with breaks below it: the budgets (3), finiteness and transfer (13), rows of the good eigensystems (10), rows of the rank-one lines (3), the twisting theorem (6), the denominator theorem (20), the spanning lemma (1), aptness (3), lifting (25) and the rank-one lines (9). In all there are 346 open breaks (210 on New, 136 on Lib): 12 under the constant $C_0$ of the data, 2 under Lemma 4.1, 30 under the definitions of Section 5, 70 under Theorem A, 53 under Theorem B, 174 under Theorem C and 5 under Lemma 5.0. Theorem 1.1 and Corollary 1.2 are proved on the page conditionally on these named breaks; their proofs reach 346 of them. Each open break above names the files its layer is written from. The progress of the work is kept in a separate tracker, and every new layer is published as it is finished.
