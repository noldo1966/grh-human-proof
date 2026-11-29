# Official versions and their fingerprints

Each official version of the page is listed here with the SHA-256 fingerprint of its files. To check
that a copy is genuine, compute its SHA-256 (on a Mac: `shasum -a 256 index.html`) and compare.

| Version | Date | File | SHA-256 |
|---|---|---|---|
| v26 | 27 Nov 2026 | index.html | 390fee8e4f94e55b204f76bdb1a8a4c98522f8fdf103dd7f001da28275c0e957 |
| v26 | 27 Nov 2026 | source/paper-source.txt | 93d774ec3681da8f6279c225c82c61600096ec69f528922207518c5bf76a3fa0 |
| v28 | 27 Nov 2026 | index.html | fc39a55f67801adb80efe008c829ffc84d75950a6232b1e87a78a204a85964e2 |
| v28 | 27 Nov 2026 | source/paper-source.txt | e8798b9becfb68a2b5345d12cb2bc49cb6acf18dc1abf49cabb82277ac71dc70 |
| v29 | 27 Nov 2026 | index.html | 78e538f44e7ed078b68b9262e3b69e12dd851330069add667fc150151f5ebeef |
| v29 | 27 Nov 2026 | source/paper-source.txt | 950f3bec52b6b309213e6db274856fe407863931e5eb08561bfba8449427b53b |
| v29 | 27 Nov 2026 | everything-open PDF (not in the repository; 1,613 pages) | bdbb773ff4721a6162aa08b399bf90333e557d0f730969def26373f74373baaf |
| v37 (first publication) | 27 Nov 2026 | index.html | cbe312e89cd269c90ef2607f25a0add378cec4fa4e391dbeb056743732f5ad42 |
| v37, PDF button hidden | 27 Nov 2026 | index.html | cbb50c202dbd8b28e3d2d0c941403945dea529d22aa03b505bf0688da4ac7a43 |
| v37, PDF button hidden, paragraph spacing | 27 Nov 2026 | index.html | 89b9093a891bde1ebd8d9d29c092f529c407ff9fe3953b6ad49f1d37539168a5 |
| v37, spacing before and between bulleted items | 27 Nov 2026 | index.html | 701156d57347678188271d998f286892947c8644017ad9dd3b96ebb7e4f0d087 |
| v37, rebuilt with paragraph breaks restored | 27 Nov 2026 | index.html | e2bac732f482a899f5b4b068ddf4ee961c4a47fc3b433e00011ad2bbbf75a2bf |
| v37, corrected | 27 Nov 2026 | index.html | 6f06c49b062286197fd478fd53356822225e10d2ebcea5eb6ea672a11d4c1c5b |
| v37, corrected | 27 Nov 2026 | source/paper-source.txt | b36c04c9f0d3c41da29b63e3936664ddf7bbef65ab6bc2cd79468bb43fbce643 |
| v37 | 27 Nov 2026 | source/paper-source.txt | 5233c5778eebbe984344f2d28eefd94a7af1b92a9ea953a2e23be5a5cb752004 |
| v37 | 27 Nov 2026 | everything-open PDF (2,098 pages) | 1242a44d446ce1ac2c24ffdf47a10b3cd71a84df9db654647f8b39e33fae195b |
| v38 | 29 Nov 2026 | index.html | 89cb0e361c559719a16259cea4dbed81d7250a2343a558e2ead386e9fca80f4c |
| v38 | 29 Nov 2026 | source/paper-source.txt | c68dc7869147a1325d962976fd63b6822242c2751e57a3f5817ec116747c949e |
| v39 | 29 Nov 2026 | index.html | b6a9fdd74ebe2d73ea2ef529ca1c6f66d1ffea95796539a7e3a42cd62d5f8101 |
| v39 | 29 Nov 2026 | source/paper-source.txt | 6e9b7b4313dc406f9e76145432b0bf1f5093be290ad594f06127f0662e8e1156 |

The second v37 index.html differs from the first only in one place: the "Everything open (PDF)" button is hidden (wrapped in an HTML comment) until the author releases the PDF. The proof text is unchanged. The third adds space between paragraphs (a style change only); the proof text is unchanged. The fourth adds space before and between bulleted items (style only). The fifth is rebuilt from the same v37 source (unchanged, same fingerprint) with the page generator v8.4: text that follows a list, and sub-paragraphs the source writes on their own lines (for example one beginning with a run-in heading such as *Bound.*), now begin their own paragraph with space above; lines in opened layers have the same spacing; and the PDF button is left out of the bar until the PDF is released.

**v37, corrected (27 Nov 2026, after publication).** Two kinds of change, no mathematical content changed: (1) the opening sentence of "The foundation and what remains open" (Section 1) labeled two different things (F2); it now reads "rests on one foundation, (F1), and on (F2): the published theorems cited, ..., and a list of named open steps." (2) Formulas that were written as plain text are now set as mathematics: $C_0$ in the preface; Green's notation $\sigma^k_r$, $I^k_d[v]$, $\mathfrak G_{dv}$ and $I_m$ in the reference list and the cited node; $x^{10}$, $x^{12}$, $X_j$, $Y_j$, $W_j$ in the map of Theorem A and the definition of the spaces $W_j$. The everything-open PDF in this repository predates these corrections and is not yet released.

**v38 (29 Nov 2026).** The second version. Four open steps are closed, leaving 244 (158 in New, 86 in Lib): the Haar property of the library's measure on the unitary group, small principal levels of $G_f$, the Stickelberger integers, and the topology of the adelic groups. 91 steps are added, from Round 1, sub-wave 2c, and from Step 29. Every added step passed its own independent check, and then a review in place, by five independent reviewers, of all 94 steps that v38 adds or closes. The 1 false step (a misstated word, the conclusion drawn correctly) and the 11 breaks they found were fixed, and the fixes were confirmed. Letters that clashed with page-wide letters were renamed (a field F written Fb in Theorem C's block; N, c, m written 𝖭, cu, mv in the Stickelberger lemmas), and that rename was confirmed independently. The corrections of v37 are carried over. The everything-open PDF in this repository is still that of v37 and is not linked from the page; PDFs of v38 by depth will be released later.

**v39 (29 Nov 2026).** The third version. Two open steps of the library are closed, leaving 242 (158 in New, 84 in Lib): the finiteness of the quotient measure (the measure by which the library integrates over $\Gamma_V\backslash G(s)$ has finite total mass) and the compact set meeting every class of $\Gamma\backslash G_f$. 21 steps are added: the second half of step A (Borel's adele group of an algebraic group, its places, local and adelic topology, principal embedding and cosets; 9 steps) and items 1, 3 and 4 of package R1-2c-5 (the compactness of $K_0$, the Borel groups, and the finite measure of the quotient; 12 steps). Cited published results rise from 26 to 30 (3 from Borel's *Introduction to arithmetic groups* and Ostrowski's theorem from Neukirch). Every added step passed its own independent check, and its fixes were confirmed. The merged text was then reviewed afresh (one stale count corrected) and the 20 steps that v39 adds or closes were reviewed in place by an independent reviewer: the one break found (a fact taken from another node's proof, present since earlier versions in the node for the compact set and fixed there too) and the minor items were fixed, and the fixes were confirmed. The everything-open PDF is not yet released.
