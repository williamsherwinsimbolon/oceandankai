// Cerita Alkitab Harian — Ocean & Kai
// AUTO-SCHEDULER (WIB / Asia/Jakarta):
// Tambahkan cerita baru kapan saja dan isi `publishDate: "YYYY-MM-DD"` (contoh: "2026-12-28").
// - Cerita yang tanggalnya belum tiba otomatis disembunyikan sampai jam 00:00 WIB di tanggal tersebut.
// - Saat tanggalnya tiba, cerita otomatis naik jadi "Hari Ini" & cerita lama turun ke "Cerita Sebelumnya".
// - Untuk preview cerita yang masih terjadwal, buka: https://oceankai.my.id/?preview=1

const STORY_CHARACTERS = {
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
