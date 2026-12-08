/**
 * Format a Date instance into a local YYYY-MM-DD key.
 *
 * @param {Date} date
 * @returns {string}
 */
export function dayKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

/**
 * Aggregate study minutes for Monday..Sunday of the week containing referenceDate.
 *
 * @param {Array<{date: string, minutes: number}>} sessions
 * @param {Date} [referenceDate]
 * @returns {number[]}
 */
export function getWeekStudyMinutes(sessions = [], referenceDate = new Date()) {
  const monday = new Date(referenceDate.getFullYear(), referenceDate.getMonth(), referenceDate.getDate());
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const totals = Array(7).fill(0);
  sessions.forEach((session) => {
    if (!session?.date) return;
    const [year, month, day] = session.date.split('-').map(Number);
    const studiedAt = new Date(year, month - 1, day);
    const offset = Math.round((studiedAt - monday) / 86400000);
    if (offset >= 0 && offset < 7) totals[offset] += Number(session.minutes) || 0;
  });
  return totals;
}

/**
 * Add automatically tracked active minutes for a given day into state without creating
 * a new session entry on every minute tick.
 *
 * @param {object} state
 * @param {number} minutesToAdd
 * @param {string} [dateKey]
 * @returns {object}
 */
export function recordAutoStudyMinutes(state, minutesToAdd, dateKey = dayKey(new Date())) {
  const wholeMinutes = Math.floor(Number(minutesToAdd) || 0);
  if (wholeMinutes <= 0) return state;
  const sessions = Array.isArray(state.studySessions) ? [...state.studySessions] : [];
  const existingIndex = sessions.findIndex((item) => item.date === dateKey && item.source === 'auto');
  if (existingIndex >= 0) {
    const existing = sessions[existingIndex];
    sessions[existingIndex] = { ...existing, minutes: (Number(existing.minutes) || 0) + wholeMinutes };
  } else {
    sessions.push({ date: dateKey, minutes: wholeMinutes, source: 'auto' });
  }
  return {
    ...state,
    studiedMinutes: (Number(state.studiedMinutes) || 0) + wholeMinutes,
    studySessions: sessions,
  };
}

/**
 * Format elapsed active seconds as MM:SS or H:MM:SS.
 *
 * @param {number} totalSeconds
 * @returns {string}
 */
export function formatElapsedTimer(totalSeconds) {
  const safe = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  const mm = String(minutes).padStart(2, '0');
  const ss = String(seconds).padStart(2, '0');
  return hours > 0 ? `${hours}:${mm}:${ss}` : `${mm}:${ss}`;
}
