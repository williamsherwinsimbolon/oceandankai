// Cerita Alkitab Harian — Ocean & Kai
// Untuk menambah cerita baru setiap hari, cukup tambahkan objek baru di PALING ATAS array BIBLE_STORIES di bawah ini.

const STORY_CHARACTERS = {
  ocean: {
    name: "Ocean",
    role: "Kakak • Pencerita",
    avatar: "images/char-ocean-face.png",
    color: "pink"
  },
  kai: {
    name: "Kai",
    role: "Adik • Penanya",
    avatar: "images/char-kai-face.png",
    color: "blue"
  }
};

const BIBLE_STORIES = [
  {
    id: "daud-dan-goliat",
    episode: "Cerita #01",
    dateLabel: "Cerita Hari Ini",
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
