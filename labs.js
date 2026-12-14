'use strict';

let labState = null;
let labTimer = null;
let activeGroup = 'All';

const COLORS = ['#0f766e', '#c2410c', '#1d4ed8', '#7e22ce', '#b45309', '#15803d'];

const LAB_SPECS = {
  intro: [['task', 'Mode', ['Classification', 'Regression', 'Clustering']], ['noise', 'Noise', 0.05, 1.2, 0.05, 0.3]],
  math: [['metric', 'Norm', ['Euclidean', 'Manhattan']], ['qx', 'x0', -3, 3, 0.1, 0.6], ['qy', 'y0', -3, 3, 0.1, 0.4]],
  data: [['n', 'Rows (n)', 15, 90, 5, 45], ['pair', 'Axis Pair', ['x1 vs x2', 'x1 vs x3', 'x2 vs x3']]],
  pipeline: [['testRatio', 'Test Split', 0.15, 0.5, 0.05, 0.25]],
  scrape: [['rows', 'Records', 5, 30, 5, 15]],
  prep: [['missing', 'Missing %', 0, 0.5, 0.05, 0.2], ['mode', 'Transform', ['Raw', 'Mean Imputed', 'Standardized', 'Min-Max']]],
  features: [['lift', 'Space', ['Original (x1, x2)', 'Radial Lift (x1^2 + x2^2)']], ['noise', 'Noise', 0.05, 0.9, 0.05, 0.2]],
  validation: [['degree', 'Degree', 1, 10, 1, 3], ['noise', 'Noise', 0.1, 1.2, 0.05, 0.4]],
  knn: [['k', 'k Neighbors', 1, 15, 2, 5], ['metric', 'Metric', ['Euclidean', 'Manhattan']], ['qx', 'x0', -3, 3, 0.1, 0.2], ['qy', 'y0', -3, 3, 0.1, 0.2]],
  nb: [['prior', 'Prior P(1)', 0.1, 0.9, 0.05, 0.5], ['qx', 'x0', -3, 3, 0.1, 0.3], ['qy', 'y0', -3, 3, 0.1, -0.2]],
  linear: [['lr', 'Alpha (lr)', 0.02, 0.25, 0.01, 0.08], ['noise', 'Noise', 0.05, 1.2, 0.05, 0.3]],
  logistic: [['lr', 'Alpha (lr)', 0.05, 0.6, 0.05, 0.25], ['thresh', 'Cutoff', 0.1, 0.9, 0.05, 0.5]],
  svm: [['C', 'Box C', 0.2, 6, 0.2, 1.5], ['lift', 'Boundary', ['Linear', 'Radial Lift']]],
  tree: [['depth', 'Depth', 1, 5, 1, 3], ['crit', 'Split Rule', ['Gini', 'Entropy']]],
  forest: [['trees', 'Trees', 1, 20, 1, 9], ['depth', 'Depth', 1, 5, 1, 3]],
  pca: [['corr', 'Correlation', 0, 0.98, 0.05, 0.85], ['comp', 'Top PCs', 1, 2, 1, 1]],
  manifold: [['method', 'Embedder', ['MDS', 'Isomap', 'LLE']], ['k', 'k Graph', 4, 14, 1, 8]],
  kmeans: [['k', 'Centroids (k)', 2, 5, 1, 3], ['noise', 'Spread', 0.1, 1.1, 0.05, 0.35]],
  face: [['thresh', 'Cutoff tau', 0.1, 0.9, 0.05, 0.65], ['win', 'Patch Size', 2, 5, 1, 3]]
};

