// Data Keluarga Ocean Simbolon
// Silakan ubah teks, tanggal, hobi, atau tambahkan path foto asli (mis. "images/sherwin.jpg") di sini.

const FAMILY_DATA = {
  members: [
    {
      id: "sherwin",
      fullName: "William Sherwin Simbolon",
      nickname: "Sherwin",
      role: "Ayah",
      gender: "Laki-laki",
      initials: "WS",
      accent: "ayah",
      photo: "images/sherwin.jpg",
      birthInfo: "Merak, 31 Agustus 1995",
      shortBio: "Kepala keluarga yang menjadi teladan, pelindung, dan sahabat terbaik bagi istri serta kedua anaknya.",
      fullBio:
        "William Sherwin Simbolon, akrab disapa Sherwin, adalah pilar utama dalam Keluarga Ocean Simbolon. Dengan ketenangan, tanggung jawab, dan kasih sayang, beliau membimbing keluarga agar selalu bertumbuh dalam kehangatan dan kebersamaan.",
      highlights: [
        { label: "Tempat, Tanggal Lahir", value: "Merak, 31 Agustus 1995" },
        { label: "Peran", value: "Ayah & Kepala Keluarga" },
        { label: "Marga", value: "Simbolon" },
        { label: "Ciri Khas", value: "Tegas, hangat, dan penuh perhatian" }
      ]
    },
    {
      id: "ester",
      fullName: "Ester J E W Ndruru",
      nickname: "Ester",
      role: "Ibu",
      gender: "Perempuan",
      initials: "EN",
      accent: "ibu",
      photo: "images/ester.jpg",
      birthInfo: "Pekanbaru, 14 Juni 1996",
      shortBio: "Hati dari rumah tangga yang menghadirkan keteduhan, kasih sayang, dan kehangatan setiap hari.",
      fullBio:
        "Ester J E W Ndruru adalah sosok ibu yang penuh kelembutan dan ketulusan. Beliau menjaga keharmonisan rumah, mendampingi tumbuh kembang Ocean dan Kai dengan penuh kesabaran, serta selalu membawa suasana hangat di dalam keluarga.",
      highlights: [
        { label: "Tempat, Tanggal Lahir", value: "Pekanbaru, 14 Juni 1996" },
        { label: "Peran", value: "Ibu Rumah Tangga & Pendamping" },
        { label: "Marga", value: "Ndruru" },
        { label: "Ciri Khas", value: "Penyayang, telaten, dan menenangkan" }
      ]
    },
    {
      id: "ocean",
      fullName: "Ocean Abygail Simbolon",
      nickname: "Ocean",
      role: "Anak Pertama",
      gender: "Perempuan",
      initials: "OA",
      accent: "ocean",
      photo: "images/ocean.jpg?v=2",
      birthInfo: "Tangerang, 12 Agustus 2024",
      shortBio: "Putri pertama yang ceria, penuh semangat, dan menjadi kakak yang manis bagi adiknya.",
      fullBio:
        "Ocean Abygail Simbolon, dipanggil Ocean, adalah anak pertama perempuan di keluarga kami. Seperti arti namanya yang berarti samudra, Ocean membawa keceriaan yang luas, rasa ingin tahu yang tinggi, dan menjadi kakak yang penuh perhatian bagi Kai.",
      highlights: [
        { label: "Tempat, Tanggal Lahir", value: "Tangerang, 12 Agustus 2024" },
        { label: "Peran", value: "Anak Pertama (Kakak)" },
        { label: "Jenis Kelamin", value: "Perempuan" },
        { label: "Makna Nama", value: "Samudra yang luas & pembawa sukacita" }
      ]
    },
    {
      id: "kai",
      fullName: "Kai Nicanor Simbolon",
      nickname: "Kai",
      role: "Anak Kedua",
      gender: "Laki-laki",
      initials: "KN",
      accent: "kai",
      photo: "images/kai.jpg",
      birthInfo: "Tangerang, 11 November 2026",
      shortBio: "Putra kedua yang menggemaskan dan selalu membawa kebahagiaan hangat di tengah keluarga.",
      fullBio:
        "Kai Nicanor Simbolon, akrab disapa Kai, adalah anak kedua laki-laki yang melengkapi kebahagiaan Keluarga Ocean Simbolon. Dengan energi dan senyumnya yang hangat, Kai menjadi teman bermain terbaik bagi Kakak Ocean serta sumber keceriaan bagi Ayah dan Ibu.",
      highlights: [
        { label: "Tempat, Tanggal Lahir", value: "Tangerang, 11 November 2026" },
        { label: "Peran", value: "Anak Kedua (Adik)" },
        { label: "Jenis Kelamin", value: "Laki-laki" },
        { label: "Makna Nama", value: "Lautan & pembawa kemenangan" }
      ]
    }
  ],

  elders: [
    {
      id: "opung-doli",
      fullName: "Bpk. Donal Simbolon",
      nickname: "Opung Doli",
      role: "Opung Doli",
      gender: "Laki-laki",
      photo: "images/galeri/galeri-8.jpg",
      fullBio:
        "Bpk. Donal Simbolon adalah Opung Doli tercinta bagi Ocean dan Kai, ayahanda dari William Sherwin Simbolon yang selalu menjadi panutan, sumber hikmat, dan kasih bagi keluarga.",
      highlights: [
        { label: "Panggilan", value: "Opung Doli" },
        { label: "Nama", value: "Bpk. Donal Simbolon" },
        { label: "Hubungan", value: "Ayah dari Sherwin • Kakek Ocean & Kai" },
        { label: "Marga", value: "Simbolon" }
      ]
    },
    {
      id: "opung-boru",
      fullName: "Ibu Riris Hutahuruk",
      nickname: "Opung Boru",
      role: "Opung Boru",
      gender: "Perempuan",
      photo: "images/galeri/galeri-8.jpg",
      fullBio:
        "Ibu Riris Hutahuruk adalah Opung Boru tercinta bagi Ocean dan Kai, ibunda dari William Sherwin Simbolon yang penuh kasih sayang, doa, dan kehangatan untuk anak serta cucu-cucu.",
      highlights: [
        { label: "Panggilan", value: "Opung Boru" },
        { label: "Nama", value: "Ibu Riris Hutahuruk" },
        { label: "Hubungan", value: "Ibu dari Sherwin • Nenek Ocean & Kai" },
        { label: "Boru", value: "Hutahuruk" }
      ]
    }
  ],

  values: [
    {
      number: "01",
      title: "Sabat yang Dirindukan Keluarga",
      description:
        "\"The Sabbath should be made so interesting to our families.\"",
      source: "— Ellen G. White"
    },
    {
      number: "02",
      title: "Jam Paling Manis di Rumah",
      description:
        "\"The hours of morning and evening worship should be the sweetest and most helpful of the day.\"",
      source: "— Ellen G. White, Child Guidance"
    },
    {
      number: "03",
      title: "Kasih Kristus yang Memulihkan",
      description:
        "\"The love which Christ diffuses through the whole being is a vitalizing power.\"",
      source: "— Ellen G. White, The Ministry of Healing, hlm. 115–116"
    },
    {
      number: "04",
      title: "Pandanglah ke Atas dalam Iman",
      description:
        "\"Look up, look up, and let your faith continually increase.\"",
      source: "— Ellen G. White, The Faith I Live By, hlm. 362"
    }
  ],

  timeline: [
    {
      tag: "Babak Pertama",
      title: "Bersatunya Sherwin & Ester",
      description:
        "Awal mula terbentuknya keluarga kecil kami, menyatukan langkah William Sherwin Simbolon dan Ester J E W Ndruru dalam satu komitmen kasih."
    },
    {
      tag: "12 Agustus 2024",
      title: "Hadirnya Ocean Abygail Simbolon",
      description:
        "Kelahiran putri pertama kami di Tangerang, Ocean, yang membawa kebahagiaan baru dan menjadi inspirasi nama besar keluarga kami."
    },
    {
      tag: "11 November 2026",
      title: "Hadirnya Kai Nicanor Simbolon",
      description:
        "Kehadiran putra kedua kami di Tangerang, Kai, yang menyempurnakan rumah tangga kami menjadi keluarga beranggotakan empat orang yang penuh tawa."
    },
    {
      tag: "Hari Ini & Seterusnya",
      title: "Beribadah & Bertumbuh Bersama",
      description:
        "Menyambut setiap Sabat dengan sukacita, menjaga mezbah keluarga, dan melangkah bersama dalam kasih Kristus hingga kedatangan-Nya."
    }
  ],

  galleryDriveUrl: "https://drive.google.com/drive/folders/1TlRRFa0LWh6YCW8Mu7FAbeN8wYc7zgtw",

  gallery: [
    {
      id: "g1",
      title: "Momen Natal Bersama #1",
      caption: "Kehangatan dan senyum Keluarga Ocean Simbolon.",
      photo: "images/galeri/galeri-1.jpg",
      featured: true
    },
    {
      id: "g2",
      title: "Momen Natal Bersama #2",
      caption: "Kebersamaan penuh sukacita di rumah kami.",
      photo: "images/galeri/galeri-2.jpg"
    },
    {
      id: "g3",
      title: "Momen Natal Bersama #3",
      caption: "Tawa dan cerita hangat yang selalu kami simpan.",
      photo: "images/galeri/galeri-3.jpg"
    },
    {
      id: "g4",
      title: "Momen Natal Bersama #4",
      caption: "Kasih keluarga yang menjadi berkat terindah.",
      photo: "images/galeri/galeri-4.jpg"
    },
    {
      id: "g5",
      title: "Momen Natal Bersama #5",
      caption: "Potret kebahagiaan di penghujung tahun.",
      photo: "images/galeri/galeri-5.jpg"
    },
    {
      id: "g6",
      title: "Momen Natal Bersama #6",
      caption: "Kenangan manis yang tak terlupakan.",
      photo: "images/galeri/galeri-6.jpg"
    },
    {
      id: "g7",
      title: "Momen Natal Bersama #7",
      caption: "Selamat Natal dari Keluarga Ocean Simbolon.",
      photo: "images/galeri/galeri-7.jpg"
    },
    {
      id: "g8",
      title: "Opung Doli, Opung Boru, Ocean & Kai",
      caption: "Kasih hangat Opung Doli dan Opung Boru bersama cucu tersayang, Ocean dan Kai.",
      photo: "images/galeri/galeri-8.jpg"
    }
  ]
};
