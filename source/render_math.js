// Step 11 - render math (27 Nov 2026, v1).
// Typesets every formula of the layered page once, when the page is built (generator v8), with MathJax 3.2.2
// in Node, through MathJax's own component loader (es5/node-main.js), so that the TeX packages and the
// extensions loaded on demand (autoload) are exactly those of the tex-svg component the v7 page loaded in the
// browser, with the same TeX settings.
//
// Usage:
//   node "Step 11 - render math 27 Nov 2026_v1.js" IN.json OUT.json [options]
// Options:
//   --output svg|chtml       output format (default svg)
//   --font-cache global|none SVG glyphs: one shared copy of each letter shape (global, default) or a copy in
//                            every formula (none, as the v7 page drew them)
//   --no-minify              keep every attribute MathJax writes (for the identity test against the browser)
//   --flatten                remove each group that only moves or scales its contents and give its transform to
//                            each thing inside it: about half the page elements, the same drawing up to rounding
//                            (each formula is checked after it), but not pixel for pixel: in a test of 4,626
//                            formulas, 81 differed from the v7 page in at most 11 edge pixels. Off by default.
//   --assistive-mml          add MathJax's hidden MathML copy of each formula (the v7 page had it; off by default)
//   --text-widths FILE       widths of characters outside MathJax's fonts, measured in Chromium (see below)
//   --mathjax DIR            the mathjax-full 3.2.2 folder (default: $MATHJAX_FULL or /tmp/mj/node_modules/mathjax-full)
//   --chunk N                templates per batch (default 40)
//   IN.json:  {"keys": [...], "html": [...]}, one entry per template (a paragraph or an author note), with the TeX source
//   OUT.json: {"html": [...], "pageCss": "...", "cache": "<svg>...</svg>", "formulas": N, "unknownText": {...}, ...}
//
// Characters outside MathJax's fonts (in this paper: a double-struck 1 and an e with an acute accent inside
// \text) are drawn by the browser from a system font, and MathJax measures their width in the browser. Node
// cannot measure text, so the generator measures each such text once in Chromium and passes the widths here
// (--text-widths). Any such text not in that file is listed in OUT.json under "unknownMissing", and the
// generator measures it and runs this script again.
//
// It reports its progress at every stage: loading MathJax, finding the formulas, rendering n of N formulas
// with a percentage, and writing the result.
'use strict';
const fs = require('fs');
const path = require('path');

function arg(name, dflt) {
  const i = process.argv.indexOf(name);
  return i > 0 && i + 1 < process.argv.length ? process.argv[i + 1] : dflt;
}
const IN = process.argv[2], OUT = process.argv[3];
if (!IN || !OUT || IN.startsWith('--')) {
  console.error('usage: node "Step 11 - render math 27 Nov 2026_v1.js" IN.json OUT.json [--output svg|chtml] [--font-cache global|none] [--no-minify] [--assistive-mml] [--text-widths FILE] [--mathjax DIR]');
  process.exit(2);
}
const OUTPUT = arg('--output', 'svg');
const CACHE = arg('--font-cache', 'global');
const MINIFY = !process.argv.includes('--no-minify');
const FLATTEN = MINIFY && process.argv.includes('--flatten');
const AMML = process.argv.includes('--assistive-mml');
const CHUNK = +arg('--chunk', '40');
const MJDIR = arg('--mathjax', process.env.MATHJAX_FULL || '/tmp/mj/node_modules/mathjax-full');
const TW = arg('--text-widths', '') ? JSON.parse(fs.readFileSync(arg('--text-widths', ''), 'utf8')) : {};
const T0 = Date.now();
function say(s) { console.error('[render math ' + ((Date.now() - T0) / 1000).toFixed(1).padStart(6) + ' s] ' + s); }
function n(x) { return x.toLocaleString('en-US'); }

say('stage 1 of 4: loading MathJax from ' + MJDIR + ' (output ' + OUTPUT + (OUTPUT === 'svg' ? ', font cache ' + CACHE : '') +
    ', minified ' + (MINIFY ? 'yes' : 'no') + ', assistive MathML ' + (AMML ? 'on' : 'off') + ')');