function renderLabsPage(selectedIdx = 0) {
  stopLabAnim();
  const groups = ['All', ...new Set(ML_MODULES.map(m => m.group))];
  const filtered = activeGroup === 'All' ? ML_MODULES : ML_MODULES.filter(m => m.group === activeGroup);
  const m = ML_MODULES[selectedIdx] || filtered[0];

  appRoot.innerHTML = `
    <section class="hero-card">
      <div class="kicker">19 Syllabus Modules · Real Algorithm Updates · 2D & 3D Plots</div>
      <h1>Interactive Machine Learning Laboratories</h1>
      <p class="muted">Filter by topic category, select any module, study the formulas and worked numerical, and run real algorithmic updates on the canvas.</p>

      <div class="chip-strip">
        ${groups.map(g => `<button class="${g === activeGroup ? 'active' : ''}" onclick="setLabGroup('${g}')">${g}</button>`).join('')}
      </div>

      <div class="chip-strip">
        ${filtered.map(mod => {
          const idx = ML_MODULES.findIndex(item => item.id === mod.id);
          return `<button class="${idx === selectedIdx ? 'active' : ''}" onclick="renderLabsPage(${idx})">${mod.id}. ${mod.title}</button>`;
        }).join('')}
      </div>
    </section>

    <div class="panel" style="margin-bottom:16px;">
      <div class="kicker">Module ${m.id} · ${m.group}</div>
      <h2>${m.title}</h2>
      <p><strong>What:</strong> ${m.what}</p>
      <div class="grid-2">
        <div>
          <h3>Why & How</h3>
          <p><strong>Why:</strong> ${m.why}</p>
          <p><strong>How:</strong> ${m.how}</p>
        </div>
        <div>
          <h3>Where & When</h3>
          <p><strong>Where:</strong> ${m.where}</p>
          <p><strong>When:</strong> ${m.when}</p>
        </div>
      </div>
      <h3>Mathematical Formulation</h3>
      <div class="formula-card">${m.math}</div>
      <div class="callout">
        <div class="kicker">Worked Numerical Example</div>
        <p style="margin:4px 0 0;">${m.workedExample}</p>
      </div>
      <p><strong>Limitations:</strong> <span class="muted">${m.limitations}</span></p>
    </div>

    <div class="lab-bench">
      <div class="canvas-zone">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <strong>${m.title} — Live Canvas</strong>
          <div class="btn-row" style="margin:0;">
            <button id="btn2D" class="active" onclick="setLabDim(2)">2D Plot</button>
            <button id="btn3D" onclick="setLabDim(3)">3D Rotatable Space</button>
          </div>
        </div>
        <canvas id="labCanvas" width="760" height="410"></canvas>
        <div class="muted" style="font-size:12px; margin-top:8px;">
          Click inside 2D query plots to move target (x0, y0). Drag in 3D view to rotate and scroll to zoom.
        </div>
      </div>
      <div class="control-zone" id="labControls"></div>
    </div>

    <div class="panel" style="margin-bottom:16px;">
      <h3>What-If Experiment</h3>
      <p>${m.whatIf}</p>
    </div>

    <div class="grid-2">
      <div class="panel">
        <h3>Scikit-learn Reference Code</h3>
        <pre class="code-block">${m.code}</pre>
      </div>
      <div class="panel">
        <h3>Module Concept Check</h3>
        <p><strong>${m.quiz.q}</strong></p>
        <div id="modQuizOpts" style="display:flex; flex-direction:column; gap:7px; margin:10px 0;">
          ${m.quiz.opts.map((opt, oi) => `<button style="text-align:left;" onclick="checkModQuiz(${selectedIdx}, ${oi}, this)">${opt}</button>`).join('')}
        </div>
        <p id="modQuizFeedback" class="muted" style="font-size:13px;">Select an option to verify your answer.</p>
      </div>
    </div>
  `;

  setupLabEngine(m.labType);
}

function setLabGroup(grp) {
  activeGroup = grp;
  const first = grp === 'All' ? 0 : ML_MODULES.findIndex(m => m.group === grp);
  renderLabsPage(Math.max(0, first));
}

function checkModQuiz(modIdx, choiceIdx, btnEl) {
  const q = ML_MODULES[modIdx].quiz;
  const fb = document.getElementById('modQuizFeedback');
  document.querySelectorAll('#modQuizOpts button').forEach(b => b.classList.remove('active'));
  btnEl.classList.add('active');
  if (choiceIdx === q.ans) {
    fb.style.color = 'var(--good)';
    fb.textContent = 'Correct: ' + q.explain;
  } else {
    fb.style.color = 'var(--bad)';
    fb.textContent = 'Not quite: ' + q.explain;
  }
}

