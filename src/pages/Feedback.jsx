import { useState } from 'react';
import { useI18n, fmtDate } from '../i18n';
import { Avatar, Card, EmptyState, Icon, Kpi, PageHead, Progress } from '../components/ui';
import { MoodPicker, MoodBreakdown, PacingPicker, RatingScale } from '../components/feedback';
import {
  classInsights,
  lastPastLesson,
  lessonFeedback,
  moodSummary,
  nextLesson,
  planFeedback,
  suggestionSignals,
  understandingSummary
} from '../lib/feedback';
import { scopeClasses, studentById } from '../lib/model';
import { courseById, courseTitle, planForWeek, resolvedTrack, weekForLesson } from '../lib/plans';

export default function Feedback({ db, user, route, navigate, notify, feedback, saveMood, saveUnderstanding, saveTeacherFeedback, tracks }) {
  if (user.role === 'student') {
    return (
      <StudentCheckin
        db={db}
        user={user}
        navigate={navigate}
        notify={notify}
        feedback={feedback}
        saveMood={saveMood}
        saveUnderstanding={saveUnderstanding}
      />
    );
  }
  return (
    <StaffFeedback
      db={db}
      user={user}
      route={route}
      navigate={navigate}
      notify={notify}
      feedback={feedback}
      saveTeacherFeedback={saveTeacherFeedback}
      tracks={tracks}
    />
  );
}

function StudentCheckin({ db, user, navigate, notify, feedback, saveMood, saveUnderstanding }) {
  const { t, cn, personName } = useI18n();
  const cls = scopeClasses(db, user)[0];
  const student = user.studentId ? studentById(db, user.studentId) : null;
  if (!cls || !student) return <EmptyState title={t('အတန်း မတွေ့ပါ', 'Class not found')} />;

  const next = nextLesson(cls, db.meta.today);
  const past = cls.lessons
    .filter((lesson) => lesson.date <= db.meta.today)
    .sort((a, b) => (a.date < b.date ? -1 : 1))
    .slice(-3)
    .reverse();

  return (
    <>
      <PageHead
        eyebrow="Before & after class"
        title={t('အတန်း စစ်ဆေးမှု')}
        sub={t(
          'အတန်း မတိုင်မီ သင့်စိတ်ခံစားချက်နှင့် အတန်း ပြီးနောက် နားလည်မှုကို ဆရာများ သိရှိစေရန် မျှဝေပါ။',
          'Share how you feel before class and how well you understood after class. Your teacher uses this to adjust the next lesson.'
        )}
      />

      <div className="grid cols-2">
        <Card
          title={t('အတန်း မတိုင်မီ', 'Before class')}
          sub={next ? `${cn(cls)} · ${next.titleEn || next.title}` : t('လာမည့် သင်ခန်းစာ မရှိပါ', 'No upcoming lesson')}
        >
          {next ? (
            <MoodCheck
              key={next.id}
              cls={cls}
              lesson={next}
              student={student}
              feedback={feedback}
              saveMood={saveMood}
              notify={notify}
            />
          ) : (
            <p className="sub">{t('လာမည့် သင်ခန်းစာ မရှိသေးပါ။', 'No upcoming lesson yet.')}</p>
          )}
        </Card>

        <Card
          title={t('သင့်တုံ့ပြန်ချက်', 'Your feedback')}
          sub={t('ဆရာများ သင်ခန်းစာ ပြင်ဆင်ရာတွင် အသုံးပြုပါသည်', 'Used by your teacher to prepare the next lesson')}
        >
          <div className="feedback-privacy">
            <Icon name="shield" />
            <p>
              {t(
                'သင့်အမည်ကို ဆရာများသာ မြင်နိုင်ပြီး အခြားကျောင်းသားများ မမြင်နိုင်ပါ။',
                'Only your teacher can see your name with this feedback.'
              )}
            </p>
          </div>
          <div className="feedback-tips">
            <div><b>1</b><span>{t('အတန်း မတိုင်မီ စိတ်ခံစားချက်ကို ရွေးပါ', 'Choose your mood before class')}</span></div>
            <div><b>2</b><span>{t('အတန်း ပြီးနောက် နားလည်မှုကို အမှတ်ပေးပါ', 'Rate your understanding after class')}</span></div>
            <div><b>3</b><span>{t('မှတ်ချက် ရေးရန် မဖြစ်မနေ မဟုတ်ပါ', 'Comments are optional')}</span></div>
          </div>
        </Card>
      </div>

      <section className="card" style={{ marginTop: 16 }}>
        <div className="card-head">
          <div>
            <div className="card-title">{t('အတန်း ပြီးနောက်', 'After class')}</div>
            <div className="card-sub">{t('နောက်ဆုံး အတန်း ၃ ခု၏ နားလည်မှု', 'Understanding from your latest 3 classes')}</div>
          </div>
          <span className="badge info">{past.length} {t('ခု', 'lessons')}</span>
        </div>
        <div className="card-body">
          {past.length ? (
            <div className="checkin-lessons">
              {past.map((lesson) => (
                <UnderstandingCheck
                  key={lesson.id}
                  cls={cls}
                  lesson={lesson}
                  student={student}
                  feedback={feedback}
                  saveUnderstanding={saveUnderstanding}
                  notify={notify}
                />
              ))}
            </div>
          ) : (
            <p className="sub">{t('ပြီးဆုံးသော အတန်း မရှိသေးပါ။', 'No completed classes yet.')}</p>
          )}
        </div>
      </section>
    </>
  );
}

