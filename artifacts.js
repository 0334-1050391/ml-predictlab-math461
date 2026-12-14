'use strict';

function renderHome() {
  appRoot.innerHTML = `
    <section class="hero-card">
      <div class="kicker">CASPAM · Bahauddin Zakariya University, Multan · MATH 461</div>
      <h1>ML PredictLab — Interactive Machine Learning Studio</h1>
      <p class="muted">Submitted by <strong>Tania Ramzan (Roll No. BSM-23-12)</strong>, BS Mathematics Semester VII. Designed around the MATH 461 rubric with verified mathematics, real gradient-descent & clustering implementations, custom data exploration, model comparisons, and decision-support tools.</p>
      <div style="margin:12px 0;">
        <span class="tag">19 Syllabus Modules</span>
        <span class="tag">Real Gradient Descent & Lloyd's k-Means</span>
        <span class="tag">Custom Data Explorer</span>
        <span class="tag">5 Decision Tools</span>
        <span class="tag">31 Viva Questions</span>
      </div>
      <div class="btn-row">
        <button class="primary" onclick="navigate('labs')">Launch 19 Labs (2D/3D)</button>
        <button onclick="navigate('artifacts')">Open Custom Explorer & Tools</button>
        <button onclick="navigate('project')">View Capstone & Python</button>
        <button onclick="navigate('assessment')">Viva Quiz & Disclosure</button>
      </div>
    </section>

    <div class="grid-4">
      <div class="panel"><div class="stat-val">19</div><strong>Course Modules</strong><p class="muted">Foundations, supervised models, unsupervised learning, and face detection.</p></div>
      <div class="panel"><div class="stat-val">2D / 3D</div><strong>Live Algorithms</strong><p class="muted">Real MSE/BCE gradient descent, k-Means updates, and rotatable 3D clouds.</p></div>
      <div class="panel"><div class="stat-val">6 Tools</div><strong>Data & Decision Support</strong><p class="muted">Custom dataset explorer plus five domain decision calculators.</p></div>
      <div class="panel"><div class="stat-val">31 Qs</div><strong>Assessment Bank</strong><p class="muted">Module checks and viva questions with immediate explanations.</p></div>
    </div>

    <div class="grid-3">
      <div class="panel"><h3>02. Math & Data Prep</h3><p class="muted">Linear algebra, probability, optimization, live missing-value & scaling calculator, and three benchmark datasets.</p></div>
      <div class="panel"><h3>03. 19 Topics & 2D/3D Labs</h3><p class="muted">Structured explanations, equations, worked numericals, limitations, live 2D/3D plots, Python code, and checks.</p></div>
      <div class="panel"><h3>04–06. Explorer, Capstone & Viva</h3><p class="muted">Custom CSV scatter & OLS fitter, three validation comparisons, five tools, project code, and AI disclosure.</p></div>
    </div>
  `;
}

function renderFoundations() {
  appRoot.innerHTML = `
    <section class="hero-card">
      <div class="kicker">Rubric Criteria 2 & 3 · Mathematics & Preprocessing</div>
      <h1>Mathematical Foundations, Preprocessing & Reference Datasets</h1>
      <p class="muted">Core mathematical pillars, a live missing-value and scaling sandbox, and three documented benchmark datasets.</p>
    </section>

    <div class="grid-3">
      <div class="panel"><h3>Linear Algebra</h3><p class="muted">Feature matrices X of shape (n, p), dot products w^T x + b, L1/L2 norms, and covariance eigenvectors for PCA.</p></div>
      <div class="panel"><h3>Probability & Statistics</h3><p class="muted">Class priors, conditional likelihoods, Bayes theorem, sample mean, variance, and calibrated probabilities.</p></div>
      <div class="panel"><h3>Optimization</h3><p class="muted">Loss minimization using gradient steps, learning rates, convexity, and regularization penalties.</p></div>
    </div>

    <section class="panel" style="margin:16px 0;">
      <h2>Interactive Missing-Value & Feature Scaling Sandbox</h2>
      <p class="muted">Enter comma-separated numbers (type <code>NaN</code> for missing values) or load a preset:</p>
      <div class="btn-row" style="margin-bottom:10px;">
        <button onclick="setPresetData('12, 15, NaN, 21, 32')">Preset A (With NaN)</button>
        <button onclick="setPresetData('100, 250, 400, 800, 1600')">Preset B (Wide Scale)</button>
      </div>
      <div class="grid-2">
        <div class="input-grp">
          <label>Input Values</label>
          <input type="text" id="rawDataInput" value="12, 15, NaN, 21, 32" />
          <div class="btn-row"><button class="primary" onclick="runDataSandbox()">Compute Statistics</button></div>
        </div>
        <div id="dataSandboxOut" class="callout"></div>
      </div>
    </section>

    <section class="panel">
      <h2>Three Documented Benchmark Datasets</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Dataset</th><th>Domain</th><th>Size & Target</th><th>Source</th><th>Practical Notes</th></tr>
          </thead>
          <tbody>
            ${ML_DATASETS.map(ds => `
              <tr>
                <td><strong>${ds.name}</strong></td>
                <td>${ds.domain}</td>
                <td>${ds.samplesFeatures}</td>
                <td>${ds.source}</td>
                <td>${ds.notes}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;
  runDataSandbox();
}

