import { useI18n, fmtDate, fmtShort, weekday } from '../i18n';
import { Avatar, BarList, Icon, Kpi, LineChart, PageHead, StatusBadge, Dist, Card, Progress } from '../components/ui';
import {
  attendanceTrend,
  classMetrics,
  overviewMetrics,
  pct,
  scopeClasses,
  scopeStudents,
  studentMetrics,
  teacherById,
  teacherMetrics,
  termProgress
} from '../lib/model';
import {
  courseById,
  courseTitle,
  planForWeek,
  prepStats,
  resolvedTrack,
  weekForLesson
} from '../lib/plans';

export default function Dashboard({ db, user, navigate, onExport, prep, tracks }) {
  const { t, en, lang, cn, sn, personName, activity, greeting } = useI18n();
  const classes = scopeClasses(db, user);
  const students = scopeStudents(db, user);
  const ov = overviewMetrics(db, classes, students);
  const tp = termProgress(db);
  const isAdmin = user.role === 'admin';
  const isTeacher = user.role === 'teacher';

  const classBars = classes
    .map((c) => {
      const m = classMetrics(db, c);
      const teacher = teacherById(db, c.teacherId);
      return { label: cn(c), sub: teacher ? personName(teacher) : '', value: m.progress * 100 };
    })
    .sort((a, b) => b.value - a.value);

  const trend = attendanceTrend(classes);
  const latestAttendance = trend.length ? trend[trend.length - 1].value : 0;

  const studentList = students.map((s) => ({ s, m: studentMetrics(db, s) }));
  const topStudents = [...studentList].sort((a, b) => b.m.progress - a.m.progress).slice(0, 5);
  const atRisk = studentList
    .filter((x) => x.m.status !== 'good')
    .sort((a, b) => a.m.progress - b.m.progress)
    .slice(0, 5);

  const prepAhead = [];
  const seenPlans = new Set();
  classes.forEach((c) => {
    const track = resolvedTrack(c, tracks);
    const course = courseById(track);
    if (!track || !course) return;
    const upcoming = c.lessons
      .filter((l) => l.date >= db.meta.today)
      .sort((a, b) => (a.date < b.date ? -1 : 1));
    upcoming.forEach((lesson) => {
      const week = weekForLesson(lesson);
      const key = `${c.id}-${week}`;
      if (seenPlans.has(key)) return;
      const plan = planForWeek(track, week);
      if (!plan) return;
      seenPlans.add(key);
      prepAhead.push({ cls: c, lesson, plan, course });
    });
  });
  const nextPlans = prepAhead.sort((a, b) => (a.lesson.date < b.lesson.date ? -1 : 1)).slice(0, 4);

  const teachers = db.teachers.map((x) => teacherMetrics(db, x)).sort((a, b) => b.performance - a.performance);
  const activityItems = db.activity.slice(0, 6);
  const activityIcons = { attendance: 'check', assessment: 'clipboard', lesson: 'calendar', system: 'bolt' };
  const activityTones = { attendance: '', assessment: 'gold', lesson: 'blue', system: 'gold' };

  const subjectCards = db.subjects.map((s) => {
    const active = s.active;
    const count = active ? db.classes.filter((c) => c.subjectId === s.id).length : 0;
    const code = { english: 'EN', math: 'MA', science: 'SC', cs: 'CS', ict: 'ICT' }[s.id] || '--';
    const cls = { english: 'en', math: 'ma', science: 'sc', cs: 'cs', ict: 'ict' }[s.id] || '';
    return (
      <div key={s.id} className={`subject-card ${active ? 'active' : ''}`}>
        <span className={`subject-code ${cls}`}>{code}</span>
        <div>
          <h4>{sn(s)}</h4>
          <p className="sub">{en ? s.nameMm : s.name}</p>
        </div>
        <div className="subject-foot">
          {active ? (
            <span className="badge good">{t(`${count} အတန်း · ဖွင့်လှစ်ထား`)}</span>
          ) : (
            <>
              <span className="badge muted">{t('မကြာမီ')}</span>
              <span className="lock-icon">
                <Icon name="lock" />
              </span>
            </>
          )}
        </div>
      </div>
    );
  });

  return (
    <>
      <PageHead
        eyebrow={`${db.meta.academicYear} · ${t(db.meta.term)} · ${en ? `Week ${tp.week}` : `အပတ် ${tp.week}`}`}
        title={`${greeting()}${en ? ', ' : '၊ '}${personName(user)}`}
        sub={
          isTeacher
            ? t('သင့်အတန်းများ၏ ကျောင်းသား တိုးတက်မှုနှင့် သင်ကြားမှု လုပ်ငန်းစဉ်များကို ဤနေရာတွင် စောင့်ကြည့်ပါ။', 'Monitor your classes’ student progress and teaching activity here.')
            : t('ကွန်ပျူတာသိပ္ပံ ဘာသာရပ်၏ ယနေ့အနေအထား — ကျောင်းသား တိုးတက်မှု၊ ဆရာ စွမ်းဆောင်ရည်နှင့် သင်တန်း မှတ်တမ်းများ။', 'Today’s Computer Science status — student progress, teacher performance and class records.')
        }
        actions={
          <>
            <button type="button" className="btn ghost" onClick={() => navigate('#/reports')}>
              <Icon name="chart" /> {t('အစီရင်ခံစာ')}
            </button>
            <button type="button" className="btn primary" onClick={() => navigate('#/classes')}>
              <Icon name="classes" /> {t('အတန်းများ ကြည့်ရန်')}
            </button>
          </>
        }
      />

      <div className="kpi-grid">
        <Kpi label={t('ကျောင်းသား စုစုပေါင်း')} icon="students" value={ov.students.length} sub={t(`${classes.length} အတန်းတွင် ခွဲဝေထား`)} />
        <Kpi
          label={isTeacher ? t('ကျွန်ုပ်၏ အတန်းများ') : t('လက်ရှိ အတန်းများ')}
          icon="classes"
          value={classes.length}
          sub={`${t('ကွန်ပျူတာသိပ္ပံ')} · ${t(db.meta.term)}`}
        />
        <Kpi
          label={t('ပျမ်းမျှ တိုးတက်မှု')}
          icon="target"
          tone="gold"
          value={pct(ov.progress)}
          unit="%"
          sub={t('သင်ခန်းစာ + အမှတ် + တက်ရောက်မှု', 'Lessons + scores + attendance')}
        />
        <Kpi
          label={t('ပျမ်းမျှ အမှတ်')}
          icon="award"
          tone="blue"
          value={pct(ov.assessment)}
          unit="%"
          sub={t('အကဲဖြတ်မှု အားလုံး၏ ပျမ်းမျှ', 'Average of all assessments')}
        />
        <Kpi
          label={t('တက်ရောက်မှုနှုန်း')}
          icon="calendar"
          tone="amber"
          value={pct(ov.attendance)}
          unit="%"
          sub={t(`နောက်ဆုံး အတန်း ${Math.round(latestAttendance)}%`)}
        />
        {isAdmin ? (
          <Kpi label={t('ဆရာ၊ ဆရာမ')} icon="teachers" value={db.teachers.length} sub={t('CS ဌာန · အားလုံး တက်ကြွ', 'CS department · all active')} />
        ) : (
          <Kpi
            label={t('ပို့ချပြီး အတန်း')}
            icon="clock"
            value={ov.sessions}
            sub={t('တက်ရောက်မှု မှတ်တမ်း စုစုပေါင်း', 'Total attendance records')}
          />
        )}
      </div>

      {nextPlans.length ? (
        <section className="card" style={{ marginBottom: 16 }}>
          <div className="card-head">
            <div>
              <div className="card-title">{t('သင်ခန်းစာအတွက် ကြိုတင်ပြင်ဆင်ရန်', 'Prepare ahead')}</div>
              <div className="card-sub">
                {t(
                  'နောက်လာမည့် သင်ခန်းစာများ၏ ပြင်ဆင်ရန် စာရင်းများ',
                  'Preparation checklists for your next lessons'
                )}
              </div>
            </div>
            <button type="button" className="link-more" onClick={() => navigate('#/plans')}>
              {t('အစီအစဉ်အားလုံး', 'All plans')} <Icon name="chevronRight" />
            </button>
          </div>
          <div className="card-body">
            <div className="prep-ahead">
              {nextPlans.map(({ cls: c, lesson, plan, course }) => {
                const stats = prepStats(plan, prep);
                const week = weekForLesson(lesson);
                return (
                  <button
                    key={`${c.id}-${week}`}
                    type="button"
                    className="prep-ahead-row"
                    onClick={() => navigate(`#/plans/${course.id}/${week}`)}
                  >
                    <div className="prep-date">
                      <b>{fmtShort(lesson.date)}</b>
                      <span>{weekday(lesson.date)}</span>
                    </div>
                    <div className="prep-ahead-main">
                      <span className="prep-kicker">
                        {cn(c)} · {en ? `Week ${week}` : `အပတ် ${week}`} · {courseTitle(course, lang)}
                      </span>
                      <strong>{plan.title}</strong>
                      <span className="sub">
                        {plan.duration} · {plan.prep.length} {t('ပြင်ဆင်ရန်')}
                      </span>
                    </div>
                    <div className="prep-ahead-progress">
                      <span>
                        {stats.done}/{stats.total} {t('ပြင်ဆင်ပြီး', 'prepared')}
                      </span>
                      <Progress value={stats.pct} thin />
                    </div>
                    <Icon name="chevronRight" className="chev" />
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      <div className="grid cols-2-1">
        <Card
          title={t('အတန်းအလိုက် တိုးတက်မှု', 'Progress by class')}
          sub={t(`${classes.length} အတန်း · ပျမ်းမျှ ကျောင်းသား တိုးတက်မှု`)}
          action={
            <button type="button" className="link-more" onClick={() => navigate('#/classes')}>
              {t('အားလုံး')} <Icon name="chevronRight" />
            </button>
          }
        >
          <BarList items={classBars} empty={t('အတန်း မရှိသေးပါ')} />
        </Card>
        <Card
          title={t('တက်ရောက်မှု လမ်းကြောင်း')}
          sub={t(`နောက်ဆုံး အတန်း ${trend.length} ခု`, `Latest ${trend.length} classes`)}
          action={<span className="badge info">{Math.round(latestAttendance)}%</span>}
        >
          <LineChart points={trend} height={188} />
        </Card>
      </div>

      <div className="grid cols-1-2">
        <Card title={t('ထိပ်တန်း ကျောင်းသားများ')} sub={t('တိုးတက်မှု အမြင့်ဆုံး', 'Highest progress')} >
          {topStudents.length ? (
            <div className="feed">
              {topStudents.map((x, i) => (
                <button
                  key={x.s.id}
                  type="button"
                  className="feed-item"
                  style={{ cursor: 'pointer', background: 'none', border: 'none', textAlign: 'left', width: '100%' }}
                  onClick={() => navigate(`#/students/${x.s.id}`)}
                >
                  <span
                    className="lesson-order"
                    style={{
                      background: i === 0 ? 'var(--gold-soft)' : 'var(--surface-2)',
                      color: i === 0 ? 'var(--gold-deep)' : 'var(--muted)',
                      borderColor: 'transparent'
                    }}
                  >
                    {i + 1}
                  </span>
                  <div className="feed-body" style={{ flex: 1 }}>
                    <p style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <span>{personName(x.s)}</span>
                      <b style={{ fontSize: 12 }}>{Math.round(x.m.progress * 100)}%</b>
                    </p>
                    <span>
                      {cn(x.m.cls)} · {t('အမှတ်')} {pct(x.m.assessment)}%
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <p className="sub">{t('ကျောင်းသား မရှိပါ')}</p>
          )}
        </Card>

        {isAdmin ? (
          <Card
            title={t('ဆရာ၊ ဆရာမ စွမ်းဆောင်ရည်')}
            sub={t('ကျောင်းသား တိုးတက်မှု · အမှတ် · တက်ရောက်မှု ပေါင်းစပ်')}
            action={
              <button type="button" className="link-more" onClick={() => navigate('#/teachers')}>
                {t('အားလုံး')} <Icon name="chevronRight" />
              </button>
            }
          >
            <div className="bar-list">
              {teachers.map((x) => (
                <button
                  key={x.teacher.id}
                  type="button"
                  className="bar-row"
                  style={{
                    gridTemplateColumns: 'auto minmax(0,1fr) auto',
                    cursor: 'pointer',
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    textAlign: 'left',
                    width: '100%'
                  }}
                  onClick={() => navigate(`#/teachers/${x.teacher.id}`)}
                >
                  <Avatar person={x.teacher} size={34} />
                  <div className="bar-label">
                    {personName(x.teacher)}
                    <span className="sub">
                      {en
                        ? `${x.classCount} ${x.classCount === 1 ? 'class' : 'classes'} · ${x.students} students`
                        : `${x.classCount} အတန်း · ${x.students} ကျောင်းသား`}
                    </span>
                  </div>
                  <div className="bar-value">{Math.round(x.performance * 100)}%</div>
                </button>
              ))}
            </div>
          </Card>
        ) : (
          <Card title={t('အတန်း အခြေအနေ')} sub={t('ကောင်းမွန် / စောင့်ကြည့် / အာရုံစိုက်ရန်')}>
            <Dist list={ov.metrics} />
          </Card>
        )}
      </div>

      <div className="grid cols-2">
        <Card
          title={t('ဘာသာရပ် အခြေအနေ')}
          sub={t('လက်ရှိ ဖွင့်လှစ်ထားသည် — ကွန်ပျူတာသိပ္ပံ', 'Currently active — Computer Science')}
          action={
            <button type="button" className="link-more" onClick={() => navigate('#/curriculum')}>
              {t('သင်ရိုး')} <Icon name="chevronRight" />
            </button>
          }
        >
          <div className="subject-grid">{subjectCards}</div>
        </Card>

        <Card title={t('မကြာသေးမီ လှုပ်ရှားမှုများ')} sub={t('အတန်း၊ အမှတ်၊ သင်ခန်းစာ မှတ်တမ်းများ', 'Class, score and lesson records')}>
          <div className="feed">
            {activityItems.map((a) => (
              <div className="feed-item" key={a.id}>
                <span className={`feed-dot ${activityTones[a.type] || ''}`}>
                  <Icon name={activityIcons[a.type] || 'activity'} />
                </span>
                <div className="feed-body">
                  <p>{activity(a)}</p>
                  <span>{fmtDate(a.date)}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {atRisk.length ? (
        <Card
          title={t('အာရုံစိုက်ရန် ကျောင်းသားများ')}
          sub={t(
            `${atRisk.length} ဦး — တိုးတက်မှု သို့မဟုတ် တက်ရောက်မှု နိမ့်နေသူများ`,
            `${atRisk.length} students — low progress or attendance`
          )}
          action={
            <button type="button" className="link-more" onClick={() => navigate('#/reports')}>
              {t('အစီရင်ခံစာ')} <Icon name="chevronRight" />
            </button>
          }
        >
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>{t('ကျောင်းသား')}</th>
                  <th>{t('အတန်း')}</th>
                  <th>{t('တိုးတက်မှု')}</th>
                  <th>{t('တက်ရောက်မှု')}</th>
                  <th>{t('အခြေအနေ')}</th>
                </tr>
              </thead>
              <tbody>
                {atRisk.map((x) => (
                  <tr key={x.s.id} className="row-link" onClick={() => navigate(`#/students/${x.s.id}`)}>
                    <td>
                      <div className="cell-user">
                        <Avatar person={x.s} size={32} />
                        <div>
                          <div className="cu-name">{personName(x.s)}</div>
                          <div className="cu-sub">{x.s.nameEn !== personName(x.s) ? x.s.nameEn : x.s.name}</div>
                        </div>
                      </div>
                    </td>
                    <td>{cn(x.m.cls)}</td>
                    <td>
                      <div className="mini-progress">
                        <div className="progress"><span style={{ width: `${Math.round(x.m.progress * 100)}%` }} /></div>
                        <b>{Math.round(x.m.progress * 100)}%</b>
                      </div>
                    </td>
                    <td className="num">{pct(x.m.attendance)}%</td>
                    <td><StatusBadge status={x.m.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ) : null}
    </>
  );
}
