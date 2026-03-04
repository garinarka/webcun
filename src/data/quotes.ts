export interface Quote {
  id: number;
  text: string;
  author: string;
  source: string;
  position: { x: string; y: string };
  rotation: number;
  size: 'small' | 'medium' | 'large';
}

export const quotes: Quote[] = [
  {
    id: 1,
    text: "I love you not because of who you are, but because of who I am when I am with you.",
    author: "Roy Croft",
    source: "Love",
    position: { x: '10%', y: '15%' },
    rotation: -5,
    size: 'medium'
  },
  {
    id: 2,
    text: "Mungkin, dalam proses penciptaan, Tuhan menyelipkan sedikit kau dalam terbentuknya aku.",
    author: "baharimenulis",
    source: "Novel Nadir Sang Pelaut",
    position: { x: '70%', y: '10%' },
    rotation: 3,
    size: 'small'
  },
  {
    id: 3,
    text: "In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine.",
    author: "Maya Angelou",
    source: "Poems",
    position: { x: '5%', y: '45%' },
    rotation: -3,
    size: 'large'
  },
  {
    id: 4,
    text: "Justru karena tak kubawa mati, aku mencintaimu mati-matian. Sebab hanya di hidup ini aku lahap menikmati banyak dosa yang rasanya manis.",
    author: "firda.ovii",
    source: "Instagram",
    position: { x: '60%', y: '35%' },
    rotation: 7,
    size: 'small'
  },
  {
    id: 5,
    text: "I saw that you were perfect, and so I loved you. Then I saw that you were not perfect and I loved you even more.",
    author: "Angelita Lim",
    source: "Unknown",
    position: { x: '25%', y: '65%' },
    rotation: -7,
    size: 'medium'
  },
  {
    id: 6,
    text: "Seperti tubuh mencintai tulang:\n Tak terlihat, tapi tanpanya aku runtuh\nSeperti itulah aku mencintaimu.",
    author: "farufaruha",
    source: "Instagram",
    position: { x: '75%', y: '60%' },
    rotation: 4,
    size: 'medium'
  },
  {
    id: 7,
    text: "You are my sun, my moon, and all my stars.",
    author: "E.E. Cummings",
    source: "Poetry",
    position: { x: '15%', y: '80%' },
    rotation: -4,
    size: 'small'
  },
  {
    id: 8,
    text: "Cintaku padanya rakus dan manis \n - \nTak puas hanya memiliki namanya, aku ingin tinggal di masa depannya.",
    author: "farufaruha",
    source: "Instagram",
    position: { x: '50%', y: '85%' },
    rotation: 2,
    size: 'medium'
  },
  {
    id: 9,
    text: "If I know what love is, it is because of you.",
    author: "Hermann Hesse",
    source: "Narcissus and Goldmund",
    position: { x: '80%', y: '80%' },
    rotation: -6,
    size: 'small'
  },
  {
    id: 10,
    text: "Tidak termasuk jenis narkotika, namun memiliki kandungan zat adiktif yang sama... \nDapat menghasilkan efek ketenangan pada jiwa, dan akan bekerja jauh lebih optimal apabila kepemilikannya legal.",
    author: "stillwordss",
    source: "Instagram",
    position: { x: '40%', y: '25%' },
    rotation: 5,
    size: 'large'
  },
  {
    id: 11,
    text: "I would rather spend one lifetime with you, than face all the ages of this world alone.",
    author: "J.R.R. Tolkien",
    source: "The Lord of the Rings",
    position: { x: '85%', y: '40%' },
    rotation: -2,
    size: 'medium'
  },
  {
    id: 12,
    text: "Jika nanti aku cemburu tanpa sebab, anggap saja hatiku sedang manja. Sebab mencintaimu itu serius, meski caraku sering bercanda.",
    author: "_ehrdwn",
    source: "Instagram",
    position: { x: '5%', y: '60%' },
    rotation: 6,
    size: 'small'
  }
];
