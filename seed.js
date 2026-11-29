'use strict';

const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

function xmur3(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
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

function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function rng(seed) {
  return mulberry32(xmur3(seed)());
}

function iso(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function addDays(date, n) {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

const STUDENT_NAMES = [
  ['ခင်သီတာထွန်း', 'Khin Thida Htun', 'female'],
  ['မင်းခန့်', 'Min Khant', 'male'],
  ['နန္ဒာလင်း', 'Nandar Lin', 'female'],
  ['သီဟအောင်', 'Thiha Aung', 'male'],
  ['သီရိသန္တာ', 'Thiri Thandar', 'female'],
  ['စည်သူဝင်း', 'Sithu Win', 'male'],
  ['ရွှေရည်ဝင်း', 'Shwe Yee Win', 'female'],
  ['ကျော်ဇေယျာ', 'Kyaw Zeyar', 'male'],
  ['အိအိခိုင်', 'Ei Ei Khaing', 'female'],
  ['နေမင်းထက်', 'Nay Min Htet', 'male'],
  ['ဆုမြတ်နိုး', 'Su Myat Noe', 'female'],
  ['အောင်မြတ်', 'Aung Myat', 'male'],
  ['ဝတ်ရည်ထက်', 'Wut Yee Htet', 'female'],
  ['ဇော်နိုင်ထွန်း', 'Zaw Naing Tun', 'male'],
  ['သက်နှင်းစု', 'Thet Hnin Su', 'female'],
  ['မျိုးမင်းထူး', 'Myo Min Htoo', 'male'],
  ['ပန်းဖြေဖြေ', 'Pan Phyae Phyae', 'female'],
  ['ရန်နိုင်ဦး', 'Yan Naing Oo', 'male'],
  ['မေသက်ခိုင်', 'May Thet Khaing', 'female'],
  ['ထက်မြက်အောင်', 'Htet Myat Aung', 'male'],
  ['ချမ်းသာစံ', 'Chan Thar San', 'female'],
  ['ပိုင်စိုးအောင်', 'Paing Soe Aung', 'male'],
  ['ရည်မွန်', 'Yee Mon', 'female'],
  ['ရဲထွန်းနိုင်', 'Ye Tun Naing', 'male'],
  ['နှင်းနွယ်', 'Hnin Nwe', 'female'],
  ['စိုးမင်းထွေး', 'Soe Min Htway', 'male'],
  ['ဇာဏီထွဋ်', 'Zar Ni Htut', 'female'],
  ['ကောင်းထက်ခန့်', 'Kaung Htet Khant', 'male'],
  ['သက်ကြည်ဖြူ', 'Thet Kyi Phyu', 'female'],
  ['ဝေဖြိုးဟိန်း', 'Wai Phyoe Hein', 'male'],
  ['အောင်သီရိ', 'Aung Thiri', 'female'],
  ['သက်နောင်', 'Thet Naung', 'male'],
  ['မိုးနံ့သာ', 'Moe Nant Thar', 'female'],
  ['ဇင်မင်းထိုက်', 'Zin Min Thike', 'male'],
  ['ထက်ထက်အောင်', 'Htet Htet Aung', 'female'],
  ['နိုင်လင်းအောင်', 'Naing Lin Aung', 'male'],
  ['ဖြူစင်မြတ်', 'Phyu Sin Myat', 'female'],
  ['သက်လွင်ဦး', 'Thet Lwin Oo', 'male'],
  ['ခိုင်စန္ဒာ', 'Khaing Sandar', 'female'],
  ['ဝဏ္ဏကျော်ထင်', 'Wunna Kyaw Htin', 'male'],
  ['ရွှေစန္ဒီ', 'Shwe Sandi', 'female']
];

const TEACHERS = [
  {
    id: 't-01',
    name: 'ဒေါ်ခင်မျိုးအေး',
    nameEn: 'Daw Khin Myo Aye',
    username: 'khinmyo',
    designation: 'ဌာနမှူး (Computer Science)',
    designationEn: 'Head of Department, Computer Science',
    qualification: 'M.C.Sc (Yangon)',
    joined: '2015-06-01',
    quality: 0.93,
    rating: 4.9,
    feedbackCount: 64,
    phone: '09-770-112-334',
    email: 'khin.myo.a@myschool.edu.mm'
  },
  {
    id: 't-02',
    name: 'ဦးအောင်ကိုလတ်',
    nameEn: 'U Aung Ko Latt',
    username: 'aungko',
    designation: 'ဆရာ (Computer Science)',
    designationEn: 'Computer Science Teacher',
    qualification: 'B.C.Sc (Mandalay)',
    joined: '2018-06-01',
    quality: 0.86,
    rating: 4.6,
    feedbackCount: 41,
    phone: '09-771-205-118',
    email: 'aung.ko.l@myschool.edu.mm'
  },
  {
    id: 't-03',
    name: 'ဒေါ်စုမွန်ထက်',
    nameEn: 'Daw Su Mon Htet',
    username: 'sumon',
    designation: 'ဆရာမ (Computer Science)',
    designationEn: 'Computer Science Teacher',
    qualification: 'B.C.Sc (Hons), Yangon',
    joined: '2019-06-01',
    quality: 0.9,
    rating: 4.8,
    feedbackCount: 52,
    phone: '09-772-330-441',
    email: 'su.mon.h@myschool.edu.mm'
  },
  {
    id: 't-04',
    name: 'ဦးဇော်မင်းထွန်း',
    nameEn: 'U Zaw Min Tun',
    username: 'zawmin',
    designation: 'ဆရာ (Computer Science & ICT)',
    designationEn: 'Computer Science & ICT Teacher',
    qualification: 'B.E (IT), YTU',
    joined: '2017-06-01',
    quality: 0.82,
    rating: 4.4,
    feedbackCount: 37,
    phone: '09-773-118-902',
    email: 'zaw.min.t@myschool.edu.mm'
  },
  {
    id: 't-05',
    name: 'ဒေါ်သီရိအောင်',
    nameEn: 'Daw Thiri Aung',
    username: 'thiriaung',
    designation: 'ဆရာမ (Computer Science)',
    designationEn: 'Computer Science Teacher',
    qualification: 'B.C.Sc, Dip. Ed',
    joined: '2021-06-01',
    quality: 0.88,
    rating: 4.6,
    feedbackCount: 29,
    phone: '09-775-640-217',
    email: 'thiri.a@myschool.edu.mm'
  }
];

const CLASS_DEFS = [
  { id: 'c-9a', grade: 9, section: 'A', teacherId: 't-01', room: 'Computer Lab 1', time: ['08:00', '09:30'] },
  { id: 'c-9b', grade: 9, section: 'B', teacherId: 't-02', room: 'Computer Lab 1', time: ['10:00', '11:30'] },
  { id: 'c-10a', grade: 10, section: 'A', teacherId: 't-03', room: 'Computer Lab 2', time: ['13:00', '14:30'] },
  { id: 'c-10b', grade: 10, section: 'B', teacherId: 't-04', room: 'Computer Lab 2', time: ['15:00', '16:30'] },
  { id: 'c-11a', grade: 11, section: 'A', teacherId: 't-05', room: 'Computer Lab 3', time: ['16:30', '18:00'] }
];

const GRADE_MM = { 9: 'နဝမတန်း', 10: 'ဒသမတန်း', 11: 'ဧကာဒသမတန်း' };
const SECTION_MM = { A: 'က', B: 'ခ', C: 'ဂ', D: 'ဃ' };

const CURRICULUM = {
  9: [
    ['ကွန်ပျူတာ၏ အခြေခံသဘောတရား', 'Computer Fundamentals'],
    ['ဟာ့ဒ်ဝဲနှင့် ဆော့ဖ်ဝဲ', 'Hardware & Software'],
    ['လည်ပတ်မှုစနစ် (Operating System)', 'Operating Systems'],
    ['ကိန်းစနစ်များ — ဒွိစိန်းစနစ်', 'Number Systems – Binary'],
    ['ဒွိစိန်းနှင့် ဒသမစိန်း ပြောင်းလဲခြင်း', 'Binary & Decimal Conversion'],
    ['စာစီစာရိုက်ခြင်း', 'Word Processing'],
    ['စာမေးပွဲကြားကာလ ပြန်လည်သုံးသပ်ခြင်း', 'Revision & Quiz Preparation'],
    ['စာရင်းဇယား (Spreadsheet) အခြေခံ', 'Spreadsheet Basics'],
    ['အင်တာနက်နှင့် အီးမေးလ်', 'Internet & Email'],
    ['ဆိုက်ဘာလုံခြုံရေး', 'Cyber Safety'],
    ['အယ်လဂိုရစ်သမ်နှင့် ဖလိုချာ့ခ်', 'Algorithms & Flowcharts'],
    ['Python အခြေခံ', 'Python Basics'],
    ['ကွန်ပျူတာ လက်တွေ့ ပရောဂျက်', 'Practical Project'],
    ['နှစ်ဆုံးပြန်လည်သုံးသပ်ခြင်း', 'Final Revision']
  ],
  10: [
    ['Python ပြန်လည်သုံးသပ်ခြင်း', 'Python Review'],
    ['ကိန်းရှင် (Variables) နှင့် ဒေတာအမျိုးအစားများ', 'Variables & Data Types'],
    ['သွင်းအားစုနှင့် ထုတ်အား', 'Input & Output'],
    ['အခြေအနေစစ်ဆေးခြင်း', 'Conditional Statements'],
    ['ကွင်းများ (Loops)', 'Loops'],
    ['ဖန်ရှင်များ (Functions)', 'Functions'],
    ['စာမေးပွဲကြားကာလ ပြန်လည်သုံးသပ်ခြင်း', 'Revision & Quiz Preparation'],
    ['အခင်းများ (Arrays / Lists)', 'Arrays & Lists'],
    ['ဒေတာဘေ့စ် အခြေခံ', 'Database Basics'],
    ['SQL အခြေခံ', 'SQL Basics'],
    ['ကွန်ပျူတာ ကွန်ရက်', 'Computer Networks'],
    ['HTML နှင့် CSS', 'HTML & CSS'],
    ['ဝဘ်စာမျက်နှာ ပရောဂျက်', 'Web Page Project'],
    ['နှစ်ဆုံးပြန်လည်သုံးသပ်ခြင်း', 'Final Revision']
  ],
  11: [
    ['အဆင့်မြင့် Python', 'Advanced Python'],
    ['အရာဝတ္ထု ဦးတည် ပရိုဂရမ်ရေးခြင်း (OOP)', 'Object-Oriented Programming'],
    ['ဒေတာဖွဲ့စည်းပုံများ', 'Data Structures'],
    ['အယ်လဂိုရစ်သမ်နှင့် ရှုပ်ထွေးမှု', 'Algorithms & Complexity'],
    ['ဒေတာဘေ့စ် စီမံခန့်ခွဲမှုစနစ်', 'Database Management Systems'],
    ['ကွန်ရက်နှင့် ပရိုတိုကောများ', 'Networks & Protocols'],
    ['ဝဘ် ဖွံ့ဖြိုးတည်ဆောက်ခြင်း', 'Web Development'],
    ['JavaScript အခြေခံ', 'JavaScript Basics'],
    ['ဆိုက်ဘာ လုံခြုံရေး', 'Cybersecurity'],
    ['AI နှင့် စက်သင်ယူမှု အခြေခံ', 'AI & Machine Learning Basics'],
    ['Cloud Computing', 'Cloud Computing'],
    ['ဆော့ဖ်ဝဲ ဖွံ့ဖြိုးရေး လုပ်ငန်းစဉ်', 'Software Development Life Cycle'],
    ['နိဂုံးချုပ် ပရောဂျက်', 'Capstone Project'],
    ['နှစ်ဆုံးပြန်လည်သုံးသပ်ခြင်း', 'Final Revision']
  ]
};

const ASSESSMENT_DEFS = [
  { id: 'a1', title: 'ပထမ အစမ်းမေးခွန်း', titleEn: 'Quiz 1', offset: 4, maxScore: 20, type: 'quiz' },
  { id: 'a2', title: 'ဒုတိယ အစမ်းမေးခွန်း', titleEn: 'Quiz 2', offset: 18, maxScore: 20, type: 'quiz' },
  { id: 'a3', title: 'လက်တွေ့ စမ်းသပ်မှု', titleEn: 'Practical Test', offset: 25, maxScore: 30, type: 'practical' },
  { id: 'a4', title: 'နှစ်ဝက်စာမေးပွဲ', titleEn: 'Mid-term Examination', offset: 32, maxScore: 50, type: 'exam' },
  { id: 'a5', title: 'ပရောဂျက် အကဲဖြတ်ခြင်း', titleEn: 'Project Assessment', offset: 46, maxScore: 40, type: 'project' }
];

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z\s]/g, '')
    .trim()
    .replace(/\s+/g, '.');
}

