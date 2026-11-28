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
| v37 | 27 Nov 2026 | source/paper-source.txt | 5233c5778eebbe984344f2d28eefd94a7af1b92a9ea953a2e23be5a5cb752004 |
| v37 | 27 Nov 2026 | everything-open PDF (2,098 pages) | 1242a44d446ce1ac2c24ffdf47a10b3cd71a84df9db654647f8b39e33fae195b |

The second v37 index.html differs from the first only in one place: the "Everything open (PDF)" button is hidden (wrapped in an HTML comment) until the author releases the PDF. The proof text is unchanged. The third adds space between paragraphs (a style change only); the proof text is unchanged. The fourth adds space before and between bulleted items (style only). The fifth is rebuilt from the same v37 source (unchanged, same fingerprint) with the page generator v8.4: text that follows a list, and sub-paragraphs the source writes on their own lines (for example one beginning with a run-in heading such as *Bound.*), now begin their own paragraph with space above; lines in opened layers have the same spacing; and the PDF button is left out of the bar until the PDF is released.
