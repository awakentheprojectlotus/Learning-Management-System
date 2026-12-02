import { createContext, useContext, useMemo } from 'react';

export const LANG_KEY = 'myanmar-lms-lang';

const STATIC = {
  'ဒက်ရှ်ဘုတ်': 'Dashboard',
  'ကျောင်းသားများ': 'Students',
  'ဆရာ၊ ဆရာမများ': 'Teachers',
  'အတန်းများ': 'Classes',
  'သင်ရိုးညွှန်းတမ်း': 'Curriculum',
  'အစီရင်ခံစာများ': 'Reports',
  'ကျွန်ုပ်၏ တိုးတက်မှု': 'My Progress',
  'ကျွန်ုပ်၏ အတန်း': 'My Class',
  'ပင်မ မီနူး': 'MAIN MENU',
  'ပညာသင်နှစ်': 'Academic year',
  'ဒုတိယနှစ်ဝက်': 'Term 2',
  'ပထမနှစ်ဝက်': 'Term 1',
  'စီမံခန့်ခွဲသူ': 'Administrator',
  'စီမံခန့်ခွဲသူ / Admin': 'Administrator / Admin',
  'ဆရာ၊ ဆရာမ / Teacher': 'Teacher',
  'ကျောင်းသား / Student': 'Student',
  'ကျောင်းသား အသေးစိတ်': 'Student profile',
  'ဆရာ၊ ဆရာမ အသေးစိတ်': 'Teacher profile',
  'အတန်း အသေးစိတ်': 'Class detail',
  'ကွန်ပျူတာသိပ္ပံ': 'Computer Science',
  'ထွက်ရန် / Sign out': 'Sign out',
  'အသိပေးချက်များ': 'Notifications',
  'ခဏစောင့်ပါ…': 'Loading…',
  'ပြန်လည် စမ်းသပ်ရန်': 'Try again',
  'မြန်မာ': 'မြန်မာ',

  'အင်္ဂလိပ်စာ': 'English',
  'သင်္ချာ': 'Mathematics',
  'သိပ္ပံ': 'Science',
  'သတင်းအချက်အလက်နည်းပညာ': 'ICT',
  'နဝမတန်း': 'Grade 9',
  'ဒသမတန်း': 'Grade 10',
  'ဧကာဒသမတန်း': 'Grade 11',
  'ဖွင့်လှစ်ထား': 'Active',
  'မကြာမီ': 'Coming soon',
  'မကြာမီ ဖွင့်လှစ်မည်': 'Coming soon',

  'ကောင်းမွန်': 'On track',
  'စောင့်ကြည့်ရန်': 'Watch',
  'အာရုံစိုက်ရန်': 'At risk',
  'ပြီးစီး': 'Completed',
  'မတိုင်မီ': 'Upcoming',
  'မပြီးစီး': 'Not completed',
  'အမှတ်ပြီး': 'Graded',
  'မကျင်းပရသေး': 'Not held yet',
  'တက်ရောက်': 'Present',
  'နောက်ကျ': 'Late',
  'မတက်': 'Absent',
  'မတက်ရောက်': 'Absent',
  'မမှတ်တမ်းတင်': 'Not recorded',
  'ကောင်း': 'Good',
  'အလယ်အလတ်': 'Average',
  'အားနည်း': 'Weak',
  'မထည့်ရသေး': 'Not entered',
  'ဖခင်': 'Father',
  'မိခင်': 'Mother',
  'ကြိမ်': 'sessions',
  'တက်': 'Present',
  'သင်ခန်းစာ': 'Lesson',
  'ရက်စွဲ': 'Date',
  'ရာခိုင်နှုန်း': 'Percentage',
  'ပြီးစီးမှု': 'Completion',
  'အသေးစိတ်': 'Details',
  'နောက် သင်ခန်းစာ': 'Next lesson',
  'သင်': 'You',
  'အကဲဖြတ်မှု': 'Assessments',
  'မှတ်': 'marks',
  'သင့် အမှတ်နှင့် အတန်း ပျမ်းမျှ': 'Your scores and class average',
  'အတန်း အားလုံး စုစုပေါင်း': 'Across all classes',
  'ကျောင်းသား တိုးတက်မှု ရလဒ်': 'Student outcomes',
  'အကဲဖြတ်မှု အားလုံး': 'All assessments',
  'ကျောင်းသား တက်ရောက်မှု': 'Student attendance',
  'ကျောင်းသား အားလုံး၏ ပျမ်းမျှ': 'Average across all students',
  'အတန်းအတွင်း တိုးတက်မှု အမြင့်ဆုံး': 'Highest progress in class',
  'အတန်းအတွင်း တိုးတက်မှု အမြင့်ဆုံး ကျောင်းသားများ': 'Top students in class',
  'ရှာဖွေမှု ရလဒ် မတွေ့ပါ': 'No search results',

  'ကျောင်းသား': 'Students',
  'ကျောင်းသား စုစုပေါင်း': 'Total students',
  'ဆရာ၊ ဆရာမ': 'Teachers',
  'လက်ရှိ အတန်းများ': 'Active classes',
  'ကျွန်ုပ်၏ အတန်းများ': 'My classes',
  'ပျမ်းမျှ တိုးတက်မှု': 'Average progress',
  'ပျမ်းမျှ အမှတ်': 'Average score',
  'တက်ရောက်မှုနှုန်း': 'Attendance rate',
  'ပို့ချပြီး အတန်း': 'Sessions taught',
  'အတန်းအလိုက် တိုးတက်မှု': 'Progress by class',
  'တက်ရောက်မှု လမ်းကြောင်း': 'Attendance trend',
  'ထိပ်တန်း ကျောင်းသားများ': 'Top students',
  'ဆရာ၊ ဆရာမ စွမ်းဆောင်ရည်': 'Teacher performance',
  'ဘာသာရပ် အခြေအနေ': 'Subject status',
  'မကြာသေးမီ လှုပ်ရှားမှုများ': 'Recent activity',
  'အာရုံစိုက်ရန် ကျောင်းသားများ': 'Students needing attention',
  'အတန်း အခြေအနေ': 'Class status',
  'အားလုံး': 'View all',
  'အစီရင်ခံစာ': 'Report',
  'အတန်းများ ကြည့်ရန်': 'View classes',
  'သင်ရိုး': 'Curriculum',
  'ဒေတာ မရှိပါ': 'No data',
  'ဒေတာ မရှိသေးပါ': 'No data yet',
  'ဒေတာ မရှိသေးပါ။': 'No data yet.',
  'ကျောင်းသား မရှိပါ': 'No students yet',
  'အတန်း မရှိသေးပါ': 'No classes yet',
  'အတန်း မရှိပါ': 'No classes',
  'မှတ်တမ်း မရှိသေးပါ။': 'No records yet.',
  'လာမည့် သင်ခန်းစာ မရှိသေးပါ။': 'No upcoming lessons yet.',
  'သင်ခန်းစာ အားလုံး ပြီးစီး': 'All lessons completed',
  'သင်ခန်းစာ မရှိသေးပါ။': 'No lessons yet.',
  'အကဲဖြတ်မှု မရှိသေးပါ။': 'No assessments yet.',
  'ပြီးစီးထားသော သင်ခန်းစာ မရှိသေးပါ။': 'No completed lessons yet.',
  'နောက်ထပ် သင်ခန်းစာ မရှိပါ။': 'No further lessons.',
  'လာမည့် သင်ခန်းစာ မရှိပါ။': 'No upcoming lessons.',

  'အမှတ်စဉ်': 'Roll',
  'တိုးတက်မှု': 'Progress',
  'အမှတ်': 'Score',
  'တက်ရောက်မှု': 'Attendance',
  'အခြေအနေ': 'Status',
  'အတန်းအားလုံး': 'All classes',
  'တိုးတက်မှု (အမြင့်→အနိမ့်)': 'Progress (high → low)',
  'တိုးတက်မှု (အနိမ့်→အမြင့်)': 'Progress (low → high)',
  'အမည် အက္ခရာစဉ်': 'Name (A–Z)',
  'အမည် သို့မဟုတ် အမှတ်စဉ် ရှာရန်': 'Search by name or roll',
  'အခြားအမည် သို့မဟုတ် အတန်းကို စမ်းကြည့်ပါ။': 'Try another name or class.',
  'CSV ဒေါင်းလုဒ်': 'Export CSV',
  'ကျောင်းသား အချက်အလက်': 'Student details',
  'အမည် (English)': 'Name (English)',
  'အီးမေးလ်': 'Email',
  'ဖုန်း': 'Phone',
  'အုပ်ထိန်းသူ': 'Guardian',
  'အုပ်ထိန်းသူ ဖုန်း': 'Guardian phone',
  'စာသင်နှစ် စတင်': 'Enrolled',
  'အတန်းပိုင်ဆရာ': 'Class teacher',
  'ပြီးစီး သင်ခန်းစာ': 'Lessons completed',
  'အတန်းအဆင့်': 'Class rank',
  'အကဲဖြတ်မှု ရလဒ်များ': 'Assessment results',
  'သင်ခန်းစာ တိုးတက်မှု': 'Lesson progress',
  'တက်ရောက်မှု မှတ်တမ်း': 'Attendance record',
  'အစမ်းမေးခွန်း · လက်တွေ့ · စာမေးပွဲ': 'Quizzes · Practical · Exams',
  'ကျောင်းသား တစ်ဦးချင်းစီ၏ သင်ခန်းစာ တိုးတက်မှု၊ အမှတ်နှင့် တက်ရောက်မှုကို ခြေရာခံပါ။':
    'Track each student’s lesson progress, scores and attendance.',
  'သင်ယူမှု ကောင်းမွန်နေပါသည်။ လာမည့် သင်ခန်းစာများကို ဆက်လက် ကြိုတင်လေ့လာပါ။':
    'Learning is on track. Keep preparing for upcoming lessons.',
  'တိုးတက်မှု အလယ်အလတ် ရှိနေပါသည်။ မပြီးစီးသေးသော သင်ခန်းစာများကို ပြန်လည် လေ့လာပါ။':
    'Progress is average. Review the lessons you have not completed.',
  'ဆရာ၊ ဆရာမနှင့် ဆွေးနွေးပြီး အားနည်းနေသော သင်ခန်းစာများကို အာရုံစိုက်ရန် အကြံပြုပါသည်။':
    'Talk to your teacher and focus on the lessons you find difficult.',
  'အခြေအနေ ဖြန့်ဝေမှု': 'Status distribution',
  'ကောင်းမွန် / စောင့်ကြည့် / အာရုံစိုက်ရန်': 'On track / watch / at risk',

  'စွမ်းဆောင်ရည်': 'Performance',
  'သင်ကြားမှု မှတ်တမ်း': 'Teaching history',
  'မှတ်တမ်း': 'History',
  'စွမ်းဆောင်ရည် ခွဲခြမ်းစိတ်ဖြာမှု': 'Performance breakdown',
  'အတန်း စွမ်းဆောင်ရည်': 'Class performance',
  'ဆရာ အချက်အလက်': 'Teacher details',
  'ဆရာ၊ ဆရာမ အဆင့်သတ်မှတ်ချက်': 'Teacher ranking',
  'ကျောင်းသား အမှတ် လမ်းကြောင်း': 'Student score trend',
  'ရာထူး': 'Position',
  'ပညာအရည်အချင်း': 'Qualification',
  'ဌာန': 'Department',
  'စတင် တာဝန်ထမ်း': 'Joined',
  'အဆင့်သတ်မှတ်ချက်': 'Rating',
  'အဆင့်': 'Rank',
  'သင်ကြားမှု ကြိမ်': 'Sessions taught',
  'အတန်း': 'Class',
  'ဆရာ တစ်ဦးချင်းစီ၏ ကျောင်းသား တိုးတက်မှု ရလဒ်၊ အမှတ်နှင့် သင်ကြားမှု မှတ်တမ်းများ။':
    'Review each teacher’s student outcomes, scores and teaching records.',
  'ကျောင်းသား တိုးတက်မှု · အမှတ် · တက်ရောက်မှု ပေါင်းစပ်': 'Student progress · scores · attendance',
  'ကျောင်းသား တိုးတက်မှု': 'Student progress',
  'အကဲဖြတ် အမှတ်': 'Assessment score',
  'တိုးတက်မှု ၄၅% · အမှတ် ၄၀% · တက်ရောက်မှု ၁၅%': 'Progress 45% · Score 40% · Attendance 15%',
  'အလေးချိန် ၄၅%': 'Weight 45%',
  'အလေးချိန် ၄၀%': 'Weight 40%',
  'အလေးချိန် ၁၅%': 'Weight 15%',
  'တာဝန်ယူထားသော အတန်းများ': 'Assigned classes',
  'အတန်း အလိုက် သင်ခန်းစာ၊ တက်ရောက်မှုနှင့် ပြီးစီးမှု (နောက်ဆုံး ၁၂ ကြိမ်)':
    'Lesson, attendance and completion by class (latest 12 sessions)',
  'အကဲဖြတ်မှု တစ်ခုချင်းအလိုက် ပျမ်းမျှ ရာခိုင်နှုန်း': 'Average percentage for each assessment',
  'ဌာနမှူး (Computer Science)': 'Head of Department (Computer Science)',
  'ဆရာ (Computer Science)': 'Computer Science Teacher',
  'ဆရာမ (Computer Science)': 'Computer Science Teacher',
  'ဆရာ (Computer Science & ICT)': 'Computer Science & ICT Teacher',
  'အဆင့်သတ်မှတ်ချက် 4.9 / 5 · 64 ကြိမ် အကဲဖြတ်': 'Rating 4.9 / 5 · 64 reviews',

  'အနှစ်ချုပ်': 'Overview',
  'ကျောင်းသားစာရင်း': 'Roster',
  'သင်ခန်းစာများ': 'Lessons',
  'အကဲဖြတ်မှုများ': 'Assessments',
  'ကျောင်းသား စာရင်း': 'Student roster',
  'မကြာသေးမီ အတန်းများ': 'Recent classes',
  'အတန်း အချက်အလက်': 'Class information',
  'သင်ရိုး လွှမ်းခြုံမှု': 'Curriculum coverage',
  'လာမည့် သင်ခန်းစာများ': 'Upcoming lessons',
  'အခန်း': 'Room',
  'အချိန်ဇယား': 'Schedule',
  'ဘာသာရပ်': 'Subject',
  'အတန်းကုဒ်': 'Class code',
  'အတန်း ပျမ်းမျှ တိုးတက်မှု': 'Class average progress',
  'အတန်း ပျမ်းမျှ အမှတ်': 'Class average score',
  'အတန်းအရွယ် အပြည့်': 'Full class size',
  'အမှတ် ပြင်ဆင်လိုပါက ကွက်ထဲတွင် ရိုက်ထည့်ပါ — အလိုအလျောက် သိမ်းဆည်းပါမည်။':
    'Edit a score in its box — changes are saved automatically.',
  'အတန်း တက်ရောက်မှုကို တစ်ဦးချင်း ပြင်ဆင်နိုင်သည်။': 'Update each student’s attendance.',
  'အခြေအနေ ပြောင်းရန်': 'Change status',
  'လက်ရှိ': 'Current',
  'ပျမ်းမျှ': 'Average',
  'အမြင့်ဆုံး': 'Highest',
  'အနိမ့်ဆုံး': 'Lowest',
  'အမှတ် ထည့်ပြီး': 'Scores entered',
  'စုစုပေါင်း': 'Total',
  'အတန်း မှတ်တမ်း': 'Class records',
  'စီမံရန်': 'Manage',
  'ပိတ်ရန်': 'Close',
  'ကျောင်းသား တစ်ဦးချင်း ပြီးစီးမှုကို စီမံနိုင်သည် · စုစုပေါင်း 14 ခု':
    'Manage each student’s completion · 14 total',
  'နောက်ဆုံး သင်တန်း ၅ ခု': 'Latest 5 classes',
  'ကျောင်းသား 9 ဦး': '9 students',
  'ကွန်ပျူတာသိပ္ပံ အတန်း အချက်အလက်၊ အချိန်ဇယားနှင့် လာမည့် သင်ခန်းစာများ။':
    'Computer Science class details, schedule and upcoming lessons.',
  'အတန်း တစ်ခုချင်းစီ၏ ကျောင်းသား တိုးတက်မှု၊ အချိန်ဇယားနှင့် သင်ကြားမှု မှတ်တမ်းများ။':
    'Student progress, schedule and teaching records for each class.',
  'ကျောင်းသား တစ်ဦးချင်း ပြီးစီးမှုကို စီမံနိုင်သည်': 'Manage each student’s completion',
  'သင်တန်း မှတ်တမ်းများ': 'class records',

  'ဘာသာရပ်များ': 'Subjects',
  'သင်ခန်းစာ အစီအစဉ်': 'Lesson plan',
  'စစ်ဆေးအကဲဖြတ်မှု အစီအစဉ်': 'Assessment schedule',
  'အကဲဖြတ်မှု အစီအစဉ်': 'Assessment schedule',
  'ကျောင်း သင်ရိုး · Term 2': 'School curriculum · Term 2',
  'တိုးတက်မှု အလိုက် နှိုင်းယှဉ်ချက်': 'Comparison by progress',
  'ဘာသာရပ် ၅ ခုအနက် ကွန်ပျူတာသိပ္ပံကို ယခု နှစ်ဝက်တွင် ဖွင့်လှစ်ထားသည်။ အခြားဘာသာရပ်များကို နောက်ပိုင်းတွင် ထည့်သွင်းမည်။':
    'Of 5 subjects, Computer Science is active this term. Other subjects will be added later.',
  'သင်ခန်းစာ ပို့ချပြီး': 'Lessons delivered',
  'ကျောင်းသား # ဦး': '# students',

  'နှစ်ဝက် အနေအထား၊ အတန်း နှိုင်းယှဉ်ချက်၊ ဆရာ စွမ်းဆောင်ရည်နှင့် အာရုံစိုက်ရန် ကျောင်းသားများ။':
    'Term status, class comparison, teacher performance and students needing attention.',
  'အတန်း အလိုက် နှိုင်းယှဉ်ချက်': 'Class comparison',
  'တိုးတက်မှု · အမှတ် · တက်ရောက်မှု · အာရုံစိုက်ရန် အရေအတွက်':
    'Progress · score · attendance · at-risk count',
  'ကျောင်းသား အားလုံး': 'All students',
  'စွမ်းဆောင်ရည် အညွှန်း အလိုက်': 'By performance index',
  'နှစ်ဝက် ပျမ်းမျှ': 'Term average',
  'ကျောင်းသား များ': 'Students',
  'အတန်း စုစုပေါင်း': 'Total classes',
  'နှစ်ဝက် အစီရင်ခံစာ': 'Term report',

  'မြန်မာ ကျောင်း LMS': 'Myanmar School LMS',
  'သင်ယူမှုတိုင်း': 'Every lesson',
  'တိုးတက်မှုတိုင်း': 'Every step',
  'ခြေရာခံ': 'tracked',
  'မြင်သာ': 'visible',
  '။': '.',
  'ကွန်ပျူတာသိပ္ပံ ဘာသာရပ်အတွက် ကျောင်းသား တိုးတက်မှု၊ ဆရာ စွမ်းဆောင်ရည်နှင့် သင်ကြားမှု မှတ်တမ်းများကို တစ်နေရာတည်းတွင် စောင့်ကြည့်နိုင်သော ကျောင်း စီမံခန့်ခွဲမှုစနစ်။':
    'A school management system that brings Computer Science student progress, teacher performance and teaching records together in one place.',
  'အကောင့်ဝင်ရောက်ပါ': 'Sign in',
  'ကျောင်းသား၊ ဆရာ၊ ဆရာမ သို့မဟုတ် စီမံခန့်ခွဲသူ အကောင့်ဖြင့် ဝင်ရောက်ပါ။':
    'Sign in with a student, teacher or administrator account.',
  'အသုံးပြုသူအမည် · Username': 'Username',
  'စကားဝှက် · Password': 'Password',
  'ဝင်ရောက်ရန်': 'Sign in',
  'Demo အကောင့်များ': 'Demo accounts',
  'ဒေါ်ခင်မျိုးအေး · CS ဌာနမှူး': 'Daw Khin Myo Aye · CS Head',
  'ကျောင်းသား အကောင့် နမူနာ': 'Student demo account',
  'Demo စနစ်ဖြစ်ပြီး ဒေတာများကို ဤကွန်ပျူတာပေါ်ရှိ data/db.json တွင်သာ သိမ်းဆည်းထားပါသည်။':
    'This is a demo system. Data is stored only in data/db.json on this computer.',
  'အသုံးပြုသူအမည်နှင့် စကားဝှက် ထည့်ပါ။': 'Enter a username and password.',
  'အသုံးပြုသူအမည် သို့မဟုတ် စာကားဝှက် မှားနေပါသည်။': 'Invalid username or password.',
  'အသုံးပြုသူအမည် သို့မဟုတ် စကားဝှက် မှားနေပါသည်။': 'Invalid username or password.',
  'CSV အစီရင်ခံစာ ဒေါင်းလုဒ် စတင်ပါပြီ': 'CSV report download started',
  'အမှတ် သိမ်းဆည်းပြီး': 'Score saved',
  'ဒေတာ ပြန်လည်ရယူ၍ မရပါ။': 'Could not reload data.',
  'တောင်းဆိုမှု မအောင်မြင်ပါ။': 'Request failed.',
  'ဝင်ရောက်၍ မရပါ။': 'Could not sign in.',
  'အသိပေးချက် အသစ် မရှိပါ': 'No new notifications',
  'နောက် အတန်း — ': 'Next class — ',
  'ကြိုဆိုပါသည်၊ ': 'Welcome, ',
  'သင်ယူမှု တိုးတက်မှု': 'Learning progress',
  'သင့် ကွန်ပျူတာသိပ္ပံ တိုးတက်မှု၊ အမှတ်နှင့် တက်ရောက်မှုကို ဤနေရာတွင် ကြည့်ရှုနိုင်ပါသည်။':
    'View your Computer Science progress, scores and attendance here.',
  'မပြီးသေးသော / လာမည့် သင်ခန်းစာများ': 'Pending / upcoming lessons',
  'တိုးတက်မှု နှိုင်းယှဉ်ချက်': 'Progress comparison',
  'သင့်ရလဒ် နှင့် အတန်း ပျမ်းမျှ': 'Your result vs class average',
  'မကြာသေးမီ ပြီးစီးမှုများ': 'Recently completed',
  'အတန်း ပျမ်းမျှ': 'Class average',
  'ဆက်လက် ကြိုးစားပါ': 'Keep going',
  'သင့် ကွန်ပျူတာသိပ္ပံ တိုးတက်မှု': 'Your Computer Science progress',
  'သင်ကြားမှု မှတ်တမ်းများ': 'Teaching records',
  'ကျောင်းသား တိုးတက်မှု၊ ဆရာ စွမ်းဆောင်ရည်နှင့် သင်တန်း မှတ်တမ်းများ။':
    'Student progress, teacher performance and class records.',

  'သင်ခန်းစာ အစီအစဉ်များ': 'Lesson Plans',
  'အစီအစဉ်များ': 'Plans',
  'သင်ကြားရေး အစီအစဉ်': 'Teaching track',
  'အစီအစဉ်များ ဖွင့်ရန်': 'Open plans',
  'အစီအစဉ်': 'Plan',
  'သင်ခန်းစာအတွက် ကြိုတင်ပြင်ဆင်ရန်': 'Prepare ahead',
  'အစီအစဉ်အားလုံး': 'All plans',
  'ပြင်ဆင်ရန်': 'prep',
  'ပြင်ဆင်ပြီး': 'prepared',
  'မတိုင်မီ ပြင်ဆင်ရန်': 'Before you teach',
  'အတန်းမစမီ ပြီးစီးရန် စာရင်း': 'Complete this list before class',
  'အားလုံး ဖျက်ရန်': 'Clear all',
  'အားလုံး ပြီးစီးဟု မှတ်ရန်': 'Mark all complete',
  'သင်ခန်းစာ အချက်အလက်': 'Lesson information',
  'သင်ကြားမည့် အကြောင်းအရာနှင့် လိုအပ်သော ပစ္စည်းများ': 'What the lesson covers and what you need',
  'အဓိက စကားလုံးများ': 'Keywords',
  'လိုအပ်သော ပစ္စည်းများ': 'Materials',
  'သင်ခန်းစာ လမ်းညွှန်': 'Lesson flow',
  'အဆင့်လိုက် သင်ကြားနည်းနှင့် ဆရာ ပြောရန် စာသားများ': 'Step-by-step teaching flow and teacher scripts',
  'ထောက်ပံ့ရန်': 'Support',
  'အားနည်းသော ကျောင်းသားများအတွက်': 'For students who need support',
  'အဆင့်မြှင့်ရန်': 'Extension',
  'မြန်သော ကျောင်းသားများအတွက်': 'For students ready for more',
  'ထပ်ဆောင်း မှတ်ချက် မရှိပါ': 'No additional notes',
  'ထွက်ပေါက် လက်မှတ်': 'Exit ticket',
  'ဤအပတ်တွင် ထွက်ပေါက် လက်မှတ် မရှိပါ။': 'No exit ticket for this week.',
  'အစီအစဉ် အချက်အလက်': 'Plan information',
  'ကြာချိန်': 'Duration',
  'အသက်အရွယ်': 'Age range',
  'သင်ရိုးအဆင့်': 'Level',
  'အရင်းအမြစ်': 'Source',
  'သင်ရိုးမှ ကူးယူဖော်ပြထားပါသည်': 'Extracted from the course pack',
  'ဆရာ အမြန်လမ်းညွှန်': 'Teacher quick reference',
  'စံ အချိန်ဇယား · တာဝန်များ · ဘေးကင်းရေး · ပြဿနာ ဖြေရှင်းမှု': 'Rhythm · roles · safety · fault matrix',
  'စံ သင်ခန်းစာ အချိန်ဇယား': 'Standard lesson rhythm',
  'စာသင်ခန်း တာဝန်များ': 'Classroom roles',
  'ဘေးကင်းရေး': 'Safety',
  'ပြဿနာ ဖြေရှင်းမှု ဇယား': 'Fault matrix',
  'အပတ်': 'Week',
  'သင်ခန်းစာ အကြောင်းအရာများကို အင်္ဂလိပ်ဘာသာဖြင့် ဖော်ပြထားပါသည်။ အင်တာဖေ့စ်ကိုသာ မြန်မာဘာသာသို့ ပြောင်းထားပါသည်။':
    'Lesson plan content is shown in English. Only the interface follows your language setting.',
  'သင်ရိုး PDF များမှ ကူးယူထားသည်': 'Extracted from the course PDFs',
  'နောက်လာမည့် သင်ခန်းစာများ၏ ပြင်ဆင်ရန် စာရင်းများ': 'Preparation checklists for your next lessons',
  'အစီအစဉ် မချိတ်ဆက်ထားပါ': 'No lesson plan linked',
  'အစီအစဉ် မချိတ်ဆက်ရန်': 'No plan track',
  'အစီအစဉ် မတွေ့ပါ': 'No plan found',
  'ဆက်သွယ်ရန်': 'Contacts',
  'အတန်း စစ်ဆေးမှု': 'Check-in',
  'တုံ့ပြန်ချက်': 'Feedback',
  'ဆက်သွယ်ရေး': 'Contact',
  'ကျား': 'Male',
  'မိန်းမ': 'Female',
  'ကျား/မ': 'Gender',
  'ကျား/မ အားလုံး': 'All genders',
  'အုပ်ထိန်းသူများ': 'Guardians',
  'ဆရာ၊ ဆရာမ ဖုန်း': 'Teacher phone',
  'ဖုန်းနံပါတ် မရှိပါ': 'No phone number',
  'ဖုန်းနံပါတ် ကူးယူပြီး': 'Phone number copied',
  'ကူးယူ၍ မရပါ': 'Could not copy',
  'ဖုန်းခေါ်ရန်': 'Call',
  'ကူးယူရန်': 'Copy',
  'တည်းဖြတ်ရန်': 'Edit',
  'သိမ်းဆည်းရန်': 'Save',
  'မလုပ်တော့ပါ': 'Cancel',
  'အုပ်ထိန်းသူ အမည်': 'Guardian name',
  'ဆက်ဆံရေး': 'Relationship',
  'ဖုန်းနံပါတ် မှားယွင်းနေပါသည်။': 'Invalid phone number.',
  'ဆက်သွယ်ရေး အချက်အလက် သိမ်းဆည်းပြီး': 'Contact details saved',
  'ဖုန်းနံပါတ် သိမ်းဆည်းပြီး': 'Phone number saved',
  'ဆက်သွယ်ရေး CSV ဒေါင်းလုဒ် စတင်ပါပြီ': 'Contact CSV download started',
  'ကျောင်းသား ဖုန်း': 'Student phone',
  'အမည် သို့မဟုတ် ဖုန်းနံပါတ် ရှာရန်': 'Search name or phone number',
  'ကြည့်ရန်': 'View',
  'ဖုန်းနံပါတ် မရှိ': 'Missing numbers',
  'ဖြည့်စွက်ရန် လိုအပ်သည်': 'Needs to be completed',
  'ဆက်သွယ်ရန် အချက်အလက် မတွေ့ပါ': 'No contacts found',
};