function makePhone(r) {
  const d = (n) => String(Math.floor(r() * Math.pow(10, n))).padStart(n, '0');
  return `09-${d(3)}-${d(3)}-${d(3)}`;
}

function buildDb() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayIso = iso(today);
  const monday = addDays(today, -((today.getDay() + 6) % 7));
  const termStart = addDays(monday, -28);
  const year = today.getFullYear();
  const academicYearStart = today.getMonth() + 1 >= 6 ? year : year - 1;
  const academicYear = `${academicYearStart}–${academicYearStart + 1}`;
  const isSecondTerm = today.getMonth() + 1 >= 10;
  const lessonDates = [];
  for (let i = 0; i < 14; i++) {
    lessonDates.push(addDays(termStart, Math.floor(i / 2) * 7 + (i % 2) * 3));
  }

  const subjects = [
    { id: 'english', name: 'English', nameMm: 'အင်္ဂလိပ်စာ', code: 'EN', color: '#4c7fbf', active: false },
    { id: 'math', name: 'Mathematics', nameMm: 'သင်္ချာ', code: 'MA', color: '#b46b52', active: false },
    { id: 'science', name: 'Science', nameMm: 'သိပ္ပံ', code: 'SC', color: '#6b8f4e', active: false },
    { id: 'cs', name: 'Computer Science', nameMm: 'ကွန်ပျူတာသိပ္ပံ', code: 'CS', color: '#146b4a', active: true },
    { id: 'ict', name: 'ICT', nameMm: 'သတင်းအချက်အလက်နည်းပညာ', code: 'ICT', color: '#8a6bb0', active: false }
  ];

  const students = [];
  const classes = [];
  const teachers = TEACHERS.map((t) => ({
    id: t.id,
    name: t.name,
    nameEn: t.nameEn,
    designation: t.designation,
    designationEn: t.designationEn,
    qualification: t.qualification,
    joined: t.joined,
    quality: t.quality,
    rating: t.rating,
    feedbackCount: t.feedbackCount,
    phone: t.phone,
    email: t.email,
    subjectId: 'cs'
  }));

  STUDENT_NAMES.forEach((entry, index) => {
    const [mm, en, gender] = entry;
    const classDef = CLASS_DEFS[index % CLASS_DEFS.length];
    const id = `s-${String(index + 1).padStart(3, '0')}`;
    const r = rng(`student|${id}`);
    const ability = 0.5 + r() * 0.46;
    const name = (gender === 'male' ? 'မောင်' : 'မ') + mm;
    const nameEn = (gender === 'male' ? 'Maung ' : 'Ma ') + en;
    const email = `${slugify(en)}${index + 1}@student.myschool.edu.mm`;
    const father = STUDENT_NAMES[(index * 7 + 3) % STUDENT_NAMES.length];
    const mother = STUDENT_NAMES[(index * 5 + 11) % STUDENT_NAMES.length];
    const student = {
      id,
      name,
      nameEn,
      gender,
      email,
      phone: makePhone(r),
      grade: classDef.grade,
      section: classDef.section,
      classId: classDef.id,
      roll: 0,
      guardian: `ဦး${father[0]}`,
      guardianRelation: 'ဖခင်',
      guardianPhone: makePhone(r),
      joined: `${academicYearStart}-06-01`,
      status: 'active',
      ability: Number(ability.toFixed(3))
    };
    students.push(student);
    let cls = classes.find((c) => c.id === classDef.id);
    if (!cls) {
      cls = {
        id: classDef.id,
        name: `Grade ${classDef.grade} · Section ${classDef.section}`,
        nameMm: `${GRADE_MM[classDef.grade]} (${SECTION_MM[classDef.section] || classDef.section})`,
        code: `CS-${classDef.grade}${classDef.section}`,
        grade: classDef.grade,
        section: classDef.section,
        teacherId: classDef.teacherId,
        subjectId: 'cs',
        room: classDef.room,
        schedule: [
          { day: 'Mon', dayMm: 'တနင်္လာ', start: classDef.time[0], end: classDef.time[1] },
          { day: 'Thu', dayMm: 'ကြာသပတေး', start: classDef.time[0], end: classDef.time[1] }
        ],
        studentIds: [],
        lessons: [],
        sessions: [],
        assessments: []
      };
      classes.push(cls);
    }
    cls.studentIds.push(id);
    student.roll = cls.studentIds.length;
  });

  classes.forEach((cls) => {
    const teacher = teachers.find((t) => t.id === cls.teacherId);
    const r = rng(`class|${cls.id}`);
    cls.lessons = CURRICULUM[cls.grade].map(([mm, en], i) => ({
      id: `${cls.id}-l${i + 1}`,
      order: i + 1,
      title: mm,
      titleEn: en,
      date: iso(lessonDates[i]),
      completedBy: []
    }));

    cls.studentIds.forEach((studentId) => {
      const s = students.find((x) => x.id === studentId);
      const ability = s.ability;
      const sr = rng(`work|${cls.id}|${studentId}`);
      cls.lessons.forEach((lesson) => {
        if (lesson.date >= todayIso) return;
        const done = sr() < clamp(0.55 + ability * 0.44, 0, 0.985);
        if (done) lesson.completedBy.push(studentId);
        const ra = rng(`att|${cls.id}|${lesson.id}|${studentId}`);
        const roll = ra();
        let status = 'present';
        if (roll > 0.82 + ability * 0.13) status = 'absent';
        else if (roll > 0.78 + ability * 0.11) status = 'late';
        const session = cls.sessions.find((x) => x.lessonId === lesson.id);
        if (session) {
          session.records[studentId] = status;
        } else {
          cls.sessions.push({ id: `ses-${lesson.id}`, lessonId: lesson.id, date: lesson.date, records: { [studentId]: status } });
        }
      });
    });

    cls.assessments = ASSESSMENT_DEFS.map((def) => {
      const date = iso(addDays(termStart, def.offset));
      const scores = {};
      cls.studentIds.forEach((studentId) => {
        const s = students.find((x) => x.id === studentId);
        const ar = rng(`score|${cls.id}|${def.id}|${studentId}`);
        if (date > todayIso) return;
        if (ar() < 0.025) {
          scores[studentId] = null;
          return;
        }
        const noise = (ar() - 0.5) * 0.16;
        const ratio = clamp(s.ability * (0.82 + teacher.quality * 0.16) + noise, 0.18, 0.99);
        scores[studentId] = Math.min(def.maxScore, Math.round(def.maxScore * ratio * 2) / 2);
      });
      return {
        id: `${cls.id}-${def.id}`,
        title: def.title,
        titleEn: def.titleEn,
        date,
        maxScore: def.maxScore,
        type: def.type,
        scores
      };
    });
  });

  const users = [
    {
      id: 'u-admin',
      username: 'admin',
      password: 'admin123',
      role: 'admin',
      name: 'စီမံခန့်ခွဲသူ',
      nameEn: 'Administrator',
      teacherId: null,
      studentId: null
    }
  ];

  teachers.forEach((t, i) => {
    const def = TEACHERS[i];
    users.push({
      id: `u-${t.id}`,
      username: def.username,
      password: 'teach123',
      role: 'teacher',
      name: t.name,
      nameEn: t.nameEn,
      teacherId: t.id,
      studentId: null
    });
  });

  students.forEach((s, i) => {
    users.push({
      id: `u-${s.id}`,
      username: `student${i + 1}`,
      password: 'student123',
      role: 'student',
      name: s.name,
      nameEn: s.nameEn,
      teacherId: null,
      studentId: s.id
    });
  });

  const activity = [];
  const activitySeeds = [];
  classes.forEach((cls) => {
    const latestSession = [...cls.sessions].sort((a, b) => (a.date < b.date ? 1 : -1))[0];
    if (latestSession) {
      const lesson = cls.lessons.find((l) => l.id === latestSession.lessonId);
      activitySeeds.push({
        date: latestSession.date,
        type: 'attendance',
        text: `${cls.nameMm} — “${lesson.title}” အတန်း တက်ရောက်မှု မှတ်တမ်းတင်ပြီး`,
        textEn: `Attendance recorded for ${cls.name} — “${lesson.titleEn}”`,
        ref: cls.id
      });
    }
    const done = cls.assessments.filter((a) => Object.keys(a.scores).length > 0);
    const last = done[done.length - 1];
    if (last) {
      activitySeeds.push({
        date: last.date,
        type: 'assessment',
        text: `${cls.nameMm} — ${last.title} အမှတ်များ ထည့်သွင်းပြီး`,
        textEn: `Scores published for ${cls.name} — ${last.titleEn}`,
        ref: cls.id
      });
    }
    const upcoming = cls.lessons.find((l) => l.date >= todayIso);
    if (upcoming) {
      activitySeeds.push({
        date: upcoming.date,
        type: 'lesson',
        text: `${cls.nameMm} — “${upcoming.title}” သင်ခန်းစာ စီစဉ်ထား`,
        textEn: `Upcoming lesson scheduled for ${cls.name} — “${upcoming.titleEn}”`,
        ref: cls.id
      });
    }
  });
  activitySeeds.push({
    date: todayIso,
    type: 'system',
    text: 'ကွန်ပျူတာသိပ္ပံ ဘာသာရပ် ဒုတိယနှစ်ဝက် စတင်ပြီး',
    textEn: 'Computer Science Term 2 tracking opened',
    ref: 'cs'
  });

  const uniqueActivity = [];
  const seen = new Set();
  activitySeeds
    .sort((a, b) => {
      const aPast = a.date <= todayIso;
      const bPast = b.date <= todayIso;
      if (aPast && bPast) return a.date < b.date ? 1 : -1;
      if (!aPast && !bPast) return a.date < b.date ? -1 : 1;
      return aPast ? -1 : 1;
    })
    .forEach((a, i) => {
      const key = `${a.date}|${a.text}`;
      if (seen.has(key)) return;
      seen.add(key);
      uniqueActivity.push({ id: `act-${i + 1}`, ...a });
    });

  return {
    meta: {
      appName: 'Myanmar School LMS',
      appNameMm: 'မြန်မာ ကျောင်း သင်ယူမှုစီမံခန့်ခွဲမှုစနစ်',
      schoolNameMm: 'အခြေခံပညာ အထက်တန်းကျောင်း (၁)၊ ရန်ကုန်',
      schoolNameEn: 'No.1 Basic Education High School, Yangon',
      academicYear,
      term: isSecondTerm ? 'ဒုတိယနှစ်ဝက်' : 'ပထမနှစ်ဝက်',
      termEn: isSecondTerm ? 'Term 2' : 'Term 1',
      termStart: iso(termStart),
      termEnd: iso(addDays(termStart, 126)),
      today: todayIso,
      totalWeeks: 18,
      seededAt: new Date().toISOString()
    },
    subjects,
    teachers,
    students,
    classes,
    users,
    activity: uniqueActivity.slice(0, 12)
  };
}

function writeDb(db) {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tmp, DB_FILE);
  return db;
}

function ensureDb(force) {
  if (!force && fs.existsSync(DB_FILE)) {
    try {
      return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    } catch (err) {
      console.warn('Could not read existing database, rebuilding...');
    }
  }
  return writeDb(buildDb());
}

module.exports = { buildDb, ensureDb, writeDb, DB_FILE, DATA_DIR };

if (require.main === module) {
  const force = process.argv.includes('--force');
  const db = ensureDb(force);
  const students = db.students.length;
  const classes = db.classes.length;
  console.log(`Database ready: ${DB_FILE}`);
  console.log(`  ${classes} classes · ${students} students · ${db.teachers.length} teachers · ${db.classes.reduce((n, c) => n + c.sessions.length, 0)} sessions`);
}