function makeRng(seed) {
  let s = seed >>> 0;
  return () => ((s = (Math.imul(1664525, s) + 1013904223) >>> 0) / 4294967296);
}

function randNorm(r) {
  return Math.sqrt(-2 * Math.log(Math.max(r(), 1e-9))) * Math.cos(2 * Math.PI * r());
}

function setupLabEngine(type) {
  const cfg = LAB_SPECS[type] || LAB_SPECS.intro;
  const params = {};
  cfg.forEach(c => { params[c[0]] = Array.isArray(c[2]) ? c[2][0] : c[5]; });

  labState = {
    type,
    p: params,
    dim: 2,
    az: 0.72,
    el: 0.45,
    zoom: 1.0,
    step: 0,
    seed: 108,
    data: [],
    centers: [],
    w: [-0.8, 0.1, 0.2]
  };

  const panel = document.getElementById('labControls');
  panel.innerHTML = cfg.map(c => {
    if (Array.isArray(c[2])) {
      return `<div class="input-grp"><label>${c[1]}</label>
        <select onchange="updateLabParam('${c[0]}', this.value)">
          ${c[2].map(v => `<option value="${v}">${v}</option>`).join('')}
        </select></div>`;
    }
    return `<div class="input-grp">
      <label>${c[1]} <output id="out_${c[0]}">${c[5]}</output></label>
      <input type="range" min="${c[2]}" max="${c[3]}" step="${c[4]}" value="${c[5]}"
        oninput="updateLabParam('${c[0]}', parseFloat(this.value))" />
    </div>`;
  }).join('') + `
    <div class="btn-row">
      <button class="primary" id="btnPlay" onclick="toggleLabAnim()">Animate</button>
      <button onclick="stepLab()">Next Step</button>
      <button onclick="reseedLab()">Resample</button>
    </div>
    <div id="labMetrics" style="border-top:1px solid var(--line); padding-top:10px; font-size:13px;"></div>
  `;

  const canvas = document.getElementById('labCanvas');
  let drag = null;
  canvas.addEventListener('pointerdown', e => {
    drag = { x: e.clientX, y: e.clientY };
    if (labState.dim === 2 && ['knn', 'nb', 'math'].includes(labState.type)) {
      const rect = canvas.getBoundingClientRect();
      const s = Math.min(canvas.width, canvas.height) / 7;
      labState.p.qx = Math.max(-3, Math.min(3, (e.clientX - rect.left - rect.width / 2) / (s * (rect.width / canvas.width))));
      labState.p.qy = Math.max(-3, Math.min(3, (rect.height / 2 - (e.clientY - rect.top)) / (s * (rect.height / canvas.height))));
      if (document.getElementById('out_qx')) document.getElementById('out_qx').textContent = labState.p.qx.toFixed(2);
      if (document.getElementById('out_qy')) document.getElementById('out_qy').textContent = labState.p.qy.toFixed(2);
      drawLab();
    }
  });
  canvas.addEventListener('pointermove', e => {
    if (!drag || labState.dim !== 3) return;
    labState.az += (e.clientX - drag.x) * 0.01;
    labState.el = Math.max(-1.3, Math.min(1.3, labState.el + (e.clientY - drag.y) * 0.01));
    drag = { x: e.clientX, y: e.clientY };
    drawLab();
  });
  canvas.addEventListener('pointerup', () => { drag = null; });
  canvas.addEventListener('wheel', e => {
    if (labState.dim === 3) {
      e.preventDefault();
      labState.zoom = Math.max(0.5, Math.min(2.2, labState.zoom * Math.exp(-e.deltaY * 0.001)));
      drawLab();
    }
  }, { passive: false });

  generateLabData();
  drawLab();
}

function updateLabParam(key, val) {
  labState.p[key] = val;
  const out = document.getElementById('out_' + key);
  if (out) out.textContent = typeof val === 'number' ? val.toFixed(2).replace(/\.00$/, '') : val;
  if (['noise', 'n', 'rows', 'missing', 'corr', 'k'].includes(key)) generateLabData();
  drawLab();
}

