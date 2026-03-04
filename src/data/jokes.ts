export interface Joke {
  id: number;
  setup: string;
  punchline: string;
  emoji: string;
}

export const insideJokes: Joke[] = [
  {
    id: 1,
    setup: "km tau knp aku suka jailin km?",
    punchline: "Soalnya klo km marah-marah jdnya lucu aja",
    emoji: '😂'
  },
  {
    id: 2,
    setup: "Kamu itu kayak matcha",
    punchline: "Banyak orang gatau enaknya matcha. Cm orang ky aku yg punya selera beda yg berani suka",
    emoji: '🍵'
  },
  {
    id: 3,
    setup: "Klo kita jadi makanan",
    punchline: "Km pasti sambel, krn pedes banget meledak-ledak 🔥",
    emoji: '🌶️'
  },
  {
    id: 4,
    setup: "Km itu kayak WiFi",
    punchline: "Kadang ilang sinyal, tapi aku tetap nyariin. Sadar dong bos, jangan ilang-ilangan trss",
    emoji: '📱'
  },
  {
    id: 5,
    setup: "Knp aku suka km?",
    punchline: "Gtw tbtb aj suka balik awokaowkaokwo",
    emoji: '🥰'
  },
  {
    id: 6,
    setup: "Km itu ky alarm",
    punchline: "Bikin aku bangun dari lamunan... trs lgsung mikirin km",
    emoji: '⏰'
  }
];
