import { useState } from 'react';
import { useI18n } from '../i18n';
import { Icon, LangSwitch } from '../components/ui';

export default function Login({ db, onLogin }) {
  const { t, en } = useI18n();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event, demo) => {
    if (event) event.preventDefault();
    const u = demo ? demo.username : username;
    const p = demo ? demo.password : password;
    if (!u || !p) {
      setError(t('အသုံးပြုသူအမည်နှင့် စကားဝှက် ထည့်ပါ။'));
      return;
    }
    setBusy(true);
    setError('');
    try {
      await onLogin(u, p);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const demoAccounts = [
    { username: 'admin', password: 'admin123', label: t('စီမံခန့်ခွဲသူ'), sub: 'admin / admin123', role: 'Admin' },
    { username: 'khinmyo', password: 'teach123', label: t('ဒေါ်ခင်မျိုးအေး · CS ဌာနမှူး'), sub: 'khinmyo / teach123', role: 'Teacher' },
    { username: 'student1', password: 'student123', label: t('ကျောင်းသား အကောင့် နမူနာ'), sub: 'student1 / student123', role: 'Student' }
  ];

  return (
    <div className="login">
      <section className="login-brand">
        <div className="brand-crest">
          <span className="crest-mark">
            <Icon name="cap" />
          </span>
          <div className="crest-text">
            <strong>{t('မြန်မာ ကျောင်း LMS')}</strong>
            <span>Learning Management · Computer Science</span>
          </div>
        </div>
        <h1>
          {en ? (
            <>
              Every lesson <em>tracked</em>.<br />
              Every step <em>visible</em>.
            </>
          ) : (
            <>
              သင်ယူမှုတိုင်း <em>ခြေရာခံ</em>။<br />
              တိုးတက်မှုတိုင်း <em>မြင်သာ</em>။
            </>
          )}
        </h1>
        <p>{t('ကွန်ပျူတာသိပ္ပံ ဘာသာရပ်အတွက် ကျောင်းသား တိုးတက်မှု၊ ဆရာ စွမ်းဆောင်ရည်နှင့် သင်ကြားမှု မှတ်တမ်းများကို တစ်နေရာတည်းတွင် စောင့်ကြည့်နိုင်သော ကျောင်း စီမံခန့်ခွဲမှုစနစ်။')}</p>
        <div className="login-stats">
          <div className="login-stat">
            <strong>{db.students.length}</strong>
            <span>{t('ကျောင်းသား')}</span>
          </div>
          <div className="login-stat">
            <strong>{db.teachers.length}</strong>
            <span>{t('ဆရာ၊ ဆရာမ')}</span>
          </div>
          <div className="login-stat">
            <strong>{db.classes.length}</strong>
            <span>{t('အတန်းများ')}</span>
          </div>
          <div className="login-stat">
            <strong>{db.subjects.length}</strong>
            <span>{t('ဘာသာရပ်')}</span>
          </div>
        </div>
        <div className="login-foot">
          {en ? db.meta.schoolNameEn : db.meta.schoolNameMm}
          <br />
          {en ? db.meta.schoolNameMm : db.meta.schoolNameEn}
        </div>
      </section>

      <section className="login-panel">
        <div className="login-card">
          <div className="login-lang">
            <LangSwitch />
          </div>
          <div className="brand-crest">
            <span className="crest-mark">
              <Icon name="cap" />
            </span>
            <div className="crest-text">
              <strong style={{ color: 'var(--ink)' }}>{t('မြန်မာ ကျောင်း LMS')}</strong>
              <span style={{ color: 'var(--muted-2)' }}>Computer Science</span>
            </div>
          </div>
          <h2>{t('အကောင့်ဝင်ရောက်ပါ')}</h2>
          <p>{t('ကျောင်းသား၊ ဆရာ၊ ဆရာမ သို့မဟုတ် စီမံခန့်ခွဲသူ အကောင့်ဖြင့် ဝင်ရောက်ပါ။')}</p>
          <form className="login-form" onSubmit={(e) => submit(e)} noValidate>
            <div className="field">
              <label className="mm-label" htmlFor="username">
                {t('အသုံးပြုသူအမည် · Username')}
              </label>
              <input
                className="input"
                id="username"
                name="username"
                autoComplete="username"
                placeholder="admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label className="mm-label" htmlFor="password">
                {t('စကားဝှက် · Password')}
              </label>
              <input
                className="input"
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className={`login-error ${error ? 'show' : ''}`}>{error}</div>
            <button className="btn primary block" type="submit" disabled={busy}>
              <Icon name="logout" /> {t('ဝင်ရောက်ရန်')}
            </button>
          </form>
          <div className="demo-box">
            <h4>{t('Demo အကောင့်များ')}</h4>
            <div className="demo-list">
              {demoAccounts.map((account) => (
                <button
                  key={account.username}
                  type="button"
                  className="demo-btn"
                  disabled={busy}
                  onClick={() => submit(null, account)}
                >
                  <div>
                    <strong>{account.label}</strong>
                    <small>{account.sub}</small>
                  </div>
                  <span className="role-tag">{account.role}</span>
                </button>
              ))}
            </div>
          </div>
          <p className="login-note">
            {t(
              'Demo စနစ်ဖြစ်ပြီး ဒေတာများကို browser တွင်သာ သိမ်းဆည်းထားပါသည်။',
              'This is a demo. Data is stored only in your browser.'
            )}
          </p>
        </div>
      </section>
    </div>
  );
}
