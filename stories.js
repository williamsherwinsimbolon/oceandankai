// Cerita Alkitab Harian — Ocean & Kai (Bilingual: Indonesia & English)
// Semua cerita di daftar ini langsung tampil (diurutkan berdasarkan `publishDate` terbaru di atas).

const STORY_CHARACTERS = {
  daddy: {
    name: "Daddy",
    role: "Ayah • Sherwin",
    roleEn: "Dad • Sherwin",
    avatar: "images/char-daddy-face.png",
    color: "amber"
  },
  mommy: {
    name: "Mommy",
    role: "Ibu • Ester",
    roleEn: "Mom • Ester",
    avatar: "images/char-mami-face.png",
    color: "green"
  },
  ocean: {
    name: "Ocean",
    role: "Kakak • Pencerita",
    roleEn: "Big Sister • Storyteller",
    avatar: "images/char-ocean-face.png?v=2",
    color: "pink"
  },
  kai: {
    name: "Kai",
    role: "Adik • Penanya",
    roleEn: "Little Brother • Listener",
    avatar: "images/char-kai-face.png?v=2",
    color: "blue"
  }
};

const BIBLE_STORIES = [
  {
    id: "yunus-dan-ikan-besar",
    episode: "Cerita #06",
    publishDate: "2027-01-01",
    dateLabel: "Cerita Hari Ini",
    category: "Ketaatan & Kesempatan Baru",
    title: "Yunus & Ikan Besar",
    subtitle: "Saat Yunus sempat lari dari tugas Tuhan, Tuhan tetap menjaganya lewat ikan besar dan memberinya kesempatan baru untuk taat.",
    bibleBook: "Yunus 1–3",
    dialogue: [
      {
        speaker: "ocean",
        text: "Selamat Tahun Baru, Kai! Di hari pertama tahun baru ini, Kakak punya cerita seru banget tentang seseorang yang pernah menginap di dalam perut ikan raksasa!"
      },
      {
        speaker: "kai",
        text: "Haaah?! Di dalam perut ikan?! Emang nggak sempit dan gelap ya, Kak? Siapa namanya?"
      },
      {
        speaker: "ocean",
        text: "Namanya Yunus, Kai! Jadi waktu itu Tuhan menyuruh Yunus pergi ke sebuah kota besar bernama Niniwe untuk mengingatkan penduduknya supaya berbuat baik dan kembali kepada Tuhan."
      },
      {
        speaker: "kai",
        text: "Terus Yunus langsung berangkat ke Niniwe dong, Kak?"
      },
      {
        speaker: "ocean",
        text: "Eh, ternyata nggak, Kai! Yunus malah takut dan nggak mau pergi. Dia justru naik kapal kayu berlayar jauh ke arah yang berlawanan supaya bisa sembunyi dari Tuhan."
      },
      {
        speaker: "kai",
        text: "Waduh, emangnya kita bisa sembunyi dari Tuhan, Kak? Kan Tuhan melihat semuanya!"
      },
      {
        speaker: "ocean",
        text: "Betul banget, Kai! Di tengah laut, tiba-tiba angin bertiup sangat kencang dan ombak jadi tinggi sekali sampai kapalnya bergoyang hebat. Para pelaut panik, lalu Yunus mengaku kalau badai itu terjadi karena dia tidak taat kepada Tuhan.",
        illustration: {
          src: "images/stories/yunus-ikan-besar-1.jpg",
          alt: "Ilustrasi Yunus bersama para pelaut di atas kapal kayu yang diterjang ombak besar di tengah laut",
          caption: "Saat Yunus lari dari perintah Tuhan, badai besar mengguncang kapal yang ditumpanginya di tengah lautan."
        }
      },
      {
        speaker: "kai",
        text: "Aduh, kasihan! Terus gimana nasib Yunus, Kak?"
      },
      {
        speaker: "ocean",
        text: "Yunus meminta para pelaut menurunkannya ke laut supaya badainya berhenti. Begitu Yunus masuk ke laut, ombaknya langsung tenang! Dan Tuhan yang penuh kasih menyiapkan seekor ikan super besar untuk menelan Yunus supaya dia tetap selamat."
      },
      {
        speaker: "kai",
        text: "Waaah, jadi ikannya malah nolongin Yunus ya, Kak?! Terus Yunus ngapain aja di dalam perut ikan?"
      },
      {
        speaker: "ocean",
        text: "Selama tiga hari tiga malam di dalam perut ikan besar, Yunus jadi sadar akan kesalahannya. Dia berdoa sungguh-sungguh, minta maaf kepada Tuhan, dan berjanji akan taat melakukan tugas dari Tuhan.",
        illustration: {
          src: "images/stories/yunus-ikan-besar-2.jpg",
          alt: "Ilustrasi Yunus berdoa dengan tenang di dalam perut ikan besar yang berenang di bawah laut",
          caption: "Selama tiga hari di dalam perut ikan besar, Yunus berdoa, menyesali kesalahannya, dan berjanji untuk taat."
        }
      },
      {
        speaker: "kai",
        text: "Terus Tuhan dengar doanya Yunus nggak, Kak?"
      },
      {
        speaker: "ocean",
        text: "Dengar dong, Kai! Tuhan memerintahkan ikan besar itu berenang ke tepi pantai dan mengeluarkan Yunus dengan selamat di atas pasir yang kering. Tuhan memberi Yunus kesempatan kedua dan awal yang baru!",
        illustration: {
          src: "images/stories/yunus-ikan-besar-3.jpg",
          alt: "Ilustrasi Yunus berdiri gembira dan bersyukur di pantai berpasir sementara ikan besar berenang menjauh di laut yang cerah",
          caption: "Tuhan mengampuni Yunus dan mengantarnya selamat ke pantai, memberinya kesempatan baru untuk melangkah taat."
        }
      },
      {
        speaker: "kai",
        text: "Horeee! Habis itu Yunus jadi pergi ke Niniwe ya, Kak?"
      },
      {
        speaker: "ocean",
        text: "Iya, Kai! Kali ini Yunus langsung taat dan pergi ke Niniwe. Penduduk Niniwe mendengarkan pesan Tuhan, lalu mereka semua bertobat dan berubah menjadi orang-orang yang baik!"
      },
      {
        speaker: "kai",
        text: "Wah, pas banget buat Tahun Baru ya, Kak! Kalau kemarin kita pernah salah, di tahun yang baru ini Tuhan selalu kasih kesempatan baru buat jadi anak yang taat!"
      },
      {
        speaker: "ocean",
        text: "Cerdas banget adik Kakak! Yuk, di tahun 2027 ini kita mulai dengan hati yang baru, selalu dengar suara Tuhan, dan semangat berbuat baik setiap hari!"
      }
    ],
    conclusion:
      "Dari cerita Yunus dan ikan besar, kita belajar bahwa kita tidak bisa bersembunyi dari Tuhan, tetapi kasih Tuhan selalu lebih besar dari kesalahan kita. Di tahun yang baru ini, Tuhan selalu memberi kesempatan baru bagi setiap orang yang mau berdoa, menyesali kesalahan, dan melangkah dalam ketaatan.",
    verse:
      "\"Dalam kesusahanku aku berseru kepada Tuhan, dan Ia menjawab aku.\"",
    verseRef: "Yunus 2:2",
    en: {
      episode: "Story #06",
      category: "Obedience & New Beginnings",
      title: "Jonah & the Big Fish",
      subtitle: "When Jonah tried to run away from God's mission, God kept him safe inside a giant fish and gave him a brand-new chance to obey.",
      bibleBook: "Jonah 1–3",
      dialogue: [
        {
          speaker: "ocean",
          text: "Happy New Year, Kai! On this very first day of the new year, I have a super exciting story about someone who once stayed inside the belly of a giant fish!"
        },
        {
          speaker: "kai",
          text: "Whaaat?! Inside a fish's belly?! Wasn't it super cramped and dark? Who was it?"
        },
        {
          speaker: "ocean",
          text: "His name was Jonah, Kai! God told Jonah to go to a big city called Nineveh to remind the people there to do what is right and turn back to God."
        },
        {
          speaker: "kai",
          text: "So Jonah went straight to Nineveh right away, right?"
        },
        {
          speaker: "ocean",
          text: "Actually, no, Kai! Jonah got scared and didn't want to go. Instead, he boarded a wooden ship sailing far in the opposite direction to try to hide from God."
        },
        {
          speaker: "kai",
          text: "Uh-oh, can anyone really hide from God? God sees everything!"
        },
        {
          speaker: "ocean",
          text: "You're so right, Kai! Out in the middle of the sea, a fierce wind suddenly blew and giant waves tossed the ship wildly. The sailors panicked, and Jonah admitted the storm happened because he had disobeyed God.",
          illustration: {
            src: "images/stories/yunus-ikan-besar-1.jpg",
            alt: "Illustration of Jonah and the sailors aboard a wooden ship tossed by big waves during a storm at sea",
            caption: "When Jonah ran away from God's command, a mighty storm shook his ship in the middle of the sea."
          }
        },
        {
          speaker: "kai",
          text: "Oh no! What happened to Jonah next?"
        },
        {
          speaker: "ocean",
          text: "Jonah asked the sailors to lower him into the sea so the storm would calm down. As soon as Jonah entered the water, the waves grew completely still! And our loving God sent a huge fish to swallow Jonah and keep him safe."
        },
        {
          speaker: "kai",
          text: "Whoa, so the big fish actually rescued Jonah?! What did Jonah do inside the fish's belly?"
        },
        {
          speaker: "ocean",
          text: "For three days and three nights inside the big fish, Jonah realized his mistake. He prayed with all his heart, said sorry to God, and promised to obey God's mission.",
          illustration: {
            src: "images/stories/yunus-ikan-besar-2.jpg",
            alt: "Illustration of Jonah praying peacefully inside the gentle belly of the giant fish swimming underwater",
            caption: "For three days inside the big fish, Jonah prayed, said sorry, and promised to obey God."
          }
        },
        {
          speaker: "kai",
          text: "Did God hear Jonah's prayer?"
        },
        {
          speaker: "ocean",
          text: "Yes, He did, Kai! God commanded the big fish to swim to the shore and gently set Jonah back onto dry, sunny sand. God gave Jonah a second chance and a fresh new start!",
          illustration: {
            src: "images/stories/yunus-ikan-besar-3.jpg",
            alt: "Illustration of Jonah standing joyfully and thankfully on a sunny beach as the friendly giant fish swims away",
            caption: "God forgave Jonah and brought him safely to shore, giving him a brand-new start to walk in obedience."
          }
        },
        {
          speaker: "kai",
          text: "Yay! And after that, Jonah went to Nineveh, right?"
        },
        {
          speaker: "ocean",
          text: "Yes, Kai! This time Jonah obeyed right away and went to Nineveh. The people listened to God's message, turned from their wrong ways, and changed their hearts!"
        },
        {
          speaker: "kai",
          text: "Whoa, that's such a great New Year story! Even if we made mistakes before, in this new year God always gives us a fresh chance to obey!"
        },
        {
          speaker: "ocean",
          text: "Spot on, little brother! Let's start 2027 with a fresh heart, always listening to God and cheering each other on to do good every day!"
        }
      ],
      conclusion:
        "From the story of Jonah and the big fish, we learn that we can never hide from God, yet His love is always bigger than our mistakes. In this brand-new year, God always offers a fresh start to everyone who prays, turns back to Him, and walks in obedience.",
      verse:
        "\"In my distress I called to the Lord, and He answered me.\"",
      verseRef: "Jonah 2:2"
    }
  },
  {
    id: "musa-membelah-laut-merah",
    episode: "Cerita #05",
    publishDate: "2026-12-30",
    dateLabel: "Cerita Sebelumnya",
    category: "Pertolongan & Kuasa Tuhan",
    title: "Musa Membelah Laut Merah",
    subtitle: "Saat jalan terasa buntu di tepi lautan, Tuhan membuka jalan ajaib di tengah Laut Merah bagi umat-Nya.",
    bibleBook: "Keluaran 14",
    dialogue: [
      {
        speaker: "ocean",
        text: "Kai, coba bayangin! Kalau kita lagi jalan-jalan terus tiba-tiba di depan ada laut yang super luas dan nggak ada jembatan sama sekali, kita bisa lewat nggak?"
      },
      {
        speaker: "kai",
        text: "Mmm… nggak bisa dong, Kak! Harus naik kapal atau putar balik!"
      },
      {
        speaker: "ocean",
        text: "Nah, hari ini Kakak mau cerita tentang Musa dan bangsa Israel yang pernah ngalamin hal itu persis, Kai! Bahkan waktu itu, nggak ada kapal dan mereka nggak bisa putar balik."
      },
      {
        speaker: "kai",
        text: "Hah? Kenapa nggak bisa putar balik, Kak?"
      },
      {
        speaker: "ocean",
        text: "Jadi begini, Kai. Tuhan baru aja membebaskan bangsa Israel keluar dari Mesir dengan dipimpin oleh Musa. Tuhan bahkan menuntun mereka dengan tiang awan di siang hari dan tiang api di malam hari!"
      },
      {
        speaker: "kai",
        text: "Waaah, keren banget! Berarti mereka aman terus dong?"
      },
      {
        speaker: "ocean",
        text: "Tiba-tiba Raja Firaun berubah pikiran dan mengejar mereka dengan pasukan kereta kuda! Bangsa Israel pun terjebak: di depan ada Laut Merah yang luas, di belakang ada pasukan Firaun. Semua orang jadi panik dan ketakutan. Tapi Musa tetap tenang dan berkata, \"Janganlah takut! Berdirilah tetap dan lihatlah keselamatan dari Tuhan!\"",
        illustration: {
          src: "images/stories/musa-laut-merah-1.jpg",
          alt: "Ilustrasi Musa menenangkan bangsa Israel di tepi Laut Merah dengan tiang awan Tuhan yang menyertai mereka",
          caption: "Di tepi Laut Merah yang luas, Musa menenangkan bangsa Israel agar tetap percaya kepada pertolongan Tuhan."
        }
      },
      {
        speaker: "kai",
        text: "Terus gimana cara mereka nyeberang lautnya, Kak? Kan airnya dalam banget!"
      },
      {
        speaker: "ocean",
        text: "Tuhan bilang ke Musa supaya mengangkat tongkatnya dan mengulurkan tangannya ke atas Laut Merah. Begitu Musa taat melakukannya, Tuhan mengirimkan angin timur yang sangat kencang sepanjang malam!"
      },
      {
        speaker: "kai",
        text: "Wuuush! Terus air lautnya ke mana, Kak?"
      },
      {
        speaker: "ocean",
        text: "Air Laut Merah langsung terbelah dua, Kai! Di kiri dan kanan berdiri dinding air yang tinggi banget kayak akuarium raksasa, dan di tengah-tengahnya muncul jalan tanah yang kering!",
        illustration: {
          src: "images/stories/musa-laut-merah-2.jpg",
          alt: "Ilustrasi Musa mengangkat tongkatnya dan Laut Merah terbelah menjadi dua dinding air tinggi dengan jalan kering di tengahnya",
          caption: "Saat Musa taat mengangkat tongkatnya, Tuhan membelah Laut Merah dan membuka jalan kering di tengah lautan."
        }
      },
      {
        speaker: "kai",
        text: "Waaah, ajaib banget!! Ada ikan-ikan yang kelihatan di dinding airnya nggak ya, Kak?"
      },
      {
        speaker: "ocean",
        text: "Hehe, mungkin aja ada ikan yang ikut melongo lihat mereka lewat! Akhirnya seluruh bangsa Israel—ayah, ibu, anak-anak, sampai domba-domba mereka—berjalan dengan aman melewati dasar laut yang kering sampai ke seberang!",
        illustration: {
          src: "images/stories/musa-laut-merah-3.jpg",
          alt: "Ilustrasi bangsa Israel berjalan dengan gembira dan aman melintasi jalan kering di tengah Laut Merah yang terbelah",
          caption: "Seluruh bangsa Israel berjalan melintasi dasar Laut Merah yang kering dengan selamat menuju seberang."
        }
      },
      {
        speaker: "kai",
        text: "Terus pasukan Firaun yang ngejar gimana, Kak?"
      },
      {
        speaker: "ocean",
        text: "Begitu semua bangsa Israel sudah selamat di seberang, Tuhan menyuruh Musa mengulurkan tangannya lagi. Air laut pun kembali menyatu sehingga pasukan Firaun nggak bisa lagi mengejar mereka. Bangsa Israel langsung bernyanyi, menari, dan bersyukur kepada Tuhan!"
      },
      {
        speaker: "kai",
        text: "Keren banget Tuhan ya, Kak! Kalau lagi ada masalah yang kelihatannya nggak ada jalan keluar, Tuhan pasti bisa bukain jalan!"
      },
      {
        speaker: "ocean",
        text: "Betul banget, Kai! Nggak ada yang mustahil bagi Tuhan. Yang penting kita tetap percaya dan taat sama Tuhan seperti Musa."
      }
    ],
    conclusion:
      "Dari cerita Musa membelah Laut Merah, kita belajar untuk tidak panik saat menghadapi jalan buntu atau masalah yang terasa terlalu besar. Saat kita percaya dan taat kepada Tuhan, Dia sanggup membuka jalan pertolongan dengan cara yang ajaib.",
    verse:
      "\"Janganlah takut, berdirilah tetap dan lihatlah keselamatan dari Tuhan, yang akan diberikan-Nya hari ini kepadamu.\"",
    verseRef: "Keluaran 14:13",
    en: {
      episode: "Story #05",
      category: "God's Help & Power",
      title: "Moses Parts the Red Sea",
      subtitle: "When the road seemed completely blocked at the edge of the sea, God opened a miraculous path right through the Red Sea for His people.",
      bibleBook: "Exodus 14",
      dialogue: [
        {
          speaker: "ocean",
          text: "Kai, imagine this! If we were walking and suddenly there was a huge ocean right in front of us with no bridge at all, could we cross it?"
        },
        {
          speaker: "kai",
          text: "Hmm… no way! We'd need a boat or we'd have to turn back!"
        },
        {
          speaker: "ocean",
          text: "Well, today I want to tell you about Moses and the Israelites, who faced that exact situation, Kai! And they didn't have a boat, and they couldn't turn back either."
        },
        {
          speaker: "kai",
          text: "Huh? Why couldn't they turn back?"
        },
        {
          speaker: "ocean",
          text: "Here's what happened, Kai. God had just freed the Israelites from Egypt, with Moses leading them. God even guided them with a pillar of cloud by day and a pillar of fire by night!"
        },
        {
          speaker: "kai",
          text: "Woooow, so cool! Then they were safe the whole time, right?"
        },
        {
          speaker: "ocean",
          text: "Suddenly, Pharaoh changed his mind and chased after them with his army and chariots! The Israelites were trapped: the wide Red Sea was in front of them, and Pharaoh's army was behind them. Everyone panicked and got scared. But Moses stayed calm and said, \"Do not be afraid! Stand firm and you will see the deliverance the Lord will bring you!\"",
          illustration: {
            src: "images/stories/musa-laut-merah-1.jpg",
            alt: "Illustration of Moses reassuring the Israelites at the shore of the Red Sea with God's pillar of cloud watching over them",
            caption: "At the edge of the wide Red Sea, Moses reassured the Israelites to trust in God's help."
          }
        },
        {
          speaker: "kai",
          text: "Then how did they cross the sea? The water was super deep!"
        },
        {
          speaker: "ocean",
          text: "God told Moses to raise his staff and stretch out his hand over the Red Sea. As soon as Moses obeyed, God sent a mighty east wind that blew all night long!"
        },
        {
          speaker: "kai",
          text: "Whooosh! Where did all the water go?"
        },
        {
          speaker: "ocean",
          text: "The Red Sea split right in two, Kai! Tall walls of water stood up on the left and right like a giant aquarium, and a dry path appeared right down the middle!",
          illustration: {
            src: "images/stories/musa-laut-merah-2.jpg",
            alt: "Illustration of Moses raising his staff as the Red Sea parts into two towering walls of water with a dry path in between",
            caption: "When Moses obediently raised his staff, God parted the Red Sea and opened a dry path through the waters."
          }
        },
        {
          speaker: "kai",
          text: "Woooow, amazing!! Do you think little fish could be seen inside the water walls?"
        },
        {
          speaker: "ocean",
          text: "Hehe, maybe some fish were peeking out in surprise as they walked by! All the Israelites—moms, dads, kids, and even their sheep—walked safely across the dry seafloor all the way to the other side!",
          illustration: {
            src: "images/stories/musa-laut-merah-3.jpg",
            alt: "Illustration of the Israelites walking joyfully and safely along the dry path through the parted Red Sea",
            caption: "All the Israelites walked safely across the dry seafloor of the Red Sea to the other shore."
          }
        },
        {
          speaker: "kai",
          text: "And what happened to Pharaoh's army chasing them?"
        },
        {
          speaker: "ocean",
          text: "Once every single Israelite was safely on the other shore, God told Moses to stretch out his hand again. The sea rushed back together so Pharaoh's army couldn't chase them anymore. The Israelites sang, danced, and thanked God!"
        },
        {
          speaker: "kai",
          text: "God is so awesome! Even when a problem looks like there's no way out, God can always make a way!"
        },
        {
          speaker: "ocean",
          text: "That's right, Kai! Nothing is impossible for God. What matters is that we keep trusting and obeying Him just like Moses did."
        }
      ],
      conclusion:
        "From the story of Moses parting the Red Sea, we learn not to panic when we face a dead end or a problem that feels too big. When we trust and obey God, He is able to make a way and rescue us in miraculous ways.",
      verse:
        "\"Do not be afraid. Stand firm and you will see the deliverance the Lord will bring you today.\"",
      verseRef: "Exodus 14:13"
    }
  },
  {
    id: "nuh-dan-bahtera",
    episode: "Cerita #04",
    publishDate: "2026-12-29",
    dateLabel: "Cerita Sebelumnya",
    category: "Ketaatan & Janji Tuhan",
    title: "Nuh & Bahtera",
    subtitle: "Saat ketaatan Nuh membangun bahtera menyelamatkan keluarganya, dan pelangi menjadi tanda janji kasih Tuhan.",
    bibleBook: "Kejadian 6–9",
    dialogue: [
      {
        speaker: "ocean",
        text: "Kai, coba tebak! Kalau hujan turun terus-terusan dan ada pelangi indah di langit, Kakak selalu ingat cerita siapa di Alkitab?"
      },
      {
        speaker: "kai",
        text: "Mmm… cerita kapal besar yang banyak hewannya itu ya, Kak? Bahtera Nuh!"
      },
      {
        speaker: "ocean",
        text: "Bener banget, Kai! Dulu, bumi penuh dengan orang-orang yang jahat dan nggak mau dengar suara Tuhan. Tapi ada satu orang yang selalu setia, jujur, dan taat kepada Tuhan. Namanya Nuh."
      },
      {
        speaker: "kai",
        text: "Terus Tuhan suruh Nuh bikin kapal raksasa ya, Kak?"
      },
      {
        speaker: "ocean",
        text: "Iya! Tuhan kasih tahu Nuh bakal ada air bah besar yang menutupi seluruh bumi. Tuhan suruh Nuh bikin bahtera—kapal kayu yang gede banget—padahal waktu itu langit masih cerah dan belum ada hujan sama sekali!"
      },
      {
        speaker: "kai",
        text: "Wah, pasti orang-orang lain ketawain Nuh ya, Kak?"
      },
      {
        speaker: "ocean",
        text: "Betul, Kai. Banyak orang ngejek Nuh karena bikin kapal di tempat kering. Tapi Nuh tetap taat dan sabar mengerjakannya bersama keluarganya. Setelah bahtera selesai, Tuhan bawa semua jenis hewan datang berpasang-pasangan—ada gajah, jerapah, singa, domba, sampai burung-burung—masuk ke dalam bahtera!",
        illustration: {
          src: "images/stories/nuh-bahtera-1.jpg",
          alt: "Ilustrasi Nuh menyambut hewan-hewan yang berjalan berpasang-pasangan masuk ke dalam bahtera kayu besar",
          caption: "Dengan taat, Nuh membangun bahtera besar dan menyambut hewan-hewan yang datang berpasang-pasangan."
        }
      },
      {
        speaker: "kai",
        text: "Seru banget! Pasti rame kayak kebun binatang ya di dalam kapal!"
      },
      {
        speaker: "ocean",
        text: "Hehe, iya! Begitu Nuh, keluarganya, dan semua hewan sudah masuk, Tuhan sendiri yang menutup pintu bahtera. Nggak lama kemudian, hujan turun deras sekali selama 40 hari 40 malam sampai seluruh gunung tertutup air."
      },
      {
        speaker: "kai",
        text: "Aduh, kapalnya goyang-goyang nggak, Kak? Mereka aman kan?"
      },
      {
        speaker: "ocean",
        text: "Aman banget, Kai! Walaupun di luar air bah begitu luas, Tuhan menjaga bahtera Nuh tetap mengapung dengan selamat sampai hujan berhenti dan air perlahan mulai surut.",
        illustration: {
          src: "images/stories/nuh-bahtera-2.jpg",
          alt: "Ilustrasi bahtera Nuh mengapung dengan tenang dan aman di atas air bah yang luas",
          caption: "Tuhan menjaga Nuh, keluarganya, dan semua hewan tetap aman di dalam bahtera di tengah air bah."
        }
      },
      {
        speaker: "kai",
        text: "Terus gimana Nuh tahu kalau tanahnya sudah kering, Kak?"
      },
      {
        speaker: "ocean",
        text: "Nuh melepas seekor burung merpati dari jendela bahtera. Pas dilepas lagi, merpati itu pulang membawa sehelai daun zaitun segar di paruhnya! Itu tandanya pohon-pohon sudah mulai tumbuh dan tanah sudah kering."
      },
      {
        speaker: "kai",
        text: "Yeay! Terus muncul pelanginya kapan, Kak?"
      },
      {
        speaker: "ocean",
        text: "Begitu Nuh, keluarganya, dan semua hewan keluar dari bahtera, Nuh langsung berdoa dan mengucap syukur kepada Tuhan. Lalu Tuhan memunculkan pelangi warna-warni yang indah di langit sebagai tanda janji-Nya bahwa Tuhan nggak akan pernah lagi memusnahkan bumi dengan air bah.",
        illustration: {
          src: "images/stories/nuh-bahtera-3.jpg",
          alt: "Ilustrasi Nuh dan keluarganya bersyukur di luar bahtera dengan merpati membawa daun zaitun dan pelangi indah di langit",
          caption: "Merpati membawa daun zaitun dan pelangi indah bersinar di langit sebagai tanda janji kasih Tuhan."
        }
      },
      {
        speaker: "kai",
        text: "Wah, nanti kalau aku lihat pelangi, aku mau ingat kalau Tuhan selalu menepati janji-Nya ya, Kak!"
      },
      {
        speaker: "ocean",
        text: "Iya, Kai! Dan kita juga belajar taat sama Tuhan seperti Nuh, bahkan waktu orang lain nggak mengerti."
      }
    ],
    conclusion:
      "Dari cerita Nuh dan Bahtera, kita belajar bahwa ketaatan kepada Tuhan selalu membawa keselamatan dan berkat. Setiap kali kita melihat pelangi di langit, kita diingatkan bahwa Tuhan itu setia dan selalu menepati setiap janji-Nya.",
    verse:
      "\"Busur-Ku Kutaruh di awan, supaya itu menjadi tanda perjanjian antara Aku dan bumi.\"",
    verseRef: "Kejadian 9:13",
    en: {
      episode: "Story #04",
      category: "Obedience & God's Promise",
      title: "Noah & the Ark",
      subtitle: "When Noah's obedience in building the ark saved his family, and the rainbow became the sign of God's loving promise.",
      bibleBook: "Genesis 6–9",
      dialogue: [
        {
          speaker: "ocean",
          text: "Kai, guess what! Whenever it keeps raining and a pretty rainbow shows up in the sky, whose Bible story do I always think of?"
        },
        {
          speaker: "kai",
          text: "Hmm… the story about the giant boat full of animals? Noah's Ark!"
        },
        {
          speaker: "ocean",
          text: "Spot on, Kai! Long ago, the earth was full of people who did wrong and wouldn't listen to God. But there was one man who was always faithful, honest, and obedient to God. His name was Noah."
        },
        {
          speaker: "kai",
          text: "And then God told Noah to build a gigantic boat, right?"
        },
        {
          speaker: "ocean",
          text: "Yes! God told Noah a great flood was coming to cover the whole earth. God asked Noah to build an ark—a huge wooden ship—even though the sky was still clear and it hadn't rained at all!"
        },
        {
          speaker: "kai",
          text: "Whoa, the other people must have laughed at Noah!"
        },
        {
          speaker: "ocean",
          text: "They did, Kai. Many people teased Noah for building a ship on dry land. Still, Noah stayed obedient and patiently worked on it with his family. Once the ark was finished, God brought every kind of animal two by two—elephants, giraffes, lions, sheep, and even birds—right into the ark!",
          illustration: {
            src: "images/stories/nuh-bahtera-1.jpg",
            alt: "Illustration of Noah welcoming animals walking two by two into the big wooden ark",
            caption: "Obediently, Noah built the great ark and welcomed the animals arriving two by two."
          }
        },
        {
          speaker: "kai",
          text: "So cool! It must have been lively like a zoo inside the boat!"
        },
        {
          speaker: "ocean",
          text: "Hehe, yes! As soon as Noah, his family, and all the animals were inside, God Himself shut the door of the ark. Soon after, heavy rain poured down for 40 days and 40 nights until even the highest mountains were covered with water."
        },
        {
          speaker: "kai",
          text: "Whoa, did the boat rock a lot? Were they safe?"
        },
        {
          speaker: "ocean",
          text: "Super safe, Kai! Even though the floodwaters outside were huge, God kept Noah's ark floating safely until the rain stopped and the water slowly went down.",
          illustration: {
            src: "images/stories/nuh-bahtera-2.jpg",
            alt: "Illustration of Noah's ark floating calmly and safely across the vast floodwaters",
            caption: "God kept Noah, his family, and all the animals safe inside the ark amidst the flood."
          }
        },
        {
          speaker: "kai",
          text: "Then how did Noah know when the ground was dry?"
        },
        {
          speaker: "ocean",
          text: "Noah sent out a dove from the ark's window. When he sent it out again, the dove came back carrying a fresh olive leaf in its beak! That was the sign that trees were growing again and the land was dry."
        },
        {
          speaker: "kai",
          text: "Yay! And when did the rainbow appear?"
        },
        {
          speaker: "ocean",
          text: "As soon as Noah, his family, and all the animals stepped out of the ark, Noah prayed and thanked God. Then God placed a beautiful colorful rainbow in the sky as a sign of His promise never to destroy the earth with a flood again.",
          illustration: {
            src: "images/stories/nuh-bahtera-3.jpg",
            alt: "Illustration of Noah and his family giving thanks outside the ark with a dove carrying an olive leaf and a rainbow in the sky",
            caption: "A dove carrying an olive leaf and a bright rainbow shining in the sky as the sign of God's promise."
          }
        },
        {
          speaker: "kai",
          text: "Wow, next time I see a rainbow, I'll remember that God always keeps His promises!"
        },
        {
          speaker: "ocean",
          text: "Yes, Kai! And we also learn to obey God just like Noah, even when others don't understand."
        }
      ],
      conclusion:
        "From the story of Noah and the Ark, we learn that obeying God always brings safety and blessing. Every time we see a rainbow in the sky, we are reminded that God is faithful and always keeps every promise He makes.",
      verse:
        "\"I have set my rainbow in the clouds, and it will be the sign of the covenant between me and the earth.\"",
      verseRef: "Genesis 9:13"
    }
  },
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
    verseRef: "Daniel 6:23",
    en: {
      episode: "Story #03",
      category: "Faithfulness & Prayer",
      title: "Daniel in the Lions' Den",
      subtitle: "When faithful prayer kept Daniel calm and protected by God right inside the lions' den.",
      bibleBook: "Daniel 6:1–28",
      dialogue: [
        {
          speaker: "ocean",
          text: "Kai, today I have an exciting story! It's about someone who kept praying faithfully even when it wasn't allowed. His name is Daniel!"
        },
        {
          speaker: "kai",
          text: "Whoa, why wasn't he allowed to pray?"
        },
        {
          speaker: "ocean",
          text: "Here's what happened, Kai. Daniel was honest, wise, and greatly loved by King Darius. Because of that, some palace officials became jealous of Daniel."
        },
        {
          speaker: "kai",
          text: "Oh no, jealousy again like yesterday's story?"
        },
        {
          speaker: "ocean",
          text: "Right! They tried to find something wrong with Daniel, but they couldn't because he was always honest. So they set a trap: they convinced the king to make a new law that for 30 days, no one could pray to anyone except the king!"
        },
        {
          speaker: "kai",
          text: "Huh? What would happen if someone still prayed to God?"
        },
        {
          speaker: "ocean",
          text: "The punishment was super scary, Kai—being thrown into a lions' den! Still, Daniel wasn't afraid. Just like always, he went home to his room, opened his window, and prayed and thanked God three times a day.",
          illustration: {
            src: "images/stories/daniel-singa-1.jpg",
            alt: "Illustration of Daniel kneeling calmly in prayer near his bedroom window",
            caption: "Daniel stayed faithful, praying and giving thanks to God three times a day by his window."
          }
        },
        {
          speaker: "kai",
          text: "Whoa, Daniel was so brave! Did the jealous men see him?"
        },
        {
          speaker: "ocean",
          text: "Yes, they ran straight to tell the king. King Darius was really sad and didn't want to punish Daniel, but the royal law couldn't be undone. In the end, Daniel was placed into the dark lions' den."
        },
        {
          speaker: "kai",
          text: "Oh no, lions are so fierce! Did Daniel get hurt?"
        },
        {
          speaker: "ocean",
          text: "Now here's the miracle! All night long, the king couldn't sleep because he was so worried. Early in the morning, he hurried to the den and called out, \"Daniel, has your God been able to rescue you?\" And Daniel calmly answered that he was completely fine!"
        },
        {
          speaker: "kai",
          text: "How?! Were all the lions asleep?"
        },
        {
          speaker: "ocean",
          text: "God sent His angel to shut the mouths of all those lions, Kai! So the fierce lions just sat quietly and didn't hurt Daniel at all.",
          illustration: {
            src: "images/stories/daniel-singa-2.jpg",
            alt: "Illustration of Daniel in the lions' den protected by God's angel while the lions sit peacefully",
            caption: "God sent His angel to watch over Daniel so that all the lions sat calmly inside the den."
          }
        },
        {
          speaker: "kai",
          text: "Woooow, God is amazing! Then did they let Daniel out?"
        },
        {
          speaker: "ocean",
          text: "Yes! King Darius was overjoyed to see Daniel come out without a single scratch. From that day on, the king praised Daniel's God and told everyone to honor the living God.",
          illustration: {
            src: "images/stories/daniel-singa-3.jpg",
            alt: "Illustration of King Darius welcoming Daniel safely out of the lions' den in the morning",
            caption: "King Darius rejoiced to welcome Daniel safely out of the lions' den without a single scratch."
          }
        },
        {
          speaker: "kai",
          text: "I want to pray faithfully like Daniel too, so God always watches over me!"
        },
        {
          speaker: "ocean",
          text: "Amen! Let's never get lazy about praying, whether we're happy or feeling scared, Kai."
        }
      ],
      conclusion:
        "From the story of Daniel in the lions' den, we learn to stay faithful in prayer and trust God in every situation. When we rely on God with all our heart, He is able to protect and help us even in the scariest moments.",
      verse:
        "\"My God sent his angel, and he shut the mouths of the lions. They have not hurt me, because I was found innocent in his sight.\"",
      verseRef: "Daniel 6:22"
    }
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
    verseRef: "Kejadian 4:7",
    en: {
      episode: "Story #02",
      category: "Love & Sincerity",
      title: "Cain & Abel",
      subtitle: "When jealousy made an older brother forget to love his own little brother.",
      bibleBook: "Genesis 4:1–16",
      dialogue: [
        {
          speaker: "ocean",
          text: "Kai, guess what? Today I want to tell you about the very first two siblings in the Bible. Their names are Cain and Abel!"
        },
        {
          speaker: "kai",
          text: "Ooh, like us? An older sibling and a younger one?"
        },
        {
          speaker: "ocean",
          text: "Yes, just like us! Cain was the older brother, and he worked the fields. Abel was the younger brother, and he was a shepherd who cared for sheep.",
          illustration: {
            src: "images/stories/kain-habel-1.jpg",
            alt: "Illustration of Cain tending crops and Abel shepherding sheep",
            caption: "Cain tended the garden and his crops, while Abel cared for his flock of sheep."
          }
        },
        {
          speaker: "kai",
          text: "Did they get along well?"
        },
        {
          speaker: "ocean",
          text: "At first they did. One day, both of them brought offerings to God. Abel gave his very best with a sincere heart, while Cain only gave whatever was left over."
        },
        {
          speaker: "kai",
          text: "Whose offering made God happier?"
        },
        {
          speaker: "ocean",
          text: "God was so pleased with Abel's sincere heart! But instead of being glad, Cain became upset and deeply jealous of his little brother.",
          illustration: {
            src: "images/stories/kain-habel-2.jpg",
            alt: "Illustration of Abel's offering accepted by God while Cain looks jealous",
            caption: "Abel offered his best with a sincere heart, while Cain began to fill with jealousy."
          }
        },
        {
          speaker: "kai",
          text: "Aw, why didn't he just be happy for Abel?"
        },
        {
          speaker: "ocean",
          text: "That's the lesson, Kai. God even gently warned Cain not to let anger take over his heart. Sadly, Cain refused to listen."
        },
        {
          speaker: "kai",
          text: "Then what did Cain do?"
        },
        {
          speaker: "ocean",
          text: "When they were out in the field, Cain couldn't control his anger. He ended up hurting his little brother so badly that Abel was gone forever.",
          illustration: {
            src: "images/stories/kain-habel-3.jpg",
            alt: "Illustration of Cain sitting sadly in the field beside Abel's shepherd staff",
            caption: "Deep sorrow comes when jealousy and anger are allowed to rule our hearts."
          }
        },
        {
          speaker: "kai",
          text: "Oh… poor Abel."
        },
        {
          speaker: "ocean",
          text: "Yes, Kai. God was very sad to see what happened. From this story we learn: always give your best with a sincere heart, and never let jealousy make us forget to love our siblings."
        },
        {
          speaker: "kai",
          text: "I don't ever want to be jealous. I love you, Kak Ocean!"
        },
        {
          speaker: "ocean",
          text: "I love you too, Kai! Let's always look out for each other."
        }
      ],
      conclusion:
        "From the story of Cain and Abel, we learn to always give our very best to God with a sincere heart, and to guard our hearts from jealousy and anger so our love for family and others stays strong.",
      verse:
        "\"If you do what is right, will you not be accepted? But if you do not do what is right, sin is crouching at your door; it desires to have you, but you must rule over it.\"",
      verseRef: "Genesis 4:7"
    }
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
    verseRef: "1 Samuel 17:47",
    en: {
      episode: "Story #01",
      category: "Courage & Faith",
      title: "David & Goliath",
      subtitle: "When a young shepherd stepped forward to face a giant with faith in God.",
      bibleBook: "1 Samuel 17",
      dialogue: [
        {
          speaker: "ocean",
          text: "Kai, guess what? Today I want to tell you about a super brave young boy. His name is David!"
        },
        {
          speaker: "kai",
          text: "David? Was he as strong as a superhero?"
        },
        {
          speaker: "ocean",
          text: "He didn't wear huge armor, Kai. He was just a shepherd boy. He was small, and his job was watching over sheep while singing and playing his harp."
        },
        {
          speaker: "kai",
          text: "Then who did he face that made him so brave?"
        },
        {
          speaker: "ocean",
          text: "He faced a giant named Goliath! He was super tall, had a booming voice, and wore heavy armor with a giant spear. Even all the trained soldiers were too scared to step forward."
        },
        {
          speaker: "kai",
          text: "Whoa, so huge! If David was still small, did he bring a big sword too?"
        },
        {
          speaker: "ocean",
          text: "Not at all! When David tried on the king's armor, it was way too big and heavy. So David only took his shepherd's staff, a sling, and five smooth stones from the stream."
        },
        {
          speaker: "kai",
          text: "Huh? Just little stones? Wasn't David scared of losing?"
        },
        {
          speaker: "ocean",
          text: "Because David didn't go alone, Kai. David told Goliath, \"You come against me with sword and spear, but I come against you in the name of the Lord Almighty!\" David trusted that the same God who helped him protect his sheep from lions and bears would help him against Goliath too."
        },
        {
          speaker: "kai",
          text: "And then… and then… what happened?!"
        },
        {
          speaker: "ocean",
          text: "David ran forward, spun his sling, whoosh! That little stone flew straight and hit Goliath right on the forehead. Goliath crashed to the ground, even though he was a giant!",
          illustration: {
            src: "images/stories/daud-goliat.jpg",
            alt: "Illustration of David slinging a stone toward Goliath",
            caption: "David slinging a stone as he faced Goliath — 1 Samuel 17."
          }
        },
        {
          speaker: "kai",
          text: "So awesome! So it wasn't because the stone was magical, right?"
        },
        {
          speaker: "ocean",
          text: "Exactly, Kai. It wasn't the stone or David's own strength—it was because God was with David."
        }
      ],
      conclusion:
        "From the story of David and Goliath, we learn that facing big challenges doesn't require waiting until we are big or mighty. Like David, when we trust and rely on God, even the simplest things we have can be used by God to bring victory.",
      verse:
        "\"It is not by sword or spear that the Lord saves; for the battle is the Lord's.\"",
      verseRef: "1 Samuel 17:47"
    }
  }
];
