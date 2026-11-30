import React, { useState } from 'react';
import { playSuccessDing, playWrongSound } from '../utils/sound';
import { renderFormattedText } from '../utils/formatCommands';

export function MatchingQuestion({
  question,
  globalReveal,
  onUpdateScore,
  onRecordAttempt,
  savedState,
  onSaveState
}) {
  const isGrouped = question.matchingStyle === 'grouped';

  // Selected source item for click-to-place or drag
  const [selectedItemId, setSelectedItemId] = useState(null);
  // Placed items:
  // For standard matching: { [targetId]: itemId }
  // For grouped matching: { [`${groupId}_${slotIndex}`]: itemId }
  const [placements, setPlacements] = useState(savedState?.placements ?? {});
  // Per-slot status after submit: { [slotKey]: 'correct' | 'wrong' }
  const [slotStatus, setSlotStatus] = useState(savedState?.slotStatus ?? {});
  const [submitted, setSubmitted] = useState(savedState?.submitted ?? false);
  const [wrongDetails, setWrongDetails] = useState(savedState?.wrongDetails ?? []);
  const [hasScored, setHasScored] = useState(savedState?.hasScored ?? false);

  const persist = (overrides) => {
    if (!onSaveState) return;
    onSaveState({
      placements,
      slotStatus,
      submitted,
      wrongDetails,
      hasScored,
      ...overrides
    });
  };

  const itemsById = {};
  question.items.forEach((it) => {
    itemsById[it.id] = it;
  });

  // Which item IDs are currently placed in any slot
  const placedItemIds = new Set(Object.values(placements));

  const handlePlaceItem = (slotKey, itemId, targetMeta) => {
    if (!itemId || submitted) return;

    const nextPlacements = { ...placements };

    if (isGrouped) {
      const group = targetMeta;
      // Prevent placing duplicate item in the same group
      for (let i = 0; i < group.slots; i++) {
        const k = `${group.id}_${i}`;
        if (k !== slotKey && nextPlacements[k] === itemId) {
          return;
        }
      }
    } else {
      // Remove item from any other slot so each option is placed once
      Object.keys(nextPlacements).forEach((k) => {
        if (nextPlacements[k] === itemId) {
          delete nextPlacements[k];
        }
      });
    }

    nextPlacements[slotKey] = itemId;
    setPlacements(nextPlacements);
    setSelectedItemId(null);
    persist({ placements: nextPlacements });
  };

  const handleClearSlot = (slotKey, e) => {
    e.stopPropagation();
    if (submitted) return;
    const nextPlacements = { ...placements };
    delete nextPlacements[slotKey];
    setPlacements(nextPlacements);
    persist({ placements: nextPlacements });
  };

  const handleSubmit = () => {
    if (submitted || Object.keys(placements).length === 0) return;

    const nextStatus = {};
    const errors = [];
    let allCorrect = true;

    if (isGrouped) {
      question.groups.forEach((group) => {
        for (let i = 0; i < group.slots; i++) {
          const slotKey = `${group.id}_${i}`;
          const itemId = placements[slotKey];
          if (!itemId) {
            allCorrect = false;
            nextStatus[slotKey] = 'wrong';
            errors.push(`Missing an item under "${group.label}".`);
          } else if (group.correctItems.includes(itemId)) {
            nextStatus[slotKey] = 'correct';
          } else {
            allCorrect = false;
            nextStatus[slotKey] = 'wrong';
            const correctGroup = question.groups.find((g) => g.correctItems.includes(itemId));
            errors.push(
              correctGroup
                ? `"${itemsById[itemId].text}" belongs under "${correctGroup.label}".`
                : `"${itemsById[itemId].text}" does not belong in "${group.label}".`
            );
          }
        }
      });
    } else {
      question.targets.forEach((target) => {
        const slotKey = target.id;
        const itemId = placements[slotKey];
        if (target.correctItemId === null) {
          if (itemId) {
            allCorrect = false;
            nextStatus[slotKey] = 'wrong';
            errors.push(`"${target.prompt}" is an unused target.`);
          }
        } else if (itemId === target.correctItemId) {
          nextStatus[slotKey] = 'correct';
        } else {
          allCorrect = false;
          nextStatus[slotKey] = 'wrong';
          errors.push(
            `"${target.prompt}" matches "${itemsById[target.correctItemId]?.text}".`
          );
        }
      });
    }

    setSlotStatus(nextStatus);
    setWrongDetails(errors);
    setSubmitted(true);

    if (allCorrect) {
      playSuccessDing();
    } else {
      playWrongSound();
    }

    if (onRecordAttempt) {
      onRecordAttempt(question.id, allCorrect);
    }

    if (!hasScored) {
      setHasScored(true);
      onUpdateScore(question.id, allCorrect);
    }
    persist({
      slotStatus: nextStatus,
      wrongDetails: errors,
      submitted: true,
      hasScored: true
    });
  };

  const handleReset = () => {
    setPlacements({});
    setSlotStatus({});
    setSelectedItemId(null);
    setSubmitted(false);
    setWrongDetails([]);
    persist({
      placements: {},
      slotStatus: {},
      submitted: false,
      wrongDetails: []
    });
  };

  const allCompleted =
    submitted && wrongDetails.length === 0;

  return (
    <div className="netacad-matching-wrapper">
      <div className="netacad-matching-instructions">
        <span>
          Click an option on the left (or drag it) and click a target box on the right to match.
        </span>
        {Object.keys(placements).length > 0 && (
          <button type="button" className="netacad-reset-btn" onClick={handleReset}>
            Reset Matching
          </button>
        )}
      </div>

      <div className="netacad-matching-grid">
        {/* Left Column: Source Options */}
        <div className="netacad-source-column">
          {question.items.map((item) => {
            const isPlaced = placedItemIds.has(item.id);
            const isSelected = selectedItemId === item.id;
            return (
              <div
                key={item.id}
                draggable={!isPlaced && !submitted}
                onDragStart={(e) => {
                  if (submitted) return;
                  e.dataTransfer.setData('text/plain', item.id);
                  setSelectedItemId(item.id);
                }}
                onClick={() => {
                  if (!isPlaced && !submitted) {
                    setSelectedItemId(isSelected ? null : item.id);
                  }
                }}
                className={`netacad-source-item ${isSelected ? 'selected' : ''} ${
                  isPlaced ? 'placed' : ''
                }`}
              >
                {item.text}
              </div>
            );
          })}
        </div>

        {/* Right Column: Target Slots */}
        <div className="netacad-target-column">
          {isGrouped
            ? question.groups.map((group) => (
                <div key={group.id} className="netacad-group-box">
                  <div className="netacad-group-title">{group.label}</div>
                  {Array.from({ length: group.slots }).map((_, idx) => {
                    const slotKey = `${group.id}_${idx}`;
                    const placedItemId = placements[slotKey];
                    const status = slotStatus[slotKey];
                    const revealItemId = globalReveal ? group.correctItems[idx] : null;
                    const displayItem = placedItemId
                      ? itemsById[placedItemId]
                      : revealItemId
                      ? itemsById[revealItemId]
                      : null;

                    return (
                      <div
                        key={slotKey}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          const droppedId = e.dataTransfer.getData('text/plain') || selectedItemId;
                          handlePlaceItem(slotKey, droppedId, group);
                        }}
                        onClick={() => {
                          if (selectedItemId) {
                            handlePlaceItem(slotKey, selectedItemId, group);
                          }
                        }}
                        className={`netacad-drop-slot ${status || ''} ${
                          selectedItemId && status !== 'correct' ? 'ready-to-drop' : ''
                        } ${globalReveal && !placedItemId ? 'revealed-slot' : ''}`}
                      >
                        {displayItem ? (
                          <div className="netacad-placed-pill">
                            <span>{displayItem.text}</span>
                            {placedItemId && (
                              <button
                                type="button"
                                className="netacad-remove-pill"
                                onClick={(e) => handleClearSlot(slotKey, e)}
                                title="Remove"
                              >
                                ×
                              </button>
                            )}
                          </div>
                        ) : (
                          <span className="netacad-target-placeholder">Target</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))
            : question.targets.map((target) => {
                const slotKey = target.id;
                const placedItemId = placements[slotKey];
                const status = slotStatus[slotKey];
                const revealItemId = globalReveal ? target.correctItemId : null;
                const displayItem = placedItemId
                  ? itemsById[placedItemId]
                  : revealItemId
                  ? itemsById[revealItemId]
                  : null;

                return (
                  <div key={target.id} className="netacad-target-card">
                    <div className="netacad-target-prompt">{target.prompt}</div>
                    <div
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        const droppedId = e.dataTransfer.getData('text/plain') || selectedItemId;
                        handlePlaceItem(slotKey, droppedId, target);
                      }}
                      onClick={() => {
                        if (selectedItemId) {
                          handlePlaceItem(slotKey, selectedItemId, target);
                        }
                      }}
                      className={`netacad-drop-slot ${status || ''} ${
                        selectedItemId && status !== 'correct' ? 'ready-to-drop' : ''
                      } ${globalReveal && !placedItemId && revealItemId ? 'revealed-slot' : ''}`}
                    >
                      {displayItem ? (
                        <div className="netacad-placed-pill">
                          <span>{displayItem.text}</span>
                          {placedItemId && (
                            <button
                              type="button"
                              className="netacad-remove-pill"
                              onClick={(e) => handleClearSlot(slotKey, e)}
                              title="Remove"
                            >
                              ×
                            </button>
                          )}
                        </div>
                      ) : (
                        <span className="netacad-target-placeholder">
                          {selectedItemId ? 'Click to place here' : ''}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
        </div>
      </div>

      {/* Submit / Try Again Row */}
      <div className="itexam-submit-row">
        {!submitted ? (
          <button
            type="button"
            className="itexam-submit-btn"
            onClick={handleSubmit}
            disabled={Object.keys(placements).length === 0}
          >
            Submit Answer
          </button>
        ) : (
          <button
            type="button"
            className="itexam-tryagain-btn"
            onClick={handleReset}
          >
            Try Again
          </button>
        )}
      </div>

      {/* Wrong Match Feedback Alert (after submit) */}
      {submitted && wrongDetails.length > 0 && (
        <div className="immediate-wrong-banner" role="alert">
          <div className="immediate-wrong-title">
            ✗ Some matches are incorrect
          </div>
          <ul style={{ margin: '6px 0 8px 18px', padding: 0 }}>
            {wrongDetails.map((msg, idx) => (
              <li key={idx}>{msg}</li>
            ))}
          </ul>
          <div className="immediate-wrong-explanation">
            <strong>Explanation ({question.topic}):</strong>{' '}
            {renderFormattedText(question.explanation, `m-${question.id}-wexp`)}
          </div>
        </div>
      )}

      {/* Explanation Box (Shown when all matched correctly or global reveal enabled) */}
      {(allCompleted || globalReveal) && (
        <div className="itexam-explanation-box">
          <div className="itexam-explanation-header">
            <strong>Explanation:</strong> {question.topic}
            {allCompleted && <span className="correct-badge">✓ All Matched Correctly</span>}
          </div>
          <div className="itexam-explanation-text">
            {renderFormattedText(question.explanation, `m-${question.id}-exp`)}
          </div>
        </div>
      )}
    </div>
  );
}
