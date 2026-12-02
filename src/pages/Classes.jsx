import { useEffect, useState } from 'react';
import { useI18n, fmtDate, fmtShort, weekday } from '../i18n';
import {
  Avatar,
  Card,
  Dist,
  EmptyState,
  Icon,
  Kpi,
  MiniProgress,
  PageHead,
  Progress,
  Ring,
  StatusBadge
} from '../components/ui';
import {
  assessmentStats,
  classById,
  classMetrics,
  deliveredLessons,
  overviewMetrics,
  pct,
  pickedAssessment,
  pickedSession,
  scopeClasses,
  scopeStudents,
  studentMetrics,
  teacherById
} from '../lib/model';
import {
  courseById,
  courseTitle,
  planForWeek,
  prepStats,
  resolvedTrack,
  trackForClass,
  weekForLesson
} from '../lib/plans';
import { lessonCourses } from '../data/lessonPlans';

const TABS = ['overview', 'roster', 'lessons', 'assessments', 'attendance'];

export function ClassesList({ db, user, navigate }) {
  const { t, en, cn, ln, lsub, personName, teacherRole, schedule } = useI18n();
  const classes = scopeClasses(db, user);
  const isStudent = user.role === 'student';

  if (isStudent) {
    if (!classes.length) return <EmptyState title={t('အတန်း မတွေ့ပါ', 'Class not found')} />;
    const cls = classes[0];
    const m = classMetrics(db, cls);
    const teacher = teacherById(db, cls.teacherId);
    const upcoming = cls.lessons.filter((l) => l.date >= db.meta.today).slice(0, 4);
    return (
      <>
        <PageHead eyebrow={t('ကျွန်ုပ်၏ အတန်း')} title={`${cn(cls)} · ${cls.code}`} sub={t('ကွန်ပျူတာသိပ္ပံ အတန်း အချက်အလက်၊ အချိန်ဇယားနှင့် လာမည့် သင်ခန်းစာများ။')} />
        <div className="detail-grid">
          <div className="detail-stack">
            <Card title={t('အတန်း အချက်အလက်')} sub={en ? cls.nameMm : cls.name} action={<span className="badge good">{t(`${m.students} ကျောင်းသား`)}</span>}>
              <div className="info-list">
                <div className="kv"><span>{t('အတန်းကုဒ်')}</span><strong>{cls.code}</strong></div>
                <div className="kv"><span>{t('အခန်း')}</span><strong>{cls.room}</strong></div>
                <div className="kv"><span>{t('အချိန်ဇယား')}</span><strong>{schedule(cls)}</strong></div>
                <div className="kv"><span>{t('အတန်းပိုင်ဆရာ')}</span><strong>{teacher ? personName(teacher) : '—'}</strong></div>
                <div className="kv"><span>{t('အတန်း ပျမ်းမျှ တိုးတက်မှု')}</span><strong>{pct(m.progress)}%</strong></div>
                <div className="kv"><span>{t('အတန်း ပျမ်းမျှ အမှတ်')}</span><strong>{pct(m.assessment)}%</strong></div>
              </div>
              <div className="divider" />
              <div className="row between">
                <span className="sub">{t('သင်ရိုး လွှမ်းခြုံမှု')}</span>
                <b style={{ fontSize: 12 }}>{m.delivered} / {m.totalLessons} {en ? 'lessons' : t('သင်ခန်းစာ')}</b>
              </div>
              <div className="mt-1"><Progress value={m.coverage * 100} /></div>
            </Card>
            <Card title={t('လာမည့် သင်ခန်းစာများ')} sub={t(`${upcoming.length} ခု စီစဉ်ထား`)}>
              <div className="lesson-list">
                {upcoming.length ? (
                  upcoming.map((l) => (
                    <div className="lesson-row upcoming" key={l.id}>
                      <span className="lesson-order">{l.order}</span>
                      <div className="lesson-info"><strong>{ln(l)}</strong><span>{lsub(l)}</span></div>
                      <div className="lesson-meta">{fmtShort(l.date)}</div>
                    </div>
                  ))
                ) : (
                  <p className="sub">{t('လာမည့် သင်ခန်းစာ မရှိသေးပါ။')}</p>
                )}
              </div>
            </Card>
          </div>
          <div className="detail-stack">
            <Card title={t('အတန်းပိုင်ဆရာ')}>
              <div className="row" style={{ gap: 12 }}>
                <Avatar person={teacher} size={48} />
                <div>
                  <div className="cu-name">{teacher ? personName(teacher) : '—'}</div>
                  <div className="cu-sub">{teacher ? teacherRole(teacher) : ''}</div>
                  <div style={{ color: 'var(--gold)', letterSpacing: 1 }}>{'★'.repeat(Math.round(teacher ? teacher.rating : 0))}</div>
                </div>
              </div>
              <div className="divider" />
              <div className="info-list">
                <div className="kv"><span>{t('အီးမေးလ်')}</span><strong style={{ fontFamily: 'var(--font)' }}>{teacher ? teacher.email : '—'}</strong></div>
                <div className="kv"><span>{t('ဖုန်း')}</span><strong style={{ fontFamily: 'var(--font)' }}>{teacher ? teacher.phone : '—'}</strong></div>
              </div>
            </Card>
            <Card title={t('အတန်း အခြေအနေ')} sub={t(`${m.students} ကျောင်းသား`)}>
              <Dist list={m.list.map((x) => x.m)} />
            </Card>
          </div>
        </div>
      </>
    );
  }

  const sorted = classes
    .map((c) => ({ c, m: classMetrics(db, c) }))
    .sort((a, b) => b.m.progress - a.m.progress);

  return (
    <>
      <PageHead
        eyebrow="Class management"
        title={user.role === 'teacher' ? t('ကျွန်ုပ်၏ အတန်းများ') : t('အတန်းများ')}
        sub={t('အတန်း တစ်ခုချင်းစီ၏ ကျောင်းသား တိုးတက်မှု၊ အချိန်ဇယားနှင့် သင်ကြားမှု မှတ်တမ်းများ။')}
        actions={<span className="chip soft"><i className="dot" />{t('ကွန်ပျူတာသိပ္ပံ')} · {t(`${classes.length} အတန်း`)}</span>}
      />
      {sorted.length ? (
        <div className="teacher-grid">
          {sorted.map(({ c, m }) => {
            const teacher = teacherById(db, c.teacherId);
            const next = c.lessons.find((l) => l.date >= db.meta.today);
            return (
              <article className="teacher-card" key={c.id} onClick={() => navigate(`#/classes/${c.id}`)}>
                <div className="teacher-top">
                  <span className="subject-code cs" style={{ width: 46, height: 46, borderRadius: 12 }}>CS</span>
                  <div>
                    <h3>{cn(c)}</h3>
                    <p className="sub">{en ? c.nameMm : c.name} · {c.code}</p>
                  </div>
                  <div className="rating">
                    <b>{pct(m.progress)}%</b>
                    <span className="sub">{t('တိုးတက်မှု')}</span>
                  </div>
                </div>
                <div className="row" style={{ gap: 9 }}>
                  <Avatar person={teacher} size={32} />
                  <div style={{ minWidth: 0 }}>
                    <div className="cu-name">{teacher ? personName(teacher) : '—'}</div>
                    <div className="cu-sub">{teacher ? teacherRole(teacher) : ''}</div>
                  </div>
                </div>
                <div className="teacher-metrics">
                  <div className="tm"><strong>{m.students}</strong><span>{t('ကျောင်းသား')}</span></div>
                  <div className="tm"><strong>{pct(m.assessment)}%</strong><span>{t('ပျမ်းမျှ အမှတ်')}</span></div>
                  <div className="tm"><strong>{pct(m.attendance)}%</strong><span>{t('တက်ရောက်မှု')}</span></div>
                </div>
                <div className="perf-line">
                  <span className="bar-label">{t('သင်ရိုး လွှမ်းခြုံမှု')}</span>
                  <div className="progress"><span style={{ width: `${m.coverage * 100}%` }} /></div>
                  <b>{m.delivered}/{m.totalLessons}</b>
                </div>
                <div className="row between" style={{ borderTop: '1px solid var(--line)', paddingTop: 12, gap: 8 }}>
                  <span className="sub">{next ? `${t('နောက် သင်ခန်းစာ', 'Next lesson')} · ${fmtShort(next.date)}` : t('သင်ခန်းစာ အားလုံး ပြီးစီး')}</span>
                  <span className="link-more">{t('အသေးစိတ်', 'Details')} <Icon name="chevronRight" /></span>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <EmptyState title={t('အတန်း မရှိသေးပါ')} />
      )}
    </>
  );
}

export function ClassDetail({ db, user, id, tab, navigate, updateAttendance, saveScore, toggleLesson, prep, tracks, setClassTrack }) {
  const { t, en, cn, ln, lsub, an, personName, teacherRole, schedule } = useI18n();
  const [openLesson, setOpenLesson] = useState('');
  const [pickedA, setPickedA] = useState('');
  const [pickedS, setPickedS] = useState('');

  useEffect(() => {
    setOpenLesson('');
    setPickedA('');
    setPickedS('');
  }, [id]);

  const cls = classById(db, id);
  if (!cls) return <EmptyState title={t('အတန်း မတွေ့ပါ', 'Class not found')} />;
  const m = classMetrics(db, cls);
  const teacher = teacherById(db, cls.teacherId);
  const activeTab = TABS.includes(tab) ? tab : 'overview';
  const assessment = pickedAssessment(cls, pickedA);
  const session = pickedSession(cls, pickedS);

  const goTab = (key) => navigate(`#/classes/${cls.id}/${key}`);
  const tabBar = (
    <div className="tabs">
      {[
        ['overview', 'အနှစ်ချုပ်'],
        ['roster', 'ကျောင်းသားစာရင်း'],
        ['lessons', 'သင်ခန်းစာများ'],
        ['assessments', 'အကဲဖြတ်မှုများ'],
        ['attendance', 'တက်ရောက်မှု']
      ].map(([key, label]) => (
        <button key={key} type="button" className={`tab ${activeTab === key ? 'active' : ''}`} onClick={() => goTab(key)}>
          {t(label)}
        </button>
      ))}
    </div>
  );

  return (
    <>
      <button type="button" className="back-link" onClick={() => navigate('#/classes')}>
        <Icon name="arrowLeft" /> {t('အတန်းများ')}
      </button>
      <div className="profile-head">
        <Avatar person={teacher || cls} size={66} />
        <div className="ph-main">
          <h1>{cn(cls)}</h1>
          <div className="ph-meta">
            <span><Icon name="classes" />{en ? cls.nameMm : cls.name} · {cls.code}</span>
            <span><Icon name="user" />{teacher ? personName(teacher) : '—'}</span>
            <span><Icon name="pin" />{cls.room}</span>
            <span><Icon name="clock" />{schedule(cls)}</span>
          </div>
        </div>
        <div className="ph-side">
          <Ring value={m.progress * 100} size={108} stroke={9} sub={t('တိုးတက်မှု')} />
        </div>
      </div>
      <div className="row between wrap" style={{ marginBottom: 16 }}>
        {tabBar}
        <span className="badge good">{t(`${m.students} ကျောင်းသား`)} · {m.delivered}/{m.totalLessons} {en ? 'lessons' : t('သင်ခန်းစာ')}</span>
      </div>

      {activeTab === 'overview' ? (
        <ClassOverview db={db} cls={cls} m={m} teacher={teacher} navigate={navigate} />
      ) : null}
      {activeTab === 'roster' ? <ClassRoster db={db} cls={cls} m={m} navigate={navigate} /> : null}
      {activeTab === 'lessons' ? (
        <ClassLessons
          db={db}
          cls={cls}
          openLesson={openLesson}
          setOpenLesson={setOpenLesson}
          toggleLesson={toggleLesson}
          navigate={navigate}
          prep={prep}
          tracks={tracks}
          setClassTrack={setClassTrack}
        />
      ) : null}
      {activeTab === 'assessments' ? (
        <ClassAssessments
          db={db}
          cls={cls}
          assessment={assessment}
          pickedA={pickedA}
          setPickedA={setPickedA}
          saveScore={saveScore}
        />
      ) : null}
      {activeTab === 'attendance' ? (
        <ClassAttendance db={db} cls={cls} session={session} pickedS={pickedS} setPickedS={setPickedS} updateAttendance={updateAttendance} />
      ) : null}
    </>
  );
}

function ClassOverview({ db, cls, m, teacher, navigate }) {
  const { t, en, cn, ln, lsub, personName } = useI18n();
  const recent = [...cls.sessions].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 5);
  return (
    <>
      <div className="kpi-grid">
        <Kpi label={t('ကျောင်းသား')} icon="students" value={m.students} sub={t('အတန်းအရွယ် အပြည့်')} />
        <Kpi label={t('ပျမ်းမျှ တိုးတက်မှု')} icon="target" tone="gold" value={pct(m.progress)} unit="%" sub={t('ကျောင်းသား အားလုံး၏ ပျမ်းမျှ')} />
        <Kpi label={t('ပျမ်းမျှ အမှတ်')} icon="award" tone="blue" value={pct(m.assessment)} unit="%" sub={t('အကဲဖြတ်မှု အားလုံး')} />
        <Kpi label={t('တက်ရောက်မှု')} icon="calendar" tone="amber" value={pct(m.attendance)} unit="%" sub={t(`${cls.sessions.length} ကြိမ် မှတ်တမ်း`)} />
        <Kpi label={t('သင်ရိုး လွှမ်းခြုံမှု')} icon="book" value={`${m.delivered}/${m.totalLessons}`} sub={`${pct(m.coverage)}% ${en ? 'delivered' : 'ပို့ချပြီး'}`} />
      </div>
      <div className="detail-grid">
        <div className="detail-stack">
          <section className="card">
            <div className="card-head">
              <div>
                <div className="card-title">{t('မကြာသေးမီ အတန်းများ')}</div>
                <div className="card-sub">{t(`${recent.length} ခု`, `Latest ${recent.length} classes`)}</div>
              </div>
            </div>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr><th>{t('ရက်စွဲ', 'Date')}</th><th>{t('သင်ခန်းစာ')}</th><th>{t('တက်ရောက်', 'Present')}</th><th>{t('နှုန်း', 'Rate')}</th></tr>
                </thead>
                <tbody>
                  {recent.map((s) => {
                    const lesson = cls.lessons.find((l) => l.id === s.lessonId);
                    const records = Object.values(s.records);
                    const present = records.filter((r) => r === 'present' || r === 'late').length;
                    return (
                      <tr key={s.id}>
                        <td className="num">{fmtDate(s.date)}<div className="sub">{weekday(s.date)}</div></td>
                        <td>
                          <div className="cu-name" style={{ maxWidth: 230 }}>{lesson ? ln(lesson) : '—'}</div>
                          <div className="cu-sub">{lesson ? lsub(lesson) : ''}</div>
                        </td>
                        <td className="num">{present}/{records.length}</td>
                        <td><MiniProgress value={records.length ? (present / records.length) * 100 : 0} /></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
          <Card title={t('ထိပ်တန်း ကျောင်းသားများ')} sub={t('အတန်းအတွင်း တိုးတက်မှု အမြင့်ဆုံး')}>
            <div className="feed">
              {m.top.map((x, i) => (
                <button
                  key={x.student.id}
                  type="button"
                  className="feed-item"
                  style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer' }}
                  onClick={() => navigate(`#/students/${x.student.id}`)}
                >
                  <span className="lesson-order" style={{ borderColor: 'transparent', background: i === 0 ? 'var(--gold-soft)' : 'var(--surface-2)', color: i === 0 ? 'var(--gold-deep)' : 'var(--muted)' }}>{i + 1}</span>
                  <div className="feed-body" style={{ flex: 1 }}>
                    <p style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <span>{personName(x.student)}</span>
                      <b style={{ fontSize: 12 }}>{pct(x.m.progress)}%</b>
                    </p>
                    <span>{t('အမှတ်')} {pct(x.m.assessment)}% · {t('တက်ရောက်မှု')} {pct(x.m.attendance)}%</span>
                  </div>
                </button>
              ))}
            </div>
          </Card>
        </div>
        <div className="detail-stack">
          <Card title={t('အတန်း အချက်အလက်')}>
            <div className="info-list">
              <div className="kv"><span>{t('အတန်းကုဒ်')}</span><strong>{cls.code}</strong></div>
              <div className="kv"><span>{t('အခန်း')}</span><strong>{cls.room}</strong></div>
              <div className="kv"><span>{t('အချိန်ဇယား')}</span><strong>{scheduleOf(cls, en)}</strong></div>
              <div className="kv"><span>{t('အတန်းပိုင်ဆရာ')}</span><strong>{teacher ? personName(teacher) : '—'}</strong></div>
              <div className="kv"><span>{t('ဘာသာရပ်')}</span><strong>{t('ကွန်ပျူတာသိပ္ပံ')}</strong></div>
            </div>
          </Card>
          <Card title={t('အခြေအနေ ဖြန့်ဝေမှု')} sub={t('ကောင်းမွန် / စောင့်ကြည့် / အာရုံစိုက်ရန်')}>
            <Dist list={m.list.map((x) => x.m)} />
          </Card>
        </div>
      </div>
    </>
  );
}

function scheduleOf(cls, en) {
  return cls.schedule.map((s) => `${en ? s.day : s.dayMm} ${s.start}–${s.end}`).join(' · ');
}

function ClassRoster({ db, cls, m, navigate }) {
  const { t, cn, personName } = useI18n();
  const rows = [...m.list].sort((a, b) => a.student.roll - b.student.roll);
  return (
    <section className="card">
      <div className="toolbar">
        <div>
          <div className="card-title">{t('ကျောင်းသား စာရင်း')}</div>
          <div className="card-sub">{t('အမှတ်စဉ်အလိုက်', 'By roll number')}</div>
        </div>
        <span className="spacer" />
        <span className="count">{t(`${m.students} ဦး`)}</span>
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>{t('အမှတ်စဉ်')}</th><th>{t('ကျောင်းသား')}</th><th>{t('တိုးတက်မှု')}</th><th>{t('အမှတ်')}</th><th>{t('တက်ရောက်မှု')}</th><th>{t('အခြေအနေ')}</th><th />
            </tr>
          </thead>
          <tbody>
            {rows.map((x) => (
              <tr key={x.student.id} className="row-link" onClick={() => navigate(`#/students/${x.student.id}`)}>
                <td className="num">{x.student.roll}</td>
                <td>
                  <div className="cell-user">
                    <Avatar person={x.student} size={34} />
                    <div>
                      <div className="cu-name">{personName(x.student)}</div>
                      <div className="cu-sub">{x.student.nameEn !== personName(x.student) ? x.student.nameEn : x.student.name}</div>
                    </div>
                  </div>
                </td>
                <td><MiniProgress value={x.m.progress * 100} /></td>
                <td className="num">{pct(x.m.assessment)}%</td>
                <td className="num">{pct(x.m.attendance)}%</td>
                <td><StatusBadge status={x.m.status} /></td>
                <td className="right"><Icon name="chevronRight" className="chev" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function ClassLessons({ db, cls, openLesson, setOpenLesson, toggleLesson, navigate, prep, tracks, setClassTrack }) {
  const { t, en, lang, ln, lsub, personName } = useI18n();
  const total = cls.studentIds.length;
  const explicitTrack = tracks ? tracks[cls.id] : undefined;
  const track = resolvedTrack(cls, tracks);
  const course = courseById(track || '');
  const selectValue = explicitTrack || trackForClass(cls) || 'none';
  return (
    <Card
      title={t('သင်ခန်းစာ တိုးတက်မှု')}
      sub={t('ကျောင်းသား တစ်ဦးချင်း ပြီးစီးမှုကို စီမံနိုင်သည် · စုစုပေါင်း 14 ခု', 'Manage each student’s completion · 14 total')}
      action={<span className="badge good">{t(`${deliveredLessons(db, cls).length} ခု ပို့ချပြီး`)}</span>}
    >
            <div className="plan-track">
        <div className="plan-track-main">
          <span className="feed-dot"><Icon name="clipboard" /></span>
          <div>
            <strong>{t('သင်ကြားရေး အစီအစဉ်', 'Teaching track')}</strong>
            <div className="sub">
              {course
                ? courseTitle(course, lang) + ' · ' + course.ages
                : t('အစီအစဉ် မချိတ်ဆက်ထားပါ', 'No lesson plan linked')}
            </div>
          </div>
        </div>
        <div className="plan-track-actions">
          <select
            className="select plan-track-select"
            value={selectValue}
            onChange={(e) => setClassTrack(cls.id, e.target.value)}
          >
            {lessonCourses.map((c) => (
              <option key={c.id} value={c.id}>{courseTitle(c, lang)}</option>
            ))}
            <option value="none">{t('အစီအစဉ် မချိတ်ဆက်ရန်', 'No plan track')}</option>
          </select>
          {track ? (
            <button type="button" className="btn ghost sm" onClick={() => navigate('#/plans/' + track + '/1')}>
              <Icon name="clipboard" /> {t('အစီအစဉ်များ ဖွင့်ရန်', 'Open plans')}
            </button>
          ) : null}
          <button type="button" className="btn ghost sm" onClick={() => navigate('#/feedback/' + cls.id)}>
            <Icon name="activity" /> {t('တုံ့ပြန်ချက်', 'Feedback')}
          </button>
        </div>
      </div>
      <div className="lesson-list">
        {cls.lessons.map((l) => {
          const done = l.completedBy.length;
          const delivered = l.date <= db.meta.today;
          const open = openLesson === l.id;
          const week = weekForLesson(l);
          const plan = track ? planForWeek(track, week) : null;
          const stats = prepStats(plan, prep);
          return (
            <div key={l.id} style={{ display: 'contents' }}>
              <div className={`lesson-row ${delivered && done ? 'done' : ''}`}>
                <span className="lesson-order">{l.order}</span>
                <div className="lesson-info">
                  <strong>{ln(l)}</strong>
                  <span>
                    {lsub(l)} · {fmtDate(l.date)}
                    {plan ? <em className="lesson-plan-hint"> · {en ? `Week ${week}` : `အပတ် ${week}`}: {plan.title}</em> : null}
                  </span>
                </div>
                <div className="lesson-meta">{done}/{total}</div>
                <div className="lesson-actions">
                  {plan ? (
                    <button
                      type="button"
                      className="btn ghost sm plan-btn"
                      title={plan.title}
                      onClick={() => navigate(`#/plans/${track}/${week}`)}
                    >
                      <Icon name="clipboard" />
                      {t('အစီအစဉ်', 'Plan')}
                      <span className={`plan-mini ${stats.done === stats.total ? 'done' : ''}`}>
                        {stats.done}/{stats.total}
                      </span>
                    </button>
                  ) : null}
                  {delivered ? (
                    <button type="button" className="btn ghost sm" onClick={() => setOpenLesson(open ? '' : l.id)}>
                      {open ? t('ပိတ်ရန်') : t('စီမံရန်')}
                    </button>
                  ) : (
                    <span className="badge gold">{t('မတိုင်မီ')}</span>
                  )}
                </div>
              </div>
              {open ? (
                <div className="lesson-students">
                  {cls.studentIds.map((sid) => {
                    const student = db.students.find((s) => s.id === sid);
                    const checked = l.completedBy.includes(sid);
                    return (
                      <button
                        key={sid}
                        type="button"
                        className={`checkchip ${checked ? 'done' : ''}`}
                        onClick={() => toggleLesson(cls.id, l.id, sid, !checked)}
                      >
                        <span className="box"><Icon name="check" /></span>
                        <span className="name">{personName(student)}</span>
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </Card>
  );
}


function ClassAssessments({ db, cls, assessment, pickedA, setPickedA, saveScore }) {
  const { t, en, an, asub, personName } = useI18n();
  const stats = assessmentStats(assessment, cls);
  const [focusId, setFocusId] = useState('');

  return (
    <section className="card">
      <div className="toolbar">
        <div>
          <div className="card-title">{t('အကဲဖြတ်မှု အမှတ်များ', 'Assessment scores')}</div>
          <div className="card-sub">{t('အမှတ် ပြင်ဆင်လိုပါက ကွက်ထဲတွင် ရိုက်ထည့်ပါ — အလိုအလျောက် သိမ်းဆည်းပါမည်။')}</div>
        </div>
        <span className="spacer" />
        <select className="select" value={pickedA || assessment.id} onChange={(e) => setPickedA(e.target.value)}>
          {cls.assessments.map((a) => (
            <option key={a.id} value={a.id}>{an(a)} · {fmtShort(a.date)} · {a.maxScore} {t('မှတ်')}</option>
          ))}
        </select>
      </div>
      <div className="card-body" style={{ borderBottom: '1px solid var(--line)' }}>
        <div className="stat-row">
          <div className="stat"><div className="stat-value">{stats.average == null ? '—' : stats.average.toFixed(1)}</div><div className="stat-label">{t('ပျမ်းမျှ')} ({assessment.maxScore} {t('မှတ်')})</div></div>
          <div className="stat"><div className="stat-value">{stats.highest == null ? '—' : stats.highest}</div><div className="stat-label">{t('အမြင့်ဆုံး')}</div></div>
          <div className="stat"><div className="stat-value">{stats.lowest == null ? '—' : stats.lowest}</div><div className="stat-label">{t('အနိမ့်ဆုံး')}</div></div>
          <div className="stat"><div className="stat-value">{stats.entered}/{stats.total}</div><div className="stat-label">{t('အမှတ် ထည့်ပြီး')}</div></div>
          <div className="stat"><div className="stat-value">{fmtShort(assessment.date)}</div><div className="stat-label">{asub(assessment)}</div></div>
        </div>
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr><th>{t('ကျောင်းသား')}</th><th className="right">{t('အမှတ်')}</th><th>{t('ရာခိုင်နှုန်း', 'Percentage')}</th><th>{t('အဆင့်')}</th></tr>
          </thead>
          <tbody>
            {cls.studentIds.map((sid) => {
              const s = db.students.find((x) => x.id === sid);
              const raw = assessment.scores[sid];
              const has = typeof raw === 'number';
              const p = has ? (raw / assessment.maxScore) * 100 : 0;
              return (
                <tr key={sid}>
                  <td>
                    <div className="cell-user">
                      <Avatar person={s} size={32} />
                      <div><div className="cu-name">{personName(s)}</div><div className="cu-sub">{t('အမှတ်စဉ်')} {s.roll}</div></div>
                    </div>
                  </td>
                  <td className="right">
                    <input
                      key={`${assessment.id}-${sid}-${has ? raw : 'x'}`}
                      className="score-input"
                      type="number"
                      min="0"
                      max={assessment.maxScore}
                      step="0.5"
                      defaultValue={has ? raw : ''}
                      placeholder="—"
                      onFocus={() => setFocusId(sid)}
                      onBlur={(e) => {
                        if (focusId === sid) saveScore(cls.id, assessment.id, sid, e.target.value);
                        setFocusId('');
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') e.currentTarget.blur();
                      }}
                    />
                    <span className="score-of">/ {assessment.maxScore}</span>
                  </td>
                  <td><MiniProgress value={p} /></td>
                  <td>
                    {has ? (
                      p >= 75 ? <span className="badge good">{t('ကောင်း')}</span> : p >= 50 ? <span className="badge watch">{t('အလယ်အလတ်')}</span> : <span className="badge risk">{t('အားနည်း')}</span>
                    ) : (
                      <span className="badge muted">{t('မထည့်ရသေး')}</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function ClassAttendance({ db, cls, session, pickedS, setPickedS, updateAttendance }) {
  const { t, en, personName } = useI18n();
  if (!cls.sessions.length) return <EmptyState title={t('တက်ရောက်မှု မှတ်တမ်း မရှိသေးပါ', 'No attendance records yet')} />;
  const lesson = cls.lessons.find((l) => l.id === session.lessonId);
  const records = Object.values(session.records);
  const present = records.filter((r) => r === 'present').length;
  const late = records.filter((r) => r === 'late').length;
  const absent = records.filter((r) => r === 'absent').length;

  return (
    <section className="card">
      <div className="toolbar">
        <div>
          <div className="card-title">{t('တက်ရောက်မှု မှတ်တမ်း')}</div>
          <div className="card-sub">{t('အတန်း တက်ရောက်မှုကို တစ်ဦးချင်း ပြင်ဆင်နိုင်သည်။')}</div>
        </div>
        <span className="spacer" />
        <select className="select" value={pickedS || session.id} onChange={(e) => setPickedS(e.target.value)}>
          {[...cls.sessions].reverse().map((s) => {
            const l = cls.lessons.find((x) => x.id === s.lessonId);
            return <option key={s.id} value={s.id}>{fmtDate(s.date)} · {l ? (en ? l.titleEn : l.title) : ''}</option>;
          })}
        </select>
      </div>
      <div className="card-body" style={{ borderBottom: '1px solid var(--line)' }}>
        <div className="row between wrap" style={{ marginBottom: 12 }}>
          <div>
            <b style={{ fontFamily: 'var(--font-mm)' }}>{lesson ? (en ? lesson.titleEn : lesson.title) : ''}</b>
            <div className="sub">{fmtDate(session.date)} · {weekday(session.date)}</div>
          </div>
          <span className="badge info">{pct(records.length ? (present + late) / records.length : 0)}% {en ? 'attended' : 'တက်ရောက်'}</span>
        </div>
        <div className="stat-row">
          <div className="stat"><div className="stat-value">{present}</div><div className="stat-label">{t('တက်ရောက်')}</div></div>
          <div className="stat"><div className="stat-value">{late}</div><div className="stat-label">{t('နောက်ကျ')}</div></div>
          <div className="stat"><div className="stat-value">{absent}</div><div className="stat-label">{t('မတက်ရောက်')}</div></div>
          <div className="stat"><div className="stat-value">{records.length}</div><div className="stat-label">{t('စုစုပေါင်း')}</div></div>
        </div>
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr><th>{t('ကျောင်းသား')}</th><th>{t('အခြေအနေ ပြောင်းရန်')}</th><th>{t('လက်ရှိ')}</th></tr>
          </thead>
          <tbody>
            {cls.studentIds.map((sid) => {
              const st = session.records[sid] || 'none';
              const student = db.students.find((x) => x.id === sid);
              return (
                <tr key={sid}>
                  <td>
                    <div className="cell-user">
                      <Avatar person={student} size={32} />
                      <div>
                        <div className="cu-name">{personName(student)}</div>
                        <div className="cu-sub">{t('အမှတ်စဉ်')} {student?.roll}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="seg">
                      {[
                        ['present', 'တက်'],
                        ['late', 'နောက်ကျ'],
                        ['absent', 'မတက်']
                      ].map(([value, label]) => (
                        <button
                          key={value}
                          type="button"
                          className={st === value ? `on-${value}` : ''}
                          onClick={() => updateAttendance(cls.id, session.lessonId, sid, value)}
                        >
                          {t(label)}
                        </button>
                      ))}
                    </div>
                  </td>
                  <td>
                    {st === 'present' ? <span className="badge good">{t('တက်ရောက်')}</span> : st === 'late' ? <span className="badge watch">{t('နောက်ကျ')}</span> : st === 'absent' ? <span className="badge risk">{t('မတက်ရောက်')}</span> : <span className="badge muted">{t('မမှတ်တမ်းတင်')}</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
