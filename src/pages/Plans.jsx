import { useI18n } from '../i18n';
import { EmptyState, Icon, PageHead, Progress } from '../components/ui';
import PlanDetail from '../components/PlanDetail';
import { TEACHER_GUIDE } from '../data/teacherGuide';
import {
  courseById,
  courseTitle,
  planForWeek,
  plansForCourse,
  prepStats
} from '../lib/plans';
import { lessonCourses, lessonPlans } from '../data/lessonPlans';

export default function Plans({ user, route, navigate, prep, togglePrep }) {
  const { t, en, lang } = useI18n();
  if (user.role === 'student') return <EmptyState title={t('ဝင်ခွင့် မရှိပါ', 'Access denied')} />;

  const firstCourse = lessonCourses[0];
  const course = courseById(route.id) || firstCourse;
  const coursePlans = plansForCourse(course.id);
  const requestedWeek = Number(route.tab);
  const selected =
    planForWeek(course.id, requestedWeek) ||
    coursePlans[0] ||
    null;

  return (
    <>
      <PageHead
        eyebrow="Teaching plans · course packs"
        title={t('သင်ခန်းစာ အစီအစဉ်များ')}
        sub={t(
          'ဆရာ၊ ဆရာမများအတွက် သင်ခန်းစာ မစမီ ပြင်ဆင်ရန် စာရင်းနှင့် သင်ကြားနည်း လမ်းညွှန်များ။',
          'Preparation checklists and step-by-step teaching guidance for teachers.'
        )}
        actions={
          <span className="chip soft">
            <i className="dot" />
            {en
              ? `${lessonCourses.length} courses · ${lessonPlans.length} plans`
              : `သင်တန်း ${lessonCourses.length} ခု · အစီအစဉ် ${lessonPlans.length} ခု`}
          </span>
        }
      />

      <details className="teacher-ref card">
        <summary>
          <span className="row" style={{ gap: 8 }}>
            <Icon name="book" />
            <strong>{t('ဆရာ အမြန်လမ်းညွှန်')}</strong>
          </span>
          <span className="sub">
            {t('စံ အချိန်ဇယား · တာဝန်များ · ဘေးကင်းရေး · ပြဿနာ ဖြေရှင်းမှု', 'Rhythm · roles · safety · fault matrix')}
          </span>
        </summary>
        <div className="teacher-ref-grid">
          <div>
            <h4>{t('စံ သင်ခန်းစာ အချိန်ဇယား', 'Standard lesson rhythm')}</h4>
            <div className="ref-rhythm">
              {TEACHER_GUIDE.rhythm.map((item) => (
                <div className="ref-row" key={item.label}>
                  <b>{item.minutes}′</b>
                  <div>
                    <strong>{item.label}</strong>
                    <span>{item.note}</span>
                  </div>
                </div>
              ))}
            </div>
            {TEACHER_GUIDE.rules.map((rule, i) => (
              <p className="ref-rule" key={i}>{rule}</p>
            ))}
          </div>
          <div>
            <h4>{t('စာသင်ခန်း တာဝန်များ', 'Classroom roles')}</h4>
            <ul className="ref-list">
              {TEACHER_GUIDE.roles.map((role) => (
                <li key={role.name}><b>{role.name}</b> — {role.duty}</li>
              ))}
            </ul>
            <h4 className="mt-2">{t('ဘေးကင်းရေး', 'Safety')}</h4>
            <ul className="ref-list">
              {TEACHER_GUIDE.safety.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
          <div>
            <h4>{t('ပြဿနာ ဖြေရှင်းမှု ဇယား', 'Fault matrix')}</h4>
            <div className="ref-faults">
              {TEACHER_GUIDE.faults.map(([symptom, cause, check], i) => (
                <div className="ref-fault" key={i}>
                  <strong>{symptom}</strong>
                  <span>{cause}</span>
                  <b>{check}</b>
                </div>
              ))}
            </div>
          </div>
        </div>
      </details>

      <div className="tabs plan-course-tabs">
        {lessonCourses.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`tab ${c.id === course.id ? 'active' : ''}`}
            onClick={() => navigate(`#/plans/${c.id}/1`)}
          >
            {courseTitle(c, lang)}
          </button>
        ))}
      </div>

      <div className="plans-layout">
        <aside className="plan-rail">
          <div className="card plan-rail-card">
            <div className="card-body">
              <div className="eyebrow" style={{ marginBottom: 4 }}>{course.ages}</div>
              <h3>{courseTitle(course, lang)}</h3>
              <p className="sub">{course.subtitle}</p>
              <div className="row between mt-2">
                <span className="sub">{en ? 'Weeks' : 'အပတ်များ'}</span>
                <b style={{ fontSize: 12 }}>{coursePlans.length}</b>
              </div>
            </div>
          </div>
          <div className="plan-list">
            {coursePlans.map((plan) => {
              const stats = prepStats(plan, prep);
              const active = selected && plan.id === selected.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  className={`plan-item ${active ? 'active' : ''}`}
                  onClick={() => navigate(`#/plans/${course.id}/${plan.week}`)}
                >
                  <div className="plan-item-top">
                    <span className="plan-week">{en ? `Week ${plan.week}` : `အပတ် ${plan.week}`}</span>
                    <span className={`plan-prep-count ${stats.done === stats.total ? 'done' : ''}`}>
                      {stats.done}/{stats.total}
                    </span>
                  </div>
                  <h4>{plan.title}</h4>
                  <div className="plan-item-meta">
                    <span>{plan.duration}</span>
                    <span>{plan.prep.length} {t('ပြင်ဆင်ရန်')}</span>
                  </div>
                  <Progress value={stats.pct} thin />
                </button>
              );
            })}
          </div>
          <p className="plan-source">
            {t('သင်ရိုး PDF များမှ ကူးယူထားသည်', 'Extracted from the course PDFs')} · {course.source}
          </p>
        </aside>

        <div>
          {selected ? (
            <PlanDetail plan={selected} course={course} prep={prep} togglePrep={togglePrep} />
          ) : (
            <EmptyState title={t('အစီအစဉ် မတွေ့ပါ', 'No plan found')} />
          )}
        </div>
      </div>
    </>
  );
}