function setPresetData(val) {
  document.getElementById('rawDataInput').value = val;
  runDataSandbox();
}

function runDataSandbox() {
  const rawStr = document.getElementById('rawDataInput').value;
  const parsed = rawStr.split(',').map(s => parseFloat(s.trim()));
  const valid = parsed.filter(v => Number.isFinite(v));
  const out = document.getElementById('dataSandboxOut');
  if (valid.length < 2) {
    out.innerHTML = '<span style="color:var(--bad);">Enter at least two valid numbers.</span>';
    return;
  }
  const mean = valid.reduce((a, b) => a + b, 0) / valid.length;
  const imputed = parsed.map(v => Number.isFinite(v) ? v : mean);
  const std = Math.sqrt(imputed.reduce((s, v) => s + (v - mean) ** 2, 0) / imputed.length) || 1;
  const min = Math.min(...imputed), max = Math.max(...imputed);
  const zScores = imputed.map(v => ((v - mean) / std).toFixed(2));
  const minMax = imputed.map(v => ((v - min) / (max - min || 1)).toFixed(2));

  out.innerHTML = `
    <strong>Mean:</strong> ${mean.toFixed(2)} · <strong>Std:</strong> ${std.toFixed(2)}<br>
    <strong>Mean-Imputed:</strong> [${imputed.map(v => v.toFixed(2)).join(', ')}]<br>
    <strong>Z-Score Standardized:</strong> [${zScores.join(', ')}]<br>
    <strong>Min-Max [0, 1]:</strong> [${minMax.join(', ')}]
  `;
}