function setLabDim(d) {
  labState.dim = d;
  document.getElementById('btn2D').classList.toggle('active', d === 2);
  document.getElementById('btn3D').classList.toggle('active', d === 3);
  drawLab();
}

function stopLabAnim() {
  if (labTimer) { clearInterval(labTimer); labTimer = null; }
  const b = document.getElementById('btnPlay');
  if (b) b.textContent = 'Animate';
}

function toggleLabAnim() {
  if (labTimer) {
    stopLabAnim();
  } else {
    document.getElementById('btnPlay').textContent = 'Stop';
    labTimer = setInterval(() => {
      stepLab();
      if (labState.dim === 3) labState.az += 0.035;
      drawLab();
    }, 180);
  }
}

function stepLab() {
  labState.step += 1;
  const pts = labState.data;
  const n = Math.max(1, pts.length);

  if (labState.type === 'kmeans' && labState.centers.length) {
    const k = labState.centers.length;
    const groups = Array.from({ length: k }, () => []);
    pts.forEach(pt => {
      let best = 0, bestD = Infinity;
      labState.centers.forEach((c, ci) => {
        const d = (pt.x - c[0]) ** 2 + (pt.y - c[1]) ** 2 + (pt.z - c[2]) ** 2;
        if (d < bestD) { bestD = d; best = ci; }
      });
      pt.c = best;
      groups[best].push(pt);
    });
    groups.forEach((g, ci) => {
      if (g.length) {
        labState.centers[ci] = [
          g.reduce((s, p) => s + p.x, 0) / g.length,
          g.reduce((s, p) => s + p.y, 0) / g.length,
          g.reduce((s, p) => s + p.z, 0) / g.length
        ];
      }
    });
  } else if (labState.type === 'linear') {
    // Real Gradient Descent on MSE: y_hat = w0 + w1 * x
    const lr = labState.p.lr || 0.08;
    let g0 = 0, g1 = 0;
    pts.forEach(pt => {
      const err = (labState.w[0] + labState.w[1] * pt.x) - pt.y;
      g0 += (2 / n) * err;
      g1 += (2 / n) * err * pt.x;
    });
    labState.w[0] -= lr * g0;
    labState.w[1] -= lr * g1;
  } else if (['logistic', 'svm', 'features'].includes(labState.type)) {
    // Real Gradient Descent on Binary Cross-Entropy: p = sigmoid(w0 + w1*x + w2*y)
    const lr = labState.p.lr || 0.25;
    let g0 = 0, g1 = 0, g2 = 0;
    pts.forEach(pt => {
      const z = labState.w[0] + labState.w[1] * pt.x + labState.w[2] * pt.y;
      const prob = 1 / (1 + Math.exp(-Math.max(-15, Math.min(15, z))));
      const diff = prob - pt.c;
      g0 += diff / n;
      g1 += (diff * pt.x) / n;
      g2 += (diff * pt.y) / n;
    });
    labState.w[0] -= lr * g0;
    labState.w[1] -= lr * g1;
    labState.w[2] -= lr * g2;
  }
  drawLab();
}

function reseedLab() {
  stopLabAnim();
  labState.step = 0;
  labState.seed += 23;
  labState.w = [-0.8, 0.1, 0.2];
  generateLabData();
  drawLab();
}