const PATTERNS = {
  'အပတ် # / # · ရက် # ကျန်ရှိ': 'Week # / # · # days left',
  '# ကျောင်းသား': '# students',
  '# ဦး': '# students',
  '# ဦး စောင့်ကြည့်ရန်': '# on watch',
  '# ဦး — တိုးတက်မှု သို့မဟုတ် တက်ရောက်မှု နိမ့်နေသူများ': '# students — low progress or attendance',
  '# ဦးအနက် · ထိပ်တန်း #%': 'of # students · top #%',
  '# ဦးအနက်': 'of # students',
  '# အတန်း': '# classes',
  '# အတန်း · ဖွင့်လှစ်ထား': '# classes · active',
  '# အတန်း · ပျမ်းမျှ ကျောင်းသား တိုးတက်မှု': '# classes · average student progress',
  '# အတန်းတွင် ခွဲဝေထား': 'across # classes',
  '# ကြိမ်': '# sessions',
  '# ကြိမ် မှတ်တမ်း': '# session records',
  '# ကြိမ် အကဲဖြတ်ပြီး': '# assessments',
  '# ကြိမ် အကဲဖြတ်': '# reviews',
  '# ကြိမ် သင်ကြားခဲ့သည်': '# sessions taught',
  '# ကြိမ် အတန်းတက်': '# classes attended',
  '# ခု': '# items',
  '# ခု စီစဉ်ထား': '# scheduled',
  '# ခု ကျန်ရှိ': '# remaining',
  '# ခု ပို့ချပြီး': '# delivered',
  '# ခုအနက်': 'of #',
  '# သင်ခန်းစာ': '# lessons',
  '# သင်ခန်းစာ ပြီးစီး': '# lessons completed',
  '# / # သင်ခန်းစာ ပြီးစီး': '# / # lessons completed',
  '# / # သင်ခန်းစာ': '# / # lessons',
  '# သင်ခန်းစာ ပို့ချပြီး · # ခု ကျန်ရှိ': '# lessons delivered · # remaining',
  '# သင်ခန်းစာ ပို့ချပြီး': '# lessons delivered',
  '# မှတ်': '# marks',
  '# ရက်': '# days',
  '# တက် · # နောက်ကျ · # ပျက်ကွက်': '# present · # late · # absent',
  '# တက်': '# present',
  '# နောက်ကျ': '# late',
  '# ပျက်ကွက်': '# absent',
  '# ကျောင်းသား · # ဦး': '# students',
  '# ဦး · # ကျောင်းသား': '# students',
  '· အမှတ် #%': '· Score #%',
  '· တက်ရောက်မှု #%': '· Attendance #%',
  '· အတန်း # / #': '· Rank # / #',
  '· အမှတ်စဉ် #': '· Roll #',
  '· ထိပ်တန်း #%': '· Top #%',
  '· အတန်း ': '· class ',
  '% တက်': '% attended',
  '# ခု ပြီးစီး': '# completed',
  '# ခု လာမည့်': '# upcoming',
  '# ကြိမ် မှတ်တမ်းတင်ပြီး': '# records',
  'အတန်း # / #': 'Rank # / #',
  'အဆင့်သတ်မှတ်ချက် # / 5 · # ကြိမ် အကဲဖြတ်': 'Rating # / 5 · # reviews',
  'သင် #% · အတန်း #%': 'You #% · class #%',
  'အမှတ် #%': 'Score #%',
  'နောက်ဆုံး အတန်း #%': 'Latest class #%',
  'အပတ် #': 'Week #',
  'ရက် # ကျန်ရှိ': '# days left',
  'ပြီးစီး # / #': 'Completed # / #',
  'သင်ခန်းစာ # / #': 'Lessons # / #',
  'မှတ်)': 'marks)',
  'မှတ်<br': 'marks<br'
};

