const db = {
  "meta": {
    "appName": "Myanmar School LMS",
    "appNameMm": "မြန်မာ ကျောင်း သင်ယူမှုစီမံခန့်ခွဲမှုစနစ်",
    "schoolNameMm": "အခြေခံပညာ အထက်တန်းကျောင်း (၁)၊ ရန်ကုန်",
    "schoolNameEn": "No.1 Basic Education High School, Yangon",
    "academicYear": "2026–2027",
    "term": "ဒုတိယနှစ်ဝက်",
    "termEn": "Term 2",
    "termStart": "2026-10-26",
    "termEnd": "2027-03-01",
    "today": "2026-11-29",
    "totalWeeks": 18,
    "seededAt": "2026-11-29T04:00:56.738Z"
  },
  "subjects": [
    {
      "id": "english",
      "name": "English",
      "nameMm": "အင်္ဂလိပ်စာ",
      "code": "EN",
      "color": "#4c7fbf",
      "active": false
    },
    {
      "id": "math",
      "name": "Mathematics",
      "nameMm": "သင်္ချာ",
      "code": "MA",
      "color": "#b46b52",
      "active": false
    },
    {
      "id": "science",
      "name": "Science",
      "nameMm": "သိပ္ပံ",
      "code": "SC",
      "color": "#6b8f4e",
      "active": false
    },
    {
      "id": "cs",
      "name": "Computer Science",
      "nameMm": "ကွန်ပျူတာသိပ္ပံ",
      "code": "CS",
      "color": "#146b4a",
      "active": true
    },
    {
      "id": "ict",
      "name": "ICT",
      "nameMm": "သတင်းအချက်အလက်နည်းပညာ",
      "code": "ICT",
      "color": "#8a6bb0",
      "active": false
    }
  ],
  "teachers": [
    {
      "id": "t-01",
      "name": "ဒေါ်ခင်မျိုးအေး",
      "nameEn": "Daw Khin Myo Aye",
      "designation": "ဌာနမှူး (Computer Science)",
      "designationEn": "Head of Department, Computer Science",
      "qualification": "M.C.Sc (Yangon)",
      "joined": "2015-06-01",
      "quality": 0.93,
      "rating": 4.9,
      "feedbackCount": 64,
      "phone": "09-770-112-334",
      "email": "khin.myo.a@myschool.edu.mm",
      "subjectId": "cs"
    },
    {
      "id": "t-02",
      "name": "ဦးအောင်ကိုလတ်",
      "nameEn": "U Aung Ko Latt",
      "designation": "ဆရာ (Computer Science)",
      "designationEn": "Computer Science Teacher",
      "qualification": "B.C.Sc (Mandalay)",
      "joined": "2018-06-01",
      "quality": 0.86,
      "rating": 4.6,
      "feedbackCount": 41,
      "phone": "09-771-205-118",
      "email": "aung.ko.l@myschool.edu.mm",
      "subjectId": "cs"
    },
    {
      "id": "t-03",
      "name": "ဒေါ်စုမွန်ထက်",
      "nameEn": "Daw Su Mon Htet",
      "designation": "ဆရာမ (Computer Science)",
      "designationEn": "Computer Science Teacher",
      "qualification": "B.C.Sc (Hons), Yangon",
      "joined": "2019-06-01",
      "quality": 0.9,
      "rating": 4.8,
      "feedbackCount": 52,
      "phone": "09-772-330-441",
      "email": "su.mon.h@myschool.edu.mm",
      "subjectId": "cs"
    },
    {
      "id": "t-04",
      "name": "ဦးဇော်မင်းထွန်း",
      "nameEn": "U Zaw Min Tun",
      "designation": "ဆရာ (Computer Science & ICT)",
      "designationEn": "Computer Science & ICT Teacher",
      "qualification": "B.E (IT), YTU",
      "joined": "2017-06-01",
      "quality": 0.82,
      "rating": 4.4,
      "feedbackCount": 37,
      "phone": "09-773-118-902",
      "email": "zaw.min.t@myschool.edu.mm",
      "subjectId": "cs"
    },
    {
      "id": "t-05",
      "name": "ဒေါ်သီရိအောင်",
      "nameEn": "Daw Thiri Aung",
      "designation": "ဆရာမ (Computer Science)",
      "designationEn": "Computer Science Teacher",
      "qualification": "B.C.Sc, Dip. Ed",
      "joined": "2021-06-01",
      "quality": 0.88,
      "rating": 4.6,
      "feedbackCount": 29,
      "phone": "09-775-640-217",
      "email": "thiri.a@myschool.edu.mm",
      "subjectId": "cs"
    }
  ],
  "students": [
    {
      "id": "s-001",
      "name": "မခင်သီတာထွန်း",
      "nameEn": "Ma Khin Thida Htun",
      "gender": "female",
      "email": "khin.thida.htun1@student.myschool.edu.mm",
      "phone": "09-432-345-722",
      "grade": 9,
      "section": "A",
      "classId": "c-9a",
      "roll": 1,
      "guardian": "ဦးသီဟအောင်",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-740-619-783",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.66
    },
    {
      "id": "s-002",
      "name": "မောင်မင်းခန့်",
      "nameEn": "Maung Min Khant",
      "gender": "male",
      "email": "min.khant2@student.myschool.edu.mm",
      "phone": "09-969-304-168",
      "grade": 9,
      "section": "B",
      "classId": "c-9b",
      "roll": 1,
      "guardian": "ဦးဆုမြတ်နိုး",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-475-043-818",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.912
    },
    {
      "id": "s-003",
      "name": "မနန္ဒာလင်း",
      "nameEn": "Ma Nandar Lin",
      "gender": "female",
      "email": "nandar.lin3@student.myschool.edu.mm",
      "phone": "09-102-341-312",
      "grade": 10,
      "section": "A",
      "classId": "c-10a",
      "roll": 1,
      "guardian": "ဦးရန်နိုင်ဦး",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-137-201-576",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.727
    },
    {
      "id": "s-004",
      "name": "မောင်သီဟအောင်",
      "nameEn": "Maung Thiha Aung",
      "gender": "male",
      "email": "thiha.aung4@student.myschool.edu.mm",
      "phone": "09-854-524-026",
      "grade": 10,
      "section": "B",
      "classId": "c-10b",
      "roll": 1,
      "guardian": "ဦးနှင်းနွယ်",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-527-720-728",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.59
    },
    {
      "id": "s-005",
      "name": "မသီရိသန္တာ",
      "nameEn": "Ma Thiri Thandar",
      "gender": "female",
      "email": "thiri.thandar5@student.myschool.edu.mm",
      "phone": "09-697-432-974",
      "grade": 11,
      "section": "A",
      "classId": "c-11a",
      "roll": 1,
      "guardian": "ဦးသက်နောင်",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-738-055-851",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.808
    },
    {
      "id": "s-006",
      "name": "မောင်စည်သူဝင်း",
      "nameEn": "Maung Sithu Win",
      "gender": "male",
      "email": "sithu.win6@student.myschool.edu.mm",
      "phone": "09-976-143-136",
      "grade": 9,
      "section": "A",
      "classId": "c-9a",
      "roll": 2,
      "guardian": "ဦးခိုင်စန္ဒာ",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-715-192-775",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.897
    },
    {
      "id": "s-007",
      "name": "မရွှေရည်ဝင်း",
      "nameEn": "Ma Shwe Yee Win",
      "gender": "female",
      "email": "shwe.yee.win7@student.myschool.edu.mm",
      "phone": "09-849-695-111",
      "grade": 9,
      "section": "B",
      "classId": "c-9b",
      "roll": 2,
      "guardian": "ဦးသီရိသန္တာ",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-319-147-453",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.954
    },
    {
      "id": "s-008",
      "name": "မောင်ကျော်ဇေယျာ",
      "nameEn": "Maung Kyaw Zeyar",
      "gender": "male",
      "email": "kyaw.zeyar8@student.myschool.edu.mm",
      "phone": "09-952-411-971",
      "grade": 10,
      "section": "A",
      "classId": "c-10a",
      "roll": 2,
      "guardian": "ဦးအောင်မြတ်",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-333-359-295",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.654
    },
    {
      "id": "s-009",
      "name": "မအိအိခိုင်",
      "nameEn": "Ma Ei Ei Khaing",
      "gender": "female",
      "email": "ei.ei.khaing9@student.myschool.edu.mm",
      "phone": "09-903-857-771",
      "grade": 10,
      "section": "B",
      "classId": "c-10b",
      "roll": 2,
      "guardian": "ဦးမေသက်ခိုင်",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-769-776-079",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.767
    },
    {
      "id": "s-010",
      "name": "မောင်နေမင်းထက်",
      "nameEn": "Maung Nay Min Htet",
      "gender": "male",
      "email": "nay.min.htet10@student.myschool.edu.mm",
      "phone": "09-879-332-720",
      "grade": 11,
      "section": "A",
      "classId": "c-11a",
      "roll": 2,
      "guardian": "ဦးစိုးမင်းထွေး",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-610-649-929",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.679
    },
    {
      "id": "s-011",
      "name": "မဆုမြတ်နိုး",
      "nameEn": "Ma Su Myat Noe",
      "gender": "female",
      "email": "su.myat.noe11@student.myschool.edu.mm",
      "phone": "09-151-744-115",
      "grade": 9,
      "section": "A",
      "classId": "c-9a",
      "roll": 3,
      "guardian": "ဦးမိုးနံ့သာ",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-253-352-367",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.577
    },
    {
      "id": "s-012",
      "name": "မောင်အောင်မြတ်",
      "nameEn": "Maung Aung Myat",
      "gender": "male",
      "email": "aung.myat12@student.myschool.edu.mm",
      "phone": "09-816-033-439",
      "grade": 9,
      "section": "B",
      "classId": "c-9b",
      "roll": 3,
      "guardian": "ဦးဝဏ္ဏကျော်ထင်",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-010-502-218",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.649
    },
    {
      "id": "s-013",
      "name": "မဝတ်ရည်ထက်",
      "nameEn": "Ma Wut Yee Htet",
      "gender": "female",
      "email": "wut.yee.htet13@student.myschool.edu.mm",
      "phone": "09-775-787-845",
      "grade": 10,
      "section": "A",
      "classId": "c-10a",
      "roll": 3,
      "guardian": "ဦးစည်သူဝင်း",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-191-988-118",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.929
    },
    {
      "id": "s-014",
      "name": "မောင်ဇော်နိုင်ထွန်း",
      "nameEn": "Maung Zaw Naing Tun",
      "gender": "male",
      "email": "zaw.naing.tun14@student.myschool.edu.mm",
      "phone": "09-360-562-337",
      "grade": 10,
      "section": "B",
      "classId": "c-10b",
      "roll": 3,
      "guardian": "ဦးဝတ်ရည်ထက်",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-116-265-580",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.587
    },
    {
      "id": "s-015",
      "name": "မသက်နှင်းစု",
      "nameEn": "Ma Thet Hnin Su",
      "gender": "female",
      "email": "thet.hnin.su15@student.myschool.edu.mm",
      "phone": "09-781-068-396",
      "grade": 11,
      "section": "A",
      "classId": "c-11a",
      "roll": 3,
      "guardian": "ဦးထက်မြက်အောင်",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-679-551-124",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.859
    },
    {
      "id": "s-016",
      "name": "မောင်မျိုးမင်းထူး",
      "nameEn": "Maung Myo Min Htoo",
      "gender": "male",
      "email": "myo.min.htoo16@student.myschool.edu.mm",
      "phone": "09-875-703-056",
      "grade": 9,
      "section": "A",
      "classId": "c-9a",
      "roll": 4,
      "guardian": "ဦးဇာဏီထွဋ်",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-685-070-186",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.521
    },
    {
      "id": "s-017",
      "name": "မပန်းဖြေဖြေ",
      "nameEn": "Ma Pan Phyae Phyae",
      "gender": "female",
      "email": "pan.phyae.phyae17@student.myschool.edu.mm",
      "phone": "09-281-597-600",
      "grade": 9,
      "section": "B",
      "classId": "c-9b",
      "roll": 4,
      "guardian": "ဦးဇင်မင်းထိုက်",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-479-792-137",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.543
    },
    {
      "id": "s-018",
      "name": "မောင်ရန်နိုင်ဦး",
      "nameEn": "Maung Yan Naing Oo",
      "gender": "male",
      "email": "yan.naing.oo18@student.myschool.edu.mm",
      "phone": "09-811-964-938",
      "grade": 10,
      "section": "A",
      "classId": "c-10a",
      "roll": 4,
      "guardian": "ဦးရွှေစန္ဒီ",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-980-820-010",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.929
    },
    {
      "id": "s-019",
      "name": "မမေသက်ခိုင်",
      "nameEn": "Ma May Thet Khaing",
      "gender": "female",
      "email": "may.thet.khaing19@student.myschool.edu.mm",
      "phone": "09-740-054-277",
      "grade": 10,
      "section": "B",
      "classId": "c-10b",
      "roll": 4,
      "guardian": "ဦးရွှေရည်ဝင်း",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-436-946-514",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.906
    },
    {
      "id": "s-020",
      "name": "မောင်ထက်မြက်အောင်",
      "nameEn": "Maung Htet Myat Aung",
      "gender": "male",
      "email": "htet.myat.aung20@student.myschool.edu.mm",
      "phone": "09-297-077-409",
      "grade": 11,
      "section": "A",
      "classId": "c-11a",
      "roll": 4,
      "guardian": "ဦးဇော်နိုင်ထွန်း",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-228-847-720",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.727
    },
    {
      "id": "s-021",
      "name": "မချမ်းသာစံ",
      "nameEn": "Ma Chan Thar San",
      "gender": "female",
      "email": "chan.thar.san21@student.myschool.edu.mm",
      "phone": "09-703-803-260",
      "grade": 9,
      "section": "A",
      "classId": "c-9a",
      "roll": 5,
      "guardian": "ဦးချမ်းသာစံ",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-337-919-221",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.71
    },
    {
      "id": "s-022",
      "name": "မောင်ပိုင်စိုးအောင်",
      "nameEn": "Maung Paing Soe Aung",
      "gender": "male",
      "email": "paing.soe.aung22@student.myschool.edu.mm",
      "phone": "09-696-029-652",
      "grade": 9,
      "section": "B",
      "classId": "c-9b",
      "roll": 5,
      "guardian": "ဦးကောင်းထက်ခန့်",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-945-090-295",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.927
    },
    {
      "id": "s-023",
      "name": "မရည်မွန်",
      "nameEn": "Ma Yee Mon",
      "gender": "female",
      "email": "yee.mon23@student.myschool.edu.mm",
      "phone": "09-496-137-892",
      "grade": 10,
      "section": "A",
      "classId": "c-10a",
      "roll": 5,
      "guardian": "ဦးထက်ထက်အောင်",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-451-099-835",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.899
    },
    {
      "id": "s-024",
      "name": "မောင်ရဲထွန်းနိုင်",
      "nameEn": "Maung Ye Tun Naing",
      "gender": "male",
      "email": "ye.tun.naing24@student.myschool.edu.mm",
      "phone": "09-282-804-274",
      "grade": 10,
      "section": "B",
      "classId": "c-10b",
      "roll": 5,
      "guardian": "ဦးခင်သီတာထွန်း",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-633-477-022",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.949
    },
    {
      "id": "s-025",
      "name": "မနှင်းနွယ်",
      "nameEn": "Ma Hnin Nwe",
      "gender": "female",
      "email": "hnin.nwe25@student.myschool.edu.mm",
      "phone": "09-021-329-320",
      "grade": 11,
      "section": "A",
      "classId": "c-11a",
      "roll": 5,
      "guardian": "ဦးကျော်ဇေယျာ",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-543-914-958",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.568
    },
    {
      "id": "s-026",
      "name": "မောင်စိုးမင်းထွေး",
      "nameEn": "Maung Soe Min Htway",
      "gender": "male",
      "email": "soe.min.htway26@student.myschool.edu.mm",
      "phone": "09-407-989-206",
      "grade": 9,
      "section": "A",
      "classId": "c-9a",
      "roll": 6,
      "guardian": "ဦးသက်နှင်းစု",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-473-533-050",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.737
    },
    {
      "id": "s-027",
      "name": "မဇာဏီထွဋ်",
      "nameEn": "Ma Zar Ni Htut",
      "gender": "female",
      "email": "zar.ni.htut27@student.myschool.edu.mm",
      "phone": "09-521-463-157",
      "grade": 9,
      "section": "B",
      "classId": "c-9b",
      "roll": 6,
      "guardian": "ဦးပိုင်စိုးအောင်",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-957-414-649",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.623
    },
    {
      "id": "s-028",
      "name": "မောင်ကောင်းထက်ခန့်",
      "nameEn": "Maung Kaung Htet Khant",
      "gender": "male",
      "email": "kaung.htet.khant28@student.myschool.edu.mm",
      "phone": "09-757-491-425",
      "grade": 10,
      "section": "A",
      "classId": "c-10a",
      "roll": 6,
      "guardian": "ဦးသက်ကြည်ဖြူ",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-658-699-785",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.841
    },
    {
      "id": "s-029",
      "name": "မသက်ကြည်ဖြူ",
      "nameEn": "Ma Thet Kyi Phyu",
      "gender": "female",
      "email": "thet.kyi.phyu29@student.myschool.edu.mm",
      "phone": "09-571-756-176",
      "grade": 10,
      "section": "B",
      "classId": "c-10b",
      "roll": 6,
      "guardian": "ဦးနိုင်လင်းအောင်",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-916-442-918",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.898
    },
    {
      "id": "s-030",
      "name": "မောင်ဝေဖြိုးဟိန်း",
      "nameEn": "Maung Wai Phyoe Hein",
      "gender": "male",
      "email": "wai.phyoe.hein30@student.myschool.edu.mm",
      "phone": "09-135-615-231",
      "grade": 11,
      "section": "A",
      "classId": "c-11a",
      "roll": 6,
      "guardian": "ဦးမင်းခန့်",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-035-287-297",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.942
    },
    {
      "id": "s-031",
      "name": "မအောင်သီရိ",
      "nameEn": "Ma Aung Thiri",
      "gender": "female",
      "email": "aung.thiri31@student.myschool.edu.mm",
      "phone": "09-549-860-095",
      "grade": 9,
      "section": "A",
      "classId": "c-9a",
      "roll": 7,
      "guardian": "ဦးအိအိခိုင်",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-249-309-717",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.631
    },
    {
      "id": "s-032",
      "name": "မောင်သက်နောင်",
      "nameEn": "Maung Thet Naung",
      "gender": "male",
      "email": "thet.naung32@student.myschool.edu.mm",
      "phone": "09-391-441-392",
      "grade": 9,
      "section": "B",
      "classId": "c-9b",
      "roll": 7,
      "guardian": "ဦးမျိုးမင်းထူး",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-780-736-939",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.631
    },
    {
      "id": "s-033",
      "name": "မမိုးနံ့သာ",
      "nameEn": "Ma Moe Nant Thar",
      "gender": "female",
      "email": "moe.nant.thar33@student.myschool.edu.mm",
      "phone": "09-827-038-608",
      "grade": 10,
      "section": "A",
      "classId": "c-10a",
      "roll": 7,
      "guardian": "ဦးရည်မွန်",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-586-235-525",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.621
    },
    {
      "id": "s-034",
      "name": "မောင်ဇင်မင်းထိုက်",
      "nameEn": "Maung Zin Min Thike",
      "gender": "male",
      "email": "zin.min.thike34@student.myschool.edu.mm",
      "phone": "09-674-110-696",
      "grade": 10,
      "section": "B",
      "classId": "c-10b",
      "roll": 7,
      "guardian": "ဦးဝေဖြိုးဟိန်း",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-067-730-307",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.743
    },
    {
      "id": "s-035",
      "name": "မထက်ထက်အောင်",
      "nameEn": "Ma Htet Htet Aung",
      "gender": "female",
      "email": "htet.htet.aung35@student.myschool.edu.mm",
      "phone": "09-760-645-063",
      "grade": 11,
      "section": "A",
      "classId": "c-11a",
      "roll": 7,
      "guardian": "ဦးဖြူစင်မြတ်",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-338-013-590",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.959
    },
    {
      "id": "s-036",
      "name": "မောင်နိုင်လင်းအောင်",
      "nameEn": "Maung Naing Lin Aung",
      "gender": "male",
      "email": "naing.lin.aung36@student.myschool.edu.mm",
      "phone": "09-750-944-585",
      "grade": 9,
      "section": "A",
      "classId": "c-9a",
      "roll": 8,
      "guardian": "ဦးနန္ဒာလင်း",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-767-751-097",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.679
    },
    {
      "id": "s-037",
      "name": "မဖြူစင်မြတ်",
      "nameEn": "Ma Phyu Sin Myat",
      "gender": "female",
      "email": "phyu.sin.myat37@student.myschool.edu.mm",
      "phone": "09-878-972-666",
      "grade": 9,
      "section": "B",
      "classId": "c-9b",
      "roll": 8,
      "guardian": "ဦးနေမင်းထက်",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-044-857-836",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.505
    },
    {
      "id": "s-038",
      "name": "မောင်သက်လွင်ဦး",
      "nameEn": "Maung Thet Lwin Oo",
      "gender": "male",
      "email": "thet.lwin.oo38@student.myschool.edu.mm",
      "phone": "09-019-708-296",
      "grade": 10,
      "section": "A",
      "classId": "c-10a",
      "roll": 8,
      "guardian": "ဦးပန်းဖြေဖြေ",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-655-475-245",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.836
    },
    {
      "id": "s-039",
      "name": "မခိုင်စန္ဒာ",
      "nameEn": "Ma Khaing Sandar",
      "gender": "female",
      "email": "khaing.sandar39@student.myschool.edu.mm",
      "phone": "09-053-281-180",
      "grade": 10,
      "section": "B",
      "classId": "c-10b",
      "roll": 8,
      "guardian": "ဦးရဲထွန်းနိုင်",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-766-641-119",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.701
    },
    {
      "id": "s-040",
      "name": "မောင်ဝဏ္ဏကျော်ထင်",
      "nameEn": "Maung Wunna Kyaw Htin",
      "gender": "male",
      "email": "wunna.kyaw.htin40@student.myschool.edu.mm",
      "phone": "09-160-210-983",
      "grade": 11,
      "section": "A",
      "classId": "c-11a",
      "roll": 8,
      "guardian": "ဦးအောင်သီရိ",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-548-092-452",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.844
    },
    {
      "id": "s-041",
      "name": "မရွှေစန္ဒီ",
      "nameEn": "Ma Shwe Sandi",
      "gender": "female",
      "email": "shwe.sandi41@student.myschool.edu.mm",
      "phone": "09-767-431-884",
      "grade": 9,
      "section": "A",
      "classId": "c-9a",
      "roll": 9,
      "guardian": "ဦးသက်လွင်ဦး",
      "guardianRelation": "ဖခင်",
      "guardianPhone": "09-218-719-612",
      "joined": "2026-06-01",
      "status": "active",
      "ability": 0.622
    }
  ],
  "classes": [
    {
      "id": "c-9a",
      "name": "Grade 9 · Section A",
      "nameMm": "နဝမတန်း (က)",
      "code": "CS-9A",
      "grade": 9,
      "section": "A",
      "teacherId": "t-01",
      "subjectId": "cs",
      "room": "Computer Lab 1",
      "schedule": [
        {
          "day": "Mon",
          "dayMm": "တနင်္လာ",
          "start": "08:00",
          "end": "09:30"
        },
        {
          "day": "Thu",
          "dayMm": "ကြာသပတေး",
          "start": "08:00",
          "end": "09:30"
        }
      ],
      "studentIds": [
        "s-001",
        "s-006",
        "s-011",
        "s-016",
        "s-021",
        "s-026",
        "s-031",
        "s-036",
        "s-041"
      ],
      "lessons": [
        {
          "id": "c-9a-l1",
          "order": 1,
          "title": "ကွန်ပျူတာ၏ အခြေခံသဘောတရား",
          "titleEn": "Computer Fundamentals",
          "date": "2026-10-26",
          "completedBy": [
            "s-001",
            "s-006",
            "s-016",
            "s-021",
            "s-026",
            "s-031",
            "s-036",
            "s-041"
          ]
        },
        {
          "id": "c-9a-l2",
          "order": 2,
          "title": "ဟာ့ဒ်ဝဲနှင့် ဆော့ဖ်ဝဲ",
          "titleEn": "Hardware & Software",
          "date": "2026-10-29",
          "completedBy": [
            "s-001",
            "s-006",
            "s-011",
            "s-016",
            "s-026",
            "s-031",
            "s-036"
          ]
        },
        {
          "id": "c-9a-l3",
          "order": 3,
          "title": "လည်ပတ်မှုစနစ် (Operating System)",
          "titleEn": "Operating Systems",
          "date": "2026-11-02",
          "completedBy": [
            "s-001",
            "s-006",
            "s-011",
            "s-021",
            "s-026",
            "s-031",
            "s-036",
            "s-041"
          ]
        },
        {
          "id": "c-9a-l4",
          "order": 4,
          "title": "ကိန်းစနစ်များ — ဒွိစိန်းစနစ်",
          "titleEn": "Number Systems – Binary",
          "date": "2026-11-05",
          "completedBy": [
            "s-001",
            "s-006",
            "s-016",
            "s-021",
            "s-026",
            "s-036",
            "s-041"
          ]
        },
        {
          "id": "c-9a-l5",
          "order": 5,
          "title": "ဒွိစိန်းနှင့် ဒသမစိန်း ပြောင်းလဲခြင်း",
          "titleEn": "Binary & Decimal Conversion",
          "date": "2026-11-09",
          "completedBy": [
            "s-006",
            "s-016",
            "s-026",
            "s-031",
            "s-036",
            "s-041"
          ]
        },
        {
          "id": "c-9a-l6",
          "order": 6,
          "title": "စာစီစာရိုက်ခြင်း",
          "titleEn": "Word Processing",
          "date": "2026-11-12",
          "completedBy": [
            "s-006",
            "s-011",
            "s-016",
            "s-021",
            "s-026",
            "s-031",
            "s-036",
            "s-041"
          ]
        },
        {
          "id": "c-9a-l7",
          "order": 7,
          "title": "စာမေးပွဲကြားကာလ ပြန်လည်သုံးသပ်ခြင်း",
          "titleEn": "Revision & Quiz Preparation",
          "date": "2026-11-16",
          "completedBy": [
            "s-006",
            "s-011",
            "s-016",
            "s-021",
            "s-026",
            "s-036",
            "s-041"
          ]
        },
        {
          "id": "c-9a-l8",
          "order": 8,
          "title": "စာရင်းဇယား (Spreadsheet) အခြေခံ",
          "titleEn": "Spreadsheet Basics",
          "date": "2026-11-19",
          "completedBy": [
            "s-001",
            "s-006",
            "s-011",
            "s-016",
            "s-021",
            "s-026",
            "s-031",
            "s-036",
            "s-041"
          ]
        },
        {
          "id": "c-9a-l9",
          "order": 9,
          "title": "အင်တာနက်နှင့် အီးမေးလ်",
          "titleEn": "Internet & Email",
          "date": "2026-11-23",
          "completedBy": [
            "s-006",
            "s-011",
            "s-016",
            "s-021",
            "s-026",
            "s-031",
            "s-036"
          ]
        },
        {
          "id": "c-9a-l10",
          "order": 10,
          "title": "ဆိုက်ဘာလုံခြုံရေး",
          "titleEn": "Cyber Safety",
          "date": "2026-11-26",
          "completedBy": [
            "s-001",
            "s-006",
            "s-011",
            "s-016",
            "s-021",
            "s-026",
            "s-031",
            "s-036",
            "s-041"
          ]
        },
        {
          "id": "c-9a-l11",
          "order": 11,
          "title": "အယ်လဂိုရစ်သမ်နှင့် ဖလိုချာ့ခ်",
          "titleEn": "Algorithms & Flowcharts",
          "date": "2026-11-30",
          "completedBy": []
        },
        {
          "id": "c-9a-l12",
          "order": 12,
          "title": "Python အခြေခံ",
          "titleEn": "Python Basics",
          "date": "2026-12-03",
          "completedBy": []
        },
        {
          "id": "c-9a-l13",
          "order": 13,
          "title": "ကွန်ပျူတာ လက်တွေ့ ပရောဂျက်",
          "titleEn": "Practical Project",
          "date": "2026-12-07",
          "completedBy": []
        },
        {
          "id": "c-9a-l14",
          "order": 14,
          "title": "နှစ်ဆုံးပြန်လည်သုံးသပ်ခြင်း",
          "titleEn": "Final Revision",
          "date": "2026-12-10",
          "completedBy": []
        }
      ],
      "sessions": [
        {
          "id": "ses-c-9a-l1",
          "lessonId": "c-9a-l1",
          "date": "2026-10-26",
          "records": {
            "s-001": "absent",
            "s-006": "present",
            "s-011": "present",
            "s-016": "present",
            "s-021": "present",
            "s-026": "present",
            "s-031": "present",
            "s-036": "late",
            "s-041": "present"
          }
        },
        {
          "id": "ses-c-9a-l2",
          "lessonId": "c-9a-l2",
          "date": "2026-10-29",
          "records": {
            "s-001": "present",
            "s-006": "present",
            "s-011": "present",
            "s-016": "present",
            "s-021": "present",
            "s-026": "late",
            "s-031": "present",
            "s-036": "late",
            "s-041": "present"
          }
        },
        {
          "id": "ses-c-9a-l3",
          "lessonId": "c-9a-l3",
          "date": "2026-11-02",
          "records": {
            "s-001": "present",
            "s-006": "absent",
            "s-011": "present",
            "s-016": "present",
            "s-021": "present",
            "s-026": "present",
            "s-031": "present",
            "s-036": "present",
            "s-041": "present"
          }
        },
        {
          "id": "ses-c-9a-l4",
          "lessonId": "c-9a-l4",
          "date": "2026-11-05",
          "records": {
            "s-001": "present",
            "s-006": "present",
            "s-011": "absent",
            "s-016": "present",
            "s-021": "absent",
            "s-026": "present",
            "s-031": "present",
            "s-036": "present",
            "s-041": "present"
          }
        },
        {
          "id": "ses-c-9a-l5",
          "lessonId": "c-9a-l5",
          "date": "2026-11-09",
          "records": {
            "s-001": "present",
            "s-006": "absent",
            "s-011": "present",
            "s-016": "present",
            "s-021": "present",
            "s-026": "present",
            "s-031": "present",
            "s-036": "present",
            "s-041": "present"
          }
        },
        {
          "id": "ses-c-9a-l6",
          "lessonId": "c-9a-l6",
          "date": "2026-11-12",
          "records": {
            "s-001": "present",
            "s-006": "late",
            "s-011": "present",
            "s-016": "present",
            "s-021": "present",
            "s-026": "present",
            "s-031": "present",
            "s-036": "present",
            "s-041": "present"
          }
        },
        {
          "id": "ses-c-9a-l7",
          "lessonId": "c-9a-l7",
          "date": "2026-11-16",
          "records": {
            "s-001": "absent",
            "s-006": "present",
            "s-011": "present",
            "s-016": "present",
            "s-021": "present",
            "s-026": "present",
            "s-031": "present",
            "s-036": "present",
            "s-041": "present"
          }
        },
        {
          "id": "ses-c-9a-l8",
          "lessonId": "c-9a-l8",
          "date": "2026-11-19",
          "records": {
            "s-001": "present",
            "s-006": "present",
            "s-011": "present",
            "s-016": "present",
            "s-021": "present",
            "s-026": "present",
            "s-031": "present",
            "s-036": "present",
            "s-041": "present"
          }
        },
        {
          "id": "ses-c-9a-l9",
          "lessonId": "c-9a-l9",
          "date": "2026-11-23",
          "records": {
            "s-001": "absent",
            "s-006": "present",
            "s-011": "present",
            "s-016": "present",
            "s-021": "late",
            "s-026": "present",
            "s-031": "present",
            "s-036": "present",
            "s-041": "present"
          }
        },
        {
          "id": "ses-c-9a-l10",
          "lessonId": "c-9a-l10",
          "date": "2026-11-26",
          "records": {
            "s-001": "present",
            "s-006": "present",
            "s-011": "present",
            "s-016": "present",
            "s-021": "present",
            "s-026": "present",
            "s-031": "present",
            "s-036": "present",
            "s-041": "present"
          }
        }
      ],
      "assessments": [
        {
          "id": "c-9a-a1",
          "title": "ပထမ အစမ်းမေးခွန်း",
          "titleEn": "Quiz 1",
          "date": "2026-10-30",
          "maxScore": 20,
          "type": "quiz",
          "scores": {
            "s-001": 12.5,
            "s-006": 18,
            "s-011": 10,
            "s-016": 9.5,
            "s-021": 15,
            "s-026": 15.5,
            "s-031": 12,
            "s-036": 13.5,
            "s-041": 13
          }
        },
        {
          "id": "c-9a-a2",
          "title": "ဒုတိယ အစမ်းမေးခွန်း",
          "titleEn": "Quiz 2",
          "date": "2026-11-13",
          "maxScore": 20,
          "type": "quiz",
          "scores": {
            "s-001": 13.5,
            "s-006": 16.5,
            "s-011": 12.5,
            "s-016": 9.5,
            "s-021": 14,
            "s-026": 13.5,
            "s-031": 11,
            "s-036": 12.5,
            "s-041": 13.5
          }
        },
        {
          "id": "c-9a-a3",
          "title": "လက်တွေ့ စမ်းသပ်မှု",
          "titleEn": "Practical Test",
          "date": "2026-11-20",
          "maxScore": 30,
          "type": "practical",
          "scores": {
            "s-001": 18.5,
            "s-006": 25.5,
            "s-011": 19,
            "s-016": 13,
            "s-021": 20,
            "s-026": 21.5,
            "s-031": 20,
            "s-036": 18,
            "s-041": 18.5
          }
        },
        {
          "id": "c-9a-a4",
          "title": "နှစ်ဝက်စာမေးပွဲ",
          "titleEn": "Mid-term Examination",
          "date": "2026-11-27",
          "maxScore": 50,
          "type": "exam",
          "scores": {
            "s-001": 34.5,
            "s-006": 45.5,
            "s-011": 32,
            "s-016": 28.5,
            "s-021": 38,
            "s-026": 38,
            "s-031": 33,
            "s-036": 36.5,
            "s-041": 28
          }
        },
        {
          "id": "c-9a-a5",
          "title": "ပရောဂျက် အကဲဖြတ်ခြင်း",
          "titleEn": "Project Assessment",
          "date": "2026-12-11",
          "maxScore": 40,
          "type": "project",
          "scores": {}
        }
      ]
    },
    {
      "id": "c-9b",
      "name": "Grade 9 · Section B",
      "nameMm": "နဝမတန်း (ခ)",
      "code": "CS-9B",
      "grade": 9,
      "section": "B",
      "teacherId": "t-02",
      "subjectId": "cs",
      "room": "Computer Lab 1",
      "schedule": [
        {
          "day": "Mon",
          "dayMm": "တနင်္လာ",
          "start": "10:00",
          "end": "11:30"
        },
        {
          "day": "Thu",
          "dayMm": "ကြာသပတေး",
          "start": "10:00",
          "end": "11:30"
        }
      ],
      "studentIds": [
        "s-002",
        "s-007",
        "s-012",
        "s-017",
        "s-022",
        "s-027",
        "s-032",
        "s-037"
      ],
      "lessons": [
        {
          "id": "c-9b-l1",
          "order": 1,
          "title": "ကွန်ပျူတာ၏ အခြေခံသဘောတရား",
          "titleEn": "Computer Fundamentals",
          "date": "2026-10-26",
          "completedBy": [
            "s-002",
            "s-007",
            "s-012",
            "s-017",
            "s-022",
            "s-027"
          ]
        },
        {
          "id": "c-9b-l2",
          "order": 2,
          "title": "ဟာ့ဒ်ဝဲနှင့် ဆော့ဖ်ဝဲ",
          "titleEn": "Hardware & Software",
          "date": "2026-10-29",
          "completedBy": [
            "s-002",
            "s-007",
            "s-012",
            "s-022",
            "s-027",
            "s-032",
            "s-037"
          ]
        },
        {
          "id": "c-9b-l3",
          "order": 3,
          "title": "လည်ပတ်မှုစနစ် (Operating System)",
          "titleEn": "Operating Systems",
          "date": "2026-11-02",
          "completedBy": [
            "s-002",
            "s-007",
            "s-012",
            "s-017",
            "s-022",
            "s-027",
            "s-032"
          ]
        },
        {
          "id": "c-9b-l4",
          "order": 4,
          "title": "ကိန်းစနစ်များ — ဒွိစိန်းစနစ်",
          "titleEn": "Number Systems – Binary",
          "date": "2026-11-05",
          "completedBy": [
            "s-002",
            "s-007",
            "s-017",
            "s-022",
            "s-027",
            "s-032"
          ]
        },
        {
          "id": "c-9b-l5",
          "order": 5,
          "title": "ဒွိစိန်းနှင့် ဒသမစိန်း ပြောင်းလဲခြင်း",
          "titleEn": "Binary & Decimal Conversion",
          "date": "2026-11-09",
          "completedBy": [
            "s-007",
            "s-012",
            "s-017",
            "s-022",
            "s-027",
            "s-032",
            "s-037"
          ]
        },
        {
          "id": "c-9b-l6",
          "order": 6,
          "title": "စာစီစာရိုက်ခြင်း",
          "titleEn": "Word Processing",
          "date": "2026-11-12",
          "completedBy": [
            "s-002",
            "s-007",
            "s-012",
            "s-017",
            "s-022",
            "s-027",
            "s-032"
          ]
        },
        {
          "id": "c-9b-l7",
          "order": 7,
          "title": "စာမေးပွဲကြားကာလ ပြန်လည်သုံးသပ်ခြင်း",
          "titleEn": "Revision & Quiz Preparation",
          "date": "2026-11-16",
          "completedBy": [
            "s-002",
            "s-007",
            "s-012",
            "s-017",
            "s-022",
            "s-027",
            "s-032"
          ]
        },
        {
          "id": "c-9b-l8",
          "order": 8,
          "title": "စာရင်းဇယား (Spreadsheet) အခြေခံ",
          "titleEn": "Spreadsheet Basics",
          "date": "2026-11-19",
          "completedBy": [
            "s-002",
            "s-007",
            "s-012",
            "s-017",
            "s-027",
            "s-032",
            "s-037"
          ]
        },
        {
          "id": "c-9b-l9",
          "order": 9,
          "title": "အင်တာနက်နှင့် အီးမေးလ်",
          "titleEn": "Internet & Email",
          "date": "2026-11-23",
          "completedBy": [
            "s-002",
            "s-007",
            "s-012",
            "s-022",
            "s-027",
            "s-032"
          ]
        },
        {
          "id": "c-9b-l10",
          "order": 10,
          "title": "ဆိုက်ဘာလုံခြုံရေး",
          "titleEn": "Cyber Safety",
          "date": "2026-11-26",
          "completedBy": [
            "s-002",
            "s-022",
            "s-027",
            "s-032",
            "s-037"
          ]
        },
        {
          "id": "c-9b-l11",
          "order": 11,
          "title": "အယ်လဂိုရစ်သမ်နှင့် ဖလိုချာ့ခ်",
          "titleEn": "Algorithms & Flowcharts",
          "date": "2026-11-30",
          "completedBy": []
        },
        {
          "id": "c-9b-l12",
          "order": 12,
          "title": "Python အခြေခံ",
          "titleEn": "Python Basics",
          "date": "2026-12-03",
          "completedBy": []
        },
        {
          "id": "c-9b-l13",
          "order": 13,
          "title": "ကွန်ပျူတာ လက်တွေ့ ပရောဂျက်",
          "titleEn": "Practical Project",
          "date": "2026-12-07",
          "completedBy": []
        },
        {
          "id": "c-9b-l14",
          "order": 14,
          "title": "နှစ်ဆုံးပြန်လည်သုံးသပ်ခြင်း",
          "titleEn": "Final Revision",
          "date": "2026-12-10",
          "completedBy": []
        }
      ],
      "sessions": [
        {
          "id": "ses-c-9b-l1",
          "lessonId": "c-9b-l1",
          "date": "2026-10-26",
          "records": {
            "s-002": "present",
            "s-007": "present",
            "s-012": "present",
            "s-017": "present",
            "s-022": "present",
            "s-027": "present",
            "s-032": "present",
            "s-037": "absent"
          }
        },
        {
          "id": "ses-c-9b-l2",
          "lessonId": "c-9b-l2",
          "date": "2026-10-29",
          "records": {
            "s-002": "present",
            "s-007": "present",
            "s-012": "present",
            "s-017": "present",
            "s-022": "present",
            "s-027": "present",
            "s-032": "late",
            "s-037": "present"
          }
        },
        {
          "id": "ses-c-9b-l3",
          "lessonId": "c-9b-l3",
          "date": "2026-11-02",
          "records": {
            "s-002": "present",
            "s-007": "present",
            "s-012": "absent",
            "s-017": "present",
            "s-022": "present",
            "s-027": "present",
            "s-032": "present",
            "s-037": "present"
          }
        },
        {
          "id": "ses-c-9b-l4",
          "lessonId": "c-9b-l4",
          "date": "2026-11-05",
          "records": {
            "s-002": "present",
            "s-007": "present",
            "s-012": "present",
            "s-017": "present",
            "s-022": "present",
            "s-027": "present",
            "s-032": "present",
            "s-037": "present"
          }
        },
        {
          "id": "ses-c-9b-l5",
          "lessonId": "c-9b-l5",
          "date": "2026-11-09",
          "records": {
            "s-002": "present",
            "s-007": "present",
            "s-012": "present",
            "s-017": "present",
            "s-022": "absent",
            "s-027": "present",
            "s-032": "present",
            "s-037": "present"
          }
        },
        {
          "id": "ses-c-9b-l6",
          "lessonId": "c-9b-l6",
          "date": "2026-11-12",
          "records": {
            "s-002": "absent",
            "s-007": "present",
            "s-012": "absent",
            "s-017": "present",
            "s-022": "present",
            "s-027": "present",
            "s-032": "present",
            "s-037": "present"
          }
        },
        {
          "id": "ses-c-9b-l7",
          "lessonId": "c-9b-l7",
          "date": "2026-11-16",
          "records": {
            "s-002": "present",
            "s-007": "present",
            "s-012": "present",
            "s-017": "absent",
            "s-022": "present",
            "s-027": "present",
            "s-032": "present",
            "s-037": "late"
          }
        },
        {
          "id": "ses-c-9b-l8",
          "lessonId": "c-9b-l8",
          "date": "2026-11-19",
          "records": {
            "s-002": "present",
            "s-007": "late",
            "s-012": "present",
            "s-017": "present",
            "s-022": "present",
            "s-027": "present",
            "s-032": "present",
            "s-037": "present"
          }
        },
        {
          "id": "ses-c-9b-l9",
          "lessonId": "c-9b-l9",
          "date": "2026-11-23",
          "records": {
            "s-002": "present",
            "s-007": "present",
            "s-012": "present",
            "s-017": "present",
            "s-022": "late",
            "s-027": "present",
            "s-032": "present",
            "s-037": "present"
          }
        },
        {
          "id": "ses-c-9b-l10",
          "lessonId": "c-9b-l10",
          "date": "2026-11-26",
          "records": {
            "s-002": "present",
            "s-007": "present",
            "s-012": "present",
            "s-017": "present",
            "s-022": "present",
            "s-027": "present",
            "s-032": "present",
            "s-037": "present"
          }
        }
      ],
      "assessments": [
        {
          "id": "c-9b-a1",
          "title": "ပထမ အစမ်းမေးခွန်း",
          "titleEn": "Quiz 1",
          "date": "2026-10-30",
          "maxScore": 20,
          "type": "quiz",
          "scores": {
            "s-002": 17.5,
            "s-007": 19.5,
            "s-012": 13,
            "s-017": 11.5,
            "s-022": 19,
            "s-027": 12.5,
            "s-032": 12.5,
            "s-037": 10
          }
        },
        {
          "id": "c-9b-a2",
          "title": "ဒုတိယ အစမ်းမေးခွန်း",
          "titleEn": "Quiz 2",
          "date": "2026-11-13",
          "maxScore": 20,
          "type": "quiz",
          "scores": {
            "s-002": 18,
            "s-007": 17,
            "s-012": null,
            "s-017": 9.5,
            "s-022": 18,
            "s-027": 13,
            "s-032": 12,
            "s-037": null
          }
        },
        {
          "id": "c-9b-a3",
          "title": "လက်တွေ့ စမ်းသပ်မှု",
          "titleEn": "Practical Test",
          "date": "2026-11-20",
          "maxScore": 30,
          "type": "practical",
          "scores": {
            "s-002": 24.5,
            "s-007": 29,
            "s-012": 17,
            "s-017": 14.5,
            "s-022": 25.5,
            "s-027": 19.5,
            "s-032": 18,
            "s-037": 16.5
          }
        },
        {
          "id": "c-9b-a4",
          "title": "နှစ်ဝက်စာမေးပွဲ",
          "titleEn": "Mid-term Examination",
          "date": "2026-11-27",
          "maxScore": 50,
          "type": "exam",
          "scores": {
            "s-002": 43,
            "s-007": 44.5,
            "s-012": 33.5,
            "s-017": 28,
            "s-022": 42,
            "s-027": null,
            "s-032": 34,
            "s-037": 28
          }
        },
        {
          "id": "c-9b-a5",
          "title": "ပရောဂျက် အကဲဖြတ်ခြင်း",
          "titleEn": "Project Assessment",
          "date": "2026-12-11",
          "maxScore": 40,
          "type": "project",
          "scores": {}
        }
      ]
    },
    {
      "id": "c-10a",
      "name": "Grade 10 · Section A",
      "nameMm": "ဒသမတန်း (က)",
      "code": "CS-10A",
      "grade": 10,
      "section": "A",
      "teacherId": "t-03",
      "subjectId": "cs",
      "room": "Computer Lab 2",
      "schedule": [
        {
          "day": "Mon",
          "dayMm": "တနင်္လာ",
          "start": "13:00",
          "end": "14:30"
        },
        {
          "day": "Thu",
          "dayMm": "ကြာသပတေး",
          "start": "13:00",
          "end": "14:30"
        }
      ],
      "studentIds": [
        "s-003",
        "s-008",
        "s-013",
        "s-018",
        "s-023",
        "s-028",
        "s-033",
        "s-038"
      ],
      "lessons": [
        {
          "id": "c-10a-l1",
          "order": 1,
          "title": "Python ပြန်လည်သုံးသပ်ခြင်း",
          "titleEn": "Python Review",
          "date": "2026-10-26",
          "completedBy": [
            "s-003",
            "s-008",
            "s-013",
            "s-018",
            "s-023",
            "s-028",
            "s-033",
            "s-038"
          ]
        },
        {
          "id": "c-10a-l2",
          "order": 2,
          "title": "ကိန်းရှင် (Variables) နှင့် ဒေတာအမျိုးအစားများ",
          "titleEn": "Variables & Data Types",
          "date": "2026-10-29",
          "completedBy": [
            "s-003",
            "s-008",
            "s-013",
            "s-018",
            "s-023",
            "s-028",
            "s-038"
          ]
        },
        {
          "id": "c-10a-l3",
          "order": 3,
          "title": "သွင်းအားစုနှင့် ထုတ်အား",
          "titleEn": "Input & Output",
          "date": "2026-11-02",
          "completedBy": [
            "s-003",
            "s-008",
            "s-013",
            "s-018",
            "s-023",
            "s-028",
            "s-033",
            "s-038"
          ]
        },
        {
          "id": "c-10a-l4",
          "order": 4,
          "title": "အခြေအနေစစ်ဆေးခြင်း",
          "titleEn": "Conditional Statements",
          "date": "2026-11-05",
          "completedBy": [
            "s-008",
            "s-013",
            "s-018",
            "s-023",
            "s-028",
            "s-038"
          ]
        },
        {
          "id": "c-10a-l5",
          "order": 5,
          "title": "ကွင်းများ (Loops)",
          "titleEn": "Loops",
          "date": "2026-11-09",
          "completedBy": [
            "s-008",
            "s-013",
            "s-023",
            "s-028",
            "s-038"
          ]
        },
        {
          "id": "c-10a-l6",
          "order": 6,
          "title": "ဖန်ရှင်များ (Functions)",
          "titleEn": "Functions",
          "date": "2026-11-12",
          "completedBy": [
            "s-003",
            "s-013",
            "s-018",
            "s-023",
            "s-028",
            "s-033",
            "s-038"
          ]
        },
        {
          "id": "c-10a-l7",
          "order": 7,
          "title": "စာမေးပွဲကြားကာလ ပြန်လည်သုံးသပ်ခြင်း",
          "titleEn": "Revision & Quiz Preparation",
          "date": "2026-11-16",
          "completedBy": [
            "s-008",
            "s-013",
            "s-018",
            "s-023",
            "s-028",
            "s-033",
            "s-038"
          ]
        },
        {
          "id": "c-10a-l8",
          "order": 8,
          "title": "အခင်းများ (Arrays / Lists)",
          "titleEn": "Arrays & Lists",
          "date": "2026-11-19",
          "completedBy": [
            "s-003",
            "s-008",
            "s-013",
            "s-018",
            "s-023",
            "s-033",
            "s-038"
          ]
        },
        {
          "id": "c-10a-l9",
          "order": 9,
          "title": "ဒေတာဘေ့စ် အခြေခံ",
          "titleEn": "Database Basics",
          "date": "2026-11-23",
          "completedBy": [
            "s-008",
            "s-013",
            "s-018",
            "s-023",
            "s-028",
            "s-033",
            "s-038"
          ]
        },
        {
          "id": "c-10a-l10",
          "order": 10,
          "title": "SQL အခြေခံ",
          "titleEn": "SQL Basics",
          "date": "2026-11-26",
          "completedBy": [
            "s-013",
            "s-018",
            "s-023",
            "s-028",
            "s-033",
            "s-038"
          ]
        },
        {
          "id": "c-10a-l11",
          "order": 11,
          "title": "ကွန်ပျူတာ ကွန်ရက်",
          "titleEn": "Computer Networks",
          "date": "2026-11-30",
          "completedBy": []
        },
        {
          "id": "c-10a-l12",
          "order": 12,
          "title": "HTML နှင့် CSS",
          "titleEn": "HTML & CSS",
          "date": "2026-12-03",
          "completedBy": []
        },
        {
          "id": "c-10a-l13",
          "order": 13,
          "title": "ဝဘ်စာမျက်နှာ ပရောဂျက်",
          "titleEn": "Web Page Project",
          "date": "2026-12-07",
          "completedBy": []
        },
        {
          "id": "c-10a-l14",
          "order": 14,
          "title": "နှစ်ဆုံးပြန်လည်သုံးသပ်ခြင်း",
          "titleEn": "Final Revision",
          "date": "2026-12-10",
          "completedBy": []
        }
      ],
      "sessions": [
        {
          "id": "ses-c-10a-l1",
          "lessonId": "c-10a-l1",
          "date": "2026-10-26",
          "records": {
            "s-003": "present",
            "s-008": "present",
            "s-013": "present",
            "s-018": "present",
            "s-023": "present",
            "s-028": "present",
            "s-033": "present",
            "s-038": "present"
          }
        },
        {
          "id": "ses-c-10a-l2",
          "lessonId": "c-10a-l2",
          "date": "2026-10-29",
          "records": {
            "s-003": "present",
            "s-008": "present",
            "s-013": "present",
            "s-018": "absent",
            "s-023": "present",
            "s-028": "present",
            "s-033": "present",
            "s-038": "present"
          }
        },
        {
          "id": "ses-c-10a-l3",
          "lessonId": "c-10a-l3",
          "date": "2026-11-02",
          "records": {
            "s-003": "present",
            "s-008": "present",
            "s-013": "present",
            "s-018": "present",
            "s-023": "present",
            "s-028": "present",
            "s-033": "present",
            "s-038": "present"
          }
        },
        {
          "id": "ses-c-10a-l4",
          "lessonId": "c-10a-l4",
          "date": "2026-11-05",
          "records": {
            "s-003": "present",
            "s-008": "present",
            "s-013": "present",
            "s-018": "present",
            "s-023": "present",
            "s-028": "present",
            "s-033": "present",
            "s-038": "present"
          }
        },
        {
          "id": "ses-c-10a-l5",
          "lessonId": "c-10a-l5",
          "date": "2026-11-09",
          "records": {
            "s-003": "present",
            "s-008": "present",
            "s-013": "present",
            "s-018": "present",
            "s-023": "present",
            "s-028": "absent",
            "s-033": "late",
            "s-038": "present"
          }
        },
        {
          "id": "ses-c-10a-l6",
          "lessonId": "c-10a-l6",
          "date": "2026-11-12",
          "records": {
            "s-003": "present",
            "s-008": "present",
            "s-013": "present",
            "s-018": "late",
            "s-023": "present",
            "s-028": "present",
            "s-033": "present",
            "s-038": "present"
          }
        },
        {
          "id": "ses-c-10a-l7",
          "lessonId": "c-10a-l7",
          "date": "2026-11-16",
          "records": {
            "s-003": "present",
            "s-008": "present",
            "s-013": "absent",
            "s-018": "present",
            "s-023": "present",
            "s-028": "present",
            "s-033": "present",
            "s-038": "late"
          }
        },
        {
          "id": "ses-c-10a-l8",
          "lessonId": "c-10a-l8",
          "date": "2026-11-19",
          "records": {
            "s-003": "present",
            "s-008": "present",
            "s-013": "present",
            "s-018": "present",
            "s-023": "present",
            "s-028": "present",
            "s-033": "present",
            "s-038": "present"
          }
        },
        {
          "id": "ses-c-10a-l9",
          "lessonId": "c-10a-l9",
          "date": "2026-11-23",
          "records": {
            "s-003": "present",
            "s-008": "present",
            "s-013": "present",
            "s-018": "present",
            "s-023": "absent",
            "s-028": "present",
            "s-033": "present",
            "s-038": "late"
          }
        },
        {
          "id": "ses-c-10a-l10",
          "lessonId": "c-10a-l10",
          "date": "2026-11-26",
          "records": {
            "s-003": "present",
            "s-008": "present",
            "s-013": "present",
            "s-018": "present",
            "s-023": "present",
            "s-028": "present",
            "s-033": "present",
            "s-038": "present"
          }
        }
      ],
      "assessments": [
        {
          "id": "c-10a-a1",
          "title": "ပထမ အစမ်းမေးခွန်း",
          "titleEn": "Quiz 1",
          "date": "2026-10-30",
          "maxScore": 20,
          "type": "quiz",
          "scores": {
            "s-003": 14.5,
            "s-008": 14,
            "s-013": 17.5,
            "s-018": 17,
            "s-023": 17,
            "s-028": 14.5,
            "s-033": 12.5,
            "s-038": 17
          }
        },
        {
          "id": "c-10a-a2",
          "title": "ဒုတိယ အစမ်းမေးခွန်း",
          "titleEn": "Quiz 2",
          "date": "2026-11-13",
          "maxScore": 20,
          "type": "quiz",
          "scores": {
            "s-003": 14,
            "s-008": null,
            "s-013": 19,
            "s-018": 17.5,
            "s-023": 16,
            "s-028": 15.5,
            "s-033": 13,
            "s-038": 16
          }
        },
        {
          "id": "c-10a-a3",
          "title": "လက်တွေ့ စမ်းသပ်မှု",
          "titleEn": "Practical Test",
          "date": "2026-11-20",
          "maxScore": 30,
          "type": "practical",
          "scores": {
            "s-003": 22.5,
            "s-008": 20.5,
            "s-013": null,
            "s-018": 29,
            "s-023": 24.5,
            "s-028": 26.5,
            "s-033": 18,
            "s-038": 24
          }
        },
        {
          "id": "c-10a-a4",
          "title": "နှစ်ဝက်စာမေးပွဲ",
          "titleEn": "Mid-term Examination",
          "date": "2026-11-27",
          "maxScore": 50,
          "type": "exam",
          "scores": {
            "s-003": 35.5,
            "s-008": 32.5,
            "s-013": 47.5,
            "s-018": 43.5,
            "s-023": 47,
            "s-028": 38.5,
            "s-033": 32,
            "s-038": 37.5
          }
        },
        {
          "id": "c-10a-a5",
          "title": "ပရောဂျက် အကဲဖြတ်ခြင်း",
          "titleEn": "Project Assessment",
          "date": "2026-12-11",
          "maxScore": 40,
          "type": "project",
          "scores": {}
        }
      ]
    },
    {
      "id": "c-10b",
      "name": "Grade 10 · Section B",
      "nameMm": "ဒသမတန်း (ခ)",
      "code": "CS-10B",
      "grade": 10,
      "section": "B",
      "teacherId": "t-04",
      "subjectId": "cs",
      "room": "Computer Lab 2",
      "schedule": [
        {
          "day": "Mon",
          "dayMm": "တနင်္လာ",
          "start": "15:00",
          "end": "16:30"
        },
        {
          "day": "Thu",
          "dayMm": "ကြာသပတေး",
          "start": "15:00",
          "end": "16:30"
        }
      ],
      "studentIds": [
        "s-004",
        "s-009",
        "s-014",
        "s-019",
        "s-024",
        "s-029",
        "s-034",
        "s-039"
      ],
      "lessons": [
        {
          "id": "c-10b-l1",
          "order": 1,
          "title": "Python ပြန်လည်သုံးသပ်ခြင်း",
          "titleEn": "Python Review",
          "date": "2026-10-26",
          "completedBy": [
            "s-004",
            "s-009",
            "s-014",
            "s-019",
            "s-024",
            "s-029",
            "s-034",
            "s-039"
          ]
        },
        {
          "id": "c-10b-l2",
          "order": 2,
          "title": "ကိန်းရှင် (Variables) နှင့် ဒေတာအမျိုးအစားများ",
          "titleEn": "Variables & Data Types",
          "date": "2026-10-29",
          "completedBy": [
            "s-004",
            "s-009",
            "s-014",
            "s-019",
            "s-024",
            "s-029",
            "s-039"
          ]
        },
        {
          "id": "c-10b-l3",
          "order": 3,
          "title": "သွင်းအားစုနှင့် ထုတ်အား",
          "titleEn": "Input & Output",
          "date": "2026-11-02",
          "completedBy": [
            "s-004",
            "s-009",
            "s-014",
            "s-019",
            "s-024",
            "s-029",
            "s-034"
          ]
        },
        {
          "id": "c-10b-l4",
          "order": 4,
          "title": "အခြေအနေစစ်ဆေးခြင်း",
          "titleEn": "Conditional Statements",
          "date": "2026-11-05",
          "completedBy": [
            "s-004",
            "s-009",
            "s-019",
            "s-024",
            "s-029",
            "s-034",
            "s-039"
          ]
        },
        {
          "id": "c-10b-l5",
          "order": 5,
          "title": "ကွင်းများ (Loops)",
          "titleEn": "Loops",
          "date": "2026-11-09",
          "completedBy": [
            "s-004",
            "s-009",
            "s-014",
            "s-019",
            "s-024",
            "s-029",
            "s-039"
          ]
        },
        {
          "id": "c-10b-l6",
          "order": 6,
          "title": "ဖန်ရှင်များ (Functions)",
          "titleEn": "Functions",
          "date": "2026-11-12",
          "completedBy": [
            "s-009",
            "s-014",
            "s-019",
            "s-024",
            "s-029",
            "s-034",
            "s-039"
          ]
        },
        {
          "id": "c-10b-l7",
          "order": 7,
          "title": "စာမေးပွဲကြားကာလ ပြန်လည်သုံးသပ်ခြင်း",
          "titleEn": "Revision & Quiz Preparation",
          "date": "2026-11-16",
          "completedBy": [
            "s-004",
            "s-009",
            "s-014",
            "s-019",
            "s-024",
            "s-029",
            "s-034",
            "s-039"
          ]
        },
        {
          "id": "c-10b-l8",
          "order": 8,
          "title": "အခင်းများ (Arrays / Lists)",
          "titleEn": "Arrays & Lists",
          "date": "2026-11-19",
          "completedBy": [
            "s-004",
            "s-014",
            "s-019",
            "s-024",
            "s-029",
            "s-034",
            "s-039"
          ]
        },
        {
          "id": "c-10b-l9",
          "order": 9,
          "title": "ဒေတာဘေ့စ် အခြေခံ",
          "titleEn": "Database Basics",
          "date": "2026-11-23",
          "completedBy": [
            "s-004",
            "s-009",
            "s-014",
            "s-019",
            "s-024",
            "s-034",
            "s-039"
          ]
        },
        {
          "id": "c-10b-l10",
          "order": 10,
          "title": "SQL အခြေခံ",
          "titleEn": "SQL Basics",
          "date": "2026-11-26",
          "completedBy": [
            "s-004",
            "s-009",
            "s-014",
            "s-019",
            "s-024",
            "s-029",
            "s-034",
            "s-039"
          ]
        },
        {
          "id": "c-10b-l11",
          "order": 11,
          "title": "ကွန်ပျူတာ ကွန်ရက်",
          "titleEn": "Computer Networks",
          "date": "2026-11-30",
          "completedBy": []
        },
        {
          "id": "c-10b-l12",
          "order": 12,
          "title": "HTML နှင့် CSS",
          "titleEn": "HTML & CSS",
          "date": "2026-12-03",
          "completedBy": []
        },
        {
          "id": "c-10b-l13",
          "order": 13,
          "title": "ဝဘ်စာမျက်နှာ ပရောဂျက်",
          "titleEn": "Web Page Project",
          "date": "2026-12-07",
          "completedBy": []
        },
        {
          "id": "c-10b-l14",
          "order": 14,
          "title": "နှစ်ဆုံးပြန်လည်သုံးသပ်ခြင်း",
          "titleEn": "Final Revision",
          "date": "2026-12-10",
          "completedBy": []
        }
      ],
      "sessions": [
        {
          "id": "ses-c-10b-l1",
          "lessonId": "c-10b-l1",
          "date": "2026-10-26",
          "records": {
            "s-004": "present",
            "s-009": "present",
            "s-014": "present",
            "s-019": "present",
            "s-024": "late",
            "s-029": "absent",
            "s-034": "present",
            "s-039": "present"
          }
        },
        {
          "id": "ses-c-10b-l2",
          "lessonId": "c-10b-l2",
          "date": "2026-10-29",
          "records": {
            "s-004": "present",
            "s-009": "present",
            "s-014": "present",
            "s-019": "present",
            "s-024": "present",
            "s-029": "absent",
            "s-034": "present",
            "s-039": "present"
          }
        },
        {
          "id": "ses-c-10b-l3",
          "lessonId": "c-10b-l3",
          "date": "2026-11-02",
          "records": {
            "s-004": "present",
            "s-009": "absent",
            "s-014": "present",
            "s-019": "present",
            "s-024": "present",
            "s-029": "absent",
            "s-034": "present",
            "s-039": "present"
          }
        },
        {
          "id": "ses-c-10b-l4",
          "lessonId": "c-10b-l4",
          "date": "2026-11-05",
          "records": {
            "s-004": "present",
            "s-009": "present",
            "s-014": "present",
            "s-019": "late",
            "s-024": "present",
            "s-029": "absent",
            "s-034": "present",
            "s-039": "present"
          }
        },
        {
          "id": "ses-c-10b-l5",
          "lessonId": "c-10b-l5",
          "date": "2026-11-09",
          "records": {
            "s-004": "present",
            "s-009": "present",
            "s-014": "present",
            "s-019": "present",
            "s-024": "present",
            "s-029": "present",
            "s-034": "present",
            "s-039": "present"
          }
        },
        {
          "id": "ses-c-10b-l6",
          "lessonId": "c-10b-l6",
          "date": "2026-11-12",
          "records": {
            "s-004": "absent",
            "s-009": "present",
            "s-014": "present",
            "s-019": "present",
            "s-024": "present",
            "s-029": "present",
            "s-034": "present",
            "s-039": "present"
          }
        },
        {
          "id": "ses-c-10b-l7",
          "lessonId": "c-10b-l7",
          "date": "2026-11-16",
          "records": {
            "s-004": "present",
            "s-009": "present",
            "s-014": "present",
            "s-019": "present",
            "s-024": "present",
            "s-029": "present",
            "s-034": "present",
            "s-039": "present"
          }
        },
        {
          "id": "ses-c-10b-l8",
          "lessonId": "c-10b-l8",
          "date": "2026-11-19",
          "records": {
            "s-004": "present",
            "s-009": "present",
            "s-014": "present",
            "s-019": "present",
            "s-024": "present",
            "s-029": "present",
            "s-034": "present",
            "s-039": "late"
          }
        },
        {
          "id": "ses-c-10b-l9",
          "lessonId": "c-10b-l9",
          "date": "2026-11-23",
          "records": {
            "s-004": "present",
            "s-009": "present",
            "s-014": "present",
            "s-019": "present",
            "s-024": "absent",
            "s-029": "present",
            "s-034": "absent",
            "s-039": "absent"
          }
        },
        {
          "id": "ses-c-10b-l10",
          "lessonId": "c-10b-l10",
          "date": "2026-11-26",
          "records": {
            "s-004": "present",
            "s-009": "present",
            "s-014": "absent",
            "s-019": "present",
            "s-024": "present",
            "s-029": "present",
            "s-034": "late",
            "s-039": "present"
          }
        }
      ],
      "assessments": [
        {
          "id": "c-10b-a1",
          "title": "ပထမ အစမ်းမေးခွန်း",
          "titleEn": "Quiz 1",
          "date": "2026-10-30",
          "maxScore": 20,
          "type": "quiz",
          "scores": {
            "s-004": 11.5,
            "s-009": 16,
            "s-014": 10,
            "s-019": 16,
            "s-024": 17.5,
            "s-029": 17.5,
            "s-034": 14,
            "s-039": 14.5
          }
        },
        {
          "id": "c-10b-a2",
          "title": "ဒုတိယ အစမ်းမေးခွန်း",
          "titleEn": "Quiz 2",
          "date": "2026-11-13",
          "maxScore": 20,
          "type": "quiz",
          "scores": {
            "s-004": 12,
            "s-009": null,
            "s-014": 11.5,
            "s-019": 18,
            "s-024": 19,
            "s-029": 15.5,
            "s-034": 13,
            "s-039": 15
          }
        },
        {
          "id": "c-10b-a3",
          "title": "လက်တွေ့ စမ်းသပ်မှု",
          "titleEn": "Practical Test",
          "date": "2026-11-20",
          "maxScore": 30,
          "type": "practical",
          "scores": {
            "s-004": 16,
            "s-009": 20,
            "s-014": 17.5,
            "s-019": 27,
            "s-024": 25,
            "s-029": 26.5,
            "s-034": 19.5,
            "s-039": 20
          }
        },
        {
          "id": "c-10b-a4",
          "title": "နှစ်ဝက်စာမေးပွဲ",
          "titleEn": "Mid-term Examination",
          "date": "2026-11-27",
          "maxScore": 50,
          "type": "exam",
          "scores": {
            "s-004": 31,
            "s-009": 36,
            "s-014": 29.5,
            "s-019": 40,
            "s-024": 49,
            "s-029": 45.5,
            "s-034": 33,
            "s-039": 30.5
          }
        },
        {
          "id": "c-10b-a5",
          "title": "ပရောဂျက် အကဲဖြတ်ခြင်း",
          "titleEn": "Project Assessment",
          "date": "2026-12-11",
          "maxScore": 40,
          "type": "project",
          "scores": {}
        }
      ]
    },
    {
      "id": "c-11a",
      "name": "Grade 11 · Section A",
      "nameMm": "ဧကာဒသမတန်း (က)",
      "code": "CS-11A",
      "grade": 11,
      "section": "A",
      "teacherId": "t-05",
      "subjectId": "cs",
      "room": "Computer Lab 3",
      "schedule": [
        {
          "day": "Mon",
          "dayMm": "တနင်္လာ",
          "start": "16:30",
          "end": "18:00"
        },
        {
          "day": "Thu",
          "dayMm": "ကြာသပတေး",
          "start": "16:30",
          "end": "18:00"
        }
      ],
      "studentIds": [
        "s-005",
        "s-010",
        "s-015",
        "s-020",
        "s-025",
        "s-030",
        "s-035",
        "s-040"
      ],
      "lessons": [
        {
          "id": "c-11a-l1",
          "order": 1,
          "title": "အဆင့်မြင့် Python",
          "titleEn": "Advanced Python",
          "date": "2026-10-26",
          "completedBy": [
            "s-005",
            "s-010",
            "s-020",
            "s-025",
            "s-030",
            "s-035",
            "s-040"
          ]
        },
        {
          "id": "c-11a-l2",
          "order": 2,
          "title": "အရာဝတ္ထု ဦးတည် ပရိုဂရမ်ရေးခြင်း (OOP)",
          "titleEn": "Object-Oriented Programming",
          "date": "2026-10-29",
          "completedBy": [
            "s-005",
            "s-010",
            "s-015",
            "s-020",
            "s-025",
            "s-030",
            "s-035",
            "s-040"
          ]
        },
        {
          "id": "c-11a-l3",
          "order": 3,
          "title": "ဒေတာဖွဲ့စည်းပုံများ",
          "titleEn": "Data Structures",
          "date": "2026-11-02",
          "completedBy": [
            "s-005",
            "s-010",
            "s-015",
            "s-020",
            "s-030",
            "s-035",
            "s-040"
          ]
        },
        {
          "id": "c-11a-l4",
          "order": 4,
          "title": "အယ်လဂိုရစ်သမ်နှင့် ရှုပ်ထွေးမှု",
          "titleEn": "Algorithms & Complexity",
          "date": "2026-11-05",
          "completedBy": [
            "s-010",
            "s-015",
            "s-020",
            "s-025",
            "s-030",
            "s-035",
            "s-040"
          ]
        },
        {
          "id": "c-11a-l5",
          "order": 5,
          "title": "ဒေတာဘေ့စ် စီမံခန့်ခွဲမှုစနစ်",
          "titleEn": "Database Management Systems",
          "date": "2026-11-09",
          "completedBy": [
            "s-005",
            "s-015",
            "s-025",
            "s-030",
            "s-035",
            "s-040"
          ]
        },
        {
          "id": "c-11a-l6",
          "order": 6,
          "title": "ကွန်ရက်နှင့် ပရိုတိုကောများ",
          "titleEn": "Networks & Protocols",
          "date": "2026-11-12",
          "completedBy": [
            "s-010",
            "s-015",
            "s-020",
            "s-030",
            "s-035",
            "s-040"
          ]
        },
        {
          "id": "c-11a-l7",
          "order": 7,
          "title": "ဝဘ် ဖွံ့ဖြိုးတည်ဆောက်ခြင်း",
          "titleEn": "Web Development",
          "date": "2026-11-16",
          "completedBy": [
            "s-015",
            "s-020",
            "s-025",
            "s-030",
            "s-035",
            "s-040"
          ]
        },
        {
          "id": "c-11a-l8",
          "order": 8,
          "title": "JavaScript အခြေခံ",
          "titleEn": "JavaScript Basics",
          "date": "2026-11-19",
          "completedBy": [
            "s-005",
            "s-010",
            "s-015",
            "s-020",
            "s-025",
            "s-030",
            "s-035",
            "s-040"
          ]
        },
        {
          "id": "c-11a-l9",
          "order": 9,
          "title": "ဆိုက်ဘာ လုံခြုံရေး",
          "titleEn": "Cybersecurity",
          "date": "2026-11-23",
          "completedBy": [
            "s-010",
            "s-015",
            "s-020",
            "s-025",
            "s-030",
            "s-035"
          ]
        },
        {
          "id": "c-11a-l10",
          "order": 10,
          "title": "AI နှင့် စက်သင်ယူမှု အခြေခံ",
          "titleEn": "AI & Machine Learning Basics",
          "date": "2026-11-26",
          "completedBy": [
            "s-005",
            "s-010",
            "s-015",
            "s-020",
            "s-025",
            "s-030",
            "s-035",
            "s-040"
          ]
        },
        {
          "id": "c-11a-l11",
          "order": 11,
          "title": "Cloud Computing",
          "titleEn": "Cloud Computing",
          "date": "2026-11-30",
          "completedBy": []
        },
        {
          "id": "c-11a-l12",
          "order": 12,
          "title": "ဆော့ဖ်ဝဲ ဖွံ့ဖြိုးရေး လုပ်ငန်းစဉ်",
          "titleEn": "Software Development Life Cycle",
          "date": "2026-12-03",
          "completedBy": []
        },
        {
          "id": "c-11a-l13",
          "order": 13,
          "title": "နိဂုံးချုပ် ပရောဂျက်",
          "titleEn": "Capstone Project",
          "date": "2026-12-07",
          "completedBy": []
        },
        {
          "id": "c-11a-l14",
          "order": 14,
          "title": "နှစ်ဆုံးပြန်လည်သုံးသပ်ခြင်း",
          "titleEn": "Final Revision",
          "date": "2026-12-10",
          "completedBy": []
        }
      ],
      "sessions": [
        {
          "id": "ses-c-11a-l1",
          "lessonId": "c-11a-l1",
          "date": "2026-10-26",
          "records": {
            "s-005": "present",
            "s-010": "late",
            "s-015": "present",
            "s-020": "present",
            "s-025": "present",
            "s-030": "present",
            "s-035": "present",
            "s-040": "present"
          }
        },
        {
          "id": "ses-c-11a-l2",
          "lessonId": "c-11a-l2",
          "date": "2026-10-29",
          "records": {
            "s-005": "present",
            "s-010": "present",
            "s-015": "present",
            "s-020": "present",
            "s-025": "present",
            "s-030": "present",
            "s-035": "present",
            "s-040": "late"
          }
        },
        {
          "id": "ses-c-11a-l3",
          "lessonId": "c-11a-l3",
          "date": "2026-11-02",
          "records": {
            "s-005": "present",
            "s-010": "late",
            "s-015": "present",
            "s-020": "present",
            "s-025": "absent",
            "s-030": "present",
            "s-035": "present",
            "s-040": "present"
          }
        },
        {
          "id": "ses-c-11a-l4",
          "lessonId": "c-11a-l4",
          "date": "2026-11-05",
          "records": {
            "s-005": "present",
            "s-010": "present",
            "s-015": "present",
            "s-020": "present",
            "s-025": "present",
            "s-030": "present",
            "s-035": "present",
            "s-040": "late"
          }
        },
        {
          "id": "ses-c-11a-l5",
          "lessonId": "c-11a-l5",
          "date": "2026-11-09",
          "records": {
            "s-005": "present",
            "s-010": "present",
            "s-015": "present",
            "s-020": "present",
            "s-025": "present",
            "s-030": "late",
            "s-035": "present",
            "s-040": "present"
          }
        },
        {
          "id": "ses-c-11a-l6",
          "lessonId": "c-11a-l6",
          "date": "2026-11-12",
          "records": {
            "s-005": "present",
            "s-010": "present",
            "s-015": "present",
            "s-020": "present",
            "s-025": "present",
            "s-030": "present",
            "s-035": "absent",
            "s-040": "present"
          }
        },
        {
          "id": "ses-c-11a-l7",
          "lessonId": "c-11a-l7",
          "date": "2026-11-16",
          "records": {
            "s-005": "late",
            "s-010": "present",
            "s-015": "present",
            "s-020": "present",
            "s-025": "present",
            "s-030": "present",
            "s-035": "present",
            "s-040": "present"
          }
        },
        {
          "id": "ses-c-11a-l8",
          "lessonId": "c-11a-l8",
          "date": "2026-11-19",
          "records": {
            "s-005": "present",
            "s-010": "present",
            "s-015": "present",
            "s-020": "present",
            "s-025": "present",
            "s-030": "present",
            "s-035": "present",
            "s-040": "late"
          }
        },
        {
          "id": "ses-c-11a-l9",
          "lessonId": "c-11a-l9",
          "date": "2026-11-23",
          "records": {
            "s-005": "present",
            "s-010": "present",
            "s-015": "present",
            "s-020": "present",
            "s-025": "present",
            "s-030": "present",
            "s-035": "present",
            "s-040": "present"
          }
        },
        {
          "id": "ses-c-11a-l10",
          "lessonId": "c-11a-l10",
          "date": "2026-11-26",
          "records": {
            "s-005": "present",
            "s-010": "present",
            "s-015": "present",
            "s-020": "present",
            "s-025": "present",
            "s-030": "late",
            "s-035": "present",
            "s-040": "present"
          }
        }
      ],
      "assessments": [
        {
          "id": "c-11a-a1",
          "title": "ပထမ အစမ်းမေးခွန်း",
          "titleEn": "Quiz 1",
          "date": "2026-10-30",
          "maxScore": 20,
          "type": "quiz",
          "scores": {
            "s-005": 15,
            "s-010": 12,
            "s-015": 16,
            "s-020": 14,
            "s-025": 11.5,
            "s-030": 19.5,
            "s-035": 20,
            "s-040": 16.5
          }
        },
        {
          "id": "c-11a-a2",
          "title": "ဒုတိယ အစမ်းမေးခွန်း",
          "titleEn": "Quiz 2",
          "date": "2026-11-13",
          "maxScore": 20,
          "type": "quiz",
          "scores": {
            "s-005": 15,
            "s-010": 14.5,
            "s-015": 15,
            "s-020": 14.5,
            "s-025": 9.5,
            "s-030": 19,
            "s-035": 20,
            "s-040": 16
          }
        },
        {
          "id": "c-11a-a3",
          "title": "လက်တွေ့ စမ်းသပ်မှု",
          "titleEn": "Practical Test",
          "date": "2026-11-20",
          "maxScore": 30,
          "type": "practical",
          "scores": {
            "s-005": 23.5,
            "s-010": 19.5,
            "s-015": 22.5,
            "s-020": 19.5,
            "s-025": 18,
            "s-030": 25.5,
            "s-035": 27,
            "s-040": 23
          }
        },
        {
          "id": "c-11a-a4",
          "title": "နှစ်ဝက်စာမေးပွဲ",
          "titleEn": "Mid-term Examination",
          "date": "2026-11-27",
          "maxScore": 50,
          "type": "exam",
          "scores": {
            "s-005": 42,
            "s-010": 31.5,
            "s-015": 43,
            "s-020": null,
            "s-025": 29,
            "s-030": 48,
            "s-035": 45,
            "s-040": 38
          }
        },
        {
          "id": "c-11a-a5",
          "title": "ပရောဂျက် အကဲဖြတ်ခြင်း",
          "titleEn": "Project Assessment",
          "date": "2026-12-11",
          "maxScore": 40,
          "type": "project",
          "scores": {}
        }
      ]
    }
  ],
  "users": [
    {
      "id": "u-admin",
      "username": "admin",
      "password": "admin123",
      "role": "admin",
      "name": "စီမံခန့်ခွဲသူ",
      "nameEn": "Administrator",
      "teacherId": null,
      "studentId": null
    },
    {
      "id": "u-t-01",
      "username": "khinmyo",
      "password": "teach123",
      "role": "teacher",
      "name": "ဒေါ်ခင်မျိုးအေး",
      "nameEn": "Daw Khin Myo Aye",
      "teacherId": "t-01",
      "studentId": null
    },
    {
      "id": "u-t-02",
      "username": "aungko",
      "password": "teach123",
      "role": "teacher",
      "name": "ဦးအောင်ကိုလတ်",
      "nameEn": "U Aung Ko Latt",
      "teacherId": "t-02",
      "studentId": null
    },
    {
      "id": "u-t-03",
      "username": "sumon",
      "password": "teach123",
      "role": "teacher",
      "name": "ဒေါ်စုမွန်ထက်",
      "nameEn": "Daw Su Mon Htet",
      "teacherId": "t-03",
      "studentId": null
    },
    {
      "id": "u-t-04",
      "username": "zawmin",
      "password": "teach123",
      "role": "teacher",
      "name": "ဦးဇော်မင်းထွန်း",
      "nameEn": "U Zaw Min Tun",
      "teacherId": "t-04",
      "studentId": null
    },
    {
      "id": "u-t-05",
      "username": "thiriaung",
      "password": "teach123",
      "role": "teacher",
      "name": "ဒေါ်သီရိအောင်",
      "nameEn": "Daw Thiri Aung",
      "teacherId": "t-05",
      "studentId": null
    },
    {
      "id": "u-s-001",
      "username": "student1",
      "password": "student123",
      "role": "student",
      "name": "မခင်သီတာထွန်း",
      "nameEn": "Ma Khin Thida Htun",
      "teacherId": null,
      "studentId": "s-001"
    },
    {
      "id": "u-s-002",
      "username": "student2",
      "password": "student123",
      "role": "student",
      "name": "မောင်မင်းခန့်",
      "nameEn": "Maung Min Khant",
      "teacherId": null,
      "studentId": "s-002"
    },
    {
      "id": "u-s-003",
      "username": "student3",
      "password": "student123",
      "role": "student",
      "name": "မနန္ဒာလင်း",
      "nameEn": "Ma Nandar Lin",
      "teacherId": null,
      "studentId": "s-003"
    },
    {
      "id": "u-s-004",
      "username": "student4",
      "password": "student123",
      "role": "student",
      "name": "မောင်သီဟအောင်",
      "nameEn": "Maung Thiha Aung",
      "teacherId": null,
      "studentId": "s-004"
    },
    {
      "id": "u-s-005",
      "username": "student5",
      "password": "student123",
      "role": "student",
      "name": "မသီရိသန္တာ",
      "nameEn": "Ma Thiri Thandar",
      "teacherId": null,
      "studentId": "s-005"
    },
    {
      "id": "u-s-006",
      "username": "student6",
      "password": "student123",
      "role": "student",
      "name": "မောင်စည်သူဝင်း",
      "nameEn": "Maung Sithu Win",
      "teacherId": null,
      "studentId": "s-006"
    },
    {
      "id": "u-s-007",
      "username": "student7",
      "password": "student123",
      "role": "student",
      "name": "မရွှေရည်ဝင်း",
      "nameEn": "Ma Shwe Yee Win",
      "teacherId": null,
      "studentId": "s-007"
    },
    {
      "id": "u-s-008",
      "username": "student8",
      "password": "student123",
      "role": "student",
      "name": "မောင်ကျော်ဇေယျာ",
      "nameEn": "Maung Kyaw Zeyar",
      "teacherId": null,
      "studentId": "s-008"
    },
    {
      "id": "u-s-009",
      "username": "student9",
      "password": "student123",
      "role": "student",
      "name": "မအိအိခိုင်",
      "nameEn": "Ma Ei Ei Khaing",
      "teacherId": null,
      "studentId": "s-009"
    },
    {
      "id": "u-s-010",
      "username": "student10",
      "password": "student123",
      "role": "student",
      "name": "မောင်နေမင်းထက်",
      "nameEn": "Maung Nay Min Htet",
      "teacherId": null,
      "studentId": "s-010"
    },
    {
      "id": "u-s-011",
      "username": "student11",
      "password": "student123",
      "role": "student",
      "name": "မဆုမြတ်နိုး",
      "nameEn": "Ma Su Myat Noe",
      "teacherId": null,
      "studentId": "s-011"
    },
    {
      "id": "u-s-012",
      "username": "student12",
      "password": "student123",
      "role": "student",
      "name": "မောင်အောင်မြတ်",
      "nameEn": "Maung Aung Myat",
      "teacherId": null,
      "studentId": "s-012"
    },
    {
      "id": "u-s-013",
      "username": "student13",
      "password": "student123",
      "role": "student",
      "name": "မဝတ်ရည်ထက်",
      "nameEn": "Ma Wut Yee Htet",
      "teacherId": null,
      "studentId": "s-013"
    },
    {
      "id": "u-s-014",
      "username": "student14",
      "password": "student123",
      "role": "student",
      "name": "မောင်ဇော်နိုင်ထွန်း",
      "nameEn": "Maung Zaw Naing Tun",
      "teacherId": null,
      "studentId": "s-014"
    },
    {
      "id": "u-s-015",
      "username": "student15",
      "password": "student123",
      "role": "student",
      "name": "မသက်နှင်းစု",
      "nameEn": "Ma Thet Hnin Su",
      "teacherId": null,
      "studentId": "s-015"
    },
    {
      "id": "u-s-016",
      "username": "student16",
      "password": "student123",
      "role": "student",
      "name": "မောင်မျိုးမင်းထူး",
      "nameEn": "Maung Myo Min Htoo",
      "teacherId": null,
      "studentId": "s-016"
    },
    {
      "id": "u-s-017",
      "username": "student17",
      "password": "student123",
      "role": "student",
      "name": "မပန်းဖြေဖြေ",
      "nameEn": "Ma Pan Phyae Phyae",
      "teacherId": null,
      "studentId": "s-017"
    },
    {
      "id": "u-s-018",
      "username": "student18",
      "password": "student123",
      "role": "student",
      "name": "မောင်ရန်နိုင်ဦး",
      "nameEn": "Maung Yan Naing Oo",
      "teacherId": null,
      "studentId": "s-018"
    },
    {
      "id": "u-s-019",
      "username": "student19",
      "password": "student123",
      "role": "student",
      "name": "မမေသက်ခိုင်",
      "nameEn": "Ma May Thet Khaing",
      "teacherId": null,
      "studentId": "s-019"
    },
    {
      "id": "u-s-020",
      "username": "student20",
      "password": "student123",
      "role": "student",
      "name": "မောင်ထက်မြက်အောင်",
      "nameEn": "Maung Htet Myat Aung",
      "teacherId": null,
      "studentId": "s-020"
    },
    {
      "id": "u-s-021",
      "username": "student21",
      "password": "student123",
      "role": "student",
      "name": "မချမ်းသာစံ",
      "nameEn": "Ma Chan Thar San",
      "teacherId": null,
      "studentId": "s-021"
    },
    {
      "id": "u-s-022",
      "username": "student22",
      "password": "student123",
      "role": "student",
      "name": "မောင်ပိုင်စိုးအောင်",
      "nameEn": "Maung Paing Soe Aung",
      "teacherId": null,
      "studentId": "s-022"
    },
    {
      "id": "u-s-023",
      "username": "student23",
      "password": "student123",
      "role": "student",
      "name": "မရည်မွန်",
      "nameEn": "Ma Yee Mon",
      "teacherId": null,
      "studentId": "s-023"
    },
    {
      "id": "u-s-024",
      "username": "student24",
      "password": "student123",
      "role": "student",
      "name": "မောင်ရဲထွန်းနိုင်",
      "nameEn": "Maung Ye Tun Naing",
      "teacherId": null,
      "studentId": "s-024"
    },
    {
      "id": "u-s-025",
      "username": "student25",
      "password": "student123",
      "role": "student",
      "name": "မနှင်းနွယ်",
      "nameEn": "Ma Hnin Nwe",
      "teacherId": null,
      "studentId": "s-025"
    },
    {
      "id": "u-s-026",
      "username": "student26",
      "password": "student123",
      "role": "student",
      "name": "မောင်စိုးမင်းထွေး",
      "nameEn": "Maung Soe Min Htway",
      "teacherId": null,
      "studentId": "s-026"
    },
    {
      "id": "u-s-027",
      "username": "student27",
      "password": "student123",
      "role": "student",
      "name": "မဇာဏီထွဋ်",
      "nameEn": "Ma Zar Ni Htut",
      "teacherId": null,
      "studentId": "s-027"
    },
    {
      "id": "u-s-028",
      "username": "student28",
      "password": "student123",
      "role": "student",
      "name": "မောင်ကောင်းထက်ခန့်",
      "nameEn": "Maung Kaung Htet Khant",
      "teacherId": null,
      "studentId": "s-028"
    },
    {
      "id": "u-s-029",
      "username": "student29",
      "password": "student123",
      "role": "student",
      "name": "မသက်ကြည်ဖြူ",
      "nameEn": "Ma Thet Kyi Phyu",
      "teacherId": null,
      "studentId": "s-029"
    },
    {
      "id": "u-s-030",
      "username": "student30",
      "password": "student123",
      "role": "student",
      "name": "မောင်ဝေဖြိုးဟိန်း",
      "nameEn": "Maung Wai Phyoe Hein",
      "teacherId": null,
      "studentId": "s-030"
    },
    {
      "id": "u-s-031",
      "username": "student31",
      "password": "student123",
      "role": "student",
      "name": "မအောင်သီရိ",
      "nameEn": "Ma Aung Thiri",
      "teacherId": null,
      "studentId": "s-031"
    },
    {
      "id": "u-s-032",
      "username": "student32",
      "password": "student123",
      "role": "student",
      "name": "မောင်သက်နောင်",
      "nameEn": "Maung Thet Naung",
      "teacherId": null,
      "studentId": "s-032"
    },
    {
      "id": "u-s-033",
      "username": "student33",
      "password": "student123",
      "role": "student",
      "name": "မမိုးနံ့သာ",
      "nameEn": "Ma Moe Nant Thar",
      "teacherId": null,
      "studentId": "s-033"
    },
    {
      "id": "u-s-034",
      "username": "student34",
      "password": "student123",
      "role": "student",
      "name": "မောင်ဇင်မင်းထိုက်",
      "nameEn": "Maung Zin Min Thike",
      "teacherId": null,
      "studentId": "s-034"
    },
    {
      "id": "u-s-035",
      "username": "student35",
      "password": "student123",
      "role": "student",
      "name": "မထက်ထက်အောင်",
      "nameEn": "Ma Htet Htet Aung",
      "teacherId": null,
      "studentId": "s-035"
    },
    {
      "id": "u-s-036",
      "username": "student36",
      "password": "student123",
      "role": "student",
      "name": "မောင်နိုင်လင်းအောင်",
      "nameEn": "Maung Naing Lin Aung",
      "teacherId": null,
      "studentId": "s-036"
    },
    {
      "id": "u-s-037",
      "username": "student37",
      "password": "student123",
      "role": "student",
      "name": "မဖြူစင်မြတ်",
      "nameEn": "Ma Phyu Sin Myat",
      "teacherId": null,
      "studentId": "s-037"
    },
    {
      "id": "u-s-038",
      "username": "student38",
      "password": "student123",
      "role": "student",
      "name": "မောင်သက်လွင်ဦး",
      "nameEn": "Maung Thet Lwin Oo",
      "teacherId": null,
      "studentId": "s-038"
    },
    {
      "id": "u-s-039",
      "username": "student39",
      "password": "student123",
      "role": "student",
      "name": "မခိုင်စန္ဒာ",
      "nameEn": "Ma Khaing Sandar",
      "teacherId": null,
      "studentId": "s-039"
    },
    {
      "id": "u-s-040",
      "username": "student40",
      "password": "student123",
      "role": "student",
      "name": "မောင်ဝဏ္ဏကျော်ထင်",
      "nameEn": "Maung Wunna Kyaw Htin",
      "teacherId": null,
      "studentId": "s-040"
    },
    {
      "id": "u-s-041",
      "username": "student41",
      "password": "student123",
      "role": "student",
      "name": "မရွှေစန္ဒီ",
      "nameEn": "Ma Shwe Sandi",
      "teacherId": null,
      "studentId": "s-041"
    }
  ],
  "activity": [
    {
      "id": "act-1",
      "date": "2026-11-29",
      "type": "system",
      "text": "ကွန်ပျူတာသိပ္ပံ ဘာသာရပ် ဒုတိယနှစ်ဝက် စတင်ပြီး",
      "textEn": "Computer Science Term 2 tracking opened",
      "ref": "cs"
    },
    {
      "id": "act-2",
      "date": "2026-11-27",
      "type": "assessment",
      "text": "ဧကာဒသမတန်း (က) — နှစ်ဝက်စာမေးပွဲ အမှတ်များ ထည့်သွင်းပြီး",
      "textEn": "Scores published for Grade 11 · Section A — Mid-term Examination",
      "ref": "c-11a"
    },
    {
      "id": "act-3",
      "date": "2026-11-27",
      "type": "assessment",
      "text": "ဒသမတန်း (ခ) — နှစ်ဝက်စာမေးပွဲ အမှတ်များ ထည့်သွင်းပြီး",
      "textEn": "Scores published for Grade 10 · Section B — Mid-term Examination",
      "ref": "c-10b"
    },
    {
      "id": "act-4",
      "date": "2026-11-27",
      "type": "assessment",
      "text": "ဒသမတန်း (က) — နှစ်ဝက်စာမေးပွဲ အမှတ်များ ထည့်သွင်းပြီး",
      "textEn": "Scores published for Grade 10 · Section A — Mid-term Examination",
      "ref": "c-10a"
    },
    {
      "id": "act-5",
      "date": "2026-11-27",
      "type": "assessment",
      "text": "နဝမတန်း (ခ) — နှစ်ဝက်စာမေးပွဲ အမှတ်များ ထည့်သွင်းပြီး",
      "textEn": "Scores published for Grade 9 · Section B — Mid-term Examination",
      "ref": "c-9b"
    },
    {
      "id": "act-6",
      "date": "2026-11-27",
      "type": "assessment",
      "text": "နဝမတန်း (က) — နှစ်ဝက်စာမေးပွဲ အမှတ်များ ထည့်သွင်းပြီး",
      "textEn": "Scores published for Grade 9 · Section A — Mid-term Examination",
      "ref": "c-9a"
    },
    {
      "id": "act-7",
      "date": "2026-11-26",
      "type": "attendance",
      "text": "ဧကာဒသမတန်း (က) — “AI နှင့် စက်သင်ယူမှု အခြေခံ” အတန်း တက်ရောက်မှု မှတ်တမ်းတင်ပြီး",
      "textEn": "Attendance recorded for Grade 11 · Section A — “AI & Machine Learning Basics”",
      "ref": "c-11a"
    },
    {
      "id": "act-8",
      "date": "2026-11-26",
      "type": "attendance",
      "text": "ဒသမတန်း (ခ) — “SQL အခြေခံ” အတန်း တက်ရောက်မှု မှတ်တမ်းတင်ပြီး",
      "textEn": "Attendance recorded for Grade 10 · Section B — “SQL Basics”",
      "ref": "c-10b"
    },
    {
      "id": "act-9",
      "date": "2026-11-26",
      "type": "attendance",
      "text": "ဒသမတန်း (က) — “SQL အခြေခံ” အတန်း တက်ရောက်မှု မှတ်တမ်းတင်ပြီး",
      "textEn": "Attendance recorded for Grade 10 · Section A — “SQL Basics”",
      "ref": "c-10a"
    },
    {
      "id": "act-10",
      "date": "2026-11-26",
      "type": "attendance",
      "text": "နဝမတန်း (ခ) — “ဆိုက်ဘာလုံခြုံရေး” အတန်း တက်ရောက်မှု မှတ်တမ်းတင်ပြီး",
      "textEn": "Attendance recorded for Grade 9 · Section B — “Cyber Safety”",
      "ref": "c-9b"
    },
    {
      "id": "act-11",
      "date": "2026-11-26",
      "type": "attendance",
      "text": "နဝမတန်း (က) — “ဆိုက်ဘာလုံခြုံရေး” အတန်း တက်ရောက်မှု မှတ်တမ်းတင်ပြီး",
      "textEn": "Attendance recorded for Grade 9 · Section A — “Cyber Safety”",
      "ref": "c-9a"
    },
    {
      "id": "act-12",
      "date": "2026-11-30",
      "type": "lesson",
      "text": "နဝမတန်း (က) — “အယ်လဂိုရစ်သမ်နှင့် ဖလိုချာ့ခ်” သင်ခန်းစာ စီစဉ်ထား",
      "textEn": "Upcoming lesson scheduled for Grade 9 · Section A — “Algorithms & Flowcharts”",
      "ref": "c-9a"
    }
  ]
};

export default db;
