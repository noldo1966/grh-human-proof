# Step 3: build and check of the grh-lean compact edition (25 Nov 2026, v4)

**Correction to v2 (written by the script).** v2 said part B of stage 6 was skipped because "this leanchecker has no --fresh option". That was not established: the script decided from the output of `leanchecker --help`, which contained only an error ("Could not find any oleans for: GRH"), because leanchecker does not answer `--help`. What is true is stated below: Mathlib's own compiled files, which came from Mathlib's cache, were not rechecked by the kernel. Everything else is v2 unchanged.

Written by "Step 3 - build compact 25 Nov 2026_v2.sh" on 25 Nov 2026 at 21:13 (complete).

- Repository: https://github.com/lsernau/grh-lean, commit 72fead102f663d5c7a407964a13dc0cf9d977207, folder grh-compact
- Machine: Darwin arm64, 10 cores, 64 GB memory
- Total time: 3:23:59

## Results, stage by stage

- Stage 0 (checks): passed; 10 cores, 64 GB memory, 370 GB free disk; open-file limits 524288 (system), 262144 (per process).
- Stage 1 (fetch): commit 72fead102f663d5c7a407964a13dc0cf9d977207 matched; 794 source files.
- Stage 2 (statements): Statements.lean and Main.lean fingerprints matched; Statements.lean imports only Mathlib.
- Stage 3 (Mathlib): Lean (version 4.35.0, arm64-apple-darwin24.6.0, commit eb6cafb7290e8bd5f2937522d8d804f58f02bafc, Release); Mathlib 56a005855ea17e0b0958f73ec801ae140b0a1679; 0:00:16.
- Stage 4 (build): succeeded in 0:50:41; 794 of 794 files; no sorry.
- Stage 5 (axioms): all 5 theorems depend only on [propext, Classical.choice, Quot.sound].
- Stage 6 part A (replay of the project's modules): 794 of 794 passed, 2:32:23 (4 modules at a time, so about 46 seconds of kernel time per module on average).
- Stage 6 part B: not run (the script's check for the option failed, see the correction above); Mathlib's cached compiled files were not rechecked. Optional, separately: in the folder grh-compact, `lake env leanchecker --fresh Main`.
- All stages passed.

## What these checks show

That Lean v4.35.0, with Mathlib at the pinned commit, accepts the proofs of the five theorems,
whose statements are fixed in src/Statements.lean (imports only Mathlib), using only the three
standard axioms. They do not show that the proof is understood, and they check no comment or guide.
Mathlib's own compiled files came from Mathlib's cache and were not rechecked by the kernel here.

The full log: build-report/Step 3 - build compact log 25 Nov 2026_v3.txt (in the repository's build-report folder)
