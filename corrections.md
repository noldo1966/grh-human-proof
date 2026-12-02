# Corrections

If you find a problem in the proof, a false step, a missing step, something unclear, a notation slip or a typo, please report it with the Correction form: https://github.com/noldo1966/grh-human-proof/issues/new?template=correction.yml. On the page itself, the small check mark beside each line opens the same form already filled in with the step and the version.

Every report is numbered. Each one is checked against the page and against the Lean proof, and each one is answered. Every confirmed correction is listed here, with the version in which it was fixed.

## Confirmed corrections

No correction has been confirmed yet. This page will list each one as soon as it is.

## Corrections found by our own checking

These were found by the independent checks and reviews of each version, not by readers' reports, and each was fixed by the author's decision. Corrections of earlier versions are recorded in VERSIONS.md.

**Fixed in v47 (2 Dec 2026), errors in v46:**

1. The pairing bound (s5.C.tw.exist.denom.op.pair, an open step under Theorem C): its statement could not be proved as written: without a bound on the rank of the auxiliary pair, which only an apt label family gives, the divisibility it needs fails. The statement now assumes an apt label family, as Lean's proof does at that point and as its one user already has; the step is then proved.
2. The data inner product (s4.data.c0.inner, a definition in Section 4): the definition did not name the measure of its integral. It now names the vacuum measure, as Lean does.
3. A power of the finite multiplier (s4.data.c0.shared.weildataexistschifinpoweqprod, a proved step in Section 4), and the open inputs of the constant C_0: the proof covered only the exponent of the data, while the statement and the constant C_0 use it at every exponent; and the layer of C_0 used a splitting character at every exponent that the list of open steps did not include. The facts needed are now proved at every exponent, and part (i) of the open step on the splitting character (s5.defs.twist.exist.split) is stated at every exponent, as Lean proves it, so that input is a listed open step.
4. The rule for open steps (Section 1): the page did not state the rule. It now says that an open step's claim is kept as listed until it is proved, that a symbol in it is renamed only by the author's decision, and that a statement found to be wrong or incomplete is corrected only by the author's decision, recorded as a correction.

## Count

Reports received: 0. Confirmed: 0. Declined: 0. Open: 0.

Counted from the feedback log of 27 Nov 2026 (log version v2); test reports are not counted.
