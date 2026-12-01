import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { MatchingQuestion } from './MatchingQuestion';
import { playSuccessDing, playWrongSound } from '../utils/sound';
import { renderFormattedLine, renderFormattedText } from '../utils/formatCommands';

export function QuestionCard({
  question,
  choiceOrder,
  globalReveal,
  onUpdateScore,
  onRecordAttempt,
  savedState,
  onSaveState
}) {
  const [activeCaseIndex, setActiveCaseIndex] = useState(savedState?.activeCaseIndex ?? 0);

  // Selected option indices
  const [selectedOptions, setSelectedOptions] = useState(savedState?.selectedOptions ?? []);
  // Whether the user has clicked Submit
  const [submitted, setSubmitted] = useState(savedState?.submitted ?? false);
  // Whether the user has already recorded first-attempt score for this question
  const [hasScored, setHasScored] = useState(savedState?.hasScored ?? false);
  const [zoomData, setZoomData] = useState(null); // { top, left, width, height, dx, dy, scale }
  const [zoomActive, setZoomActive] = useState(false);
  const imgRef = useRef(null);
  const closeTimerRef = useRef(null);

  const isTouchOrMobile = () => {
    if (typeof window === 'undefined') return true;
    return (
      window.matchMedia('(hover: none), (pointer: coarse)').matches ||
      window.innerWidth <= 768
    );
  };

  const handleOpenZoom = () => {
    if (isTouchOrMobile() || !imgRef.current) return;
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);

    const rect = imgRef.current.getBoundingClientRect();
    const scale = Math.min(
      1.25,
      (window.innerWidth * 0.92) / rect.width,
      (window.innerHeight * 0.9) / rect.height
    );
    const dx = window.innerWidth / 2 - (rect.left + rect.width / 2);
    const dy = window.innerHeight / 2 - (rect.top + rect.height / 2);

    setZoomData({
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
      dx,
      dy,
      scale
    });
    setZoomActive(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setZoomActive(true);
      });
    });
  };

  const handleCloseZoom = () => {
    if (!zoomData || !zoomActive) return;
    setZoomActive(false);
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setZoomData(null);
    }, 300);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!zoomData) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleCloseZoom();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomData, zoomActive]);

  const persist = (overrides) => {
    if (!onSaveState) return;
    onSaveState({
      activeCaseIndex,
      selectedOptions,
      submitted,
      hasScored,
      ...overrides
    });
  };

  const hasCases = Array.isArray(question.cases) && question.cases.length > 0;
  const activeOptions = hasCases
    ? question.cases[activeCaseIndex].options
    : question.options;
  const activeAnswer = hasCases
    ? question.cases[activeCaseIndex].answer
    : question.answer;

  const displayOptionIndices = (() => {
    if (!Array.isArray(activeOptions)) return [];
    const candidate = hasCases ? choiceOrder?.cases?.[activeCaseIndex] : choiceOrder;
    if (
      Array.isArray(candidate) &&
      candidate.length === activeOptions.length &&
      candidate.every((i) => typeof i === 'number' && i >= 0 && i < activeOptions.length)
    ) {
      return candidate;
    }
    return activeOptions.map((_, idx) => idx);
  })();

  const isMulti = question.type === 'multiple';
  const maxSelections = question.chooseCount || (activeAnswer ? activeAnswer.length : 1);
  const requiredSelections = isMulti ? maxSelections : 1;

  const handleCaseChange = (idx) => {
    setActiveCaseIndex(idx);
    setSelectedOptions([]);
    setSubmitted(false);
    persist({ activeCaseIndex: idx, selectedOptions: [], submitted: false });
  };

  const handleOptionClick = (optIdx) => {
    if (submitted) return;

    let nextSelected;
    if (!isMulti) {
      nextSelected = [optIdx];
    } else if (selectedOptions.includes(optIdx)) {
      nextSelected = selectedOptions.filter((i) => i !== optIdx);
    } else if (selectedOptions.length >= maxSelections) {
      // Cisco NetAcad behavior: replace the most recently selected option
      nextSelected = [...selectedOptions.slice(0, maxSelections - 1), optIdx];
    } else {
      nextSelected = [...selectedOptions, optIdx];
    }
    setSelectedOptions(nextSelected);
    persist({ selectedOptions: nextSelected });
  };

  const isCompletedCorrectly =
    question.type !== 'matching' &&
    activeAnswer &&
    activeAnswer.every((ansIdx) => selectedOptions.includes(ansIdx)) &&
    selectedOptions.every((selIdx) => activeAnswer.includes(selIdx));

  const handleSubmit = () => {
    if (selectedOptions.length < requiredSelections || submitted) return;
    setSubmitted(true);

    if (isCompletedCorrectly) {
      playSuccessDing();
    } else {
      playWrongSound();
    }

    if (onRecordAttempt) {
      onRecordAttempt(question.id, isCompletedCorrectly);
    }

    const nextHasScored = true;
    if (!hasScored) {
      setHasScored(true);
      onUpdateScore(question.id, isCompletedCorrectly);
    }
    persist({ submitted: true, hasScored: nextHasScored });
  };

  const handleResetQuestion = () => {
    setSelectedOptions([]);
    setSubmitted(false);
    persist({ selectedOptions: [], submitted: false });
  };

  const isRevealed = submitted || globalReveal;
  const wrongSelectedOptions = submitted
    ? selectedOptions.filter((idx) => !activeAnswer.includes(idx))
    : [];

  return (
    <article className="itexam-question-block" id={`question-${question.id}`}>
      {/* Question Heading */}
      <h3 className="itexam-question-title">
        {question.question.split('\n').map((line, idx) =>
          line.startsWith('ip route') || line.startsWith('ipv6 route') ? (
            <div key={idx} className="itexam-terminal-snippet">
              <div className="itexam-terminal-bar">
                <span>Terminal</span>
                <span className="itexam-terminal-copy">Copy</span>
              </div>
              <pre>{line}</pre>
            </div>
          ) : (
            <React.Fragment key={idx}>
              {idx > 0 && <br />}
              {renderFormattedLine(line, `q-${question.id}-${idx}`)}
            </React.Fragment>
          )
        )}
      </h3>

      {/* Exhibit image if present */}
      {question.exhibit && (
        <>
          <figure className="itexam-exhibit-figure">
            <img
              ref={imgRef}
              src={question.exhibit}
              alt={`Question ${question.id} Exhibit`}
              className="itexam-exhibit-img"
              style={{ visibility: zoomData ? 'hidden' : 'visible' }}
              onClick={handleOpenZoom}
              title="Click to enlarge"
            />
            {question.exhibitCaption && (
              <figcaption className="itexam-exhibit-caption">
                {question.exhibitCaption}
              </figcaption>
            )}
          </figure>
          {zoomData &&
            createPortal(
              <div
                className={`itexam-exhibit-lightbox ${zoomActive ? 'is-active' : ''}`}
                onClick={handleCloseZoom}
                role="dialog"
                aria-modal="true"
                aria-label={`Question ${question.id} Exhibit enlarged`}
              >
                <img
                  src={question.exhibit}
                  alt={`Question ${question.id} Exhibit`}
                  className="itexam-exhibit-lightbox-img"
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    top: `${zoomData.top}px`,
                    left: `${zoomData.left}px`,
                    width: `${zoomData.width}px`,
                    height: `${zoomData.height}px`,
                    transform: zoomActive
                      ? `translate(${zoomData.dx}px, ${zoomData.dy}px) scale(${zoomData.scale})`
                      : 'translate(0px, 0px) scale(1)'
                  }}
                />
              </div>,
              document.body
            )}
        </>
      )}

      {/* Case Tabs for questions with multiple variants (e.g. Q122, Q131) */}
      {hasCases && (
        <div className="itexam-case-tabs">
          <span className="itexam-case-label">Exam Variant:</span>
          {question.cases.map((c, idx) => (
            <button
              key={c.label}
              type="button"
              onClick={() => handleCaseChange(idx)}
              className={`itexam-case-tab ${activeCaseIndex === idx ? 'active' : ''}`}
            >
              {c.label}
            </button>
          ))}
        </div>
      )}

      {/* Matching vs Multiple Choice / Single Choice */}
      {question.type === 'matching' ? (
        <MatchingQuestion
          question={question}
          choiceOrder={choiceOrder}
          globalReveal={globalReveal}
          onUpdateScore={onUpdateScore}
          onRecordAttempt={onRecordAttempt}
          savedState={savedState}
          onSaveState={onSaveState}
        />
      ) : (
        <>
          <ul className="itexam-options-list">
            {displayOptionIndices.map((idx) => {
              const optText = activeOptions[idx];
              const isSelected = selectedOptions.includes(idx);
              const isCorrect = activeAnswer.includes(idx);
              const showAsCorrect = isRevealed && isCorrect;
              const showAsWrong = submitted && isSelected && !isCorrect;

              let itemClass = 'itexam-option-item';
              if (!isRevealed && isSelected) itemClass += ' option-selected';
              if (showAsCorrect) itemClass += ' option-correct';
              if (showAsWrong) itemClass += ' option-wrong';
              if (submitted) itemClass += ' option-locked';

              return (
                <li
                  key={idx}
                  onClick={() => handleOptionClick(idx)}
                  className={itemClass}
                >
                  <div className="itexam-option-control">
                    <input
                      type={isMulti ? 'checkbox' : 'radio'}
                      name={`q-${question.id}`}
                      checked={isSelected || (globalReveal && isCorrect)}
                      onChange={() => {}}
                      className="itexam-input-control"
                    />
                  </div>
                  <div className="itexam-option-text">
                    {renderFormattedText(optText, `q-${question.id}-opt-${idx}`)}
                  </div>
                  <div className="itexam-option-status-icon">
                    {showAsCorrect && (
                      <span className="status-tag correct-tag" title="Correct Answer">
                        ✓ Correct
                      </span>
                    )}
                    {showAsWrong && (
                      <span className="status-tag wrong-tag" title="Incorrect Answer">
                        ✗ Incorrect
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Submit / Try Again Row */}
          <div className="itexam-submit-row">
            {!submitted ? (
              <button
                type="button"
                className="itexam-submit-btn"
                onClick={handleSubmit}
                disabled={selectedOptions.length < requiredSelections}
              >
                Submit Answer
              </button>
            ) : (
              <button
                type="button"
                className="itexam-tryagain-btn"
                onClick={handleResetQuestion}
              >
                Try Again
              </button>
            )}
          </div>

          {/* Wrong Answer Feedback Banner (after submit) */}
          {submitted && !isCompletedCorrectly && (
            <div className="immediate-wrong-banner" role="alert">
              <div className="immediate-wrong-title">
                ✗ Incorrect{wrongSelectedOptions.length > 0 ? `: "${wrongSelectedOptions.map((i) => activeOptions[i]).join('", "')}"` : ' Selection'}
              </div>
              <div className="immediate-wrong-explanation">
                <strong>Explanation ({question.topic}):</strong>{' '}
                {renderFormattedText(question.explanation, `q-${question.id}-wexp`)}
              </div>
              <div className="immediate-wrong-correct-hint">
                <strong>Correct {activeAnswer.length > 1 ? 'Answers' : 'Answer'}:</strong>{' '}
                {activeAnswer.map((aIdx, i) => (
                  <React.Fragment key={aIdx}>
                    {i > 0 && ' | '}
                    {renderFormattedText(activeOptions[aIdx], `q-${question.id}-hint-${aIdx}`)}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}

          {/* Green-Bordered Explanation Box (shown on correct submit or global reveal) */}
          {((submitted && isCompletedCorrectly) || globalReveal) && (
            <div className="itexam-explanation-box">
              <div className="itexam-explanation-header">
                <strong>Explanation:</strong> {question.topic}
                {submitted && isCompletedCorrectly && (
                  <span className="correct-badge">✓ Correct!</span>
                )}
              </div>
              <div className="itexam-explanation-text">
                {renderFormattedText(question.explanation, `q-${question.id}-exp`)}
              </div>
            </div>
          )}
        </>
      )}
    </article>
  );
}
