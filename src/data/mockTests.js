import { pyqQuestions } from './pyqQuestions.js';
import { SUBJECT_TEST_SET_COUNT } from './study.js';

export { SUBJECT_TEST_SET_COUNT };

const TECHNICAL_SUBJECTS = [
  'Engineering Mathematics',
  'Network Theory',
  'Signals & Systems',
  'Electronic Devices',
  'Analog Circuits',
  'Digital Circuits',
  'Control Systems',
  'Communication Systems',
  'Electromagnetics',
];

const SUBJECT_BY_TEST_NAME = [
  ['General Aptitude', 'General Aptitude'],
  ['Digital Circuits', 'Digital Circuits'],
  ['Digital Electronics', 'Digital Circuits'],
  ['Analog Circuits', 'Analog Circuits'],
  ['Signals & Systems', 'Signals & Systems'],
  ['Communication Systems', 'Communication Systems'],
  ['Control Systems', 'Control Systems'],
  ['Network Theory', 'Network Theory'],
  ['Electronic Devices', 'Electronic Devices'],
  ['Engineering Mathematics', 'Engineering Mathematics'],
  ['Electromagnetics', 'Electromagnetics'],
];

function fnv1a32(value) {
  let hash = 0x811c9dc5;
  const text = String(value);
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function mulberry32(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle(items, rng) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(rng() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

function normalizeQuestion(item, questionId) {
  return {
    ...item,
    source: item.source || (item.subject === 'General Aptitude' ? 'GATE GA PYQ' : 'GATE ECE PYQ'),
    id: questionId,
  };
}

function buildIndicesForSet(poolLength, setSize, setIndex, userSeed, subjectName, usedSignatures) {
  if (setIndex === 0) {
    const first = Array.from({ length: setSize }, (_, i) => i % poolLength);
    usedSignatures.add(first.join(','));
    return first;
  }
  if (setIndex === 1 && poolLength >= setSize * 2) {
    const second = Array.from({ length: setSize }, (_, i) => setSize + i);
    usedSignatures.add([...second].sort((a, b) => a - b).join(','));
    return second;
  }

  const allIndices = Array.from({ length: poolLength }, (_, i) => i);
  for (let attempt = 0; attempt < 64; attempt += 1) {
    const rng = mulberry32(fnv1a32(`${userSeed}:${subjectName}:set${setIndex}:try${attempt}`));
    const chosen = seededShuffle(allIndices, rng).slice(0, setSize);
    const sig = [...chosen].sort((a, b) => a - b).join(',');
    if (!usedSignatures.has(sig)) {
      usedSignatures.add(sig);
      return chosen;
    }
  }

  const fallback = allIndices.slice(0, setSize);
  usedSignatures.add(fallback.join(','));
  return fallback;
}

function pickSubjectSet(subjectName, setIndex, userSeed) {
  const pool = pyqQuestions.filter((item) => item.subject === subjectName);
  const deck = seededShuffle(pool, mulberry32(fnv1a32(`${userSeed}:${subjectName}:deck`)));
  const setSize = Math.min(10, deck.length);
  const usedSignatures = new Set();

  let chosenIndices = [];
  for (let current = 0; current <= setIndex; current += 1) {
    chosenIndices = buildIndicesForSet(deck.length, setSize, current, userSeed, subjectName, usedSignatures);
  }

  const ordered = seededShuffle(
    chosenIndices.map((idx) => deck[idx]),
    mulberry32(fnv1a32(`${userSeed}:${subjectName}:order${setIndex}`)),
  );
  return ordered.map((item, qIndex) => normalizeQuestion(item, `${item.id}-set${setIndex + 1}-q${qIndex + 1}`));
}

function pickFullExamSet(testName, sequence, userSeed) {
  const rng = mulberry32(fnv1a32(`${userSeed}:${testName}:set${sequence}`));
  const gaPool = seededShuffle(pyqQuestions.filter((item) => item.subject === 'General Aptitude'), rng);
  const picked = gaPool.slice(0, 10);
  const usedPrompts = new Set(picked.map((item) => item.question));

  const perSubjectBuckets = seededShuffle(TECHNICAL_SUBJECTS, rng).map((subjectName) =>
    seededShuffle(pyqQuestions.filter((item) => item.subject === subjectName), rng),
  );

  // Distribute 55 technical PYQs across all 9 GATE ECE subjects round-robin, then fill any remaining slots.
  let round = 0;
  while (picked.length < 65 && round < 60) {
    let added = false;
    for (const bucket of perSubjectBuckets) {
      if (picked.length >= 65) break;
      if (round < bucket.length && !usedPrompts.has(bucket[round].question)) {
        usedPrompts.add(bucket[round].question);
        picked.push(bucket[round]);
        added = true;
      }
    }
    if (!added) break;
    round += 1;
  }

  const finalOrdered = seededShuffle(picked, mulberry32(fnv1a32(`${userSeed}:${testName}:order${sequence}`)));
  return finalOrdered.map((item, qIndex) => normalizeQuestion(item, `${item.id}-mock${sequence + 1}-q${qIndex + 1}`));
}

function pickQuickDiagnosticSet(testName, sequence, userSeed) {
  const allSubjects = ['General Aptitude', ...TECHNICAL_SUBJECTS];
  const orderedSubjects = seededShuffle(allSubjects, mulberry32(fnv1a32(`${userSeed}:${testName}:diag${sequence}`)));
  const picked = orderedSubjects.map((subjectName) => {
    const pool = pyqQuestions.filter((item) => item.subject === subjectName);
    const deck = seededShuffle(pool, mulberry32(fnv1a32(`${userSeed}:${subjectName}:diagdeck`)));
    return deck[sequence % deck.length];
  });
  return picked.map((item, qIndex) => normalizeQuestion(item, `${item.id}-diag${sequence + 1}-q${qIndex + 1}`));
}

export function generateMockQuestionSet(testName, { sequence = 0, setNumber = null, userSeed = 'guest' } = {}) {
  const fullLength = testName.includes('Full-length') || testName.includes('65-question practice simulation');
  const matchedSubject = SUBJECT_BY_TEST_NAME.find(([label]) => testName.includes(label))?.[1] || null;

  if (matchedSubject) {
    const rawIndex = Number.isFinite(Number(setNumber)) && setNumber !== null ? Number(setNumber) - 1 : sequence;
    const setIndex = ((rawIndex % SUBJECT_TEST_SET_COUNT) + SUBJECT_TEST_SET_COUNT) % SUBJECT_TEST_SET_COUNT;
    const questions = pickSubjectSet(matchedSubject, setIndex, userSeed);
    return {
      questions,
      total: questions.length,
      fullLength: false,
      setNumber: setIndex + 1,
      setCount: SUBJECT_TEST_SET_COUNT,
      subject: matchedSubject,
    };
  }

  const questions = fullLength
    ? pickFullExamSet(testName, sequence, userSeed)
    : pickQuickDiagnosticSet(testName, sequence, userSeed);

  return {
    questions,
    total: questions.length,
    fullLength,
    setNumber: sequence + 1,
    setCount: null,
    subject: null,
  };
}