const pkg = JSON.parse(fs.readFileSync(path.join(MJDIR, 'package.json'), 'utf8'));
if (pkg.version !== '3.2.2') { say('ERROR: mathjax-full is version ' + pkg.version + ', not 3.2.2'); process.exit(3); }
const input = JSON.parse(fs.readFileSync(IN, 'utf8'));
const N_TPL = input.keys.length;
say('read ' + n(N_TPL) + ' templates (' + (fs.statSync(IN).size / 1e6).toFixed(1) + ' MB) from ' + path.basename(IN));

// The document: one div per template, as the v7 page held them in #tpl.
const body = input.html.map((h, i) => '<div class="tp" data-i="' + i + '">' + h + '</div>').join('');
const load = ['input/tex', OUTPUT === 'svg' ? 'output/svg' : 'output/chtml'];
if (AMML) load.push('a11y/assistive-mml');
const config = {
  loader: {load: load},
  tex: {inlineMath: [['$', '$']], displayMath: [['$$', '$$']], tags: 'none', tagSide: 'left', tagIndent: '0em'},   // as on the v7 page
  svg: {fontCache: CACHE},
  chtml: {fontURL: '@@MJFONTURL@@', adaptiveCSS: true},
  startup: {typeset: false, document: '<!DOCTYPE html><html><head></head><body>' + body + '</body></html>'}
};
say('parsing the templates into MathJax\'s document (this takes a few seconds for a large paper)');
require(path.join(MJDIR, 'es5/node-main.js')).init(config).then(async (MathJax) => {
  const adaptor = MathJax.startup.adaptor;
  const doc = MathJax.startup.document;
  const output = MathJax.startup.output;
  // The metrics MathJax measured for the templates on the v7 page (10 pt CMU Serif, 5.15 in wide), read in
  // Chromium: em 13.3333 px, ex 5.75 px, container 492.390625 px (inline) and 493 px (display), line width
  // 1000000, scale 1. Node has no layout engine, so they are given here.
  const MET = {em: 13.3333, ex: 5.75, cwi: 492.390625, cwd: 493, lw: 1000000, scale: 1};
  output.getMetrics = function (html) {
    for (const math of html.math) math.setMetrics(MET.em, MET.ex, math.display ? MET.cwd : MET.cwi, MET.lw, MET.scale);
  };
  // Text outside MathJax's fonts: the width measured in Chromium (see the header).
  const unknown = {}, missing = {};
  if (OUTPUT === 'svg') {
    const orig = output.measureTextNode.bind(output);
    output.measureTextNode = function (text) {
      const t = adaptor.clone(text);
      adaptor.removeAttribute(t, 'transform');
      const key = adaptor.outerHTML(t);
      unknown[key] = (unknown[key] || 0) + 1;
      if (key in TW) return {w: TW[key], h: .75, d: .2};
      missing[key] = 1;
      return orig(text);
    };
  }
  const root = adaptor.body(doc.document);
  const els = adaptor.childNodes(root).filter(x => adaptor.kind(x) === 'div');
  if (els.length !== N_TPL) { say('ERROR: parsed ' + els.length + ' templates, expected ' + N_TPL); process.exit(4); }
  say('MathJax 3.2.2 loaded; the document holds ' + n(els.length) + ' templates');

  say('stage 2 of 4: finding the formulas');
  const perTpl = new Array(els.length).fill(0);
  let N = 0;
  for (let i = 0; i < els.length; i++) {
    doc.reset();
    doc.findMath({elements: [els[i]]});
    perTpl[i] = Array.from(doc.math).length;
    N += perTpl[i];
    doc.math.clear();
    if ((i + 1) % 1000 === 0) say('  looked through ' + n(i + 1) + ' of ' + n(els.length) + ' templates: ' + n(N) + ' formulas so far');
  }
  doc.reset();
  say('found ' + n(N) + ' formulas in ' + n(els.length) + ' templates');

  // minify: drop what neither the browser's drawing nor MathJax's style sheet uses (see pageCss below)
  const KEEPNODE = new Set(['merror', 'mtable', 'maction']);
  function slim(node, top) {
    if (adaptor.kind(node) === '#text' || adaptor.kind(node) === '#comment') return;
    const tag = adaptor.kind(node);
    const mml = adaptor.getAttribute(node, 'data-mml-node');
    if (mml != null && !KEEPNODE.has(mml)) adaptor.removeAttribute(node, 'data-mml-node');
    if (adaptor.getAttribute(node, 'data-mjx-texclass') != null) adaptor.removeAttribute(node, 'data-mjx-texclass');
    if (tag === 'use') {
      const h = adaptor.getAttribute(node, 'xlink:href');
      if (h != null) { adaptor.removeAttribute(node, 'xlink:href'); adaptor.setAttribute(node, 'href', h); }
      adaptor.removeAttribute(node, 'data-c');      // the style sheet's rule for use[data-c] is given to every use
    }
    if (tag === 'svg' && top) {
      for (const a of ['focusable', 'role', 'xmlns', 'xmlns:xlink']) adaptor.removeAttribute(node, a);
      // the first g: its stroke and fill go to the style sheet
      const g = adaptor.childNodes(node).find(c => adaptor.kind(c) === 'g');
      if (g && adaptor.getAttribute(g, 'stroke') === 'currentColor' && adaptor.getAttribute(g, 'fill') === 'currentColor' && adaptor.getAttribute(g, 'stroke-width') === '0') {
        for (const a of ['stroke', 'fill', 'stroke-width']) adaptor.removeAttribute(g, a);
      }
    }
    for (const c of adaptor.childNodes(node)) slim(c, tag === 'mjx-container');
  }


  // ---- flattening (v1): a group whose only attribute is a transform is removed, and its transform is given to
  // each thing inside it. The drawing is the same: the renderer checks every formula, comparing the absolute
  // position, scale and shape reference of every leaf before and after.
  const ID = [1, 0, 0, 1, 0, 0];
  function mul(m, n) { return [m[0]*n[0] + m[2]*n[1], m[1]*n[0] + m[3]*n[1], m[0]*n[2] + m[2]*n[3], m[1]*n[2] + m[3]*n[3], m[0]*n[4] + m[2]*n[5] + m[4], m[1]*n[4] + m[3]*n[5] + m[5]]; }
  function parseT(t) {
    if (t == null || t === '') return ID;
    let m = ID; const re = /\s*(translate|scale|matrix)\(([^)]*)\)/gy; let x, end = 0;
    while ((x = re.exec(t))) {
      const v = x[2].split(/[\s,]+/).filter(Boolean).map(Number); if (v.some(isNaN)) return null;
      let n;
      if (x[1] === 'translate') n = [1, 0, 0, 1, v[0], v.length > 1 ? v[1] : 0];
      else if (x[1] === 'scale') n = [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0];
      else if (v.length === 6) n = v; else return null;
      m = mul(m, n); end = re.lastIndex;
    }
    return t.slice(end).trim() === '' ? m : null;
  }
  function num(x) { const r = Math.round(x * 1e4) / 1e4; return String(Object.is(r, -0) ? 0 : r); }
  function fmtT(m) {
    if (m[1] === 0 && m[2] === 0) {
      const tr = (m[4] || m[5]) ? 'translate(' + num(m[4]) + ',' + num(m[5]) + ')' : '';
      const sc = (m[0] === 1 && m[3] === 1) ? '' : (m[0] === m[3] ? 'scale(' + num(m[0]) + ')' : 'scale(' + num(m[0]) + ',' + num(m[3]) + ')');
      return (tr + (tr && sc ? ' ' : '') + sc) || null;
    }
    return 'matrix(' + m.map(num).join(',') + ')';
  }
  const isId = m => m[0] === 1 && m[1] === 0 && m[2] === 0 && m[3] === 1 && m[4] === 0 && m[5] === 0;
  function onlyTransform(node) {
    if (adaptor.kind(node) !== 'g') return false;
    const at = adaptor.allAttributes(node).map(a => a.name);
    return at.every(a => a === 'transform') && parseT(adaptor.getAttribute(node, 'transform')) !== null;
  }
  function flatInto(parent, kids, M, out) {
    for (const c of kids) {
      const k = adaptor.kind(c);
      if (k === '#text' || k === '#comment') { if (k === '#text' && adaptor.value(c).trim()) out.push([c, M, false]); continue; }
      if (onlyTransform(c)) { flatInto(parent, adaptor.childNodes(c).slice(), mul(M, parseT(adaptor.getAttribute(c, 'transform'))), out); continue; }
      out.push([c, M, true]);
    }
  }
  function flatten(container) {
    const svg = adaptor.childNodes(container).find(c => adaptor.kind(c) === 'svg');
    if (!svg) return 0;
    const top = adaptor.childNodes(svg).find(c => adaptor.kind(c) === 'g');
    if (!top) return 0;
    const out = [];
    flatInto(top, adaptor.childNodes(top).slice(), ID, out);
    for (const c of adaptor.childNodes(top).slice()) adaptor.remove(c);
    let saved = 0;
    for (const [c, M, el] of out) {
      if (!el || isId(M)) { adaptor.append(top, c); continue; }
      const k = adaptor.kind(c), own = parseT(adaptor.getAttribute(c, 'transform'));
      if (k === 'svg' || own === null) {        // a nested svg cannot take a transform: it keeps one group around it
        const g = adaptor.node('g', {transform: fmtT(M)}, [], SVGNS); adaptor.append(g, c); adaptor.append(top, g); saved--;
      } else {
        const t = fmtT(mul(M, own)); if (t) adaptor.setAttribute(c, 'transform', t); else adaptor.removeAttribute(c, 'transform');
        adaptor.append(top, c);
      }
    }
    return saved;
  }
  const SVGNS = 'http://www.w3.org/2000/svg';
  function leaves(node, M, acc) {             // every drawn thing, with its absolute transform, for the check
    for (const c of adaptor.childNodes(node)) {
      const k = adaptor.kind(c); if (k === '#text' || k === '#comment') continue;
      const t = parseT(adaptor.getAttribute(c, 'transform'));
      const m = t === null ? M : mul(M, t);
      if (k === 'g') { const at = adaptor.allAttributes(c).filter(a => a.name !== 'transform').map(a => a.name + '=' + a.value).join(' ');
        if (at) acc.push(['g ' + at, m]); leaves(c, m, acc); }
      else { acc.push([k + ' ' + adaptor.allAttributes(c).filter(a => a.name !== 'transform').map(a => a.name + '=' + a.value).join(' ') + ' ' + adaptor.textContent(c), m]);
        if (k === 'svg') leaves(c, ID, acc); }
    }
    return acc;
  }
  function sameLeaves(a, b) {
    if (a.length !== b.length) return Infinity;
    let dev = 0;
    for (let i = 0; i < a.length; i++) { if (a[i][0] !== b[i][0]) return Infinity; for (let j = 0; j < 6; j++) dev = Math.max(dev, Math.abs(a[i][1][j] - b[i][1][j])); }
    return dev;
  }
  let flatStats = {formulas: 0, before: 0, after: 0, maxdev: 0, failed: 0};
  function countEls(n) { let c = 0; for (const x of adaptor.childNodes(n)) if (adaptor.kind(x)[0] !== '#') c += 1 + countEls(x); return c; }

  say('stage 3 of 4: rendering the formulas');
  const out = {html: new Array(els.length), formulas: N, errors: [], output: OUTPUT, fontCache: OUTPUT === 'svg' ? CACHE : null,
               minified: MINIFY, assistiveMml: AMML, mathjax: pkg.version, metrics: MET};
  let done = 0, lastSay = 0, nerr = 0;
  for (let i = 0; i < els.length; i += CHUNK) {
    const part = els.slice(i, i + CHUNK);
    await MathJax.typesetPromise(part);
    for (const item of Array.from(doc.math)) {
      // each formula keeps its TeX source on its container: for copying, for search checks, for the feedback panel's checks
      const c = item.typesetRoot;
      if (!c) continue;
      adaptor.setAttribute(c, 'data-tex', item.math);
      if (adaptor.tags(c, 'mjx-merror').length || adaptor.tags(c, 'g').some(g => adaptor.getAttribute(g, 'data-mml-node') === 'merror')) {
        let t = c; while (t && !(adaptor.kind(t) === 'div' && adaptor.getAttribute(t, 'data-i') != null)) t = adaptor.parent(t);
        nerr++; out.errors.push([t ? input.keys[+adaptor.getAttribute(t, 'data-i')] : '?', item.math]);
      }
    }
    MathJax.typesetClear(part);
    for (let j = 0; j < part.length; j++) {
      if (MINIFY && OUTPUT === 'svg') for (const c of adaptor.tags(part[j], 'mjx-container')) {
        slim(c, false);
        if (FLATTEN) {
          const svg = adaptor.childNodes(c).find(x => adaptor.kind(x) === 'svg');
          const before = svg ? leaves(svg, ID, []) : [], nb = countEls(c);
          const keep = adaptor.clone(c);
          flatten(c);
          const after = svg ? leaves(svg, ID, []) : [], dev = sameLeaves(before, after);
          flatStats.formulas++;
          if (!(dev < 1e-3)) {                  // not the same drawing: keep MathJax's own groups for this formula
            flatStats.failed++; adaptor.replace(keep, c);
            flatStats.before += nb; flatStats.after += nb;
          } else { flatStats.before += nb; flatStats.after += countEls(c); flatStats.maxdev = Math.max(flatStats.maxdev, dev); }
        }
      }
      out.html[i + j] = adaptor.innerHTML(part[j]);
      for (const c of adaptor.childNodes(part[j]).slice()) adaptor.remove(c);   // let the finished template go
      done += perTpl[i + j];
    }
    const now = Date.now();
    if (now - lastSay > 2000 || i + CHUNK >= els.length) {
      lastSay = now;
      say('  rendered ' + n(done) + ' of ' + n(N) + ' formulas (' + (N ? (100 * done / N).toFixed(1) : '100.0') + '%); templates ' +
          n(Math.min(i + CHUNK, els.length)) + ' of ' + n(els.length));
    }
  }

  say('stage 4 of 4: writing the result');
  if (OUTPUT === 'svg') {
    let css = adaptor.textContent(MathJax.svgStylesheet());
    if (MINIFY) {
      css = css.replace('mjx-container[jax="SVG"] path[data-c], mjx-container[jax="SVG"] use[data-c]',
                        'mjx-container[jax="SVG"] path[data-c], mjx-container[jax="SVG"] use') +
            '\nmjx-container[jax="SVG"] > svg > g {\n  stroke: currentColor;\n  fill: currentColor;\n  stroke-width: 0;\n}\n';
    }
    out.pageCss = css;
    if (CACHE === 'global') {
      const cache = output.fontCache.getCache();
      if (MINIFY) for (const p of adaptor.childNodes(cache)) slim(p, false);
      out.cache = adaptor.outerHTML(cache);
      out.glyphs = adaptor.childNodes(cache).length;
    }
  } else {
    out.pageCss = adaptor.textContent(MathJax.chtmlStylesheet());
  }
  out.unknownText = unknown;
  if (FLATTEN) {
    out.flatten = flatStats;
    say('flattening: ' + n(flatStats.formulas) + ' formulas checked, elements inside formulas ' + n(flatStats.before) + ' before, ' + n(flatStats.after) +
        ' after; largest difference in any absolute transform ' + flatStats.maxdev.toExponential(2) + ' (glyph units, 1000 per em); ' + flatStats.failed + ' kept as MathJax drew them');
  }
  out.unknownMissing = Object.keys(missing);
  fs.writeFileSync(OUT, JSON.stringify(out));
  say('wrote ' + path.basename(OUT) + ' (' + (fs.statSync(OUT).size / 1e6).toFixed(1) + ' MB): ' + n(N) + ' formulas, ' + nerr + ' TeX errors' +
      (out.glyphs != null ? ', ' + out.glyphs + ' distinct letter shapes in the shared cache' : '') +
      ', ' + Object.keys(unknown).length + ' kinds of text outside MathJax\'s fonts (' + out.unknownMissing.length + ' not yet measured)');
  say('done');
  process.exit(nerr ? 1 : 0);
}).catch(e => { say('ERROR: ' + (e && e.stack || e)); process.exit(5); });
