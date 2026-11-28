// Step 19 - TeX check (26 Nov 2026, v1).
// Typesets every math span of a paper source with MathJax 3.2.2 (the version the layered page loads), with every
// package that the page's tex-svg component can load (autoload), and with no page macros (the page defines none).
// Usage: node "Step 19 - TeX check 26 Nov 2026_v1.js" SPANS.json OUT.json
//   SPANS.json: [[tex, display(bool), where], ...]; OUT.json: the errors, and the control words not defined.
const MJ = (process.env.MATHJAX_FULL || './node_modules/mathjax-full') + '/js/';
const fs = require('fs');
const {mathjax} = require(MJ + 'mathjax.js');
const {TeX} = require(MJ + 'input/tex.js');
const {SVG} = require(MJ + 'output/svg.js');
const {liteAdaptor} = require(MJ + 'adaptors/liteAdaptor.js');
const {RegisterHTMLHandler} = require(MJ + 'handlers/html.js');
const {AllPackages} = require(MJ + 'input/tex/AllPackages.js');
const adaptor = liteAdaptor();
RegisterHTMLHandler(adaptor);
const pk = AllPackages.filter(p => p !== 'noerrors' && p !== 'noundefined');
const tex = new TeX({packages: pk, formatError: (jax, err) => { throw err; }});
const doc = mathjax.document('', {InputJax: tex, OutputJax: new SVG({fontCache: 'none'})});
const spans = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const errs = [], undef = {};
let done = 0;
console.error('[tex check] packages: ' + pk.join(' '));
console.error('[tex check] ' + spans.length + ' distinct spans to typeset');
for (const [s, disp, where] of spans) {
  try { doc.convert(s, {display: disp}); }
  catch (e) {
    const msg = String(e.message || e);
    errs.push([where, msg, s.slice(0, 160)]);
    const m = msg.match(/Undefined control sequence (\\[A-Za-z]+)/);
    if (m) undef[m[1]] = (undef[m[1]] || 0) + 1;
  }
  done++;
  if (done % 2000 === 0) console.error('[tex check] ' + done + ' / ' + spans.length + ' typeset, ' + errs.length + ' errors so far');
}
console.error('[tex check] finished: ' + done + ' spans, ' + errs.length + ' errors');
fs.writeFileSync(process.argv[3], JSON.stringify({errors: errs, undefined: undef, packages: pk}, null, 1));
