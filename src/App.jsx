import { useCallback, useEffect, useMemo, useState } from 'react';
import initialDb from './data/db';
import { I18nProvider, LANG_KEY, fmtShort, useI18n } from './i18n';
import Layout from './components/Layout';
import { Icon } from './components/ui';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import { StudentsList, StudentDetail } from './pages/Students';
import { TeachersList, TeacherDetail } from './pages/Teachers';
import { ClassesList, ClassDetail } from './pages/Classes';
import Curriculum from './pages/Curriculum';
import Reports from './pages/Reports';
import Portal from './pages/Portal';
import Plans from './pages/Plans';
import Contacts from './pages/Contacts';
import Feedback from './pages/Feedback';
import {
  classById,
  scopeClasses,
  scopeStudents,
  studentById
} from './lib/model';
import { exportStudentsCsv } from './lib/exportCsv';
import { buildFeedbackSeed } from './lib/feedback';

const USER_KEY = 'myanmar-lms-user';
const DATA_KEY = 'myanmar-lms-data-v1';
const PREP_KEY = 'myanmar-lms-prep-v1';
const TRACKS_KEY = 'myanmar-lms-tracks-v1';
const FEEDBACK_KEY = 'myanmar-lms-feedback-v1';

function parseHash() {
  const raw = (window.location.hash || '#/dashboard').replace(/^#\/?/, '');
  const parts = raw.split('/').filter(Boolean);
  return { name: parts[0] || 'dashboard', id: parts[1] || null, tab: parts[2] || null };
}

function loadDb() {
  try {
    const saved = localStorage.getItem(DATA_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.meta && parsed.meta.seededAt === initialDb.meta.seededAt) return parsed;
    }
  } catch {
    /* ignore */
  }
  return structuredClone(initialDb);
}

