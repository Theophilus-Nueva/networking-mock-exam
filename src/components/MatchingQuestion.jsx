import React, { useState, useRef, useLayoutEffect } from 'react';
import { playSuccessDing, playWrongSound } from '../utils/sound';
import { renderFormattedText } from '../utils/formatCommands';

const PASTEL_PALETTE = [
  { color: '#bbf7d0', textColor: '#14532d' }, // A - Mint
  { color: '#fce7f3', textColor: '#831843' }, // B - Pink
  { color: '#e4eed8', textColor: '#365314' }, // C - Sage
  { color: '#ddd6fe', textColor: '#4c1d95' }, // D - Lavender
  { color: '#fed7aa', textColor: '#7c2d12' }, // E - Peach
  { color: '#bae6fd', textColor: '#0c4a6e' }, // F - Sky
  { color: '#fef08a', textColor: '#713f12' }  // G - Lemon
];

export function MatchingQuestion({
  question,
  choiceOrder,
  globalReveal,
  onUpdateScore,
  onRecordAttempt,
  savedState,
  onSaveState
}) {
  const isGrouped = question.matchingStyle === 'grouped';

  const boardRef = useRef(null);
  const leftDotRefs = useRef({});
  const rightDotRefs = useRef({});
  const [lineCoords, setLineCoords] = useState([]);

  // Selected source item for click-to-connect or drag
  const [selectedItemId, setSelectedItemId] = useState(null);
  // Placed items:
  // Standard matching: { [targetId]: itemId }
  // Grouped matching: { [`${groupId}_${slotIndex}`]: itemId }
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

  // Apply saved randomized order for items, targets, and groups if provided
  const orderedItems = (() => {
    if (
      Array.isArray(choiceOrder?.itemIds) &&
      choiceOrder.itemIds.length === question.items.length
    ) {
      const byId = new Map(question.items.map((it) => [it.id, it]));
      const mapped = choiceOrder.itemIds.map((id) => byId.get(id)).filter(Boolean);
      if (mapped.length === question.items.length) return mapped;
    }
    return question.items;
  })();

  const orderedTargets = (() => {
    if (!Array.isArray(question.targets)) return [];
    if (
      Array.isArray(choiceOrder?.targetIds) &&
      choiceOrder.targetIds.length === question.targets.length
    ) {
      const byId = new Map(question.targets.map((t) => [t.id, t]));
      const mapped = choiceOrder.targetIds.map((id) => byId.get(id)).filter(Boolean);
      if (mapped.length === question.targets.length) return mapped;
    }
    return question.targets;
  })();

  const orderedGroups = (() => {
    if (!Array.isArray(question.groups)) return [];
    if (
      Array.isArray(choiceOrder?.groupIds) &&
      choiceOrder.groupIds.length === question.groups.length
    ) {
      const byId = new Map(question.groups.map((g) => [g.id, g]));
      const mapped = choiceOrder.groupIds.map((id) => byId.get(id)).filter(Boolean);
      if (mapped.length === question.groups.length) return mapped;
    }
    return question.groups;
  })();

  // Enrich every source item with sequential letter (A, B, C...) & pastel palette
  const styledItems = orderedItems.map((it, idx) => {
    const palette = PASTEL_PALETTE[idx % PASTEL_PALETTE.length];
    return {
      ...it,
      letter: String.fromCharCode(65 + idx),
      color: palette.color,
      textColor: palette.textColor
    };
  });

  const itemsById = {};
  styledItems.forEach((it) => {
    itemsById[it.id] = it;
  });

  const placedItemIds = new Set(Object.values(placements));

  const handlePlaceItem = (slotKey, itemId) => {
    if (!itemId || submitted) return;

    const nextPlacements = { ...placements };

    // Remove item from any other slot so each source item connects cleanly to one slot
    Object.keys(nextPlacements).forEach((k) => {
      if (nextPlacements[k] === itemId) {
        delete nextPlacements[k];
      }
    });

    nextPlacements[slotKey] = itemId;
    setPlacements(nextPlacements);
    setSelectedItemId(null);
    persist({ placements: nextPlacements });
  };

  const handleClearSlot = (slotKey, e) => {
    if (e) e.stopPropagation();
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
                ? `${itemsById[itemId].letter} ("${itemsById[itemId].text}") belongs under "${correctGroup.label}".`
                : `${itemsById[itemId].letter} ("${itemsById[itemId].text}") does not belong in "${group.label}".`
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
          const expected = itemsById[target.correctItemId];
          errors.push(
            `"${target.prompt}" matches ${expected?.letter} (${expected?.text}).`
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

  const allCompleted = submitted && wrongDetails.length === 0;

  // Measure left/right circle coordinates for SVG connector lines
  useLayoutEffect(() => {
    const computeLines = () => {
      const board = boardRef.current;
      if (!board) return;
      const boardRect = board.getBoundingClientRect();
      const lines = [];

      const slotEntries = [];
      if (isGrouped) {
        question.groups.forEach((group) => {
          for (let i = 0; i < group.slots; i++) {
            const slotKey = `${group.id}_${i}`;
            const itemId = placements[slotKey] || (globalReveal ? group.correctItems[i] : null);
            slotEntries.push({ slotKey, itemId });
          }
        });
      } else {
        question.targets.forEach((target) => {
          const slotKey = target.id;
          const itemId = placements[slotKey] || (globalReveal ? target.correctItemId : null);
          slotEntries.push({ slotKey, itemId });
        });
      }

      slotEntries.forEach(({ slotKey, itemId }) => {
        if (!itemId) return;
        const leftEl = leftDotRefs.current[itemId];
        const rightEl = rightDotRefs.current[slotKey];
        if (!leftEl || !rightEl) return;

        const lr = leftEl.getBoundingClientRect();
        const rr = rightEl.getBoundingClientRect();

        lines.push({
          key: `${itemId}-${slotKey}`,
          x1: lr.left + lr.width / 2 - boardRect.left,
          y1: lr.top + lr.height / 2 - boardRect.top,
          x2: rr.left + rr.width / 2 - boardRect.left,
          y2: rr.top + rr.height / 2 - boardRect.top,
          status: submitted ? slotStatus[slotKey] : null
        });
      });

      setLineCoords(lines);
    };

    computeLines();

    let ro = null;
    if (typeof ResizeObserver !== 'undefined' && boardRef.current) {
      ro = new ResizeObserver(computeLines);
      ro.observe(boardRef.current);
    }
    window.addEventListener('resize', computeLines);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', computeLines);
    };
  }, [isGrouped, placements, submitted, slotStatus, globalReveal, question.groups, question.targets]);

  return (
    <div className="netacad-matching-wrapper">
      <div className="netacad-matching-instructions">
        <span>
          Click a lettered item on the left (or drag it) and click a slot on the right to connect. Click a connected slot to disconnect.
        </span>
      </div>

      <div
        className={`connect-matching-board ${isGrouped ? 'is-grouped-board' : 'is-paired-board'}`}
        ref={boardRef}
      >
        {/* SVG Connecting Lines Layer */}
        <svg className="connect-lines-svg" aria-hidden="true">
          {lineCoords.map((ln) => (
            <line
              key={ln.key}
              x1={ln.x1}
              y1={ln.y1}
              x2={ln.x2}
              y2={ln.y2}
              className={`connect-line ${ln.status === 'correct' ? 'is-correct' : ''} ${
                ln.status === 'wrong' ? 'is-wrong' : ''
              }`}
            />
          ))}
        </svg>

        {isGrouped ? (
          <>
            {/* Left Column: Pastel Lettered Source Items */}
            <div className="connect-col-left">
              {styledItems.map((item) => {
                const isSelected = selectedItemId === item.id;
                const isConnected = placedItemIds.has(item.id);
                return (
                  <div
                    key={item.id}
                    draggable={!submitted}
                    onDragStart={(e) => {
                      if (submitted) return;
                      e.dataTransfer.setData('text/plain', item.id);
                      setSelectedItemId(item.id);
                    }}
                    onClick={() => {
                      if (submitted) return;
                      setSelectedItemId(isSelected ? null : item.id);
                    }}
                    className={`connect-item-card ${isSelected ? 'is-selected' : ''} ${
                      isConnected ? 'is-connected' : ''
                    }`}
                  >
                    <span className="connect-item-text">{item.text}</span>
                    <span
                      ref={(el) => {
                        leftDotRefs.current[item.id] = el;
                      }}
                      className={`connect-letter-dot ${isSelected ? 'is-selected' : ''}`}
                      style={{
                        backgroundColor: item.color,
                        color: item.textColor
                      }}
                    >
                      {item.letter}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Right Column: Grouped Target Boxes */}
            <div className="connect-col-right">
              {orderedGroups.map((group) => (
                <div key={group.id} className="connect-group-box">
                  <div className="connect-group-title">{group.label}</div>
                  <div className="connect-group-slots">
                    {Array.from({ length: group.slots }).map((_, idx) => {
                      const slotKey = `${group.id}_${idx}`;
                      const placedItemId = placements[slotKey];
                      const revealItemId = globalReveal ? group.correctItems[idx] : null;
                      const activeItem = placedItemId
                        ? itemsById[placedItemId]
                        : revealItemId
                        ? itemsById[revealItemId]
                        : null;
                      const status = submitted ? slotStatus[slotKey] : null;

                      return (
                        <div
                          key={slotKey}
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={(e) => {
                            e.preventDefault();
                            const droppedId = e.dataTransfer.getData('text/plain') || selectedItemId;
                            handlePlaceItem(slotKey, droppedId);
                          }}
                          onClick={(e) => {
                            if (submitted) return;
                            if (selectedItemId) {
                              handlePlaceItem(slotKey, selectedItemId);
                            } else if (placedItemId) {
                              handleClearSlot(slotKey, e);
                            }
                          }}
                          className={`connect-target-card connect-group-slot-card ${status || ''} ${
                            selectedItemId && !submitted ? 'is-drop-ready' : ''
                          }`}
                        >
                          <span
                            ref={(el) => {
                              rightDotRefs.current[slotKey] = el;
                            }}
                            className={`connect-letter-dot connect-target-dot ${
                              activeItem ? 'is-filled' : 'is-empty'
                            }`}
                            style={
                              activeItem
                                ? {
                                    backgroundColor: activeItem.color,
                                    color: activeItem.textColor
                                  }
                                : undefined
                            }
                          >
                            {activeItem ? activeItem.letter : ''}
                          </span>
                          <span
                            className={
                              activeItem ? 'connect-target-text' : 'connect-target-placeholder'
                            }
                          >
                            {activeItem ? activeItem.text : 'Target'}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          /* Paired 2-Column Grid so Left & Right Cards Always Match Width & Height */
          Array.from({
            length: Math.max(styledItems.length, orderedTargets.length)
          }).map((_, rowIdx) => {
            const item = styledItems[rowIdx];
            const target = orderedTargets[rowIdx];
            const isSelected = item && selectedItemId === item.id;
            const isConnected = item && placedItemIds.has(item.id);

            const slotKey = target ? target.id : null;
            const placedItemId = slotKey ? placements[slotKey] : null;
            const revealItemId = target && globalReveal ? target.correctItemId : null;
            const activeItem = placedItemId
              ? itemsById[placedItemId]
              : revealItemId
              ? itemsById[revealItemId]
              : null;
            const status = slotKey && submitted ? slotStatus[slotKey] : null;

            return (
              <React.Fragment key={`row-${rowIdx}`}>
                {item ? (
                  <div
                    draggable={!submitted}
                    onDragStart={(e) => {
                      if (submitted) return;
                      e.dataTransfer.setData('text/plain', item.id);
                      setSelectedItemId(item.id);
                    }}
                    onClick={() => {
                      if (submitted) return;
                      setSelectedItemId(isSelected ? null : item.id);
                    }}
                    className={`connect-item-card ${isSelected ? 'is-selected' : ''} ${
                      isConnected ? 'is-connected' : ''
                    }`}
                  >
                    <span className="connect-item-text">{item.text}</span>
                    <span
                      ref={(el) => {
                        leftDotRefs.current[item.id] = el;
                      }}
                      className={`connect-letter-dot ${isSelected ? 'is-selected' : ''}`}
                      style={{
                        backgroundColor: item.color,
                        color: item.textColor
                      }}
                    >
                      {item.letter}
                    </span>
                  </div>
                ) : (
                  <div className="connect-empty-cell" aria-hidden="true" />
                )}

                {target ? (
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const droppedId = e.dataTransfer.getData('text/plain') || selectedItemId;
                      handlePlaceItem(slotKey, droppedId);
                    }}
                    onClick={(e) => {
                      if (submitted) return;
                      if (selectedItemId) {
                        handlePlaceItem(slotKey, selectedItemId);
                      } else if (placedItemId) {
                        handleClearSlot(slotKey, e);
                      }
                    }}
                    className={`connect-target-card ${status || ''} ${
                      selectedItemId && !submitted ? 'is-drop-ready' : ''
                    }`}
                  >
                    <span
                      ref={(el) => {
                        rightDotRefs.current[slotKey] = el;
                      }}
                      className={`connect-letter-dot connect-target-dot ${
                        activeItem ? 'is-filled' : 'is-empty'
                      }`}
                      style={
                        activeItem
                          ? {
                              backgroundColor: activeItem.color,
                              color: activeItem.textColor
                            }
                          : undefined
                      }
                    >
                      {activeItem ? activeItem.letter : ''}
                    </span>
                    <span className="connect-target-text">{target.prompt}</span>
                  </div>
                ) : (
                  <div className="connect-empty-cell" aria-hidden="true" />
                )}
              </React.Fragment>
            );
          })
        )}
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
