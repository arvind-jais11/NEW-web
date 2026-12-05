/* SkillBridge — Lightweight 100% Offline SVG Charts (Bar, Radar, Progress Line)
 * Zero external CDN dependencies so demos work reliably offline.
 */

window.SKILLBRIDGE_CHARTS = {
  renderTopicBarChart: function (items) {
    // items: [{ label, score (null or 0..100), target (0..100) }]
    if (!items || !items.length) return '<p class="text-muted">No topic data available.</p>';
    const width = 540;
    const rowH = 54;
    const padL = 165;
    const padR = 56;
    const padT = 20;
    const height = padT + items.length * rowH + 26;
    const chartW = width - padL - padR;

    let svg = `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Topic scores versus targets">`;
    // Grid lines
    [0, 25, 50, 75, 100].forEach(tick => {
      const x = padL + (tick / 100) * chartW;
      svg += `<line x1="${x}" y1="${padT - 6}" x2="${x}" y2="${height - 24}" stroke="#e2e8f0" stroke-dasharray="3 3" />`;
      svg += `<text x="${x}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#64748b">${tick}%</text>`;
    });

    items.forEach((item, idx) => {
      const y = padT + idx * rowH;
      const barY = y + 8;
      const barH = 22;
      const val = item.score === null ? 0 : item.score;
      const barW = (val / 100) * chartW;
      const targetX = padL + (item.target / 100) * chartW;

      let fill = "#94a3b8";
      if (item.score !== null) {
        if (item.score >= item.target) fill = "#16a34a";
        else if (item.target - item.score <= 20) fill = "#d97706";
        else fill = "#dc2626";
      }

      const shortLabel = item.label.length > 22 ? item.label.slice(0, 21) + "…" : item.label;
      svg += `<text x="${padL - 10}" y="${barY + 15}" text-anchor="end" font-size="12" font-weight="600" fill="#1e293b">${shortLabel}</text>`;
      svg += `<rect x="${padL}" y="${barY}" width="${chartW}" height="${barH}" rx="6" fill="#f1f5f9" />`;
      if (item.score !== null) {
        svg += `<rect x="${padL}" y="${barY}" width="${Math.max(4, barW)}" height="${barH}" rx="6" fill="${fill}" />`;
      }
      // Target marker
      svg += `<line x1="${targetX}" y1="${barY - 4}" x2="${targetX}" y2="${barY + barH + 4}" stroke="#0f172a" stroke-width="2.5" />`;
      const scoreText = item.score === null ? "N/A" : `${item.score}%`;
      svg += `<text x="${padL + chartW + 8}" y="${barY + 15}" font-size="12" font-weight="700" fill="#0f172a">${scoreText}</text>`;
    });

    svg += `<text x="${padL}" y="12" font-size="11" fill="#64748b">Vertical dark line = Target Benchmark</text>`;
    svg += "</svg>";
    return svg;
  },

  renderRadarChart: function (items) {
    if (!items || items.length < 3) return '<p class="text-muted">Need at least 3 topics for radar view.</p>';
    const size = 320;
    const cx = size / 2;
    const cy = size / 2;
    const maxR = 105;
    const n = items.length;

    const pointFor = (idx, pct) => {
      const angle = (Math.PI * 2 * idx) / n - Math.PI / 2;
      const r = (pct / 100) * maxR;
      return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
    };

    let svg = `<svg viewBox="0 0 ${size} ${size}" width="320" role="img" aria-label="Skill radar chart">`;

    // Concentric rings
    [25, 50, 75, 100].forEach(level => {
      const pts = items.map((_, i) => pointFor(i, level).join(",")).join(" ");
      svg += `<polygon points="${pts}" fill="none" stroke="#e2e8f0" stroke-width="1" />`;
    });

    // Axes + Labels
    items.forEach((item, i) => {
      const [x2, y2] = pointFor(i, 100);
      const [lx, ly] = pointFor(i, 122);
      svg += `<line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="#cbd5e1" stroke-width="1" />`;
      const short = item.label.split(" ").slice(0, 2).join(" ");
      svg += `<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle" font-size="11" font-weight="600" fill="#334155">${short}</text>`;
    });

    // Target polygon
    const targetPts = items.map((item, i) => pointFor(i, item.target).join(",")).join(" ");
    svg += `<polygon points="${targetPts}" fill="rgba(148, 163, 184, 0.16)" stroke="#64748b" stroke-dasharray="4 3" stroke-width="1.5" />`;

    // Actual polygon
    const scorePts = items.map((item, i) => pointFor(i, item.score === null ? 0 : item.score).join(",")).join(" ");
    svg += `<polygon points="${scorePts}" fill="rgba(37, 99, 235, 0.25)" stroke="#2563eb" stroke-width="2.5" />`;

    items.forEach((item, i) => {
      const [px, py] = pointFor(i, item.score === null ? 0 : item.score);
      svg += `<circle cx="${px}" cy="${py}" r="4" fill="#2563eb" stroke="#fff" stroke-width="1.5" />`;
    });

    svg += "</svg>";
    return svg;
  },

  renderProgressLineChart: function (attempts) {
    if (!attempts || !attempts.length) {
      return '<p class="text-muted">Complete assessments to see your score progression over time.</p>';
    }
    const ordered = [...attempts].reverse(); // oldest to newest
    const width = 560;
    const height = 220;
    const padL = 44;
    const padR = 24;
    const padT = 22;
    const padB = 38;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;

    let svg = `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Assessment score progression">`;

    [0, 25, 50, 75, 100].forEach(val => {
      const y = padT + plotH - (val / 100) * plotH;
      svg += `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="#e2e8f0" stroke-dasharray="3 3" />`;
      svg += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#64748b">${val}%</text>`;
    });

    const pts = ordered.map((a, idx) => {
      const x = ordered.length === 1 ? padL + plotW / 2 : padL + (idx / (ordered.length - 1)) * plotW;
      const y = padT + plotH - (a.scorePct / 100) * plotH;
      return { x, y, a, idx };
    });

    if (pts.length > 1) {
      const polyline = pts.map(p => `${p.x},${p.y}`).join(" ");
      svg += `<polyline points="${polyline}" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linejoin="round" />`;
    }

    pts.forEach(p => {
      svg += `<circle cx="${p.x}" cy="${p.y}" r="5" fill="#2563eb" stroke="#fff" stroke-width="2"><title>${p.a.title}: ${p.a.scorePct}%</title></circle>`;
      svg += `<text x="${p.x}" y="${p.y - 10}" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">${p.a.scorePct}%</text>`;
      svg += `<text x="${p.x}" y="${height - 12}" text-anchor="middle" font-size="10" fill="#64748b">#${p.idx + 1}</text>`;
    });

    svg += "</svg>";
    return svg;
  }
};