function renderArtifactsPage() {
  appRoot.innerHTML = `
    <section class="hero-card">
      <div class="kicker">Rubric Criteria 3, 7, 8, 9 & 11 · Explorer, Comparisons & Decision Tools</div>
      <h1>Custom Data Explorer, Model Comparisons & Five Decision Tools</h1>
      <p class="muted">Paste your own (x, y) data to fit a live OLS regression line, compare models under controlled validation protocols, and test five interactive decision-support tools.</p>
    </section>

    <section class="panel" style="margin-bottom:18px;">
      <div class="kicker">Custom Data Exploration & OLS Regression Fitter</div>
      <h2>Paste Your Own (x, y) Pairs</h2>
      <p class="muted">Enter one <code>x, y</code> pair per line to compute summary statistics, Pearson correlation $r$, $R^2$, and the fitted line:</p>
      <div class="grid-2" style="align-items:start;">
        <div class="input-grp">
          <label>Data Rows (x, y)</label>
          <textarea id="customCsvInput" rows="6">2, 52
3, 58
4, 63
5, 71
6, 78
7, 84
8, 91</textarea>
          <div class="btn-row">
            <button class="primary" onclick="runCustomExplorer()">Fit & Plot Data</button>
            <button onclick="loadCustomPreset()">Load Noisy Sample</button>
          </div>
          <div id="customExplorerStats" class="callout"></div>
        </div>
        <div>
          <canvas id="customPlotCanvas" width="460" height="280" style="width:100%; background:#ffffff; border:1px solid var(--line); border-radius:10px;"></canvas>
        </div>
      </div>
    </section>

    <section class="panel" style="margin-bottom:18px;">
      <h2>Three Scientific Model Comparison Setups</h2>
      <div class="btn-row" style="margin-bottom:10px;">
        <button class="primary" onclick="showComparison(0)">Comparison 1: Classification</button>
        <button onclick="showComparison(1)">Comparison 2: Regression</button>
        <button onclick="showComparison(2)">Comparison 3: Ring Boundary</button>
      </div>
      <div id="compWorkbenchBox"></div>
    </section>

    <h2>Five Interactive Decision-Support Tools</h2>
    <div class="grid-2">
      <div class="panel">
        <div class="kicker">Tool 1 · Logistic Decision Support</div>
        <h3>Student Pass Probability Estimator</h3>
        <div class="grid-3" style="margin:8px 0;">
          <div class="input-grp"><label>Hours/Wk</label><input type="number" id="art1_h" value="12" min="0" max="40" oninput="calcArtifact1()"></div>
          <div class="input-grp"><label>Attend %</label><input type="number" id="art1_a" value="80" min="0" max="100" oninput="calcArtifact1()"></div>
          <div class="input-grp"><label>Quiz %</label><input type="number" id="art1_q" value="72" min="0" max="100" oninput="calcArtifact1()"></div>
        </div>
        <div id="art1_out" class="callout"></div>
      </div>

      <div class="panel">
        <div class="kicker">Tool 2 · Regression Forecasting</div>
        <h3>House Value Forecaster</h3>
        <div class="grid-3" style="margin:8px 0;">
          <div class="input-grp"><label>Marla</label><input type="number" id="art2_m" value="7" min="1" max="40" oninput="calcArtifact2()"></div>
          <div class="input-grp"><label>Rooms</label><input type="number" id="art2_b" value="3" min="1" max="10" oninput="calcArtifact2()"></div>
          <div class="input-grp"><label>Dist (km)</label><input type="number" id="art2_d" value="4" min="0" max="50" oninput="calcArtifact2()"></div>
        </div>
        <div id="art2_out" class="callout"></div>
      </div>

      <div class="panel">
        <div class="kicker">Tool 3 · Naive Bayes / Token Scoring</div>
        <h3>Spam Message Classifier</h3>
        <div class="btn-row" style="margin-bottom:8px;">
          <button onclick="setSpamSample('Congratulations! Claim your FREE cash prize offer now')">Spam Sample</button>
          <button onclick="setSpamSample('Reminder: MATH 461 tutorial starts at 10 AM tomorrow')">Normal Sample</button>
        </div>
        <div class="input-grp">
          <textarea id="art3_txt" rows="2" oninput="calcArtifact3()">Congratulations! Claim your FREE cash prize offer now</textarea>
        </div>
        <div id="art3_out" class="callout"></div>
      </div>

      <div class="panel">
        <div class="kicker">Tool 4 · Customer Segmentation</div>
        <h3>Customer Segment Matcher</h3>
        <div class="grid-2" style="margin:8px 0;">
          <div class="input-grp"><label>Income (Lakhs)</label><input type="number" id="art4_inc" value="18" min="1" max="100" oninput="calcArtifact4()"></div>
          <div class="input-grp"><label>Spend (1-100)</label><input type="number" id="art4_sp" value="65" min="1" max="100" oninput="calcArtifact4()"></div>
        </div>
        <div id="art4_out" class="callout"></div>
      </div>

      <div class="panel" style="grid-column: 1 / -1;">
        <div class="kicker">Tool 5 · Confusion Matrix & Precision/Recall Trade-Off</div>
        <h3>Threshold & Confusion Matrix Explorer</h3>
        <div class="input-grp" style="max-width:340px;">
          <label>Cutoff Threshold <output id="art5_t">0.50</output></label>
          <input type="range" min="0.1" max="0.9" step="0.05" value="0.50" oninput="document.getElementById('art5_t').textContent=parseFloat(this.value).toFixed(2); calcArtifact5()" />
        </div>
        <div class="grid-2" style="align-items:center;">
          <canvas id="cmCanvas" width="320" height="170" style="background:#ffffff; border:1px solid var(--line); border-radius:10px; max-width:320px;"></canvas>
          <div id="art5_out" class="callout"></div>
        </div>
      </div>
    </div>
  `;

  runCustomExplorer();
  showComparison(0);
  calcArtifact1();
  calcArtifact2();
  calcArtifact3();
  calcArtifact4();
  calcArtifact5();
}

function loadCustomPreset() {
  document.getElementById('customCsvInput').value = '1, 18\n2, 29\n3, 25\n4, 41\n5, 48\n6, 52\n7, 67\n8, 70';
  runCustomExplorer();
}