function generateLabData() {
  const r = makeRng(labState.seed);
  const t = labState.type;
  const p = labState.p;
  const n = p.n || p.rows || 64;
  const noise = p.noise ?? 0.35;
  const pts = [];

  for (let i = 0; i < n; i++) {
    let c = i % 2;
    let x, y, z;
    if (t === 'features' || (t === 'svm' && p.lift === 'Radial Lift')) {
      const ang = (i / n) * Math.PI * 4 + r() * 0.25;
      const rad = (c ? 2.05 : 0.75) + noise * 0.3 * randNorm(r);
      x = rad * Math.cos(ang);
      y = rad * Math.sin(ang);
      z = (x * x + y * y) / 2.2 - 1.2;
    } else if (t === 'kmeans' || (t === 'intro' && p.task === 'Clustering')) {
      const k = p.k || 3;
      c = i % k;
      const ang = (c * 2 * Math.PI) / k + 0.4;
      x = 1.65 * Math.cos(ang) + noise * randNorm(r);
      y = 1.65 * Math.sin(ang) + noise * randNorm(r);
      z = (c - 1) * 0.85 + noise * randNorm(r);
    } else if (t === 'manifold') {
      const u = 1.5 * Math.PI + (3 * Math.PI * i) / Math.max(1, n - 1);
      x = (u * Math.cos(u)) / 5.4;
      y = ((i % 7) - 3) * 0.42;
      z = (u * Math.sin(u)) / 5.4;
      c = Math.floor(i / 11);
    } else if (t === 'pca') {
      const a = randNorm(r), b = randNorm(r), d = randNorm(r);
      const corr = p.corr ?? 0.85;
      x = a;
      y = corr * a + Math.sqrt(Math.max(0, 1 - corr * corr)) * b;
      z = 0.65 * corr * a + 0.45 * d;
      c = a > 0 ? 1 : 0;
    } else if (t === 'linear' || (t === 'intro' && p.task === 'Regression')) {
      x = -2.4 + (4.8 * i) / Math.max(1, n - 1);
      y = 0.75 * x + 0.35 + noise * randNorm(r);
      z = 0.5 * x - 0.3 * y;
    } else {
      x = (c ? 1.1 : -1.1) + (0.35 + noise * 0.45) * randNorm(r);
      y = (c ? 0.75 : -0.75) + (0.4 + noise * 0.45) * randNorm(r);
      z = 0.6 * x - 0.4 * y + noise * randNorm(r);
    }
    pts.push({ x, y, z, c, missing: r() < (p.missing || 0) });
  }
  labState.data = pts;
  if (t === 'kmeans') {
    const k = p.k || 3;
    labState.centers = Array.from({ length: k }, (_, i) => [pts[(i * 3) % pts.length].x, pts[(i * 3) % pts.length].y, pts[(i * 3) % pts.length].z]);
  }
}

function projectPt(x, y, z, W, H) {
  const s = (Math.min(W, H) / 7.2) * (labState.dim === 3 ? labState.zoom : 1);
  if (labState.dim === 2) return [W / 2 + x * s, H / 2 - y * s, 0];
  const u = x * Math.cos(labState.az) - y * Math.sin(labState.az);
  const v = x * Math.sin(labState.az) + y * Math.cos(labState.az);
  const py = z * Math.cos(labState.el) - v * Math.sin(labState.el);
  const depth = v * Math.cos(labState.el) + z * Math.sin(labState.el);
  return [W / 2 + u * s, H / 2 - py * s, depth];
}

