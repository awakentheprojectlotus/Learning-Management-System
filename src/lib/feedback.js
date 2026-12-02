export const MOODS = ['ready', 'okay', 'tired', 'anxious', 'sad'];

export const RATING_LABELS = ['Not yet', 'A little', 'Halfway', 'Mostly', 'Fully'];

function xmur3(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i += 1) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return function () {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return h >>> 0;
  };
}

function rng(seed) {
  let a = xmur3(seed)();
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(n, lo, hi) {
  return Math.max(lo, Math.min(hi, n));
}

function pick(random, list) {
  return list[Math.floor(random() * list.length) % list.length];
}

const UNDERSTANDING_COMMENTS = {
  high: ['The examples helped me understand.', 'I could follow the steps.', 'The practice time was useful.'],
  mid: ['I need more practice with this.', 'Some steps moved too fast.', 'I understood most of it.'],
  low: ['I need another example.', 'The start was confusing.', 'Please explain this again.']
};

const MOOD_NOTES = ['A bit tired today.', 'Ready to build.', 'Worried about the task.', 'I had a busy morning.'];

const TEACHER_NOTES = [
  'Pacing worked well.',
  'Add more time for the studio task.',
  'Students needed help with setup.',
  'The warm-up helped the concept land.',
  'The plan was too long for 40 minutes.'
];

function moodFromRoll(value) {
  if (value < 0.32) return 'ready';
  if (value < 0.62) return 'okay';
  if (value < 0.82) return 'tired';
  if (value < 0.93) return 'anxious';
  return 'sad';
}

function blankRecord() {
  return { moods: {}, understanding: {}, teacher: {} };
}

export function buildFeedbackSeed(db) {
  const out = {};
  const studentsById = new Map(db.students.map((s) => [s.id, s]));

  db.classes.forEach((cls) => {
    out[cls.id] = {};
    const past = cls.sessions
      .slice()
      .sort((a, b) => (a.date < b.date ? -1 : 1));

    past.forEach((session) => {
      const rec = blankRecord();
      const lesson = cls.lessons.find((l) => l.id === session.lessonId);
      cls.studentIds.forEach((studentId) => {
        const student = studentsById.get(studentId);
        const ability = (student && student.ability) || 0.7;
        const r = rng(`feedback|${cls.id}|${session.lessonId}|${studentId}`);

        if (r() < 0.82) {
          const rating = clamp(Math.round(1 + ability * 4 + (r() - 0.5) * 1.3), 1, 5);
          const note =
            r() < 0.22
              ? pick(r, rating >= 4 ? UNDERSTANDING_COMMENTS.high : rating >= 3 ? UNDERSTANDING_COMMENTS.mid : UNDERSTANDING_COMMENTS.low)
              : '';
          rec.understanding[studentId] = {
            rating,
            note,
            at: `${session.date}T15:45:00`
          };
        }

        if (r() < 0.68) {
          const mood = moodFromRoll(r());
          rec.moods[studentId] = {
            mood,
            note: r() < 0.12 ? pick(r, MOOD_NOTES) : '',
            at: `${session.date}T08:00:00`
          };
        }
      });

      const rt = rng(`teacher-feedback|${cls.id}|${session.lessonId}`);
      rec.teacher = {
        planRating: clamp(Math.round(2.6 + rt() * 2.4), 1, 5),
        pacing: rt() < 0.62 ? 'right' : rt() < 0.85 ? 'fast' : 'slow',
        engagement: clamp(Math.round(2.7 + rt() * 2.3), 1, 5),
        note: rt() < 0.35 ? pick(rt, TEACHER_NOTES) : '',
        at: `${session.date}T16:00:00`
      };

      out[cls.id][session.lessonId] = rec;
    });

    const next = cls.lessons.find((l) => l.date >= db.meta.today);
    if (next) {
      const rec = out[cls.id][next.id] || blankRecord();
      cls.studentIds.forEach((studentId) => {
        if (studentId === 's-001') return;
        const r = rng(`mood-next|${cls.id}|${next.id}|${studentId}`);
        if (r() < 0.55) {
          rec.moods[studentId] = {
            mood: moodFromRoll(r()),
            note: r() < 0.1 ? pick(r, MOOD_NOTES) : '',
            at: `${db.meta.today}T07:45:00`
          };
        }
      });
      out[cls.id][next.id] = rec;
    }
  });

  return out;
}

export function lessonFeedback(feedback, classId, lessonId) {
  return (feedback && feedback[classId] && feedback[classId][lessonId]) || blankRecord();
}

export function understandingSummary(feedback, cls, lessonId) {
  const rec = lessonFeedback(feedback, cls.id, lessonId);
  const entries = Object.entries(rec.understanding).filter(
    ([, value]) => value && typeof value.rating === 'number'
  );
  const distribution = [1, 2, 3, 4, 5].map(
    (rating) => entries.filter(([, value]) => value.rating === rating).length
  );
  const avg = entries.length
    ? entries.reduce((sum, [, value]) => sum + value.rating, 0) / entries.length
    : null;
  return {
    count: entries.length,
    total: cls.studentIds.length,
    responseRate: cls.studentIds.length ? entries.length / cls.studentIds.length : 0,
    avg,
    distribution,
    comments: entries
      .map(([studentId, value]) => ({ studentId, ...value }))
      .sort((a, b) => (a.rating - b.rating) || (a.studentId < b.studentId ? -1 : 1))
  };
}

export function moodSummary(feedback, cls, lessonId) {
  const rec = lessonFeedback(feedback, cls.id, lessonId);
  const counts = { ready: 0, okay: 0, tired: 0, anxious: 0, sad: 0 };
  const entries = Object.entries(rec.moods).filter(([, value]) => value && value.mood);
  entries.forEach(([, value]) => {
    if (counts[value.mood] !== undefined) counts[value.mood] += 1;
  });
  return {
    counts,
    count: entries.length,
    total: cls.studentIds.length,
    responseRate: cls.studentIds.length ? entries.length / cls.studentIds.length : 0,
    entries: entries.map(([studentId, value]) => ({ studentId, ...value }))
  };
}

export function planFeedback(feedback, classId, lessonId) {
  const rec = lessonFeedback(feedback, classId, lessonId);
  return rec.teacher || {};
}

export function nextLesson(cls, today) {
  return cls.lessons.find((lesson) => lesson.date >= today) || null;
}

export function lastPastLesson(cls, today) {
  return (
    cls.lessons
      .filter((lesson) => lesson.date <= today)
      .sort((a, b) => (a.date < b.date ? -1 : 1))
      .slice(-1)[0] || null
  );
}

export function classInsights(db, cls, feedback) {
  return cls.sessions
    .map((session) => {
      const lesson = cls.lessons.find((l) => l.id === session.lessonId);
      const u = understandingSummary(feedback, cls, session.lessonId);
      const p = planFeedback(feedback, cls.id, session.lessonId);
      return {
        lesson,
        date: session.date,
        avg: u.avg,
        count: u.count,
        total: u.total,
        responseRate: u.responseRate,
        planRating: p.planRating || null,
        pacing: p.pacing || '',
        engagement: p.engagement || null
      };
    })
    .filter((row) => row.lesson)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function suggestionSignals(insights, mood) {
  const signals = [];
  const lowUnderstanding = insights.filter((row) => row.avg != null && row.avg < 3.5);
  const lowPlan = insights.filter((row) => row.planRating != null && row.planRating < 3.5);
  const fast = insights.filter((row) => row.pacing === 'fast').length;
  const slow = insights.filter((row) => row.pacing === 'slow').length;
  const worried = mood.counts.anxious + mood.counts.tired;

  if (lowUnderstanding.length) {
    signals.push({ key: 'understanding', tone: 'warn', count: lowUnderstanding.length, lessons: lowUnderstanding.slice(0, 3) });
  }
  if (lowPlan.length) {
    signals.push({ key: 'plan', tone: 'warn', count: lowPlan.length, lessons: lowPlan.slice(0, 3) });
  }
  if (fast > slow && fast > 0) {
    signals.push({ key: 'fast', tone: 'info', count: fast, lessons: [] });
  } else if (slow > 0) {
    signals.push({ key: 'slow', tone: 'info', count: slow, lessons: [] });
  }
  if (mood.count && worried / mood.count >= 0.3) {
    signals.push({ key: 'mood', tone: 'warn', count: worried, lessons: [] });
  }
  const lowResponse = insights.filter((row) => row.count > 0 && row.responseRate < 0.5);
  if (lowResponse.length) {
    signals.push({ key: 'response', tone: 'info', count: lowResponse.length, lessons: lowResponse.slice(0, 3) });
  }
  if (!signals.length) {
    signals.push({ key: 'steady', tone: 'good', count: 0, lessons: [] });
  }
  return signals;
}