function MoodCheck({ cls, lesson, student, feedback, saveMood, notify }) {
  const { t } = useI18n();
  const existing = lessonFeedback(feedback, cls.id, lesson.id).moods[student.id];
  const [mood, setMood] = useState(existing ? existing.mood : '');
  const [note, setNote] = useState(existing ? existing.note || '' : '');
  const [saved, setSaved] = useState(Boolean(existing));

  const save = () => {
    if (!mood) return;
    saveMood(cls.id, lesson.id, student.id, mood, note);
    setSaved(true);
    notify(t('စိတ်ခံစားချက် မျှဝေပြီး', 'Mood check saved'));
  };

  return (
    <div className="feedback-form">
      <div className="feedback-lesson">
        <span className="feedback-date">{fmtDate(lesson.date)}</span>
        <strong>{lesson.titleEn || lesson.title}</strong>
        <span>{lesson.title}</span>
      </div>
      <div className="feedback-label">{t('ယနေ့ ဘယ်လို ခံစားနေရသလဲ?', 'How are you feeling today?')}</div>
      <MoodPicker
        value={mood}
        onChange={(value) => {
          setMood(value);
          setSaved(false);
        }}
      />
      <textarea
        className="input feedback-note"
        placeholder={t('မှတ်ချက် (မဖြစ်မနေ မဟုတ်)', 'Note (optional)')}
        value={note}
        onChange={(e) => {
          setNote(e.target.value);
          setSaved(false);
        }}
        rows={2}
      />
      <div className="feedback-actions">
        {saved ? <span className="badge good">{t('မျှဝေပြီး', 'Saved')}</span> : null}
        <button type="button" className="btn primary sm" onClick={save} disabled={!mood}>
          {t('မျှဝေရန်', 'Share check-in')}
        </button>
      </div>
    </div>
  );
}