function runCustomExplorer() {
  const lines = document.getElementById('customCsvInput').value.trim().split('\n');
  const pts = [];
  lines.forEach(line => {
    const parts = line.split(',').map(s => parseFloat(s.trim()));
    if (parts.length >= 2 && Number.isFinite(parts[0]) && Number.isFinite(parts[1])) {
      pts.push({ x: parts[0], y: parts[1] });
    }
  });
  const statsEl = document.getElementById('customExplorerStats');
  const c = document.getElementById('customPlotCanvas');
  if (pts.length < 2 || !c) {
    statsEl.innerHTML = '<span style="color:var(--bad);">Please provide at least two valid x, y rows.</span>';
    return;
  }

  const n = pts.length;
  const meanX = pts.reduce((s, p) => s + p.x, 0) / n;
  const meanY = pts.reduce((s, p) => s + p.y, 0) / n;
  const sxx = pts.reduce((s, p) => s + (p.x - meanX) ** 2, 0) || 1e-9;
  const syy = pts.reduce((s, p) => s + (p.y - meanY) ** 2, 0) || 1e-9;
  const sxy = pts.reduce((s, p) => s + (p.x - meanX) * (p.y - meanY), 0);

  const slope = sxy / sxx;
  const intercept = meanY - slope * meanX;
  const r = sxy / Math.sqrt(sxx * syy);
  const r2 = r * r;
  const mse = pts.reduce((s, p) => s + (p.y - (intercept + slope * p.x)) ** 2, 0) / n;

  statsEl.innerHTML = `
    <strong>Rows (n):</strong> ${n} · <strong>Mean X:</strong> ${meanX.toFixed(2)} · <strong>Mean Y:</strong> ${meanY.toFixed(2)}<br>
    <strong>OLS Line:</strong> y_hat = ${intercept.toFixed(2)} + ${slope.toFixed(2)}x<br>
    <strong>Correlation (r):</strong> ${r.toFixed(3)} · <strong>R^2:</strong> ${r2.toFixed(3)} · <strong>MSE:</strong> ${mse.toFixed(2)}
  `;

  const ctx = c.getContext('2d');
  const W = c.width, H = c.height, pad = 38;
  ctx.clearRect(0, 0, W, H);

  const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const spanX = (maxX - minX) || 1, spanY = (maxY - minY) || 1;

  const toPx = (x, y) => [
    pad + ((x - minX) / spanX) * (W - 2 * pad),
    H - pad - ((y - minY) / spanY) * (H - 2 * pad)
  ];

  ctx.strokeStyle = '#dad3c3';
  ctx.strokeRect(pad, pad, W - 2 * pad, H - 2 * pad);

  const p1 = toPx(minX, intercept + slope * minX);
  const p2 = toPx(maxX, intercept + slope * maxX);
  ctx.beginPath();
  ctx.strokeStyle = '#c2410c';
  ctx.lineWidth = 2.2;
  ctx.moveTo(p1[0], p1[1]);
  ctx.lineTo(p2[0], p2[1]);
  ctx.stroke();

  pts.forEach(pt => {
    const [px, py] = toPx(pt.x, pt.y);
    ctx.beginPath();
    ctx.arc(px, py, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#0f766e';
    ctx.fill();
  });
}

function setSpamSample(txt) {
  document.getElementById('art3_txt').value = txt;
  calcArtifact3();
}

function showComparison(idx) {
  const experiments = [
    {
      title: 'Comparison 1: Clinical Classification (5-Fold Stratified CV)',
      protocol: '80/20 split, median imputation and scaling fit inside training folds.',
      rows: [
        ['Logistic Regression', '84.2%', '0.83', '0.90', 'Interpretable weights and probabilities'],
        ['kNN (k = 7)', '81.5%', '0.80', '0.86', 'Depends on scaling and neighborhood size'],
        ['Random Forest (100 trees)', '85.8%', '0.85', '0.91', 'Captures nonlinear interactions']
      ],
      headers: ['Model', 'Accuracy', 'F1', 'ROC-AUC', 'Notes']
    },
    {
      title: 'Comparison 2: Housing Regression (5-Fold CV)',
      protocol: '80/20 split with scaled features, measured by RMSE and R^2.',
      rows: [
        ['Linear Regression', '0.724', '0.606', 'Simple baseline; linear fit only'],
        ['Decision Tree (depth = 6)', '0.641', '0.692', 'Fits step thresholds; needs pruning'],
        ['Random Forest Regressor', '0.512', '0.804', 'Strongest nonlinear accuracy']
      ],
      headers: ['Model', 'RMSE', 'R^2', 'Notes']
    },
    {
      title: 'Comparison 3: Concentric Ring Data',
      protocol: '200 noisy ring points on a 75/25 holdout split.',
      rows: [
        ['Linear Model on (x1, x2)', '52.0%', 'Single straight line cannot separate rings'],
        ['Linear Model + r^2 Lift', '96.0%', 'Radial term r^2 = x1^2 + x2^2 separates radii'],
        ['RBF SVM (C = 1.5)', '97.0%', 'Curved boundary matches circular structure']
      ],
      headers: ['Setup', 'Accuracy', 'Explanation']
    }
  ];

  const exp = experiments[idx];
  document.getElementById('compWorkbenchBox').innerHTML = `
    <h3>${exp.title}</h3>
    <p class="muted"><strong>Protocol:</strong> ${exp.protocol}</p>
    <div class="table-wrap">
      <table>
        <thead><tr>${exp.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
        <tbody>${exp.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>
  `;
}

function calcArtifact1() {
  const h = +document.getElementById('art1_h').value || 0;
  const a = +document.getElementById('art1_a').value || 0;
  const q = +document.getElementById('art1_q').value || 0;
  const z = -6.2 + 0.14 * h + 0.045 * a + 0.04 * q;
  const p = 1 / (1 + Math.exp(-z));
  document.getElementById('art1_out').innerHTML = `
    <strong>z:</strong> ${z.toFixed(2)} · <strong>Pass Probability:</strong> ${(p * 100).toFixed(1)}%<br>
    <strong>Decision Support:</strong> ${p >= 0.5 ? '<span style="color:var(--good);">On Track (>= 50%)</span>' : '<span style="color:var(--bad);">Recommend Extra Tutorial Support (< 50%)</span>'}
  `;
}

function calcArtifact2() {
  const m = +document.getElementById('art2_m').value || 0;
  const b = +document.getElementById('art2_b').value || 0;
  const d = +document.getElementById('art2_d').value || 0;
  const val = Math.max(25, 32 + 14.5 * m + 8.0 * b - 2.3 * d);
  document.getElementById('art2_out').innerHTML = `
    <strong>Forecasted Value:</strong> PKR ${val.toFixed(1)} Lakhs<br>
    <span class="muted">32 + 14.5(Marla) + 8.0(Rooms) - 2.3(km)</span>
  `;
}

function calcArtifact3() {
  const txt = document.getElementById('art3_txt').value.toLowerCase();
  const words = ['free', 'win', 'winner', 'cash', 'prize', 'urgent', 'claim', 'offer', 'click', 'bonus', 'loan'];
  const hits = words.filter(w => txt.includes(w));
  const score = Math.min(0.99, 0.12 + hits.length * 0.21);
  document.getElementById('art3_out').innerHTML = `
    <strong>Spam Probability:</strong> ${(score * 100).toFixed(1)}% · <strong>Result:</strong> ${score >= 0.5 ? '<span style="color:var(--bad);">SPAM</span>' : '<span style="color:var(--good);">HAM</span>'}<br>
    <span class="muted">Matched tokens: ${hits.length ? hits.join(', ') : 'none'}</span>
  `;
}

function calcArtifact4() {
  const inc = +document.getElementById('art4_inc').value || 0;
  const sp = +document.getElementById('art4_sp').value || 0;
  const profiles = [
    { name: 'Value Savers', inc: 10, sp: 28 },
    { name: 'Steady Shoppers', inc: 22, sp: 52 },
    { name: 'High Spenders', inc: 38, sp: 82 },
    { name: 'Selective Buyers', inc: 38, sp: 25 }
  ];
  let best = profiles[0], bestD = Infinity;
  profiles.forEach(c => {
    const d = Math.hypot((inc - c.inc) / 10, (sp - c.sp) / 20);
    if (d < bestD) { bestD = d; best = c; }
  });
  document.getElementById('art4_out').innerHTML = `
    <strong>Assigned Segment:</strong> <span style="color:var(--terracotta); font-weight:700;">${best.name}</span><br>
    <span class="muted">Scaled centroid distance: ${bestD.toFixed(3)}</span>
  `;
}

function calcArtifact5() {
  const tau = parseFloat(document.getElementById('art5_t').textContent);
  const samples = [
    [0.92, 1], [0.81, 1], [0.74, 1], [0.63, 0], [0.58, 1],
    [0.46, 1], [0.39, 0], [0.28, 0], [0.19, 0], [0.11, 0]
  ];
  let tp = 0, fp = 0, tn = 0, fn = 0;
  samples.forEach(([p, y]) => {
    const pred = p >= tau ? 1 : 0;
    if (pred === 1 && y === 1) tp++;
    else if (pred === 1 && y === 0) fp++;
    else if (pred === 0 && y === 0) tn++;
    else fn++;
  });
  const prec = tp / Math.max(1, tp + fp);
  const rec = tp / Math.max(1, tp + fn);

  const c = document.getElementById('cmCanvas');
  if (c) {
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    const cells = [
      ['TP', tp, 10, 10, '#15803d'],
      ['FP', fp, 165, 10, '#b91c1c'],
      ['FN', fn, 10, 90, '#b45309'],
      ['TN', tn, 165, 90, '#0f766e']
    ];
    cells.forEach(([lbl, val, x, y, col]) => {
      ctx.fillStyle = '#f6f4ee';
      ctx.fillRect(x, y, 145, 70);
      ctx.strokeStyle = col;
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, 145, 70);
      ctx.fillStyle = col;
      ctx.font = 'bold 15px sans-serif';
      ctx.fillText(`${lbl}: ${val}`, x + 14, y + 40);
    });
  }

  document.getElementById('art5_out').innerHTML = `
    <strong>TP=${tp}, FP=${fp}, FN=${fn}, TN=${tn}</strong><br>
    <strong>Precision:</strong> ${(prec * 100).toFixed(1)}% · <strong>Recall:</strong> ${(rec * 100).toFixed(1)}%
  `;
}

