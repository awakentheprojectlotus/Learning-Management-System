import { useI18n } from '../i18n';
import { Icon, Progress } from './ui';
import { courseTitle, prepStats } from '../lib/plans';

function cleanScript(text) {
  return text.replace(/^Script:\s*/i, '').trim();
}

function isCode(line) {
  return /^(print\(|input\(|for |while |if |elif |else|def |[A-Za-z_][A-Za-z0-9_]*\s*=)/.test(line.trim());
}

export default function PlanDetail({ plan, course, prep, togglePrep }) {
  const { t, en, lang } = useI18n();
  if (!plan || !course) return null;
  const stats = prepStats(plan, prep);
  const checked = (prep[plan.id] && prep[plan.id].items) || {};
  const prepKeys = plan.prep.map((item) => item.text.replace(/\s+/g, ' ').slice(0, 55).toLowerCase());
  const isPrepLine = (line) => {
    const normalized = line.replace(/\s+/g, ' ').trim().toLowerCase();
    return normalized.length > 15 && prepKeys.some((key) => normalized.startsWith(key));
  };

  const toggleAll = () => {
    const target = stats.done !== stats.total;
    plan.prep.forEach((item) => {
      if (Boolean(checked[item.id]) !== target) togglePrep(plan.id, item.id);
    });
  };

  const groups = [];
  plan.segments.forEach((segment) => {
    if (!groups.length || groups[groups.length - 1].session !== segment.session) {
      groups.push({ session: segment.session, segments: [] });
    }
    groups[groups.length - 1].segments.push(segment);
  });

  return (
    <div className="plan-detail">
      <div className="plan-hero" style={{ '--plan-accent': course.accent }}>
        <div className="plan-hero-top">
          <span className="badge gold">{courseTitle(course, lang)}</span>
          <span className="badge muted">{en ? `Week ${plan.week}` : `အပတ် ${plan.week}`}</span>
          <span className="plan-hero-duration">{plan.duration}</span>
        </div>
        <h1>{plan.title}</h1>
        <p className="plan-topic">{plan.topic}</p>
        {plan.mastery ? (
          <div className="plan-mastery">
            <Icon name="target" />
            <span>{plan.mastery}</span>
          </div>
        ) : null}
      </div>

      {!en ? (
        <div className="note" style={{ marginBottom: 16 }}>
          {t(
            'သင်ခန်းစာ အကြောင်းအရာများကို အင်္ဂလိပ်ဘာသာဖြင့် ဖော်ပြထားပါသည်။ အင်တာဖေ့စ်ကိုသာ မြန်မာဘာသာသို့ ပြောင်းထားပါသည်။',
            'Lesson plan content is shown in English. Only the interface follows your language setting.'
          )}
        </div>
      ) : null}

      <div className="plan-grid">
        <div className="detail-stack">
          <section className="card">
            <div className="card-head">
              <div>
                <div className="card-title">{t('သင်ခန်းစာ အချက်အလက်')}</div>
                <div className="card-sub">{t('သင်ကြားမည့် အကြောင်းအရာနှင့် လိုအပ်သော ပစ္စည်းများ', 'What the lesson covers and what you need')}</div>
              </div>
            </div>
            <div className="card-body">
              <div className="plan-info-grid">
                <div className="plan-info-block">
                  <span>{t('အဓိက စကားလုံးများ')}</span>
                  <div className="plan-keywords">
                    {plan.keywords.map((k) => (
                      <span className="plan-keyword" key={k}>{k}</span>
                    ))}
                  </div>
                </div>
                <div className="plan-info-block">
                  <span>{t('လိုအပ်သော ပစ္စည်းများ')}</span>
                  <ul className="plan-materials">
                    {plan.materials.map((m, i) => (
                      <li key={i}>{m}</li>
                    ))}
                  </ul>
                </div>
              </div>
              {plan.notes ? <p className="plan-note">{plan.notes}</p> : null}
            </div>
          </section>

          <section className="card">
            <div className="card-head">
              <div>
                <div className="card-title">{t('သင်ခန်းစာ လမ်းညွှန်')}</div>
                <div className="card-sub">{t('အဆင့်လိုက် သင်ကြားနည်းနှင့် ဆရာ ပြောရန် စာသားများ', 'Step-by-step teaching flow and teacher scripts')}</div>
              </div>
              <span className="badge info">
                {en ? `${plan.segments.length} steps` : `${plan.segments.length} ဆင့်`}
              </span>
            </div>
            <div className="card-body">
              <div className="plan-segments">
                {groups.map((group) => (
                  <div key={group.session || 'all'}>
                    {group.session ? (
                      <div className="plan-session-label">
                        {group.session === 'A' ? 'Session A — Port' : 'Session B — Extend'}
                      </div>
                    ) : null}
                    {group.segments.map((segment) => (
                      <article className="plan-segment" key={segment.id}>
                        <div className="plan-segment-head">
                          <h4>{segment.title.replace(/\s*\(\d+\s*min\)\.?$/i, '')}</h4>
                          {segment.minutes ? <span className="badge gold">{segment.minutes} min</span> : null}
                        </div>
                        {segment.body
                          .filter((line) => !isPrepLine(line))
                          .map((line, i) => (
                            <p className={`plan-line ${isCode(line) ? 'plan-code-line' : ''}`} key={i}>{line}</p>
                          ))}
                        {segment.scripts.map((script, i) => (
                          <div className="plan-script" key={i}>
                            <Icon name="clipboard" />
                            <span>{cleanScript(script)}</span>
                          </div>
                        ))}
                      </article>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className="plan-diff">
            <section className="card">
              <div className="card-head">
                <div>
                  <div className="card-title">{t('ထောက်ပံ့ရန်')}</div>
                  <div className="card-sub">{t('အားနည်းသော ကျောင်းသားများအတွက်', 'For students who need support')}</div>
                </div>
              </div>
              <div className="card-body">
                {plan.support.length ? (
                  <ul className="plan-bullets">
                    {plan.support.map((line, i) => <li key={i}>{line}</li>)}
                  </ul>
                ) : (
                  <p className="sub">{t('ထပ်ဆောင်း မှတ်ချက် မရှိပါ', 'No additional notes')}</p>
                )}
              </div>
            </section>
            <section className="card">
              <div className="card-head">
                <div>
                  <div className="card-title">{t('အဆင့်မြှင့်ရန်')}</div>
                  <div className="card-sub">{t('မြန်သော ကျောင်းသားများအတွက်', 'For students ready for more')}</div>
                </div>
              </div>
              <div className="card-body">
                {plan.extension.length ? (
                  <ul className="plan-bullets">
                    {plan.extension.map((line, i) => <li key={i}>{line}</li>)}
                  </ul>
                ) : (
                  <p className="sub">{t('ထပ်ဆောင်း မှတ်ချက် မရှိပါ', 'No additional notes')}</p>
                )}
              </div>
            </section>
          </div>

          <section className="plan-exit">
            <div className="row" style={{ gap: 8, marginBottom: 6 }}>
              <Icon name="check" />
              <strong>{t('ထွက်ပေါက် လက်မှတ်')}</strong>
            </div>
            <p>{plan.exitTicket || t('ဤအပတ်တွင် ထွက်ပေါက် လက်မှတ် မရှိပါ။', 'No exit ticket for this week.')}</p>
          </section>
        </div>

        <aside className="plan-side">
          <section className="card plan-prep-card">
            <div className="card-head">
              <div>
                <div className="card-title">{t('မတိုင်မီ ပြင်ဆင်ရန်')}</div>
                <div className="card-sub">{t('အတန်းမစမီ ပြီးစီးရန် စာရင်း', 'Complete this list before class')}</div>
              </div>
              <span className={`badge ${stats.done === stats.total ? 'good' : 'watch'}`}>
                {stats.done}/{stats.total}
              </span>
            </div>
            <div className="card-body">
              <Progress value={stats.pct} />
              <div className="prep-checklist">
                {plan.prep.map((item) => {
                  const done = Boolean(checked[item.id]);
                  return (
                    <label className={`prep-item ${done ? 'done' : ''}`} key={item.id}>
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={() => togglePrep(plan.id, item.id)}
                      />
                      <span>{item.text}</span>
                    </label>
                  );
                })}
              </div>
              <button type="button" className="btn ghost sm block mt-2" onClick={toggleAll} disabled={!plan.prep.length}>
                {stats.done === stats.total ? t('အားလုံး ဖျက်ရန်', 'Clear all') : t('အားလုံး ပြီးစီးဟု မှတ်ရန်', 'Mark all complete')}
              </button>
            </div>
          </section>

          <section className="card">
            <div className="card-head">
              <div className="card-title">{t('အစီအစဉ် အချက်အလက်')}</div>
            </div>
            <div className="card-body">
              <div className="info-list">
                <div className="kv"><span>{t('ကြာချိန်')}</span><strong>{plan.duration}</strong></div>
                <div className="kv"><span>{t('အသက်အရွယ်')}</span><strong>{course.ages}</strong></div>
                <div className="kv"><span>{t('သင်ရိုးအဆင့်')}</span><strong>{course.subtitle}</strong></div>
                <div className="kv"><span>{t('အရင်းအမြစ်')}</span><strong style={{ fontFamily: 'var(--font)' }}>{plan.source}</strong></div>
              </div>
              <p className="plan-source mt-2">
                {t('သင်ရိုးမှ ကူးယူဖော်ပြထားပါသည်', 'Extracted from the course pack')}: {course.source}
              </p>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
