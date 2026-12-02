import { useEffect, useState } from 'react';
import { useI18n } from '../i18n';
import { termProgress } from '../lib/model';
import { Avatar, Icon, LangSwitch } from './ui';

function navItems(user) {
  if (user.role === 'student') {
    return [
      { route: 'me', key: 'ကျွန်ုပ်၏ တိုးတက်မှု', en: 'My Progress', icon: 'target' },
      { route: 'classes', key: 'ကျွန်ုပ်၏ အတန်း', en: 'My Class', icon: 'classes' },
      { route: 'curriculum', key: 'သင်ရိုးညွှန်းတမ်း', en: 'Curriculum', icon: 'book' },
      { route: 'feedback', key: 'အတန်း စစ်ဆေးမှု', en: 'Check-in', icon: 'activity' }
    ];
  }
  const items = [
    { route: 'dashboard', key: 'ဒက်ရှ်ဘုတ်', en: 'Dashboard', icon: 'dashboard' },
    { route: 'students', key: 'ကျောင်းသားများ', en: 'Students', icon: 'students' },
    { route: 'teachers', key: 'ဆရာ၊ ဆရာမများ', en: 'Teachers', icon: 'teachers' },
    { route: 'contacts', key: 'ဆက်သွယ်ရန်', en: 'Contacts', icon: 'phone' },
    { route: 'classes', key: 'အတန်းများ', en: 'Classes', icon: 'classes' },
    { route: 'curriculum', key: 'သင်ရိုးညွှန်းတမ်း', en: 'Curriculum', icon: 'book' },
    { route: 'plans', key: 'သင်ခန်းစာ အစီအစဉ်များ', en: 'Lesson Plans', icon: 'clipboard' },
    { route: 'feedback', key: 'တုံ့ပြန်ချက်', en: 'Feedback', icon: 'activity' },
    { route: 'reports', key: 'အစီရင်ခံစာများ', en: 'Reports', icon: 'chart' }
  ];
  return user.role === 'teacher' ? items.filter((i) => i.route !== 'teachers') : items;
}

export default function Layout({ db, user, route, navigate, logout, onNotify, children }) {
  const { t, personName, role, lang } = useI18n();
  const [navOpen, setNavOpen] = useState(false);
  const tp = termProgress(db);
  const nav = navItems(user);
  const active = (item) => {
    if (item.route === 'classes') return route.name === 'classes';
    return route.name === item.route;
  };

  useEffect(() => {
    document.body.classList.toggle('nav-open', navOpen);
    return () => document.body.classList.remove('nav-open');
  }, [navOpen]);

  let pageTitle = t('ဒက်ရှ်ဘုတ်');
  let crumb = 'Dashboard';
  if (route.name === 'students') {
    pageTitle = route.id ? t('ကျောင်းသား အသေးစိတ်') : t('ကျောင်းသားများ');
    crumb = route.id ? 'Student profile' : 'Students';
  } else if (route.name === 'teachers') {
    pageTitle = route.id ? t('ဆရာ၊ ဆရာမ အသေးစိတ်') : t('ဆရာ၊ ဆရာမများ');
    crumb = route.id ? 'Teacher profile' : 'Teachers';
  } else if (route.name === 'classes') {
    pageTitle = route.id ? t('အတန်း အသေးစိတ်') : t('အတန်းများ');
    crumb = route.id ? 'Class detail' : 'Classes';
  } else if (route.name === 'curriculum') {
    pageTitle = t('သင်ရိုးညွှန်းတမ်း');
    crumb = 'Curriculum';
  } else if (route.name === 'plans') {
    pageTitle = t('သင်ခန်းစာ အစီအစဉ်များ');
    crumb = 'Lesson Plans';
  } else if (route.name === 'contacts') {
    pageTitle = t('ဆက်သွယ်ရန်');
    crumb = 'Contacts';
  } else if (route.name === 'feedback') {
    pageTitle = user.role === 'student' ? t('အတန်း စစ်ဆေးမှု') : t('တုံ့ပြန်ချက်');
    crumb = user.role === 'student' ? 'Check-in' : 'Feedback';
  } else if (route.name === 'reports') {
    pageTitle = t('အစီရင်ခံစာများ');
    crumb = 'Reports';
  } else if (route.name === 'me') {
    pageTitle = t('ကျွန်ုပ်၏ တိုးတက်မှု');
    crumb = 'My Progress';
  }

  const go = (hash) => {
    setNavOpen(false);
    navigate(hash);
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="crest-mark">
            <Icon name="cap" />
          </span>
          <div>
            <strong>{lang === 'en' ? 'Myanmar School LMS' : 'မြန်မာ ကျောင်း LMS'}</strong>
            <span>Computer Science</span>
          </div>
        </div>
        <nav className="nav">
          <div className="nav-section">{t('ပင်မ မီနူး')}</div>
          {nav.map((item) => (
            <button
              key={item.route}
              type="button"
              className={`nav-item ${active(item) ? 'active' : ''}`}
              onClick={() => go(`#/${item.route}`)}
            >
              <Icon name={item.icon} className="nav-icon" />
              <span className="nav-text">
                <strong>{t(item.key)}</strong>
                <small>{item.en}</small>
              </span>
            </button>
          ))}
        </nav>
        <div className="sidebar-term">
          <div className="term-top">
            <span>{t('ပညာသင်နှစ်')}</span>
            <strong>{db.meta.termEn}</strong>
          </div>
          <h5>{db.meta.academicYear}</h5>
          <p>
            {lang === 'en'
              ? `Week ${tp.week} / ${tp.weeks} · ${tp.daysLeft} days left`
              : `အပတ် ${tp.week} / ${tp.weeks} · ရက် ${tp.daysLeft} ကျန်ရှိ`}
          </p>
          <div className="term-bar">
            <span style={{ width: `${tp.pct.toFixed(1)}%` }} />
          </div>
        </div>
        <div className="sidebar-foot">
          <Avatar person={user} size={34} />
          <div>
            <strong>{personName(user)}</strong>
            <span>{role(user)}</span>
          </div>
          <button type="button" className="icon-btn" onClick={logout} title={t('ထွက်ရန် / Sign out')}>
            <Icon name="logout" />
          </button>
        </div>
      </aside>
      <div className="nav-overlay" onClick={() => setNavOpen(false)} />
      <div className="main">
        <header className="topbar">
          <button type="button" className="icon-btn mobile-toggle" onClick={() => setNavOpen(true)} aria-label="Menu">
            <Icon name="menu" />
          </button>
          <div className="topbar-title">
            <div className="breadcrumb">
              <span>{t('ကွန်ပျူတာသိပ္ပံ')}</span>
              <span className="sep">/</span>
              <span>{crumb}</span>
            </div>
            <h2>{pageTitle}</h2>
          </div>
          <div className="topbar-actions">
            <span className="chip">
              <i className="dot" />
              {t(db.meta.term)} · CS
            </span>
            <LangSwitch />
            <button type="button" className="icon-btn" onClick={onNotify} title={t('အသိပေးချက်များ')}>
              <Icon name="bell" />
              <span className="notif-dot" />
            </button>
            <div className="userchip">
              <Avatar person={user} size={34} />
              <div>
                <strong>{personName(user)}</strong>
                <small>{user.role}</small>
              </div>
            </div>
          </div>
        </header>
        <main className="content">{children}</main>
      </div>
    </div>
  );
}