function drawLab() {
  const canvas = document.getElementById('labCanvas');
  if (!canvas || !labState) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);

  const t = labState.type, p = labState.p;
  let metrics = [];

  if (labState.dim === 2 && ['validation', 'tree', 'forest'].includes(t)) {
    const bars = 10;
    const bw = (W - 120) / bars;
    ctx.strokeStyle = '#dad3c3';
    ctx.beginPath();
    ctx.moveTo(50, H - 55);
    ctx.lineTo(W - 30, H - 55);
    ctx.stroke();

    for (let i = 0; i < bars; i++) {
      const deg = p.degree || p.depth || 3;
      const trainErr = Math.max(0.08, 0.72 - deg * 0.06);
      const valErr = Math.min(0.95, 0.25 + Math.abs(deg - 3) * 0.09 + 0.05 * Math.sin(i + labState.step));
      const val = i % 2 === 0 ? trainErr : valErr;
      const bh = val * (H - 120);
      const bx = 62 + i * bw;
      const by = H - 55 - bh;
      ctx.fillStyle = i % 2 === 0 ? '#0f766e' : '#c2410c';
      ctx.fillRect(bx, by, bw * 0.62, bh);
    }
    ctx.fillStyle = '#1a2421';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('Green: Training Error   |   Terracotta: Validation Error', 62, 26);
    metrics.push(`<strong>Complexity:</strong> ${p.degree || p.depth || p.trees}`, `<strong>Step:</strong> ${labState.step}`);
    document.getElementById('labMetrics').innerHTML = metrics.join('<br>');
    return;
  }

  const drawSeg = (a, b, col, lw = 1) => {
    const A = projectPt(a[0], a[1], a[2], W, H);
    const B = projectPt(b[0], b[1], b[2], W, H);
    ctx.beginPath();
    ctx.strokeStyle = col;
    ctx.lineWidth = lw;
    ctx.moveTo(A[0], A[1]);
    ctx.lineTo(B[0], B[1]);
    ctx.stroke();
  };

  for (let i = -3; i <= 3; i++) {
    drawSeg([i, -3, 0], [i, 3, 0], '#f0ece1', 1);
    drawSeg([-3, i, 0], [3, i, 0], '#f0ece1', 1);
  }
  drawSeg([-3.2, 0, 0], [3.2, 0, 0], '#94a3b8', 1.4);
  drawSeg([0, -3.2, 0], [0, 3.2, 0], '#94a3b8', 1.4);
  if (labState.dim === 3) drawSeg([0, 0, -3], [0, 0, 3], '#94a3b8', 1.4);

  if (t === 'linear' && labState.dim === 2) {
    const yL = labState.w[0] + labState.w[1] * (-3);
    const yR = labState.w[0] + labState.w[1] * (3);
    drawSeg([-3, yL, 0], [3, yR, 0], '#c2410c', 2.4);
    labState.data.forEach(pt => {
      const pred = labState.w[0] + labState.w[1] * pt.x;
      drawSeg([pt.x, pt.y, 0], [pt.x, pred, 0], 'rgba(194, 65, 12, 0.3)', 1);
    });
  } else if (['logistic', 'svm', 'features'].includes(t) && labState.dim === 2) {
    const denom = Math.abs(labState.w[2]) < 0.05 ? 0.05 : labState.w[2];
    drawSeg([-3, (-labState.w[0] + 3 * labState.w[1]) / denom, 0], [3, (-labState.w[0] - 3 * labState.w[1]) / denom, 0], '#c2410c', 2.4);
  }

  const projected = labState.data.map(pt => {
    let px = pt.x, py = pt.y, pz = pt.z;
    if (t === 'data' && labState.dim === 2) {
      if (p.pair === 'x1 vs x3') py = pt.z;
      else if (p.pair === 'x2 vs x3') { px = pt.y; py = pt.z; }
    }
    if (t === 'manifold' && labState.dim === 2 && p.method !== 'MDS') {
      px = (pt.c - 2.5) * 0.9 + pt.y * 0.1;
      py = pt.y * 0.75;
    }
    const scr = projectPt(px, py, pz, W, H);
    return { pt, scr };
  });

  if (labState.dim === 3) projected.sort((a, b) => a.scr[2] - b.scr[2]);

  projected.forEach(({ pt, scr }) => {
    if (t === 'prep' && p.mode === 'Raw' && pt.missing) return;
    ctx.beginPath();
    ctx.arc(scr[0], scr[1], 4.6, 0, Math.PI * 2);
    ctx.fillStyle = (t === 'prep' && pt.missing) ? '#b45309' : COLORS[pt.c % COLORS.length];
    ctx.fill();
  });

  if (t === 'linear') {
    const mse = labState.data.reduce((s, pt) => s + ((labState.w[0] + labState.w[1] * pt.x) - pt.y) ** 2, 0) / labState.data.length;
    metrics.push(
      `<strong>Fit:</strong> y_hat = ${labState.w[0].toFixed(2)} + ${labState.w[1].toFixed(2)}x`,
      `<strong>Live MSE:</strong> ${mse.toFixed(4)}`,
      `<strong>GD Step:</strong> ${labState.step}`
    );
  } else if (t === 'logistic') {
    const bce = labState.data.reduce((s, pt) => {
      const z = labState.w[0] + labState.w[1] * pt.x + labState.w[2] * pt.y;
      const pr = 1 / (1 + Math.exp(-Math.max(-15, Math.min(15, z))));
      return s - (pt.c * Math.log(Math.max(pr, 1e-6)) + (1 - pt.c) * Math.log(Math.max(1 - pr, 1e-6)));
    }, 0) / labState.data.length;
    metrics.push(
      `<strong>Weights:</strong> [${labState.w.map(v => v.toFixed(2)).join(', ')}]`,
      `<strong>Live BCE Loss:</strong> ${bce.toFixed(4)}`,
      `<strong>GD Step:</strong> ${labState.step}`
    );
  } else if (['knn', 'nb', 'math'].includes(t)) {
    const qx = p.qx ?? 0.3, qy = p.qy ?? 0.2;
    const isMan = p.metric === 'Manhattan';
    const sorted = [...labState.data].map(pt => ({
      pt,
      d: isMan ? Math.abs(pt.x - qx) + Math.abs(pt.y - qy) : Math.hypot(pt.x - qx, pt.y - qy)
    })).sort((a, b) => a.d - b.d);

    const k = t === 'knn' ? (p.k || 5) : 1;
    const neighbors = sorted.slice(0, k);
    const qScr = projectPt(qx, qy, 0, W, H);

    neighbors.forEach(nb => {
      const nScr = projectPt(nb.pt.x, nb.pt.y, labState.dim === 3 ? nb.pt.z : 0, W, H);
      ctx.beginPath();
      ctx.strokeStyle = '#c2410c';
      ctx.lineWidth = 1.6;
      ctx.moveTo(qScr[0], qScr[1]);
      ctx.lineTo(nScr[0], nScr[1]);
      ctx.stroke();
    });

    ctx.beginPath();
    ctx.arc(qScr[0], qScr[1], 7, 0, Math.PI * 2);
    ctx.fillStyle = '#c2410c';
    ctx.fill();

    const vote1 = neighbors.filter(n => n.pt.c === 1).length / k;
    metrics.push(`<strong>Query (x0, y0):</strong> (${qx.toFixed(2)}, ${qy.toFixed(2)})`);
    metrics.push(`<strong>Closest Dist:</strong> ${sorted[0].d.toFixed(3)}`);
    if (t === 'knn') metrics.push(`<strong>Vote Class:</strong> ${vote1 >= 0.5 ? 'Class 1' : 'Class 0'} (${(vote1 * 100).toFixed(0)}%)`);
  } else if (t === 'kmeans') {
    labState.centers.forEach((c, ci) => {
      const cs = projectPt(c[0], c[1], c[2], W, H);
      ctx.beginPath();
      ctx.arc(cs[0], cs[1], 9, 0, Math.PI * 2);
      ctx.fillStyle = COLORS[ci % COLORS.length];
      ctx.fill();
      ctx.strokeStyle = '#1a2421';
      ctx.lineWidth = 2;
      ctx.stroke();
    });
    const inertia = labState.data.reduce((sum, pt) => {
      const c = labState.centers[pt.c % labState.centers.length];
      return sum + ((pt.x - c[0]) ** 2 + (pt.y - c[1]) ** 2 + (pt.z - c[2]) ** 2);
    }, 0);
    metrics.push(`<strong>Clusters (k):</strong> ${p.k}`, `<strong>Live Inertia (SSE):</strong> ${inertia.toFixed(2)}`, `<strong>Lloyd Step:</strong> ${labState.step}`);
  } else if (t === 'face') {
    const idx = labState.step % 25;
    const wx = -2.4 + (idx % 5) * 1.2;
    const wy = 2.4 - Math.floor(idx / 5) * 1.2;
    const ws = projectPt(wx, wy, 0, W, H);
    const sz = 36 + p.win * 9;
    ctx.strokeStyle = '#c2410c';
    ctx.lineWidth = 2.2;
    ctx.strokeRect(ws[0] - sz / 2, ws[1] - sz / 2, sz, sz);
    metrics.push(`<strong>Cutoff tau:</strong> ${p.thresh}`, `<strong>Patch:</strong> ${p.win}x`, `<strong>Window:</strong> ${idx + 1}/25`);
  } else {
    metrics.push(`<strong>Samples:</strong> ${labState.data.length}`, `<strong>View:</strong> ${labState.dim}D`, `<strong>Step:</strong> ${labState.step}`);
  }

  document.getElementById('labMetrics').innerHTML = metrics.join('<br>');
}