function UnderstandingCheck({ cls, lesson, student, feedback, saveUnderstanding, notify }) {
  const { t } = useI18n();
  const existing = lessonFeedback(feedback, cls.id, lesson.id).understanding[student.id];
  const [rating, setRating] = useState(existing ? existing.rating : 0);
  const [note, setNote] = useState(existing ? existing.note || '' : '');
  const [saved, setSaved] = useState(Boolean(existing));

  const save = () => {
    if (!rating) return;
    saveUnderstanding(cls.id, lesson.id, student.id, rating, note);
    setSaved(true);
    notify(t('နားလည်မှု အမှတ်ပေးပြီး', 'Understanding saved'));
  };

  return (
    <div className="checkin-lesson">
      <div className="checkin-lesson-head">
        <div>
          <strong>{lesson.titleEn || lesson.title}</strong>
          <span>{fmtDate(lesson.date)} · {lesson.title}</span>
        </div>
        {saved ? <span className="badge good">{t('မှတ်တမ်းတင်ပြီး', 'Saved')}</span> : null}
      </div>
      <div className="feedback-label">{t('ဒီအတန်းကို ဘယ်လောက် နားလည်ခဲ့သလဲ?', 'How well did you understand this class?')}</div>
      <RatingScale
        value={rating}
        onChange={(value) => {
          setRating(value);
          setSaved(false);
        }}
      />
      <textarea
        className="input feedback-note"
        placeholder={t('ဘာကို ထပ်ရှင်းပြစေချင်သလဲ? (မဖြစ်မနေ မဟုတ်)', 'What should be explained again? (optional)')}
        value={note}
        onChange={(e) => {
          setNote(e.target.value);
          setSaved(false);
        }}
        rows={2}
      />
      <div className="feedback-actions">
        <button type="button" className="btn primary sm" onClick={save} disabled={!rating}>
          {t('အမှတ်ပေးရန်', 'Save rating')}
        </button>
      </div>
    </div>
  );
}

