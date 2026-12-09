export type Contact = { name: string; bengaliName: string; phone: string }

export const invitationData = {
  groom: 'Md. Rafiqul Islam (Pintu)',
  groomBengali: 'মোঃ রফিকুল ইসলাম (পিন্টু)',
  bride: 'Farhana Sultana Runa',
  brideBengali: 'ফারহানা সুলতানা রুনা',
  monogram: 'RF',
  occasion: 'WEDDING RECEPTION',
  occasionBengali: 'ওয়ালিমা',
  date: '16 JANUARY 2027',
  weekday: 'SATURDAY',
  bengaliDate: 'শনিবার, ২ মাঘ, ১৪৩৩ বঙ্গাব্দ',
  hijriDate: '৮ শাবান, ১৪৪৮ হিজরি',
  feastTime: '1:00 PM',
  feastLabel: 'Feast Begins',
  bengaliFeastTime: 'দুপুর ১টায় ভোজ শুরু হবে।',
  eventDateTime: '2027-01-16T13:00:00+06:00',
  timezone: 'Asia/Dhaka',
  bismillah: 'بِسْمِ ٱللّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
  bismillahEnglish: 'In the name of Allah, the Most Gracious, the Most Merciful.',
  greetingEnglish: 'A warm invitation to you and your family',
  greetingBengali: 'আপনাকে এবং আপনার পরিবার-কে সাদর আমন্ত্রণ',
  welcomeMessage:
    'With heartfelt joy and gratitude, we invite you to witness the Wedding Reception celebration and share in the blessings of this new chapter.',
  eventTagline: 'A gathering of family, love, and gratitude.',
  venue: {
    name: 'Dhalpur Community Center',
    address: 'Dhalpur New Road, Dhaka-1204',
    bengaliName: 'ধলপুর কমিউনিটি সেন্টার',
    mapUrl: 'https://maps.app.goo.gl/4nSg4i86ifxdoVgP7',
    image: '/assets/venue.jpeg',
  },
  contacts: [
    {
      name: 'Md. Abdus Sattar Sheikh',
      bengaliName: 'মো: আব্দুস সাত্তার শেখ',
      phone: '+8801552390899',
    },
    {
      name: 'Md. Sazidul Islam (Sazid)',
      bengaliName: 'মো: সজিদুল ইসলাম সজিদ',
      phone: '+8801621075797',
    },
  ] as Contact[],
  dua: {
    arabic: 'بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
    english:
      'May Allah bless you, shower His blessings upon you, and unite you both in goodness.',
    bengali:
      'আল্লাহ আপনাকে বরকত দান করুন, আপনার ওপর তাঁর বরকত নাজিল করুন এবং আপনাদের দুজনকে কল্যাণের সঙ্গে একত্রিত রাখুন।',
    reference: "Jami' at-Tirmidhi 1091",
  },
  finalMessage: 'Your presence will make our joy complete. Insha’Allah.',
  finalMessageBengali: 'আপনাদের উপস্থিতি আমাদের আনন্দকে পূর্ণতা দেবে, ইনশাআল্লাহ।',
  // Original closing warm-welcome lines preserved from previous project
  originalWarmWelcome: 'Warm welcome by Md. Saifan Sadaf and family.',
  originalWarmWelcomeBengali: 'মধুর অভ্যর্থনা জানাচ্ছেন মোঃ সাইফান সাদাফ এবং পরিবার।',
  // Separate welcome page lines (exact as specified by user)
  welcomePageEnglish: 'Warm welcome by Md. Saifan Sadaf and family.',
  welcomePageBengali: 'সাঈফান সাদাফ ও পরিবারের পক্ষ থেকে উষ্ণ অভ্যর্থনা',
} as const
