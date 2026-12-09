import { Children, Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { subjects, resources, questions, officialLinks, noteKinds, pyqYears, pyqPaperSets, pyqInlinePdfUrl } from './data/study';
import { noteMaterials } from './data/notes';
import { formulaEntries } from './data/formulas';
import { generateMockQuestionSet, SUBJECT_TEST_SET_COUNT } from './data/mockTests';
import { FormulaBook, MistakeNotebook, RevisionPlanner, SettingsView, TutorView } from './components/StudyTools';
import { LandingPage } from './components/LandingPage';
import { Icon } from './components/Icon';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AnimatedCounter, AnimatedProgressBar, AutoHeight, CrossfadeStage, EASE_OUT_EXPO, MotionAccordion, PdfSkeleton, SPRING_SNAPPY, SplitMaskLine, VIEWPORT_ONCE } from './components/MotionPrimitives';

const PdfViewer = lazy(() => import('./components/PdfViewer').then((module) => ({ default: module.PdfViewer })));
import { chapters } from './data/curriculum';
import { getSupabaseClient, supabaseConfigured } from './lib/supabase';
import { resolveInitialProgress } from './lib/progressSync';
import { dayKey, formatElapsedTimer, getWeekStudyMinutes, recordAutoStudyMinutes } from './lib/studyTime';

const NAV_GROUPS = [
  {
    label: 'Study',
    items: [
      { id: 'home', label: 'Overview', icon: 'grid' },
      { id: 'learn', label: 'Learn', icon: 'book' },
      { id: 'practice', label: 'Practice', icon: 'timer' },
      { id: 'tutor', label: 'AI study tutor', icon: 'user' },
    ],
  },
  {
    label: 'Track',
    items: [
      { id: 'plan', label: 'Plan & progress', icon: 'chart' },
      { id: 'settings', label: 'Settings', icon: 'sliders' },
    ],
  },
];

const LEARN_TABS = new Set(['syllabus', 'notes', 'formulas', 'resources']);
const PRACTICE_TABS = new Set(['tests', 'pyq', 'mistakes']);
const PLAN_TABS = new Set(['progress', 'planner', 'revision']);

const INITIAL_STATE = {
  studiedMinutes: 0,
  studySessions: [],
  completedSubjects: [],
  completedTopics: [],
  dailyTargetCompletions: [],
  bookmarks: [],
  offlineNotes: [],
  answeredQuestions: [],
  tests: [],
  mistakes: [],
  revisionCards: [],
  revisedFormulas: [],
  tutorMessages: [],
  profile: { studentName: '', targetYear: '2027', preferredHours: 4, priorities: [], reminders: false },
  mockSetSequence: 0,
  mockVariantCursor: 0,
  subjectSetSequences: {},
  targetRank: 'AIR <500',
  dailyGoal: 4,
};

const GUEST_STORAGE_KEY = 'ece-hub-state:guest';
const GUEST_SEED_KEY = 'ece-hub-device-seed';

function readOrCreateGuestSeed() {
  try {
    const existing = localStorage.getItem(GUEST_SEED_KEY);
    if (existing) return existing;
    const created = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(GUEST_SEED_KEY, created);
    return created;
  } catch {
    return 'guest';
  }
}

function normalizeSavedState(state) {
  return { ...INITIAL_STATE, ...state };
}

function getStudyStreak(sessions = []) {
  const studiedDays = new Set(sessions.map((session) => session.date));
  const cursor = new Date();
  if (!studiedDays.has(dayKey(cursor))) cursor.setDate(cursor.getDate()-1);
  let streak = 0;
  while (studiedDays.has(dayKey(cursor))) { streak += 1; cursor.setDate(cursor.getDate()-1); }
  return streak;
}

function getSubjectProgress(subject, saved) {
  if (saved.completedSubjects.includes(subject.id)) return 100;
  const completed = subject.topics.filter((topic) =>
    saved.completedTopics.includes(`${subject.id}:${topic}`),
  ).length;
  return Math.round((completed / subject.topics.length) * 100);
}

function getOverallProgress(saved) {
  const totalTopics = subjects.reduce((total, subject) => total + subject.topics.length, 0);
  const completedTopics = subjects.reduce((total, subject) =>
    total + (saved.completedSubjects.includes(subject.id)
      ? subject.topics.length
      : subject.topics.filter((topic) => saved.completedTopics.includes(`${subject.id}:${topic}`)).length),
  0);
  return Math.round((completedTopics / totalTopics) * 100);
}

function getNextTopic(subject, saved) {
  return subject.topics.find((topic) =>
    !saved.completedSubjects.includes(subject.id)
    && !saved.completedTopics.includes(`${subject.id}:${topic}`),
  ) || subject.topics[0];
}

function getProgressStorageKey(userId) {
  return userId ? `${GUEST_STORAGE_KEY}:user:${userId}` : GUEST_STORAGE_KEY;
}

function readSavedBundle(storageKey = GUEST_STORAGE_KEY) {
  try {
    const stored = localStorage.getItem(storageKey)
      ?? (storageKey === GUEST_STORAGE_KEY ? localStorage.getItem('ece-hub-state') : null)
      ?? null;
    if (!stored) return { state: normalizeSavedState({}), updatedAt: null };
    const parsed = JSON.parse(stored);
    if (parsed?.__eceHubBundle === 1 && parsed.state && typeof parsed.state === 'object') {
      return { state: normalizeSavedState(parsed.state), updatedAt: parsed.updatedAt || null };
    }
    return { state: normalizeSavedState(parsed), updatedAt: null };
  } catch {
    return { state: normalizeSavedState({}), updatedAt: null };
  }
}

function readSavedTheme() {
  try { return localStorage.getItem('ece-hub-theme') !== 'light'; }
  catch { return true; }
}

function usePersistentState(userId) {
  const storageKey = getProgressStorageKey(userId);
  const [bundle, setBundle] = useState(() => readSavedBundle(storageKey));
  const [hydratedStorageKey, setHydratedStorageKey] = useState(storageKey);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    setHydratedStorageKey(null);
    setBundle(readSavedBundle(storageKey));
    setRevision(0);
    setHydratedStorageKey(storageKey);
  }, [storageKey]);

  useEffect(() => {
    if (hydratedStorageKey !== storageKey) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify({
        __eceHubBundle: 1,
        state: bundle.state,
        updatedAt: bundle.updatedAt,
      }));
    } catch { /* Keep progress available in this tab if storage is unavailable. */ }
  }, [bundle, hydratedStorageKey, storageKey]);

  const updateState = useCallback((updater) => {
    setBundle((current) => ({
      state: normalizeSavedState(typeof updater === 'function' ? updater(current.state) : updater),
      updatedAt: new Date().toISOString(),
    }));
    setRevision((current) => current + 1);
  }, []);
  const replaceState = useCallback((state, updatedAt = null) => {
    setBundle({ state: normalizeSavedState(state), updatedAt });
  }, []);

  return [bundle.state, updateState, replaceState, bundle.updatedAt, hydratedStorageKey === storageKey, revision];
}

