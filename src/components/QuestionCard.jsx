import React, { useState } from 'react';
import { MatchingQuestion } from './MatchingQuestion';
import { playSuccessDing, playWrongSound } from '../utils/sound';

export function QuestionCard({ question, globalReveal, onUpdateScore, savedState, onSaveState }) {
  const [activeCaseIndex, setActiveCaseIndex] = useState(savedState?.activeCaseIndex ?? 0);

  // Selected option indices
  const [selectedOptions, setSelectedOptions] = useState(savedState?.selectedOptions ?? []);
  // Whether the user has clicked Submit
  const [submitted, setSubmitted] = useState(savedState?.submitted ?? false);
  // Whether the user has already recorded first-attempt score for this question
  const [hasScored, setHasScored] = useState(savedState?.hasScored ?? false);
  const [zoomed, setZoomed] = useState(false);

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

  const isMulti = question.type === 'multiple';
  const maxSelections = question.chooseCount || (activeAnswer ? activeAnswer.length : 1);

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
    if (selectedOptions.length === 0 || submitted) return;
    setSubmitted(true);

    if (isCompletedCorrectly) {
      playSuccessDing();
    } else {
      playWrongSound();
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
              {line}
            </React.Fragment>
          )
        )}
      </h3>

      {/* Exhibit image if present */}
      {question.exhibit && (
        <>
          <figure className="itexam-exhibit-figure">
            <img
              src={question.exhibit}
              alt={`Question ${question.id} Exhibit`}
              className="itexam-exhibit-img"
              onClick={() => setZoomed(true)}
              title="Click to enlarge"
            />
            {question.exhibitCaption && (
              <figcaption className="itexam-exhibit-caption">
                {question.exhibitCaption}
              </figcaption>
            )}
          </figure>
          {zoomed && (
            <div
              className="itexam-exhibit-lightbox"
              onClick={() => setZoomed(false)}
              role="dialog"
              aria-label={`Question ${question.id} Exhibit enlarged`}
            >
              <img
                src={question.exhibit}
                alt={`Question ${question.id} Exhibit`}
              />
            </div>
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
          globalReveal={globalReveal}
          onUpdateScore={onUpdateScore}
          savedState={savedState}
          onSaveState={onSaveState}
        />
      ) : (
        <>
          <ul className="itexam-options-list">
            {activeOptions.map((optText, idx) => {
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
                    {optText.split('\n').map((line, lIdx) => (
                      <React.Fragment key={lIdx}>
                        {lIdx > 0 && <br />}
                        {line}
                      </React.Fragment>
                    ))}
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
                disabled={selectedOptions.length === 0}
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
                <strong>Explanation ({question.topic}):</strong> {question.explanation}
              </div>
              <div className="immediate-wrong-correct-hint">
                <strong>Correct {activeAnswer.length > 1 ? 'Answers' : 'Answer'}:</strong>{' '}
                {activeAnswer.map((aIdx) => activeOptions[aIdx]).join(' | ')}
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
                {question.explanation.split('\n').map((line, idx) => (
                  <React.Fragment key={idx}>
                    {idx > 0 && <br />}
                    {line}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </article>
  );
}
