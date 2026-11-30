(() => {
  'use strict';
  const data = window.OLED_DATA;
  if (!data) return;
  const $ = (id) => document.getElementById(id);
  const escape = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let caseIndex = 0;
  let frameIndex = 3;
  let playback = null;
  let datasetIndex = 0;
  let metric = 'ba';

  function stopPlayback() {
    if (playback) window.clearInterval(playback);
    playback = null;
    $('play-frames').setAttribute('aria-label', 'Play the five recorded frames');
    $('play-frames').innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m6 3 11 7-11 7z"/></svg>';
  }

  function drawTrace(c, selectedFrame) {
    const width = 400, height = 160, left = 30, right = 15, top = 16, bottom = 27;
    const minFrame = Math.max(c.trace[0].frame, c.frames[0].frame - 20);
    const maxFrame = Math.min(c.trace[c.trace.length - 1].frame, c.frames[c.frames.length - 1].frame + 20);
    const x = (f) => left + (f - minFrame) / (maxFrame - minFrame) * (width - left - right);
    const y = (p) => top + (1 - p) * (height - top - bottom);
    const points = c.trace.filter((p) => p.frame >= minFrame && p.frame <= maxFrame);
    let path = '';
    points.forEach((p, i) => { path += i ? ` H${x(p.frame).toFixed(2)} V${y(p.probability).toFixed(2)}` : `M${x(p.frame).toFixed(2)} ${y(p.probability).toFixed(2)}`; });
    const grid = [0, .5, 1].map((v) => `<line x1="${left}" y1="${y(v)}" x2="${width-right}" y2="${y(v)}" stroke="#e5ece8" stroke-width="1"/><text x="${left-9}" y="${y(v)+4}" text-anchor="end">${v}</text>`).join('');
    const dots = points.map((p) => `<circle cx="${x(p.frame)}" cy="${y(p.probability)}" r="${p.frame === c.alarm || p.frame === c.firstHit ? 4 : 2.5}" fill="${p.frame === c.alarm ? '#b83f46' : p.frame === c.firstHit ? '#a76d12' : '#0b766e'}" stroke="white" stroke-width="1"><title>Frame ${p.frame}: ${p.probability.toFixed(2)}</title></circle>`).join('');
    const ticks = [minFrame, Math.round((minFrame + maxFrame)/2), maxFrame].map((f) => `<text x="${x(f)}" y="${height-8}" text-anchor="middle">${f}</text>`).join('');
    const description = `Recorded violation probabilities from source frame ${minFrame} to ${maxFrame}. Threshold ${c.threshold}. First accepted query at ${c.firstHit}; first alarm at ${c.alarm}.`;
    $('probability-chart').innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escape(description)}"><title>Recorded event probability</title>${grid}<line x1="${left}" x2="${width-right}" y1="${y(c.threshold)}" y2="${y(c.threshold)}" stroke="#ad8451" stroke-dasharray="3 4" stroke-width="1"/><text x="${width-right}" y="${y(c.threshold)-6}" text-anchor="end">threshold ${c.threshold.toFixed(2)}</text><path d="${path}" stroke="#0b766e" stroke-width="2" fill="none"/>${dots}<line x1="${x(selectedFrame)}" x2="${x(selectedFrame)}" y1="${top}" y2="${height-bottom}" stroke="#526661" stroke-dasharray="3 4" stroke-width="1"/>${ticks}</svg>`;
  }

  function selectFrame(index, announce = false) {
    const c = data.cases[caseIndex];
    frameIndex = Math.max(0, Math.min(c.frames.length - 1, index));
    const f = c.frames[frameIndex];
    const previousQueries = c.trace.filter((p) => p.frame <= f.frame);
    const query = previousQueries[previousQueries.length - 1];
    $('case-image').src = f.src;
    $('case-image').alt = `${c.dataset}: ${c.title}. Source frame ${f.frame}. ${f.label}.`;
    $('image-frame').textContent = `FRAME ${f.frame}`;
    $('image-status').textContent = f.label;
    $('image-status').className = 'image-status state ' + (f.frame >= c.alarm ? 'state-red' : f.frame >= c.firstHit ? 'state-amber' : 'state-neutral');
    $('frame-slider').value = String(frameIndex);
    $('frame-slider').setAttribute('aria-valuetext', `Source frame ${f.frame}, ${f.label}`);
    $('current-probability').textContent = query ? query.probability.toFixed(2) : '—';
    $('query-frame').textContent = query ? `${query.frame === f.frame ? 'Query at' : 'Latest preceding query:'} frame ${query.frame}` : 'No preceding query';
    $('frame-thumbnails').querySelectorAll('button').forEach((button, i) => button.setAttribute('aria-pressed', String(i === frameIndex)));
    drawTrace(c, f.frame);
    if (announce) $('live-status').textContent = `${c.short}, frame ${f.frame}, ${f.label}.`;
  }

  function selectCase(index, announce = false) {
    stopPlayback();
    caseIndex = index;
    const c = data.cases[index];
    $('case-picker').querySelectorAll('button').forEach((button, i) => button.setAttribute('aria-pressed', String(index === i)));
    $('case-dataset').textContent = c.dataset;
    $('case-title').textContent = c.title;
    $('case-task').textContent = c.task;
    $('case-rule').textContent = c.rule;
    $('case-description').textContent = c.description;
    $('first-hit').innerHTML = `f${c.firstHit} <small>${c.probabilities[0].toFixed(2)}</small>`;
    $('first-alarm').innerHTML = `f${c.alarm} <small>${c.probabilities[1].toFixed(2)}</small>`;
    $('frame-start').textContent = `f${c.frames[0].frame}`;
    $('frame-end').textContent = `f${c.frames[c.frames.length - 1].frame}`;
    $('frame-thumbnails').replaceChildren(...c.frames.map((f, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'thumbnail';
      button.setAttribute('aria-label', `Show frame ${f.frame}: ${f.label}`);
      button.innerHTML = `<img src="${escape(f.src)}" alt="" width="128" height="96" loading="lazy"><span>f${f.frame}</span>`;
      button.addEventListener('click', () => { stopPlayback(); selectFrame(i, true); });
      return button;
    }));
    selectFrame(c.frames.findIndex((f) => f.frame === c.alarm));
    if (announce) $('live-status').textContent = `Selected ${c.dataset}: ${c.short}. First alarm at frame ${c.alarm}.`;
  }

  $('case-picker').replaceChildren(...data.cases.map((c, i) => {
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'case-tab';
    button.innerHTML = `<span>${escape(c.dataset)}</span><strong>${escape(c.short)}</strong>`;
    button.addEventListener('click', () => selectCase(i, true));
    return button;
  }));
  $('frame-slider').addEventListener('input', (event) => { stopPlayback(); selectFrame(Number(event.target.value)); });
  $('frame-slider').addEventListener('change', () => selectFrame(frameIndex, true));
  $('play-frames').addEventListener('click', () => {
    if (playback) { stopPlayback(); return; }
    selectFrame(0);
    $('play-frames').setAttribute('aria-label', 'Pause the recorded frame sequence');
    $('play-frames').innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3h3v14H5zM12 3h3v14h-3z"/></svg>';
    playback = window.setInterval(() => {
      if (frameIndex >= data.cases[caseIndex].frames.length - 1) stopPlayback();
      else selectFrame(frameIndex + 1);
    }, 1200);
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopPlayback(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => { if (!entries[0].isIntersecting) stopPlayback(); }, { threshold: 0 }).observe($('demos'));
  }

  const notes = [
    'On LIBERO-Pro, OLED improves balanced accuracy by reducing false positives: FPR falls from 20.00% to 10.00% relative to ViFailback-8B, while recall decreases by 3.00 points.',
    'On ViFailBack, OLED raises failure recall from 61.54% to 75.38% relative to ViFailback-8B at the same 33.33% false-positive rate.',
    'On SAFE-WidowX, higher failure coverage comes with more false alarms: recall increases by 42.71 points and FPR by 22.13 points relative to ViFailback-8B.',
    'SAFE-Franka remains challenging. OLED has 68.21% recall and 60.00% FPR; its 54.10% BA exceeds the strongest baseline, SAFE-MLP, by 1.75 points.'
  ];
  const metricNames = { ba: 'Balanced accuracy', recall: 'Failure recall', fpr: 'False-positive rate' };
  function barRow(label, value, highlight = false) {
    return `<div class="bar-row${highlight ? ' highlight' : ''}"><span class="bar-label">${escape(label)}</span><div class="bar-track"><div class="bar-fill" style="width:${value}%"></div></div><span class="bar-value">${value.toFixed(2)}</span></div>`;
  }
  function renderResults(announce = false) {
    const d = data.datasets[datasetIndex];
    $('dataset-picker').querySelectorAll('button').forEach((button, i) => button.setAttribute('aria-pressed', String(i === datasetIndex)));
    $('results-chart-title').textContent = d.name;
    $('results-cohort').textContent = `${d.tasks} tasks · ${d.trajectories} trajectories · ${d.note}`;
    $('metric-direction').textContent = `${metric === 'fpr' ? 'Lower' : 'Higher'} is better · %`;
    const rows = [...d.results].sort((a, b) => metric === 'fpr' ? a[metric] - b[metric] : b[metric] - a[metric]);
    $('results-chart').innerHTML = rows.map((r) => barRow(r.method, r[metric], r.method === 'OLED')).join('') + '<div class="chart-scale" aria-hidden="true"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div>';
    $('results-chart').setAttribute('aria-label', `${d.name}, ${metricNames[metric]}, percent. ${rows.map((r) => r.method + ': ' + r[metric].toFixed(2)).join('; ')}.`);
    $('results-note').textContent = notes[datasetIndex];
    if (announce) $('live-status').textContent = `Showing ${metricNames[metric]} for ${d.name}.`;
  }
  $('result-overview').innerHTML = data.datasets.map((d) => {
    const ours = d.results.find((r) => r.method === 'OLED');
    const baseline = d.results.find((r) => r.method === 'ViFailback-8B');
    return `<div class="dataset-stat"><span>${escape(d.name)}</span><strong>${ours.ba.toFixed(2)}<small>%</small></strong><em>OLED BA · +${(ours.ba-baseline.ba).toFixed(2)} pp vs. ViFailback-8B</em></div>`;
  }).join('');
  $('dataset-picker').replaceChildren(...data.datasets.map((d, i) => {
    const button = document.createElement('button');
    button.type = 'button'; button.textContent = d.name;
    button.addEventListener('click', () => { datasetIndex = i; renderResults(true); });
    return button;
  }));
  $('metric-select').addEventListener('change', (event) => { metric = event.target.value; renderResults(true); });
  $('ablation-chart').innerHTML = data.ablation.map((r) => barRow(r.method.replace('w/o.', 'Without').replace('goal-route', 'goals').replace('event-route', 'events'), r.values[1], r.method === 'OLED')).join('');

  const dialog = $('figure-dialog');
  document.querySelectorAll('[data-lightbox]').forEach((button) => button.addEventListener('click', () => {
    $('dialog-image').src = button.dataset.lightbox;
    $('dialog-image').alt = button.querySelector('img').alt;
    $('figure-dialog-title').textContent = button.dataset.caption;
    dialog.showModal();
  }));
  $('close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
  if ('IntersectionObserver' in window) {
    const navLinks = [...document.querySelectorAll('.site-header nav a')];
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) navLinks.forEach((link) => {
          if (link.getAttribute('href') === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-15% 0px -60% 0px', threshold: 0 });
    navLinks.forEach((link) => navObserver.observe(document.querySelector(link.getAttribute('href'))));
  }
  selectCase(0);
  renderResults();
})();
