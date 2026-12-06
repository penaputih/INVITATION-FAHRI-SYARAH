export interface GiftAccount {
  id: string;
  type: 'bank' | 'ewallet';
  provider: string;
  accountNumber: string;
  accountHolder: string;
  accentColor: string;
  badgeText: string;
}

export interface TimelineItem {
  timeHour: string;
  timeMinute: string;
  title: string;
  description: string;
}

export interface AttireSwatch {
  name: string;
  hex: string;
  note: string;
}

export interface FilmFrame {
  id: string;
  frameCode: string;
  src: string;
  alt: string;
  caption: string;
  sceneTag: string;
}

export interface WishEntry {
  id: string;
  name: string;
  attendance: 'hadir' | 'tidak_hadir';
  guests: number;
  message: string;
  createdAt: string;
}

export const WEDDING_DATA = {
  coupleShort: 'Fahri & Syarah',
  tagline: 'A Story Written in Love',
  dateISO: '2026-12-10T08:00:00+07:00',
  endDateISO: '2026-12-10T13:00:00+07:00',
  dateMarquee: 'DECEMBER 10TH, 2026',
  dateLong: 'December 10, 2026',
  dateTicket: 'December, 10th 2026',
  dateTimelineNote: 'All times in WIB · Thursday, 10 December 2026',

  coverImage: '/images/cover-couple.jpg',
  marqueeBgImage: '/images/cinema-facade.jpg',
  velvetSeatsImage: '/images/velvet-seats.jpg',
  popcornImage: '/images/popcorn-bucket.jpg',

  // Background music via official YouTube IFrame Player API
  bgmYouTubeId: 'pNzrlr7iovs',
  bgmTitle: 'High Flying Romance — Iqbal Anggakusumah',
  // Optional fallback local MP3 path if YouTube is unavailable
  bgmAudioUrl: '/audio/bgm.mp3',

  bride: {
    label: 'T H E  B R I D E',
    fullName: 'Syarah Fauziah, S.Pd',
    subtitle: 'His Forever Co-Star',
    photo: '/images/Bride.jpeg',
    instagramHandle: '@syarahfauziah',
    instagramUrl: 'https://instagram.com/syarahfauziah',
  },

  groom: {
    label: 'T H E  G R O O M',
    fullName: 'Fahrijal Nasri Alghifari, S.Sos',
    subtitle: 'Her Greatest Adventure',
    photo: '/images/Groom.jpeg',
    instagramHandle: '@fahrijalnasri',
    instagramUrl: 'https://instagram.com/fahrijalnasri',
  },

  venue: {
    name: 'Great Mosque Al-Ukhuwwah',
    addressLines: [
      'Jl. Wastukencana No. 27, Kel. Babakan',
      'Ciamis, Kec. Sumur Bandung, Kota Bandung,',
      'Jawa Barat 40117',
    ],
    fullAddress:
      'Great Mosque Al-Ukhuwwah — Jl. Wastukencana No. 27, Kel. Babakan Ciamis, Kec. Sumur Bandung, Kota Bandung, Jawa Barat 40117',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Masjid+Agung+Al-Ukhuwwah,+Jl.+Wastukencana+No.+27,+Bandung&ll=-6.9108248,107.6087723&z=17&output=embed',
    mapsDirectUrl: 'https://maps.app.goo.gl/wxPst4bWj9ZAY8Di9',
  },

  quote: {
    text: 'And one of His signs is that He created for you spouses from among yourselves so that you may find comfort in them. And He has placed between you compassion and mercy. Surely in this are signs for people who reflect.',
    source: 'Surah Ar Rum:21',
  },

  timeline: [
    {
      timeHour: '08',
      timeMinute: '00',
      title: 'EXCHANGE OF VOWS (AKAD)',
      description: 'Sacred solemnization of our vows',
    },
    {
      timeHour: '10',
      timeMinute: '00',
      title: 'PHOTO SESSION',
      description: 'Capturing frames with family & loved ones',
    },
    {
      timeHour: '10',
      timeMinute: '30',
      title: 'MINGLE',
      description: 'Warm conversation, dining & celebration',
    },
  ] as TimelineItem[],

  attirePalette: [
    {
      name: 'Mahogany',
      hex: '#4E2A1E',
      note: 'Warm deep espresso brown — tailored suits, batik, or silk tones.',
    },
    {
      name: 'Bottle Green',
      hex: '#113D36',
      note: 'Rich emerald forest shade — classic kebaya, velvet, or linen accents.',
    },
    {
      name: 'Cream',
      hex: '#EFE5D1',
      note: 'Soft ivory & sand cream — effortless warm neutral contrast.',
    },
  ] as AttireSwatch[],

  // Dummy placeholder accounts — replace easily with real account numbers before launch
  giftAccounts: [
    {
      id: 'bca',
      type: 'bank',
      provider: 'Bank BCA',
      accountNumber: '2832434931',
      accountHolder: 'Syarah Fauziah',
      accentColor: '#113D36',
      badgeText: 'BANK TRANSFER',
    },
    {
      id: 'seabank',
      type: 'bank',
      provider: 'Seabank',
      accountNumber: '901996928540',
      accountHolder: 'Syarah Fauziah',
      accentColor: '#4E2A1E',
      badgeText: 'BANK TRANSFER',
    },
    {
      id: 'shopeepay',
      type: 'ewallet',
      provider: 'ShopeePay',
      accountNumber: '089509186603',
      accountHolder: 'Syarah Fauziah',
      accentColor: '#113D36',
      badgeText: 'E-WALLET',
    },
    {
      id: 'dana',
      type: 'ewallet',
      provider: 'DANA',
      accountNumber: '089509186603',
      accountHolder: 'Syarah Fauziah',
      accentColor: '#6F422B',
      badgeText: 'E-WALLET',
    },
  ] as GiftAccount[],

  parcelWhatsApp: {
    // Dummy WhatsApp number (Indonesian format without +)
    phoneNumber: '089509186603',
    prefilledMessage:
      'Halo Fahri & Syarah! Selamat atas pernikahannya. Saya ingin mengirimkan kado/parcel untuk kalian, boleh minta alamat lengkap pengirimannya?',
  },

  filmGallery: [
    {
      id: 'frame-1',
      frameCode: '01A',
      src: '/images/gallery-1.jpg',
      alt: 'Fahri & Syarah walking together in Bandung',
      caption: 'Walking into our next chapter in Bandung.',
      sceneTag: 'SCENE 01 · GOLDEN HOUR',
    },
    {
      id: 'frame-2',
      frameCode: '02A',
      src: '/images/gallery-2.jpg',
      alt: 'Fahri & Syarah sharing popcorn at a vintage cinema',
      caption: 'Front-row seats & endless laughter.',
      sceneTag: 'SCENE 02 · THE LOBBY',
    },
    {
      id: 'frame-3',
      frameCode: '03A',
      src: '/images/gallery-3.jpg',
      alt: 'Fahri & Syarah enjoying espresso at a vintage cafe',
      caption: 'Two cups of coffee and a thousand stories.',
      sceneTag: 'SCENE 03 · INTERMISSION',
    },
    {
      id: 'frame-4',
      frameCode: '04A',
      src: '/images/gallery-4.jpg',
      alt: 'Fahri & Syarah under warm twilight string lights',
      caption: 'A story written in love, forever rolling.',
      sceneTag: 'SCENE 04 · THE FINALE',
    },
  ] as FilmFrame[],

  initialWishes: [
    {
      id: 'seed-1',
      name: 'Nadia & Dimas',
      attendance: 'hadir',
      guests: 2,
      message:
        'MasyaAllah lucu banget temanya! Barakallahu lakuma Fahri & Syarah, semoga menjadi keluarga sakinah mawaddah warahmah. Siap duduk di front row!',
      createdAt: '2 hari lalu',
    },
    {
      id: 'seed-2',
      name: 'Raka Pratama',
      attendance: 'hadir',
      guests: 1,
      message:
        'Selamat menempuh hidup baru buat Mas Fahri & Mba Syarah! Semoga cerita barunya selalu penuh tawa, berkah, dan cinta sampai tua bersama.',
      createdAt: '1 hari lalu',
    },
    {
      id: 'seed-3',
      name: 'Teh Rina',
      attendance: 'tidak_hadir',
      guests: 1,
      message:
        'Mohon maaf belum bisa hadir langsung ke Bandung, tapi doa terbaik selalu menyertai pernikahan Syarah & Fahri. Lancar sampai hari H ya!',
      createdAt: '5 jam lalu',
    },
  ] as WishEntry[],
};
