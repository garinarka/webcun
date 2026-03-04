export interface Song {
  id: number;
  title: string;
  artist: string;
  description: string;
  emoji: string;
  spotifyUrl?: string;
}

export const songs: Song[] = [
  {
    id: 1,
    title: "Perfect",
    artist: "Ed Sheeran",
    description: "Karena kamu memang sempurna di mataku.",
    emoji: '💕',
    spotifyUrl: "https://open.spotify.com/track/0tgVpDi06FyKpA1z0VMD4v"
  },
  {
    id: 2,
    title: "A Thousand Years",
    artist: "Christina Perri",
    description: "Sudah lama aku menunggumu, dan akan terus menunggumu.",
    emoji: '⏳',
    spotifyUrl: "https://open.spotify.com/track/6lanRgr6wXibZr8KgzXxBl"
  },
  {
    id: 3,
    title: "Can't Help Falling in Love",
    artist: "Elvis Presley",
    description: "Seperti sungai mengalir ke laut, begitu pula aku jatuh cinta padamu.",
    emoji: '🌊',
    spotifyUrl: "https://open.spotify.com/track/44AyOl4qVkzS48vBsbNXaC"
  },
  {
    id: 4,
    title: "Walking Back Home",
    artist: "Vira Talisa",
    description: "Jelas, kamu adalah tempatku pulang.",
    emoji: '🎹',
    spotifyUrl: "https://open.spotify.com/track/43A8VtuqZuJHn8CCtnSL2l"
  },
  {
    id: 5,
    title: "Until I Found You",
    artist: "Stephen Sanchez",
    description: "Aku akan menunggumu, mencintaimu, sampai akhir waktu.",
    emoji: '🔍',
    spotifyUrl: "https://open.spotify.com/track/0T5iIrXA4p5GsubkhuBIKV"
  },
  {
    id: 6,
    title: "Still Loving You",
    artist: "Scorpions",
    description: "Apapun kondisinya, aku akan tetap mencintaimu.",
    emoji: '💛',
    spotifyUrl: "https://open.spotify.com/track/0och9WNrIvlRhNVFg0SZux"
  }
];
