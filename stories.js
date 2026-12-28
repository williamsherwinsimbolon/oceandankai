// Cerita Alkitab Harian — Ocean & Kai
// Semua cerita di daftar ini langsung tampil (diurutkan berdasarkan `publishDate` terbaru di atas).

const STORY_CHARACTERS = {
  daddy: {
    name: "Daddy",
    role: "Ayah • Sherwin",
    avatar: "images/char-daddy-face.png",
    color: "amber"
  },
  mommy: {
    name: "Mommy",
    role: "Ibu • Ester",
    avatar: "images/char-mami-face.png",
    color: "green"
  },
  ocean: {
    name: "Ocean",
    role: "Kakak • Pencerita",
    avatar: "images/char-ocean-face.png?v=2",
    color: "pink"
  },
  kai: {
    name: "Kai",
    role: "Adik • Penanya",
    avatar: "images/char-kai-face.png?v=2",
    color: "blue"
  }
};

const BIBLE_STORIES = [
  {
    id: "daniel-di-gua-singa",
    episode: "Cerita #03",
    publishDate: "2026-12-28",
    dateLabel: "Cerita Hari Ini",
    category: "Kesetiaan & Doa",
    title: "Daniel di Gua Singa",
    subtitle: "Saat kesetiaan berdoa membuat Daniel tetap tenang dan dilindungi Tuhan di tengah gua singa.",
    bibleBook: "Daniel 6:1–29",
    dialogue: [
      {
        speaker: "ocean",
        text: "Kai, hari ini Kakak punya cerita seru banget! Tentang seseorang yang tetap rajin berdoa walaupun dilarang. Namanya Daniel!"
      },
      {
        speaker: "kai",
        text: "Wah, kenapa dia dilarang berdoa, Kak?"
      },
      {
        speaker: "ocean",
        text: "Jadi begini, Kai. Daniel itu orang yang jujur, pintar, dan disayang banget sama Raja Darius. Nah, gara-gara itu, ada beberapa pejabat istana yang iri sama Daniel."
      },
      {
        speaker: "kai",
        text: "Ih, iri lagi kayak cerita kemarin ya?"
      },
      {
        speaker: "ocean",
        text: "Betul! Mereka cari-cari kesalahan Daniel, tapi nggak ketemu karena Daniel selalu jujur. Akhirnya mereka bikin jebakan: mereka bujuk raja bikin aturan baru supaya selama 30 hari, semua orang nggak boleh berdoa ke siapa pun kecuali ke raja!"
      },
      {
        speaker: "kai",
        text: "Hah? Kalau ada yang tetap berdoa ke Tuhan gimana, Kak?"
      },
      {
        speaker: "ocean",
        text: "Hukumannya serem banget, Kai—bakal dilempar ke gua singa! Tapi Daniel nggak takut. Seperti biasanya, dia pulang ke kamar, buka jendela, lalu tetap berdoa dan mengucap syukur kepada Tuhan tiga kali sehari.",
        illustration: {
          src: "images/stories/daniel-singa-1.jpg",
          alt: "Ilustrasi Daniel berlutut berdoa dengan tenang di dekat jendela kamarnya",
          caption: "Daniel tetap setia berdoa dan mengucap syukur kepada Tuhan tiga kali sehari di dekat jendela kamarnya."
        }
      },
      {
        speaker: "kai",
        text: "Wah, berani banget Daniel! Terus orang-orang yang iri itu lihat?"
      },
      {
        speaker: "ocean",
        text: "Iya, mereka langsung ngadu ke raja. Sebenarnya Raja Darius sedih banget dan nggak mau menghukum Daniel, tapi aturan kerajaan nggak bisa dibatalkan. Akhirnya Daniel dimasukkan ke dalam gua singa yang gelap."
      },
      {
        speaker: "kai",
        text: "Aduh, singanya kan galak banget, Kak! Daniel digigit nggak?"
      },
      {
        speaker: "ocean",
        text: "Nah, ini mukjizatnya! Sepanjang malam raja nggak bisa tidur karena khawatir. Pas pagi-pagi raja lari ke gua singa dan manggil, \"Daniel, apakah Allahmu sanggup menyelamatkan engkau?\" Ternyata Daniel menjawab dengan tenang kalau dia baik-baik saja!"
      },
      {
        speaker: "kai",
        text: "Kok bisa, Kak?! Singanya lagi tidur semua ya?"
      },
      {
        speaker: "ocean",
        text: "Tuhan mengutus malaikat-Nya untuk menutup mulut semua singa itu, Kai! Jadi singa-singa yang galak itu cuma duduk tenang dan nggak menyakiti Daniel sedikit pun.",
        illustration: {
          src: "images/stories/daniel-singa-2.jpg",
          alt: "Ilustrasi Daniel di dalam gua singa yang dijaga malaikat Tuhan sementara singa-singa duduk tenang",
          caption: "Tuhan mengutus malaikat-Nya untuk menjaga Daniel sehingga semua singa duduk tenang di dalam gua."
        }
      },
      {
        speaker: "kai",
        text: "Waaah, keren banget Tuhan! Terus Daniel dikeluarkan dari gua?"
      },
      {
        speaker: "ocean",
        text: "Iya! Raja Darius senang sekali melihat Daniel keluar tanpa luka sedikit pun. Sejak hari itu, raja memuji Tuhan-nya Daniel dan menyuruh semua orang menghormati Tuhan yang hidup.",
        illustration: {
          src: "images/stories/daniel-singa-3.jpg",
          alt: "Ilustrasi Raja Darius menyambut Daniel yang keluar dari gua singa dengan selamat di pagi hari",
          caption: "Raja Darius bersukacita menyambut Daniel yang keluar dari gua singa dengan selamat tanpa luka sedikit pun."
        }
      },
      {
        speaker: "kai",
        text: "Aku juga mau rajin berdoa kayak Daniel ah, Kak! Biar selalu dijaga Tuhan."
      },
      {
        speaker: "ocean",
        text: "Aamiin! Yuk, kita jangan pernah malas berdoa, baik waktu senang maupun waktu lagi takut ya, Kai."
      }
    ],
    conclusion:
      "Dari cerita Daniel di gua singa, kita belajar untuk tetap setia berdoa dan percaya kepada Tuhan dalam keadaan apa pun. Saat kita mengandalkan Tuhan dengan sepenuh hati, Tuhan sanggup menjaga dan menolong kita bahkan di situasi yang paling menakutkan sekalipun.",
    verse:
      "\"Allahku telah mengutus malaikat-Nya untuk mengatupkan mulut singa-singa itu, sehingga mereka tidak mengapa-apakan aku, karena ternyata aku tak bersalah di hadapan-Nya.\"",
    verseRef: "Daniel 6:23"
  },
  {
    id: "kain-dan-habel",
    episode: "Cerita #02",
    publishDate: "2026-12-27",
    dateLabel: "Cerita Hari Ini",
    category: "Kasih & Ketulusan",
    title: "Kain & Habel",
    subtitle: "Saat rasa iri membuat seorang kakak lupa menyayangi adiknya sendiri.",
    bibleBook: "Kejadian 4:1–16",
    dialogue: [
      {
        speaker: "ocean",
        text: "Kai, tahu nggak? Hari ini Kakak mau cerita tentang dua kakak-beradik pertama di Alkitab. Namanya Kain dan Habel!"
      },
      {
        speaker: "kai",
        text: "Wah, kayak kita ya, Kak? Kakak sama Adik?"
      },
      {
        speaker: "ocean",
        text: "Iya, mirip kita! Kain itu kakaknya, dia suka berkebun. Kalau Habel itu adiknya, dia gembala domba.",
        illustration: {
          src: "images/stories/kain-habel-1.jpg",
          alt: "Ilustrasi Kain yang berkebun dan Habel yang menggembalakan domba",
          caption: "Kain merawat kebun dan hasil taninya, sementara Habel menggembalakan kawanan domba."
        }
      },
      {
        speaker: "kai",
        text: "Terus mereka akur nggak, Kak?"
      },
      {
        speaker: "ocean",
        text: "Awalnya akur. Suatu hari, mereka berdua kasih persembahan buat Tuhan. Habel kasih yang paling bagus dengan hati tulus, tapi Kain kasih seadanya aja."
      },
      {
        speaker: "kai",
        text: "Tuhan lebih senang punya siapa?"
      },
      {
        speaker: "ocean",
        text: "Tuhan senang banget lihat hati Habel yang tulus! Eh, tapi Kain malah jadi sedih dan iri berat sama adiknya.",
        illustration: {
          src: "images/stories/kain-habel-2.jpg",
          alt: "Ilustrasi persembahan Habel yang diterima Tuhan dan Kain yang merasa iri",
          caption: "Habel memberikan persembahan terbaik dengan hati tulus, sementara Kain mulai dipenuhi rasa iri."
        }
      },
      {
        speaker: "kai",
        text: "Loh, kenapa nggak ikut senang aja buat Habel?"
      },
      {
        speaker: "ocean",
        text: "Nah, itu dia, Kai. Tuhan sebenarnya sudah ingatkan Kain baik-baik supaya nggak membiarkan rasa marah menguasai hatinya. Tapi Kain nggak mau dengar."
      },
      {
        speaker: "kai",
        text: "Terus Kain ngapain, Kak?"
      },
      {
        speaker: "ocean",
        text: "Waktu mereka lagi di padang, Kain nggak bisa nahan emosinya. Akhirnya dia menyakiti adiknya sampai Habel pergi untuk selamanya.",
        illustration: {
          src: "images/stories/kain-habel-3.jpg",
          alt: "Ilustrasi Kain duduk sedih di padang di samping tongkat gembala Habel",
          caption: "Kesedihan yang mendalam saat rasa iri dan amarah dibiarkan menguasai hati."
        }
      },
      {
        speaker: "kai",
        text: "Hah… kasihan banget Habel ya, Kak."
      },
      {
        speaker: "ocean",
        text: "Iya, Kai. Tuhan sedih sekali lihat apa yang terjadi. Dari cerita ini kita belajar: selalu beri yang terbaik dengan hati tulus, dan jangan sampai rasa iri bikin kita lupa menyayangi saudara sendiri."
      },
      {
        speaker: "kai",
        text: "Aku nggak mau iri ah, Kak. Aku sayang Kak Ocean!"
      },
      {
        speaker: "ocean",
        text: "Kakak juga sayang Kai! Yuk, kita saling jagain ya."
      }
    ],
    conclusion:
      "Dari cerita Kain dan Habel, kita belajar untuk selalu memberikan yang terbaik kepada Tuhan dengan hati yang tulus, serta menjaga hati kita dari rasa iri dan marah agar kasih kepada saudara dan sesama tetap terjaga.",
    verse:
      "\"Apakah mukamu tidak akan berseri, jika engkau berbuat baik? Tetapi jika engkau tidak berbuat baik, dosa sudah mengintip di depan pintu; ia sangat menggoda engkau, tetapi engkau harus berkuasa atasnya.\"",
    verseRef: "Kejadian 4:7"
  },
  {
    id: "daud-dan-goliat",
    episode: "Cerita #01",
    publishDate: "2026-12-26",
    dateLabel: "Cerita Sebelumnya",
    category: "Keberanian & Iman",
    title: "Daud & Goliat",
    subtitle: "Saat anak muda penggembala domba maju menghadapi raksasa dengan iman kepada Tuhan.",
    bibleBook: "1 Samuel 17",
    dialogue: [
      {
        speaker: "ocean",
        text: "Kai, tahu nggak? Hari ini Kakak mau cerita tentang seorang anak muda yang berani banget. Namanya Daud!"
      },
      {
        speaker: "kai",
        text: "Daud? Dia sekuat superhero nggak, Kak?"
      },
      {
        speaker: "ocean",
        text: "Nggak pakai baju besi besar, Kai. Dia cuma penggembala domba. Badannya kecil, kerjaannya jagain domba sambil nyanyi dan main kecapi."
      },
      {
        speaker: "kai",
        text: "Terus dia lawan siapa kok dibilang berani?"
      },
      {
        speaker: "ocean",
        text: "Dia lawan raksasa bernama Goliat! Tingginya gede banget, suaranya menggelegar, pakai baju besi berat sama tombak panjang. Semua tentara lain aja ketakutan sampai nggak ada yang berani maju."
      },
      {
        speaker: "kai",
        text: "Wah, gede banget! Kalau Daud masih kecil, berarti Daud bawa pedang besar juga ya?"
      },
      {
        speaker: "ocean",
        text: "Justru nggak! Pas Daud disuruh coba baju besi raja, malah kebesaran dan berat banget. Akhirnya Daud cuma bawa tongkat, umban (katapel tali), sama lima batu licin dari sungai."
      },
      {
        speaker: "kai",
        text: "Hah? Cuma batu kecil gitu, Kak? Kok Daud nggak takut kalah?"
      },
      {
        speaker: "ocean",
        text: "Karena Daud nggak maju sendirian, Kai. Daud bilang ke Goliat, \"Engkau mendatangi aku dengan pedang dan tombak, tetapi aku mendatangi engkau dengan nama Tuhan semesta alam!\" Daud yakin Tuhan yang selalu nolong dia waktu jagain domba dari singa dan beruang, pasti nolong dia juga waktu lawan Goliat."
      },
      {
        speaker: "kai",
        text: "Terus… terus… gimana jadinya?"
      },
      {
        speaker: "ocean",
        text: "Daud lari maju, muter umbannya, wuuush! Batu kecil itu melesat kena tepat di dahi Goliat. Goliat langsung jatuh tumbang, padahal badannya raksasa!",
        illustration: {
          src: "images/stories/daud-goliat.jpg",
          alt: "Ilustrasi Daud melemparkan batu dengan umban kepada Goliat",
          caption: "Daud melemparkan batu dengan umbannya menghadapi Goliat — 1 Samuel 17."
        }
      },
      {
        speaker: "kai",
        text: "Keren banget! Berarti bukan karena batunya yang sakti ya, Kak?"
      },
      {
        speaker: "ocean",
        text: "Betul banget, Kai. Bukan karena batu atau karena Daud kuat, tapi karena Tuhan yang menyertai Daud."
      }
    ],
    conclusion:
      "Dari cerita Daud dan Goliat, kita belajar bahwa menghadapi masalah besar tidak harus menunggu jadi besar atau hebat dulu. Seperti Daud, saat kita percaya dan mengandalkan Tuhan, hal sederhana yang kita punya pun bisa dipakai Tuhan untuk menghasilkan kemenangan.",
    verse:
      "\"Tuhan tidak menyelamatkan dengan pedang dan tombak; sebab di tangan Tuhanlah pertempuran.\"",
    verseRef: "1 Samuel 17:47"
  }
];
