import { lessonCourses, lessonPlans } from '../data/lessonPlans';

export const CLASS_TRACKS = {
  'c-9a': 'padma-t1',
  'c-9b': 'padma-t1',
  'c-10a': 'padma-t2',
  'c-10b': 'padma-t3',
  'c-11a': 'bridge'
};

export const courseById = (id) => lessonCourses.find((c) => c.id === id) || null;

export const planById = (id) => lessonPlans.find((p) => p.id === id) || null;

export const plansForCourse = (courseId) =>
  lessonPlans.filter((p) => p.courseId === courseId).sort((a, b) => a.week - b.week);

export const planForWeek = (courseId, week) =>
  lessonPlans.find((p) => p.courseId === courseId && p.week === Number(week)) || null;

export function trackForClass(cls) {
  if (!cls) return null;
  return CLASS_TRACKS[cls.id] || (cls.grade === 9 ? 'padma-t1' : cls.grade === 10 ? 'padma-t2' : cls.grade === 11 ? 'bridge' : null);
}

export function resolvedTrack(cls, tracks) {
  if (!cls) return null;
  if (tracks && Object.prototype.hasOwnProperty.call(tracks, cls.id)) {
    return tracks[cls.id] === 'none' ? null : tracks[cls.id];
  }
  return trackForClass(cls);
}

export function weekForLesson(lesson) {
  return Math.max(1, Math.ceil((lesson.order || 1) / 2));
}

export function planForLesson(cls, lesson) {
  const track = trackForClass(cls);
  if (!track) return null;
  return planForWeek(track, weekForLesson(lesson));
}

export function prepStats(plan, prepState) {
  if (!plan) return { done: 0, total: 0, pct: 0 };
  const items = (prepState && prepState[plan.id] && prepState[plan.id].items) || {};
  const total = plan.prep.length;
  const done = plan.prep.filter((item) => items[item.id]).length;
  return { done, total, pct: total ? (done / total) * 100 : 0 };
}

export function courseTitle(course, lang) {
  if (!course) return '';
  return lang === 'en' ? course.title : course.titleMm;
}
