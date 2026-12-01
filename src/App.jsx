import React, { useState, useEffect, useRef, useMemo } from 'react';
import { allQuestions, CATEGORIES } from './data/questions';
import { QuestionCard } from './components/QuestionCard';
import { renderFormattedText } from './utils/formatCommands';
import {
  QUICK_TRAINING_SIZE,
  loadQuestionWeights,
  saveQuestionWeights,
  computeNextWeight,
  sampleQuickTrainingIds
} from './utils/weights';

const STORAGE_KEY = 'ccna2_exam_sessions_v1';
const QUICK_TRAINING_ID = 'quick-training';

const questionsById = new Map(allQuestions.map((q) => [q.id, q]));

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildChoiceOrders(questionIds) {
  const orders = {};
  for (const id of questionIds) {
    const q = questionsById.get(id);
    if (!q) continue;

    if (q.type === 'matching') {
      // Keep sequential "Step 1..N" / "step 1..N" source labels in order, shuffle all other items
      const isStepItems =
        Array.isArray(q.items) &&
        q.items.length > 0 &&
        q.items.every((it) => /^step\s+\d+$/i.test(it.text.trim()));
      const itemIds = isStepItems
        ? q.items.map((it) => it.id)
        : shuffleArray(q.items.map((it) => it.id));

      if (q.matchingStyle === 'grouped' && Array.isArray(q.groups)) {
        orders[id] = {
          itemIds,
          groupIds: shuffleArray(q.groups.map((g) => g.id))
        };
      } else if (Array.isArray(q.targets)) {
        orders[id] = {
          itemIds,
          targetIds: shuffleArray(q.targets.map((t) => t.id))
        };
      }
    } else if (Array.isArray(q.cases) && q.cases.length > 0) {
      orders[id] = {
        cases: q.cases.map((c) =>
          shuffleArray(c.options.map((_, idx) => idx))
        )
      };
    } else if (Array.isArray(q.options)) {
      orders[id] = shuffleArray(q.options.map((_, idx) => idx));
    }
  }
  return orders;
}

function loadSessions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    // Quick Training is ephemeral and never persisted
    delete parsed[QUICK_TRAINING_ID];
    return parsed;
  } catch {
    return {};
  }
}

function saveSessions(sessions) {
  try {
    const toPersist = { ...sessions };
    delete toPersist[QUICK_TRAINING_ID];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toPersist));
  } catch {
    // Ignore storage quota errors
  }
}

