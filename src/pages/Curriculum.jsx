import { useState } from 'react';
import { useI18n, fmtDate } from '../i18n';
import { Card, EmptyState, Icon, PageHead, Progress, MiniProgress } from '../components/ui';
import { classMetrics, scopeClasses, teacherById } from '../lib/model';

export default function Curriculum({ db, user, navigate }) {
  const { t, en, cn, ln, lsub, an, sn, personName, gradeLabel } = useI18n();
  const student = user.role === 'student' ? db.students.find((s) => s.id === user.studentId) : null;
  const isStudent = Boolean(student);
  const [grade, setGrade] = useState(student ? student.grade : 9);
  const cohort = isStudent ? scopeClasses(db, user) : db.classes.filter((c) => c.grade === grade);
  const base = cohort[0];
  const totalStudents = cohort.reduce((n, c) => n + c.studentIds.length, 0);
  const delivered = base ? base.lessons.filter((l) => l.date <= db.meta.today).length : 0;

  const subjectCards = db.subjects.map((s) => {
    const code = { english: 'EN', math: 'MA', science: 'SC', cs: 'CS', ict: 'ICT' }[s.id] || '--';
    const cls = { english: 'en', math: 'ma', science: 'sc', cs: 'cs', ict: 'ict' }[s.id] || '';
    const count = s.active ? db.classes.filter((c) => c.subjectId === s.id).length : 0;
    return (
      <div key={s.id} className={`subject-card ${s.active ? 'active' : ''}`}>
        <span className={`subject-code ${cls}`}>{code}</span>
        <div>
          <h4>{sn(s)}</h4>
          <p className="sub">{en ? s.nameMm : s.name}</p>
        </div>
        <div className="subject-foot">
          {s.active ? <span className="badge good">{t(`${count} အတန်း · ဖွင့်လှစ်ထား`)}</span> : <><span className="badge muted">{t('မကြာမီ ဖွင့်လှစ်မည်')}</span><span className="lock-icon"><Icon name="lock" /></span></>}
        </div>
      </div>
    );
  });

  return (
    <>
      <PageHead
        eyebrow="Computer Science curriculum"
        title={t('သင်ရိုးညွှန်းတမ်း')}
        sub={t('ဘာသာရပ် ၅ ခုအနက် ကွန်ပျူတာသိပ္ပံကို ယခု နှစ်ဝက်တွင် ဖွင့်လှစ်ထားသည်။ အခြားဘာသာရပ်များကို နောက်ပိုင်းတွင် ထည့်သွင်းမည်။')}
        actions={<span className="chip"><i className="dot" />{t('ကွန်ပျူတာသိပ္ပံ')}</span>}
      />
      <Card title={t('ဘာသာရပ်များ')} sub={`${t('ကျောင်း သင်ရိုး · Term 2', 'School curriculum · Term 2')}`}>
        <div className="subject-grid">{subjectCards}</div>
      </Card>

      <div className="row between wrap mb-2" style={{ marginTop: 16 }}>
        {isStudent ? (
          <span className="badge good">{gradeLabel(grade)} · {t('ကွန်ပျူတာသိပ္ပံ')}</span>
        ) : (
          <div className="tabs">
            {[9, 10, 11].map((g) => (
              <button key={g} type="button" className={`tab ${grade === g ? 'active' : ''}`} onClick={() => setGrade(g)}>
                {gradeLabel(g)}
              </button>
            ))}
          </div>
        )}
        <span className="sub">
          {gradeLabel(grade)} · {t(`${cohort.length} အတန်း`)} · {t(`${totalStudents} ကျောင်းသား`)}
        </span>
      </div>

      {base ? (
        <div className="detail-grid">
          <div className="detail-stack">
            <Card
              title={t('သင်ခန်းစာ အစီအစဉ်')}
              sub={
                en
                  ? `${delivered} / ${base.lessons.length} lessons delivered · ${base.lessons.length - delivered} remaining`
                  : `${delivered} / ${base.lessons.length} သင်ခန်းစာ ပို့ချပြီး · ${base.lessons.length - delivered} ခု ကျန်ရှိ`
              }
              action={<span className="badge info">{Math.round((delivered / Math.max(base.lessons.length, 1)) * 100)}%</span>}
            >
              <div className="lesson-list">
                {base.lessons.map((lesson, i) => {
                  let completed = 0;
                  let total = 0;
                  let personal = false;
                  cohort.forEach((c) => {
                    const l = c.lessons[i];
                    if (!l) return;
                    completed += l.completedBy.length;
                    total += c.studentIds.length;
                    if (student && c.id === student.classId) personal = l.completedBy.includes(student.id);
                  });
                  const ratio = total ? (completed / total) * 100 : 0;
                  const upcoming = lesson.date > db.meta.today;
                  return (
                    <div key={lesson.id}>
                      <div className={`lesson-row ${upcoming ? 'upcoming' : personal || (!isStudent && ratio >= 70) ? 'done' : ''}`}>
                        <span className="lesson-order">{personal ? <Icon name="check" /> : lesson.order}</span>
                        <div className="lesson-info">
                          <strong>{ln(lesson)}</strong>
                          <span>{lsub(lesson)} · {fmtDate(lesson.date)}</span>
                        </div>
                        <div className="lesson-meta">
                          {isStudent
                            ? personal ? <span className="badge good">{t('ပြီးစီး')}</span> : upcoming ? <span className="badge gold">{t('မတိုင်မီ')}</span> : <span className="badge muted">{t('မပြီးစီး')}</span>
                            : upcoming ? <span className="badge gold">{t('မတိုင်မီ')}</span> : `${Math.round(ratio)}% · ${completed}/${total}`}
                        </div>
                      </div>
                      {!isStudent && !upcoming ? (
                        <div className="progress thin" style={{ margin: '0 0 12px 43px', maxWidth: 'calc(100% - 43px)' }}>
                          <span style={{ width: `${ratio}%` }} />
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
          <div className="detail-stack">
            <Card title={t('စစ်ဆေးအကဲဖြတ်မှု အစီအစဉ်')} sub={t('အစမ်းမေးခွန်း · လက်တွေ့ · စာမေးပွဲ', 'Quizzes · practical · exams')}>
              <div className="lesson-list">
                {base.assessments.map((a) => {
                  const scored = Object.values(a.scores).some((v) => typeof v === 'number');
                  return (
                    <div className="lesson-row" key={a.id}>
                      <span className="lesson-order"><Icon name={scored ? 'check' : 'clipboard'} /></span>
                      <div className="lesson-info">
                        <strong>{an(a)}</strong>
                        <span>{fmtDate(a.date)}</span>
                      </div>
                      <div className="lesson-meta">
                        {a.maxScore} {t('မှတ်')}
                        <br />
                        <span className={`badge ${scored ? 'good' : 'muted'}`}>{scored ? t('အမှတ်ပြီး') : t('မကျင်းပရသေး')}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
            <Card title={`${gradeLabel(grade)} ${t('အတန်းများ')}`} sub={t('တိုးတက်မှု အလိုက် နှိုင်းယှဉ်ချက်', 'Comparison by progress')}>
              <div className="feed">
                {cohort.map((c) => {
                  const m = classMetrics(db, c);
                  const teacher = teacherById(db, c.teacherId);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      className="feed-item"
                      style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left', cursor: 'pointer' }}
                      onClick={() => navigate(`#/classes/${c.id}`)}
                    >
                      <span className="feed-dot"><Icon name="classes" /></span>
                      <div className="feed-body" style={{ flex: 1 }}>
                        <p style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                          <span>{cn(c)}</span>
                          <b style={{ fontSize: '11.5px' }}>{Math.round(m.progress * 100)}%</b>
                        </p>
                        <span>{teacher ? personName(teacher) : ''} · {t(`${m.students} ကျောင်းသား`)}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </Card>
          </div>
        </div>
      ) : (
        <EmptyState title={t('အတန်း မရှိပါ')} />
      )}
    </>
  );
}