const CTX = createContext(null);

function lookupEn(mm) {
  if (STATIC[mm] !== undefined) return STATIC[mm];
  const key = mm.replace(/\d+(?:\.\d+)?/g, '#');
  if (key !== mm && PATTERNS[key] !== undefined) {
    const nums = mm.match(/\d+(?:\.\d+)?/g) || [];
    let i = 0;
    return PATTERNS[key].replace(/#/g, () => (i < nums.length ? nums[i++] : '#'));
  }
  return undefined;
}

export function I18nProvider({ lang, setLang, children }) {
  const value = useMemo(() => {
    const en = lang === 'en';
    const t = (mm, explicit) => {
      if (!en) return mm;
      return explicit != null ? explicit : lookupEn(mm) || mm;
    };
    const personName = (p) => (p ? (en ? p.nameEn || p.name : p.name) : '');
    const personSub = (p) => (p ? (en ? p.name : p.nameEn || p.name) : '');
    const cn = (c) => (c ? (en ? c.name : c.nameMm) : '');
    const ln = (l) => (l ? (en ? l.titleEn : l.title) : '');
    const lsub = (l) => (l ? (en ? l.title : l.titleEn) : '');
    const an = (a) => (a ? (en ? a.titleEn : a.title) : '');
    const asub = (a) => (a ? (en ? a.title : a.titleEn) : '');
    const sn = (s) => (s ? (en ? s.name : s.nameMm) : '');
    const gender = (g) => (g === 'female' ? t('မိန်းမ') : g === 'male' ? t('ကျား') : '—');
    const teacherRole = (x) => (x ? (en ? x.designationEn : x.designation) : '');
    const activity = (x) => (x ? (en ? x.textEn : x.text) : '');
    const grade = (g) =>
      en ? `Grade ${g}` : { 9: 'နဝမတန်း', 10: 'ဒသမတန်း', 11: 'ဧကာဒသမတန်း' }[g] || `Grade ${g}`;
    const schedule = (c) =>
      c
        ? c.schedule.map((s) => `${en ? s.day : s.dayMm} ${s.start}–${s.end}`).join(' · ')
        : '';
    const termName = (meta) => (en ? meta.termEn : meta.term);
    const greeting = () => {
      const h = new Date().getHours();
      if (en) return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
      return h < 12 ? 'မင်္ဂလာနံနက်ခင်း' : h < 17 ? 'မင်္ဂလာနေ့လယ်ခင်း' : 'မင်္ဂလာညနေခင်း';
    };
    const status = (key) =>
      key === 'risk' ? t('အာရုံစိုက်ရန်') : key === 'watch' ? t('စောင့်ကြည့်ရန်') : t('ကောင်းမွန်');
    const role = (user) => {
      if (!user) return '';
      if (user.role === 'admin') return en ? 'Administrator' : 'စီမံခန့်ခွဲသူ';
      if (user.role === 'teacher') return en ? 'Teacher' : 'ဆရာ၊ ဆရာမ';
      return en ? 'Student' : 'ကျောင်းသား';
    };
    const genderTitle = (g) => (en ? (g === 'male' ? 'Maung ' : 'Ma ') : g === 'male' ? 'မောင်' : 'မ');
    return {
      lang,
      en,
      setLang,
      t,
      personName,
      personSub,
      cn,
      ln,
      lsub,
      an,
      asub,
      sn,
      gender,
      teacherRole,
      activity,
      grade,
      gradeLabel: grade,
      schedule,
      termName,
      greeting,
      status,
      role,
      genderTitle
    };
  }, [lang, setLang]);
  return <CTX.Provider value={value}>{children}</CTX.Provider>;
}

export function useI18n() {
  const ctx = useContext(CTX);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}

export function fmtDate(iso) {
  if (!iso) return '—';
  const d = new Date(`${iso}T00:00:00`);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

export function fmtShort(iso) {
  if (!iso) return '—';
  const d = new Date(`${iso}T00:00:00`);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${d.getDate()} ${months[d.getMonth()]}`;
}

export function weekday(iso) {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00`);
  return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()];
}
