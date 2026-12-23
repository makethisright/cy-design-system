/* @ds-bundle: {"format":4,"namespace":"Cy","components":[{"name":"Button"},{"name":"Field"},{"name":"Tabs"},{"name":"Panel"},{"name":"Badge"},{"name":"Readout"},{"name":"Loader"},{"name":"GlyphLoader"},{"name":"GridLoader"},{"name":"Message"},{"name":"Thinking"},{"name":"ToolCall"},{"name":"CodeBlock"},{"name":"Composer"},{"name":"StatusBar"},{"name":"Menu"},{"name":"InputGroup"},{"name":"Checkbox"},{"name":"Select"},{"name":"ComboInput"},{"name":"Modal"},{"name":"AccentGround"},{"name":"RuleStack"},{"name":"Registration"},{"name":"TickStrip"},{"name":"SequenceLog"},{"name":"Slug"},{"name":"Prose"},{"name":"Heading"},{"name":"PageHead"},{"name":"Notice"},{"name":"Table"},{"name":"ParamList"},{"name":"Figure"},{"name":"Sidenote"},{"name":"Pager"},{"name":"NavTree"},{"name":"PageToc"},{"name":"EdgeRail"},{"name":"SiteFoot"},{"name":"TextMark"},{"name":"Icon"},{"name":"Toggle"},{"name":"RadioGroup"},{"name":"Meter"},{"name":"SlotGrid"},{"name":"Stepper"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  function pick(props, omit) { var o = {}; for (var k in props) if (omit.indexOf(k) < 0) o[k] = props[k]; return o; }

  function Button(props) {
    var variant = props.variant || 'secondary';
    var rest = pick(props, ['variant', 'size', 'code', 'children', 'className', 'type']);
    return h('button', Object.assign({
      type: props.type || 'button',
      className: cx('cy-btn', variant !== 'secondary' && 'cy-btn--' + variant, props.size && props.size !== 'm' && 'cy-btn--' + props.size, props.className)
    }, rest),
      props.code ? h('span', { className: 'cy-btn__code' }, props.code) : null,
      h('span', null, props.children));
  }

  var fieldSeq = 0;
  function Field(props) {
    var idRef = React.useRef(null);
    if (!idRef.current) idRef.current = props.id || 'cy-field-' + (++fieldSeq);
    var id = idRef.current;
    var hintId = id + '-hint';
    var hasHint = props.error || props.hint;
    var rest = pick(props, ['label', 'code', 'hint', 'error', 'id', 'className', 'multiline']);
    return h('div', { className: cx('cy-field', props.error && 'cy-field--error', props.className) },
      h('label', { className: 'cy-field__label', htmlFor: id },
        h('span', null, props.label),
        props.code ? h('span', null, props.code) : null),
      h(props.multiline ? 'textarea' : 'input', Object.assign({
        id: id, className: 'cy-field__input', rows: props.multiline ? (props.rows || 4) : undefined,
        'aria-invalid': props.error ? 'true' : undefined,
        'aria-describedby': hasHint ? hintId : undefined
      }, rest)),
      hasHint ? h('div', { id: hintId, className: 'cy-field__hint' },
        props.error ? h('span', { className: 'cy-field__flag' }, 'ALERT /') : null,
        props.error || props.hint) : null);
  }

  function Tabs(props) {
    var items = props.items || [];
    var controlled = props.value !== undefined;
    var st = React.useState(props.defaultValue !== undefined ? props.defaultValue : (items[0] && items[0].value));
    var value = controlled ? props.value : st[0];
    var refs = React.useRef([]);
    function select(v, i) {
      if (!controlled) st[1](v);
      if (props.onChange) props.onChange(v);
      if (i !== undefined && refs.current[i]) refs.current[i].focus();
    }
    function onKey(e, i) {
      var n = items.length, j = null;
      if (e.key === 'ArrowRight') j = (i + 1) % n;
      if (e.key === 'ArrowLeft') j = (i - 1 + n) % n;
      if (e.key === 'Home') j = 0;
      if (e.key === 'End') j = n - 1;
      if (j !== null) { e.preventDefault(); select(items[j].value, j); }
    }
    return h('div', { className: cx('cy-tabs', props.className), role: 'tablist', 'aria-label': props.label },
      items.map(function (it, i) {
        var on = it.value === value;
        return h('button', {
          key: it.value, type: 'button', role: 'tab', className: 'cy-tab',
          'aria-selected': on ? 'true' : 'false', tabIndex: on ? 0 : -1,
          ref: function (el) { refs.current[i] = el; },
          onClick: function () { select(it.value); },
          onKeyDown: function (e) { onKey(e, i); }
        },
          props.indexed === false ? null : h('span', { className: 'cy-tab__index' }, String(i + 1).padStart(2, '0')),
          h('span', null, it.label));
      }));
  }

  var PANEL_TONE_WORD = { neutral: null, accent: 'OK', info: 'INFO', caution: 'CAUTION', alert: 'ALERT' };
  function Panel(props) {
    if (props.bar || props.tone) {
      var tone = props.tone || 'neutral';
      var statusWord = props.status !== undefined ? props.status : (PANEL_TONE_WORD[tone] || (!props.code ? 'STATUS' : null));
      return h('section', { className: cx('cy-panel', 'cy-panel--bar', tone !== 'neutral' && 'cy-panel--' + tone, props.active && 'cy-panel--active', props.className) },
        h('header', { className: 'cy-panel__bar' },
          statusWord ? h('span', { className: 'cy-panel__bar-word' }, statusWord) : null,
          props.code ? h('span', { className: 'cy-panel__bar-code' }, props.code) : null,
          props.onClose ? h('button', { type: 'button', className: 'cy-panel__close', 'aria-label': 'Close', onClick: props.onClose }, '×') : null),
        h('div', { className: 'cy-panel__content' },
          props.title ? h('h3', { className: 'cy-panel__title' }, props.title) : null,
          h('div', { className: 'cy-panel__body' }, props.children),
          props.footer ? h('div', { className: 'cy-panel__foot' }, props.footer) : null));
    }
    return h('section', { className: cx('cy-panel', props.bracketed && 'cy-panel--bracketed', props.active && 'cy-panel--active', props.className) },
      (props.title || props.code) ? h('header', { className: 'cy-panel__head' },
        props.title ? h('h3', { className: 'cy-panel__title' }, props.title) : h('span'),
        props.code ? h('span', { className: 'cy-panel__code' }, props.code) : null) : null,
      h('div', { className: 'cy-panel__body' }, props.children));
  }

  var BADGE_WORD = { accent: null, alert: 'ALERT', caution: 'CAUTION', info: 'INFO', neutral: null };
  function Badge(props) {
    var tone = props.tone || 'neutral';
    return h('span', { className: cx('cy-badge', tone !== 'neutral' && 'cy-badge--' + tone, props.className) },
      props.dot ? h('span', { className: 'cy-badge__dot', 'aria-hidden': 'true' }) : null,
      props.children || BADGE_WORD[tone]);
  }

  function Readout(props) {
    var d = props.delta;
    var dir = d && (String(d).charAt(0) === '-' ? 'down' : 'up');
    return h('div', { className: cx('cy-readout', props.className) },
      h('span', { className: 'cy-readout__label' }, props.label),
      h('span', { className: 'cy-readout__value' }, props.value,
        props.unit ? h('span', { className: 'cy-readout__unit' }, props.unit) : null),
      d ? h('span', { className: 'cy-readout__delta cy-readout__delta--' + dir }, (dir === 'up' ? '▲ ' : '▼ ') + String(d).replace(/^[-+]/, '')) : null);
  }

  function Loader(props) {
    var label = props.label === undefined ? 'Syncing' : props.label;
    return h('div', { className: cx('cy-loader', props.className), role: 'status', 'aria-live': 'polite' },
      h('span', { className: 'cy-loader__pills', 'aria-hidden': 'true' },
        h('span', { className: 'cy-loader__pill' }), h('span', { className: 'cy-loader__pill' }), h('span', { className: 'cy-loader__pill' })),
      label ? h('span', { className: 'cy-loader__label' }, label) : null);
  }

  /* ---------- GlyphLoader ---------- */
  var GL_MASKS = [
    [".................",".................",".................","........#........",".......#.#.......","........#........",".......#.#.......","......#.#.#......","....###.#.###....","......#.#.#......",".......#.#.......","........#........",".......#.#.......","........#........",".................",".................","................."],
    [".................","........#........",".......###.......","..#.....#.....#..","...#...#.#...#...","....#..###..#....",".....#..#..#.....","......#.#.#......","..###..###..###..","......#.#.#......",".....#..#..#.....","....#..#.#..#....",".......###.......","......#.#.#......",".....#..#..#.....",".......#.#.......","........#........"],
    ["#.......#.......#",".#.....###.....#.","..#.....#.....#..","..##...#.#...##..",".#..#..###..#..#.",".....#..#..#.....","#.....#.#.#.....#",".#.....###.....#.","..####.#.#.####..",".#.....###.....#.","#.....#.#.#.....#",".....#..#..#.....",".#..#..#.#..#..#.","..##...###...##..","..#..#.#.#.#..#..",".#..#...#...#..#.","#...............#"]];
  var GL = { n: 17, halo: 4, msPerCell: 130, rise: 130, decay: 370, ease: 1.6, lead: 500, ghostFade: 100, removeLag: 270, removeFade: 130, ghostHold: 400, ghostOut: 200, step: 2450, exitFade: 100, exitGone: 130, blank: 700, burstPairs: 9 };
  function glMask(rows) {
    var m = new Uint8Array(289);
    rows.forEach(function (r, y) { for (var x = 0; x < 17; x++) if (r.charAt(x) === '#') m[y * 17 + x] = 1; });
    return m;
  }
  function glRGB(ctx, v, fb) {
    ctx.fillStyle = fb; if (v) ctx.fillStyle = v;
    var s = ctx.fillStyle;
    if (s.charAt(0) === '#') return [parseInt(s.substr(1, 2), 16), parseInt(s.substr(3, 2), 16), parseInt(s.substr(5, 2), 16)];
    var p = s.match(/[\d.]+/g); return [+p[0], +p[1], +p[2]];
  }
  function glMix(a, b, t) {
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, a[3] + (b[3] - a[3]) * t];
  }
  function GlyphLoader(props) {
    var label = props.label === undefined ? 'Syncing' : props.label;
    var pitch = props.pitch || 6;
    var ref = React.useRef(null);
    var masksKey = JSON.stringify(props.masks || null);
    React.useEffect(function () {
      var cv = ref.current, ctx = cv.getContext('2d');
      var N = 17, C0 = 8, H = GL.halo, W = N + 2 * H;
      var masks = (props.masks || GL_MASKS).map(glMask), E = new Uint8Array(289);
      var R = new Float32Array(289);
      for (var i = 0; i < 289; i++) R[i] = Math.hypot(i % N - C0, (i / N | 0) - C0);
      var dpr = window.devicePixelRatio || 1;
      cv.width = cv.height = Math.round(W * pitch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var L, Y, G, OFF, cs = getComputedStyle(cv);
      function colors() {
        var l = glRGB(ctx, cs.getPropertyValue('--accent-text').trim(), '#8fb1ff'), y = glRGB(ctx, cs.getPropertyValue('--line-strong').trim(), '#7d8288'), g = glRGB(ctx, cs.getPropertyValue('--surface-raised').trim(), '#222427');
        L = l.concat(1); Y = y.concat(1); G = g.concat(1); OFF = g.concat(0);
      }
      var s = pitch * 0.84, o = (pitch - s) / 2;
      function cell(dx, dy, c) {
        if (c[3] <= 0.01) return;
        ctx.fillStyle = 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + c[3] + ')';
        ctx.fillRect((H + C0 + dx) * pitch + o, (H + C0 + dy) * pitch + o, s, s);
      }
      colors();
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        var still = masks[masks.length - 1];
        for (var k = 0; k < 289; k++) if (still[k]) cell(k % N - C0, (k / N | 0) - C0, Y);
        return;
      }
      var from = E, to = E, mT = 0, exitT = null, step = -1, start = null, spark = [], last = 0, raf;
      function flash(base, t, f) {
        if (t < f - GL.rise) return base;
        if (t < f) return glMix(base, L, (t - (f - GL.rise)) / GL.rise);
        var u = Math.min(1, (t - f) / GL.decay); return glMix(L, Y, 1 - Math.pow(1 - u, GL.ease));
      }
      function color(i, t) {
        var a = from[i], b = to[i], f = GL.lead + R[i] * GL.msPerCell;
        if (a && b) return flash(Y, t, f);
        if (b) { var g0 = f - GL.lead; return t < g0 ? OFF : flash(glMix(OFF, G, (t - g0) / GL.ghostFade), t, f); }
        if (a) {
          var r = f + GL.removeLag, hold = r + GL.removeFade + GL.ghostHold;
          return t < r ? Y : t < r + GL.removeFade ? glMix(Y, G, (t - r) / GL.removeFade) : t < hold ? G : glMix(G, OFF, (t - hold) / GL.ghostOut);
        }
        return OFF;
      }
      function morph(m, now) {
        from = exitT !== null ? E : to; to = m; mT = now; exitT = null; colors();
        if (!from.some(function (v) { return v; })) {
          spark = [];
          for (var n = 0; n < GL.burstPairs; n++) {
            var u = function (a, b) { return a + Math.random() * (b - a); };
            spark.push({ b: 1, th: u(-Math.PI / 2 + 0.25, Math.PI / 2 - 0.12), r0: u(8.5, 10), v: u(85, 120), end: u(11, 12), born: now + GL.lead - 150 + Math.random() * 150 });
          }
        }
      }
      function frame(now) {
        if (start === null) start = now;
        var k = Math.floor((now - start) / GL.step);
        if (k !== step) {
          step = k;
          if (k < masks.length) morph(masks[k], start + k * GL.step);
          else if (k === masks.length) exitT = start + k * GL.step;
        }
        if (now - start >= masks.length * GL.step + GL.blank) { start = now; step = -1; from = to = E; exitT = null; }
        var t = now - mT, dt = now - last; last = now;
        ctx.clearRect(0, 0, W * pitch, W * pitch);
        for (var i = 0; i < 289; i++) {
          var c = color(i, t);
          if (exitT !== null) { var e = now - exitT; if (c[3] > 0) c = e < GL.exitFade ? glMix(c, G, e / GL.exitFade) : e < GL.exitGone ? G : OFF; }
          cell(i % N - C0, (i / N | 0) - C0, c);
        }
        var front = (t - GL.lead) / GL.msPerCell;
        if (exitT === null && front > 0 && front < 11 && Math.random() < dt / 250) {
          var cand = [];
          for (var j = 0; j < 289; j++) if (!to[j] && !from[j] && j % N > C0 && Math.abs(R[j] - front) < 0.7) cand.push(j);
          if (cand.length) { var q = cand[Math.random() * cand.length | 0]; spark.push({ dx: q % N - C0, dy: (q / N | 0) - C0, t: now, l: 130 + Math.random() * 140 }); }
        }
        spark = spark.filter(function (p) { return p.b ? (now < p.born || p.r0 + (now - p.born) / p.v < p.end) : now - p.t < p.l; });
        if (exitT === null) spark.forEach(function (p) {
          var dx, dy, a;
          if (p.b) { if (now < p.born) return; var r = p.r0 + (now - p.born) / p.v; dx = Math.round(Math.cos(p.th) * r); dy = Math.round(Math.sin(p.th) * r); a = Math.min(1, 0.2 + 0.8 * (now - p.born) / 250); }
          else { dx = p.dx; dy = p.dy; a = 0.12; }
          var c = G.slice(0, 3).concat(a); cell(dx, dy, c); cell(-dx, dy, c);
        });
        raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);
      return function () { cancelAnimationFrame(raf); };
    }, [masksKey, pitch]);
    var size = (GL.n + 2 * GL.halo) * pitch;
    return h('div', { className: cx('cy-glyph', props.className), role: 'status', 'aria-live': 'polite' },
      label ? h('span', { className: 'cy-glyph__label' }, label) : null,
      h('canvas', { ref: ref, className: 'cy-glyph__canvas', 'aria-hidden': 'true', style: { width: size + 'px', height: size + 'px' } }));
  }

  /* ---------- GridLoader ---------- */
  var GR = { cells: 9, rise: 200, fade: 50, hold: 200, clear: 50, blank: 350, dim: 0.57 };
  function GridLoader(props) {
    var label = props.label === undefined ? 'Syncing' : props.label;
    var ref = React.useRef(null);
    React.useEffect(function () {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      var full = GR.cells * GR.rise;
      var total = full + GR.hold + (GR.cells - 1) * GR.clear + GR.blank;
      var running = [];
      function play(cell, pseudo, frames) {
        running.push(cell.animate(frames, { duration: total, iterations: Infinity, pseudoElement: pseudo }));
      }
      Array.prototype.forEach.call(ref.current.children, function (cell, k) {
        var start = k * GR.rise / total, land = (k + 1) * GR.rise / total, off = (full + GR.hold + k * GR.clear) / total;
        play(cell, null, [
          { offset: 0, opacity: 0, easing: 'step-end' }, { offset: start, opacity: 1, easing: 'step-end' },
          { offset: off, opacity: 0 }, { offset: 1, opacity: 0 }]);
        // The ghost shrinks as the fill's top edge passes over it, so the two never overlap.
        play(cell, '::before', [
          { offset: 0, transform: 'none' }, { offset: start + (land - start) / 3, transform: 'none' },
          { offset: land, transform: 'scaleY(0)' }, { offset: 1, transform: 'scaleY(0)' }]);
        play(cell, '::after', [
          { offset: 0, transform: 'scaleY(0)' }, { offset: start, transform: 'scaleY(0)' },
          { offset: land, transform: 'none' }, { offset: 1, transform: 'none' }]);
        play(cell, '::after', [
          { offset: 0, opacity: 0 }, { offset: start, opacity: 0 },
          { offset: start + GR.fade / total, opacity: GR.dim }, { offset: full / total, opacity: GR.dim },
          { offset: full / total, opacity: 1 }, { offset: 1, opacity: 1 }]);
      });
      return function () { running.forEach(function (a) { a.cancel(); }); };
    }, []);
    var cells = [];
    for (var i = 0; i < GR.cells; i++) cells.push(h('span', { key: i, className: 'cy-grid__cell' }));
    return h('div', { className: cx('cy-grid', props.className), role: 'status', 'aria-live': 'polite' },
      h('span', { ref: ref, className: 'cy-grid__cells', 'aria-hidden': 'true', style: { '--cell': (props.cell || 10) + 'px' } }, cells),
      label ? h('span', { className: 'cy-grid__label' }, label) : null);
  }

  /* ---------- Conversation ---------- */
  function Message(props) {
    var role = props.role || 'assistant';
    var name = props.name || (role === 'user' ? 'You' : 'Assistant');
    return h('article', { className: cx('cy-msg', 'cy-msg--' + role, props.className), 'aria-label': name + ' message' },
      h('header', { className: 'cy-msg__head' },
        h('span', { className: 'cy-msg__role' }, name),
        props.time ? h('time', null, props.time) : null,
        props.meta ? h('span', null, props.meta) : null),
      h('div', { className: 'cy-msg__body' }, props.children));
  }

  function Disclosure(cls, open, summary, body) {
    return h('details', { className: cx('cy-disc', cls), open: open || undefined },
      h('summary', null, h('span', { className: 'cy-disc__chev', 'aria-hidden': 'true' }), summary),
      body ? h('div', { className: 'cy-disc__body' }, body) : null);
  }
  function MiniPills() { return h('span', { className: 'cy-mini-pills', 'aria-hidden': 'true' }, h('span'), h('span'), h('span')); }

  function Thinking(props) {
    var live = !!props.streaming;
    return Disclosure(cx('cy-think', props.className), props.defaultOpen,
      [h('span', { key: 'l' }, live ? 'Thinking' : 'Thought'),
       live ? h(MiniPills, { key: 'p' }) : null,
       h('span', { key: 's', className: 'cy-disc__spacer' }),
       props.duration ? h('span', { key: 'd', className: 'cy-disc__meta' }, props.duration) : null],
      props.children);
  }

  var TOOL_WORD = { running: 'Running', ok: 'Done', error: 'Failed' };
  function ToolCall(props) {
    var status = props.status || 'ok';
    var fmt = function (v) { return typeof v === 'string' ? v : JSON.stringify(v, null, 2); };
    var body = (props.input !== undefined || props.output !== undefined) ? [
      props.input !== undefined ? h('div', { key: 'i' }, h('div', { className: 'cy-tool__section-label' }, 'Input'), h('pre', { className: 'cy-tool__pre' }, fmt(props.input))) : null,
      props.output !== undefined ? h('div', { key: 'o' }, h('div', { className: 'cy-tool__section-label' }, status === 'error' ? 'Error' : 'Output'), h('pre', { className: 'cy-tool__pre' }, fmt(props.output))) : null
    ] : null;
    return Disclosure(cx('cy-tool', status === 'error' && 'cy-tool--error', props.className), props.defaultOpen,
      [h('span', { key: 'n', className: 'cy-tool__name' }, props.name),
       props.summary ? h('span', { key: 's', className: 'cy-tool__summary' }, props.summary) : null,
       h('span', { key: 'sp', className: 'cy-disc__spacer' }),
       props.duration && status !== 'running' ? h('span', { key: 'd', className: 'cy-disc__meta' }, props.duration) : null,
       h('span', { key: 'st', className: 'cy-tool__status cy-tool__status--' + status },
         status === 'running' ? h(MiniPills) : null, TOOL_WORD[status])],
      body);
  }

  var KW = 'const|let|var|function|return|if|else|for|while|import|from|export|default|class|new|await|async|try|catch|throw|def|in|not|and|or|None|True|False|null|true|false|undefined|self|with|as|pass|lambda|yield|type|interface|fn|pub|use|mut|impl|struct|enum|match|func|package';
  var TOKEN_RE = new RegExp('(\\/\\/[^\\n]*|#[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)|("(?:[^"\\\\\\n]|\\\\.)*"|\'(?:[^\'\\\\\\n]|\\\\.)*\'|`(?:[^`\\\\]|\\\\.)*`)|\\b(\\d[\\d_]*(?:\\.\\d+)?)\\b|\\b(' + KW + ')\\b', 'g');
  function highlight(line, lang) {
    if (lang === 'text' || lang === 'plain') return line;
    var out = [], last = 0, m, i = 0;
    TOKEN_RE.lastIndex = 0;
    while ((m = TOKEN_RE.exec(line))) {
      if (m[1] && m[1].charAt(0) === '#' && !/^(py|python|sh|bash|shell|yaml|yml|toml|rb|ruby)$/.test(lang || '')) { continue; }
      if (m.index > last) out.push(line.slice(last, m.index));
      var cls = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'n' : 'k';
      out.push(h('span', { key: i++, className: 'cy-tok-' + cls }, m[0]));
      last = m.index + m[0].length;
    }
    if (last < line.length) out.push(line.slice(last));
    return out;
  }
  function CodeBlock(props) {
    var code = String(props.code || '').replace(/\n$/, '');
    var lines = code.split('\n');
    var hl = props.highlightLines || [];
    var st = React.useState(false), copied = st[0], setCopied = st[1];
    function copy() {
      var done = function () { setCopied(true); setTimeout(function () { setCopied(false); }, 1200); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, function () {});
    }
    var numbered = props.lineNumbers === undefined ? lines.length > 3 : props.lineNumbers;
    return h('figure', { className: cx('cy-codeblock', numbered && 'cy-codeblock--numbered', props.className), style: { margin: 0 } },
      h('figcaption', { className: 'cy-codeblock__head' },
        h('span', { className: 'cy-codeblock__lang' }, props.language || 'text'),
        props.filename ? h('span', { className: 'cy-codeblock__file' }, props.filename) : null,
        props.copyable === false ? null : h('button', { type: 'button', className: 'cy-codeblock__copy', onClick: copy, 'data-copied': copied ? 'true' : 'false', 'aria-live': 'polite' }, copied ? 'Copied' : 'Copy')),
      h('pre', { className: 'cy-codeblock__pre' },
        h('code', null, lines.map(function (ln, i) {
          return h('span', { key: i, className: cx('cy-codeblock__line', hl.indexOf(i + 1) >= 0 && 'cy-codeblock__line--hl') }, highlight(ln, props.language));
        }))));
  }

  /* ---------- Inputs: Input, Addon, InputGroup ---------- */
  function Input(props) {
    return h('input', Object.assign({}, pick(props, ['className']), { className: cx('cy-input', props.className) }));
  }
  function Addon(props) { return h('span', { className: cx('cy-addon', props.className) }, props.children); }
  function InputGroup(props) {
    return h('div', { className: cx('cy-group', props.className), role: 'group', 'aria-label': props.label }, props.children);
  }

  /* ---------- Menu ---------- */
  function Menu(props) {
    var items = props.items || [];
    var st = React.useState(!!props.defaultOpen), open = st[0], setOpen = st[1];
    var root = React.useRef(null), itemRefs = React.useRef([]);
    var focusables = function () { return items.map(function (it, i) { return it.divider || it.disabled ? -1 : i; }).filter(function (i) { return i >= 0; }); };
    React.useEffect(function () {
      if (!open) return;
      function onDoc(e) { if (root.current && !root.current.contains(e.target)) setOpen(false); }
      document.addEventListener('mousedown', onDoc);
      return function () { document.removeEventListener('mousedown', onDoc); };
    }, [open]);
    function focusAt(i) { var el = itemRefs.current[i]; if (el) el.focus(); }
    function choose(it) {
      if (it.disabled) return;
      if (props.onSelect) props.onSelect(it.value);
      setOpen(false);
      var t = root.current && root.current.querySelector('button'); if (t) t.focus();
    }
    function onTriggerKey(e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setOpen(true); var f = focusables(); setTimeout(function () { focusAt(e.key === 'ArrowDown' ? f[0] : f[f.length - 1]); }, 0); }
    }
    function onListKey(e) {
      var f = focusables(), cur = itemRefs.current.indexOf(document.activeElement), pos = f.indexOf(cur);
      if (e.key === 'ArrowDown') { e.preventDefault(); focusAt(f[(pos + 1) % f.length]); }
      if (e.key === 'ArrowUp') { e.preventDefault(); focusAt(f[(pos - 1 + f.length) % f.length]); }
      if (e.key === 'Home') { e.preventDefault(); focusAt(f[0]); }
      if (e.key === 'End') { e.preventDefault(); focusAt(f[f.length - 1]); }
      if (e.key === 'Escape' || e.key === 'Tab') { setOpen(false); if (e.key === 'Escape') { var t = root.current.querySelector('button'); if (t) t.focus(); } }
    }
    var selected = items.filter(function (it) { return it.value === props.value; })[0];
    var label = props.label !== undefined ? props.label : (selected ? selected.label : '');
    return h('div', { ref: root, className: cx('cy-menu', props.placement === 'top' && 'cy-menu--up', props.align === 'right' && 'cy-menu--right', props.className) },
      h(Button, { variant: props.variant || 'secondary', size: props.size, code: props.code, 'aria-haspopup': 'menu', 'aria-expanded': open ? 'true' : 'false',
        onClick: function () { setOpen(!open); }, onKeyDown: onTriggerKey },
        h('span', { style: { display: 'inline-flex', alignItems: 'center' } }, label, h('span', { className: 'cy-menu__chev', 'aria-hidden': 'true' }))),
      open ? h('ul', { className: 'cy-menu__list', role: 'menu', onKeyDown: onListKey },
        items.map(function (it, i) {
          if (it.divider) return h('li', { key: 'd' + i, role: 'separator', className: 'cy-menu__sep' });
          var checkable = props.value !== undefined;
          return h('li', { key: it.value, role: checkable ? 'menuitemradio' : 'menuitem', tabIndex: -1,
            'aria-checked': checkable ? (it.value === props.value ? 'true' : 'false') : undefined,
            'aria-disabled': it.disabled ? 'true' : undefined,
            ref: function (el) { itemRefs.current[i] = el; },
            className: cx('cy-menu__item', it.danger && 'cy-menu__item--danger'),
            onClick: function () { choose(it); },
            onKeyDown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(it); } } },
            checkable ? h('span', { className: 'cy-menu__check', 'aria-hidden': 'true' }, it.value === props.value ? '■' : '') : null,
            h('span', { className: 'cy-menu__label' }, it.label),
            it.code ? h('span', { className: 'cy-menu__code' }, it.code) : null);
        })) : null);
  }

  /* ---------- StatusBar + Metric ---------- */
  function Metric(props) {
    var pct = props.percent;
    return h('span', { className: cx('cy-metric', props.tone && 'cy-metric--' + props.tone, props.className) },
      h('span', null, props.label),
      pct !== undefined ? h('span', { className: 'cy-metric__bar', role: 'meter', 'aria-valuenow': pct, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': props.label },
        h('span', { style: { width: Math.max(0, Math.min(100, pct)) + '%' } })) : null,
      h('span', { className: 'cy-metric__value' }, props.value));
  }
  function StatusBar(props) {
    var left = props.left || [], right = props.right || [];
    var bar = React.useRef(null), rightRef = React.useRef(null), moreRef = React.useRef(null);
    var segRefs = React.useRef([]), widths = React.useRef([]);
    var vs = React.useState(left.length), visible = vs[0], setVisible = vs[1];
    var os = React.useState(false), open = os[0], setOpen = os[1];
    var MORE_W = 56;
    var fit = React.useCallback(function () {
      var el = bar.current; if (!el) return;
      for (var i = 0; i < left.length; i++) { var sEl = segRefs.current[i]; if (sEl && sEl.offsetParent !== null) widths.current[i] = sEl.offsetWidth; }
      var avail = el.clientWidth - (rightRef.current ? rightRef.current.offsetWidth : 0);
      var total = 0, n = 0;
      for (var j = 0; j < left.length; j++) total += widths.current[j] || 0;
      if (total <= avail) n = left.length;
      else {
        var used = 0;
        for (var k = 0; k < left.length; k++) { var w = widths.current[k] || 0; if (used + w > avail - MORE_W) break; used += w; n++; }
      }
      setVisible(function (prev) { return prev === n ? prev : n; });
    }, [left.length]);
    React.useLayoutEffect(function () { fit(); });
    React.useEffect(function () {
      if (typeof ResizeObserver === 'undefined' || !bar.current) return;
      var ro = new ResizeObserver(function () { fit(); });
      ro.observe(bar.current);
      return function () { ro.disconnect(); };
    }, [fit]);
    React.useEffect(function () { if (visible >= left.length) setOpen(false); }, [visible, left.length]);
    React.useEffect(function () {
      if (!open) return;
      function onDoc(e) { if (moreRef.current && !moreRef.current.contains(e.target)) setOpen(false); }
      function onKey(e) { if (e.key === 'Escape') setOpen(false); }
      document.addEventListener('mousedown', onDoc); document.addEventListener('keydown', onKey);
      return function () { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
    }, [open]);
    var hidden = left.length - visible;
    return h('div', { ref: bar, className: cx('cy-status', props.overflowPlacement === 'bottom' && 'cy-status--menu-down', props.className), role: 'status', 'aria-label': props.label || 'Status' },
      h('div', { className: 'cy-status__side cy-status__side--left' },
        left.map(function (n, i) {
          return h('div', { key: i, ref: function (el) { segRefs.current[i] = el; }, className: 'cy-status__seg', hidden: i >= visible ? true : undefined }, n);
        }),
        hidden > 0 ? h('div', { ref: moreRef, className: 'cy-status__seg cy-status__more' },
          h(Button, { size: 'xs', variant: 'ghost', 'aria-expanded': open ? 'true' : 'false', 'aria-label': hidden + ' more status items', onClick: function () { setOpen(!open); } }, '+' + hidden),
          open ? h('div', { className: 'cy-status__overflow', role: 'group', 'aria-label': 'More status' },
            left.slice(visible).map(function (n, i) { return h('div', { key: i, className: 'cy-status__overflow-row' }, n); })) : null) : null),
      h('div', { ref: rightRef, className: 'cy-status__side cy-status__side--right' },
        right.map(function (n, i) { return h('div', { key: i, className: 'cy-status__seg' }, n); })));
  }

  /* ---------- Composer ---------- */
  function Composer(props) {
    var controlled = props.value !== undefined;
    var st = React.useState(props.defaultValue || ''), inner = st[0], setInner = st[1];
    var value = controlled ? props.value : inner;
    var ta = React.useRef(null);
    React.useLayoutEffect(function () {
      var el = ta.current; if (!el) return;
      el.style.height = 'auto'; el.style.height = el.scrollHeight + 'px';
    }, [value]);
    function set(v) { if (!controlled) setInner(v); if (props.onChange) props.onChange(v); }
    var over = props.maxLength && value.length > props.maxLength;
    var canSend = value.trim().length > 0 && !over && !props.disabled;
    function submit() { if (!canSend || props.busy) return; if (props.onSubmit) props.onSubmit(value); if (!controlled) setInner(''); }
    return h('div', { className: cx('cy-composer', props.className) },
      h('textarea', { ref: ta, className: 'cy-composer__ta', rows: 2, value: value, placeholder: props.placeholder || 'Message',
        'aria-label': props.label || 'Message', disabled: props.disabled,
        onChange: function (e) { set(e.target.value); },
        onKeyDown: function (e) { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); submit(); } } }),
      h('div', { className: 'cy-composer__bar' },
        props.tools,
        h('span', { className: 'cy-composer__hint' },
          props.maxLength ? h('span', { className: cx('cy-composer__count', over && 'cy-composer__count--over') }, value.length + '/' + props.maxLength) : '⏎ Send · ⇧⏎ Newline'),
        props.busy
          ? h(Button, { size: 's', onClick: props.onStop }, 'Stop')
          : h(Button, { variant: 'primary', size: 's', onClick: submit, disabled: !canSend }, props.submitLabel || 'Send')));
  }

  /* ---------- Checkbox ---------- */
  function Checkbox(props) {
    var ref = React.useRef(null);
    React.useEffect(function () { if (ref.current) ref.current.indeterminate = !!props.indeterminate; }, [props.indeterminate]);
    var rest = pick(props, ['label', 'hint', 'indeterminate', 'className', 'onChange', 'checked', 'defaultChecked']);
    return h('label', { className: cx('cy-check', props.disabled && 'cy-check--disabled', props.className) },
      h('input', Object.assign({ ref: ref, type: 'checkbox', className: 'cy-check__input',
        checked: props.checked, defaultChecked: props.defaultChecked,
        onChange: function (e) { if (props.onChange) props.onChange(e.target.checked, e); } }, rest)),
      h('span', { className: 'cy-check__box', 'aria-hidden': 'true' }),
      (props.label || props.hint) ? h('span', { className: 'cy-check__text' },
        props.label ? h('span', { className: 'cy-check__label' }, props.label) : null,
        props.hint ? h('span', { className: 'cy-check__hint' }, props.hint) : null) : null);
  }

  /* ---------- Select (listbox dropdown) ---------- */
  var selSeq = 0;
  function Select(props) {
    var options = props.options || [];
    var idRef = React.useRef(null); if (!idRef.current) idRef.current = props.id || 'cy-select-' + (++selSeq);
    var id = idRef.current;
    var controlled = props.value !== undefined;
    var vs = React.useState(props.defaultValue), inner = vs[0], setInner = vs[1];
    var value = controlled ? props.value : inner;
    var os = React.useState(false), open = os[0], setOpen = os[1];
    var as = React.useState(-1), active = as[0], setActive = as[1];
    var root = React.useRef(null), btn = React.useRef(null), list = React.useRef(null), typed = React.useRef({ s: '', t: 0 });
    var enabled = options.map(function (o, i) { return o.disabled ? -1 : i; }).filter(function (i) { return i >= 0; });
    var selIdx = -1; options.forEach(function (o, i) { if (o.value === value) selIdx = i; });
    var selected = options[selIdx];
    React.useEffect(function () {
      if (!open) return;
      function onDoc(e) { if (root.current && !root.current.contains(e.target)) setOpen(false); }
      document.addEventListener('mousedown', onDoc);
      return function () { document.removeEventListener('mousedown', onDoc); };
    }, [open]);
    React.useEffect(function () {
      if (!open || active < 0 || !list.current) return;
      var el = list.current.children[active]; if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
    }, [open, active]);
    function openList(at) { setOpen(true); setActive(at !== undefined ? at : (selIdx >= 0 ? selIdx : enabled[0])); }
    function commit(i) {
      var o = options[i]; if (!o || o.disabled) return;
      if (!controlled) setInner(o.value);
      if (props.onChange) props.onChange(o.value);
      setOpen(false); if (btn.current) btn.current.focus();
    }
    function move(d) { var p = enabled.indexOf(active); var n = enabled[(p + d + enabled.length) % enabled.length]; setActive(n); }
    function onKey(e) {
      if (props.disabled) return;
      var k = e.key;
      if (!open) {
        if (k === 'ArrowDown' || k === 'ArrowUp' || k === 'Enter' || k === ' ') { e.preventDefault(); openList(); }
        return;
      }
      if (k === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (k === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (k === 'Home') { e.preventDefault(); setActive(enabled[0]); }
      else if (k === 'End') { e.preventDefault(); setActive(enabled[enabled.length - 1]); }
      else if (k === 'Enter' || k === ' ') { e.preventDefault(); commit(active); }
      else if (k === 'Escape') { e.preventDefault(); setOpen(false); }
      else if (k === 'Tab') { setOpen(false); }
      else if (k.length === 1) {
        var now = Date.now(), t = typed.current; t.s = (now - t.t < 600 ? t.s : '') + k.toLowerCase(); t.t = now;
        for (var j = 0; j < enabled.length; j++) { var o = options[enabled[j]]; if (String(o.label).toLowerCase().indexOf(t.s) === 0) { setActive(enabled[j]); break; } }
      }
    }
    var labelId = id + '-label', hintId = id + '-hint';
    var trigger = h('div', { ref: root, className: cx('cy-select', props.block !== false && 'cy-select--block', open && 'cy-select--open', props.placement === 'top' && 'cy-select--up', props.error && 'cy-select--error', !props.label && props.className) },
      h('button', { ref: btn, id: id, type: 'button', className: 'cy-select__trigger', disabled: props.disabled,
        role: 'combobox', 'aria-haspopup': 'listbox', 'aria-expanded': open ? 'true' : 'false', 'aria-controls': id + '-list',
        'aria-activedescendant': open && active >= 0 ? id + '-opt-' + active : undefined,
        'aria-labelledby': props.label ? labelId + ' ' + id : undefined, 'aria-label': props.label ? undefined : props['aria-label'],
        'aria-describedby': (props.hint || props.error) ? hintId : undefined, 'aria-invalid': props.error ? 'true' : undefined,
        onClick: function () { if (open) setOpen(false); else openList(); }, onKeyDown: onKey },
        h('span', { className: cx('cy-select__value', !selected && 'cy-select__value--placeholder') }, selected ? selected.label : (props.placeholder || 'Select')),
        selected && selected.code ? h('span', { className: 'cy-select__code' }, selected.code) : null,
        h('span', { className: 'cy-select__chev', 'aria-hidden': 'true' })),
      open ? h('ul', { ref: list, id: id + '-list', role: 'listbox', className: 'cy-select__list', tabIndex: -1 },
        options.map(function (o, i) {
          return h('li', { key: o.value, id: id + '-opt-' + i, role: 'option', 'aria-selected': o.value === value ? 'true' : 'false', 'aria-disabled': o.disabled ? 'true' : undefined,
            className: cx('cy-select__opt', i === active && 'cy-select__opt--active'),
            onMouseEnter: function () { if (!o.disabled) setActive(i); },
            onMouseDown: function (e) { e.preventDefault(); },
            onClick: function () { commit(i); } },
            h('span', { className: 'cy-menu__check', 'aria-hidden': 'true' }, o.value === value ? '■' : ''),
            h('span', { className: 'cy-select__opt-label' }, o.label),
            o.code ? h('span', { className: 'cy-select__code' }, o.code) : null);
        })) : null);
    if (!props.label) return trigger;
    return h('div', { className: cx('cy-field', props.error && 'cy-field--error', props.className) },
      h('span', { id: labelId, className: 'cy-field__label' }, h('span', null, props.label), props.code ? h('span', null, props.code) : null),
      trigger,
      (props.hint || props.error) ? h('div', { id: hintId, className: 'cy-field__hint' },
        props.error ? h('span', { className: 'cy-field__flag' }, 'ALERT /') : null, props.error || props.hint) : null);
  }

  /* ---------- ComboInput: Select + Input (+ optional Checkbox, + optional action) ---------- */
  var comboSeq = 0;
  function ComboInput(props) {
    var idRef = React.useRef(null); if (!idRef.current) idRef.current = 'cy-combo-' + (++comboSeq);
    var id = idRef.current;
    var v = props.value || {};
    var ss = React.useState(props.defaultValue || {}), inner = ss[0], setInner = ss[1];
    var controlled = props.value !== undefined;
    var cur = controlled ? v : inner;
    function set(patch) {
      var next = Object.assign({}, cur, patch);
      if (!controlled) setInner(next);
      if (props.onChange) props.onChange(next);
    }
    return h('div', { className: cx('cy-combo', props.error && 'cy-field--error', props.className) },
      props.label ? h('label', { className: 'cy-field__label', htmlFor: id + '-text' }, h('span', null, props.label), props.code ? h('span', null, props.code) : null) : null,
      h('div', { className: 'cy-group', role: 'group', 'aria-label': props.label },
        h(Select, { options: props.options, value: cur.option, onChange: function (o) { set({ option: o }); }, block: false,
          'aria-label': props.selectLabel || 'Scope', placeholder: props.selectPlaceholder }),
        h('input', { id: id + '-text', className: 'cy-input', value: cur.text || '', placeholder: props.placeholder,
          'aria-invalid': props.error ? 'true' : undefined,
          onChange: function (e) { set({ text: e.target.value }); },
          onKeyDown: function (e) { if (e.key === 'Enter' && props.onSubmit) props.onSubmit(cur); } }),
        props.checkbox ? h('span', { className: 'cy-combo__flag' },
          h(Checkbox, { label: props.checkbox, checked: !!cur.checked, onChange: function (c) { set({ checked: c }); } })) : null,
        props.actionLabel ? h(Button, { variant: props.actionVariant || 'secondary', onClick: function () { if (props.onSubmit) props.onSubmit(cur); } }, props.actionLabel) : null),
      (props.hint || props.error) ? h('div', { className: 'cy-field__hint' },
        props.error ? h('span', { className: 'cy-field__flag' }, 'ALERT /') : null, props.error || props.hint) : null);
  }

  /* ---------- Modal ---------- */
  var modalSeq = 0;
  function Modal(props) {
    var idRef = React.useRef(null); if (!idRef.current) idRef.current = 'cy-modal-' + (++modalSeq);
    var id = idRef.current;
    var panel = React.useRef(null), prev = React.useRef(null);
    React.useEffect(function () {
      if (!props.open) return;
      prev.current = document.activeElement;
      var el = panel.current;
      var first = el && el.querySelector('[data-autofocus]') || el && el.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (first) first.focus(); else if (el) el.focus();
      var bodyOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden';
      function onKey(e) {
        if (e.key === 'Escape' && props.dismissible !== false) { e.stopPropagation(); if (props.onClose) props.onClose(); }
        if (e.key === 'Tab' && el) {
          var f = Array.prototype.filter.call(el.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'), function (n) { return !n.disabled && n.offsetParent !== null; });
          if (!f.length) return;
          var a = f[0], z = f[f.length - 1];
          if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
          else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
        }
      }
      document.addEventListener('keydown', onKey);
      return function () {
        document.removeEventListener('keydown', onKey); document.body.style.overflow = bodyOverflow;
        if (prev.current && prev.current.focus) prev.current.focus();
      };
    }, [props.open]);
    if (!props.open) return null;
    var node = h('div', { className: 'cy-modal-root' },
      h('div', { className: 'cy-modal__scrim', 'aria-hidden': 'true', onClick: function () { if (props.dismissible !== false && props.onClose) props.onClose(); } }),
      h('div', { ref: panel, role: props.tone === 'danger' ? 'alertdialog' : 'dialog', 'aria-modal': 'true', 'aria-labelledby': id + '-title', tabIndex: -1,
        className: cx('cy-modal', 'cy-modal--' + (props.size || 'm'), props.tone === 'danger' && 'cy-modal--danger', props.className) },
        props.marks !== false ? h('span', { className: 'cy-modal__marks', 'aria-hidden': 'true' }) : null,
        h('div', { className: 'cy-modal__head' },
          h('div', { className: 'cy-modal__titles' },
            props.code ? h('span', { className: 'cy-modal__code' }, props.code) : null,
            h('h2', { id: id + '-title', className: 'cy-modal__title' }, props.title)),
          props.dismissible !== false ? h('button', { type: 'button', className: 'cy-modal__close', 'aria-label': 'Close', onClick: props.onClose }) : null),
        h('div', { className: 'cy-modal__body' }, props.children),
        props.footer ? h('div', { className: 'cy-modal__foot' }, props.footer) : null));
    return (window.ReactDOM && ReactDOM.createPortal && props.portal !== false) ? ReactDOM.createPortal(node, document.body) : node;
  }

  /* ---------- Decoration ---------- */
  function AccentGround(props) {
    return h(props.as || 'div', { className: cx('cy-accent-ground', props.className), style: props.style }, props.children);
  }

  /* Stacked horizontal rules. With notch, the middle third of every bar drops by half a pitch. */
  function RuleStack(props) {
    var n = props.bars || 3, t = props.thickness || 8, g = props.gap === undefined ? 6 : props.gap;
    var notch = props.notch !== false, W = 300;
    var pitch = t + g, H = n * pitch - g + (notch ? Math.round(pitch / 2) : 0), rects = [];
    for (var i = 0; i < n; i++) {
      var y = i * pitch;
      if (notch) {
        rects.push(h('rect', { key: 'l' + i, x: 0, y: y, width: 100, height: t }));
        rects.push(h('rect', { key: 'm' + i, x: 100, y: y + Math.round(pitch / 2), width: 100, height: t }));
        rects.push(h('rect', { key: 'r' + i, x: 200, y: y, width: 100, height: t }));
      } else rects.push(h('rect', { key: i, x: 0, y: y, width: W, height: t }));
    }
    return h('svg', { className: cx('cy-rulestack', props.className), viewBox: '0 0 ' + W + ' ' + H, height: H, preserveAspectRatio: 'none', 'aria-hidden': 'true' }, rects);
  }

  /* Wraps content with four plus-shaped registration marks at its corners. */
  function Registration(props) {
    return h('div', { className: cx('cy-reg', props.className), style: props.inset !== undefined ? { padding: props.inset } : undefined },
      ['tl', 'tr', 'bl', 'br'].map(function (k) { return h('span', { key: k, className: 'cy-reg__mark cy-reg__mark--' + k, 'aria-hidden': 'true' }); }),
      props.children);
  }

  /* Ruler strip: minor ticks every step, major every 5th, optional heavy blocks at given indexes. */
  function TickStrip(props) {
    var count = props.count || 60, step = 6, Hh = props.height || 24, heavy = props.heavy || [], rects = [];
    for (var i = 0; i < count; i++) {
      var major = i % 5 === 0, isHeavy = heavy.indexOf(i) >= 0;
      var hgt = isHeavy ? Hh : major ? Math.round(Hh * 0.75) : Math.round(Hh * 0.4);
      rects.push(h('rect', { key: i, x: i * step, y: Hh - hgt, width: isHeavy ? 4 : 2, height: hgt }));
    }
    return h('svg', { className: cx('cy-ticks', props.className), viewBox: '0 0 ' + (count * step) + ' ' + Hh, height: Hh, preserveAspectRatio: 'none', 'aria-hidden': 'true' }, rects);
  }

  var SEQ_WORD = { ok: 'OK', fail: 'FAIL', wait: '--' };
  function SequenceLog(props) {
    return h('div', { className: cx('cy-seq', props.className), role: 'log' },
      props.tag ? h('span', { className: 'cy-seq__tag' }, '[' + props.tag + ']') : null,
      h('ul', { className: 'cy-seq__list' }, (props.lines || []).map(function (ln, i) {
        var st = ln.status || 'ok';
        return h('li', { key: i, className: cx('cy-seq__row', ln.sub && 'cy-seq__row--sub') },
          h('span', { className: 'cy-seq__label' }, ln.label),
          ln.status === null ? null : h('span', { className: 'cy-seq__lead', 'aria-hidden': 'true' }),
          ln.status === null ? null : h('span', { className: 'cy-seq__status cy-seq__status--' + st }, ln.value || SEQ_WORD[st]));
      })),
      props.footer ? h('span', { className: 'cy-seq__foot' }, props.footer) : null);
  }

  function Slug(props) {
    var segs = props.segments || [];
    var parts = [];
    segs.forEach(function (s, i) { if (i) parts.push(h('span', { key: 's' + i, className: 'cy-slug__sep' }, ':')); parts.push(h('span', { key: i }, s)); });
    return h('div', { className: cx('cy-slug', props.className) },
      h('span', { className: 'cy-slug__code' }, parts),
      props.chips && props.chips.length ? h('span', { className: 'cy-slug__chips' }, props.chips.map(function (c, i) {
        var o = typeof c === 'string' ? { text: c } : c;
        return h('span', { key: i, className: cx('cy-slug__chip', o.solid && 'cy-slug__chip--solid') }, o.text);
      })) : null);
  }

  /* ---------- Reading ---------- */
  function Prose(props) {
    return h(props.as || 'div', Object.assign({}, pick(props, ['as', 'className']), { className: cx('cy-prose', props.className) }));
  }

  /* Goes directly inside Prose, which sets its type. */
  function Heading(props) {
    return h('h' + (props.level || 2), { id: props.id },
      props.id ? h('a', { className: 'cy-anchor', href: '#' + props.id, 'aria-label': 'Link to this section' }, '#') : null,
      props.children);
  }

  function PageHead(props) {
    var crumbs = props.crumbs || [], meta = props.meta || [];
    return h('header', { className: cx('cy-pagehead', props.size === 'article' && 'cy-pagehead--article', props.accent && 'cy-accent-ground', props.className) },
      crumbs.length ? h('ol', { className: 'cy-crumbs cy-mark' }, crumbs.map(function (c, i) {
        return h('li', { key: i }, c.href ? h('a', { href: c.href }, c.label) : c.label);
      })) : null,
      h('h1', null, props.title),
      props.lead ? h('p', { className: 'cy-pagehead__lead' }, props.lead) : null,
      meta.length ? h('dl', { className: 'cy-pagehead__meta cy-mark' }, meta.map(function (m) {
        return h('div', { key: m.label }, h('dt', null, m.label), h('dd', null, m.value));
      })) : null);
  }

  var NOTICE_WORD = { note: 'Note', info: 'Info', caution: 'Caution', alert: 'Alert', hazard: 'Hazard' };
  function Notice(props) {
    var tone = props.tone || 'note';
    return h('aside', { className: cx('cy-notice', tone !== 'note' && 'cy-notice--' + tone, props.className) },
      h('p', { className: 'cy-mark' }, props.label || NOTICE_WORD[tone]),
      h('div', { className: 'cy-notice__body' }, typeof props.children === 'string' ? h('p', null, props.children) : props.children));
  }

  function Table(props) {
    var cols = props.columns;
    return h('div', { className: cx('cy-tablewrap', props.className) },
      h('table', { className: 'cy-table', 'aria-label': props.label },
        h('thead', null, h('tr', null, cols.map(function (c) {
          return h('th', { key: c.key, scope: 'col', style: c.width ? { width: c.width } : undefined }, c.label);
        }))),
        h('tbody', null, props.rows.map(function (row, i) {
          return h('tr', { key: i }, cols.map(function (c, j) {
            return h(j ? 'td' : 'th', { key: c.key, scope: j ? undefined : 'row', className: c.code ? 'cy-table__code' : undefined }, row[c.key]);
          }));
        }))));
  }

  function ParamList(props) {
    return h('dl', { className: cx('cy-params', props.className) }, props.items.map(function (p) {
      var mark = p.required ? 'Required' : p.default !== undefined ? 'Default: ' + p.default : null;
      return h('div', { key: p.name },
        h('dt', null, p.name, p.type ? h('small', null, p.type) : null),
        h('dd', null, p.description, mark ? h('span', { className: 'cy-mark' }, mark) : null));
    }));
  }

  function Figure(props) {
    var t = props.treatment;
    var media = (t === 'duotone' || t === 'dither') ? h('div', { className: 'cy-figure__media' }, props.children) : props.children;
    return h('figure', { className: cx('cy-figure', (t === 'duotone' || t === 'dither') && 'cy-figure--duotone', t === 'dither' && 'cy-figure--dither', props.className) },
      h('div', { className: 'cy-figure__frame' }, media),
      props.caption ? h('figcaption', null, props.code ? h('span', { className: 'cy-mark' }, props.code) : null, h('span', null, props.caption)) : null);
  }

  /* The word joiner keeps the marker on the line of the word before it. */
  function Sidenote(props) {
    var id = props.id || 'note-' + props.n;
    return h(React.Fragment, null, '\u2060',
      h('a', { className: 'cy-noteref', href: '#' + id, 'aria-label': 'Note ' + props.n }, '[' + props.n + ']'),
      h('span', { className: 'cy-sidenote', id: id }, h('span', { className: 'cy-mark' }, 'Note ' + props.n), props.children));
  }

  function Pager(props) {
    function link(page, rel, word) {
      return page ? h('a', { href: page.href, rel: rel }, h('span', { className: 'cy-mark' }, word), h('strong', null, page.label)) : null;
    }
    return h('nav', { className: cx('cy-pager', props.className), 'aria-label': props.label || 'Previous and next page' },
      link(props.prev, 'prev', 'Previous'), link(props.next, 'next', 'Next'));
  }

  function NavTree(props) {
    return h('nav', { id: props.id, className: cx('cy-navtree', props.className), 'aria-label': props.label || 'Contents' },
      props.groups.map(function (g) {
        return h('div', { key: g.label }, h('p', { className: 'cy-mark' }, g.label),
          h('ul', null, g.items.map(function (it) {
            return h('li', { key: it.href }, h('a', { href: it.href, 'aria-current': it.href === props.current ? 'page' : undefined }, it.label));
          })));
      }));
  }

  function PageToc(props) {
    var label = props.label || 'On this page';
    return h('nav', { className: cx('cy-toc', props.className), 'aria-label': label },
      h('p', { className: 'cy-mark' }, label),
      h('ul', null, props.items.map(function (it) {
        return h('li', { key: it.href }, h('a', { href: it.href, className: it.sub ? 'cy-toc__sub' : undefined, 'aria-current': it.href === props.current ? 'true' : undefined }, it.label));
      })));
  }

  function ring(key) { return h('span', { key: key, className: 'cy-ring' }); }

  /* The bars spell the name, one row a letter: A is 00001, Z is 11010. The cells count up to index. */
  function EdgeRail(props) {
    var bars = [], cells = [], letters = props.name.toUpperCase().replace(/[^A-Z]/g, ''), rows = Math.ceil((props.count || 0) / 3);
    for (var i = 0; i < letters.length; i++)
      for (var bit = 0; bit < 5; bit++)
        if (letters.charCodeAt(i) - 64 & 16 >> bit) bars.push(h('rect', { key: i + '-' + bit, x: bit * 7, y: i * 20, width: 4, height: 20 }));
    for (var n = 0; n < props.count; n++) {
      var x = n % 3 * 12, y = Math.floor(n / 3) * 12;
      cells.push(n < props.index
        ? h('rect', { key: n, x: x, y: y, width: 8, height: 8 })
        : h('rect', { key: n, x: x + 0.5, y: y + 0.5, width: 7, height: 7, fill: 'none', stroke: 'currentColor' }));
    }
    function svg(H, content) { return h('svg', { width: 32, height: H, viewBox: '0 0 32 ' + H, fill: 'currentColor' }, content); }
    return h('div', { className: cx('cy-rail', props.className), 'aria-hidden': 'true' },
      ring(), h('span', { className: 'cy-rail__text' }, props.name),
      svg(letters.length * 20, bars), rows ? svg(rows * 12 - 4, cells) : null, ring());
  }

  function SiteFoot(props) {
    return h('footer', { className: cx('cy-foot', props.className), 'data-theme': 'dark' },
      [0, 1, 2, 3].map(ring),
      h('div', { className: 'cy-foot__mark' }, props.mark),
      h('div', { className: 'cy-foot__log' }, props.children));
  }

  /* Types the phrases through the character cells an SVG covers. Cells it only touches get lighter characters. */
  var TM_EDGE = ' .:;cox', TM_FULL = 0.8;
  function textMark(img, cols, letters) {
    /* A character is half as wide as it is tall. */
    var rows = Math.round(cols / 2 * img.height / img.width), S = 8, k = 0, out = '';
    var cv = document.createElement('canvas'), ctx = cv.getContext('2d', { willReadFrequently: true });
    cv.width = cols * S; cv.height = rows * S * 2;
    ctx.drawImage(img, 0, 0, cv.width, cv.height);
    var px = ctx.getImageData(0, 0, cv.width, cv.height).data;
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var sum = 0;
        for (var y = 0; y < S * 2; y++)
          for (var x = 0; x < S; x++) sum += px[((r * S * 2 + y) * cv.width + c * S + x) * 4 + 3];
        var cover = sum / (S * S * 2 * 255);
        out += cover > TM_FULL ? letters[k++ % letters.length] : TM_EDGE[Math.min(6, Math.floor(cover / TM_FULL * 7))];
      }
      out += '\n';
    }
    return out;
  }
  function TextMark(props) {
    var cols = props.columns || 52, letters = props.phrases.join('').toUpperCase().replace(/[^\p{L}\p{N}]/gu, '');
    var st = React.useState('');
    React.useEffect(function () {
      var img = new Image();
      img.onload = function () { st[1](textMark(img, cols, letters)); };
      img.src = props.src;
      return function () { img.onload = null; };
    }, [props.src, cols, letters]);
    return h('pre', { className: cx('cy-textmark', props.className), role: 'img', 'aria-label': props.label }, st[0]);
  }

  /* ---------- Icon ---------- */
  var ICON_PATHS = {
    'arrow-right': 'M4 12H19M13 6L19 12L13 18',
    'arrow-left': 'M20 12H5M11 6L5 12L11 18',
    'arrow-up': 'M12 20V5M6 11L12 5L18 11',
    'arrow-down': 'M12 4V19M6 13L12 19L18 13',
    'chevron-right': 'M9 6L15 12L9 18',
    'chevron-down': 'M6 9L12 15L18 9',
    'plus': 'M12 5V19M5 12H19',
    'close': 'M6 6L18 18M18 6L6 18',
    'check': 'M4 12L9 17L20 6',
    'search': 'M7 4H12L15 7V12L12 15H7L4 12V7ZM14 14L20 20',
    'copy': 'M8 8H18L20 10V20H10L8 18ZM4 16V4H16',
    'external': 'M11 5H5V19H19V13M14 4H20V10M20 4L11 13',
    'folder': 'M3 6H9L11 8H21V18L19 20H3Z',
    'grid': 'M4 4H10V10H4ZM14 4H20V10H14ZM4 14H10V20H4ZM14 14H20V20H14Z',
    'layers': 'M12 3L21 8L12 13L3 8ZM3 12L12 17L21 12M3 16L12 21L21 16',
    'lock': 'M7 11V7L9 5H15L17 7V11M5 11H19V19L17 21H7L5 19ZM12 15V17',
    'unlock': 'M8 11V7L10 5H15L17 7M5 11H19V19L17 21H7L5 19ZM12 15V17',
    'settings': 'M9 3H15L17 7L21 9V15L17 17L15 21H9L7 17L3 15V9L7 7ZM12 9L15 12L12 15L9 12Z',
    'eye': 'M2 12L7 6H17L22 12L17 18H7ZM10 10H14V14H10Z',
    'clock': 'M8 3H16L21 8V16L16 21H8L3 16V8ZM12 7V12L16 14',
    'shield': 'M4 4H20V12L12 21L4 12ZM12 8V14M9 11H15',
    'terminal': 'M3 5H21V17L19 19H3ZM7 10L10 12.5L7 15M12 15H16',
    'trash': 'M4 6H20M9 6V4H15V6M6 6L7 19L9 21H15L17 19L18 6M10 11V16M14 11V16',
    'alert': 'M12 3L22 20H2ZM12 9V14M12 17V17.5',
    'caution': 'M12 2L22 12L12 22L2 12ZM12 7V13M12 16V16.5',
    'info': 'M8 3H16L21 8V16L16 21H8L3 16V8ZM12 11V16.5M12 7.5V8',
    'crosshair': 'M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15M12 8V16M8 12H16'
  };
  var ICONS = Object.keys(ICON_PATHS);
  function Icon(props) {
    var d = ICON_PATHS[props.name] || '';
    var size = props.size || 16;
    var a11y = props.label ? { role: 'img', 'aria-label': props.label } : { 'aria-hidden': 'true' };
    return h('svg', Object.assign({
      className: cx('cy-icon', props.className),
      width: size, height: size, viewBox: '0 0 24 24',
      fill: 'none', stroke: 'currentColor', strokeWidth: 2,
      strokeLinecap: 'square', strokeLinejoin: 'miter'
    }, a11y), h('path', { d: d }));
  }

  /* ---------- Toggle ---------- */
  var toggleSeq = 0;
  function Toggle(props) {
    var idRef = React.useRef(null);
    if (!idRef.current) idRef.current = props.id || 'cy-toggle-' + (++toggleSeq);
    var id = idRef.current;
    var controlled = props.checked !== undefined;
    var st = React.useState(!!props.defaultChecked);
    var on = controlled ? !!props.checked : st[0];
    var word = on ? (props.onLabel || 'ON') : (props.offLabel || 'OFF');
    function flip(e) {
      if (props.disabled) return;
      var next = !on;
      if (!controlled) st[1](next);
      if (props.onChange) props.onChange(next, e);
    }
    if (props.compact) {
      return h('button', {
        id: id, type: 'button', role: 'switch',
        'aria-checked': on ? 'true' : 'false',
        'aria-describedby': props.hint ? id + '-hint' : undefined,
        disabled: props.disabled,
        onClick: flip,
        className: cx('cy-toggle', 'cy-toggle--compact', on && 'cy-toggle--on', props.disabled && 'cy-toggle--disabled', props.className)
      },
        h('span', { className: 'cy-toggle__tile-head' },
          h('span', { className: 'cy-toggle__tile-label' }, props.label),
          props.code ? h('span', { className: 'cy-toggle__code' }, props.code) : null),
        h('span', { className: 'cy-toggle__block', 'aria-hidden': 'true' }),
        h('span', { className: 'cy-toggle__state' }, word));
    }
    return h('div', { className: cx('cy-toggle', on && 'cy-toggle--on', props.disabled && 'cy-toggle--disabled', props.className) },
      h('div', { className: 'cy-toggle__row' },
        h('button', {
          id: id, type: 'button', role: 'switch',
          'aria-checked': on ? 'true' : 'false',
          'aria-labelledby': props.label ? id + '-label' : undefined,
          'aria-describedby': props.hint ? id + '-hint' : undefined,
          disabled: props.disabled,
          onClick: flip,
          className: 'cy-toggle__switch'
        }, h('span', { className: 'cy-toggle__thumb', 'aria-hidden': 'true' })),
        h('span', { className: 'cy-toggle__state', 'aria-hidden': 'true' }, word),
        props.label ? h('label', { id: id + '-label', htmlFor: id, className: 'cy-toggle__label' }, props.label) : null,
        props.code ? h('span', { className: 'cy-toggle__code' }, props.code) : null),
      props.hint ? h('span', { id: id + '-hint', className: 'cy-toggle__hint' }, props.hint) : null);
  }

  /* ---------- RadioGroup ---------- */
  var radioSeq = 0;
  function RadioGroup(props) {
    var idRef = React.useRef(null);
    if (!idRef.current) idRef.current = 'cy-radio-' + (++radioSeq);
    var name = props.name || idRef.current;
    var options = props.options || [];
    var controlled = props.value !== undefined;
    var st = React.useState(props.defaultValue);
    var value = controlled ? props.value : st[0];
    var variant = props.variant || 'list';
    var hintId = idRef.current + '-hint';
    return h('fieldset', {
      className: cx('cy-radio', variant === 'tiles' && 'cy-radio--tiles', props.error && 'cy-field--error', props.className),
      role: 'radiogroup',
      'aria-invalid': props.error ? 'true' : undefined,
      'aria-describedby': (props.hint || props.error) ? hintId : undefined,
      disabled: props.disabled
    },
      props.label ? h('legend', { className: 'cy-field__label' },
        h('span', null, props.label),
        props.code ? h('span', null, props.code) : null) : null,
      h('div', { className: 'cy-radio__opts' },
        options.map(function (o, i) {
          var checked = o.value === value;
          var dis = !!(props.disabled || o.disabled);
          return h('label', {
            key: o.value,
            className: cx('cy-radio__opt', checked && 'cy-radio__opt--checked', dis && 'cy-radio__opt--disabled')
          },
            h('input', {
              type: 'radio', name: name, value: o.value,
              checked: checked, disabled: dis,
              className: 'cy-radio__input',
              onChange: function () {
                if (dis) return;
                if (!controlled) st[1](o.value);
                if (props.onChange) props.onChange(o.value);
              }
            }),
            variant === 'tiles'
              ? h('span', { className: 'cy-radio__tile' },
                  h('span', { className: 'cy-radio__tile-head' },
                    h('span', { className: 'cy-radio__tile-label' }, o.label),
                    o.code ? h('span', { className: 'cy-radio__code' }, o.code) : null),
                  h('span', { className: 'cy-radio__tile-bar', 'aria-hidden': 'true' }),
                  o.hint ? h('span', { className: 'cy-radio__hint' }, o.hint) : null)
              : h(React.Fragment, null,
                  h('span', { className: 'cy-radio__box', 'aria-hidden': 'true' }),
                  h('span', { className: 'cy-radio__text' },
                    h('span', { className: 'cy-radio__line' },
                      h('span', { className: 'cy-radio__label' }, o.label),
                      o.code ? h('span', { className: 'cy-radio__code' }, o.code) : null),
                    o.hint ? h('span', { className: 'cy-radio__hint' }, o.hint) : null)));
        })),
      (props.hint || props.error) ? h('div', { id: hintId, className: 'cy-field__hint' },
        props.error ? h('span', { className: 'cy-field__flag' }, 'ALERT /') : null,
        props.error || props.hint) : null);
  }

  /* ---------- Meter ---------- */
  function Meter(props) {
    var max = props.max || 100;
    var tone = props.tone || 'neutral';
    var segs = props.segments;
    var vertical = props.orientation === 'vertical';
    var rawVal = segs ? segs.reduce(function (s, seg) { return s + (Number(seg.value) || 0); }, 0) : (Number(props.value) || 0);
    var val = Math.max(0, Math.min(max, rawVal));
    var pct = max > 0 ? (val / max) * 100 : 0;
    var text = props.display !== undefined ? props.display : String(Math.round(pct)) + '%';
    var meterAttrs = {
      role: 'meter',
      'aria-label': props.label,
      'aria-valuemin': 0,
      'aria-valuemax': max,
      'aria-valuenow': val,
      'aria-valuetext': text
    };
    if (vertical) {
      var ht = props.height || 120;
      return h('div', Object.assign({ className: cx('cy-meter', 'cy-meter--vertical', tone !== 'neutral' && 'cy-meter--' + tone, props.className) }, meterAttrs),
        h('div', { className: 'cy-meter__track', style: { height: ht + 'px' } },
          h('span', { className: 'cy-meter__fill', style: { height: pct + '%' } }),
          props.threshold !== undefined ? h('span', { className: 'cy-meter__threshold', style: { bottom: Math.max(0, Math.min(100, (props.threshold / max) * 100)) + '%' }, 'aria-hidden': 'true' }) : null),
        h('span', { className: 'cy-meter__value' }, text),
        props.label ? h('span', { className: 'cy-meter__label' }, props.label) : null);
    }
    return h('div', Object.assign({ className: cx('cy-meter', tone !== 'neutral' && 'cy-meter--' + tone, props.className) }, meterAttrs),
      (props.label || text) ? h('div', { className: 'cy-meter__head' },
        props.label ? h('span', { className: 'cy-meter__label' }, props.label) : h('span'),
        h('span', { className: 'cy-meter__value' }, text)) : null,
      segs
        ? h('div', { className: 'cy-meter__track cy-meter__track--segmented' },
            segs.map(function (seg, i) {
              var s = seg.series || ((i % 4) + 1);
              var w = max > 0 ? Math.max(0, (Number(seg.value) || 0) / max * 100) : 0;
              return h('span', { key: seg.label + i, className: 'cy-meter__seg', style: { width: w + '%', background: 'var(--chart-' + s + ')' } });
            }))
        : h('div', { className: 'cy-meter__track' },
            h('span', { className: 'cy-meter__fill', style: { width: pct + '%' } }),
            props.threshold !== undefined ? h('span', { className: 'cy-meter__threshold', style: { left: Math.max(0, Math.min(100, (props.threshold / max) * 100)) + '%' }, 'aria-hidden': 'true' }) : null),
      segs ? h('div', { className: 'cy-meter__legend' },
        segs.map(function (seg, i) {
          var s = seg.series || ((i % 4) + 1);
          return h('span', { key: seg.label + i, className: 'cy-meter__key' },
            h('span', { className: 'cy-meter__swatch', style: { background: 'var(--chart-' + s + ')' }, 'aria-hidden': 'true' }),
            h('span', null, seg.label),
            h('span', { className: 'cy-meter__key-val' }, String(seg.value)));
        })) : null);
  }

  /* ---------- SlotGrid + Slot ---------- */
  function Slot(props) {
    if (props.empty) {
      return h('div', { className: cx('cy-slot', 'cy-slot--empty', props.className), 'aria-hidden': 'true' },
        h('span', { className: 'cy-slot__plus' }));
    }
    var tone = props.tone || 'neutral';
    var interactive = typeof props.onClick === 'function';
    var tag = interactive ? 'button' : 'div';
    var extra = interactive ? { type: 'button', onClick: props.onClick, 'aria-pressed': props.selected ? 'true' : 'false' } : {};
    return h(tag, Object.assign({
      className: cx('cy-slot', tone !== 'neutral' && 'cy-slot--' + tone, props.selected && 'cy-slot--selected', interactive && 'cy-slot--interactive', props.className)
    }, extra),
      props.code ? h('span', { className: 'cy-slot__code' }, props.code) : null,
      h('span', { className: 'cy-slot__body' }, props.children),
      (props.label || props.count !== undefined) ? h('span', { className: 'cy-slot__foot' },
        props.label ? h('span', { className: 'cy-slot__label' }, props.label) : h('span'),
        props.count !== undefined ? h('span', { className: 'cy-slot__count' }, String(props.count)) : null) : null);
  }
  function SlotGrid(props) {
    var style = props.columns
      ? { gridTemplateColumns: 'repeat(' + props.columns + ', minmax(0, 1fr))' }
      : { gridTemplateColumns: 'repeat(auto-fill, minmax(' + (props.minWidth || 128) + 'px, 1fr))' };
    var blanks = [];
    for (var i = 0; i < (props.empty || 0); i++) blanks.push(h(Slot, { key: 'empty-' + i, empty: true }));
    return h('div', { className: cx('cy-slotgrid', props.className), style: style, role: props.label ? 'group' : undefined, 'aria-label': props.label },
      props.children,
      blanks);
  }

  /* ---------- Stepper ---------- */
  function Stepper(props) {
    var steps = props.steps || [];
    var hasActive = props.active !== undefined;
    return h('nav', { className: cx('cy-stepper-wrap', props.className), 'aria-label': props.label || 'Progress' },
      h('ol', { className: 'cy-stepper' },
        steps.map(function (st, i) {
          var status = st.status || (hasActive ? (i < props.active ? 'done' : i === props.active ? 'active' : 'pending') : 'pending');
          var code = st.code || String(i + 1).padStart(2, '0');
          var interactive = typeof props.onSelect === 'function';
          var head = h('span', { className: 'cy-stepper__node' }, code);
          var text = h('span', { className: 'cy-stepper__text' },
            h('span', { className: 'cy-stepper__label' }, st.label),
            st.meta ? h('span', { className: 'cy-stepper__meta' }, st.meta) : null);
          return h('li', {
            key: st.id || code + '-' + i,
            className: cx('cy-stepper__step', 'cy-stepper__step--' + status),
            'aria-current': status === 'active' ? 'step' : undefined
          },
            i > 0 ? h('span', { className: cx('cy-stepper__rail', (status === 'done' || status === 'active') && 'cy-stepper__rail--done'), 'aria-hidden': 'true' }) : null,
            interactive
              ? h('button', { type: 'button', className: 'cy-stepper__btn', onClick: function () { props.onSelect(i); } }, head, text)
              : h('span', { className: 'cy-stepper__inner' }, head, text));
        })));
  }

  window.Cy = { Button: Button, Field: Field, Tabs: Tabs, Panel: Panel, Badge: Badge, Readout: Readout, Loader: Loader, GlyphLoader: GlyphLoader, GridLoader: GridLoader, Message: Message, Thinking: Thinking, ToolCall: ToolCall, CodeBlock: CodeBlock, Composer: Composer, StatusBar: StatusBar, Metric: Metric, Menu: Menu, InputGroup: InputGroup, Input: Input, Addon: Addon, Checkbox: Checkbox, Select: Select, ComboInput: ComboInput, Modal: Modal, AccentGround: AccentGround, RuleStack: RuleStack, Registration: Registration, TickStrip: TickStrip, SequenceLog: SequenceLog, Slug: Slug, Prose: Prose, Heading: Heading, PageHead: PageHead, Notice: Notice, Table: Table, ParamList: ParamList, Figure: Figure, Sidenote: Sidenote, Pager: Pager, NavTree: NavTree, PageToc: PageToc, EdgeRail: EdgeRail, SiteFoot: SiteFoot, TextMark: TextMark, Icon: Icon, ICONS: ICONS, Toggle: Toggle, RadioGroup: RadioGroup, Meter: Meter, SlotGrid: SlotGrid, Slot: Slot, Stepper: Stepper };
})();