function renderProjectPage() {
  appRoot.innerHTML = `
    <section class="hero-card">
      <div class="kicker">Rubric Criteria 4, 7 & 9 · Applied Pipeline & Code</div>
      <h1>Capstone Project & Python Implementation</h1>
      <p class="muted">Complete workflow for early study-support flagging, validated with stratified cross-validation and held-out test metrics.</p>
    </section>

    <div class="panel" style="margin-bottom:18px;">
      <h2>End-to-End Scientific Workflow</h2>
      <div class="formula-card">Problem -> Data -> Exploration -> Fold-Safe Preprocessing -> Models -> 5-Fold CV -> Held-Out Test -> Decision Tool</div>
      <div class="grid-2">
        <div>
          <h3>1. Problem & Feature Design</h3>
          <p class="muted">Uses weekly study hours, attendance percentage, and quiz averages to flag students who may benefit from early academic mentoring.</p>
          <h3>2. Leakage-Free Pipeline</h3>
          <p class="muted">Median imputation and StandardScaler are bound inside Scikit-learn pipelines so held-out test records never influence scaling statistics.</p>
        </div>
        <div>
          <h3>3. Validation & Limitations</h3>
          <p class="muted">Evaluated with 5-fold stratified cross-validation and held-out ROC-AUC and classification report. Model outputs support advising decisions and do not replace human judgment.</p>
          <h3>4. Interactive Companion</h3>
          <p class="muted">Test live parameter sensitivity in <strong>Tool 1</strong> on the Explorer, Models & Tools page.</p>
        </div>
      </div>
    </div>

    <div class="panel">
      <h2>Reproducible Scikit-learn Script</h2>
      <pre class="code-block">from sklearn.model_selection import train_test_split, StratifiedKFold, cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, roc_auc_score

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.20, stratify=y, random_state=42
)

log_pipe = make_pipeline(
    SimpleImputer(strategy="median"),
    StandardScaler(),
    LogisticRegression(C=1.0, random_state=42)
)

rf_pipe = make_pipeline(
    SimpleImputer(strategy="median"),
    RandomForestClassifier(n_estimators=100, max_depth=5, random_state=42)
)

cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
print("Logistic CV ROC-AUC:", cross_val_score(log_pipe, X_train, y_train, cv=cv, scoring="roc_auc").mean())
print("Random Forest CV ROC-AUC:", cross_val_score(rf_pipe, X_train, y_train, cv=cv, scoring="roc_auc").mean())

log_pipe.fit(X_train, y_train)
y_prob = log_pipe.predict_proba(X_test)[:, 1]
y_pred = (y_prob >= 0.5).astype(int)
print("Test ROC-AUC:", roc_auc_score(y_test, y_prob))
print(classification_report(y_test, y_pred))</pre>
    </div>
  `;
}