function StaffFeedback({ db, user, route, navigate, notify, feedback, saveTeacherFeedback, tracks }) {
  const { t, en, lang, cn, personName } = useI18n();
  const classes = scopeClasses(db, user);
  const cls = classes.find((c) => c.id === route.id) || classes[0];
  if (!cls) return <EmptyState title={t('အတန်း မရှိပါ', 'No classes')} />;

  const next = nextLesson(cls, db.meta.today);
  const last = lastPastLesson(cls, db.meta.today);
  const nextMood = next ? moodSummary(feedback, cls, next.id) : null;
  const lastMood = last ? moodSummary(feedback, cls, last.id) : { counts: { ready: 0, okay: 0, tired: 0, anxious: 0, sad: 0 }, count: 0 };
  const lastUnderstanding = last ? understandingSummary(feedback, cls, last.id) : null;
  const insights = classInsights(db, cls, feedback);
  const signals = suggestionSignals(insights, lastMood);
  const track = resolvedTrack(cls, tracks);
  const nextPlan = next ? planForWeek(track, weekForLesson(next)) : null;
  const course = courseById(track);

  const classSelect = (
    <select className="select" value={cls.id} onChange={(e) => navigate(`#/feedback/${e.target.value}`)}>
      {classes.map((c) => (
        <option key={c.id} value={c.id}>{cn(c)}</option>
      ))}
    </select>
  );

  return (
    <>
      <PageHead
        eyebrow="Feedback loop · curriculum review"
        title={t('တုံ့ပြန်ချက်')}
        sub={t(
          'ကျောင်းသားများ၏ အတန်းမတိုင်မီ စိတ်ခံစားချက်၊ အတန်းပြီးနောက် နားလည်မှုနှင့် သင်ခန်းစာ အစီအစဉ် အကဲဖြတ်ချက်များကို စုစည်းကြည့်ရှုပါ။',
          'See student mood before class, understanding after class, and your plan checks — then adjust the curriculum.'
        )}
        actions={
          <>
            {classSelect}
            {track ? (
              <button type="button" className="btn ghost" onClick={() => navigate(`#/plans/${track}/1`)}>
                <Icon name="clipboard" /> {t('သင်ခန်းစာ အစီအစဉ်များ', 'Lesson plans')}
              </button>
            ) : null}
          </>
        }
      />

      <div className="grid cols-2">
        <Card
          title={t('နောက် သင်ခန်းစာ အစီအစဉ် အကဲဖြတ်ချက်', 'Next lesson plan check')}
          sub={next ? `${cn(cls)} · ${fmtDate(next.date)}` : t('လာမည့် သင်ခန်းစာ မရှိပါ', 'No upcoming lesson')}
          action={nextPlan ? <span className="badge gold">{t('အပတ်', 'Week')} {nextPlan.week}</span> : null}
        >
          {next ? (
            <PlanCheck
              key={next.id}
              cls={cls}
              lesson={next}
              plan={nextPlan}
              course={course}
              mood={nextMood}
              existing={planFeedback(feedback, cls.id, next.id)}
              saveTeacherFeedback={saveTeacherFeedback}
              notify={notify}
              navigate={navigate}
            />
          ) : (
            <p className="sub">{t('လာမည့် သင်ခန်းစာ မရှိသေးပါ။', 'No upcoming lesson yet.')}</p>
          )}
        </Card>

        <Card
          title={t('ယခင်အတန်း အခြေအနေ', 'Last class pulse')}
          sub={last ? `${fmtDate(last.date)} · ${last.titleEn || last.title}` : t('အတန်း မရှိသေးပါ', 'No class yet')}
        >
          {last && lastUnderstanding ? (
            <Pulse
              db={db}
              cls={cls}
              understanding={lastUnderstanding}
              mood={lastMood}
            />
          ) : (
            <p className="sub">{t('အကဲဖြတ်ချက် မရှိသေးပါ။', 'No feedback yet.')}</p>
          )}
        </Card>
      </div>

      <section className="card" style={{ marginTop: 16 }}>
        <div className="card-head">
          <div>
            <div className="card-title">{t('သင်ရိုး ပြုပြင်ရန် အချက်ပြမှုများ', 'Curriculum adjustment signals')}</div>
            <div className="card-sub">
              {t('နားလည်မှု၊ အစီအစဉ် အကဲဖြတ်ချက်နှင့် စိတ်ခံစားချက်များမှ အလိုအလျောက် ထုတ်ပေးထားသည်', 'Generated from understanding, plan checks and mood data')}
            </div>
          </div>
          <span className="badge muted">{insights.length} {t('အတန်း', 'lessons')}</span>
        </div>
        <div className="card-body">
          <div className="signal-list">
            {signals.map((signal) => (
              <div className={`signal ${signal.tone}`} key={signal.key}>
                <Icon name={signal.tone === 'good' ? 'shield' : 'alert'} />
                <div>
                  <strong>{signalTitle(signal, t, en)}</strong>
                  <span>{signalDetail(signal, t, en)}</span>
                </div>
                {signal.count ? <b>{signal.count}</b> : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="card" style={{ marginTop: 16 }}>
        <div className="card-head">
          <div>
            <div className="card-title">{t('သင်ခန်းစာ တုံ့ပြန်ချက် မှတ်တမ်း', 'Lesson feedback log')}</div>
            <div className="card-sub">{t('နောက်ဆုံး သင်ကြားခဲ့သော သင်ခန်းစာများ', 'Recently taught lessons')}</div>
          </div>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>{t('ရက်စွဲ', 'Date')}</th>
                <th>{t('သင်ခန်းစာ')}</th>
                <th>{t('နားလည်မှု', 'Understanding')}</th>
                <th>{t('တုံ့ပြန်သူ', 'Responses')}</th>
                <th>{t('အစီအစဉ် အကဲဖြတ်', 'Plan check')}</th>
                <th>{t('အရှိန်', 'Pacing')}</th>
                <th>{t('အခြေအနေ')}</th>
              </tr>
            </thead>
            <tbody>
              {insights.length ? (
                insights.map((row) => {
                  const review = (row.avg != null && row.avg < 3.5) || (row.planRating != null && row.planRating < 3.5);
                  return (
                    <tr key={row.date + row.lesson.id}>
                      <td className="num" style={{ whiteSpace: 'nowrap' }}>{fmtDate(row.date)}</td>
                      <td>
                        <div className="cu-name" style={{ maxWidth: 240 }}>{row.lesson.titleEn || row.lesson.title}</div>
                        <div className="cu-sub">{row.lesson.title}</div>
                      </td>
                      <td>
                        {row.avg != null ? (
                          <div className="feedback-score">
                            <b>{row.avg.toFixed(1)}</b><span>/ 5</span>
                            <Progress value={(row.avg / 5) * 100} thin />
                          </div>
                        ) : '—'}
                      </td>
                      <td className="num">{row.count}/{row.total}</td>
                      <td className="num">{row.planRating ? `${row.planRating} / 5` : '—'}</td>
                      <td>{row.pacing ? pacingLabel(row.pacing, t) : '—'}</td>
                      <td>
                        {review ? <span className="badge risk">{t('ပြန်လည်သုံးသပ်ရန်', 'Review')}</span> : <span className="badge good">{t('ကောင်းမွန်', 'OK')}</span>}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr><td colSpan="7"><div className="sub">{t('တုံ့ပြန်ချက် မရှိသေးပါ။', 'No feedback yet.')}</div></td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function PlanCheck({ cls, lesson, plan, course, mood, existing, saveTeacherFeedback, notify, navigate }) {
  const { t, lang } = useI18n();
  const [rating, setRating] = useState(existing.planRating || 0);
  const [pacing, setPacing] = useState(existing.pacing || '');
  const [engagement, setEngagement] = useState(existing.engagement || 0);
  const [note, setNote] = useState(existing.note || '');
  const [saved, setSaved] = useState(Boolean(existing.planRating));

  const save = () => {
    if (!rating) return;
    saveTeacherFeedback(cls.id, lesson.id, {
      planRating: rating,
      pacing,
      engagement,
      note
    });
    setSaved(true);
    notify(t('သင်ခန်းစာ အစီအစဉ် အကဲဖြတ်ချက် သိမ်းဆည်းပြီး', 'Plan check saved'));
  };

  const planLabels = [
    t('မသင့်တော်ပါ', 'Not right'),
    t('အနည်းငယ်', 'A little'),
    t('အလယ်အလတ်', 'Fair'),
    t('ကောင်း', 'Good'),
    t('အလွန်ကောင်း', 'Excellent')
  ];
  const engagementLabels = [
    t('အလွန်နည်း', 'Very low'),
    t('နည်း', 'Low'),
    t('အလယ်အလတ်', 'Fair'),
    t('ကောင်း', 'Good'),
    t('အလွန်ကောင်း', 'Excellent')
  ];

  return (
    <div className="feedback-form">
      <div className="feedback-lesson">
        <span className="feedback-date">{fmtDate(lesson.date)}</span>
        <strong>{plan ? plan.title : lesson.titleEn || lesson.title}</strong>
        <span>{plan && course ? `${courseTitle(course, lang)} · ${t('အပတ်', 'Week')} ${plan.week}` : lesson.title}</span>
      </div>
      {plan ? (
        <button type="button" className="link-more" onClick={() => navigate(`#/plans/${course.id}/${plan.week}`)}>
          <Icon name="clipboard" /> {t('သင်ခန်းစာ အစီအစဉ် ကြည့်ရန်', 'Open lesson plan')}
        </button>
      ) : null}

      <div className="feedback-block">
        <div className="feedback-label">{t('ဤသင်ခန်းစာ အစီအစဉ်သည် အတန်းအတွက် သင့်တော်ပါသလား?', 'Was this plan right for the class?')}</div>
        <RatingScale
          value={rating}
          onChange={(value) => {
            setRating(value);
            setSaved(false);
          }}
          labels={planLabels}
        />
      </div>

      <div className="feedback-block">
        <div className="feedback-label">{t('သင်ကြားမှု အရှိန်', 'Pacing')}</div>
        <PacingPicker value={pacing} onChange={(value) => { setPacing(value); setSaved(false); }} />
      </div>

      <div className="feedback-block">
        <div className="feedback-label">{t('ကျောင်းသား ပါဝင်မှု', 'Student engagement')}</div>
        <RatingScale
          value={engagement}
          onChange={(value) => {
            setEngagement(value);
            setSaved(false);
          }}
          labels={engagementLabels}
          tone="blue"
        />
      </div>

      <textarea
        className="input feedback-note"
        placeholder={t('ဘာကို ပြောင်းလဲသင့်သလဲ? (မဖြစ်မနေ မဟုတ်)', 'What should change next time? (optional)')}
        value={note}
        onChange={(e) => {
          setNote(e.target.value);
          setSaved(false);
        }}
        rows={2}
      />

      <div className="feedback-actions">
        {saved ? <span className="badge good">{t('မှတ်တမ်းတင်ပြီး', 'Saved')}</span> : null}
        <button type="button" className="btn primary sm" onClick={save} disabled={!rating}>
          {t('အကဲဖြတ်ချက် သိမ်းရန်', 'Save plan check')}
        </button>
      </div>

      {mood && mood.count ? (
        <div className="plan-mood">
          <div className="feedback-label">{t('အတန်း မတိုင်မီ စိတ်ခံစားချက်', 'Student mood before class')} · {mood.count}/{mood.total}</div>
          <MoodBreakdown summary={mood} />
        </div>
      ) : null}
    </div>
  );
}

function Pulse({ db, cls, understanding, mood }) {
  const { t, personName } = useI18n();
  return (
    <div className="feedback-form">
      <div className="pulse-stats">
        <div className="pulse-stat">
          <strong>{understanding.avg != null ? understanding.avg.toFixed(1) : '—'}<small>/5</small></strong>
          <span>{t('ပျမ်းမျှ နားလည်မှု', 'Average understanding')}</span>
        </div>
        <div className="pulse-stat">
          <strong>{understanding.count}<small>/{understanding.total}</small></strong>
          <span>{t('တုံ့ပြန်သူ', 'Responses')}</span>
        </div>
        <div className="pulse-stat">
          <strong>{mood.count}<small>/{mood.total}</small></strong>
          <span>{t('စိတ်ခံစားချက် မျှဝေသူ', 'Mood check-ins')}</span>
        </div>
      </div>

      <div className="feedback-block">
        <div className="feedback-label">{t('နားလည်မှု ဖြန့်ဝေမှု', 'Understanding distribution')}</div>
        <div className="understanding-bars">
          {[1, 2, 3, 4, 5].map((n) => {
            const count = understanding.distribution[n - 1] || 0;
            const pct = understanding.count ? (count / understanding.count) * 100 : 0;
            return (
              <div className="understanding-bar" key={n}>
                <span>{n}</span>
                <div className="progress thin"><span style={{ width: `${pct}%` }} /></div>
                <b>{count}</b>
              </div>
            );
          })}
        </div>
      </div>

      <div className="feedback-block">
        <div className="feedback-label">{t('စိတ်ခံစားချက်', 'Mood')}</div>
        <MoodBreakdown summary={mood} />
      </div>

      <div className="feedback-block">
        <div className="feedback-label">{t('ကျောင်းသား မှတ်ချက်များ', 'Student comments')}</div>
        {understanding.comments.length ? (
          <div className="feedback-comments">
            {understanding.comments.slice(0, 5).map((comment) => {
              const student = studentById(db, comment.studentId);
              return (
                <div className="feedback-comment" key={comment.studentId}>
                  <Avatar person={student} size={28} />
                  <div>
                    <div className="feedback-comment-head">
                      <strong>{student ? personName(student) : comment.studentId}</strong>
                      <span className="badge muted">{comment.rating}/5</span>
                    </div>
                    <p>{comment.note || t('မှတ်ချက် မရှိပါ', 'No comment')}</p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="sub">{t('မှတ်ချက် မရှိသေးပါ။', 'No comments yet.')}</p>
        )}
      </div>
    </div>
  );
}

function pacingLabel(key, t) {
  if (key === 'slow') return t('နှေးသည်', 'Too slow');
  if (key === 'fast') return t('မြန်သည်', 'Too fast');
  return t('သင့်တော်သည်', 'Right');
}

function signalTitle(signal, t, en) {
  const map = {
    understanding: [t('နားလည်မှု နိမ့်သော သင်ခန်းစာများ', 'Low understanding'), t('နားလည်မှု နိမ့်သော သင်ခန်းစာများ', 'Low understanding')],
    plan: [t('ပြန်လည်ပြင်ဆင်ရန် အစီအစဉ်များ', 'Plans to revise'), t('ပြန်လည်ပြင်ဆင်ရန် အစီအစဉ်များ', 'Plans to revise')],
    fast: [t('အရှိန်မြန်လွန်းသော သင်ခန်းစာများ', 'Pacing too fast'), t('အရှိန်မြန်လွန်းသော သင်ခန်းစာများ', 'Pacing too fast')],
    slow: [t('အရှိန်နှေးလွန်းသော သင်ခန်းစာများ', 'Pacing too slow'), t('အရှိန်နှေးလွန်းသော သင်ခန်းစာများ', 'Pacing too slow')],
    mood: [t('စိတ်ပင်ပန်း / စိတ်ပူနေသော ကျောင်းသားများ', 'Students tired or anxious'), t('စိတ်ပင်ပန်း / စိတ်ပူနေသော ကျောင်းသားများ', 'Students tired or anxious')],
    response: [t('တုံ့ပြန်မှု နည်းသော သင်ခန်းစာများ', 'Low response lessons'), t('တုံ့ပြန်မှု နည်းသော သင်ခန်းစာများ', 'Low response lessons')],
    steady: [t('အခြေအနေ တည်ငြိမ်နေသည်', 'Feedback is steady'), t('အခြေအနေ တည်ငြိမ်နေသည်', 'Feedback is steady')]
  };
  const entry = map[signal.key] || map.steady;
  return entry[en ? 1 : 0];
}

function signalDetail(signal, t, en) {
  const lessons = signal.lessons && signal.lessons.length
    ? signal.lessons.map((row) => row.lesson.titleEn || row.lesson.title).join(', ')
    : '';
  if (signal.key === 'understanding') {
    return en
      ? `${signal.count} lesson${signal.count === 1 ? '' : 's'} averaged below 3.5/5. Re-teach or add examples. ${lessons}`
      : `သင်ခန်းစာ ${signal.count} ခုတွင် ပျမ်းမျှ ၃.၅/၅ အောက် ရှိသည်။ ပြန်လည်သင်ကြားပါ သို့မဟုတ် ဥပမာ ထပ်ထည့်ပါ။ ${lessons}`;
  }
  if (signal.key === 'plan') {
    return en
      ? `${signal.count} plan${signal.count === 1 ? '' : 's'} rated below 3.5/5. Revise the flow or timing. ${lessons}`
      : `အစီအစဉ် ${signal.count} ခုကို ၃.၅/၅ အောက် အကဲဖြတ်ထားသည်။ လုပ်ငန်းစဉ် သို့မဟုတ် အချိန်ကို ပြင်ပါ။ ${lessons}`;
  }
  if (signal.key === 'fast') {
    return en
      ? `${signal.count} lesson${signal.count === 1 ? '' : 's'} felt too fast. Add a practice block or split the task.`
      : `သင်ခန်းစာ ${signal.count} ခုကို အရှိန်မြန်လွန်းသည်ဟု ခံစားရသည်။ လေ့ကျင့်ချိန် ထပ်ထည့်ပါ သို့မဟုတ် လုပ်ငန်းကို ခွဲပါ။`;
  }
  if (signal.key === 'slow') {
    return en
      ? `${signal.count} lesson${signal.count === 1 ? '' : 's'} felt too slow. Tighten the warm-up or shorten the demo.`
      : `သင်ခန်းစာ ${signal.count} ခုကို အရှိန်နှေးလွန်းသည်ဟု ခံစားရသည်။ အပူပိုင်း အချိန်ကို လျှော့ပါ။`;
  }
  if (signal.key === 'mood') {
    return en
      ? `${signal.count} students arrived tired or anxious. Start with a short check-in or a lighter warm-up.`
      : `ကျောင်းသား ${signal.count} ဦး ပင်ပန်း သို့မဟုတ် စိတ်ပူနေသည်။ အတန်း စတင်ချိန်တွင် အနားပေးပါ။`;
  }
  if (signal.key === 'response') {
    return en
      ? `Low response in ${signal.count} lesson${signal.count === 1 ? '' : 's'}. Ask students to submit before leaving.`
      : `သင်ခန်းစာ ${signal.count} ခုတွင် တုံ့ပြန်မှု နည်းသည်။ အတန်း မပြီးမီ တုံ့ပြန်ချက် တောင်းပါ။`;
  }
  return en
    ? 'No major adjustment signals. Keep the current plan and continue collecting feedback.'
    : 'ပြုပြင်ရန် အချက်ပြ များများ မရှိပါ။ လက်ရှိ အစီအစဉ်ကို ဆက်လုပ်ပါ။';
}
