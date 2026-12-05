/* SkillBridge — Core Application Controller, Assessment Engine & Diagnostics
 * HACK-NOVA 2026 | PS-HN-12: Digital Skill Assessment and Learning Recommendation Portal
 */

(function () {
  const STORAGE_KEY = "skillbridge_ps_hn_12_v1";
  const DATA = window.SKILLBRIDGE_DATA;
  const CHARTS = window.SKILLBRIDGE_CHARTS;

  let state = loadState();
  let currentView = "dashboard";
  let activeQuiz = null; // { title, trackId, mode, topicId, questions, answers, index, startedAt, timerId }
  let lastFinishedAttempt = null;
  let resourceFilter = { topic: "all", level: "all" };

  // ---------- Persistence ----------
  function defaultState() {
    return {
      profile: {
        name: "Student Learner",
        program: "B.Tech CSE",
        email: "",
        trackId: "aiml",
        customTargets: {}
      },
      completedResources: [],
      attempts: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.profile && DATA.tracks[parsed.profile.trackId]) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn("Could not read localStorage:", e);
    }
    // Load rich demo state on first visit so prototype is immediately testable
    const demo = DATA.createDemoState();
    saveState(demo);
    return demo;
  }

  function saveState(next = state) {
    state = next;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Could not write localStorage:", e);
    }
  }

  // ---------- Helpers ----------
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getTrack() {
    return DATA.tracks[state.profile.trackId] || DATA.tracks.aiml;
  }

  function getTopicTarget(topicObj) {
    const custom = state.profile.customTargets?.[topicObj.id];
    return typeof custom === "number" ? custom : topicObj.target;
  }

  function formatDuration(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function formatDate(iso) {
    try {
      return new Date(iso).toLocaleDateString(undefined, {
        month: "short", day: "numeric", year: "numeric"
      });
    } catch {
      return iso;
    }
  }

  function showToast(msg) {
    const box = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => el.remove(), 2800);
  }

  function openModal(title, bodyHtml, footerHtml) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalBody").innerHTML = bodyHtml;
    document.getElementById("modalFooter").innerHTML = footerHtml || `<button class="btn btn-primary" data-close-modal>Close</button>`;
    document.getElementById("modalBackdrop").classList.remove("hidden");
  }

  function closeModal() {
    document.getElementById("modalBackdrop").classList.add("hidden");
  }

  // ---------- Analytics Engine ----------
  function computeDiagnostics() {
    const track = getTrack();
    const trackAttempts = state.attempts.filter(a => a.trackId === track.id);
    // Attempts stored newest first
    const latestByTopic = {};
    const missedByTopic = {};

    track.topics.forEach(t => {
      latestByTopic[t.id] = null;
      missedByTopic[t.id] = new Set();
    });

    for (const att of trackAttempts) {
      if (att.topicBreakdown) {
        Object.entries(att.topicBreakdown).forEach(([tid, stats]) => {
          if (latestByTopic[tid] === null) {
            latestByTopic[tid] = stats.pct;
          }
        });
      }
      if (Array.isArray(att.answers) && att.answers.length) {
        att.answers.forEach(ans => {
          if (!ans.isCorrect && missedByTopic[ans.topic]) {
            missedByTopic[ans.topic].add(ans.concept);
          }
        });
      }
    }

    // Fallback for demo attempts without full answer logs
    if (trackAttempts.length && trackAttempts[0].missedConcepts) {
      const demoConcepts = trackAttempts[0].missedConcepts;
      track.topics.forEach(t => {
        if (missedByTopic[t.id].size === 0 && latestByTopic[t.id] !== null && latestByTopic[t.id] < getTopicTarget(t)) {
          const qs = DATA.questions.filter(q => q.track === track.id && q.topic === t.id);
          qs.forEach(q => {
            if (demoConcepts.includes(q.concept)) missedByTopic[t.id].add(q.concept);
          });
        }
      });
    }

    const topicMetrics = track.topics.map(t => {
      const target = getTopicTarget(t);
      const score = latestByTopic[t.id];
      const gap = score === null ? target : Math.max(0, target - score);
      let status = "Not Assessed";
      let badge = "badge-muted";
      if (score !== null) {
        if (score >= target) {
          status = "Proficient";
          badge = "badge-success";
        } else if (target - score <= 20) {
          status = "Needs Practice";
          badge = "badge-warning";
        } else {
          status = "Priority Gap";
          badge = "badge-danger";
        }
      }
      return {
        id: t.id,
        label: t.name,
        target,
        score,
        gap,
        status,
        badge,
        missedConcepts: Array.from(missedByTopic[t.id])
      };
    });

    const assessed = topicMetrics.filter(m => m.score !== null);
    const readiness = assessed.length
      ? Math.round(assessed.reduce((sum, m) => sum + m.score, 0) / assessed.length)
      : 0;
    const avgTarget = Math.round(topicMetrics.reduce((s, m) => s + m.target, 0) / topicMetrics.length);
    const priorityGaps = topicMetrics.filter(m => m.status === "Priority Gap" || m.status === "Needs Practice");

    const trackResources = DATA.resources.filter(r => r.track === track.id);
    const completedCount = trackResources.filter(r => state.completedResources.includes(r.id)).length;

    return {
      track,
      trackAttempts,
      topicMetrics,
      readiness,
      avgTarget,
      priorityGaps,
      completedCount,
      totalResources: trackResources.length
    };
  }

  // ---------- Navigation & Shell ----------
  const VIEW_META = {
    dashboard: { title: "Dashboard", sub: "Overview of your readiness, charts, and priority next steps" },
    profile: { title: "Student Profile & Learning Goal", sub: "Select your target career track and customize topic benchmarks" },
    assess: { title: "Skill Assessments", sub: "Take full goal diagnostics or focused topic MCQ quizzes" },
    gaps: { title: "Skill-Gap Diagnostics", sub: "Transparent Gap = Target % − Latest Score % breakdown" },
    learn: { title: "Learning Recommendations", sub: "Free, curated resources automatically ranked by your largest skill gaps" },
    history: { title: "Progress & Attempt History", sub: "Track improvement across attempts and export skill reports" }
  };

  function navigate(view) {
    if (activeQuiz && view !== "assess") {
      if (!confirm("You have an assessment in progress. Leave and discard this attempt?")) return;
      stopQuizTimer();
      activeQuiz = null;
    }
    currentView = view;
    document.getElementById("sidebar").classList.remove("open");
    renderShell();
    renderView();
  }

  function renderShell() {
    const track = getTrack();
    const meta = VIEW_META[currentView] || VIEW_META.dashboard;
    document.getElementById("pageTitle").textContent = meta.title;
    document.getElementById("pageSubtitle").textContent = meta.sub;
    document.getElementById("activeGoalPill").textContent = `Goal: ${track.name}`;

    document.getElementById("sidebarStudent").innerHTML = `
      <strong>${escapeHtml(state.profile.name)}</strong>
      <span>${escapeHtml(state.profile.program || "Learner")} • ${state.attempts.length} attempt(s)</span>
    `;

    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === currentView);
    });
  }

  function renderView() {
    const root = document.getElementById("mainContent");
    if (currentView === "dashboard") root.innerHTML = renderDashboard();
    else if (currentView === "profile") root.innerHTML = renderProfile();
    else if (currentView === "assess") root.innerHTML = renderAssessments();
    else if (currentView === "gaps") root.innerHTML = renderSkillGaps();
    else if (currentView === "learn") root.innerHTML = renderRecommendations();
    else if (currentView === "history") root.innerHTML = renderHistory();
  }

  // ---------- VIEW 1: DASHBOARD ----------
  function renderDashboard() {
    const diag = computeDiagnostics();
    const weakest = [...diag.topicMetrics].sort((a, b) => b.gap - a.gap)[0];

    return `
      <div class="grid-4">
        <div class="kpi-card">
          <div class="kpi-label">Career Readiness</div>
          <div class="kpi-value">${diag.readiness}%</div>
          <div class="kpi-note">Target avg: ${diag.avgTarget}%</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Track Attempts</div>
          <div class="kpi-value">${diag.trackAttempts.length}</div>
          <div class="kpi-note">${state.attempts.length} total across all tracks</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Topics Below Target</div>
          <div class="kpi-value">${diag.priorityGaps.length} / ${diag.topicMetrics.length}</div>
          <div class="kpi-note">${weakest && weakest.gap > 0 ? `Top gap: ${escapeHtml(weakest.label)}` : "All assessed targets met"}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Roadmap Completed</div>
          <div class="kpi-value">${diag.completedCount} / ${diag.totalResources}</div>
          <div class="kpi-note">Curated free resources</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Topic Performance vs. Benchmark</div>
              <div class="card-subtitle">${escapeHtml(diag.track.name)}</div>
            </div>
            <button class="btn btn-sm btn-secondary" data-nav="gaps">Details</button>
          </div>
          <div class="chart-container">${CHARTS.renderTopicBarChart(diag.topicMetrics)}</div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Competency Radar</div>
              <div class="card-subtitle">Blue = Latest Score • Dashed = Target</div>
            </div>
            <button class="btn btn-sm btn-secondary" data-nav="assess">Retake</button>
          </div>
          <div class="chart-container">${CHARTS.renderRadarChart(diag.topicMetrics)}</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Score Progression</div>
              <div class="card-subtitle">Across attempts in ${escapeHtml(diag.track.name)}</div>
            </div>
            <button class="btn btn-sm btn-secondary" data-nav="history">Full Log</button>
          </div>
          <div class="chart-container">${CHARTS.renderProgressLineChart(diag.trackAttempts)}</div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Recommended Next Actions</div>
              <div class="card-subtitle">Prioritized by your current skill gaps</div>
            </div>
            <button class="btn btn-sm btn-primary" data-nav="learn">Open Roadmap</button>
          </div>
          ${renderQuickActionList(diag)}
        </div>
      </div>
    `;
  }

  function renderQuickActionList(diag) {
    const sorted = [...diag.topicMetrics].sort((a, b) => b.gap - a.gap);
    return sorted.map(m => {
      const fillClass = m.score === null ? "" : m.score >= m.target ? "success" : m.gap <= 20 ? "warning" : "danger";
      return `
        <div style="padding: 10px 0; border-bottom: 1px solid var(--border);">
          <div class="flex-between mb-12" style="margin-bottom:6px;">
            <div>
              <strong>${escapeHtml(m.label)}</strong>
              <span class="badge ${m.badge}" style="margin-left:6px;">${m.status}</span>
            </div>
            <button class="btn btn-sm btn-secondary" data-start-topic="${m.id}">Practice Quiz</button>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${fillClass}" style="width: ${m.score === null ? 0 : m.score}%"></div>
          </div>
          <div class="text-muted" style="margin-top:4px;">
            Latest: ${m.score === null ? "Not taken" : m.score + "%"} • Target: ${m.target}% • Gap: ${m.gap}%
          </div>
        </div>
      `;
    }).join("");
  }

  // ---------- VIEW 2: PROFILE & GOAL ----------
  function renderProfile() {
    const track = getTrack();
    const tracksHtml = Object.values(DATA.tracks).map(t => `
      <div class="track-card ${t.id === state.profile.trackId ? "selected" : ""}" data-select-track="${t.id}">
        <div class="flex-between">
          <h4>${escapeHtml(t.name)}</h4>
          ${t.id === state.profile.trackId ? '<span class="badge badge-info">Active Goal</span>' : ""}
        </div>
        <p>${escapeHtml(t.description)}</p>
        <div class="tag-row">
          ${t.topics.map(tp => `<span class="badge badge-muted">${escapeHtml(tp.name)}</span>`).join("")}
        </div>
      </div>
    `).join("");

    const targetsHtml = track.topics.map(tp => {
      const val = getTopicTarget(tp);
      return `
        <div class="form-group">
          <label for="target_${tp.id}">${escapeHtml(tp.name)} Target: <strong id="val_${tp.id}">${val}%</strong></label>
          <input type="range" min="50" max="100" step="5" value="${val}" id="target_${tp.id}" data-topic-target="${tp.id}" />
        </div>
      `;
    }).join("");

    return `
      <div class="card mb-18">
        <div class="card-header">
          <div>
            <div class="card-title">Student Details</div>
            <div class="card-subtitle">Included on exported diagnostic reports (stored locally in your browser)</div>
          </div>
        </div>
        <form id="profileForm" class="form-grid">
          <div class="form-group">
            <label for="profName">Full Name</label>
            <input class="form-control" id="profName" value="${escapeHtml(state.profile.name)}" required />
          </div>
          <div class="form-group">
            <label for="profProgram">Program / Year</label>
            <input class="form-control" id="profProgram" value="${escapeHtml(state.profile.program)}" placeholder="e.g., B.Tech CSE — 2nd Year" />
          </div>
          <div class="form-group">
            <label for="profEmail">Email (Optional)</label>
            <input class="form-control" id="profEmail" type="email" value="${escapeHtml(state.profile.email)}" placeholder="student@university.edu" />
          </div>
          <div class="form-group" style="justify-content: flex-end;">
            <button type="submit" class="btn btn-primary" style="width: fit-content;">Save Profile</button>
          </div>
        </form>
      </div>

      <div class="card mb-18">
        <div class="card-header">
          <div>
            <div class="card-title">Select Career / Learning Goal</div>
            <div class="card-subtitle">Switching your goal updates quizzes, skill-gap targets, and learning recommendations</div>
          </div>
        </div>
        <div class="grid-2">${tracksHtml}</div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Custom Topic Benchmarks (${escapeHtml(track.name)})</div>
            <div class="card-subtitle">Adjust the proficiency score you want to achieve for each skill</div>
          </div>
        </div>
        <div class="form-grid">${targetsHtml}</div>
      </div>
    `;
  }

  // ---------- VIEW 3: ASSESSMENTS ----------
  function renderAssessments() {
    if (activeQuiz) return renderActiveQuiz();
    if (lastFinishedAttempt) return renderAttemptSummary(lastFinishedAttempt);

    const diag = computeDiagnostics();
    const track = diag.track;

    const topicCards = diag.topicMetrics.map(m => {
      const qCount = DATA.questions.filter(q => q.track === track.id && q.topic === m.id).length;
      return `
        <div class="card">
          <div class="flex-between mb-12">
            <span class="badge ${m.badge}">${m.status}</span>
            <span class="text-muted">${qCount} MCQs</span>
          </div>
          <h3 style="font-size:1rem; margin-bottom:6px;">${escapeHtml(m.label)}</h3>
          <p class="text-muted mb-12">
            Latest Score: <strong>${m.score === null ? "Not taken" : m.score + "%"}</strong> • Target: ${m.target}%
          </p>
          <button class="btn btn-secondary btn-sm" data-start-topic="${m.id}">Start Topic Quiz</button>
        </div>
      `;
    }).join("");

    return `
      <div class="card mb-18" style="background: linear-gradient(135deg, #eff6ff, #ffffff); border-color: #bfdbfe;">
        <div class="flex-between">
          <div>
            <span class="badge badge-info mb-12">Recommended Full Diagnostic</span>
            <h2 style="font-size:1.3rem; margin:6px 0;">${escapeHtml(track.name)} — Comprehensive Assessment</h2>
            <p class="text-muted" style="max-width: 640px;">
              12 curated technical MCQs spanning all 4 topics in your career goal (3 balanced questions per topic across Easy, Medium, and Hard difficulties).
              Instant automatic scoring, concept-level explanations, and updated skill-gap diagnostics.
            </p>
          </div>
          <button class="btn btn-primary" data-start-full="true">Start 12-Question Diagnostic</button>
        </div>
      </div>

      <h3 class="mb-12" style="font-size:1rem;">Focused Topic Quizzes</h3>
      <div class="grid-2">${topicCards}</div>
    `;
  }

  function startQuiz(mode, topicId = null) {
    const track = getTrack();
    let pool = [];
    let title = "";

    if (mode === "full") {
      title = `${track.name} — Full Diagnostic`;
      track.topics.forEach(t => {
        const tqs = DATA.questions.filter(q => q.track === track.id && q.topic === t.id);
        // Pick up to 3 balanced questions per topic (shuffled copy)
        const shuffled = [...tqs].sort(() => Math.random() - 0.5).slice(0, 3);
        pool.push(...shuffled);
      });
    } else {
      const topicObj = track.topics.find(t => t.id === topicId);
      title = `Topic Quiz: ${topicObj ? topicObj.name : topicId}`;
      pool = DATA.questions.filter(q => q.track === track.id && q.topic === topicId);
    }

    lastFinishedAttempt = null;
    activeQuiz = {
      title,
      trackId: track.id,
      mode,
      topicId,
      questions: pool,
      answers: {}, // { qIndex: optionIndex }
      index: 0,
      startedAt: Date.now(),
      elapsedSec: 0,
      timerId: null
    };

    currentView = "assess";
    renderShell();
    renderView();
    startQuizTimer();
  }

  function startQuizTimer() {
    stopQuizTimer();
    activeQuiz.timerId = setInterval(() => {
      if (!activeQuiz) return;
      activeQuiz.elapsedSec = Math.floor((Date.now() - activeQuiz.startedAt) / 1000);
      const el = document.getElementById("quizTimer");
      if (el) el.textContent = formatDuration(activeQuiz.elapsedSec);
    }, 1000);
  }

  function stopQuizTimer() {
    if (activeQuiz && activeQuiz.timerId) {
      clearInterval(activeQuiz.timerId);
      activeQuiz.timerId = null;
    }
  }

  function renderActiveQuiz() {
    const q = activeQuiz.questions[activeQuiz.index];
    const total = activeQuiz.questions.length;
    const answeredCount = Object.keys(activeQuiz.answers).length;
    const selectedOpt = activeQuiz.answers[activeQuiz.index];
    const topicName = getTrack().topics.find(t => t.id === q.topic)?.name || q.topic;
    const letters = ["A", "B", "C", "D"];

    const pills = activeQuiz.questions.map((_, i) => {
      const cls = i === activeQuiz.index ? "current" : activeQuiz.answers[i] !== undefined ? "answered" : "";
      return `<button class="q-pill ${cls}" data-jump-q="${i}">${i + 1}</button>`;
    }).join("");

    const optionsHtml = q.options.map((opt, idx) => `
      <button class="option-btn ${selectedOpt === idx ? "selected" : ""}" data-choose-opt="${idx}">
        <span class="option-letter">${letters[idx]}</span>
        <span>${escapeHtml(opt)}</span>
      </button>
    `).join("");

    return `
      <div class="card">
        <div class="quiz-header">
          <div>
            <div class="card-title">${escapeHtml(activeQuiz.title)}</div>
            <div class="card-subtitle">Question ${activeQuiz.index + 1} of ${total} • Answered: ${answeredCount}/${total}</div>
          </div>
          <div class="flex-gap">
            <span class="timer-pill" id="quizTimer">${formatDuration(activeQuiz.elapsedSec)}</span>
            <button class="btn btn-sm btn-secondary" id="btnCancelQuiz">Exit</button>
          </div>
        </div>

        <div class="q-pills">${pills}</div>

        <div class="flex-gap">
          <span class="badge badge-info">${escapeHtml(topicName)}</span>
          <span class="badge badge-muted">${escapeHtml(q.difficulty)}</span>
          <span class="badge badge-muted">Concept: ${escapeHtml(q.concept)}</span>
        </div>

        <div class="question-text">${escapeHtml(q.question)}</div>
        <div class="option-list">${optionsHtml}</div>

        <div class="quiz-footer">
          <button class="btn btn-secondary" id="btnPrevQ" ${activeQuiz.index === 0 ? "disabled" : ""}>← Previous</button>
          <div class="flex-gap">
            ${activeQuiz.index < total - 1
              ? `<button class="btn btn-primary" id="btnNextQ">Next →</button>`
              : `<button class="btn btn-success" id="btnSubmitQuiz">Submit Assessment</button>`}
            ${activeQuiz.index < total - 1
              ? `<button class="btn btn-secondary" id="btnSubmitQuiz">Finish &amp; Submit</button>`
              : ""}
          </div>
        </div>
      </div>
    `;
  }

  function submitQuiz() {
    const total = activeQuiz.questions.length;
    const answered = Object.keys(activeQuiz.answers).length;
    const unanswered = total - answered;

    if (unanswered > 0) {
      openModal(
        "Submit Assessment?",
        `<p>You have answered <strong>${answered} of ${total}</strong> questions (${unanswered} unanswered will be marked incorrect).</p><p class="mt-12 text-muted">Do you want to submit now and view your skill-gap report?</p>`,
        `<button class="btn btn-secondary" data-close-modal>Continue Quiz</button>
         <button class="btn btn-primary" id="btnConfirmSubmit">Yes, Submit Now</button>`
      );
      return;
    }
    finalizeQuiz();
  }

  function finalizeQuiz() {
    closeModal();
    stopQuizTimer();

    const track = getTrack();
    const topicBreakdown = {};
    const missedConcepts = [];
    const detailedAnswers = [];
    let correct = 0;

    activeQuiz.questions.forEach((q, idx) => {
      const chosen = activeQuiz.answers[idx];
      const isCorrect = chosen === q.answer;
      if (isCorrect) correct++;
      else missedConcepts.push(q.concept);

      if (!topicBreakdown[q.topic]) topicBreakdown[q.topic] = { correct: 0, total: 0, pct: 0 };
      topicBreakdown[q.topic].total++;
      if (isCorrect) topicBreakdown[q.topic].correct++;

      detailedAnswers.push({
        questionId: q.id,
        question: q.question,
        topic: q.topic,
        concept: q.concept,
        options: q.options,
        chosen: chosen === undefined ? null : chosen,
        correctAnswer: q.answer,
        isCorrect,
        explanation: q.explanation
      });
    });

    Object.values(topicBreakdown).forEach(tb => {
      tb.pct = Math.round((tb.correct / tb.total) * 100);
    });

    const attempt = {
      id: "att_" + Date.now(),
      trackId: track.id,
      mode: activeQuiz.mode,
      topicId: activeQuiz.topicId,
      title: activeQuiz.title,
      date: new Date().toISOString(),
      durationSec: Math.max(1, Math.floor((Date.now() - activeQuiz.startedAt) / 1000)),
      scorePct: Math.round((correct / activeQuiz.questions.length) * 100),
      correct,
      total: activeQuiz.questions.length,
      topicBreakdown,
      missedConcepts: Array.from(new Set(missedConcepts)),
      answers: detailedAnswers
    };

    state.attempts.unshift(attempt);
    saveState();
    activeQuiz = null;
    lastFinishedAttempt = attempt;
    showToast(`Assessment scored: ${attempt.scorePct}%`);
    renderShell();
    renderView();
  }

  function renderAttemptSummary(att) {
    const track = DATA.tracks[att.trackId] || getTrack();
    const breakdownRows = Object.entries(att.topicBreakdown).map(([tid, stats]) => {
      const tObj = track.topics.find(t => t.id === tid);
      const target = tObj ? getTopicTarget(tObj) : 75;
      const gap = Math.max(0, target - stats.pct);
      return `
        <tr>
          <td><strong>${escapeHtml(tObj ? tObj.name : tid)}</strong></td>
          <td>${stats.correct} / ${stats.total}</td>
          <td><strong>${stats.pct}%</strong></td>
          <td>${target}%</td>
          <td>${gap > 0 ? `<span class="badge badge-danger">-${gap}% gap</span>` : `<span class="badge badge-success">Target met</span>`}</td>
        </tr>
      `;
    }).join("");

    const reviews = att.answers.map((ans, idx) => `
      <div class="review-item ${ans.isCorrect ? "correct" : "wrong"}">
        <div class="flex-between mb-12" style="margin-bottom:6px;">
          <strong>Q${idx + 1}. ${escapeHtml(ans.question)}</strong>
          <span class="badge ${ans.isCorrect ? "badge-success" : "badge-danger"}">${ans.isCorrect ? "Correct" : "Incorrect"}</span>
        </div>
        <div class="text-muted">
          Your answer: <strong>${ans.chosen === null ? "Unanswered" : escapeHtml(ans.options[ans.chosen])}</strong><br/>
          Correct answer: <strong>${escapeHtml(ans.options[ans.correctAnswer])}</strong>
        </div>
        <div class="explanation-box"><strong>Explanation (${escapeHtml(ans.concept)}):</strong> ${escapeHtml(ans.explanation)}</div>
      </div>
    `).join("");

    return `
      <div class="card mb-18">
        <div class="flex-between">
          <div>
            <span class="badge badge-info">Assessment Completed</span>
            <h2 style="font-size:1.35rem; margin:6px 0;">${escapeHtml(att.title)}</h2>
            <p class="text-muted">Score: <strong>${att.correct}/${att.total} (${att.scorePct}%)</strong> • Time: ${formatDuration(att.durationSec)}</p>
          </div>
          <div class="flex-gap">
            <button class="btn btn-primary" data-nav="learn">View Personalized Roadmap</button>
            <button class="btn btn-secondary" id="btnBackToAssess">All Quizzes</button>
          </div>
        </div>

        <div class="table-wrap mt-18">
          <table>
            <thead>
              <tr><th>Topic</th><th>Correct</th><th>Score</th><th>Target</th><th>Status</th></tr>
            </thead>
            <tbody>${breakdownRows}</tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">Detailed Answer Review &amp; Explanations</div>
        </div>
        ${reviews}
      </div>
    `;
  }

  // ---------- VIEW 4: SKILL GAPS ----------
  function renderSkillGaps() {
    const diag = computeDiagnostics();
    const rows = [...diag.topicMetrics]
      .sort((a, b) => b.gap - a.gap)
      .map(m => `
        <tr>
          <td><strong>${escapeHtml(m.label)}</strong></td>
          <td>${m.score === null ? "—" : m.score + "%"}</td>
          <td>${m.target}%</td>
          <td><strong>${m.gap}%</strong></td>
          <td><span class="badge ${m.badge}">${m.status}</span></td>
          <td>${m.missedConcepts.length ? m.missedConcepts.map(c => `<span class="badge badge-muted" style="margin:2px;">${escapeHtml(c)}</span>`).join("") : '<span class="text-muted">None flagged</span>'}</td>
          <td><button class="btn btn-sm btn-secondary" data-start-topic="${m.id}">Retake</button></td>
        </tr>
      `).join("");

    return `
      <div class="card mb-18">
        <div class="card-header">
          <div>
            <div class="card-title">Skill-Gap Summary — ${escapeHtml(diag.track.name)}</div>
            <div class="card-subtitle">Formula: <code>Gap = max(0, Target % − Latest Topic Score %)</code>. Ranked from highest priority to lowest.</div>
          </div>
          <button class="btn btn-sm btn-primary" data-nav="learn">Go to Learning Plan</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Topic</th>
                <th>Latest Score</th>
                <th>Target</th>
                <th>Skill Gap</th>
                <th>Status</th>
                <th>Missed Concepts</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header"><div class="card-title">Visual Gap Comparison</div></div>
          <div class="chart-container">${CHARTS.renderTopicBarChart(diag.topicMetrics)}</div>
        </div>
        <div class="card">
          <div class="card-header"><div class="card-title">Radar Profile</div></div>
          <div class="chart-container">${CHARTS.renderRadarChart(diag.topicMetrics)}</div>
        </div>
      </div>
    `;
  }

  // ---------- VIEW 5: RECOMMENDATIONS ----------
  function renderRecommendations() {
    const diag = computeDiagnostics();
    const gapByTopic = {};
    const nameByTopic = {};
    diag.topicMetrics.forEach(m => {
      gapByTopic[m.id] = m.gap;
      nameByTopic[m.id] = m.label;
    });

    let list = DATA.resources
      .filter(r => r.track === diag.track.id)
      .map(r => ({ ...r, topicGap: gapByTopic[r.topic] ?? 0, topicName: nameByTopic[r.topic] || r.topic }));

    if (resourceFilter.topic !== "all") list = list.filter(r => r.topic === resourceFilter.topic);
    if (resourceFilter.level !== "all") list = list.filter(r => r.level === resourceFilter.level);

    // Rank by largest topic skill gap first, then Beginner -> Intermediate -> Advanced
    const levelOrder = { Beginner: 1, Intermediate: 2, Advanced: 3 };
    list.sort((a, b) => (b.topicGap - a.topicGap) || (levelOrder[a.level] - levelOrder[b.level]));

    const topicOptions = diag.track.topics.map(t =>
      `<option value="${t.id}" ${resourceFilter.topic === t.id ? "selected" : ""}>${escapeHtml(t.name)}</option>`
    ).join("");

    const cards = list.map(r => {
      const done = state.completedResources.includes(r.id);
      const priorityBadge = r.topicGap >= 25
        ? `<span class="badge badge-danger">High Priority (${r.topicGap}% gap)</span>`
        : r.topicGap > 0
          ? `<span class="badge badge-warning">Recommended (${r.topicGap}% gap)</span>`
          : `<span class="badge badge-success">Enrichment</span>`;

      return `
        <div class="resource-card ${done ? "completed" : ""}">
          <div>
            <div class="resource-meta mb-12">
              ${priorityBadge}
              <span class="badge badge-info">${escapeHtml(r.topicName)}</span>
              <span class="badge badge-muted">${escapeHtml(r.level)} • ${escapeHtml(r.duration)}</span>
            </div>
            <h4 style="font-size:0.98rem; margin-bottom:4px;">${escapeHtml(r.title)}</h4>
            <p class="text-muted" style="margin-bottom:6px;">${escapeHtml(r.desc)}</p>
            <div class="text-muted"><strong>Provider:</strong> ${escapeHtml(r.provider)} (${escapeHtml(r.type)})</div>
          </div>
          <div class="resource-actions">
            <a class="btn btn-sm btn-secondary" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">Open Resource ↗</a>
            <button class="btn btn-sm ${done ? "btn-success" : "btn-primary"}" data-toggle-res="${r.id}">
              ${done ? "✓ Completed" : "Mark Complete"}
            </button>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="card mb-18">
        <div class="flex-between">
          <div>
            <div class="card-title">Personalized Learning Roadmap (${escapeHtml(diag.track.name)})</div>
            <div class="card-subtitle">Automatically ordered by your largest skill gaps • ${diag.completedCount}/${diag.totalResources} completed</div>
          </div>
          <div class="flex-gap">
            <select class="form-control" id="filterTopic" style="padding:7px 10px;">
              <option value="all">All Topics</option>
              ${topicOptions}
            </select>
            <select class="form-control" id="filterLevel" style="padding:7px 10px;">
              <option value="all" ${resourceFilter.level === "all" ? "selected" : ""}>All Levels</option>
              <option value="Beginner" ${resourceFilter.level === "Beginner" ? "selected" : ""}>Beginner</option>
              <option value="Intermediate" ${resourceFilter.level === "Intermediate" ? "selected" : ""}>Intermediate</option>
              <option value="Advanced" ${resourceFilter.level === "Advanced" ? "selected" : ""}>Advanced</option>
            </select>
          </div>
        </div>
      </div>

      <div class="grid-3">
        ${cards || '<div class="empty-state"><h3>No resources match this filter</h3></div>'}
      </div>
    `;
  }

  // ---------- VIEW 6: HISTORY & REPORTS ----------
  function renderHistory() {
    const diag = computeDiagnostics();
    const rows = state.attempts.map(att => {
      const trackName = DATA.tracks[att.trackId]?.name || att.trackId;
      return `
        <tr>
          <td>${formatDate(att.date)}</td>
          <td><strong>${escapeHtml(att.title)}</strong></td>
          <td>${escapeHtml(trackName)}</td>
          <td>${att.correct}/${att.total} (<strong>${att.scorePct}%</strong>)</td>
          <td>${formatDuration(att.durationSec)}</td>
          <td><button class="btn btn-sm btn-secondary" data-inspect-attempt="${att.id}">Inspect</button></td>
        </tr>
      `;
    }).join("");

    return `
      <div class="card mb-18">
        <div class="flex-between">
          <div>
            <div class="card-title">Export Skill Report</div>
            <div class="card-subtitle">Download your current readiness summary, gaps, and attempt history</div>
          </div>
          <div class="flex-gap">
            <button class="btn btn-sm btn-primary" id="btnExportMd">Download Markdown (.md)</button>
            <button class="btn btn-sm btn-secondary" id="btnExportJson">Download JSON</button>
            <button class="btn btn-sm btn-secondary" id="btnPrintReport">Print / Save PDF</button>
          </div>
        </div>
      </div>

      <div class="card mb-18">
        <div class="card-header">
          <div class="card-title">Score Progression (${escapeHtml(diag.track.name)})</div>
        </div>
        <div class="chart-container">${CHARTS.renderProgressLineChart(diag.trackAttempts)}</div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">All Recorded Attempts (${state.attempts.length})</div>
        </div>
        ${state.attempts.length ? `
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Date</th><th>Assessment</th><th>Goal Track</th><th>Score</th><th>Duration</th><th>Details</th></tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        ` : `<div class="empty-state"><h3>No attempts yet</h3><p>Take your first diagnostic quiz to start tracking progress.</p></div>`}
      </div>
    `;
  }

  // ---------- Exports & Modals ----------
  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportMarkdownReport() {
    const diag = computeDiagnostics();
    const lines = [
      `# SkillBridge Skill Assessment Report`,
      `- **Student:** ${state.profile.name} (${state.profile.program || "Learner"})`,
      `- **Career Goal:** ${diag.track.name}`,
      `- **Generated:** ${new Date().toLocaleString()}`,
      `- **Overall Readiness:** ${diag.readiness}% (Target avg: ${diag.avgTarget}%)`,
      ``,
      `## Skill-Gap Breakdown`,
      `| Topic | Latest Score | Target | Gap | Status |`,
      `| :--- | :---: | :---: | :---: | :--- |`,
      ...diag.topicMetrics.map(m => `| ${m.label} | ${m.score === null ? "N/A" : m.score + "%"} | ${m.target}% | ${m.gap}% | ${m.status} |`),
      ``,
      `## Top Recommended Free Resources`,
      ...DATA.resources
        .filter(r => r.track === diag.track.id)
        .slice(0, 6)
        .map(r => `- [${r.title}](${r.url}) — *${r.provider}* (${r.level}, ${r.duration})`),
      ``,
      `---`,
      `*Generated by SkillBridge (HACK-NOVA 2026 — PS-HN-12). Assessment estimates are for educational self-evaluation only.*`
    ];
    downloadFile(`SkillBridge_Report_${diag.track.id}.md`, lines.join("\n"), "text/markdown;charset=utf-8");
    showToast("Downloaded Markdown report");
  }

  function showDisclosuresModal() {
    openModal(
      "HACK-NOVA 2026 — Implementation Disclosures (PS-HN-12)",
      `
        <p class="mb-12"><strong>Problem Statement:</strong> PS-HN-12 — Digital Skill Assessment and Learning Recommendation Portal.</p>
        <ul style="padding-left: 18px; display:flex; flex-direction:column; gap:8px;">
          <li><strong>Architecture:</strong> 100% client-side HTML5, CSS3, and modular vanilla JavaScript with pure SVG charts and browser <code>localStorage</code> persistence.</li>
          <li><strong>Datasets &amp; Question Bank:</strong> Curated original bank of 64 technical MCQs across 4 career tracks (16 topics) and 48 verified free public learning resources (MDN, Kaggle, MIT OCW, SQLBolt, LearnCpp, etc.).</li>
          <li><strong>Zero Paid APIs / Offline Ready:</strong> No commercial keys, subscriptions, or CDN scripts required—runs offline directly from <code>index.html</code>.</li>
          <li><strong>Scoring Transparency:</strong> Deterministic topic gap formula <code>Gap = max(0, Target % − Latest Score %)</code> drives recommendation ranking.</li>
          <li><strong>Limitations &amp; Demo Data:</strong> Default demo attempts use synthetic student records ("Aarav Sharma"). Scores indicate conceptual familiarity, not formal certification.</li>
        </ul>
      `
    );
  }

  function inspectAttemptModal(attId) {
    const att = state.attempts.find(a => a.id === attId);
    if (!att) return;
    const track = DATA.tracks[att.trackId] || getTrack();
    const breakdown = Object.entries(att.topicBreakdown || {}).map(([tid, st]) => {
      const name = track.topics.find(t => t.id === tid)?.name || tid;
      return `<li><strong>${escapeHtml(name)}:</strong> ${st.correct}/${st.total} (${st.pct}%)</li>`;
    }).join("");

    openModal(
      att.title,
      `
        <p><strong>Date:</strong> ${formatDate(att.date)} • <strong>Score:</strong> ${att.correct}/${att.total} (${att.scorePct}%) • <strong>Duration:</strong> ${formatDuration(att.durationSec)}</p>
        <h4 class="mt-12 mb-12">Topic Breakdown</h4>
        <ul style="padding-left: 18px; margin-bottom: 12px;">${breakdown}</ul>
        ${att.missedConcepts && att.missedConcepts.length ? `<p><strong>Concepts to Review:</strong> ${att.missedConcepts.map(c => `<span class="badge badge-muted" style="margin:2px;">${escapeHtml(c)}</span>`).join("")}</p>` : ""}
      `
    );
  }

  // ---------- Global Event Delegation ----------
  document.addEventListener("click", e => {
    const t = e.target;

    if (t.closest("[data-close-modal]") || t.id === "modalBackdrop" || t.id === "modalClose") {
      closeModal();
      return;
    }

    const navBtn = t.closest("[data-view]");
    if (navBtn) { navigate(navBtn.dataset.view); return; }

    const quickNav = t.closest("[data-nav]");
    if (quickNav) { navigate(quickNav.dataset.nav); return; }

    if (t.closest("#menuToggle")) {
      document.getElementById("sidebar").classList.toggle("open");
      return;
    }

    if (t.closest("#btnQuickQuiz")) {
      startQuiz("full");
      return;
    }

    if (t.closest("#btnLoadDemo")) {
      if (activeQuiz) { stopQuizTimer(); activeQuiz = null; }
      lastFinishedAttempt = null;
      saveState(DATA.createDemoState());
      showToast("Loaded sample demo student & attempt history");
      renderShell();
      renderView();
      return;
    }

    if (t.closest("#btnResetData")) {
      if (!confirm("Clear all saved profile data, attempts, and completed resources?")) return;
      if (activeQuiz) { stopQuizTimer(); activeQuiz = null; }
      lastFinishedAttempt = null;
      saveState(defaultState());
      showToast("All progress reset");
      renderShell();
      renderView();
      return;
    }

    if (t.closest("#btnDisclosures")) {
      showDisclosuresModal();
      return;
    }

    const trackCard = t.closest("[data-select-track]");
    if (trackCard) {
      state.profile.trackId = trackCard.dataset.selectTrack;
      resourceFilter = { topic: "all", level: "all" };
      saveState();
      showToast(`Goal switched to ${getTrack().name}`);
      renderShell();
      renderView();
      return;
    }

    if (t.closest("[data-start-full]")) {
      startQuiz("full");
      return;
    }

    const topicBtn = t.closest("[data-start-topic]");
    if (topicBtn) {
      startQuiz("topic", topicBtn.dataset.startTopic);
      return;
    }

    const jumpBtn = t.closest("[data-jump-q]");
    if (jumpBtn && activeQuiz) {
      activeQuiz.index = Number(jumpBtn.dataset.jumpQ);
      renderView();
      return;
    }

    const optBtn = t.closest("[data-choose-opt]");
    if (optBtn && activeQuiz) {
      activeQuiz.answers[activeQuiz.index] = Number(optBtn.dataset.chooseOpt);
      renderView();
      return;
    }

    if (t.closest("#btnPrevQ") && activeQuiz && activeQuiz.index > 0) {
      activeQuiz.index--;
      renderView();
      return;
    }

    if (t.closest("#btnNextQ") && activeQuiz && activeQuiz.index < activeQuiz.questions.length - 1) {
      activeQuiz.index++;
      renderView();
      return;
    }

    if (t.closest("#btnCancelQuiz") && activeQuiz) {
      if (confirm("Exit this quiz without saving?")) {
        stopQuizTimer();
        activeQuiz = null;
        renderView();
      }
      return;
    }

    if (t.closest("#btnSubmitQuiz") && activeQuiz) {
      submitQuiz();
      return;
    }

    if (t.closest("#btnConfirmSubmit") && activeQuiz) {
      finalizeQuiz();
      return;
    }

    if (t.closest("#btnBackToAssess")) {
      lastFinishedAttempt = null;
      renderView();
      return;
    }

    const resBtn = t.closest("[data-toggle-res]");
    if (resBtn) {
      const id = resBtn.dataset.toggleRes;
      const idx = state.completedResources.indexOf(id);
      if (idx >= 0) state.completedResources.splice(idx, 1);
      else state.completedResources.push(id);
      saveState();
      renderView();
      return;
    }

    const inspBtn = t.closest("[data-inspect-attempt]");
    if (inspBtn) {
      inspectAttemptModal(inspBtn.dataset.inspectAttempt);
      return;
    }

    if (t.closest("#btnExportMd")) {
      exportMarkdownReport();
      return;
    }

    if (t.closest("#btnExportJson")) {
      downloadFile("SkillBridge_Data_Export.json", JSON.stringify(state, null, 2), "application/json");
      showToast("Downloaded JSON backup");
      return;
    }

    if (t.closest("#btnPrintReport")) {
      window.print();
      return;
    }
  });

  document.addEventListener("submit", e => {
    if (e.target.id === "profileForm") {
      e.preventDefault();
      state.profile.name = document.getElementById("profName").value.trim() || "Student Learner";
      state.profile.program = document.getElementById("profProgram").value.trim();
      state.profile.email = document.getElementById("profEmail").value.trim();
      saveState();
      showToast("Student profile updated");
      renderShell();
    }
  });

  document.addEventListener("input", e => {
    if (e.target.dataset.topicTarget) {
      const tid = e.target.dataset.topicTarget;
      const val = Number(e.target.value);
      state.profile.customTargets[tid] = val;
      const label = document.getElementById("val_" + tid);
      if (label) label.textContent = val + "%";
      saveState();
    }
  });

  document.addEventListener("change", e => {
    if (e.target.id === "filterTopic") {
      resourceFilter.topic = e.target.value;
      renderView();
    } else if (e.target.id === "filterLevel") {
      resourceFilter.level = e.target.value;
      renderView();
    }
  });

  // Initial boot
  renderShell();
  renderView();
})();