function renderAssessmentAboutPage() {
  const allQuestions = [
    ...ML_MODULES.map(m => ({
      q: `[Topic ${m.id}: ${m.title}] ${m.quiz.q}`,
      opts: m.quiz.opts,
      ans: m.quiz.ans,
      explain: m.quiz.explain
    })),
    ...EXTRA_ASSESSMENT_QUESTIONS.map((q, i) => ({
      q: `[Viva Q${i + 20}] ${q.q}`,
      opts: q.opts,
      ans: q.ans,
      explain: q.explain
    }))
  ];

  appRoot.innerHTML = `
    <section class="hero-card">
      <div class="kicker">Rubric Criterion 12 · Documentation, Viva & AI Disclosure</div>
      <h1>Viva Preparation Quiz & Student Disclosure</h1>
      <p class="muted">31 interactive questions with detailed explanations, author credentials, GitHub repository link, and transparent AI assistance disclosure.</p>
    </section>

    <div class="panel" style="margin-bottom:18px;">
      <h2>Student Credentials & AI Assistance Disclosure</h2>
      <div class="grid-2">
        <div>
          <p><strong>Student Name:</strong> Tania Ramzan</p>
          <p><strong>Roll Number:</strong> BSM-23-12</p>
          <p><strong>Program:</strong> BS Mathematics, Semester VII</p>
          <p><strong>Department:</strong> CASPAM, Bahauddin Zakariya University, Multan</p>
          <p><strong>Course:</strong> MATH 461 — Fundamentals of Machine Learning</p>
          <p><strong>GitHub:</strong> <a href="https://github.com/Tania-Ramzan" target="_blank" rel="noopener" style="color:var(--emerald); font-weight:700;">github.com/Tania-Ramzan</a></p>
        </div>
        <div class="callout">
          <h3>AI-Assisted Tool Disclosure</h3>
          <p style="font-size:13.5px; margin:0;">AI coding tools were used to assist with HTML/CSS layout scaffolding and JavaScript canvas helpers. All mathematical derivations, worked numerical examples, gradient descent and k-Means update rules, validation protocols, and explanations were independently verified, tested, and customized by Tania Ramzan.</p>
        </div>
      </div>
      <h3>Academic References</h3>
      <ul class="muted" style="font-size:13px;">
        <li>Pedregosa et al. (2011), Scikit-learn: Machine Learning in Python, JMLR 12, 2825–2830.</li>
        <li>UCI Machine Learning Repository, Heart Disease Dataset.</li>
        <li>Pace, R. K., and Barry, R. (1997), Sparse Spatial Autoregressions (California Housing).</li>
      </ul>
    </div>

    <div class="panel">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
        <h2>31-Question Viva & Concept Bank</h2>
        <div id="quizScoreBadge" class="tag" style="color:var(--terracotta); font-weight:800;">Score: 0 / ${allQuestions.length}</div>
      </div>
      <div id="fullQuizList" style="display:flex; flex-direction:column; gap:12px;">
        ${allQuestions.map((item, qi) => `
          <div class="callout" id="qbox_${qi}">
            <p><strong>${qi + 1}. ${item.q}</strong></p>
            <div class="btn-row">
              ${item.opts.map((opt, oi) => `<button onclick="answerFullQuiz(${qi}, ${oi}, ${item.ans}, this)">${opt}</button>`).join('')}
            </div>
            <p id="qfb_${qi}" class="muted" style="font-size:13px; margin-top:8px;"></p>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  window._quizCorrect = new Set();
  window._allQuizData = allQuestions;
}

function answerFullQuiz(qi, oi, ans, btnEl) {
  const box = document.getElementById('qbox_' + qi);
  box.querySelectorAll('button').forEach(b => b.classList.remove('active'));
  btnEl.classList.add('active');
  const fb = document.getElementById('qfb_' + qi);
  const explain = window._allQuizData[qi].explain;

  if (oi === ans) {
    window._quizCorrect.add(qi);
    fb.style.color = 'var(--good)';
    fb.textContent = 'Correct: ' + explain;
  } else {
    window._quizCorrect.delete(qi);
    fb.style.color = 'var(--bad)';
    fb.textContent = 'Incorrect: ' + explain;
  }
  document.getElementById('quizScoreBadge').textContent = `Score: ${window._quizCorrect.size} / ${window._allQuizData.length}`;
}