function loadPrep() {
  try {
    const saved = localStorage.getItem(PREP_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
}

function loadFeedback() {
  try {
    const saved = localStorage.getItem(FEEDBACK_KEY);
    if (saved) return JSON.parse(saved);
  } catch {
    /* ignore */
  }
  return buildFeedbackSeed(initialDb);
}

function loadTracks() {
  try {
    const saved = localStorage.getItem(TRACKS_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
}

function loadUser() {
  try {
    const saved = localStorage.getItem(USER_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function App() {
  const initialLang = (() => {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (fromUrl === 'en' || fromUrl === 'my') return fromUrl;
    return localStorage.getItem(LANG_KEY) || 'my';
  })();
  const [lang, setLangState] = useState(initialLang);

  const setLang = useCallback((next) => {
    setLangState(next);
    localStorage.setItem(LANG_KEY, next);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'en'
        ? 'Myanmar School LMS · Computer Science'
        : 'မြန်မာ ကျောင်း LMS · Computer Science';
  }, [lang]);

  return (
    <I18nProvider lang={lang} setLang={setLang}>
      <AppInner />
    </I18nProvider>
  );
}

function AppInner() {
  const { t, lang, en, cn, personName } = useI18n();
  const [db, setDb] = useState(loadDb);
  const [user, setUser] = useState(loadUser);
  const [route, setRoute] = useState(parseHash);
  const [prep, setPrep] = useState(loadPrep);
  const [tracks, setTracks] = useState(loadTracks);
  const [feedback, setFeedback] = useState(loadFeedback);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem(DATA_KEY, JSON.stringify(db));
  }, [db]);

  useEffect(() => {
    localStorage.setItem(PREP_KEY, JSON.stringify(prep));
  }, [prep]);

  useEffect(() => {
    localStorage.setItem(TRACKS_KEY, JSON.stringify(tracks));
  }, [tracks]);

  useEffect(() => {
    localStorage.setItem(FEEDBACK_KEY, JSON.stringify(feedback));
  }, [feedback]);

  useEffect(() => {
    const onHash = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = useCallback((hash) => {
    if (window.location.hash === hash) {
      setRoute(parseHash());
      window.scrollTo({ top: 0 });
      return;
    }
    window.location.hash = hash;
  }, []);

  const notify = useCallback((message, tone = 'success') => {
    setToast({ message, tone, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const id = setTimeout(() => setToast(null), 3400);
    return () => clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    if (!user || !db) return;
    let target = null;
    if (user.role === 'student' && !['me', 'classes', 'curriculum', 'feedback'].includes(route.name)) {
      target = '#/me';
    } else if (user.role === 'student' && route.name === 'classes' && route.id) {
      target = '#/classes';
    } else if (user.role === 'teacher' && route.name === 'teachers') {
      target = '#/dashboard';
    } else if (route.name === 'students' && route.id) {
      const allowed = scopeStudents(db, user).some((s) => s.id === route.id);
      if (!allowed) target = '#/students';
    } else if (route.name === 'classes' && route.id) {
      const allowed = scopeClasses(db, user).some((c) => c.id === route.id);
      if (!allowed) target = '#/classes';
    }
    if (target) {
      if (window.location.hash === target) setRoute(parseHash());
      else window.location.hash = target;
    }
  }, [route, db, user]);

  const mutate = useCallback((fn) => {
    setDb((prev) => {
      const next = structuredClone(prev);
      fn(next);
      return next;
    });
  }, []);

  const togglePrep = useCallback((planId, itemId) => {
    setPrep((prev) => {
      const current = prev[planId] || { items: {} };
      return {
        ...prev,
        [planId]: {
          items: {
            ...(current.items || {}),
            [itemId]: !(current.items || {})[itemId]
          }
        }
      };
    });
  }, []);

  const setClassTrack = useCallback((classId, trackId) => {
    setTracks((prev) => ({ ...prev, [classId]: trackId }));
  }, []);

  const ensureFeedback = (next, classId, lessonId) => {
    next[classId] = next[classId] || {};
    next[classId][lessonId] = next[classId][lessonId] || { moods: {}, understanding: {}, teacher: {} };
    next[classId][lessonId].moods = next[classId][lessonId].moods || {};
    next[classId][lessonId].understanding = next[classId][lessonId].understanding || {};
    next[classId][lessonId].teacher = next[classId][lessonId].teacher || {};
    return next[classId][lessonId];
  };

  const saveMood = useCallback((classId, lessonId, studentId, mood, note) => {
    setFeedback((prev) => {
      const next = structuredClone(prev);
      const rec = ensureFeedback(next, classId, lessonId);
      rec.moods[studentId] = {
        mood,
        note: String(note || '').trim(),
        at: new Date().toISOString()
      };
      return next;
    });
  }, []);

  const saveUnderstanding = useCallback((classId, lessonId, studentId, rating, note) => {
    setFeedback((prev) => {
      const next = structuredClone(prev);
      const rec = ensureFeedback(next, classId, lessonId);
      rec.understanding[studentId] = {
        rating: Number(rating),
        note: String(note || '').trim(),
        at: new Date().toISOString()
      };
      return next;
    });
  }, []);

  const saveTeacherFeedback = useCallback((classId, lessonId, patch) => {
    setFeedback((prev) => {
      const next = structuredClone(prev);
      const rec = ensureFeedback(next, classId, lessonId);
      rec.teacher = {
        ...rec.teacher,
        ...patch,
        at: new Date().toISOString()
      };
      return next;
    });
  }, []);

  const updateStudentContact = useCallback(
    (studentId, patch) => {
      mutate((next) => {
        const student = next.students.find((s) => s.id === studentId);
        if (!student) return;
        if ('guardian' in patch) student.guardian = String(patch.guardian || '').trim();
        if ('guardianRelation' in patch) student.guardianRelation = String(patch.guardianRelation || '').trim();
        if ('guardianPhone' in patch) student.guardianPhone = String(patch.guardianPhone || '').trim();
        if ('phone' in patch) student.phone = String(patch.phone || '').trim();
      });
    },
    [mutate]
  );

  const updateTeacherPhone = useCallback(
    (teacherId, phone) => {
      mutate((next) => {
        const teacher = next.teachers.find((t) => t.id === teacherId);
        if (teacher) teacher.phone = String(phone || '').trim();
      });
    },
    [mutate]
  );

  const updateAttendance = useCallback(
    (classId, lessonId, studentId, status) => {
      mutate((next) => {
        const cls = next.classes.find((c) => c.id === classId);
        const session = cls && cls.sessions.find((s) => s.lessonId === lessonId);
        if (session) session.records[studentId] = status;
      });
    },
    [mutate]
  );

  const saveScore = useCallback(
    (classId, assessmentId, studentId, raw) => {
      mutate((next) => {
        const cls = next.classes.find((c) => c.id === classId);
        const a = cls && cls.assessments.find((x) => x.id === assessmentId);
        if (!a) return;
        if (raw === '' || raw == null) {
          a.scores[studentId] = null;
          return;
        }
        const num = Number(raw);
        if (Number.isFinite(num)) {
          a.scores[studentId] = Math.max(0, Math.min(a.maxScore, Math.round(num * 2) / 2));
        }
      });
      notify(t('အမှတ် သိမ်းဆည်းပြီး'));
    },
    [mutate, notify, t]
  );

  const toggleLesson = useCallback(
    (classId, lessonId, studentId, done) => {
      mutate((next) => {
        const cls = next.classes.find((c) => c.id === classId);
        const lesson = cls && cls.lessons.find((l) => l.id === lessonId);
        if (!lesson) return;
        const set = new Set(lesson.completedBy);
        if (done) set.add(studentId);
        else set.delete(studentId);
        lesson.completedBy = [...set];
      });
    },
    [mutate]
  );

  const doLogin = useCallback(
    async (username, password) => {
      const found = db.users.find(
        (u) => u.username.toLowerCase() === String(username).trim().toLowerCase() && u.password === password
      );
      if (!found) throw new Error(t('အသုံးပြုသူအမည် သို့မဟုတ် စကားဝှက် မှားနေပါသည်။'));
      const clean = {
        id: found.id,
        username: found.username,
        role: found.role,
        name: found.name,
        nameEn: found.nameEn,
        teacherId: found.teacherId || null,
        studentId: found.studentId || null
      };
      setUser(clean);
      localStorage.setItem(USER_KEY, JSON.stringify(clean));
      navigate(found.role === 'student' ? '#/me' : '#/dashboard');
      notify(`${t('ကြိုဆိုပါသည်၊ ')}${personName(clean)}`);
    },
    [db, navigate, notify, personName, t]
  );

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(USER_KEY);
    window.location.hash = '';
    setRoute(parseHash());
  }, []);

  const onNotify = useCallback(() => {
    const next = scopeClasses(db, user)
      .map((c) => ({ c, l: c.lessons.find((l) => l.date >= db.meta.today) }))
      .filter((x) => x.l)
      .sort((a, b) => (a.l.date < b.l.date ? -1 : 1))[0];
    if (!next) {
      notify(t('အသိပေးချက် အသစ် မရှိပါ'));
      return;
    }
    if (en) {
      notify(`Next class — ${cn(next.c)} · ${fmtShort(next.l.date)} · ${next.l.titleEn}`);
    } else {
      notify(`နောက် အတန်း — ${next.c.nameMm} · ${fmtShort(next.l.date)} · ${next.l.title}`);
    }
  }, [db, user, en, cn, notify, t]);

  const onExport = useCallback(() => {
    exportStudentsCsv(db, user, lang, (message) => notify(t(message)));
  }, [db, user, lang, notify, t]);

  const page = useMemo(() => {
    const common = {
      db,
      user,
      navigate,
      notify,
      updateAttendance,
      saveScore,
      toggleLesson,
      onExport,
      prep,
      togglePrep,
      tracks,
      setClassTrack,
      updateStudentContact,
      updateTeacherPhone,
      feedback,
      saveMood,
      saveUnderstanding,
      saveTeacherFeedback
    };
    switch (route.name) {
      case 'students':
        return route.id ? <StudentDetail {...common} id={route.id} /> : <StudentsList {...common} />;
      case 'teachers':
        return route.id ? <TeacherDetail {...common} id={route.id} /> : <TeachersList {...common} />;
      case 'classes':
        return route.id ? (
          <ClassDetail {...common} id={route.id} tab={route.tab} />
        ) : (
          <ClassesList {...common} />
        );
      case 'curriculum':
        return <Curriculum {...common} />;
      case 'plans':
        return <Plans {...common} route={route} />;
      case 'contacts':
        return <Contacts {...common} />;
      case 'feedback':
        return <Feedback {...common} route={route} />;
      case 'reports':
        return <Reports {...common} />;
      case 'me':
        return <Portal {...common} />;
      case 'dashboard':
      default:
        return user && user.role === 'student' ? <Portal {...common} /> : <Dashboard {...common} />;
    }
  }, [
    route,
    db,
    user,
    navigate,
    notify,
    updateAttendance,
    saveScore,
    toggleLesson,
    onExport,
    prep,
    togglePrep,
    tracks,
    setClassTrack,
    updateStudentContact,
    updateTeacherPhone,
    feedback,
    saveMood,
    saveUnderstanding,
    saveTeacherFeedback
  ]);

  if (!user) {
    return (
      <>
        <Login db={db} onLogin={doLogin} />
        {toast ? (
          <div className={`toast ${toast.tone === 'error' ? 'error' : ''} show`}>
            <Icon name={toast.tone === 'error' ? 'alert' : 'check'} />
            <span>{toast.message}</span>
          </div>
        ) : null}
      </>
    );
  }

  return (
    <>
      <Layout db={db} user={user} route={route} navigate={navigate} logout={logout} onNotify={onNotify}>
        {page}
      </Layout>
      {toast ? (
        <div className={`toast ${toast.tone === 'error' ? 'error' : ''} show`}>
          <Icon name={toast.tone === 'error' ? 'alert' : 'check'} />
          <span>{toast.message}</span>
        </div>
      ) : null}
    </>
  );
}

export default App;
