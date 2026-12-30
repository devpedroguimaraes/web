/* Decorative streams. All snippets are plain text, never executed. */
(() => {
  'use strict';
  if (document.querySelector('.code-background')) return;

  // Exemplos independentes, exibidos apenas como texto.
  const compact = [
    [
      "/* CSS */",
      ".mosaic {",
      "  display: grid;",
      "  gap: 1rem;",
      "  padding: 2rem;",
      "  grid-auto-rows: 8em;",
      "}",
      "",
      ".tile {",
      "  aspect-ratio: 1;",
      "  border-radius: 50%;",
      "  background: coral;",
      "}",
      "",
      ".tile:nth-child(odd) {",
      "  transform: scale(.8);",
      "  opacity: .65;",
      "}",
      "",
      ".ring {",
      "  outline: 2px dotted;",
      "  outline-offset: 4px;",
      "}",
      ""
    ],
    [
      "// JavaScript",
      "const rolls = [4, 2, 6];",
      "",
      "function double(n) {",
      "  return n * 2;",
      "}",
      "",
      "const scores = rolls",
      "  .map(double)",
      "  .filter(n => n > 5);",
      "",
      "const total = scores",
      "  .reduce((a, b) =>",
      "    a + b, 0);",
      "",
      "const best = Math.max(",
      "  ...scores",
      ");",
      "",
      "console.log(total);",
      "console.log(best);",
      ""
    ],
    [
      "-- SQL",
      "SELECT color,",
      "       COUNT(*) AS n",
      "FROM marbles",
      "GROUP BY color",
      "ORDER BY n DESC;",
      "",
      "SELECT shape,",
      "       AVG(weight)",
      "FROM marbles",
      "WHERE weight > 0",
      "GROUP BY shape;",
      "",
      "SELECT DISTINCT size",
      "FROM marbles",
      "WHERE color = 'red'",
      "ORDER BY size;",
      "",
      "SELECT MAX(weight)",
      "FROM marbles",
      "WHERE size = 'S';",
      ""
    ],
    [
      "<!-- HTML -->",
      "<article>",
      "  <h2>Planetas</h2>",
      "  <ol>",
      "    <li>Mercúrio</li>",
      "    <li>Vênus</li>",
      "    <li>Terra</li>",
      "    <li>Marte</li>",
      "  </ol>",
      "</article>",
      "",
      "<details>",
      "  <summary>",
      "    Satélites",
      "  </summary>",
      "  <ul>",
      "    <li>Lua</li>",
      "    <li>Fobos</li>",
      "    <li>Deimos</li>",
      "  </ul>",
      "</details>",
      ""
    ],
    [
      "-- SQL",
      "SELECT title, year",
      "FROM books",
      "WHERE year > 2000",
      "ORDER BY title;",
      "",
      "SELECT genre,",
      "       SUM(pages)",
      "FROM books",
      "GROUP BY genre;",
      "",
      "SELECT title",
      "FROM books",
      "WHERE pages < 120",
      "ORDER BY pages;",
      "",
      "SELECT year,",
      "       COUNT(*)",
      "FROM books",
      "GROUP BY year",
      "HAVING COUNT(*) > 2;",
      ""
    ],
    [
      "<!-- HTML -->",
      "<figure>",
      "  <pre>",
      "    1  1  2  3",
      "    5  8 13 21",
      "  </pre>",
      "  <figcaption>",
      "    Fibonacci",
      "  </figcaption>",
      "</figure>",
      "",
      "<dl>",
      "  <dt>Base 2</dt>",
      "  <dd>1010</dd>",
      "  <dt>Base 8</dt>",
      "  <dd>12</dd>",
      "  <dt>Base 10</dt>",
      "  <dd>10</dd>",
      "</dl>",
      ""
    ],
    [
      "/* CSS */",
      "@keyframes orbit {",
      "  from {",
      "    rotate: 0deg;",
      "  }",
      "  to {",
      "    rotate: 360deg;",
      "  }",
      "}",
      "",
      ".moon {",
      "  width: 3em;",
      "  height: 3em;",
      "  background: ivory;",
      "  border-radius: 50%;",
      "  transform-origin:",
      "    6em center;",
      "  animation: orbit",
      "    8s linear infinite;",
      "}",
      ""
    ],
    [
      "// JavaScript",
      "const notes = [",
      "  'do', 're', 'mi',",
      "  'fa', 'sol', 'la',",
      "  'si'",
      "];",
      "",
      "function noteAt(i) {",
      "  const n = notes.length;",
      "  return notes[i % n];",
      "}",
      "",
      "const scale = [];",
      "for (let i = 0;",
      "     i < 8; i++) {",
      "  scale.push(noteAt(i));",
      "}",
      "",
      "const tune = scale",
      "  .join(' ');",
      "console.log(tune);",
      ""
    ]
  ];

  const snippets = [
  [
    "/* CSS — Color palette */",
    ".palette { display: flex; flex-wrap: wrap; }",
    ".swatch { width: 6rem; aspect-ratio: 1; }",
    ".swatch:first-child { background: coral; }",
    ".swatch:last-child { background: ivory; }",
    ".swatch:hover { transform: scale(1.08); }",
    "",
    ".palette[data-mode=\"compact\"] {",
    "  gap: clamp(4px, 1vw, 12px);",
    "  justify-content: space-around;",
    "  padding: 1rem 2rem;",
    "}",
    "",
    ".swatch[data-tone=\"warm\"] {",
    "  background: linear-gradient(gold, tomato);",
    "  box-shadow: 0 4px 12px #0002;",
    "  transition: transform 250ms ease;",
    "}",
    ""
  ],
  [
    "// JavaScript — Dice",
    "const rolls = [4, 2, 6, 1, 5, 3, 2, 6];",
    "const double = value => value * 2;",
    "const scores = rolls.map(double);",
    "const winners = scores.filter(n => n > 5);",
    "const total = scores.reduce((a,b) => a+b, 0);",
    "const average = total / scores.length;",
    "const highest = Math.max(...scores);",
    "const lowest = Math.min(...scores);",
    "",
    "function countMatches(values, target) {",
    "  const hits = values.filter(n => n === target);",
    "  return hits.length;",
    "}",
    "",
    "const sixes = countMatches(rolls, 6);",
    "console.table({ highest, lowest, average });",
    "console.log(\"Winning scores\", winners);",
    ""
  ],
  [
    "-- SQL — Marbles",
    "SELECT color, COUNT(*) AS marble_count",
    "FROM marbles GROUP BY color",
    "ORDER BY marble_count DESC, color;",
    "",
    "SELECT shape, ROUND(AVG(weight), 2) AS mean",
    "FROM marbles WHERE weight > 0",
    "GROUP BY shape ORDER BY mean DESC;",
    "",
    "SELECT DISTINCT size, color FROM marbles",
    "WHERE color IN ('red', 'green', 'blue')",
    "ORDER BY size ASC, color ASC;",
    "",
    "SELECT color, MIN(weight), MAX(weight)",
    "FROM marbles WHERE size = 'S'",
    "GROUP BY color HAVING COUNT(*) >= 3;",
    ""
  ],
  [
    "<!-- HTML — Sistema solar -->",
    "<article lang=\"pt-BR\" class=\"planetarium\">",
    "  <h2>Planetas do sistema solar</h2>",
    "  <ol aria-label=\"Planetas rochosos\">",
    "    <li><strong>Mercúrio</strong></li>",
    "    <li><strong>Vênus</strong></li>",
    "    <li><strong>Terra</strong></li>",
    "    <li><strong>Marte</strong></li>",
    "  </ol>",
    "  <details class=\"satellites\">",
    "    <summary>Luas de Marte</summary>",
    "    <p>Fobos e Deimos orbitam Marte.</p>",
    "  </details>",
    "</article>",
    ""
  ],
  [
    "-- SQL — Reading list",
    "SELECT title, year, pages FROM books",
    "WHERE year BETWEEN 1990 AND 2020",
    "ORDER BY year DESC, title ASC;",
    "",
    "SELECT genre, SUM(pages) AS total_pages",
    "FROM books GROUP BY genre",
    "ORDER BY total_pages DESC;",
    "",
    "SELECT title, pages FROM books",
    "WHERE pages < 120 AND year > 2000",
    "ORDER BY pages ASC, title ASC;",
    "",
    "SELECT year, COUNT(*) AS editions",
    "FROM books GROUP BY year",
    "HAVING COUNT(*) > 2 ORDER BY year;",
    ""
  ],
  [
    "<!-- HTML — Números -->",
    "<figure aria-label=\"Sequência numérica\">",
    "  <pre>1 1 2 3 5 8 13 21 34 55 89</pre>",
    "  <figcaption>Fibonacci</figcaption>",
    "</figure>",
    "",
    "<section aria-label=\"Bases numéricas\">",
    "  <h3>Representações do número dez</h3>",
    "  <dl class=\"number-systems\">",
    "    <dt>Binário</dt><dd>1010</dd>",
    "    <dt>Octal</dt><dd>12</dd>",
    "    <dt>Decimal</dt><dd>10</dd>",
    "    <dt>Hexadecimal</dt><dd>A</dd>",
    "  </dl>",
    "</section>",
    ""
  ],
  [
    "/* CSS — Motion */",
    "@keyframes orbit {",
    "  from { transform: rotate(0deg); }",
    "  to { transform: rotate(360deg); }",
    "}",
    "",
    ".moon { width: 3em; aspect-ratio: 1; }",
    ".moon::before { content: \"\"; display: block; }",
    ".moon[data-phase=\"full\"] {",
    "  background: radial-gradient(ivory, silver);",
    "  box-shadow: 0 0 2em 1em #fff2;",
    "  transform-origin: 6em center;",
    "  animation: orbit 8s linear infinite;",
    "}",
    "",
    ".moon:hover { animation-play-state: paused; }",
    ""
  ],
  [
    "// JavaScript — Letters",
    "const letters = ['C','D','E','F','G','A','B'];",
    "const letterAt = i => letters[i % letters.length];",
    "const indices = [0, 3, 5, 2, 6, 1, 4];",
    "const sequence = indices.map(letterAt);",
    "const unique = new Set(sequence);",
    "const first = sequence.slice(0, 3);",
    "const last = sequence.slice(-3);",
    "",
    "function formatLabels(values) {",
    "  return values.map(label => label.trim())",
    "    .join(' | ');",
    "}",
    "",
    "const labels = formatLabels(sequence);",
    "console.log('Labels', labels);",
    "console.log('Total', unique.size);",
    ""
  ]
];

  const backdrop = document.createElement('div');
  backdrop.className = 'code-background';
  backdrop.setAttribute('aria-hidden', 'true');
  backdrop.setAttribute('inert', '');

  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const streams = [];
  let timer = null;

  function makeRow(text, typing = false) {
    const row = document.createElement('div');
    row.className = 'code-row' + (typing ? ' is-typing' : '');
    const content = document.createElement('span');
    content.className = 'code-text';
    content.textContent = text;
    row.append(content);
    return { row, content };
  }

  function getLine(stream, index) {
    const count = stream.lines.length;
    return stream.lines[((index % count) + count) % count];
  }

  function setActiveLine(stream) {
    stream.line = getLine(stream, stream.lineIndex);
    stream.position = 0;
    const active = makeRow('', true);
    stream.active = active;
    stream.track.append(active.row);
  }

  const delays = [9, 15, 11, 17, 12, 18, 10, 14];
  snippets.forEach((lines, index) => {
    const column = document.createElement('div');
    column.className = 'code-column code-column-' + (index + 1);
    const track = document.createElement('div');
    track.className = 'code-track';
    column.append(track);
    backdrop.append(column);
    const stream = {
      lines, index,
      column,
      track,
      lineIndex: index * 5 + 8,
      delay: delays[index],
      nextAt: 0,
      animation: null,
      lineHeight: 22,
      visible: true,
    };
    setActiveLine(stream);
    streams.push(stream);
  });

  document.body.prepend(backdrop);
  document.body.classList.add('has-code-background');

  // Preserve only enough history to cover the viewport. The active row never
  // moves out of its column: finished lines slide up as a new one begins.
  function synchronizeLayout() {
    for (const stream of streams) {
      stream.visible = stream.column.getClientRects().length > 0;
      const fontSize = parseFloat(getComputedStyle(stream.track).fontSize);
      const limit = Math.floor((stream.track.clientWidth - 9) / (fontSize * 0.6));
      if (stream.visible && stream.limit !== limit && limit > 0) {
        stream.limit = limit;
        const source = limit < 29 ? compact : snippets;
        stream.lines = source[stream.index].flatMap(line => {
          const rows = [];
          while (line.length > limit) {
            const space = line.lastIndexOf(' ', limit);
            const cut = space > limit / 2 ? space + 1 : limit;
            rows.push(line.slice(0, cut).trimEnd());
            line = line.slice(cut);
          }
          return rows.concat(line);
        });
        stream.track.replaceChildren();
        setActiveLine(stream);
        if (motionPreference.matches) stream.active.content.textContent = stream.line;
      }
      const lineHeight = parseFloat(getComputedStyle(stream.track).lineHeight);
      stream.lineHeight = Number.isFinite(lineHeight) && lineHeight > 0 ? lineHeight : 22;
      const desired = stream.visible ? Math.max(9, Math.ceil(stream.column.clientHeight / stream.lineHeight) + 3) : 3;
      while (stream.track.children.length < desired) {
        const index = stream.lineIndex - stream.track.children.length;
        const earlier = makeRow(getLine(stream, index));
        stream.track.prepend(earlier.row);
      }
      while (stream.track.children.length > desired) {
        stream.track.firstElementChild.remove();
      }
      stream.rowCount = desired;
    }
  }

  function advanceLine(stream, now) {
    stream.active.content.textContent = stream.line;
    stream.active.row.classList.remove('is-typing');
    stream.lineIndex += 1;
    setActiveLine(stream);
    while (stream.track.children.length > stream.rowCount) {
      stream.track.firstElementChild.remove();
    }

    // Compensate for the new row, then ease up by one line. This avoids
    // clearing the whole screen or abruptly jumping between code blocks.
    if (typeof stream.track.animate === 'function') {
      stream.animation?.cancel();
      stream.animation = stream.track.animate(
        [
          { transform: 'translate3d(0,' + stream.lineHeight + 'px,0)' },
          { transform: 'translate3d(0,0,0)' },
        ],
        { duration: 130, easing: 'ease-out' }
      );
    }
    stream.nextAt = now + 135 + Math.random() * 65;
  }

  function tick() {
    const now = performance.now();
    for (const stream of streams) {
      if (!stream.visible || now < stream.nextAt) continue;
      if (stream.position >= stream.line.length) {
        advanceLine(stream, now);
        continue;
      }

      // Natural-looking keystrokes: short bursts, with occasional pauses
      // after punctuation. All updates are batched in a single lightweight
      // timer; no HTML or displayed code is evaluated.
      const burst = Math.random();
      const amount = burst < 0.22 ? 3 : burst < 0.68 ? 2 : 1;
      stream.position = Math.min(stream.line.length, stream.position + amount);
      stream.active.content.textContent = stream.line.slice(0, stream.position);
      const last = stream.line.charAt(stream.position - 1);
      const slightPause = /[;{}:,]/.test(last) ? 14 : 0;
      stream.nextAt = now + stream.delay + Math.random() * 10 + slightPause;
      if (stream.position >= stream.line.length) stream.nextAt += 38;
    }
  }

  function stop() {
    if (timer !== null) window.clearInterval(timer);
    timer = null;
    for (const stream of streams) {
      stream.animation?.cancel();
      stream.animation = null;
    }
  }

  function applyMotionPreference() {
    stop();
    backdrop.classList.toggle('code-paused', document.hidden || motionPreference.matches);
    if (motionPreference.matches) {
      for (const stream of streams) {
        stream.position = stream.line.length;
        stream.active.content.textContent = stream.line;
      }
      return;
    }
    if (document.hidden) return;
    const now = performance.now();
    streams.forEach((stream, index) => {
      stream.nextAt = now + index * 52 + 48;
    });
    timer = window.setInterval(tick, 16);
  }

  synchronizeLayout();
  window.addEventListener('resize', synchronizeLayout, { passive: true });
  document.addEventListener('visibilitychange', applyMotionPreference);
  if (typeof motionPreference.addEventListener === 'function') {
    motionPreference.addEventListener('change', applyMotionPreference);
  } else {
    motionPreference.addListener(applyMotionPreference);
  }
  applyMotionPreference();
})();