export default function App() {
  const [screen, setScreen] = useState('home'); // 'home' | 'exam'
  const [sessions, setSessions] = useState(() => loadSessions());
  const [questionWeights, setQuestionWeights] = useState(() =>
    loadQuestionWeights(allQuestions)
  );
  const [activeExamId, setActiveExamId] = useState(null);
  const [examTitle, setExamTitle] = useState('All-Out Mock Exam');
  const [pendingReset, setPendingReset] = useState(null); // { examId, title, baseQuestions }
  const [showExitQuickConfirm, setShowExitQuickConfirm] = useState(false);
  const [routeLoading, setRouteLoading] = useState(false);
  const [resettingExamId, setResettingExamId] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [loadingExam, setLoadingExam] = useState(null); // { title, totalCount, durationMs }
  const [loadingStep, setLoadingStep] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const [visibleNavCount, setVisibleNavCount] = useState(0);
  const [previewCategory, setPreviewCategory] = useState('all');
  const [previewSearch, setPreviewSearch] = useState('');
  const [expandedPreviewIds, setExpandedPreviewIds] = useState({});

  const activeNavRef = useRef(null);
  const cardBodyRef = useRef(null);
  const loadingTimerRef = useRef(null);
  const loadingStepTimerRef = useRef(null);
  const easterEggStartRef = useRef(null);
  const easterEggEndRef = useRef(null);
  const resetTimerRef = useRef(null);
  const routeNavTimerRef = useRef(null);

  // Persist sessions to localStorage whenever they change
  useEffect(() => {
    saveSessions(sessions);
  }, [sessions]);

  // Persist adaptive question weights (0.01 - 1.00) to localStorage
  useEffect(() => {
    saveQuestionWeights(questionWeights);
  }, [questionWeights]);

  const categoryCounts = useMemo(() => {
    const map = {};
    CATEGORIES.forEach((c) => {
      map[c.id] = allQuestions.filter((q) => q.category === c.id).length;
    });
    return map;
  }, []);

  const categoryById = useMemo(() => {
    const map = {};
    CATEGORIES.forEach((c) => {
      map[c.id] = c;
    });
    return map;
  }, []);

  const previewQuestions = useMemo(() => {
    const query = previewSearch.trim().toLowerCase();
    return allQuestions.filter((q) => {
      if (previewCategory !== 'all' && q.category !== previewCategory) return false;
      if (!query) return true;
      if (q.question.toLowerCase().includes(query)) return true;
      if (q.topic && q.topic.toLowerCase().includes(query)) return true;
      if (q.options && q.options.some((o) => o.toLowerCase().includes(query))) return true;
      return false;
    });
  }, [previewCategory, previewSearch]);

  const togglePreviewExpand = (id) => {
    setExpandedPreviewIds((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const getExamProgress = (examId, totalCount) => {
    const session = sessions[examId];
    if (!session || !session.scores) {
      return { answered: 0, total: totalCount, percent: 0, hasSession: false };
    }
    const answered = Object.keys(session.scores).length;
    const percent = totalCount > 0 ? Math.round((answered / totalCount) * 100) : 0;
    return {
      answered,
      total: totalCount,
      percent,
      hasSession: Array.isArray(session.questionIds) && session.questionIds.length > 0
    };
  };

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      if (loadingTimerRef.current) clearTimeout(loadingTimerRef.current);
      if (loadingStepTimerRef.current) clearInterval(loadingStepTimerRef.current);
      if (easterEggStartRef.current) clearTimeout(easterEggStartRef.current);
      if (easterEggEndRef.current) clearTimeout(easterEggEndRef.current);
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
      if (routeNavTimerRef.current) clearTimeout(routeNavTimerRef.current);
    };
  }, []);

  const openExam = (examId, baseQuestions, title, options = {}) => {
    if (routeLoading) return;
    const expectedCount = options.expectedCount ?? baseQuestions.length;
    const existing = sessions[examId];
    const hasSavedSession =
      existing &&
      Array.isArray(existing.questionIds) &&
      existing.questionIds.length === expectedCount &&
      existing.questionIds.every((id) => questionsById.has(id));

    if (hasSavedSession) {
      setRouteLoading(true);
      if (routeNavTimerRef.current) clearTimeout(routeNavTimerRef.current);
      routeNavTimerRef.current = setTimeout(() => {
        setActiveExamId(examId);
        setExamTitle(title);
        setScreen('exam');
        setRouteLoading(false);
      }, 250);
      return;
    }

    // No saved session yet: generate question order and show 3-7s RNG loading animation
    const nextIds = options.generateIds
      ? options.generateIds()
      : shuffleArray(baseQuestions).map((q) => q.id);

    setSessions((prev) => ({
      ...prev,
      [examId]: {
        sessionId: Date.now(),
        questionIds: nextIds,
        choiceOrders: buildChoiceOrders(nextIds),
        currentIndex: 0,
        scores: {},
        savedStates: {}
      }
    }));

    const durationMs = Math.floor(3000 + Math.random() * 4000);
    setLoadingStep(0);
    setShowEasterEgg(false);
    setLoadingExam({
      title,
      totalCount: nextIds.length,
      durationMs
    });

    if (loadingTimerRef.current) clearTimeout(loadingTimerRef.current);
    if (loadingStepTimerRef.current) clearInterval(loadingStepTimerRef.current);
    if (easterEggStartRef.current) clearTimeout(easterEggStartRef.current);
    if (easterEggEndRef.current) clearTimeout(easterEggEndRef.current);

    // 50% chance easter egg for ~2 seconds during the loading screen
    if (Math.random() < 0.5) {
      const startAt = Math.min(900, Math.max(400, durationMs - 2200));
      easterEggStartRef.current = setTimeout(() => {
        setShowEasterEgg(true);
        easterEggEndRef.current = setTimeout(() => {
          setShowEasterEgg(false);
        }, 2000);
      }, startAt);
    }

    loadingStepTimerRef.current = setInterval(() => {
      setLoadingStep((s) => (s < 2 ? s + 1 : s));
    }, Math.floor(durationMs / 3));

    loadingTimerRef.current = setTimeout(() => {
      if (loadingStepTimerRef.current) clearInterval(loadingStepTimerRef.current);
      setShowEasterEgg(false);
      setLoadingExam(null);
      setActiveExamId(examId);
      setExamTitle(title);
      setScreen('exam');
    }, durationMs);
  };

  const handleStartAllOut = () => {
    if (resettingExamId === 'all-out') return;
    openExam('all-out', allQuestions, 'All-Out Mock Exam');
  };

  const handleStartQuickTraining = () => {
    if (routeLoading) return;
    // Quick Training never resumes a saved session — always generates a fresh weighted-random 15-question set
    const nextIds = sampleQuickTrainingIds(
      allQuestions,
      questionWeights,
      QUICK_TRAINING_SIZE
    );
    setSessions((prev) => ({
      ...prev,
      [QUICK_TRAINING_ID]: {
        sessionId: Date.now(),
        questionIds: nextIds,
        choiceOrders: buildChoiceOrders(nextIds),
        currentIndex: 0,
        scores: {},
        savedStates: {}
      }
    }));

    const durationMs = Math.floor(3000 + Math.random() * 4000);
    setLoadingStep(0);
    setShowEasterEgg(false);
    setLoadingExam({
      title: 'Quick Training',
      totalCount: nextIds.length,
      durationMs
    });

    if (loadingTimerRef.current) clearTimeout(loadingTimerRef.current);
    if (loadingStepTimerRef.current) clearInterval(loadingStepTimerRef.current);
    if (easterEggStartRef.current) clearTimeout(easterEggStartRef.current);
    if (easterEggEndRef.current) clearTimeout(easterEggEndRef.current);

    if (Math.random() < 0.5) {
      const startAt = Math.min(900, Math.max(400, durationMs - 2200));
      easterEggStartRef.current = setTimeout(() => {
        setShowEasterEgg(true);
        easterEggEndRef.current = setTimeout(() => {
          setShowEasterEgg(false);
        }, 2000);
      }, startAt);
    }

    loadingStepTimerRef.current = setInterval(() => {
      setLoadingStep((s) => (s < 2 ? s + 1 : s));
    }, Math.floor(durationMs / 3));

    loadingTimerRef.current = setTimeout(() => {
      if (loadingStepTimerRef.current) clearInterval(loadingStepTimerRef.current);
      setShowEasterEgg(false);
      setLoadingExam(null);
      setActiveExamId(QUICK_TRAINING_ID);
      setExamTitle('Quick Training');
      setScreen('exam');
    }, durationMs);
  };

  const handleStartCategory = (cat) => {
    if (resettingExamId === cat.id) return;
    const list = allQuestions.filter((q) => q.category === cat.id);
    openExam(cat.id, list, cat.shortTitle);
  };

  const requestResetExamSession = (examId, title, baseQuestions, e) => {
    if (e) e.stopPropagation();
    setPendingReset({ examId, title, baseQuestions });
  };

  const confirmResetExamSession = () => {
    if (!pendingReset) return;
    const { examId, baseQuestions } = pendingReset;
    const isInsideExam = screen === 'exam' && activeExamId === examId && baseQuestions;
    setPendingReset(null);
    setResettingExamId(examId);

    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    const delayMs = Math.floor(1200 + Math.random() * 1300);

    resetTimerRef.current = setTimeout(() => {
      setSessions((prev) => {
        const next = { ...prev };
        if (isInsideExam) {
          const nextIds =
            examId === QUICK_TRAINING_ID
              ? sampleQuickTrainingIds(allQuestions, questionWeights, QUICK_TRAINING_SIZE)
              : shuffleArray(baseQuestions).map((q) => q.id);
          next[examId] = {
            sessionId: Date.now(),
            questionIds: nextIds,
            choiceOrders: buildChoiceOrders(nextIds),
            currentIndex: 0,
            scores: {},
            savedStates: {}
          };
        } else {
          // Resetting from homescreen: remove saved session so next open randomizes fresh
          delete next[examId];
        }
        return next;
      });
      setResettingExamId(null);
    }, delayMs);
  };

  // Close modals on Escape key
  useEffect(() => {
    if (!pendingReset && !showExitQuickConfirm) return;
    const onEsc = (e) => {
      if (e.key === 'Escape') {
        setPendingReset(null);
        setShowExitQuickConfirm(false);
      }
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [pendingReset, showExitQuickConfirm]);

  const navigateBackHome = (discardQuickTraining = false) => {
    if (routeLoading) return;
    setMobileNavOpen(false);
    setShowExitQuickConfirm(false);
    setRouteLoading(true);
    if (routeNavTimerRef.current) clearTimeout(routeNavTimerRef.current);
    routeNavTimerRef.current = setTimeout(() => {
      if (discardQuickTraining) {
        setSessions((prev) => {
          const next = { ...prev };
          delete next[QUICK_TRAINING_ID];
          return next;
        });
      }
      setScreen('home');
      setRouteLoading(false);
    }, 250);
  };

  const handleReturnHome = () => {
    if (routeLoading) return;
    if (activeExamId === QUICK_TRAINING_ID) {
      setShowExitQuickConfirm(true);
      return;
    }
    navigateBackHome(false);
  };

  const activeSession = activeExamId ? sessions[activeExamId] : null;

  const examQuestions = useMemo(() => {
    if (!activeSession || !Array.isArray(activeSession.questionIds)) return [];
    return activeSession.questionIds
      .map((id) => questionsById.get(id))
      .filter(Boolean);
  }, [activeSession]);

  const currentIndex = activeSession?.currentIndex ?? 0;
  const scores = activeSession?.scores ?? {};
  const savedStates = activeSession?.savedStates ?? {};
  const totalQuestions = examQuestions.length;
  const currentQuestion = examQuestions[currentIndex];
  const answeredCount = Object.keys(scores).length;
  const progressPercent = totalQuestions > 0 ? ((currentIndex + 1) / totalQuestions) * 100 : 0;

  const updateActiveSession = (updater) => {
    if (!activeExamId) return;
    setSessions((prev) => {
      const current = prev[activeExamId];
      if (!current) return prev;
      return {
        ...prev,
        [activeExamId]: updater(current)
      };
    });
  };

  const handleUpdateScore = (questionId, isFirstTryCorrect) => {
    updateActiveSession((session) => {
      if (session.scores[questionId] !== undefined) return session;
      return {
        ...session,
        scores: { ...session.scores, [questionId]: isFirstTryCorrect }
      };
    });
  };

  const handleRecordAttempt = (questionId, isCorrect) => {
    setQuestionWeights((prev) => ({
      ...prev,
      [questionId]: computeNextWeight(prev[questionId], isCorrect)
    }));
  };

  const handleSaveState = (questionId, nextState) => {
    updateActiveSession((session) => ({
      ...session,
      savedStates: { ...session.savedStates, [questionId]: nextState }
    }));
  };

  const goToIndex = (idx) => {
    const clamped = Math.max(0, Math.min(totalQuestions - 1, idx));
    updateActiveSession((session) => ({
      ...session,
      currentIndex: clamped
    }));
    setMobileNavOpen(false);
    if (cardBodyRef.current) {
      cardBodyRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => goToIndex(currentIndex - 1);
  const handleNext = () => goToIndex(currentIndex + 1);

  // Stream sidebar question numbers in chunk by chunk when entering an exam
  useEffect(() => {
    if (screen !== 'exam' || totalQuestions === 0) {
      setVisibleNavCount(0);
      return;
    }
    const chunkSize = 14;
    setVisibleNavCount(Math.min(chunkSize, totalQuestions));
    if (totalQuestions <= chunkSize) return;

    const timer = setInterval(() => {
      setVisibleNavCount((prev) => {
        const next = Math.min(totalQuestions, prev + chunkSize);
        if (next >= totalQuestions) {
          clearInterval(timer);
        }
        return next;
      });
    }, 55);

    return () => clearInterval(timer);
  }, [screen, activeExamId, activeSession?.sessionId, totalQuestions]);

  // Auto-scroll active number into view in the side navigation
  useEffect(() => {
    if (screen === 'exam' && activeNavRef.current) {
      activeNavRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [currentIndex, screen, visibleNavCount]);

  // Keyboard navigation (Left / Right arrows)
  useEffect(() => {
    if (screen !== 'exam' || !activeExamId) return;
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') {
        return;
      }
      if (e.key === 'ArrowRight') {
        setSessions((prev) => {
          const cur = prev[activeExamId];
          if (!cur) return prev;
          const nextIdx = Math.min(cur.questionIds.length - 1, (cur.currentIndex ?? 0) + 1);
          if (nextIdx === cur.currentIndex) return prev;
          return { ...prev, [activeExamId]: { ...cur, currentIndex: nextIdx } };
        });
      } else if (e.key === 'ArrowLeft') {
        setSessions((prev) => {
          const cur = prev[activeExamId];
          if (!cur) return prev;
          const nextIdx = Math.max(0, (cur.currentIndex ?? 0) - 1);
          if (nextIdx === cur.currentIndex) return prev;
          return { ...prev, [activeExamId]: { ...cur, currentIndex: nextIdx } };
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screen, activeExamId]);

  const resetModal = pendingReset && (
    <div
      className="confirm-modal-backdrop"
      onClick={() => setPendingReset(null)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-modal-title"
    >
      <div className="confirm-modal-box" onClick={(e) => e.stopPropagation()}>
        <h3 id="reset-modal-title" className="confirm-modal-title">
          Reset {pendingReset.title}?
        </h3>
        <p className="confirm-modal-text">
          This will clear all saved answers and progress for this exam and reshuffle the questions.
        </p>
        <div className="confirm-modal-actions">
          <button
            type="button"
            className="confirm-modal-cancel"
            onClick={() => setPendingReset(null)}
          >
            Cancel
          </button>
          <button
            type="button"
            className="confirm-modal-danger"
            onClick={confirmResetExamSession}
          >
            Reset Exam
          </button>
        </div>
      </div>
    </div>
  );

  const exitQuickTrainingModal = showExitQuickConfirm && (
    <div
      className="confirm-modal-backdrop"
      onClick={() => setShowExitQuickConfirm(false)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-qt-title"
    >
      <div className="confirm-modal-box" onClick={(e) => e.stopPropagation()}>
        <h3 id="exit-qt-title" className="confirm-modal-title">
          Exit Quick Training?
        </h3>
        <p className="confirm-modal-text">
          Quick Training sessions are not saved. Leaving now will end this run and generate a fresh set of {QUICK_TRAINING_SIZE} weighted questions next time.
        </p>
        <div className="confirm-modal-actions">
          <button
            type="button"
            className="confirm-modal-cancel"
            onClick={() => setShowExitQuickConfirm(false)}
          >
            Stay
          </button>
          <button
            type="button"
            className="confirm-modal-danger"
            onClick={() => navigateBackHome(true)}
          >
            Exit Session
          </button>
        </div>
      </div>
    </div>
  );

  const topRouteBar = routeLoading && (
    <div className="top-route-loader" aria-hidden="true">
      <div className="top-route-loader-bar" />
    </div>
  );

  if (loadingExam) {
    const loadingMessages = [
      `Shuffling ${loadingExam.totalCount} questions...`,
      'Preparing topology exhibits and answer sheets...',
      'Finalizing your mock exam...'
    ];

    return (
      <div className="exam-loading-shell" role="status" aria-live="polite">
        <div className="exam-loading-card">
          <div className="exam-loading-spinner" aria-hidden="true" />
          <h2 className="exam-loading-title">Preparing {loadingExam.title}</h2>
          <p className={`exam-loading-subtitle ${showEasterEgg ? 'is-easter-egg' : ''}`}>
            {showEasterEgg ? 'Hindi ka lang papasa, mananalo ka' : loadingMessages[loadingStep]}
          </p>
          <div className="exam-loading-bar-track">
            <div
              className="exam-loading-bar-fill"
              style={{ animationDuration: `${loadingExam.durationMs}ms` }}
            />
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'home' || !currentQuestion) {
    const allOutProgress = getExamProgress('all-out', allQuestions.length);
    const quickTrainingTotal = Math.min(QUICK_TRAINING_SIZE, allQuestions.length);
    const highPriorityCount = Object.values(questionWeights).filter((w) => w >= 0.85).length;

    return (
      <div className="home-shell custom-scroll">
        {topRouteBar}
        <div className="home-container home-enter">
          <div className="home-header">
            <span className="home-eyebrow">CCNA 2 v7.0 · SRWE</span>
            <h1 className="home-title">Choose what to practice</h1>
            <p className="home-subtitle">
              Pick a category below, run an adaptive Quick Training session, or take the full all-out mock exam covering all {allQuestions.length} questions.
            </p>
          </div>

          {/* Top Featured Layer: All-Out Mock Exam + Unique Quick Training Card */}
          <div className="home-hero-grid">
            {/* Featured All-Out Mock Exam Card */}
            <div className={`home-allout-card ${resettingExamId === 'all-out' ? 'is-resetting' : ''}`}>
              <div className="home-allout-info">
                <div className="home-allout-badge">Full Mock Exam</div>
                <h2 className="home-allout-title">All-Out Mock Exam</h2>
                <p className="home-allout-desc">
                  All {allQuestions.length} questions across Modules 1–16 in one saved session.
                </p>

                <div className="home-allout-progress">
                  <div className="home-allout-progress-meta">
                    <span>{allOutProgress.answered} / {allOutProgress.total} completed</span>
                    <strong>{allOutProgress.percent}%</strong>
                  </div>
                  <div className="home-allout-progress-track">
                    <div
                      className="home-allout-progress-fill"
                      style={{ width: `${allOutProgress.percent}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="home-allout-actions">
                <button
                  type="button"
                  className="home-allout-btn"
                  onClick={handleStartAllOut}
                >
                  {allOutProgress.hasSession
                    ? `Continue (${allOutProgress.percent}%) →`
                    : `Start All-Out (${allQuestions.length}) →`}
                </button>
                {allOutProgress.hasSession && (
                  <button
                    type="button"
                    className="home-allout-reset-btn"
                    disabled={resettingExamId === 'all-out'}
                    onClick={(e) => requestResetExamSession('all-out', 'All-Out Mock Exam', null, e)}
                  >
                    {resettingExamId === 'all-out' ? (
                      <span className="btn-spinner-wrap">
                        <span className="btn-inline-spinner btn-inline-spinner-light" aria-hidden="true" />
                        Resetting...
                      </span>
                    ) : (
                      'Reset Progress'
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Unique Quick Training Adaptive Card */}
            <div className="home-quicktrain-card">
              <div className="home-quicktrain-top">
                <span className="home-quicktrain-badge">Adaptive Review</span>
                <span className="home-quicktrain-size">{quickTrainingTotal} Questions</span>
              </div>

              <h2 className="home-quicktrain-title">Quick Training</h2>
              <p className="home-quicktrain-desc">
                Smartly samples {quickTrainingTotal} questions weighted toward your missed and unmastered topics. Fresh set every run.
              </p>

              <div className="home-quicktrain-meta">
                {highPriorityCount > 0
                  ? `${highPriorityCount} missed ${highPriorityCount === 1 ? 'question' : 'questions'} prioritized`
                  : 'Adapts automatically as you answer'}
              </div>

              <button
                type="button"
                className="home-quicktrain-btn"
                onClick={handleStartQuickTraining}
              >
                Start Quick Training →
              </button>
            </div>
          </div>

          {/* Category Section Header */}
          <div className="home-section-bar">
            <div className="home-section-left">
              <h2 className="home-section-title">Categories</h2>
              <span className="home-section-hint">Click a category to begin</span>
            </div>
          </div>

          {/* Gizmo-Style Category Cards Grid */}
          <div className="home-category-grid">
            {CATEGORIES.map((cat) => {
              const count = categoryCounts[cat.id] || 0;
              const prog = getExamProgress(cat.id, count);

              return (
                <div
                  key={cat.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleStartCategory(cat)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleStartCategory(cat);
                    }
                  }}
                  className={`home-cat-card ${resettingExamId === cat.id ? 'is-resetting' : ''}`}
                  style={{ '--cat-accent': cat.accent, '--cat-bg': cat.bg }}
                >
                  <div className="home-cat-top">
                    <span className="home-cat-modules">{cat.modules}</span>
                    <span className="home-cat-pct">{prog.percent}%</span>
                  </div>

                  <h3 className="home-cat-title">{cat.title}</h3>

                  <div className="home-cat-progress-track">
                    <div
                      className="home-cat-progress-fill"
                      style={{ width: `${prog.percent}%` }}
                    />
                  </div>

                  <div className="home-cat-footer">
                    <span className="home-cat-count">
                      {prog.answered}/{count} answered
                    </span>
                    {prog.hasSession && (
                      <button
                        type="button"
                        className="home-cat-reset-btn"
                        disabled={resettingExamId === cat.id}
                        onClick={(e) => requestResetExamSession(cat.id, cat.shortTitle, null, e)}
                        title="Reset category progress"
                      >
                        {resettingExamId === cat.id ? (
                          <span className="btn-spinner-wrap">
                            <span className="btn-inline-spinner" aria-hidden="true" />
                            Resetting
                          </span>
                        ) : (
                          'Reset'
                        )}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Second Section: Gizmo-style Question Bank Preview */}
          <div className="home-bank-section">
            <div className="home-bank-header">
              <div className="home-section-left">
                <h2 className="home-section-title">
                  Questions in this set ({previewQuestions.length})
                </h2>
              </div>

              <input
                type="text"
                value={previewSearch}
                onChange={(e) => setPreviewSearch(e.target.value)}
                placeholder="Search questions..."
                className="home-bank-search"
                aria-label="Search questions"
              />
            </div>

            <div className="home-bank-filters">
              <button
                type="button"
                className={`home-bank-filter-btn ${previewCategory === 'all' ? 'is-active' : ''}`}
                onClick={() => setPreviewCategory('all')}
              >
                All ({allQuestions.length})
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`home-bank-filter-btn ${previewCategory === cat.id ? 'is-active' : ''}`}
                  onClick={() => setPreviewCategory(cat.id)}
                >
                  {cat.shortTitle} ({categoryCounts[cat.id]})
                </button>
              ))}
            </div>

            <div className="home-bank-list">
              {previewQuestions.length === 0 ? (
                <div className="home-bank-empty">No questions match your search.</div>
              ) : (
                previewQuestions.map((q, idx) => {
                  const cat = categoryById[q.category];
                  const isExpanded = !!expandedPreviewIds[q.id];
                  const opts = Array.isArray(q.cases) && q.cases.length > 0
                    ? q.cases[0].options
                    : q.options;

                  return (
                    <div
                      key={q.id}
                      className={`home-bank-card ${isExpanded ? 'is-expanded' : ''}`}
                      onClick={() => togglePreviewExpand(q.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          togglePreviewExpand(q.id);
                        }
                      }}
                    >
                      <div className="home-bank-card-top">
                        <div className="home-bank-card-meta">
                          <span className="home-bank-num">{idx + 1}</span>
                          {cat && (
                            <span className="home-bank-cat-label">{cat.shortTitle}</span>
                          )}
                          {q.exhibit && (
                            <span className="home-bank-type-label">Exhibit</span>
                          )}
                          {q.type === 'matching' && (
                            <span className="home-bank-type-label">Matching</span>
                          )}
                        </div>
                        <span className="home-bank-chevron">
                          {isExpanded ? '▲' : '▼'}
                        </span>
                      </div>

                      <div className="home-bank-question">
                        {renderFormattedText(q.question, `bank-q-${q.id}`)}
                      </div>

                      {isExpanded && (
                        <div
                          className="home-bank-details"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {q.exhibit && (
                            <img
                              src={q.exhibit}
                              alt="Question exhibit"
                              className="home-bank-exhibit"
                              loading="lazy"
                            />
                          )}
                          {opts && opts.length > 0 && (
                            <ul className="home-bank-options">
                              {opts.map((opt, oIdx) => (
                                <li key={oIdx}>
                                  {renderFormattedText(opt, `bank-opt-${q.id}-${oIdx}`)}
                                </li>
                              ))}
                            </ul>
                          )}
                          {q.type === 'matching' && q.items && (
                            <div className="home-bank-matching-preview">
                              <strong>Items to match:</strong>{' '}
                              {q.items.map((it) => it.text).join(' · ')}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
        {resetModal}
      </div>
    );
  }

  const activeBaseQuestions =
    activeExamId === 'all-out' || activeExamId === QUICK_TRAINING_ID
      ? allQuestions
      : allQuestions.filter((q) => q.category === activeExamId);

  return (
    <div className="gizmo-shell exam-enter">
      {topRouteBar}
      {/* Main Gizmo-style One-by-One Area */}
      <div className="gizmo-main">
        {/* Minimal Progress Bar */}
        <div className="gizmo-topbar">
          <div className="gizmo-topbar-left">
            <button
              type="button"
              className="gizmo-home-btn"
              onClick={handleReturnHome}
            >
              ← Home
            </button>
            <span className={`gizmo-exam-badge ${activeExamId === QUICK_TRAINING_ID ? 'is-quicktrain' : ''}`}>
              {examTitle}
            </span>
            <span className="gizmo-progress-label">
              Question <strong>{currentIndex + 1}</strong> of {totalQuestions}
            </span>
          </div>

          <div className="gizmo-topbar-right">
            {activeExamId !== QUICK_TRAINING_ID && (
              <button
                type="button"
                className="gizmo-home-btn"
                disabled={resettingExamId === activeExamId}
                onClick={() => requestResetExamSession(activeExamId, examTitle, activeBaseQuestions)}
                title="Reset and reshuffle this exam"
              >
                {resettingExamId === activeExamId ? (
                  <span className="btn-spinner-wrap">
                    <span className="btn-inline-spinner" aria-hidden="true" />
                    Resetting...
                  </span>
                ) : (
                  'Reset'
                )}
              </button>
            )}
            <button
              type="button"
              className="gizmo-mobile-nav-btn"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open question list"
            >
              ☰ {answeredCount}/{totalQuestions}
            </button>
          </div>
        </div>

        <div className="gizmo-progress-track" aria-hidden="true">
          <div
            className="gizmo-progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Centered Standalone Question Container with Custom Slim Scrollbar */}
        <div className="gizmo-stage">
          <main
            ref={cardBodyRef}
            className={`gizmo-card custom-scroll ${resettingExamId === activeExamId ? 'is-resetting' : ''}`}
          >
            <QuestionCard
              key={`${activeExamId}-${activeSession?.sessionId ?? 0}-${currentQuestion.id}`}
              question={currentQuestion}
              choiceOrder={activeSession?.choiceOrders?.[currentQuestion.id]}
              globalReveal={false}
              onUpdateScore={handleUpdateScore}
              onRecordAttempt={handleRecordAttempt}
              savedState={savedStates[currentQuestion.id]}
              onSaveState={(state) => handleSaveState(currentQuestion.id, state)}
            />
          </main>

          {/* Pinned Bottom Prev / Next Bar */}
          <div className="gizmo-nav-footer">
            <button
              type="button"
              className="gizmo-nav-btn"
              onClick={handlePrev}
              disabled={currentIndex === 0}
            >
              ← Previous
            </button>

            <span className="gizmo-nav-hint">
              Use ← / → keys to navigate
            </span>

            <button
              type="button"
              className="gizmo-nav-btn gizmo-nav-primary"
              onClick={handleNext}
              disabled={currentIndex === totalQuestions - 1}
            >
              Next →
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      {mobileNavOpen && (
        <div
          className="pdf-sidenav-backdrop"
          onClick={() => setMobileNavOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Custom Right Side Navigation Docked to the Right Edge (Drawer on Mobile) */}
      <aside
        className={`pdf-sidenav ${mobileNavOpen ? 'is-mobile-open' : ''}`}
        aria-label="Question navigation"
      >
        <div className="pdf-sidenav-header">
          <div className="pdf-sidenav-header-left">
            <span className="pdf-sidenav-title">Q#</span>
            <span className="pdf-sidenav-count">
              {answeredCount}/{totalQuestions}
            </span>
          </div>
          <button
            type="button"
            className="pdf-sidenav-mobile-close"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close question list"
          >
            ✕
          </button>
        </div>

        <div className="pdf-sidenav-list custom-scroll">
          {examQuestions.slice(0, visibleNavCount).map((q, idx) => {
            const status = scores[q.id];
            const isActive = idx === currentIndex;
            let tileClass = 'pdf-nav-tile pdf-nav-tile-enter';
            if (isActive) tileClass += ' is-active';
            if (status === true) tileClass += ' is-correct';
            else if (status === false) tileClass += ' is-wrong';

            return (
              <button
                key={q.id}
                ref={isActive ? activeNavRef : null}
                type="button"
                className={tileClass}
                onClick={() => goToIndex(idx)}
                title={`Question ${idx + 1}${q.exhibit ? ' (Exhibit)' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </aside>
      {resetModal}
      {exitQuickTrainingModal}
    </div>
  );
}
