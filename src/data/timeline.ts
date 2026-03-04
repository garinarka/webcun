export interface TimelineEvent {
  id: number;
  date: string;
  title: string;
  description: string;
  side: 'left' | 'right';
  emoji: string;
}

export const timelineEvents: TimelineEvent[] = [
  {
    id: 1,
    date: "Hari Pertama",
    title: "Pertama Kali Ketemu",
    description: "Udah lama, dari 2022 kan. 3 taun sekelas, tapi kita baru deket pas kelas 12. Dari yang awalnya cuma temen, jadi lebih dari itu.",
    side: 'left',
    emoji: '✨'
  },
  {
    id: 2,
    date: "Chat Pertama",
    title: "'we jek ng solo ra? ayo wedangan'",
    description: "Yahaha apaan sih jir tbtb banget wedangan!? Tapi dari situ kita mulai sering chat, dari yang awalnya cuma basa-basi, jadi ngobrolin banyak hal. Eh tapi pas itu kita belum kesampean jalan bareng hehe.",
    side: 'right',
    emoji: '💬'
  },
  {
    id: 3,
    date: "First Date",
    title: "Kencan Pertama",
    description: "Kita ke 'Jangkau' di Cengklik, tp km bilang nama tempatnya 'Jangkar'. Emang rada-rada. Aku pas itu deg-degan, gugup, tapi bahagia. Tiap detik bareng km rasanya ky mimpi. Aku ga nyangka akhirnya aku pacaran buat pertama kalinya, dan itu sm km!!!",
    side: 'left',
    emoji: '🌸'
  },
  {
    id: 4,
    date: "The Moment",
    title: "I Love You",
    description: "Tiga kata yang sbnrnya udah pengen aku ucapin waktu kita lg keliling Solo, sblm km balik. Tiga kata yang pgn bgt aku ucapin, tp aku gengsi dan sok jual mahal hehe.",
    side: 'right',
    emoji: '💖'
  },
  {
    id: 5,
    date: "Setiap Hari",
    title: "Together",
    description: "Tiap hari baraeng km itu hadiah. Tiap tawa, tiap pelukan, tiap momen berharga. Maafin aku ya klo kadang rewel, kadang ngeselin, kadang bikin km kesel. Tapi aku janji, aku bakal terus berusaha jadi yang terbaik buat km, karena km pantas dapetin yang terbaik.",
    side: 'left',
    emoji: '🤗'
  }
];
