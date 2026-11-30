const WEIGHTS_STORAGE_KEY = 'ccna2_question_weights_v1';

export const MIN_WEIGHT = 0.01;
export const MAX_WEIGHT = 1.0;
export const DEFAULT_WEIGHT = 0.7;
export const CORRECT_DEDUCTION = 0.2;
export const WRONG_BOOST = 0.3;
export const QUICK_TRAINING_SIZE = 15;

function clampWeight(val) {
  const clamped = Math.max(MIN_WEIGHT, Math.min(MAX_WEIGHT, val));
  return Math.round(clamped * 100) / 100;
}

export function loadQuestionWeights(allQuestions) {
  let stored = {};
  try {
    const raw = localStorage.getItem(WEIGHTS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        stored = parsed;
      }
    }
  } catch {
    stored = {};
  }

  // Ensure every question has a valid floating-point weight in [0.01, 1.00]
  const weights = {};
  for (const q of allQuestions) {
    const existing = stored[q.id];
    weights[q.id] =
      typeof existing === 'number' && !Number.isNaN(existing)
        ? clampWeight(existing)
        : DEFAULT_WEIGHT;
  }
  return weights;
}

export function saveQuestionWeights(weights) {
  try {
    localStorage.setItem(WEIGHTS_STORAGE_KEY, JSON.stringify(weights));
  } catch {
    // Ignore storage quota errors
  }
}

export function computeNextWeight(currentWeight, isCorrect) {
  const base =
    typeof currentWeight === 'number' && !Number.isNaN(currentWeight)
      ? currentWeight
      : DEFAULT_WEIGHT;
  if (isCorrect) {
    return clampWeight(base - CORRECT_DEDUCTION);
  }
  return clampWeight(base + WRONG_BOOST);
}

/**
 * Weighted random sampling without replacement.
 * Higher weight (0.01 - 1.00) increases the probability of a question
 * being selected while preserving randomness across sessions.
 */
export function sampleQuickTrainingIds(allQuestions, weights, count = QUICK_TRAINING_SIZE) {
  const pool = allQuestions.map((q) => ({
    id: q.id,
    weight: clampWeight(weights[q.id] ?? DEFAULT_WEIGHT)
  }));

  const targetCount = Math.min(count, pool.length);
  const selectedIds = [];

  for (let i = 0; i < targetCount; i++) {
    let totalWeight = 0;
    for (let j = 0; j < pool.length; j++) {
      totalWeight += pool[j].weight;
    }

    let r = Math.random() * totalWeight;
    let chosenIdx = pool.length - 1;
    for (let j = 0; j < pool.length; j++) {
      r -= pool[j].weight;
      if (r <= 0) {
        chosenIdx = j;
        break;
      }
    }

    selectedIds.push(pool[chosenIdx].id);
    pool.splice(chosenIdx, 1);
  }

  return selectedIds;
}