function App() {
  const [session, setSession] = useState(null);
  const [authReady, setAuthReady] = useState(!supabaseConfigured);
  const [supabaseClient, setSupabaseClient] = useState(null);
  const userId = session?.user?.id || null;
  const [guestSeed] = useState(readOrCreateGuestSeed);
  const mockUserSeed = userId || guestSeed;
  const [saved, setSaved, replaceSaved, savedUpdatedAt, storageReady, revision] = usePersistentState(userId);
  const [view, setView] = useState('landing');
  const [learnTab, setLearnTab] = useState('syllabus');
  const [practiceTab, setPracticeTab] = useState('tests');
  const [planTab, setPlanTab] = useState('progress');
  const [selectedSubject, setSelectedSubject] = useState('maths');
  const [dark, setDark] = useState(readSavedTheme);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notificationsSeen, setNotificationsSeen] = useState(false);
  const [modal, setModal] = useState(null);
  const [notice, setNotice] = useState('');
  const [installPrompt, setInstallPrompt] = useState(null);
  const [cloudUserId, setCloudUserId] = useState(null);
  const [syncStatus, setSyncStatus] = useState(supabaseConfigured ? 'guest' : 'unconfigured');
  const [syncError, setSyncError] = useState('');
  const [lastSyncedRevision, setLastSyncedRevision] = useState(0);
  const [syncRetry, setSyncRetry] = useState(0);
  const [activeSessionSeconds, setActiveSessionSeconds] = useState(0);
  const [manualTimerRunning, setManualTimerRunning] = useState(false);
  const searchRef = useRef(null);
  const searchBoxRef = useRef(null);
  const notificationsRef = useRef(null);
  const revisionRef = useRef(revision);
  revisionRef.current = revision;
  const autoTimerStartRef = useRef(null);
  const pendingAutoMsRef = useRef(0);
  const sessionActiveMsRef = useRef(0);

  useEffect(() => {
    if (!supabaseConfigured) {
      setAuthReady(true);
      return undefined;
    }
    let active = true;
    let subscription;
    const initializeAuth = async () => {
      try {
        const client = await getSupabaseClient();
        if (!active || !client) return;
        setSupabaseClient(client);
        const { data: { subscription: authSubscription } } = client.auth.onAuthStateChange((_event, nextSession) => {
          if (!active) return;
          setSession(nextSession);
          setAuthReady(true);
        });
        subscription = authSubscription;
        const { data, error } = await client.auth.getSession();
        if (!active) return;
        if (error) setSyncError(error.message);
        setSession(data.session);
        setAuthReady(true);
      } catch (error) {
        if (!active) return;
        setSyncError(error.message || 'Could not restore your account session.');
        setAuthReady(true);
      }
    };
    initializeAuth();
    return () => {
      active = false;
      subscription?.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!authReady) return undefined;
    if (!supabaseClient || !userId) {
      setCloudUserId(null);
      setLastSyncedRevision(revision);
      setSyncStatus(supabaseConfigured ? 'guest' : 'unconfigured');
      setSyncError('');
      return undefined;
    }
    if (!storageReady) return undefined;

    let active = true;
    const cached = readSavedBundle(getProgressStorageKey(userId));
    setCloudUserId(null);
    setSyncStatus('loading');
    setSyncError('');

    const restoreProgress = async () => {
      try {
        const { data, error } = await supabaseClient
          .from('study_progress')
          .select('progress, updated_at')
          .eq('user_id', userId)
          .maybeSingle();
        if (error) throw error;
        if (!active) return;
        if (revisionRef.current !== revision) {
          setCloudUserId(userId);
          setLastSyncedRevision(revision);
          setSyncStatus('saving');
          return;
        }

        const initial = resolveInitialProgress(data, cached, readSavedBundle(GUEST_STORAGE_KEY));
        if (initial.shouldUpload) {
          const { error: saveError } = await supabaseClient.from('study_progress').upsert({
            user_id: userId,
            progress: initial.state,
            updated_at: initial.updatedAt,
          }, { onConflict: 'user_id' });
          if (saveError) throw saveError;
          if (!active) return;
          if (revisionRef.current !== revision) {
            setCloudUserId(userId);
            setLastSyncedRevision(revision);
            setSyncStatus('saving');
            return;
          }
        }

        if (!active) return;
        if (revisionRef.current !== revision) {
          setCloudUserId(userId);
          setLastSyncedRevision(revision);
          setSyncStatus('saving');
          return;
        }
        replaceSaved(initial.state, initial.updatedAt);
        setCloudUserId(userId);
        setLastSyncedRevision(revision);
        setSyncStatus('saved');
        setSyncError('');
      } catch (error) {
        if (!active) return;
        setCloudUserId(userId);
        setLastSyncedRevision(revision);
        setSyncStatus(navigator.onLine ? 'error' : 'offline');
        setSyncError(error.message || 'Could not load cloud progress.');
      }
    };

    restoreProgress();
    return () => { active = false; };
  }, [authReady, supabaseClient, userId, storageReady, syncRetry]);

  useEffect(() => {
    if (!supabaseClient || !userId || cloudUserId !== userId || !storageReady || revision <= lastSyncedRevision) return undefined;
    const currentRevision = revision;
    const currentProgress = saved;
    const updatedAt = savedUpdatedAt || new Date().toISOString();
    let active = true;
    const timeout = window.setTimeout(async () => {
      setSyncStatus('saving');
      try {
        const { error } = await supabaseClient.from('study_progress').upsert({
          user_id: userId,
          progress: currentProgress,
          updated_at: updatedAt,
        }, { onConflict: 'user_id' });
        if (error) throw error;
        if (!active) return;
        setLastSyncedRevision(currentRevision);
        setSyncStatus('saved');
        setSyncError('');
      } catch (error) {
        if (!active) return;
        setSyncStatus(navigator.onLine ? 'error' : 'offline');
        setSyncError(error.message || 'Could not save cloud progress.');
      }
    }, 700);
    return () => {
      active = false;
      window.clearTimeout(timeout);
    };
  }, [saved, savedUpdatedAt, supabaseClient, userId, cloudUserId, storageReady, revision, lastSyncedRevision]);

  useEffect(() => {
    const retrySync = () => setSyncRetry((current) => current + 1);
    window.addEventListener('online', retrySync);
    return () => window.removeEventListener('online', retrySync);
  }, []);

  const autoTimerActive = Boolean(userId && cloudUserId === userId && storageReady && !manualTimerRunning);

  useEffect(() => {
    pendingAutoMsRef.current = 0;
    sessionActiveMsRef.current = 0;
    autoTimerStartRef.current = null;
    setActiveSessionSeconds(0);
  }, [userId]);

  useEffect(() => {
    if (!autoTimerActive) {
      if (autoTimerStartRef.current !== null) {
        const delta = Math.max(0, Date.now() - autoTimerStartRef.current);
        pendingAutoMsRef.current += delta;
        sessionActiveMsRef.current += delta;
        autoTimerStartRef.current = null;
      }
      const flushMinutes = Math.floor(pendingAutoMsRef.current / 60000);
      if (flushMinutes > 0) {
        pendingAutoMsRef.current -= flushMinutes * 60000;
        setSaved((current) => recordAutoStudyMinutes(current, flushMinutes, dayKey(new Date())));
      }
      setActiveSessionSeconds(Math.floor(sessionActiveMsRef.current / 1000));
      return undefined;
    }

    const syncElapsed = () => {
      const now = Date.now();
      if (autoTimerStartRef.current !== null) {
        const delta = Math.max(0, now - autoTimerStartRef.current);
        pendingAutoMsRef.current += delta;
        sessionActiveMsRef.current += delta;
        autoTimerStartRef.current = document.visibilityState === 'visible' ? now : null;
      }
      const wholeMinutes = Math.floor(pendingAutoMsRef.current / 60000);
      if (wholeMinutes > 0) {
        pendingAutoMsRef.current -= wholeMinutes * 60000;
        setSaved((current) => recordAutoStudyMinutes(current, wholeMinutes, dayKey(new Date())));
      }
      setActiveSessionSeconds(Math.floor(sessionActiveMsRef.current / 1000));
    };

    if (document.visibilityState === 'visible') {
      autoTimerStartRef.current = Date.now();
    }

    const interval = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        if (autoTimerStartRef.current === null) autoTimerStartRef.current = Date.now();
        syncElapsed();
      }
    }, 1000);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        syncElapsed();
        autoTimerStartRef.current = null;
      } else {
        autoTimerStartRef.current = Date.now();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', syncElapsed);
    return () => {
      syncElapsed();
      autoTimerStartRef.current = null;
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', syncElapsed);
    };
  }, [autoTimerActive, setSaved]);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0B0F19' : '#f7f8f7');
    try { localStorage.setItem('ece-hub-theme', dark ? 'dark' : 'light'); } catch { /* Keep the chosen theme for this page session. */ }
  }, [dark]);
  useEffect(() => {
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
    const handler = (event) => { event.preventDefault(); setInstallPrompt(event); };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);
  useEffect(() => {
    const handler = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchRef.current?.focus();
        setSearchOpen(true);
      } else if (event.key === 'Escape') {
        setSearchOpen(false);
        setNotificationsOpen(false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);
  useEffect(() => {
    const onPointerDown = (event) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target)) setSearchOpen(false);
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) setNotificationsOpen(false);
    };
    window.addEventListener('pointerdown', onPointerDown);
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, []);
  useEffect(() => {
    if (!notice) return undefined;
    const timeout = window.setTimeout(() => setNotice(''), 2600);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  const subject = subjects.find((item) => item.id === selectedSubject) || subjects[0];
  const navigate = (next) => {
    if (LEARN_TABS.has(next)) {
      setView('learn');
      setLearnTab(next);
    } else if (PRACTICE_TABS.has(next)) {
      setView('practice');
      setPracticeTab(next);
    } else if (PLAN_TABS.has(next)) {
      setView('plan');
      setPlanTab(next);
    } else {
      setView(next);
    }
    setSidebarOpen(false);
    setSearchOpen(false);
    setNotificationsOpen(false);
    setModal(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const openSubject = (id, next = 'syllabus') => { setSelectedSubject(id); navigate(next); };
  const startStudying = (id = selectedSubject, topic = null) => {
    setSelectedSubject(id);
    setSaved((current) => ({ ...current, lastAccessed: { subjectId: id, topic, date: dayKey(new Date()) } }));
    setModal({ type: 'study', subjectId: id, topic });
  };
  const setTarget = (targetRank) => setSaved((current) => ({ ...current, targetRank }));
  const setDailyGoal = (dailyGoal) => setSaved((current) => ({ ...current, dailyGoal: Math.max(1, Math.min(12, dailyGoal)) }));
  const startTest = (test = 'Quick diagnostic', testQuestions = null, setNumber = null, subjectId = null) => setModal({
    type: 'test',
    test,
    questions: testQuestions,
    setNumber,
    subjectId,
    startedAt: Date.now(),
    index: 0,
    answers: {},
  });
  const addRevisionCard = (type, id, title, subjectId, topic) => {
    const key = `${type}:${id}`;
    setSaved((current) => current.revisionCards.some((card) => card.id === key)
      ? current
      : { ...current, revisionCards: [...current.revisionCards, { id: key, type, title, subjectId, subject: subjects.find((item) => item.id === subjectId)?.name || 'Study topic', topic, stage: 0, dueDate: dayKey(new Date(Date.now() + 86400000)) }] });
    setNotice('Added to your revision schedule.');
  };
  const reviewRevisionCard = (id, action) => setSaved((current) => ({
    ...current,
    revisionCards: current.revisionCards.map((card) => {
      if (card.id !== id) return card;
      const stage = action === 'again' ? 0 : Math.min(card.stage + 1, 4);
      const days = action === 'again' ? 1 : [1, 3, 7, 14, 30][stage];
      return { ...card, stage, dueDate: dayKey(new Date(Date.now() + days * 86400000)), lastReviewedAt: dayKey(new Date()) };
    }),
  }));
  const saveMistakeNote = (id, personalNote) => setSaved((current) => ({
    ...current,
    mistakes: current.mistakes.map((item) => item.id === id ? { ...item, personalNote } : item),
  }));
  const setMistakeResolved = (id) => setSaved((current) => ({
    ...current,
    mistakes: current.mistakes.map((item) => item.id === id ? { ...item, resolved: !item.resolved } : item),
  }));
  const finishTest = (result) => {
    const attemptId = crypto.randomUUID();
    const newMistakes = result.review.filter((item) => item.answered && !item.correct).map((item) => {
      const subject = subjects.find((entry) => entry.name === item.subject);
      const id = `mistake:${subject?.id || item.subject}:${item.topic}:${item.question}`;
      return { ...item, id, attemptId, subjectId: subject?.id || '', subject: item.subject, date: dayKey(new Date()), personalNote: '', resolved: false };
    });
    setSaved((current) => {
      const mistakes = [...current.mistakes];
      const revisionCards = [...current.revisionCards];
      newMistakes.forEach((mistake) => {
        const existing = mistakes.findIndex((item) => item.id === mistake.id);
        if (existing < 0) mistakes.unshift({ ...mistake, frequency: 1 });
        else mistakes[existing] = { ...mistakes[existing], ...mistake, personalNote: mistakes[existing].personalNote, frequency: (mistakes[existing].frequency || 1) + 1 };
        const revisionId = `mistake:${mistake.id}`;
        const revisionIndex = revisionCards.findIndex((card) => card.id === revisionId);
        const revision = { id: revisionId, type: 'mistake', title: mistake.question, subjectId: mistake.subjectId, subject: mistake.subject, topic: mistake.topic, stage: 0, dueDate: dayKey(new Date(Date.now() + 86400000)) };
        if (revisionIndex < 0) revisionCards.push(revision);
        else revisionCards[revisionIndex] = { ...revisionCards[revisionIndex], ...revision };
      });
      const nextSubjectSequences = { ...(current.subjectSetSequences || {}) };
      if (result.subjectId) {
        const currentSet = result.setNumber || ((nextSubjectSequences[result.subjectId] || 0) + 1);
        nextSubjectSequences[result.subjectId] = currentSet % SUBJECT_TEST_SET_COUNT;
      }
      return {
        ...current,
        tests: [{ ...result, attemptId }, ...current.tests].slice(0, 20),
        mistakes: mistakes.slice(0, 200),
        revisionCards,
        subjectSetSequences: nextSubjectSequences,
        mockSetSequence: (current.mockSetSequence || 0) + 1,
        mockVariantCursor: (current.mockVariantCursor || 0) + result.total,
      };
    });
    setModal({ type: 'result', result: { ...result, attemptId } });
  };
  const reattemptMistake = (mistake) => setModal({ type: 'test', test: `${mistake.subject} mistake reattempt`, questions: [{ ...mistake, id: mistake.id, answer: mistake.answer }], startedAt: Date.now() });
  const markSubjectComplete = (id) => {
    setSaved((current) => ({ ...current, completedSubjects: current.completedSubjects.includes(id) ? current.completedSubjects.filter((x) => x !== id) : [...current.completedSubjects, id] }));
  };
  const markTopicComplete = (id, topic) => {
    const key = `${id}:${topic}`;
    const wasCompleted = saved.completedSubjects.includes(id) || saved.completedTopics.includes(key);
    setSaved((current) => {
      const subjectTopics = subjects.find((item) => item.id === id)?.topics ?? [];
      const topicKey = `${id}:${topic}`;
      if (current.completedSubjects.includes(id)) {
        return {
          ...current,
          completedSubjects: current.completedSubjects.filter((item) => item !== id),
          completedTopics: [
            ...current.completedTopics.filter((item) => !item.startsWith(`${id}:`)),
            ...subjectTopics.filter((item) => item !== topic).map((item) => `${id}:${item}`),
          ],
        };
      }
      return {
        ...current,
        completedTopics: current.completedTopics.includes(topicKey)
          ? current.completedTopics.filter((item) => item !== topicKey)
          : [...current.completedTopics, topicKey],
      };
    });
    if (!wasCompleted) addRevisionCard('topic', key, topic, id, topic);
  };
  const toggleDailyTarget = (key) => {
    setSaved((current) => ({
      ...current,
      dailyTargetCompletions: [
        ...current.dailyTargetCompletions.filter((item) =>
          item.startsWith(`${dayKey(new Date())}:`) && item !== key,
        ),
        ...(current.dailyTargetCompletions.includes(key) ? [] : [key]),
      ],
    }));
  };
  const toggleBookmark = (id, formula = null) => {
    const adding = !saved.bookmarks.includes(id);
    setSaved((current) => ({ ...current, bookmarks: current.bookmarks.includes(id) ? current.bookmarks.filter((x) => x !== id) : [...current.bookmarks, id] }));
    if (adding && formula) {
      addRevisionCard('formula', id, formula.label, formula.subjectId, formula.topic);
    }
  };
  const toggleOffline = (id) => setSaved((current) => ({ ...current, offlineNotes: current.offlineNotes.includes(id) ? current.offlineNotes.filter((x) => x !== id) : [...current.offlineNotes, id] }));
  const searchResults = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];
    const items = [];
    subjects.forEach((item) => {
      if (`${item.name} ${item.short} ${item.description}`.toLowerCase().includes(term)) {
        items.push({ id: `sub:${item.id}`, group: 'Syllabus', title: item.name, subtitle: `${item.topics.length} topics · ${item.weight}`, action: () => openSubject(item.id, 'syllabus') });
      }
      item.topics.forEach((topic) => {
        if (topic.toLowerCase().includes(term)) {
          items.push({ id: `top:${item.id}:${topic}`, group: 'Topic', title: topic, subtitle: `${item.name} · Syllabus`, action: () => openSubject(item.id, 'syllabus') });
        }
      });
    });
    formulaEntries.forEach((entry) => {
      if (`${entry.label} ${entry.topic} ${entry.subject} ${entry.expression}`.toLowerCase().includes(term)) {
        items.push({ id: `frm:${entry.id}`, group: 'Formula', title: entry.label, subtitle: `${entry.subject} · ${entry.expression}`, action: () => navigate('formulas') });
      }
    });
    resources.forEach((resource) => {
      const label = resource.videoTitle || resource.channel;
      if (`${label} ${resource.subject} ${resource.note}`.toLowerCase().includes(term)) {
        items.push({
          id: `vid:${resource.subject}:${resource.channel}`,
          group: 'Video',
          title: label,
          subtitle: `${resource.subject} · ${resource.channel}`,
          action: () => resource.videoId
            ? setModal({ type: 'video', video: { id: resource.videoId, kind: 'video', title: resource.videoTitle, channel: resource.channel, fallbackUrl: `https://www.youtube.com/watch?v=${resource.videoId}` } })
            : navigate('resources'),
        });
      }
    });
    questions.forEach((q) => {
      if (`${q.subject} ${q.topic} ${q.question}`.toLowerCase().includes(term)) {
        items.push({ id: `q:${q.id}`, group: 'Practice', title: q.question, subtitle: `${q.subject} · ${q.topic}`, action: () => navigate('pyq') });
      }
    });
    return items.slice(0, 8);
  }, [query]);
  const submitSearch = (event) => {
    event.preventDefault();
    if (searchResults.length) {
      searchResults[0].action();
      setSearchOpen(false);
    } else if (query.trim()) {
      navigate('pyq');
    }
  };
  const todayKey = dayKey(new Date());
  const dueRevisionsCount = (saved.revisionCards || []).filter((item) => item.dueDate <= todayKey).length;
  const unresolvedMistakesCount = (saved.mistakes || []).filter((item) => !item.resolved).length;
  const hasUnreadNotifications = !notificationsSeen && (dueRevisionsCount > 0 || unresolvedMistakesCount > 0);
  const accountName = saved.profile?.studentName?.trim() || session?.user?.email?.split('@')[0];
  const syncLabel = syncStatus === 'saved' ? 'Synced to your account' : syncStatus === 'saving' || syncStatus === 'loading' ? 'Syncing account progress' : 'Saved on this device';
  const signIn = async (email, password) => {
    if (!supabaseClient) throw new Error('Cloud sync has not been configured yet.');
    const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
    if (error) throw error;
  };
  const signUp = async (email, password) => {
    if (!supabaseClient) throw new Error('Cloud sync has not been configured yet.');
    const { data, error } = await supabaseClient.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: window.location.origin },
    });
    if (error) throw error;
    return { needsEmailConfirmation: !data.session };
  };
  const resetPassword = async (email) => {
    if (!supabaseClient) throw new Error('Cloud sync has not been configured yet.');
    const { error } = await supabaseClient.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin });
    if (error) throw error;
  };
  const signOut = async () => {
    if (!supabaseClient || !userId) return;
    let localChangesCouldNotSync = false;
    let progressToSave = saved;
    let shouldFlushProgress = cloudUserId === userId && revision > lastSyncedRevision;
    if (autoTimerStartRef.current !== null) {
      const delta = Math.max(0, Date.now() - autoTimerStartRef.current);
      pendingAutoMsRef.current += delta;
      sessionActiveMsRef.current += delta;
      autoTimerStartRef.current = null;
    }
    const pendingMinutes = Math.floor(pendingAutoMsRef.current / 60000);
    if (pendingMinutes > 0) {
      pendingAutoMsRef.current -= pendingMinutes * 60000;
      progressToSave = recordAutoStudyMinutes(progressToSave, pendingMinutes, dayKey(new Date()));
      setSaved(progressToSave);
      shouldFlushProgress = true;
    }
    if (shouldFlushProgress) {
      try {
        const { error: saveError } = await supabaseClient.from('study_progress').upsert({
          user_id: userId,
          progress: progressToSave,
          updated_at: savedUpdatedAt || new Date().toISOString(),
        }, { onConflict: 'user_id' });
        if (saveError) throw saveError;
      } catch {
        localChangesCouldNotSync = true;
      }
    }
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
    setModal(null);
    setNotice(localChangesCouldNotSync
      ? 'Signed out. Your latest progress is saved on this device but could not sync to the account.'
      : 'Signed out. This device copy of your progress is still available.');
  };

  const activeErrorKey = `${view}:${learnTab}:${practiceTab}:${planTab}`;
  const learnTabs = [
    { id: 'syllabus', label: 'Syllabus' },
    { id: 'notes', label: 'Free notes', badge: saved.offlineNotes.length || null },
    { id: 'formulas', label: 'Formula book' },
    { id: 'resources', label: 'Video library' },
  ];
  const practiceTabs = [
    { id: 'tests', label: 'Mock tests' },
    { id: 'pyq', label: 'PYQ explorer' },
    { id: 'mistakes', label: 'Mistake notebook', badge: unresolvedMistakesCount || null },
  ];
  const planTabs = [
    { id: 'progress', label: 'My progress' },
    { id: 'planner', label: 'Study planner' },
    { id: 'revision', label: 'Revision schedule', badge: dueRevisionsCount || null },
  ];

  return (
    <MotionConfig reducedMotion="user">
    {view === 'landing' ? (
      <LandingPage
        session={session}
        onEnterWorkspace={navigate}
        onOpenAccount={() => setModal({ type: 'account' })}
        onNotice={setNotice}
      />
    ) : (
    <div className={`app-shell ${dark ? 'theme-dark' : ''}`}>
      <Sidebar view={view} onNavigate={navigate} open={sidebarOpen} onClose={() => setSidebarOpen(false)} saved={saved} session={session} syncStatus={syncStatus} onAccount={() => setModal({ type: 'account' })} onInstall={installPrompt ? async () => { await installPrompt.prompt(); setInstallPrompt(null); } : null} />
      <main className="main-shell">
        <header className="topbar">
          <button className="mobile-menu icon-action" onClick={() => setSidebarOpen(true)} aria-label="Open menu"><Icon name="menu" /></button>
          <div className="search-wrap" ref={searchBoxRef}>
            <form className="global-search" onSubmit={submitSearch} role="search">
              <Icon name="search" size={17} />
              <input
                ref={searchRef}
                value={query}
                onFocus={() => setSearchOpen(true)}
                onChange={(event) => { setQuery(event.target.value); setSearchOpen(true); }}
                placeholder="Search topics, notes, PYQs…"
                aria-label="Search study content"
                aria-expanded={searchOpen && query.trim().length > 0}
              />
              {query && (
                <button type="button" className="search-clear" aria-label="Clear search" onClick={() => { setQuery(''); searchRef.current?.focus(); }}>
                  <Icon name="close" size={13} />
                </button>
              )}
              <kbd>⌘ K</kbd>
            </form>
            {searchOpen && query.trim().length > 0 && (
              <div className="search-results-popover" role="listbox" aria-label="Search results">
                {searchResults.length > 0 ? searchResults.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="search-result-row"
                    onClick={() => { item.action(); setSearchOpen(false); }}
                  >
                    <span className="search-result-group">{item.group}</span>
                    <span className="search-result-copy">
                      <strong>{item.title}</strong>
                      <small>{item.subtitle}</small>
                    </span>
                    <Icon name="arrow" size={13} />
                  </button>
                )) : (
                  <div className="search-empty">
                    <p>No instant matches for “{query.trim()}”.</p>
                    <button type="button" className="text-link" onClick={() => { navigate('pyq'); setSearchOpen(false); }}>Search in PYQ explorer <Icon name="arrow" size={12} /></button>
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="top-actions">
            <button className="account-button" onClick={() => setModal({ type: 'account' })} aria-label={session ? `Manage account for ${session.user.email}` : 'Sign in to sync your study progress'}><Icon name="user" size={16} /><span>{session ? accountName : 'Sign in'}</span>{session && <i className={`account-sync-dot sync-${syncStatus}`} />}</button>
            <button className="icon-action theme-toggle" aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`} onClick={() => setDark((current) => !current)}><Icon name={dark ? 'sun' : 'moon'} /></button>
            <div className="notifications-wrap" ref={notificationsRef}>
              <button
                className="icon-action notification-action"
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
                onClick={() => { setNotificationsOpen((open) => !open); setNotificationsSeen(true); }}
              >
                <Icon name="bell" />
                {hasUnreadNotifications && <span />}
              </button>
              {notificationsOpen && (
                <section className="notifications-popover" aria-label="Study updates and notifications">
                  <div className="notifications-head">
                    <strong>Updates</strong>
                    <span>{syncLabel}</span>
                  </div>
                  <div className="notifications-list">
                    <button type="button" className="notification-item" onClick={() => navigate('revision')}>
                      <Icon name="calendar" size={15} />
                      <span>
                        <strong>{dueRevisionsCount ? `${dueRevisionsCount} revision item${dueRevisionsCount === 1 ? '' : 's'} due today` : 'No revisions due today'}</strong>
                        <small>Open Revision schedule</small>
                      </span>
                    </button>
                    <button type="button" className="notification-item" onClick={() => navigate('mistakes')}>
                      <Icon name="file" size={15} />
                      <span>
                        <strong>{unresolvedMistakesCount ? `${unresolvedMistakesCount} unresolved mistake${unresolvedMistakesCount === 1 ? '' : 's'} to review` : 'Mistake notebook is clear'}</strong>
                        <small>Open Mistake notebook</small>
                      </span>
                    </button>
                    <a className="notification-item" href={officialLinks.syllabus} target="_blank" rel="noreferrer" onClick={() => setNotificationsOpen(false)}>
                      <Icon name="external" size={15} />
                      <span>
                        <strong>GATE 2027 official EC syllabus</strong>
                        <small>Open IIT Madras syllabus PDF</small>
                      </span>
                    </a>
                    <a className="notification-item" href={officialLinks.papers2026} target="_blank" rel="noreferrer" onClick={() => setNotificationsOpen(false)}>
                      <Icon name="download" size={15} />
                      <span>
                        <strong>GATE 2026 papers & answer keys</strong>
                        <small>Open official archive</small>
                      </span>
                    </a>
                  </div>
                </section>
              )}
            </div>
          </div>
        </header>

        <div className="page-content">
          <ErrorBoundary resetKey={activeErrorKey} onResetHome={() => navigate('home')}>
            <div key={view} className="view-stage">
              {view === 'home' && <HomeView saved={saved} saveLabel={syncLabel} loadingStats={syncStatus === 'loading'} autoTimerActive={autoTimerActive} activeSessionSeconds={activeSessionSeconds} onNavigate={navigate} onStudy={startStudying} onSubject={openSubject} onNotice={setNotice} onDailyAnswer={(answer) => setSaved((current) => ({ ...current, answeredQuestions: [...current.answeredQuestions.filter((item) => item.id !== answer.id), answer] }))} onDailyTargetToggle={toggleDailyTarget} />}
              {view === 'learn' && (
                <>
                  <HubTabs label="Learn tools" tabs={learnTabs} active={learnTab} onChange={setLearnTab} />
                  <div key={learnTab} className="tab-stage">
                    {learnTab === 'syllabus' && <SyllabusView saved={saved} subject={subject} onSelect={setSelectedSubject} onComplete={markSubjectComplete} onStudy={startStudying} onTopicComplete={markTopicComplete} />}
                    {learnTab === 'notes' && <NotesView saved={saved} subject={subject} onSelect={setSelectedSubject} onRead={(kind) => setModal({ type: 'note', subject, kind })} onOffline={toggleOffline} onBookmark={toggleBookmark} />}
                    {learnTab === 'formulas' && <FormulaBook saved={saved} onBookmark={(item) => toggleBookmark(item.id, item)} onRevised={(item) => { setSaved((current) => ({ ...current, revisedFormulas: current.revisedFormulas.includes(item.id) ? current.revisedFormulas : [...current.revisedFormulas, item.id] })); addRevisionCard('formula', item.id, item.label, item.subjectId, item.topic); }} />}
                    {learnTab === 'resources' && <ResourcesView onPlay={(video) => setModal({ type: 'video', video })} />}
                  </div>
                </>
              )}
              {view === 'practice' && (
                <>
                  <HubTabs label="Practice tools" tabs={practiceTabs} active={practiceTab} onChange={setPracticeTab} />
                  <div key={practiceTab} className="tab-stage">
                    {practiceTab === 'tests' && <TestsView saved={saved} onStart={startTest} onReview={(result) => setModal({ type: 'result', result })} />}
                    {practiceTab === 'pyq' && <PyqView saved={saved} initialQuery={query} onBookmark={toggleBookmark} onTest={startTest} />}
                    {practiceTab === 'mistakes' && <MistakeNotebook saved={saved} onResolve={setMistakeResolved} onNote={saveMistakeNote} onReattempt={reattemptMistake} onSchedule={(item) => addRevisionCard('mistake', item.id, item.question, item.subjectId, item.topic)} />}
                  </div>
                </>
              )}
              {view === 'tutor' && <TutorView saved={saved} accountEmail={session?.user?.email} cloudConfigured={supabaseConfigured} onSaveMessages={(tutorMessages) => setSaved((current) => ({ ...current, tutorMessages }))} />}
              {view === 'plan' && (
                <>
                  <HubTabs label="Plan and progress tools" tabs={planTabs} active={planTab} onChange={setPlanTab} />
                  <div key={planTab} className="tab-stage">
                    {planTab === 'progress' && <ProgressView saved={saved} onNavigate={navigate} onSubject={(id) => openSubject(id, 'syllabus')} />}
                    {planTab === 'planner' && <PlannerView saved={saved} onTarget={setTarget} onDailyGoal={setDailyGoal} onNavigate={navigate} onSubject={(id) => openSubject(id, 'syllabus')} />}
                    {planTab === 'revision' && <RevisionPlanner saved={saved} onReview={reviewRevisionCard} onAddTopic={() => { const subjectWithTopic = subjects.find((item) => item.topics.some((topic) => saved.completedSubjects.includes(item.id) || saved.completedTopics.includes(`${item.id}:${topic}`))); if (subjectWithTopic) { const topic = subjectWithTopic.topics.find((item) => saved.completedSubjects.includes(subjectWithTopic.id) || saved.completedTopics.includes(`${subjectWithTopic.id}:${item}`)); addRevisionCard('topic', `${subjectWithTopic.id}:${topic}`, topic, subjectWithTopic.id, topic); } else setNotice('Mark a syllabus topic complete before scheduling it.'); }} onScheduleMistake={() => { const mistake = saved.mistakes.find((item) => !item.resolved); if (mistake) addRevisionCard('mistake', mistake.id, mistake.question, mistake.subjectId, mistake.topic); else setNotice('No unresolved mistakes to schedule yet.'); }} />}
                  </div>
                </>
              )}
              {view === 'settings' && <SettingsView saved={saved} dark={dark} accountEmail={session?.user?.email} cloudConfigured={supabaseConfigured} onTheme={() => setDark((value) => !value)} onSave={(profile) => { setSaved((current) => ({ ...current, profile, dailyGoal: profile.preferredHours })); setNotice(session ? 'Preferences saved and syncing to your account.' : 'Preferences saved on this device.'); }} />}
            </div>
          </ErrorBoundary>
        </div>
        <motion.footer
          className="app-footer"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
        ><span>Made for focused, free GATE ECE prep.</span><a href={officialLinks.syllabus} target="_blank" rel="noreferrer">Official GATE 2027 source <Icon name="external" size={13} /></a></motion.footer>
      </main>
      <MobileNav view={view} onNavigate={navigate} />
    </div>
    )}
    <AnimatePresence>{modal && <Modal modal={modal} saved={saved} session={session} userSeed={mockUserSeed} cloudConfigured={supabaseConfigured} syncStatus={syncStatus} syncError={syncError} onClose={() => setModal(null)} onSignIn={signIn} onSignUp={signUp} onResetPassword={resetPassword} onSignOut={signOut} onManualTimerChange={setManualTimerRunning} onStudyDone={(minutes) => { setSaved((current) => ({ ...current, studiedMinutes: current.studiedMinutes + minutes, studySessions: [...current.studySessions, { date: dayKey(new Date()), minutes, subjectId: modal.subjectId, topic: modal.topic }] })); setNotice(`${minutes} focused minutes added to your progress.`); setModal(null); }} onTestDone={finishTest} onNextTest={(result) => { const nextSubjectId = result?.subjectId || null; const nextSetNumber = nextSubjectId ? ((result.setNumber || 1) % SUBJECT_TEST_SET_COUNT) + 1 : null; setModal({ type: 'test', test: result?.name || 'Quick diagnostic', setNumber: nextSetNumber, subjectId: nextSubjectId }); }} />}</AnimatePresence>
    <AnimatePresence>{notice && <motion.div className="toast" role="status" initial={{ opacity: 0, y: 10, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.97 }} transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}><span className="toast-dot" />{notice}<button onClick={() => setNotice('')} aria-label="Dismiss"><Icon name="close" size={15} /></button></motion.div>}</AnimatePresence>
    </MotionConfig>
  );
}

function HubTabs({ label, tabs, active, onChange }) {
  return (
    <div className="hub-tabs" role="tablist" aria-label={label}>
      {tabs.map((tab) => {
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`hub-tab ${isActive ? 'active' : ''}`}
            onClick={() => onChange(tab.id)}
          >
            {isActive && <motion.span className="hub-tab-pill" layoutId={`hub-pill-${label}`} transition={SPRING_SNAPPY} aria-hidden="true" />}
            <span className="hub-tab-label">{tab.label}</span>
            {tab.badge ? <span className="hub-tab-badge">{tab.badge}</span> : null}
          </button>
        );
      })}
    </div>
  );
}

function Sidebar({ view, onNavigate, open, onClose, saved, session, syncStatus, onAccount, onInstall }) {
  return <><div className={`sidebar-scrim ${open ? 'is-visible' : ''}`} onClick={onClose} />
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <button className="brand" onClick={() => onNavigate('landing')}><span className="brand-mark"><span /><span /><span /><span /></span><span><strong>GATE ECE</strong><small>STUDY HUB</small></span></button>
      <div className="exam-chip"><span className="live-dot" /><span>Preparing for</span><strong>GATE 2027</strong></div>
      <nav className="side-nav" aria-label="Main navigation">{NAV_GROUPS.map((group) => <div className="nav-group" key={group.label}><p className="nav-group-label">{group.label}</p>{group.items.map((item) => { const isActive = view === item.id; return <button key={item.id} className={`side-nav-item ${isActive ? 'active' : ''}`} onClick={() => onNavigate(item.id)}>{isActive && <motion.span className="side-nav-pill" layoutId="sidebar-active-pill" transition={SPRING_SNAPPY} aria-hidden="true" />}<Icon name={item.icon} size={18} /><span>{item.label}</span></button>; })}</div>)}</nav>
      <div className="sidebar-spacer" />
      <div className="offline-card"><div className="offline-icon"><Icon name="download" size={16} /></div><div><strong>Study anywhere</strong><span>{saved.offlineNotes.length ? `${saved.offlineNotes.length} note${saved.offlineNotes.length === 1 ? '' : 's'} saved offline` : 'Save notes for offline'}</span></div>{onInstall && <button onClick={onInstall} aria-label="Install app"><Icon name="arrow" size={15} /></button>}</div>
      <button className="sidebar-bottom account-status-button" onClick={onAccount}><span className="sidebar-save-mark"><Icon name={session ? 'check' : 'user'} size={15} /></span><span className="sidebar-status-copy"><strong>{session ? 'Account connected' : 'Progress on this device'}</strong><small>{session ? (syncStatus === 'saved' ? 'Synced across devices' : syncStatus === 'saving' ? 'Syncing your progress' : 'Account sync needs attention') : 'Sign in to sync devices'}</small></span><Icon name="arrow" size={13} /></button>
    </aside>
  </>;
}

function formatLabel(value) {
  return String(value)
    .toLocaleLowerCase('en')
    .replace(/(^|[.!?]\s+|[·:]\s+)([a-z])/g, (_, prefix, letter) => `${prefix}${letter.toUpperCase()}`)
    .replace(/\b(gate|ece|ai|pyq|mcq|msq|nat|pdf|air|nptel|iit|ec|em|ss|dc|ac|fft)\b/gi, (word) => word.toUpperCase());
}

function Eyebrow({ as: Element = 'span', children }) {
  const label = Children.map(children, (child) => typeof child === 'string' ? formatLabel(child) : child);
  return <Element className="eyebrow">{label}</Element>;
}

function PageHeading({ eyebrow, title, copy, action }) {
  return <div className="page-heading"><div><Eyebrow as="p">{eyebrow}</Eyebrow><h1>{title}</h1>{copy && <p className="heading-copy">{copy}</p>}</div>{action}</div>;
}

function HomeView({ saved, saveLabel, loadingStats = false, autoTimerActive = false, activeSessionSeconds = 0, onNavigate, onStudy, onSubject, onNotice, onDailyAnswer, onDailyTargetToggle }) {
  const doneCount = subjects.filter((item) => getSubjectProgress(item, saved) === 100).length;
  const streak = getStudyStreak(saved.studySessions);
  const subjectProgress = getOverallProgress(saved);
  const questionsAttempted = saved.answeredQuestions.length + saved.tests.reduce((total, test) => total + test.attempted, 0);
  const questionsCorrect = saved.answeredQuestions.filter((item) => item.correct).length + saved.tests.reduce((total, test) => total + test.correct, 0);
  const accuracy = questionsAttempted ? Math.round((questionsCorrect / questionsAttempted) * 100) : null;
  const lastAccessed = saved.lastAccessed && subjects.find((item) => item.id === saved.lastAccessed.subjectId);
  const nextSubject = lastAccessed || subjects.find((item) => getSubjectProgress(item, saved) < 100) || subjects[0];
  const nextTopic = saved.lastAccessed?.topic || getNextTopic(nextSubject, saved);
  const prioritySubject = subjects.find((item) => saved.profile?.priorities?.includes(item.id) && getSubjectProgress(item, saved) < 100);
  const coreSubject = prioritySubject || subjects.find((item) => !['maths', 'aptitude'].includes(item.id) && getSubjectProgress(item, saved) < 100) || subjects.find((item) => !['maths', 'aptitude'].includes(item.id)) || subjects[0];
  const todayTargets = [
    { id: 'maths', subject: subjects.find((item) => item.id === 'maths'), minutes: 45 },
    { id: 'core', subject: coreSubject, minutes: 60 },
    { id: 'aptitude', subject: subjects.find((item) => item.id === 'aptitude'), minutes: 30 },
  ].map((target) => ({ ...target, topic: getNextTopic(target.subject, saved), key: `${dayKey(new Date())}:${target.id}` }));
  const day = new Intl.DateTimeFormat('en-IN', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date());
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const weeklyMinutes = getWeekStudyMinutes(saved.studySessions);
  const weeklyTotal = weeklyMinutes.reduce((total, minutes) => total + minutes, 0);
  const busiestDay = Math.max(...weeklyMinutes, 1);
  const todayIndex = (new Date().getDay() + 6) % 7;
  const todayKey = dayKey(new Date());
  const dueRevisions = (saved.revisionCards || []).filter((item) => item.dueDate <= todayKey).length;
  return <>
    {saved.profile?.reminders && dueRevisions > 0 && <button className="revision-reminder" onClick={()=>onNavigate('revision')}><span><Icon name="calendar" size={16}/></span><strong>{dueRevisions} revision {dueRevisions===1?'item is':'items are'} due today.</strong><span>Open your revision plan <Icon name="arrow" size={13}/></span></button>}
    <div className="welcome-line"><span>{day}</span><span className="welcome-message">Today’s GATE ECE study plan</span></div>
    <section className="hero-banner">
      <div className="hero-copy-block">
        <motion.div className="hero-label" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}>GATE 2027 · Electronics and Communication</motion.div>
        <h1>
          <SplitMaskLine delay={0.04}>GATE ECE prep,</SplitMaskLine>
          <SplitMaskLine delay={0.12}><em>one topic at a time.</em></SplitMaskLine>
        </h1>
        <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.18, ease: EASE_OUT_EXPO }}>Syllabus, notes, previous questions and mock tests for your 2027 preparation, all in one free study space.</motion.p>
        <div className="hero-ctas">
          <motion.button whileTap={{ scale: 0.97 }} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.24, ease: EASE_OUT_EXPO }} className="button button-primary" onClick={() => onStudy('maths')}>Start preparing free <Icon name="arrow" size={17} /></motion.button>
          <motion.button whileTap={{ scale: 0.97 }} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.30, ease: EASE_OUT_EXPO }} className="button button-quiet" onClick={() => onNavigate('syllabus')}>View syllabus</motion.button>
        </div>
        <motion.div className="hero-trust" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.34 }}>Free notes <span>·</span> PYQs <span>·</span> Mock tests</motion.div>
      </div>
      <motion.section className="hero-activity" aria-label="Weekly study activity" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.42, delay: 0.16, ease: EASE_OUT_EXPO }}>
        <div className="hero-activity-heading"><div><span>Study this week</span><strong>{weeklyTotal >= 60 ? `${Math.floor(weeklyTotal / 60)}h ${weeklyTotal % 60}m` : <><AnimatedCounter value={weeklyTotal} suffix=" min" /></>}</strong></div>{autoTimerActive ? <span className="hero-activity-status is-live"><i className="live-dot" aria-hidden="true" />Live · {formatElapsedTimer(activeSessionSeconds)}</span> : <span className="hero-activity-status">{weeklyTotal ? 'Time logged' : 'No sessions yet'}</span>}</div>
        <div className="hero-week-chart" role="img" aria-label={`Study time this week: ${weeklyTotal} minutes across seven days`}>
          {weeklyMinutes.map((minutes, index) => {
            const height = minutes ? Math.max(10, Math.round(minutes / busiestDay * 100)) : 0;
            return <div className={`hero-week-day ${index === todayIndex ? 'is-today' : ''}`} key={weekDays[index]} title={`${weekDays[index]}: ${minutes} minutes`}><div className="hero-week-bar"><AnimatedProgressBar percent={height} vertical /></div><span>{weekDays[index]}</span></div>;
          })}
        </div>
        <p className="hero-activity-caption">{autoTimerActive ? 'Counting active signed-in time for this week' : weeklyTotal ? 'From your saved study sessions' : 'Sign in to auto-track weekly study time'}</p>
      </motion.section>
    </section>

    <div className="stats-grid"><StatCard index={0} loading={loadingStats} label="Syllabus completion" value={<AnimatedCounter value={subjectProgress} suffix="%" />} note={`${doneCount} subjects marked complete`}/><StatCard index={1} loading={loadingStats} label="Study streak" value={<><AnimatedCounter value={streak} /> days</>} note={streak ? 'Keep your daily rhythm' : 'Start a streak today'}/><StatCard index={2} loading={loadingStats} label="Questions attempted" value={<AnimatedCounter value={questionsAttempted} />} note={accuracy === null ? 'Practice attempts are saved here' : `${questionsCorrect} correct · ${accuracy}% accuracy`}/><StatCard index={3} loading={loadingStats} label="Mock tests" value={saved.tests.length ? <AnimatedCounter value={saved.tests[0].score} suffix="%" /> : '—'} note={saved.tests.length ? 'Latest practice set accuracy' : 'Take a practice test to begin'}/></div>

    <section className="today-plan">
      <div className="section-heading"><div><p className="eyebrow">Today’s plan</p><h2>Three focused targets</h2></div><span className="local-only-label">{saveLabel}</span></div>
      <div className="daily-plan-grid">{todayTargets.map(({ id, subject: targetSubject, topic, minutes, key }) => {
        const complete = saved.dailyTargetCompletions.includes(key);
        return <article className={`daily-plan-card ${complete ? 'is-complete' : ''}`} key={id}>
          <button type="button" className="daily-plan-check" aria-label={`${complete ? 'Unmark' : 'Mark'} ${targetSubject.name} target complete`} aria-pressed={complete} onClick={() => onDailyTargetToggle(key)}>{complete && <Icon name="check" size={14}/>}</button>
          <div className="daily-plan-copy"><span>{targetSubject.name}</span><strong>{topic}</strong><small>{minutes} min · {complete ? 'Completed today' : 'Target for today'}</small></div>
          <button type="button" className="daily-plan-start" onClick={() => onStudy(targetSubject.id, topic)}>{complete ? 'Review' : 'Start'} <Icon name="arrow" size={13}/></button>
        </article>;
      })}</div>
    </section>

    <div className="home-columns">
      <section className="content-card continue-card"><div className="section-heading"><div><p className="eyebrow">{saved.lastAccessed ? 'Continue where you left off' : 'Start here'}</p><h2>Continue learning</h2></div><button className="text-link" onClick={() => onNavigate('syllabus')}>All subjects <Icon name="arrow" size={14} /></button></div><div className="continue-subject"><div className={`subject-orb tone-bg-${nextSubject.tone}`}>{nextSubject.symbol}</div><div className="continue-copy"><span className="subject-kicker">{nextSubject.name} · {nextSubject.topics.length} topics</span><h3>{nextTopic}</h3><div className="progress-track"><AnimatedProgressBar percent={getSubjectProgress(nextSubject, saved)} /></div><small>{getSubjectProgress(nextSubject, saved)}% complete <span>·</span> {nextSubject.name}</small></div><button className="round-arrow" onClick={() => onStudy(nextSubject.id, nextTopic)} aria-label={`Continue ${nextTopic}`}><Icon name="arrow" size={17}/></button></div><div className="subject-shortcuts">{subjects.slice(1,4).map((item) => <button key={item.id} onClick={() => onSubject(item.id,'syllabus')}><span className={`mini-subject-icon tone-${item.tone}`}>{item.symbol}</span><span>{item.short}</span><span className="shortcut-progress">{getSubjectProgress(item, saved)}%</span></button>)}</div></section>
      <DailyQuestion saved={saved} onNotice={onNotice} onAnswer={onDailyAnswer} />
    </div>

      <div className="home-columns lower-columns"><section className="content-card syllabus-card"><div className="section-heading"><div><p className="eyebrow">Syllabus progress</p><h2>Your syllabus</h2></div><button className="icon-link" aria-label="Open syllabus" onClick={() => onNavigate('syllabus')}><Icon name="arrow" size={16}/></button></div><div className="syllabus-overview"><div className="progress-ring" style={{'--progress': `${subjectProgress}%`}}><div><strong>{subjectProgress}%</strong><small>covered</small></div></div><div><strong>{doneCount} of {subjects.length} subjects marked complete</strong><p>Progress counts only the topics you mark complete.</p><button className="text-link" onClick={() => onNavigate('syllabus')}>View your roadmap <Icon name="arrow" size={14}/></button></div></div><div className="subject-mini-grid">{subjects.slice(0,6).map((item) => <button key={item.id} onClick={() => onSubject(item.id,'syllabus')} className={getSubjectProgress(item, saved) === 100 ? 'is-done' : ''}><i className={`subject-dot tone-${item.tone}`}>{getSubjectProgress(item, saved) === 100 ? <Icon name="check" size={11}/> : item.symbol}</i><span>{item.short}</span><small>{getSubjectProgress(item, saved)}%</small></button>)}</div></section>
      <section className="content-card updates-card"><div className="section-heading"><div><p className="eyebrow">Official sources</p><h2>Latest updates</h2></div></div><a href={officialLinks.syllabus} target="_blank" rel="noreferrer" className="update-row"><span className="update-badge badge-violet"><Icon name="book" size={15}/></span><span><strong>GATE 2027 syllabus has been revised</strong><small>Check the official EC syllabus before planning · 12 Oct</small></span><Icon name="external" size={14}/></a><a href={officialLinks.papers2026} target="_blank" rel="noreferrer" className="update-row"><span className="update-badge badge-green"><Icon name="download" size={15}/></span><span><strong>GATE 2026 papers and answer keys are out</strong><small>Open the official archive to download · 18 Mar</small></span><Icon name="external" size={14}/></a><button className="text-link all-updates" onClick={() => onNotice('You are viewing the latest official GATE links.')}>All notifications <Icon name="arrow" size={14}/></button></section></div>

    <section className="video-strip"><div><span className="video-strip-icon"><Icon name="play" size={18}/></span><div><p className="eyebrow">Free video lessons in English</p><h2>Study by subject</h2><p>Find free lessons from established engineering educators, organised around the GATE ECE syllabus.</p></div></div><button className="button button-light" onClick={() => onNavigate('resources')}>Open video library <Icon name="arrow" size={15}/></button></section>
  </>;
}

function StatCard({ label, value, note, loading = false, index = 0 }) {
  return (
    <motion.article
      className="stat-card"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, delay: 0.05 + index * 0.04, ease: EASE_OUT_EXPO }}
    >
      <span className="stat-label">{label}</span>
      <CrossfadeStage
        loading={loading}
        skeleton={<div className="stat-skeleton"><span className="skeleton-line w-40 h-lg" /><span className="skeleton-line w-75" /></div>}
      >
        <div className="stat-card-values">
          <strong className="stat-value">{value}</strong>
          <small className="stat-note">{note}</small>
        </div>
      </CrossfadeStage>
    </motion.article>
  );
}

function SyllabusView({ saved, subject, onSelect, onComplete, onStudy, onTopicComplete }) {
  const progress = getSubjectProgress(subject, saved);
  const chapterGroups = (chapters[subject.id] || []).map((chapter) => ({
    ...chapter,
    topics: chapter.topics.filter((topic) => subject.topics.includes(topic)),
  })).filter((chapter) => chapter.topics.length > 0);
  const groupedTopics = new Set(chapterGroups.flatMap((chapter) => chapter.topics));
  const ungroupedTopics = subject.topics.filter((topic) => !groupedTopics.has(topic));
  if (ungroupedTopics.length) chapterGroups.push({ title: 'Additional topics', topics: ungroupedTopics });
  if (!chapterGroups.length) chapterGroups.push({ title: 'Topics', topics: subject.topics });
  return <><PageHeading eyebrow="YOUR ROADMAP" title="GATE 2027 syllabus" copy="Stay aligned with the revised official syllabus. Track your coverage, one topic at a time." action={<a className="button button-outline" href={officialLinks.syllabus} target="_blank" rel="noreferrer">Official syllabus <Icon name="external" size={14}/></a>} />
    <div className="official-callout"><span className="callout-icon"><Icon name="book" size={17} /></span><div><strong>Always in sync with the official source</strong><p>The GATE 2027 organizing institute has revised the test paper syllabi. This page links directly to the latest EC syllabus PDF.</p></div><span className="source-chip">IIT MADRAS · OFFICIAL</span></div>
    <div className="syllabus-layout"><div className="subject-list-card content-card"><div className="list-card-head"><span>SUBJECTS <small>({subjects.length})</small></span><span>{subjects.filter((item) => getSubjectProgress(item, saved) === 100).length} done</span></div>{subjects.map((item) => { const itemProgress = getSubjectProgress(item, saved); return <button className={`subject-list-row ${subject.id === item.id ? 'selected' : ''}`} key={item.id} onClick={() => onSelect(item.id)}><span className={`subject-list-symbol tone-${item.tone}`}>{item.symbol}</span><span className="subject-row-info"><strong>{item.name}</strong><small>{item.topics.length} topics · {item.weight}</small><i className="subject-row-track"><motion.b initial={false} animate={{ width: `${itemProgress}%` }} transition={{ duration: 0.45, ease: EASE_OUT_EXPO }} /></i></span><span className="subject-row-percent">{itemProgress}%</span></button>; })}</div>
      <section className="subject-detail content-card"><div className={`subject-detail-banner tone-bg-${subject.tone}`}><span className="detail-symbol">{subject.symbol}</span><div><Eyebrow>SUBJECT {String(subjects.findIndex((item)=>item.id===subject.id)+1).padStart(2,'0')} · {subject.weight.toUpperCase()}</Eyebrow><h2>{subject.name}</h2><p>{subject.description}</p></div><span className="detail-progress">{progress}% complete</span></div><div className="detail-section-head"><div><p className="eyebrow">SUBJECT → CHAPTER → TOPIC</p><h3>Study outline</h3></div><span className="topic-count">{chapterGroups.length} chapters · {subject.topics.length} topics</span></div><div className="chapter-outline" key={subject.id}>{chapterGroups.map((chapter,index)=><motion.section className="chapter-card" key={chapter.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={VIEWPORT_ONCE} transition={{ duration: 0.34, delay: Math.min(index * 0.05, 0.2), ease: EASE_OUT_EXPO }}><div className="chapter-heading"><span>CHAPTER {String(index+1).padStart(2,'0')}</span><strong>{chapter.title}</strong></div><div className="topic-grid">{chapter.topics.map((topic) => { const completed = saved.completedSubjects.includes(subject.id) || saved.completedTopics.includes(`${subject.id}:${topic}`); return <div key={topic} className={`topic-row ${completed ? 'topic-done' : ''}`}><button type="button" className="topic-open" onClick={() => onStudy(subject.id, topic)}><span>{topic}</span><Icon name="arrow" size={13}/></button><motion.button type="button" whileTap={{ scale: 0.88 }} transition={SPRING_SNAPPY} className="topic-checkbox" aria-label={`${completed ? 'Mark incomplete' : 'Mark complete'}: ${topic}`} aria-pressed={completed} onClick={() => onTopicComplete(subject.id, topic)}>{completed ? <motion.span initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={SPRING_SNAPPY}><Icon name="check" size={12}/></motion.span> : null}</motion.button></div>; })}</div></motion.section>)}</div><div className="detail-footer"><a href={officialLinks.syllabus} target="_blank" rel="noreferrer" className="text-link">Open official EC syllabus PDF <Icon name="external" size={13}/></a><button className={`button ${saved.completedSubjects.includes(subject.id) ? 'button-success' : 'button-primary'}`} onClick={() => onComplete(subject.id)}>{saved.completedSubjects.includes(subject.id) ? <><Icon name="check" size={15}/> Mark subject in progress</> : <>Mark subject complete <Icon name="check" size={15}/></>}</button></div></section></div>
    <div className="disclaimer-line"><Icon name="bolt" size={14}/> Subject topics are a study outline. Always confirm exact scope with the official PDF.</div>
  </>;
}

function NotesView({ saved, subject, onSelect, onRead, onOffline, onBookmark }) {
  const selectedOffline = noteKinds.filter((kind) => saved.offlineNotes.includes(`${subject.id}-${kind.id}`)).length;
  return <><PageHeading eyebrow="THE STUDY LIBRARY" title="Free notes for every subject" copy="A tidy shelf for every subject. Find the right format for the way you study." action={<span className="offline-status"><Icon name="download" size={15}/> {selectedOffline} saved offline</span>} />
    <div className="subject-filter-row">{subjects.map((item)=><button key={item.id} className={`filter-chip ${subject.id===item.id?'active':''}`} onClick={()=>onSelect(item.id)}><span className={`chip-symbol tone-${item.tone}`}>{item.symbol}</span>{item.short}</button>)}</div>
    <div className="notes-subject-head"><div className={`subject-symbol-large tone-bg-${subject.tone}`}>{subject.symbol}</div><div><Eyebrow>{subject.weight.toUpperCase()} · {subject.topics.length} CORE TOPICS</Eyebrow><h2>{subject.name}</h2><p>{subject.description}</p></div><button className="button button-outline" onClick={()=>onRead('short')}>Start revising <Icon name="arrow" size={14}/></button></div>
    <div className="notes-grid">{noteKinds.map((kind,index)=>{const id=`${subject.id}-${kind.id}`;const isOffline=saved.offlineNotes.includes(id);const isBookmarked=saved.bookmarks.includes(id);return <article className={`note-card note-accent-${index}`} key={kind.id}><div className="note-card-top"><span className={`note-icon note-icon-${index}`}>{kind.symbol}</span><button className={`bookmark-button ${isBookmarked?'is-bookmarked':''}`} aria-label={isBookmarked?'Remove bookmark':'Bookmark note'} onClick={()=>onBookmark(id)}><Icon name="bookmark" size={16}/></button></div><Eyebrow>{kind.label}</Eyebrow><h3>{kind.title(subject.short)}</h3><p>{kind.description}</p><div className="note-card-meta"><span><Icon name="file" size={13}/>{kind.meta}</span><span>{kind.duration}</span></div><div className="note-card-actions"><button className="button button-outline" onClick={()=>onRead(kind.id)}>Read notes <Icon name="arrow" size={13}/></button><button className={`offline-save ${isOffline?'saved':''}`} onClick={()=>onOffline(id)} aria-label={isOffline?'Remove offline copy':'Save offline'}><Icon name={isOffline?'check':'download'} size={15}/>{isOffline?'Saved':'Offline'}</button></div></article>;})}</div>
    {saved.offlineNotes.length>0&&<div className="offline-note-banner"><span><Icon name="download" size={16}/></span><p><strong>{saved.offlineNotes.length} note{saved.offlineNotes.length===1?'':'s'} ready for offline study.</strong> Your saved reading list stays on this device.</p><span className="local-only-label">ON THIS DEVICE</span></div>}
  </>;
}

function getYouTubeVideo(input) {
  try {
    const url = new URL(input);
    const host = url.hostname.toLowerCase();
    if (!['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be', 'youtube-nocookie.com', 'www.youtube-nocookie.com'].includes(host)) return null;
    const videoId = host === 'youtu.be' ? url.pathname.split('/').filter(Boolean)[0] : url.searchParams.get('v') || url.pathname.match(/^\/(?:embed|shorts)\/([\w-]{11})/)?.[1];
    if (videoId && /^[\w-]{11}$/.test(videoId)) return { id: videoId, kind: 'video', title: 'YouTube video', fallbackUrl: `https://www.youtube.com/watch?v=${videoId}` };
    const playlistId = url.searchParams.get('list');
    if (playlistId && /^[\w-]{10,128}$/.test(playlistId)) return { id: playlistId, kind: 'playlist', title: 'YouTube playlist', fallbackUrl: `https://www.youtube.com/playlist?list=${encodeURIComponent(playlistId)}` };
  } catch { /* Invalid links are reported in the form. */ }
  return null;
}

function ResourcesView({ onPlay }) {
  const groups = [...new Set(resources.map((item) => item.subject))];
  const [videoLink, setVideoLink] = useState('');
  const [linkError, setLinkError] = useState('');
  const submitLink = (event) => {
    event.preventDefault();
    const video = getYouTubeVideo(videoLink);
    if (!video) { setLinkError('Paste a valid YouTube video or playlist URL.'); return; }
    setLinkError('');
    onPlay(video);
  };
  return <><PageHeading eyebrow="THE GOOD STUFF, WITHOUT THE SCROLL" title="Learn from trusted creators" copy="Free English resources from trusted creators, organised around your GATE ECE subjects." action={<span className="free-badge">Free resources</span>} />
    <div className="resource-feature"><div className="resource-feature-orbit">▶</div><div><Eyebrow>YOUR FREE VIDEO LIBRARY</Eyebrow><h2>Quality learning,<br/>without the noise.</h2><p>Hand-picked channels. Clear explanations. No paid-course detours.</p></div><div className="resource-stats"><span><strong>{String(groups.length).padStart(2, '0')}</strong><small>SUBJECTS</small></span><i/><span><strong>06</strong><small>CHANNELS</small></span><i/><span><strong>FREE</strong><small>ALWAYS</small></span></div></div>
    <form className="resource-player-form" onSubmit={submitLink}>
      <div className="resource-player-copy"><Eyebrow>WATCH WITHOUT LEAVING</Eyebrow><strong>Play a YouTube video or playlist here</strong><small>Paste a link to keep studying in the hub.</small></div>
      <div className="resource-player-input"><input type="url" value={videoLink} onChange={(event) => { setVideoLink(event.target.value); setLinkError(''); }} placeholder="https://youtube.com/watch?v=…" aria-label="YouTube video or playlist URL" aria-invalid={Boolean(linkError)} /><button className="button button-primary" type="submit"><Icon name="play" size={14}/> Play here</button></div>
      {linkError && <span className="resource-player-error" role="alert">{linkError}</span>}
    </form>
    <div className="resource-subject-grid">{groups.map((group,index)=><article className="resource-card" key={group}><div className="resource-card-head"><span className={`resource-number rn-${index}`}>{String(index+1).padStart(2,'0')}</span><div><Eyebrow>SUBJECT {String(index+1).padStart(2,'0')}</Eyebrow><h3>{group}</h3></div><span className="resource-count">{resources.filter((x)=>x.subject===group).length} channels</span></div><div className="channel-list">{resources.filter((x)=>x.subject===group).map((resource)=>resource.videoId ? <button key={resource.channel} type="button" className="channel-row channel-row-playable" onClick={()=>onPlay({id:resource.videoId,kind:'video',title:resource.videoTitle,channel:resource.channel,fallbackUrl:`https://www.youtube.com/watch?v=${resource.videoId}`})}><span className={`channel-avatar channel-${resource.brand}`}>{resource.channel.charAt(0)}</span><span><strong>{resource.channel}</strong><small>{resource.videoTitle}</small></span><span className="language-pill">EN</span><span className="watch-here-label"><Icon name="play" size={13}/> PLAY</span></button> : <a key={resource.channel} href={resource.url} target="_blank" rel="noreferrer" className="channel-row"><span className={`channel-avatar channel-${resource.brand}`}>{resource.channel.charAt(0)}</span><span><strong>{resource.channel}</strong><small>{resource.note}</small></span><span className="language-pill">EN</span><Icon name="external" size={14}/></a>)}</div><div className="resource-card-foot"><span><i className="verified-dot"/> ENGLISH · FREE TO WATCH</span><Icon name="play" size={14}/></div></article>)}</div>
    <div className="resource-note"><span>ⓘ</span><p>Embedded playback is provided by YouTube. Some videos may require YouTube or have embedding disabled by the creator.</p></div>
  </>;
}

function PyqView({ saved, initialQuery, onBookmark, onTest }) {
  const [subjectFilter,setSubjectFilter]=useState('All subjects');
  const [topicFilter,setTopicFilter]=useState('All topics');
  const [difficultyFilter,setDifficultyFilter]=useState('All levels');
  const [marksFilter,setMarksFilter]=useState('Any marks');
  const [typeFilter,setTypeFilter]=useState('Any type');
  const [archiveYear,setArchiveYear]=useState('2026');
  const [paperSet,setPaperSet]=useState('Main paper');
  const [search,setSearch]=useState(initialQuery);
  useEffect(()=>setSearch(initialQuery),[initialQuery]);
  const topics = subjectFilter==='All subjects' ? [...new Set(questions.map((q)=>q.topic))] : [...new Set(questions.filter((q)=>q.subject===subjectFilter).map((q)=>q.topic))];
  const filtered = questions.filter((q)=> (subjectFilter==='All subjects'||q.subject===subjectFilter)&&(topicFilter==='All topics'||q.topic===topicFilter)&&(difficultyFilter==='All levels'||q.difficulty===difficultyFilter)&&(marksFilter==='Any marks'||String(q.marks)===marksFilter)&&(typeFilter==='Any type'||(q.type||'MCQ')===typeFilter)&&(!search||`${q.subject} ${q.topic} ${q.question}`.toLowerCase().includes(search.toLowerCase())));
  const paperSets=pyqPaperSets(archiveYear);
  const inlinePdfUrl=pyqInlinePdfUrl(archiveYear,paperSet);
  const example = () => { setSearch('MOSFET');setSubjectFilter('Electronic Devices');setTopicFilter('All topics'); };
  return <><PageHeading eyebrow="SMARTER PRACTICE STARTS HERE" title="Find your next question." copy="Review past GATE ECE papers (2007–2026) directly in your browser above, or filter the searchable local practice examples below." action={<span className="free-badge">IN-BROWSER PDF VIEWER</span>} />
    <div className="pyq-banner"><span className="pyq-spark">⌕</span><div><strong>Try the searchable practice bank.</strong><p>Load <button onClick={example}>“MOSFET practice questions”</button> or read a full year-wise paper below.</p></div><span className="demo-tag">PRACTICE PREVIEW</span></div>
    <section className="content-card paper-library"><div className="paper-library-heading"><div><p className="eyebrow">FULL PAPER ARCHIVE</p><h2>Questions and answers, together.</h2><p>Choose any year from 2007–2026 to read directly inside the browser without downloading files.</p></div><span className="paper-library-count"><strong>20</strong><small>YEARS</small></span></div><div className="paper-library-controls"><label>Exam year<select value={archiveYear} onChange={(event)=>{setArchiveYear(event.target.value);setPaperSet(pyqPaperSets(event.target.value)[0]);}}>{pyqYears.map((year)=><option key={year} value={year}>{year}</option>)}</select></label><label>Paper set<select value={paperSet} onChange={(event)=>setPaperSet(event.target.value)}>{paperSets.map((set)=><option key={set}>{set}</option>)}</select></label><div className="paper-answer-note"><span className="answer-check"><Icon name="check" size={12}/></span><span><strong>Answer key included</strong><small>Click “Answer key” in the viewer below</small></span></div></div><div className="paper-viewer-heading"><span><strong>GATE ECE {archiveYear}</strong><small>{paperSet==='Main paper'?'Question paper':paperSet} · Read-only in browser</small></span><span className="paper-viewer-source">IN-BROWSER VIEWER</span></div><Suspense fallback={<div className="pdf-viewer-shell"><div className="pdf-toolbar"><div className="pdf-nav-group"><span className="skeleton-line w-40" /></div></div><div className="pdf-canvas-viewport"><PdfSkeleton label="Preparing in-browser PDF viewer…" /></div></div>}><PdfViewer url={inlinePdfUrl} title={`GATE ECE ${archiveYear} (${paperSet})`} /></Suspense><div className="paper-library-foot"><span>Archive source: <a href={officialLinks.pyqPdfArchive} target="_blank" rel="noreferrer">ExamGOAL GATE ECE archive</a>.</span><span>No files are saved to your device when reviewing here.</span></div></section>
    <section className="content-card filters-card"><div className="filter-heading"><div><Eyebrow>BUILD YOUR QUESTION SET</Eyebrow><h2>Filter practice questions</h2></div><button className="clear-filters" onClick={()=>{setSubjectFilter('All subjects');setTopicFilter('All topics');setDifficultyFilter('All levels');setMarksFilter('Any marks');setTypeFilter('Any type');setSearch('');}}>Clear filters <Icon name="close" size={13}/></button></div><div className="filter-controls"><label>Subject<select value={subjectFilter} onChange={(e)=>{setSubjectFilter(e.target.value);setTopicFilter('All topics');}}><option>All subjects</option>{subjects.map((s)=><option key={s.id}>{s.name}</option>)}</select></label><label>Topic<select value={topicFilter} onChange={(e)=>setTopicFilter(e.target.value)}><option>All topics</option>{topics.map((topic)=><option key={topic}>{topic}</option>)}</select></label><label>Question type<select value={typeFilter} onChange={(e)=>setTypeFilter(e.target.value)}><option>Any type</option>{['MCQ','MSQ','NAT'].map((type)=><option key={type}>{type}</option>)}</select></label><label>Difficulty<select value={difficultyFilter} onChange={(e)=>setDifficultyFilter(e.target.value)}><option>All levels</option>{['Easy','Medium','Hard'].map((x)=><option key={x}>{x}</option>)}</select></label><label>Marks<select value={marksFilter} onChange={(e)=>setMarksFilter(e.target.value)}><option>Any marks</option><option value="1">1 mark</option><option value="2">2 marks</option></select></label><label className="filter-search">Search<input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="MOSFET, bandwidth..."/></label></div><div className="results-summary"><span><strong>{filtered.length}</strong> sample questions</span><span className="small-dot"/> <span>Original local practice examples</span><span className="results-spacer"/><button onClick={()=>onTest('Filtered practice set',filtered)} className="text-link" disabled={!filtered.length}>Practice this set <Icon name="arrow" size={14}/></button></div></section>
    <div className="question-list">{filtered.map((item,index)=><article className="question-card" key={item.id}><div className="question-number">{String(index+1).padStart(2,'0')}</div><div className="question-content"><div className="question-tags"><span>{item.subject}</span><span>{item.topic}</span><span>{item.type||'MCQ'}</span><span className={`difficulty-${item.difficulty.toLowerCase()}`}>{item.difficulty}</span></div><p>{item.question}</p>{item.options?.length>0?<div className="question-options">{item.options.map((option,optionIndex)=><span key={optionIndex}><i>{String.fromCharCode(65+optionIndex)}</i>{option}</span>)}</div>:<p className="nat-preview-note">Enter a numerical answer during practice.</p>}<MotionAccordion summary="View solution" className="solution-details"><p>{item.solution}</p></MotionAccordion></div><div className="question-side"><span>{item.marks} MARK{item.marks===1?'':'S'}</span><small>Original practice</small><button className={`bookmark-button ${saved.bookmarks.includes(item.id)?'is-bookmarked':''}`} onClick={()=>onBookmark(item.id)} aria-label="Bookmark question"><Icon name="bookmark" size={16}/></button></div></article>)}{filtered.length===0&&<div className="empty-state"><span className="empty-search"><Icon name="search" size={22}/></span><h3>No tagged questions match “{search || subjectFilter}”.</h3><p>Full 2007–2026 papers are available in the PDF archive above. Clear filters here to browse all local topic-tagged practice examples.</p></div>}</div>
  </>;
}
function TestsView({ saved, onStart, onReview }) {
  const latest=saved.tests[0];
  const [selectedSet, setSelectedSet] = useState('auto');
  return <><PageHeading eyebrow="BUILT FOR EXAM DAY" title="Practice for exam day" copy="Choose a subject test (20 unique PYQ sets per subject) or a timed 65-question simulation—100% drawn from previous GATE ECE & GA questions." action={<span className="free-badge">No paywall</span>} />
    <section className="full-mock-banner"><div className="mock-banner-art"><span>65</span><i>Q</i></div><div className="mock-banner-content"><Eyebrow>TIMED PYQ SIMULATION</Eyebrow><h2>65-question mock test</h2><p>Three-hour exam simulation built strictly from previous GATE ECE &amp; GA questions, uniquely ordered for every learner and attempt.</p><div className="mock-specs"><span><Icon name="timer" size={14}/> 3-hour timer</span><span><Icon name="bolt" size={14}/> MCQ negative marking</span><span><Icon name="chart" size={14}/> Detailed analysis</span><span><Icon name="check" size={14}/> Auto-submit</span></div></div><button className="button button-primary" onClick={()=>onStart('65-question practice simulation')}>Start practice set <Icon name="arrow" size={15}/></button><div className="mock-banner-grid"/></section>
    <div className="tests-layout"><section className="content-card subject-tests-card"><div className="section-heading"><div><p className="eyebrow">20 PYQ SETS PER SUBJECT</p><h2>Subject tests</h2></div><div className="subject-tests-controls"><span className="test-duration-label">10 PYQS · 20 MIN</span><label className="subject-set-picker"><span>Set</span><select aria-label="Select subject test set" value={selectedSet} onChange={(event)=>setSelectedSet(event.target.value)}><option value="auto">Auto (next set)</option>{Array.from({ length: SUBJECT_TEST_SET_COUNT }, (_, idx) => <option key={idx + 1} value={String(idx + 1)}>Set {idx + 1} of {SUBJECT_TEST_SET_COUNT}</option>)}</select></label></div></div><p className="section-intro">Every subject features {SUBJECT_TEST_SET_COUNT} distinct sets drawn exclusively from verified GATE previous year questions.</p><div className="test-subject-grid">{subjects.map((item)=>{ const nextSet = ((saved.subjectSetSequences?.[item.id] || 0) % SUBJECT_TEST_SET_COUNT) + 1; const activeSet = selectedSet === 'auto' ? nextSet : Number(selectedSet); return <button className="test-subject" key={item.id} onClick={()=>onStart(`${item.name} subject test`, null, activeSet, item.id)}><span className={`mini-subject-icon tone-${item.tone}`}>{item.symbol}</span><span><strong>{item.name}</strong><small>Set {activeSet} of {SUBJECT_TEST_SET_COUNT} · 10 GATE PYQs</small></span><span className="test-arrow"><Icon name="arrow" size={14}/></span></button>; })}</div></section>
      <aside className="content-card recent-test-card"><div className="section-heading"><div><p className="eyebrow">KEEP YOUR EDGE</p><h2>Recent attempts</h2></div><span className="history-icon"><Icon name="chart" size={16}/></span></div>{saved.tests.length===0?<div className="no-attempts"><span className="empty-ring"><Icon name="timer" size={20}/></span><strong>Your first score is a starting point.</strong><p>Take a quick diagnostic to see where you are today.</p><button className="text-link" onClick={()=>onStart('Quick diagnostic')}>Start a quick test <Icon name="arrow" size={13}/></button></div>:<div className="recent-test-content"><div className="recent-score"><strong>{latest.score}%</strong><span>latest accuracy</span><small>{latest.name} · {latest.date}</small></div><div className="recent-insights"><span><b>{latest.correct}</b> correct</span><span><b>{latest.wrong}</b> to review</span><span><b>{latest.duration}</b> used</span></div><div className="test-history-list">{saved.tests.slice(0,5).map((attempt,index)=><button key={`${attempt.setNumber||index}-${attempt.date}-${index}`} onClick={()=>onReview(attempt)} aria-label={`Review ${attempt.name}, ${attempt.score}% accuracy, ${attempt.date}`}><span>{attempt.name}{attempt.setNumber ? ` · Set ${attempt.setNumber}` : ''}<small>{attempt.date} · {attempt.attempted}/{attempt.total} answered</small></span><strong>{attempt.score}% <Icon name="arrow" size={12}/></strong></button>)}</div><button className="button button-outline full-button" onClick={()=>onStart('Quick diagnostic')}>Take another test <Icon name="arrow" size={14}/></button></div>}</aside></div>
    <div className="test-analysis-note"><span><Icon name="chart" size={16}/></span><p><strong>100% Previous Year Questions · 20 unique sets per subject.</strong> All learners share the same verified GATE PYQ bank, while concurrent logins and repeat attempts receive distinct sets.</p><button className="text-link" onClick={()=>onStart('Quick diagnostic')}>Try a sample <Icon name="arrow" size={13}/></button></div>
  </>;
}

function PlannerView({ saved, onTarget, onDailyGoal, onNavigate, onSubject }) {
  const week = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const monday = new Date();
  monday.setDate(monday.getDate()-((monday.getDay()+6)%7));
  const weekLabel = new Intl.DateTimeFormat('en-IN',{month:'long',day:'numeric',year:'numeric'}).format(monday);
  const todayIndex = (new Date().getDay()+6)%7;
  const tasks = [{day:'Mon',subject:'Network Theory',task:'Nodal analysis + 10 PYQs',time:'2h'}, {day:'Tue',subject:'Engineering Mathematics',task:'Eigenvalues & eigenvectors',time:'2h'}, {day:'Wed',subject:'Analog Circuits',task:'BJT biasing · revise notes',time:'2.5h'}, {day:'Thu',subject:'Signals & Systems',task:'Fourier transform practice',time:'2h'}, {day:'Fri',subject:'Digital Circuits',task:'Sequential logic · subject test',time:'2.5h'}, {day:'Sat',subject:'Communication Systems',task:'AM / FM problem set',time:'3h'}, {day:'Sun',subject:'Weekly review',task:'Mock test + weak topic review',time:'3h'}];
  const rankPlan = saved.targetRank === 'AIR <100' ? 'intensive' : saved.targetRank === 'AIR <1000' ? 'balanced' : 'focused';
  const visibleTasks = tasks.slice(0,rankPlan==='intensive'?7:rankPlan==='balanced'?5:6);
  const scheduledHours = visibleTasks.reduce((total, task) => total + Number.parseFloat(task.time), 0);
  return <><PageHeading eyebrow="A PLAN YOU CAN ACTUALLY FOLLOW" title="A plan for your target rank" copy="A realistic weekly rhythm, tuned to your target rank and your daily study goal." action={<span className="plan-live"><i/> GENERATED FOR YOU</span>} />
    <div className="planner-layout"><section className="content-card planner-controls"><Eyebrow>FIRST, SET YOUR TARGET</Eyebrow><h2>What are you aiming for?</h2><p>A target gives your plan a useful pace. You can change it anytime.</p><div className="rank-options">{[{rank:'AIR <100',tag:'AMBITIOUS',pace:'32 hrs / week'},{rank:'AIR <500',tag:'STEADY',pace:'28 hrs / week'},{rank:'AIR <1000',tag:'BALANCED',pace:'22 hrs / week'}].map((option)=><button className={`rank-option ${saved.targetRank===option.rank?'selected':''}`} key={option.rank} onClick={()=>onTarget(option.rank)}><span className="radio"><i/></span><span><strong>{option.rank}</strong><small>{option.tag}</small></span><span className="rank-pace">{option.pace}</span></button>)}</div><div className="goal-setting"><span><strong>Daily study goal</strong><small>Keep the pace sustainable.</small></span><div className="goal-stepper"><button onClick={()=>onDailyGoal(saved.dailyGoal-1)} aria-label="Decrease daily study goal" disabled={saved.dailyGoal<=1}>−</button><strong>{saved.dailyGoal}h</strong><button onClick={()=>onDailyGoal(saved.dailyGoal+1)} aria-label="Increase daily study goal" disabled={saved.dailyGoal>=12}>+</button></div></div><div className="planner-footnote"><span><Icon name="calendar" size={14} /></span><p>Follow this suggested weekly rhythm and click any day’s arrow to jump into that subject.</p></div></section>
    <section className="content-card week-plan-card"><div className="week-plan-header"><div><Eyebrow>YOUR PERSONAL ROADMAP</Eyebrow><h2>This week at a glance</h2><p>Week of {weekLabel} <span>·</span> {rankPlan} pace</p></div><button className="button button-primary" onClick={()=>onNavigate('progress')}>View progress <Icon name="arrow" size={14}/></button></div><div className="week-days">{week.map((day,index)=>{ const date=new Date(monday); date.setDate(monday.getDate()+index); const dateKey=dayKey(date); const studied=saved.studySessions.some((session)=>session.date===dateKey)||saved.dailyTargetCompletions.some((key)=>key.startsWith(`${dateKey}:`)); return <div className={`week-day ${index===todayIndex?'today':''}`} key={day}><span>{day}</span><i className={studied?'day-done':''}>{studied?<Icon name="check" size={11}/>:index+1}</i><small>{tasks[index].time}</small></div>; })}</div><AutoHeight><div className="plan-task-list">{visibleTasks.map((task,index)=>{ const taskSubject=subjects.find((item)=>item.name===task.subject); return <div className={`plan-task ${index===todayIndex?'current':''}`} key={task.day}><span className="task-day">{task.day}</span><span className="task-rail"><i/></span><span className="task-copy"><strong>{task.subject}</strong><small>{task.task}</small></span><span className="task-time"><Icon name="timer" size={13}/>{task.time}</span><button className="task-action" aria-label={`Open ${task.subject}`} onClick={()=>taskSubject?onSubject(taskSubject.id):onNavigate('progress')}><Icon name="arrow" size={14}/></button></div>; })}</div></AutoHeight><div className="plan-summary"><span><Icon name="bolt" size={15}/></span><p><strong>One week at a time.</strong> Your plan is a suggested schedule; finished study days reflect your saved activity.</p><span className="week-hours">{scheduledHours} <small>hrs scheduled</small></span></div></section></div>
  </>;
}

function ProgressView({ saved, onNavigate, onSubject }) {
  const done = subjects.filter((item) => getSubjectProgress(item, saved) === 100).length;
  const accuracy = saved.tests.length ? saved.tests.reduce((sum,test)=>sum+test.score,0)/saved.tests.length : 0;
  const weeklyMinutes = getWeekStudyMinutes(saved.studySessions);
  const weekTotal = weeklyMinutes.reduce((sum,minutes)=>sum+minutes,0);
  const goalMinutes = saved.dailyGoal*60;
  const chartMax = Math.max(goalMinutes,...weeklyMinutes,60);
  const streak = getStudyStreak(saved.studySessions);
  const topicStats = {};
  saved.tests.flatMap((test) => test.review || []).filter((item) => item.answered).forEach((item) => {
    const key = item.subject || 'Unknown subject';
    topicStats[key] ||= { attempted: 0, correct: 0, topics: {} };
    topicStats[key].attempted += 1;
    if (item.correct) topicStats[key].correct += 1;
    topicStats[key].topics[item.topic] ||= { attempted: 0, correct: 0 };
    topicStats[key].topics[item.topic].attempted += 1;
    if (item.correct) topicStats[key].topics[item.topic].correct += 1;
  });
  const subjectStats = Object.entries(topicStats).map(([name, stats]) => ({
    name,
    ...stats,
    accuracy: Math.round(stats.correct / stats.attempted * 100),
    topics: Object.entries(stats.topics).map(([topic, value]) => ({ topic, ...value, accuracy: Math.round(value.correct / value.attempted * 100) })),
  })).sort((a,b)=>a.accuracy-b.accuracy);
  return <><PageHeading eyebrow="YOUR WORK, ADDING UP" title="Your preparation at a glance" copy="A clear view of your consistency, study hours, and the topics that deserve another look." action={<button className="button button-outline" onClick={()=>onNavigate('planner')}>Open study plan <Icon name="arrow" size={14}/></button>} />
    <div className="progress-kpis"><article><span className="kpi-top"><span className="stat-icon tone-bg-orange"><Icon name="bolt" size={16}/></span>Study streak</span><strong><AnimatedCounter value={streak} /> <small>days</small></strong><p>{streak?'One session keeps it going.':'Study today to start a streak.'}</p></article><article><span className="kpi-top"><span className="stat-icon tone-bg-blue"><Icon name="timer" size={16}/></span>Total focus time</span><strong><AnimatedCounter value={Math.floor(saved.studiedMinutes/60)} /><small>h</small> <AnimatedCounter value={saved.studiedMinutes%60} /><small>m</small></strong><p>{saved.tests.length} practice tests completed</p></article><article><span className="kpi-top"><span className="stat-icon tone-bg-green"><Icon name="book" size={16}/></span>Subjects completed</span><strong><AnimatedCounter value={done} /><small> / {subjects.length}</small></strong><p>{getOverallProgress(saved)}% syllabus coverage</p></article><article><span className="kpi-top"><span className="stat-icon tone-bg-purple"><Icon name="chart" size={16}/></span>Mock accuracy</span><strong>{saved.tests.length?<AnimatedCounter value={Math.round(accuracy)} />:'—'}<small>{saved.tests.length?'%':' '}</small></strong><p>{saved.tests.length?'Average across attempts':'Take a test to begin'}</p></article></div>
    <div className="progress-two-col"><section className="content-card study-chart-card"><div className="section-heading"><div><Eyebrow>CONSISTENCY BEATS CRAMMING</Eyebrow><h2>Study hours</h2></div><span className="chart-range">THIS WEEK</span></div><div className="hours-chart"><div className="chart-y"><span>{saved.dailyGoal}h</span><span>{Math.ceil(saved.dailyGoal*.75)}h</span><span>{Math.ceil(saved.dailyGoal*.5)}h</span><span>{Math.ceil(saved.dailyGoal*.25)}h</span><span>0</span></div><div className="chart-columns"><div className="chart-goal-line" style={{bottom:`calc(22px + ${(goalMinutes/chartMax)*100}% * (1 - 22 / 163))`}}><span>{saved.dailyGoal}h goal</span></div>{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((day,index)=>{ const minutes=weeklyMinutes[index]; const pct=minutes===0?0:Math.max(4,Math.min(100,minutes/chartMax*100)); const label=minutes>=60?`${(minutes/60).toFixed(1)}h`:`${minutes}m`; return <div className="chart-day" key={day} title={`${day}: ${label} studied (goal ${saved.dailyGoal}h)`}><div className="bar-track"><AnimatedProgressBar percent={pct} vertical /></div><span>{day}</span></div>; })}</div></div><div className="chart-legend"><span><i className="legend-bar"/> Study time</span><span><i className="legend-goal"/> Daily goal ({saved.dailyGoal}h)</span><strong>{Math.floor(weekTotal/60)}h {weekTotal%60}m <small>of {saved.dailyGoal*7}h goal</small></strong></div></section>
      <section className="content-card weak-topics-card"><div className="section-heading"><div><Eyebrow>WHERE TO FOCUS NEXT</Eyebrow><h2>Suggested review</h2></div><span className="focus-chip">FOCUS</span></div><p className="weak-intro">Start with subjects that still have uncompleted topics.</p>{subjects.filter((item)=>getSubjectProgress(item,saved)<100).sort((a,b)=>getSubjectProgress(a,saved)-getSubjectProgress(b,saved)).slice(0,4).map((item)=>{ const topic=item.topics.find((name)=>!saved.completedTopics.includes(`${item.id}:${name}`))||item.topics[0]; const progress=getSubjectProgress(item,saved); return <div className="weak-topic-row" key={item.id}><span className={`weak-icon tone-${item.tone}`}>{item.symbol}</span><span><strong>{item.name}</strong><small>{topic} · {progress}% complete</small></span><span className="weak-bar"><AnimatedProgressBar percent={progress} /></span><button aria-label={`Study ${topic} in ${item.name}`} onClick={()=>onSubject(item.id)}><Icon name="arrow" size={13}/></button></div>; })}{done===subjects.length&&<p className="weak-intro">All syllabus topics are marked complete. Revisit any subject for review.</p>}<button className="text-link full-focus-link" onClick={()=>onNavigate('syllabus')}>View full syllabus <Icon name="arrow" size={13}/></button></section></div>
    <section className="content-card subject-analytics"><div className="section-heading"><div><Eyebrow>BASED ON SAVED ANSWERS</Eyebrow><h2>Subject performance</h2></div><button className="text-link" onClick={()=>onNavigate('mistakes')}>Review mistakes <Icon name="arrow" size={13}/></button></div>{subjectStats.length?subjectStats.map((item)=><article className="analytics-subject" key={item.name}><div><strong>{item.name}</strong><span>{item.correct}/{item.attempted} correct · {item.accuracy}%</span></div><i><motion.b initial={{ width: '0%' }} animate={{ width: `${item.accuracy}%` }} transition={{ duration: 0.55, ease: EASE_OUT_EXPO }} /></i><small>{item.topics.sort((a,b)=>a.accuracy-b.accuracy).slice(0,2).map((topic)=>`${topic.topic}: ${topic.accuracy}%`).join(' · ')}</small></article>):<div className="empty-state"><h3>No topic analytics yet.</h3><p>Complete a practice attempt to see accuracy derived from saved question responses. Older attempts without answer details are excluded.</p></div>}</section>
    <div className="progress-bottom-row"><div className="content-card streak-card"><div className="streak-flame"><Icon name="bolt" size={18} /></div><div><Eyebrow>YOUR CURRENT STREAK</Eyebrow><strong>{streak} {streak===1?'day':'days'} in a row</strong><p>{streak?'Come back tomorrow and keep it going.':'Study for 25 minutes to begin.'}</p></div><div className="streak-days">{['M','T','W','T','F','S','S'].map((day,index)=><i className={weeklyMinutes[index]>0?'filled':''} key={`${day}${index}`}>{weeklyMinutes[index]>0?<Icon name="check" size={11}/>:day}</i>)}</div></div><div className="content-card goal-card"><span className="goal-icon"><Icon name="chart" size={18} /></span><div><Eyebrow>THIS WEEK’S GOAL</Eyebrow><strong>Build your rhythm</strong><p>Targeting {saved.targetRank} · {saved.dailyGoal}h daily</p></div><button className="text-link" onClick={()=>onNavigate('planner')}>Adjust <Icon name="arrow" size={13}/></button></div></div>
  </>;
}

function DailyQuestion({saved,onNotice,onAnswer}) {
  const today=new Date();
  const monthLabel=new Intl.DateTimeFormat('en-IN',{month:'short'}).format(today).toUpperCase();
  const questionId=`daily-${dayKey(today)}`;
  const previousAnswer=saved.answeredQuestions.find((item)=>item.id===questionId);
  const [answer,setAnswer]=useState(previousAnswer?.selected ?? null);
  const [submitted,setSubmitted]=useState(Boolean(previousAnswer));
  const options=[
    'Its real part is negative for all ω',
    'Its real part is non-negative for Re(s) > 0',
    'Its poles must all lie strictly on the jω axis',
    'It must have more zeros than poles',
  ];
  const handleSubmit=()=>{if(answer===null){onNotice('Choose an answer first.');return;}setSubmitted(true);onAnswer({id:questionId,date:dayKey(today),selected:answer,correct:answer===1});};
  return <section className="content-card daily-card"><div className="section-heading"><div><p className="eyebrow">A LITTLE PRACTICE, EVERY DAY</p><h2>Question of the day</h2></div><span className="date-stamp"><span>{monthLabel}</span><strong>{today.getDate()}</strong></span></div><div className="question-meta"><span>NETWORK THEORY</span><span>1 MARK</span><span>MCQ</span></div><p className="daily-question">For a passive two-terminal network, the driving-point impedance is a positive real function. Which property must it satisfy?</p><div className="daily-options">{options.map((option,index)=><motion.button whileTap={!submitted ? { scale: 0.985 } : undefined} transition={SPRING_SNAPPY} key={index} className={`daily-option ${answer===index?'selected':''} ${submitted&&index===1?'correct':''} ${submitted&&answer===index&&index!==1?'incorrect':''}`} onClick={()=>{if(!submitted)setAnswer(index);}}><span>{String.fromCharCode(65+index)}</span>{option}</motion.button>)}</div>{submitted&&<motion.p initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className={`daily-feedback ${answer===1?'correct':'incorrect'}`}>{answer===1?'That’s right.':'Not quite.'} A positive real function has non-negative real part when Re(s) &gt; 0.</motion.p>}<motion.button whileTap={{ scale: 0.98 }} transition={SPRING_SNAPPY} className={`button ${submitted&&answer===1?'button-outline':'button-primary'} full-button`} onClick={submitted?()=>{setAnswer(null);setSubmitted(false);}:handleSubmit}>{submitted?(answer===1?'Practice again':'Try again'):'Check answer'} <Icon name={submitted&&answer===1?'check':'arrow'} size={15}/></motion.button></section>;
}

function MobileNav({view,onNavigate}) { return <nav className="mobile-bottom-nav" aria-label="Mobile navigation">{[{id:'home',label:'Home',icon:'grid'},{id:'learn',label:'Learn',icon:'book'},{id:'practice',label:'Practice',icon:'timer'},{id:'plan',label:'Progress',icon:'chart'}].map((item)=>{ const isActive = view === item.id; return <button key={item.id} className={isActive?'active':''} onClick={()=>onNavigate(item.id)}>{isActive && <motion.span className="mobile-nav-pill" layoutId="mobile-nav-pill" transition={SPRING_SNAPPY} aria-hidden="true" />}<Icon name={item.icon} size={18}/><span>{item.label}</span></button>; })}</nav>; }

function Modal({ modal, saved, session, userSeed, cloudConfigured, syncStatus, syncError, onClose, onSignIn, onSignUp, onResetPassword, onSignOut, onManualTimerChange, onStudyDone, onTestDone, onNextTest }) {
  if (modal.type === 'account') return <AccountModal session={session} cloudConfigured={cloudConfigured} syncStatus={syncStatus} syncError={syncError} onClose={onClose} onSignIn={onSignIn} onSignUp={onSignUp} onResetPassword={onResetPassword} onSignOut={onSignOut} />;
  if (modal.type==='video') return <VideoModal video={modal.video} onClose={onClose} />;
  if (modal.type==='note') return <PopulatedNoteModal {...modal} saved={saved} onClose={onClose} />;
  if (modal.type==='study') return <StudyModal subject={subjects.find((item)=>item.id===modal.subjectId)||subjects[0]} topic={modal.topic} onClose={onClose} onDone={onStudyDone} onRunningChange={onManualTimerChange}/>;
  if (modal.type==='test') return <TestModal modal={modal} saved={saved} userSeed={userSeed} onClose={onClose} onDone={onTestDone}/>;
  if (modal.type==='result') return <ResultModal result={modal.result} onClose={onClose} onNextTest={onNextTest}/>;
  return null;
}

function AccountModal({ session, cloudConfigured, syncStatus, syncError, onClose, onSignIn, onSignUp, onResetPassword, onSignOut }) {
  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [working, setWorking] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setWorking(true);
    setMessage('');
    setError('');
    try {
      if (mode === 'reset') {
        await onResetPassword(email.trim());
        setMessage('Password reset instructions are on the way if this address has an account.');
      } else if (mode === 'signup') {
        const result = await onSignUp(email.trim(), password);
        setMessage(result?.needsEmailConfirmation ? 'Check your email to confirm your account, then sign in here.' : 'Account created. Restoring your study progress…');
      } else {
        await onSignIn(email.trim(), password);
        setMessage('Signed in. Restoring your study progress…');
      }
    } catch (submitError) {
      setError(submitError.message || 'We could not complete that request. Please try again.');
    } finally {
      setWorking(false);
    }
  };

  const closeOnBackdrop = (event) => { if (event.target === event.currentTarget) onClose(); };
  if (!cloudConfigured) {
    return <div className="modal-backdrop" onMouseDown={closeOnBackdrop}><section className="modal account-modal" role="dialog" aria-modal="true" aria-labelledby="account-title"><div className="modal-top"><span className="modal-brand"><i><Icon name="user" size={13}/></i> ACCOUNT SYNC</span><button className="icon-action" onClick={onClose} aria-label="Close"><Icon name="close"/></button></div><div className="account-modal-body"><Eyebrow>ONE-TIME SETUP</Eyebrow><h2 id="account-title">Continue your preparation anywhere</h2><p>Cloud sign-in is ready in the app, but this deployment still needs a Supabase project connection.</p><ol className="account-setup-steps"><li>Create a Supabase project and run <code>supabase/migrations/20261206000000_create_study_progress.sql</code> in its SQL Editor.</li><li>Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to the Vercel project environment, then redeploy.</li><li>Set the Supabase Site URL to <code>https://gate-ece-hub.vercel.app</code> and allow that URL for email redirects.</li></ol><p className="account-setup-note">The publishable/anon key belongs in the frontend. Never put a Supabase service-role key in a <code>VITE_</code> variable.</p><button className="button button-outline full-button" onClick={onClose}>Continue with this device</button></div></section></div>;
  }

  if (session) {
    const statusCopy = syncStatus === 'loading' ? 'Restoring your latest progress…'
      : syncStatus === 'saving' ? 'Saving your latest changes…'
        : syncStatus === 'saved' ? 'Your preparation is synced and ready on your other devices.'
          : syncStatus === 'offline' ? 'You are offline. Changes stay saved on this device and will sync when you reconnect.'
            : 'Cloud sync needs attention. Your local progress is still safe on this device.';
    return <div className="modal-backdrop" onMouseDown={closeOnBackdrop}><section className="modal account-modal" role="dialog" aria-modal="true" aria-labelledby="account-title"><div className="modal-top"><span className="modal-brand"><i><Icon name="user" size={13}/></i> ACCOUNT SYNC</span><button className="icon-action" onClick={onClose} aria-label="Close"><Icon name="close"/></button></div><div className="account-modal-body"><Eyebrow>YOUR ACCOUNT</Eyebrow><h2 id="account-title">Continue where you left off</h2><p className="account-email">{session.user.email}</p><div className={`account-sync-state sync-${syncStatus}`}><span><Icon name={syncStatus === 'saved' ? 'check' : syncStatus === 'error' ? 'close' : 'timer'} size={17}/></span><div><strong>{statusCopy}</strong>{syncError && <small>{syncError}</small>}</div></div><p className="account-sync-details">Your syllabus progress, study sessions, bookmarks, mock results, planner, and notes load and sync automatically for this account.</p><button className="button button-outline full-button" onClick={async () => { setWorking(true); setError(''); try { await onSignOut(); } catch (signOutError) { setError(signOutError.message || 'Could not save and sign out. Please try again.'); } finally { setWorking(false); } }} disabled={working || syncStatus === 'loading'}>{working ? 'Saving…' : 'Sign out'}</button>{error && <p className="account-form-error" role="alert">{error}</p>}</div></section></div>;
  }

  const formTitle = mode === 'signup' ? 'Create your study account' : mode === 'reset' ? 'Reset your password' : 'Sign in to your study account';
  const formCopy = mode === 'signup'
    ? 'Create a free account to sync your syllabus, practice, and study history.'
    : mode === 'reset'
      ? 'Enter your email and we will send you a password reset link.'
      : 'Use the same email on every device to restore your syllabus, practice, and study history.';
  const switchMode = (nextMode) => {
    setError('');
    setMessage('');
    setMode(nextMode);
  };
  return <div className="modal-backdrop" onMouseDown={closeOnBackdrop}><section className="modal account-modal" role="dialog" aria-modal="true" aria-labelledby="account-title"><div className="modal-top"><span className="modal-brand"><i><Icon name="user" size={13}/></i> ACCOUNT SYNC</span><button className="icon-action" onClick={onClose} aria-label="Close"><Icon name="close"/></button></div><div className="account-modal-body"><AutoHeight><div className="account-morph-inner"><Eyebrow>YOUR PREPARATION, SAVED</Eyebrow>{mode !== 'reset' && <div className={`auth-segmented ${mode === 'signup' ? 'is-signup' : ''}`} role="tablist" aria-label="Authentication mode"><button type="button" role="tab" aria-selected={mode === 'signin'} className={mode === 'signin' ? 'active' : ''} onClick={() => switchMode('signin')}>{mode === 'signin' && <motion.span className="auth-segmented-thumb" layoutId="auth-mode-pill" transition={SPRING_SNAPPY} aria-hidden="true" />}<span>Sign in</span></button><button type="button" role="tab" aria-selected={mode === 'signup'} className={mode === 'signup' ? 'active' : ''} onClick={() => switchMode('signup')}>{mode === 'signup' && <motion.span className="auth-segmented-thumb" layoutId="auth-mode-pill" transition={SPRING_SNAPPY} aria-hidden="true" />}<span>Create account</span></button></div>}<div key={mode} className="auth-heading-crossfade"><h2 id="account-title">{formTitle}</h2><p>{formCopy}</p></div><form className="account-form" onSubmit={submit}><label>Email address<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" placeholder="you@example.com" required /></label>{mode !== 'reset' && <label className="auth-field-enter">Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} minLength={8} placeholder="At least 8 characters" required /></label>}<button className="button button-primary full-button" type="submit" disabled={working}>{working ? 'Please wait…' : mode === 'signup' ? 'Create account' : mode === 'reset' ? 'Send reset email' : 'Sign in'} <Icon name="arrow" size={14}/></button></form>{message && <p className="account-form-message auth-field-enter" role="status">{message}</p>}{error && <p className="account-form-error auth-field-enter" role="alert">{error}</p>}<div className="account-mode-links">{mode === 'signin' ? <><button type="button" onClick={() => switchMode('signup')}>Need an account? Sign up</button><button type="button" onClick={() => switchMode('reset')}>Forgot password?</button></> : <button type="button" onClick={() => switchMode('signin')}>Back to sign in</button>}</div><p className="account-local-note">Your current browser copy stays available if you are offline.</p></div></AutoHeight></div></section></div>;
}

function hasResponse(question, response) {
  if (response === undefined || response === null) return false;
  if (question.type === 'MSQ') return Array.isArray(response) && response.length > 0;
  if (question.type === 'NAT') return String(response).trim() !== '';
  return true;
}

function isCorrectAnswer(question, response) {
  if (!hasResponse(question, response)) return false;
  if (question.type === 'MSQ') {
    return Array.isArray(response)
      && response.length === question.answer.length
      && response.every((choice) => question.answer.includes(choice));
  }
  if (question.type === 'NAT') {
    const value = Number(response);
    return Number.isFinite(value) && Math.abs(value - question.answer) <= (question.tolerance ?? 0);
  }
  return response === question.answer;
}

function VideoModal({ video, onClose }) {
  useEffect(() => {
    const closeOnEscape = (event) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [onClose]);
  const isPlaylist = video.kind === 'playlist';
  const embedUrl = isPlaylist
    ? `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(video.id)}&rel=0`
    : `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?rel=0&playsinline=1`;
  return <div className="modal-backdrop video-backdrop" onMouseDown={(event)=>{if(event.target===event.currentTarget)onClose();}}><section className="modal video-modal" role="dialog" aria-modal="true" aria-labelledby="video-title"><div className="modal-top"><span className="modal-brand"><i><Icon name="play" size={13}/></i> WATCH IN GATE ECE HUB</span><button className="icon-action" onClick={onClose} aria-label="Close video player"><Icon name="close"/></button></div><div className="video-player-frame"><iframe src={embedUrl} title={`${video.title || 'YouTube video'} — embedded player`} allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy" /></div><div className="video-modal-details"><div><Eyebrow>{video.channel || (isPlaylist ? 'YOUTUBE PLAYLIST' : 'YOUTUBE VIDEO')}</Eyebrow><h2 id="video-title">{video.title || (isPlaylist ? 'Watch playlist' : 'Watch video')}</h2><p>Playback stays in this window. YouTube serves the video, so availability and ads follow the creator’s settings.</p></div><a className="button button-outline" href={video.fallbackUrl} target="_blank" rel="noreferrer">Open on YouTube <Icon name="external" size={13}/></a></div></section></div>;
}

function PopulatedNoteModal({subject,kind,saved,onClose}) {
  const info=noteKinds.find((item)=>item.id===kind)||noteKinds[0];
  const material=noteMaterials[subject.id]||noteMaterials.maths;
  const key=`${subject.id}-${kind}`;
  const showConcepts=kind==='handwritten'||kind==='short';
  return <div className="modal-backdrop" onMouseDown={(e)=>{if(e.target===e.currentTarget)onClose();}}><section className="modal note-reader" role="dialog" aria-modal="true" aria-labelledby="note-title"><div className="modal-top"><span className="modal-brand"><i>ECE</i> STUDY NOTES</span><button className="icon-action" onClick={onClose} aria-label="Close"><Icon name="close"/></button></div><div className="note-reader-body"><Eyebrow>{subject.name.toUpperCase()} · {info.label.toUpperCase()}</Eyebrow><h2 id="note-title">{info.title(subject.short)}</h2><p className="note-lede">{material.overview}</p><div className="note-callout"><span><Icon name="book" size={15}/></span><p><strong>Reference coverage · {material.source}</strong><br/>{material.sourceTopics}</p></div><div className="note-source-caption">{material.source.includes('Supplemental')?'Original study guide covering verbal, numerical, analytical, and spatial aptitude for GATE.':'Structured study summaries aligned to the GATE ECE syllabus and reference chapters.'}</div>
    {showConcepts&&<section className="note-material-section"><div className="note-section-heading"><Eyebrow>{kind==='short'?'QUICK REVIEW':'CONCEPT WALKTHROUGH'}</Eyebrow><h3>{kind==='short'?'Five ideas to recall':'Build the topic from the basics'}</h3></div><div className="note-concept-list">{material.concepts.map((item,index)=><article className="note-concept" key={item.title}><span className="note-concept-number">{String(index+1).padStart(2,'0')}</span><div><h4>{item.title}</h4><p>{kind==='short'?item.summary:item.detail}</p>{kind==='short'&&<small>{item.detail}</small>}</div></article>)}</div></section>}
    {kind==='formula'&&<section className="note-material-section"><div className="note-section-heading"><Eyebrow>FORMULA SHEET</Eyebrow><h3>Core relationships</h3></div><div className="note-formula-list">{material.formulas.map((item)=><article className="note-formula-row" key={item.label}><span>{item.label}</span><code>{item.formula}</code><p>{item.note}</p></article>)}</div></section>}
    {kind==='important'&&<section className="note-material-section"><div className="note-section-heading"><Eyebrow>ACTIVE RECALL</Eyebrow><h3>Try each question before revealing its answer</h3></div><div className="note-question-list">{material.questions.map((item,index)=><MotionAccordion className="note-question" key={item.prompt} summary={<><span className="note-q-num">{String(index+1).padStart(2,'0')}</span><span>{item.prompt}</span></>}><p>{item.answer}</p></MotionAccordion>)}</div></section>}
    {kind==='revision'&&<section className="note-material-section"><div className="note-section-heading"><Eyebrow>FINAL PASS</Eyebrow><h3>Revision checklist</h3></div><ul className="note-checklist">{material.revision.map((item,index)=><li key={item}><span>{String(index+1).padStart(2,'0')}</span>{item}</li>)}</ul><div className="note-traps"><strong>Common traps</strong><ul>{material.traps.map((item)=><li key={item}>{item}</li>)}</ul></div></section>}
    <div className="note-reader-topics"><span>SYLLABUS TOPICS</span><p>{subject.topics.join(' · ')}</p></div></div><div className="modal-footer"><span className="local-only-label">{saved.offlineNotes.includes(key)?'SAVED ON THIS DEVICE':'READING PREVIEW'}</span><button className="button button-primary" onClick={onClose}>Done revising <Icon name="check" size={14}/></button></div></section></div>;
}

function StudyModal({subject,topic,onClose,onDone,onRunningChange}) {
  const [seconds,setSeconds]=useState(25*60);
  const [running,setRunning]=useState(false);
  useEffect(()=>{onRunningChange?.(running);return()=>onRunningChange?.(false);},[running,onRunningChange]);
  useEffect(()=>{if(!running)return undefined;const timer=window.setInterval(()=>setSeconds((value)=>{if(value<=1){setRunning(false);return 0;}return value-1;}),1000);return()=>window.clearInterval(timer);},[running]);
  const mm=String(Math.floor(seconds/60)).padStart(2,'0');const ss=String(seconds%60).padStart(2,'0');
  const elapsedMinutes=Math.floor((25*60-seconds)/60);
  return <div className="modal-backdrop" onMouseDown={(e)=>{if(e.target===e.currentTarget)onClose();}}><section className="modal study-modal" role="dialog" aria-modal="true" aria-labelledby="study-title"><div className="modal-top"><span className="modal-brand"><i><Icon name="timer" size={13} /></i> FOCUS SESSION</span><button className="icon-action" onClick={onClose} aria-label="Close"><Icon name="close"/></button></div><div className="study-modal-body"><span className={`subject-symbol-large tone-bg-${subject.tone}`}>{subject.symbol}</span><Eyebrow>25 MIN · ONE FOCUSED SESSION</Eyebrow><h2 id="study-title">Study {subject.name}</h2><p>Start with one topic. No pressure to finish the whole subject today.</p><div className="focus-timer"><strong>{mm}:{ss}</strong><span>{seconds===0?'SESSION COMPLETE':running?'FOCUS IN PROGRESS':'READY WHEN YOU ARE'}</span></div><div className="focus-topic"><span>UP NEXT</span><strong>{topic || subject.topics[0]}</strong><p>{subject.summary}</p></div></div><div className="modal-footer"><button className="button button-outline" onClick={()=>{if(seconds===0){setSeconds(25*60);setRunning(false);}else setRunning((value)=>!value);}}>{running?'Pause session':seconds===0?'Restart session':'Start focus timer'}</button><button className="button button-primary" disabled={elapsedMinutes===0} onClick={()=>onDone(elapsedMinutes)}>Save session <Icon name="check" size={14}/></button></div></section></div>;
}

function TestModal({modal,saved,userSeed='guest',onClose,onDone}) {
  const hasExplicitSet = Number.isFinite(Number(modal.setNumber)) && modal.setNumber !== null;
  const sequence = hasExplicitSet ? Number(modal.setNumber) - 1 : (saved.mockSetSequence || 0);
  const generated = useMemo(() => generateMockQuestionSet(modal.test, {
    sequence,
    setNumber: hasExplicitSet ? Number(modal.setNumber) : null,
    userSeed,
  }), [modal.test, sequence, hasExplicitSet, modal.setNumber, userSeed]);
  const testQuestions = modal.questions || generated.questions;
  const total = testQuestions.length;
  const full = generated.fullLength && !modal.questions;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [markedForReview, setMarkedForReview] = useState([]);
  const [visited, setVisited] = useState([0]);
  const [elapsed, setElapsed] = useState(0);
  const [remaining, setRemaining] = useState(full ? 3 * 60 * 60 : 20 * 60);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);
  const submittedRef = useRef(false);
  useEffect(() => {
    const interval = window.setInterval(() => {
      setElapsed((time) => time + 1);
      setRemaining((time) => Math.max(0, time - 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);
  useEffect(() => {
    setVisited((items) => items.includes(index) ? items : [...items, index]);
  }, [index]);
  const timeLabel = full
    ? `${String(Math.floor(remaining / 3600)).padStart(2, '0')}:${String(Math.floor((remaining % 3600) / 60)).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`
    : `${String(Math.floor(remaining / 60)).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`;
  const current = testQuestions[index];
  const currentResponse = answers[current.id];
  const currentType = current.type || 'MCQ';
  const submit = () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    const review = testQuestions.map((question) => {
      const response = answers[question.id];
      const answered = hasResponse(question, response);
      return {
        question: question.question,
        type: question.type || 'MCQ',
        subject: question.subject,
        topic: question.topic,
        options: question.options || [],
        response: answered ? response : null,
        answer: question.answer,
        correct: answered && isCorrectAnswer(question, response),
        solution: question.solution,
        marks: question.marks,
        answered,
      };
    });
    const attempted = review.filter((item) => item.answered);
    const correct = attempted.filter((item) => item.correct).length;
    const wrong = attempted.length - correct;
    const weakTopics = [...new Set(attempted.filter((item) => !item.correct).map((item) => item.topic))];
    const maxMarks = testQuestions.reduce((sum, question) => sum + question.marks, 0);
    const netMarks = attempted.reduce((sum, item) => {
      if (item.correct) return sum + item.marks;
      if (item.type !== 'MCQ') return sum;
      return sum - (item.marks === 1 ? 1 / 3 : 2 / 3);
    }, 0);
    onDone({
      name: modal.test,
      score: attempted.length ? Math.round((correct / attempted.length) * 100) : 0,
      correct,
      wrong,
      attempted: attempted.length,
      total,
      duration: `${Math.floor(elapsed / 60)}m ${elapsed % 60}s`,
      timePerQuestion: attempted.length ? Math.round(elapsed / attempted.length) : 0,
      weakTopics,
      netMarks: Number(netMarks.toFixed(2)),
      maxMarks,
      date: new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' }).format(new Date()),
      setNumber: generated.setNumber || (sequence + 1),
      subjectId: modal.subjectId || null,
      questionIds: testQuestions.map((item) => item.id),
      review,
      preview: true,
    });
  };
  useEffect(() => {
    if (remaining === 0) submit();
  }, [remaining]);
  const toggleReview = () => {
    setMarkedForReview((items) => items.includes(current.id)
      ? items.filter((item) => item !== current.id)
      : [...items, current.id]);
  };
  const answerQuestion = (optionIndex) => {
    if (currentType !== 'MSQ') {
      setAnswers((value) => ({ ...value, [current.id]: optionIndex }));
      return;
    }
    setAnswers((value) => {
      const selected = Array.isArray(value[current.id]) ? value[current.id] : [];
      return {
        ...value,
        [current.id]: selected.includes(optionIndex)
          ? selected.filter((item) => item !== optionIndex)
          : [...selected, optionIndex],
      };
    });
  };
  const answeredCount = testQuestions.filter((question) => hasResponse(question, answers[question.id])).length;
  return <div className="modal-backdrop test-backdrop"><section className="modal test-modal" role="dialog" aria-modal="true" aria-labelledby="test-title">
    <header className="test-topbar"><div><span className="modal-brand"><i><Icon name="book" size={13} /></i> GATE ECE PRACTICE</span><h2 id="test-title">{modal.test}</h2><small className="mock-origin">{generated.setCount ? `20 PYQ SETS · SET ${generated.setNumber} OF ${generated.setCount}` : `SHARED PYQ POOL · SET ${generated.setNumber}`}</small></div><span className="test-live-time"><Icon name="timer" size={15}/>{timeLabel}</span><button type="button" className="button button-outline test-submit-top" onClick={()=>setConfirmSubmit(true)}>Submit test</button><button className="icon-action" onClick={()=>setConfirmExit(true)} aria-label="Exit test"><Icon name="close"/></button></header>
    <div className="test-progress-line"><i style={{width:`${(index+1)/total*100}%`}}/></div>
    <div className="test-body"><aside className="test-question-nav"><span>QUESTION PALETTE</span><div>{testQuestions.map((question,num)=>{ const answered=hasResponse(question,answers[question.id]); return <button key={question.id} className={`${num===index?'current':''} ${answered?'answered':''} ${markedForReview.includes(question.id)?'marked':''} ${visited.includes(num)?'':'not-visited'}`} aria-label={`Question ${num+1}${answered?', answered':''}${markedForReview.includes(question.id)?', marked for review':''}`} onClick={()=>setIndex(num)}>{num+1}</button>; })}</div><p><i className="palette-answered"/> Answered</p><p><i className="palette-marked"/> Marked for review</p><p><i className="palette-not-visited"/> Not visited</p><span className="negative-note"><Icon name="bolt" size={13}/> MCQ only: −⅓ / −⅔</span></aside>
      <article className="test-question">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            className="test-question-stage"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
          >
            <div className="test-question-meta"><span>QUESTION {String(index+1).padStart(2,'0')} OF {total} · {currentType} · {(current.source || 'GATE ECE PYQ').toUpperCase()}</span><span>{current.subject.toUpperCase()} · {current.marks} MARK{current.marks===1?'':'S'}</span></div><h3>{current.question}</h3>
            {currentType === 'NAT'
              ? <label className="nat-answer-field">Numerical answer<input type="number" step="any" value={currentResponse ?? ''} onChange={(event)=>setAnswers((value)=>({...value,[current.id]:event.target.value}))} aria-label="Numerical answer"/></label>
              : <><p className="answer-instruction">{currentType === 'MSQ' ? 'Select all correct options.' : 'Select one option.'}</p><div className={`test-answer-options ${currentType==='MSQ'?'multi-select':''}`}>{current.options.map((option,optionIndex)=>{ const selected=currentType==='MSQ' ? Array.isArray(currentResponse)&&currentResponse.includes(optionIndex) : currentResponse===optionIndex; return <motion.button whileTap={{ scale: 0.985 }} transition={SPRING_SNAPPY} key={optionIndex} className={selected?'selected':''} aria-pressed={selected} onClick={()=>answerQuestion(optionIndex)}><span>{String.fromCharCode(65+optionIndex)}</span>{option}</motion.button>; })}</div></>}
          </motion.div>
        </AnimatePresence>
        <div className="test-answer-actions"><button className={`text-link ${markedForReview.includes(current.id)?'is-review-marked':''}`} onClick={toggleReview}>{markedForReview.includes(current.id)?'Remove review mark':'Mark for review'}</button><button className="text-link" onClick={()=>setAnswers((value)=>{const next={...value};delete next[current.id];return next;})} disabled={!hasResponse(current,currentResponse)}>Clear response</button></div>
        <div className="test-bottom-controls"><motion.button whileTap={{ scale: 0.97 }} transition={SPRING_SNAPPY} className="button button-outline" onClick={()=>setIndex((value)=>Math.max(0,value-1))} disabled={index===0}>Previous</motion.button><motion.button whileTap={{ scale: 0.97 }} transition={SPRING_SNAPPY} className="button button-primary" onClick={()=>{if(index+1>=total){setConfirmSubmit(true);}else setIndex((value)=>value+1);}}>{index+1>=total?'Submit mock':'Save & next'} <Icon name="arrow" size={14}/></motion.button></div>
      </article>
    </div>
    <footer className="test-modal-footer">100% previous GATE ECE &amp; GA questions · {total} unique questions.</footer>
    {confirmSubmit&&<div className="confirm-overlay"><div><Eyebrow>READY TO FINISH?</Eyebrow><h3>Submit your test?</h3><p>{answeredCount} of {total} questions answered. Your result and question review will be saved on this device.</p><div><button className="button button-outline" onClick={()=>setConfirmSubmit(false)}>Keep going</button><button className="button button-primary" onClick={submit}>Submit test <Icon name="check" size={14}/></button></div></div></div>}
    {confirmExit&&<div className="confirm-overlay"><div><Eyebrow>LEAVE PRACTICE TEST?</Eyebrow><h3>Exit without submitting?</h3><p>You have answered {answeredCount} of {total} questions. Exiting now discards this in-progress attempt.</p><div><button className="button button-outline" onClick={()=>setConfirmExit(false)}>Keep going</button><button className="button button-primary" onClick={onClose}>Exit test</button></div></div></div>}
  </section></div>;
}

function ResultModal({result,onClose,onNextTest}) {
  const answerText = (item, response) => {
    if (response === null || response === undefined) return 'Not answered';
    if (item.type === 'NAT') return String(response);
    if (item.type === 'MSQ') return response.map((choice) => `${String.fromCharCode(65 + choice)}. ${item.options[choice]}`).join('; ');
    return item.options[response] ?? 'No valid response';
  };
  return <div className="modal-backdrop"><section className="modal result-modal" role="dialog" aria-modal="true" aria-labelledby="result-title"><div className="modal-top"><span className="modal-brand"><i><Icon name="check" size={13} /></i> TEST COMPLETE · {result.date.toUpperCase()}</span><button className="icon-action" onClick={onClose} aria-label="Close"><Icon name="close"/></button></div><div className="result-body"><div className="result-score-ring" style={{'--score':`${result.score}%`}}><div><strong>{result.score}<small>%</small></strong><span>ACCURACY</span></div></div><Eyebrow>NICE WORK · {result.name.toUpperCase()}</Eyebrow><h2 id="result-title">Every attempt is progress.</h2><p className="result-description">You answered {result.attempted} of {result.total} questions in {result.duration}.</p><div className="result-metrics"><div><strong>{result.correct}</strong><span>Correct</span></div><div><strong>{result.wrong}</strong><span>Review</span></div><div><strong>{result.netMarks}/{result.maxMarks}</strong><span>Net marks</span></div><div><strong>{result.timePerQuestion}s</strong><span>Avg. / question</span></div></div><div className="result-review"><div><Eyebrow>YOUR REVIEW LIST</Eyebrow><span className="local-only-label">PREVIOUS GATE QUESTIONS</span></div>{result.weakTopics?.length?result.weakTopics.map((topic)=><span className="review-topic" key={topic}><Icon name="book" size={13}/>{topic}<Icon name="arrow" size={12}/></span>):<p>You got every attempted question right. Try another subject or set to keep practising.</p>}</div>{result.review?.length>0&&<section className="question-review-list"><h3>Question-by-question review</h3>{result.review.map((item,index)=><details className={`result-question-review ${item.answered?(item.correct?'is-correct':'is-incorrect'):'is-unanswered'}`} key={`${index}-${item.topic}`}><summary><span>Q{index+1} · {item.type} · {item.topic}</span><strong>{item.answered?(item.correct?'Correct':'Incorrect'):'Unanswered'}</strong></summary><p>{item.question}</p><small>Your answer: {answerText(item,item.response)}</small><small>Correct answer: {answerText(item,item.answer)}</small><p className="review-explanation">{item.solution}</p></details>)}</section>}<p className="result-footnote">All questions are drawn from previous GATE ECE &amp; GA papers; open PYQ Explorer for full 2007–2026 PDFs.</p></div><div className="modal-footer"><span className="local-only-label">SAVED ON THIS DEVICE</span><div className="result-actions"><button className="button button-outline" onClick={onClose}>Back to study hub</button><button className="button button-primary" onClick={()=>onNextTest(result)}>Generate next set <Icon name="arrow" size={14}/></button></div></div></section></div>;
}

export default App;
