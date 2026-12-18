const buatRubrikStandar = (aspek) => [
  {
    level: 'Baru Berkembang',
    rentang: '0 - 40%',
    deskripsi: `Peserta didik belum mampu menguraikan konsep ${aspek} secara tepat dan memerlukan pendampingan khusus.`,
  },
  {
    level: 'Layak',
    rentang: '41 - 65%',
    deskripsi: `Peserta didik mampu menjelaskan pokok-pokok ${aspek}, namun analisis teologis dan aplikasinya masih terbatas.`,
  },
  {
    level: 'Cakap',
    rentang: '66 - 85%',
    deskripsi: `Peserta didik mampu menganalisis ${aspek} berdasarkan Alkitab dan menerapkannya secara kritis dalam kehidupan majemuk.`,
  },
  {
    level: 'Mahir',
    rentang: '86 - 100%',
    deskripsi: `Peserta didik mampu mengevaluasi isu kompleks terkait ${aspek} secara teologis-reflektif serta menjadi penggerak teladan.`,
  },
];

export const MODUL_KELAS_11 = [
  {
    id: 'k11-b1',
    kelas: 11,
    fase: 'F',
    semester: 1,
    bab: 1,
    kodeTp: '11.1.1',
    elemen: 'Allah Berkarya',
    subElemen: 'Allah Pencipta',
    judul: 'Mensyukuri Pertumbuhan Diri Secara Sosial, Intelektual, dan Budaya',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Lukas 2:52',
      teks: 'Dan Yesus makin bertambah besar dan bertambah hikmat-Nya dan besar-Nya, dan makin dikasihi oleh Allah dan manusia.',
    },
    laguRohani: 'KJ No. 415 — Gembala Baik Bersuling Nan Merdu',
    tp: 'Peserta didik mensyukuri karya Allah dalam pertumbuhan dirinya sebagai pribadi mandiri dalam aspek sosial, intelektual, dan budaya meneladani pertumbuhan Yesus.',
    atpLangkah: [
      'Mengidentifikasi tantangan pertumbuhan sosial, intelektual, dan budaya remaja kelas XI.',
      'Menafsirkan makna pertumbuhan Yesus dalam hikmat, tubuh, dan perkenanan Allah serta manusia (Lukas 2:52).',
      'Merancang pengembangan talenta intelektual dan kepekaan budaya demi kemuliaan Tuhan.',
    ],
    p5: ['Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia', 'Mandiri', 'Berkebinekaan Global'],
    kktp: {
      kriteria: [
        'Menjelaskan 3 dimensi pertumbuhan Fase F (sosial, intelektual, budaya) secara tepat.',
        'Menghubungkan teladan Lukas 2:52 dengan sikap kritis terhadap budaya populer.',
        'Menyusun peta pengembangan diri dan talenta kelas XI.',
      ],
      rubrik: buatRubrikStandar('pertumbuhan diri aspek sosial, intelektual, dan budaya'),
    },
    materi: {
      ringkasan:
        'Pada Fase F (kelas XI), siswa memasuki fase pencarian identitas yang lebih matang secara intelektual, jejaring sosial, dan interaksi dengan budaya populer maupun budaya lokal. Teladan Yesus dalam Lukas 2:52 menunjukkan pertumbuhan seimbang yang berkenan di hadapan Allah dan sesama.',
      subtopik: [
        {
          judul: '1. Pertumbuhan Intelektual dan Berpikir Kritis',
          isi: 'Pertumbuhan intelektual menuntut pelajar Kristen rajin belajar, berintegritas akademik, serta menguji tren budaya populer dengan terang firman Tuhan (1 Tesalonika 5:21).',
        },
        {
          judul: '2. Pertumbuhan Sosial dan Budaya Lokal',
          isi: 'Iman Kristen menghargai kearifan budaya daerah yang luhur (gotong royong, sopan santun, musik/seni tradisional) sebagai bagian dari anugerah Tuhan, selama tidak bertentangan dengan Injil.',
        },
      ],
      studiKasus:
        'Banyak remaja merasa malu terhadap bahasa dan budaya daerah asalnya karena menganggap budaya asing di media sosial jauh lebih keren. Bagaimana iman Kristen memandang identitas budaya dan pertumbuhan sosial remaja?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa telah memahami konsep dasar kedewasaan holistik di kelas X.',
      saranaPrasarana: 'Alkitab, Peta Konsep Talenta, Slide Presentasi.',
      targetSiswa: 'Peserta didik kelas XI.',
      modelPembelajaran: 'Discovery Learning & Diskusi Panel.',
      pemahamanBermakna:
        'Pertumbuhan intelektual dan kecintaan pada budaya luhur berjalan selaras dengan kedalaman iman kepada Kristus.',
      pertanyaanPemantik: [
        'Bagaimana cara menyaring tren budaya populer di TikTok/Instagram agar tetap sesuai nilai Kristiani?',
        'Talenta intelektual dan sosial apa yang ingin kamu kembangkan di kelas XI ini?',
      ],
      kegiatan: {
        pendahuluan: ['Salam, pujian, doa pembuka, apersepsi tren budaya remaja masa kini.'],
        inti: [
          'Kajian teks Lukas 2:52 dan 1 Tesalonika 5:21.',
          'Diskusi kelompok: Membedah pengaruh budaya populer vs kearifan lokal.',
          'Presentasi Peta Pengembangan Diri Sosial-Intelektual-Budaya.',
        ],
        penutup: ['Refleksi syukur dan doa penutup.'],
      },
      asesmen: {
        diagnostik: 'Tanya jawab pemahaman pertumbuhan Fase F.',
        formatif: 'Lembar analisis kritis tren budaya remaja.',
        sumatif: 'Portofolio Peta Pengembangan Talenta dan tes uraian.',
      },
      pengayaanRemedial: 'Pengayaan: Kajian kontekstualisasi budaya dalam ibadah gereja di Indonesia. Remedial: Ringkasan Lukas 2:52.',
      lkpd: {
        judul: 'LKPD Bab 1: Pertumbuhan Sosial, Intelektual, & Budaya',
        petunjuk: 'Lakukan analisis diri berdasarkan Lukas 2:52.',
        tugas: [
          'Sebutkan 2 nilai budaya daerahmu yang selaras dengan nilai Kristiani.',
          'Buat target pengembangan kemampuan berpikir kritis dan relasi sosialmu semester ini.',
        ],
      },
      glosarium: [
        { istilah: 'Inculturasi / Kontekstualisasi', arti: 'Penghayatan nilai Injil yang berakar dan berdialog sehat dengan budaya setempat.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2021). Pendidikan Agama Kristen dan Budi Pekerti Kelas XI.'],
    },
  },
  {
    id: 'k11-b2',
    kelas: 11,
    fase: 'F',
    semester: 1,
    bab: 2,
    kodeTp: '11.1.2',
    elemen: 'Allah Berkarya',
    subElemen: 'Allah Pemelihara',
    judul: 'Allah Menyertai Pergumulan Hidup dan Keluarga Modern',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Yesaya 41:10',
      teks: 'Janganlah takut, sebab Aku menyertai engkau, janganlah bimbang, sebab Aku ini Allahmu; Aku akan meneguhkan, bahkan akan menolong engkau.',
    },
    laguRohani: 'KJ No. 408 — Di Jalanku Ku Diiring',
    tp: 'Peserta didik memahami penyertaan Allah di tengah pergumulan hidup pribadi dan dinamika keluarga modern serta membangun pengharapan yang tangguh.',
    atpLangkah: [
      'Mengidentifikasi pergumulan nyata remaja kelas XI dan keluarga modern (tekanan akademik, relasi keluarga, ekonomi, kesehatan mental).',
      'Menafsirkan janji penyertaan Tuhan dalam Yesaya 41:10 dan Mazmur 23.',
      'Menerapkan prinsip ketangguhan rohani (resiliensi iman) dalam menghadapi krisis.',
    ],
    p5: ['Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia', 'Mandiri'],
    kktp: {
      kriteria: [
        'Mengidentifikasi sumber pergumulan keluarga modern secara empatik.',
        'Menjelaskan pesan pengharapan Yesaya 41:10 dan Mazmur 23.',
        'Merumuskan strategi sehat mengelola stres dan pergumulan dengan iman.',
      ],
      rubrik: buatRubrikStandar('pengharapan iman di tengah pergumulan hidup'),
    },
    materi: {
      ringkasan:
        'Keluarga Kristen tidak kebal terhadap krisis—konflik orang tua, tekanan ekonomi, kesepian, maupun kecemasan masa depan. Iman Kristen memberi jaminan penyertaan Allah yang meneguhkan langkah melewati lembah kekelaman.',
      subtopik: [
        {
          judul: '1. Realitas Pergumulan Keluarga Masa Kini',
          isi: 'Perubahan sosial, tuntutan karier, dan kesenjangan komunikasi dapat mengguncang ketahanan keluarga. Gereja dan remaja dipanggil tidak menghakimi, melainkan saling menopang.',
        },
        {
          judul: '2. Resiliensi Iman dalam Penyertaan Allah',
          isi: 'Dalam Mazmur 23:4, pemazmur berjalan "dalam lembah kekelaman", bukan menghindarinya, namun tidak takut karena gada dan tongkat Tuhan menghiburkannya.',
        },
      ],
      studiKasus:
        'Mira merasa tertekan karena orang tuanya sering bertengkar dan nilai akademiknya menurun. Ia mulai menarik diri dari pergaulan. Bagaimana peran iman, dukungan konseling sekolah, dan persekutuan gereja menolong Mira?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa memahami konsep pemeliharaan Allah.',
      saranaPrasarana: 'Alkitab, Kotak Doa Anonim, Papan Tulis.',
      targetSiswa: 'Peserta didik kelas XI.',
      modelPembelajaran: 'Contextual Teaching and Learning & Pastoral Sharing.',
      pemahamanBermakna:
        'Iman tidak meniadakan badai hidup, tetapi memberi jangkar pengharapan agar jiwa tetap kokoh bersama Kristus.',
      pertanyaanPemantik: [
        'Mengapa orang beriman tetap bisa mengalami kesulitan atau kesedihan?',
        'Kepada siapa kamu biasa mencari pertolongan saat menghadapi masalah berat?',
      ],
      kegiatan: {
        pendahuluan: ['Pujian "Di Jalanku Ku Diiring", doa pembuka.'],
        inti: [
          'Kajian teks Mazmur 23 dan Yesaya 41:10.',
          'Menulis pergumulan secara anonim di kartu doa, lalu guru/teman saling mendoakan secara umum.',
          'Diskusi kelompok tentang resiliensi iman dan dukungan kesehatan mental yang sehat.',
        ],
        penutup: ['Doa penguatan dan berkat.'],
      },
      asesmen: {
        diagnostik: 'Refleksi awal tentang makna ketenangan batin.',
        formatif: 'Analisis kasus Mira dan respons empatik.',
        sumatif: 'Esai reflektif "Penyertaan Allah di Lembah Kekelaman" berdasarkan Mazmur 23.',
      },
      pengayaanRemedial: 'Pengayaan: Kajian kitab Ayub tentang ketekunan di tengah penderitaan. Remedial: Menuliskan 3 janji Tuhan dari Yesaya 41:10.',
      lkpd: {
        judul: 'LKPD Bab 2: Jangkar Pengharapan di Tengah Badai',
        petunjuk: 'Bacalah Mazmur 23 dan Yesaya 41:10 sebelum menjawab.',
        tugas: [
          'Jelaskan makna "gada-Mu dan tongkat-Mu itulah yang menghibur aku" dalam Mazmur 23:4.',
          'Tuliskan langkah sehat saat menghadapi stres belajar dan masalah keluarga.',
        ],
      },
      glosarium: [
        { istilah: 'Resiliensi Iman', arti: 'Ketahanan dan kemampuan bangkit kembali dari keterpurukan dengan bertumpu pada iman.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2021). Pendidikan Agama Kristen dan Budi Pekerti Kelas XI.'],
    },
  },
  {
    id: 'k11-b3',
    kelas: 11,
    fase: 'F',
    semester: 1,
    bab: 3,
    kodeTp: '11.2.1',
    elemen: 'Manusia dan Nilai-Nilai Kristiani',
    subElemen: 'Hakikat Manusia',
    judul: 'Hak Asasi Manusia (HAM) dalam Perspektif Iman Kristen',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Kejadian 1:27',
      teks: 'Maka Allah menciptakan manusia itu menurut gambar-Nya, menurut gambar Allah diciptakan-Nya dia; laki-laki dan perempuan diciptakan-Nya mereka.',
    },
    laguRohani: 'PKJ No. 264 — Apalah Arti Ibadahmu',
    tp: 'Peserta didik memahami bahwa Hak Asasi Manusia bersumber dari martabat manusia sebagai Imago Dei dan mampu menganalisis pelanggaran HAM di masyarakat.',
    atpLangkah: [
      'Menjelaskan dasar teologis HAM dari Kejadian 1:27 dan Galatia 3:28.',
      'Mengidentifikasi hak-hak dasar manusia (hak hidup, beragama, berpendapat, pendidikan, bebas dari diskriminasi).',
      'Menganalisis kasus pelanggaran HAM di lingkungan remaja maupun masyarakat dan sikap etis Kristen.',
    ],
    p5: ['Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia', 'Bernalar Kritis', 'Berkebinekaan Global'],
    kktp: {
      kriteria: [
        'Menghubungkan konsep Imago Dei dengan kesetaraan martabat semua manusia.',
        'Membedakan pelaksanaan hak asasi yang bertanggung jawab dengan kebebasan tanpa batas.',
        'Menganalisis studi kasus pelanggaran HAM dan merumuskan pembelaan berbasis kasih dan keadilan.',
      ],
      rubrik: buatRubrikStandar('Hak Asasi Manusia dalam perspektif iman Kristen'),
    },
    materi: {
      ringkasan:
        'HAM bukanlah sekadar kesepakatan hukum internasional, melainkan hak kodrati yang melekat karena setiap manusia—tanpa memandang suku, gender, status ekonomi, atau agama—diciptakan segambar dengan Allah (Imago Dei).',
      subtopik: [
        {
          judul: '1. Imago Dei sebagai Fondasi Martabat Manusia',
          isi: 'Merendahkan, menindas, atau merampas hak sesama berarti menghina Sang Pencipta yang gambar-Nya melekat pada diri manusia.',
        },
        {
          judul: '2. Pelayanan Yesus Membela yang Terpinggirkan',
          isi: 'Yesus membela perempuan, anak-anak, orang miskin, penyandang disabilitas, dan penderita kusta agar martabat kemanusiaan mereka dipulihkan.',
        },
      ],
      studiKasus:
        'Di sebuah sekolah, seorang siswa penyandang disabilitas kesulitan mengakses ruang kelas di lantai atas dan sering diabaikan dalam kegiatan ekstrakurikuler. Bagaimana perspektif HAM dan Imago Dei mendorong perubahan nyata?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa mengenal konsep dasar HAM dari pelajaran PPKn.',
      saranaPrasarana: 'Alkitab, Artikel Berita HAM, Slide Presentasi.',
      targetSiswa: 'Peserta didik kelas XI.',
      modelPembelajaran: 'Problem Based Learning (PBL).',
      pemahamanBermakna:
        'Menghormati HAM sesama adalah bentuk ketaatan kepada Allah yang menciptakan semua manusia setara dan mulia.',
      pertanyaanPemantik: [
        'Mengapa masih sering terjadi diskriminasi terhadap kelompok minoritas atau penyandang disabilitas?',
        'Apa kaitan antara Kejadian 1:27 dengan pembelaan HAM?',
      ],
      kegiatan: {
        pendahuluan: ['Pujian "Apalah Arti Ibadahmu", doa untuk keadilan dan kemanusiaan.'],
        inti: [
          'Kajian Kejadian 1:27, Galatia 3:28, dan Lukas 4:18-19.',
          'Analisis kliping kasus HAM (perdagangan orang, kekerasan anak, diskriminasi akses disabilitas).',
          'Presentasi rekomendasi aksi penghormatan HAM di lingkungan sekolah.',
        ],
        penutup: ['Kesimpulan dan doa syafaat bagi korban ketidakadilan.'],
      },
      asesmen: {
        diagnostik: 'Kuis pemahaman dasar Imago Dei dan HAM.',
        formatif: 'Analisis kasus HAM dalam kelompok.',
        sumatif: 'Esai argumentatif "Iman Kristen dan Penegakan HAM di Indonesia".',
      },
      pengayaanRemedial: 'Pengayaan: Kajian kisah Nabot dan Raja Ahab (1 Raja-raja 21) tentang hak milik dan keadilan. Remedial: Daftar 5 hak dasar pelajar di sekolah.',
      lkpd: {
        judul: 'LKPD Bab 3: Imago Dei & Pembelaan HAM',
        petunjuk: 'Analisis studi kasus aksesibilitas dan kesetaraan berikut.',
        tugas: [
          'Jelaskan mengapa Galatia 3:28 menolak segala bentuk diskriminasi sosial.',
          'Rumuskan 3 langkah menjadikan sekolah lebih inklusif bagi semua siswa.',
        ],
      },
      glosarium: [
        { istilah: 'Hak Kodrati', arti: 'Hak dasar yang dimiliki manusia sejak lahir sebagai pemberian Tuhan.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2021). Pendidikan Agama Kristen dan Budi Pekerti Kelas XI.'],
    },
  },
  {
    id: 'k11-b4',
    kelas: 11,
    fase: 'F',
    semester: 1,
    bab: 4,
    kodeTp: '11.3.1',
    elemen: 'Gereja dan Masyarakat Majemuk',
    subElemen: 'Masyarakat Majemuk',
    judul: 'Multikulturalisme sebagai Anugerah Allah',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Wahyu 7:9',
      teks: 'Aku melihat suatu kumpulan besar orang banyak yang tidak dapat terhitung banyaknya, dari segala bangsa dan suku dan kaum dan bahasa, berdiri di hadapan takhta dan di hadapan Anak Domba.',
    },
    laguRohani: 'PKJ No. 232 — Di Kala Hidupku Tentram',
    tp: 'Peserta didik memahami multikulturalisme sebagai kekayaan rancangan Allah serta mempraktikkan hidup rukun dan saling menghargai di tengah keragaman budaya.',
    atpLangkah: [
      'Membedakan konsep masyarakat plural (sekadar beragam) dengan multikultural (beragam namun setara dan berinteraksi sehat).',
      'Menafsirkan makna Pentakosta (Kisah Para Rasul 2) dan Wahyu 7:9 bagi teologi multikultural.',
      'Mengkritisi sikap etnosentrisme dan stereotip budaya di lingkungan pergaulan.',
    ],
    p5: ['Berkebinekaan Global', 'Bergotong Royong'],
    kktp: {
      kriteria: [
        'Menjelaskan pengertian multikulturalisme dan bahaya etnosentrisme.',
        'Menjelaskan makna rohani keragaman bahasa di peristiwa Pentakosta.',
        'Menunjukkan penghargaan tulus terhadap budaya teman yang berbeda.',
      ],
      rubrik: buatRubrikStandar('multikulturalisme dan sikap antietnosentrisme'),
    },
    materi: {
      ringkasan:
        'Allah tidak menyeragamkan manusia menjadi satu suku atau satu bahasa. Bahkan dalam visi surgawi (Wahyu 7:9), kekayaan bangsa, suku, kaum, dan bahasa tetap diakui memuji Tuhan bersama-sama.',
      subtopik: [
        {
          judul: '1. Teologi Pentakosta dan Wahyu 7:9',
          isi: 'Roh Kudus turun di Yerusalem membuat Injil diberitakan dalam berbagai bahasa ibu pendengarnya—tanda bahwa Tuhan memuliakan keberagaman budaya.',
        },
        {
          judul: '2. Melawan Etnosentrisme dan Stereotip',
          isi: 'Etnosentrisme menganggap sukunya paling unggul dan meremehkan suku lain. Iman Kristen memanggil kita belajar rendah hati dan mengenal budaya sesama tanpa prasangka.',
        },
      ],
      studiKasus:
        'Di sebuah kelompok OSIS terjadi pengelompokan (geng) berdasarkan asal daerah sehingga menyulitkan koordinasi acara sekolah. Bagaimana mempraktikkan nilai multikulturalisme Kristiani untuk menyatukan tim?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa telah belajar tentang toleransi di kelas X.',
      saranaPrasarana: 'Alkitab, Kartu Budaya Nusantara, Peta Indonesia.',
      targetSiswa: 'Peserta didik kelas XI.',
      modelPembelajaran: 'Cooperative Learning (Jigsaw).',
      pemahamanBermakna:
        'Kesatuan dalam Kristus bukan keseragaman (uniformity), melainkan persekutuan indah di tengah keberagaman (unity in diversity).',
      pertanyaanPemantik: [
        'Stereotip suku apa yang pernah kamu dengar dan mengapa stereotip itu keliru?',
        'Mengapa Tuhan tidak menghapus perbedaan suku dan bahasa saat hari Pentakosta?',
      ],
      kegiatan: {
        pendahuluan: ['Doa, pujian, sapaan salam dari berbagai bahasa daerah di Indonesia.'],
        inti: [
          'Jigsaw membaca Kisah Para Rasul 2:1-11 dan Wahyu 7:9-10.',
          'Diskusi mengidentifikasi stereotip budaya dan cara meruntuhkannya.',
          'Merancang Festival Mini Budaya & Persaudaraan di kelas.',
        ],
        penutup: ['Doa untuk persatuan bangsa dan keberagaman Indonesia.'],
      },
      asesmen: {
        diagnostik: 'Curah pendapat pengalaman berinteraksi lintas budaya.',
        formatif: 'Partisipasi dalam diskusi Jigsaw.',
        sumatif: 'Karya tulis atau video refleksi kekayaan multikultural Indonesia.',
      },
      pengayaanRemedial: 'Pengayaan: Mengkaji keragaman sinode gereja di Indonesia. Remedial: Peta konsep perbedaan pluralitas dan multikulturalisme.',
      lkpd: {
        judul: 'LKPD Bab 4: Merayakan Keberagaman Sebagai Anugerah',
        petunjuk: 'Kerjakan analisis teks Wahyu 7:9 dan kasus stereotip.',
        tugas: [
          'Apa perbedaan antara sikap toleran pasif dan multikulturalisme aktif?',
          'Tuliskan pengalaman berharga saat bekerja sama dengan teman berbeda latar belakang budaya.',
        ],
      },
      glosarium: [
        { istilah: 'Etnosentrisme', arti: 'Sikap menilai budaya lain dengan standar budaya sendiri sambil menganggap budayanya paling superior.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2021). Pendidikan Agama Kristen dan Budi Pekerti Kelas XI.'],
    },
  },
  {
    id: 'k11-b5',
    kelas: 11,
    fase: 'F',
    semester: 1,
    bab: 5,
    kodeTp: '11.3.2',
    elemen: 'Gereja dan Masyarakat Majemuk',
    subElemen: 'Tugas Panggilan Gereja',
    judul: 'Panggilan Gereja: Bersekutu, Bersaksi, dan Melayani',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Kisah Para Rasul 2:42-47',
      teks: 'Mereka bertekun dalam pengajaran rasul-rasul dan dalam persekutuan... Dan tiap-tiap hari Tuhan menambah jumlah mereka dengan orang yang diselamatkan.',
    },
    laguRohani: 'KJ No. 252 — Batu Penjuru G’reja',
    tp: 'Peserta didik memahami hakikat gereja dan tri-tugas panggilan gereja (Koinonia, Marturia, Diakonia) serta berperan aktif dalam pelayanan gereja dan persekutuan pelajar Kristen.',
    atpLangkah: [
      'Membedakan pengertian gereja sebagai gedung dengan gereja sebagai persekutuan orang percaya (ekklesia).',
      'Menguraikan makna Koinonia (bersekutu), Marturia (bersaksi), dan Diakonia (melayani).',
      'Merancang bentuk keterlibatan remaja SMA dalam pelayanan gereja dan Rohkris.',
    ],
    p5: ['Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia', 'Bergotong Royong'],
    kktp: {
      kriteria: [
        'Menjelaskan arti ekklesia dan ciri jemaat mula-mula dalam Kisah Para Rasul 2:41-47.',
        'Memberikan contoh konkret masing-masing tugas Koinonia, Marturia, dan Diakonia bagi remaja.',
        'Menunjukkan rencana partisipasi pelayanan di gereja/sekolah.',
      ],
      rubrik: buatRubrikStandar('tri-tugas panggilan gereja'),
    },
    materi: {
      ringkasan:
        'Gereja (ekklesia) bukan sekadar bangunan fisik, melainkan umat yang dipanggil keluar dari kegelapan menuju terang Kristus untuk menjalankan misi Allah melalui persekutuan (koinonia), kesaksian hidup (marturia), dan pelayanan kasih (diakonia).',
      subtopik: [
        {
          judul: '1. Koinonia (Persekutuan yang Menguatkan)',
          isi: 'Persekutuan sejati bukan klub eksklusif, melainkan komunitas yang saling menopang, mendoakan, dan menumbuhkan iman bersama.',
        },
        {
          judul: '2. Marturia (Kesaksian) & Diakonia (Pelayanan Nyata)',
          isi: 'Marturia dilakukan bukan hanya lewat khotbah, tetapi kejujuran dan integritas hidup. Diakonia diwujudkan lewat pelayanan sosial kepada yang sakit, miskin, dan membutuhkan.',
        },
      ],
      studiKasus:
        'Banyak remaja SMA mulai jarang mengikuti ibadah pemuda atau persekutuan sekolah karena merasa acaranya membosankan dan kurang relevan. Bagaimana pelajar kelas XI dapat berkontribusi membarui pelayanan remaja agar hidup dan berdampak?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa mengenal kegiatan ibadah gereja dan Rohkris di sekolah.',
      saranaPrasarana: 'Alkitab, Papan Tulis, Kartu Tri-Tugas Gereja.',
      targetSiswa: 'Peserta didik kelas XI.',
      modelPembelajaran: 'Project Based Learning (Mini Service Design).',
      pemahamanBermakna:
        'Setiap pelajar Kristen adalah bagian dari Tubuh Kristus yang dipanggil tidak hanya menjadi penonton ibadah, tetapi pelayan aktif.',
      pertanyaanPemantik: [
        'Jika gedung gereja tutup sementara, apakah gereja tetap ada? Mengapa?',
        'Pelayanan apa yang paling sesuai dengan minat dan talentamu saat ini?',
      ],
      kegiatan: {
        pendahuluan: ['Pujian "Batu Penjuru G’reja", doa pembuka.'],
        inti: [
          'Kajian Kisah Para Rasul 2:41-47 dan 1 Petrus 2:9.',
          'Diskusi kelompok merancang program kreatif Koinonia-Marturia-Diakonia untuk remaja SMA.',
          'Presentasi ide pelayanan siswa.',
        ],
        penutup: ['Komitmen pelayanan nyata dan doa penutup.'],
      },
      asesmen: {
        diagnostik: 'Survei keaktifan siswa di komunitas pemuda/Rohkris.',
        formatif: 'Ketepatan klasifikasi contoh Koinonia, Marturia, Diakonia.',
        sumatif: 'Proposal mini aksi diakonia remaja dan tes tertulis.',
      },
      pengayaanRemedial: 'Pengayaan: Wawancara majelis/pembina pemuda tentang tantangan pelayanan gereja masa kini. Remedial: Tabel definisi dan contoh 3 tugas gereja.',
      lkpd: {
        judul: 'LKPD Bab 5: Menjadi Gereja yang Hidup di Usia Muda',
        petunjuk: 'Lengkapi analisis tri-tugas gereja di bawah ini.',
        tugas: [
          'Uraikan perbedaan Koinonia, Marturia, dan Diakonia disertai 2 contoh kegiatan remaja.',
          'Rancang 1 aksi Diakonia sederhana yang dapat dilakukan bersama teman kelas.',
        ],
      },
      glosarium: [
        { istilah: 'Ekklesia', arti: 'Kata Yunani untuk gereja, berarti kumpulan orang yang dipanggil keluar oleh Allah.' },
        { istilah: 'Diakonia', arti: 'Pelayanan kasih secara konkret kepada sesama yang membutuhkan.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2021). Pendidikan Agama Kristen dan Budi Pekerti Kelas XI.'],
    },
  },
  {
    id: 'k11-b6',
    kelas: 11,
    fase: 'F',
    semester: 1,
    bab: 6,
    kodeTp: '11.1.3',
    elemen: 'Allah Berkarya',
    subElemen: 'Allah Pembaru',
    judul: 'Roh Kudus Membarui Gereja dan Mendorong Transformasi Sosial',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Roma 12:21',
      teks: 'Janganlah kamu kalah terhadap kejahatan, tetapi kalahkanlah kejahatan dengan kebaikan!',
    },
    laguRohani: 'PKJ No. 255 — Firman-Mu Kupegang Selalu',
    tp: 'Peserta didik memahami karya Roh Kudus yang terus membarui gereja dan memampukan orang percaya menjadi agen transformasi sosial yang membawa kebaikan.',
    atpLangkah: [
      'Menjelaskan makna gereja yang terus-menerus diperbarui (ecclesia reformata semper reformanda).',
      'Menganalisis peran orang percaya sebagai garam dan terang dunia (Matius 5:13-16) dalam mengubah kondisi sosial.',
      'Merumuskan kontribusi transformasi sosial pelajar Kristen terhadap masalah sosial sekitar.',
    ],
    p5: ['Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia', 'Kreatif', 'Bernalar Kritis'],
    kktp: {
      kriteria: [
        'Menjelaskan makna menjadi garam dan terang dunia secara sosial-etis.',
        'Mengidentifikasi contoh tokoh Kristen yang membawa pembaruan sosial.',
        'Menyusun gagasan solusi atas satu problem sosial di lingkungan sekitar.',
      ],
      rubrik: buatRubrikStandar('karya pembaruan Roh Kudus dan transformasi sosial'),
    },
    materi: {
      ringkasan:
        'Gereja yang sehat tidak pernah berhenti bertobat dan membarui diri oleh Roh Kudus. Orang percaya dipanggil menjadi garam (mencegah kebusukan moral) dan terang (memberi arah dan harapan) di tengah masyarakat.',
      subtopik: [
        {
          judul: '1. Semper Reformanda: Gereja yang Terus Diperbarui',
          isi: 'Roh Kudus mengoreksi gereja apabila gereja terjebak rutinitas, eksklusivisme, atau kompromi dengan ketidakadilan.',
        },
        {
          judul: '2. Garam dan Terang bagi Transformasi Sosial',
          isi: 'Kekristenan tidak menarik diri dari dunia, melainkan hadir mengubah dunia melalui pendidikan, kesehatan, integritas hukum, dan kepedulian sosial.',
        },
      ],
      studiKasus:
        'Di lingkungan sekitar sekolah banyak anak putus sekolah atau kurang literasi membaca. Bagaimana komunitas pelajar Kristen dapat hadir menjadi garam dan terang yang nyata?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa telah memahami tri-tugas panggilan gereja.',
      saranaPrasarana: 'Alkitab, Biografi Singkat Tokoh Pembaru (mis. Martin Luther King Jr., Ibu Teresa, Yap Thiam Hien).',
      targetSiswa: 'Peserta didik kelas XI.',
      modelPembelajaran: 'Inquiry & Case Study.',
      pemahamanBermakna:
        'Pembaruan Roh Kudus selalu berbuah transformasi nyata bagi sesama dan masyarakat luas.',
      pertanyaanPemantik: [
        'Apa jadinya jika garam menjadi tawar? Apa maknanya bagi hidup orang Kristen?',
        'Masalah sosial apa di lingkunganmu yang paling membutuhkan sentuhan kasih Tuhan?',
      ],
      kegiatan: {
        pendahuluan: ['Doa, pujian, pengantar kisah tokoh Kristen pembawa perubahan sosial.'],
        inti: [
          'Pendalaman teks Matius 5:13-16 dan Roma 12:17-21.',
          'Diskusi kelompok: Merancang inisiatif sosial pelajar (bakti literasi, donor darah/kunjungan panti, atau kampanye anti-narkoba).',
        ],
        penutup: ['Refleksi dan doa penutup.'],
      },
      asesmen: {
        diagnostik: 'Tanya jawab makna garam dan terang.',
        formatif: 'Diskusi analisis biografi tokoh Kristen.',
        sumatif: 'Penilaian gagasan proyek sosial dan tes akhir semester 1.',
      },
      pengayaanRemedial: 'Pengayaan: Mengulas kiprah tokoh Kristen Indonesia dalam kemerdekaan dan keadilan sosial. Remedial: Merangkum Matius 5:13-16.',
      lkpd: {
        judul: 'LKPD Bab 6: Garam & Terang untuk Transformasi Sosial',
        petunjuk: 'Pelajari Matius 5:13-16 dan jawab pertanyaan berikut.',
        tugas: [
          'Jelaskan sifat garam dan terang serta maknanya dalam pergaulan sekolah.',
          'Pilih 1 isu sosial di kotamu dan tuliskan ide kontribusi realistis dari siswa SMA.',
        ],
      },
      glosarium: [
        { istilah: 'Transformasi Sosial', arti: 'Perubahan tatanan kehidupan masyarakat ke arah yang lebih adil, manusiawi, dan sejahtera.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2021). Pendidikan Agama Kristen dan Budi Pekerti Kelas XI.'],
    },
  },
  {
    id: 'k11-b7',
    kelas: 11,
    fase: 'F',
    semester: 2,
    bab: 7,
    kodeTp: '11.2.2',
    elemen: 'Manusia dan Nilai-Nilai Kristiani',
    subElemen: 'Nilai-Nilai Kristiani',
    judul: 'Kejujuran, Kebenaran, dan Keadilan dalam Kehidupan Publik',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Efesus 4:25',
      teks: 'Karena itu buanglah dusta dan berkatalah benar seorang kepada yang lain, sebab kita adalah sesama anggota.',
    },
    laguRohani: 'KJ No. 372 — Inginkah Kau Ikut Tuhan',
    tp: 'Peserta didik mewujudkan nilai kejujuran, kebenaran, dan integritas moral dalam kehidupan akademik maupun ruang publik untuk membangun budaya antikorupsi.',
    atpLangkah: [
      'Menjelaskan konsep integritas: kesatuan antara iman, perkataan, dan perbuatan.',
      'Menganalisis akar perilaku tidak jujur (mencontek, plagiarisme, suap kecil, manipulasi data) sejak usia sekolah.',
      'Mengaitkan kisah Ananias-Safira (Kis. 5) dan Daniel dengan komitmen integritas antikorupsi.',
    ],
    p5: ['Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia', 'Mandiri', 'Bernalar Kritis'],
    kktp: {
      kriteria: [
        'Menjelaskan arti integritas menurut ajaran Alkitab.',
        'Mengidentifikasi bentuk bibit perilaku koruptif di lingkungan pelajar.',
        'Menunjukkan komitmen jujur dalam asesmen dan tugas sekolah.',
      ],
      rubrik: buatRubrikStandar('kejujuran, kebenaran, dan integritas publik'),
    },
    materi: {
      ringkasan:
        'Korupsi besar berawal dari ketidakjujuran kecil yang dibiasakan. Pelajar Kristen dipanggil memiliki integritas: tetap berbuat benar sekalipun tidak ada guru atau pengawas yang melihat.',
      subtopik: [
        {
          judul: '1. Integritas sebagai Cerminan Karakter Allah',
          isi: 'Allah adalah Allah kebenaran yang membenci timbangan yang curang (Amsal 11:1). Kejujuran bukan soal untung-rugi, melainkan ketaatan kepada Tuhan.',
        },
        {
          judul: '2. Melawan Budaya Mencontek dan Plagiarisme',
          isi: 'Menyalin tugas teman atau memakai AI secara curang tanpa berpikir merusak kejujuran intelektual. Nilai tinggi tanpa integritas tidak memuliakan Tuhan.',
        },
      ],
      studiKasus:
        'Sebagai bendahara kelas/OSIS, kamu diminta membuat nota pengeluaran yang harganya dinaikkan sedikit oleh panitia lain agar ada sisa uang kas pribadi. Bagaimana sikap tegasmu?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa mengenal tata tertib kejujuran akademik.',
      saranaPrasarana: 'Alkitab, Kartu Studi Kasus Integritas.',
      targetSiswa: 'Peserta didik kelas XI.',
      modelPembelajaran: 'Problem Based Learning (PBL).',
      pemahamanBermakna:
        'Lebih baik mendapat nilai sederhana dengan jujur daripada nilai tinggi hasil kecurangan, karena Tuhan menguji hati dan integritas.',
      pertanyaanPemantik: [
        'Mengapa banyak orang tahu mencontek itu salah, tetapi tetap melakukannya?',
        'Apa hubungan antara kebiasaan jujur di SMA dengan Indonesia bebas korupsi di masa depan?',
      ],
      kegiatan: {
        pendahuluan: ['Doa, pujian, apersepsi kutipan "Honesty is the first chapter of wisdom".'],
        inti: [
          'Kajian Amsal 11:1, Efesus 4:25, dan Lukas 16:10.',
          'Roleplay menghadapi dilema bendahara kelas dan tekanan menyontek massal.',
          'Menandatangani Pakta Integritas Belajar Jujur Kelas XI.',
        ],
        penutup: ['Refleksi dan doa penutup.'],
      },
      asesmen: {
        diagnostik: 'Polling anonim persepsi kejujuran saat ujian.',
        formatif: 'Partisipasi roleplay dilema integritas.',
        sumatif: 'Uji analisis kasus dan komitmen integritas pribadi.',
      },
      pengayaanRemedial: 'Pengayaan: Kajian integritas Daniel di pemerintahan Babel (Daniel 6:4). Remedial: Merangkum makna Lukas 16:10.',
      lkpd: {
        judul: 'LKPD Bab 7: Uji Integritas Pelajar Antikorupsi',
        petunjuk: 'Analisis kasus di bawah ini berdasarkan Lukas 16:10.',
        tugas: [
          'Identifikasi 4 bibit korupsi di lingkungan pelajar dan cara mengatasinya.',
          'Tuliskan makna "Barangsiapa setia dalam perkara kecil, ia setia juga dalam perkara besar".',
        ],
      },
      glosarium: [
        { istilah: 'Integritas', arti: 'Keselarasan antara keyakinan moral, ucapan, dan tindakan secara konsisten.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2021). Pendidikan Agama Kristen dan Budi Pekerti Kelas XI.'],
    },
  },
  {
    id: 'k11-b8',
    kelas: 11,
    fase: 'F',
    semester: 2,
    bab: 8,
    kodeTp: '11.1.4',
    elemen: 'Allah Berkarya',
    subElemen: 'Allah Pencipta',
    judul: 'Perkembangan Ilmu Pengetahuan, Teknologi (IPTEK), dan Iman Kristen',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Amsal 1:7',
      teks: 'Takut akan TUHAN adalah permulaan pengetahuan, tetapi orang bodoh menghina hikmat dan didikan.',
    },
    laguRohani: 'KJ No. 392 — Ku Berbahagia',
    tp: 'Peserta didik memahami hubungan konstruktif antara iman Kristen dan perkembangan IPTEK serta mampu bersikap etis dalam memanfaatkan teknologi digital dan AI.',
    atpLangkah: [
      'Menjelaskan pandangan alkitabiah tentang ilmu pengetahuan dan teknologi sebagai hasil akal budi pemberian Allah.',
      'Mengkritisi penyalahgunaan teknologi (kecanduan gawai, judi online, pinjol ilegal, penyebaran hoaks, pelanggaran privasi).',
      'Merumuskan prinsip etika Kristiani dalam memanfaatkan teknologi dan kecerdasan buatan untuk kebaikan.',
    ],
    p5: ['Bernalar Kritis', 'Kreatif', 'Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia'],
    kktp: {
      kriteria: [
        'Menjelaskan prinsip "Takut akan Tuhan adalah permulaan pengetahuan".',
        'Menganalisis dampak positif dan risiko etis IPTEK modern.',
        'Menyusun pedoman pemanfaatan teknologi yang bertanggung jawab bagi remaja.',
      ],
      rubrik: buatRubrikStandar('sikap etis iman Kristen terhadap perkembangan IPTEK'),
    },
    materi: {
      ringkasan:
        'Iman Kristen dan IPTEK bukanlah musuh. Sejarah mencatat banyak ilmuwan terkemuka terinspirasi meneliti hukum alam karena percaya kepada Pencipta yang teratur. Namun, IPTEK harus dikendalikan oleh etika kasih agar tidak memperbudak atau merusak martabat manusia.',
      subtopik: [
        {
          judul: '1. Iman yang Menggandeng Akal Budi (Fides Quaerens Intellectum)',
          isi: 'Iman mencari pengertian. Teknologi seperti pembangunan bahtera Nuh atau keahlian Bezaleel dalam Alkitab menunjukkan Tuhan memberkati keterampilan teknis untuk tujuan mulia.',
        },
        {
          judul: '2. Etika Kristen atas Teknologi Digital & AI',
          isi: 'Teknologi adalah hamba yang baik tetapi tuan yang kejam. Remaja Kristen harus bijak menjaga batas screen time, menolak judi online, menghormati hak cipta, dan memakai AI sebagai alat belajar bukan alat curang.',
        },
      ],
      studiKasus:
        'Banyak pelajar terjebak judi online atau menghabiskan 8 jam sehari bermain gim hingga melupakan ibadah dan belajar. Bagaimana prinsip 1 Korintus 6:12 ("Segala sesuatu halal bagiku, tetapi aku tidak membiarkan diriku diperhamba oleh suatu apa pun") diterapkan?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa menggunakan gawai dan internet setiap hari.',
      saranaPrasarana: 'Alkitab, Infografis Digital Wellness, Proyektor.',
      targetSiswa: 'Peserta didik kelas XI.',
      modelPembelajaran: 'Inquiry Learning & Debat Terstruktur.',
      pemahamanBermakna:
        'Teknologi harus menjadi sarana memuliakan Tuhan dan melayani sesama, bukan menjadi berhala baru yang memperbudak manusia.',
      pertanyaanPemantik: [
        'Apakah kemajuan teknologi otomatis membuat manusia semakin bahagia dan bermoral?',
        'Bagaimana cara mengetahui apakah kita sudah "diperhamba" oleh gawai?',
      ],
      kegiatan: {
        pendahuluan: ['Doa, pujian, cek rata-rata screen time harian siswa di HP masing-masing.'],
        inti: [
          'Kajian Amsal 1:7, Keluaran 31:1-5, dan 1 Korintus 6:12.',
          'Diskusi kelompok: Dilema AI, media sosial, dan privasi digital.',
          'Merancang proyek mini "Konten Digital Positif & Edukatif".',
        ],
        penutup: ['Komitmen puasa gawai sebelum tidur/saat ibadah, doa penutup.'],
      },
      asesmen: {
        diagnostik: 'Refleksi waktu penggunaan gawai harian.',
        formatif: 'Argumen diskusi etika AI dan medsos.',
        sumatif: 'Karya tulis/infografis "Iman Kristen dan Etika Bermedia Digital".',
      },
      pengayaanRemedial: 'Pengayaan: Mengkaji kontribusi ilmuwan Kristen (mis. Johannes Kepler / Francis Collins). Remedial: Daftar 5 etika bermedia sosial.',
      lkpd: {
        judul: 'LKPD Bab 8: Bijak Berteknologi dalam Terang Firman',
        petunjuk: 'Lakukan refleksi dan analisis kasus IPTEK berikut.',
        tugas: [
          'Jelaskan makna 1 Korintus 6:12 dalam penggunaan media sosial dan gim.',
          'Tuliskan 3 prinsip etis menggunakan AI secara jujur dan produktif.',
        ],
      },
      glosarium: [
        { istilah: 'Fides Quaerens Intellectum', arti: 'Iman yang mencari pemahaman rasional (Anselmus dari Canterbury).' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2021). Pendidikan Agama Kristen dan Budi Pekerti Kelas XI.'],
    },
  },
  {
    id: 'k11-b9',
    kelas: 11,
    fase: 'F',
    semester: 2,
    bab: 9,
    kodeTp: '11.3.3',
    elemen: 'Gereja dan Masyarakat Majemuk',
    subElemen: 'Masyarakat Majemuk',
    judul: 'Demokrasi, Nasionalisme, dan Tanggung Jawab Warga Negara Kristen',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Yeremia 29:7',
      teks: 'Usahakanlah kesejahteraan kota ke mana kamu Aku buang, dan berdoalah untuk kota itu kepada TUHAN, sebab kesejahteraannya adalah kesejahteraanmu.',
    },
    laguRohani: 'KJ No. 336 — Indonesia, Negaraku',
    tp: 'Peserta didik memahami panggilan etis warga negara Kristen untuk berpartisipasi aktif dalam kehidupan berbangsa yang demokratis, berlandaskan Pancasila dan kasih Kristus.',
    atpLangkah: [
      'Menafsirkan Yeremia 29:7 dan Roma 13:1-7 tentang tanggung jawab warga negara kepada Tuhan dan negara.',
      'Menjelaskan semangat nasionalisme Kristen di Indonesia (100% Kristen, 100% Indonesia).',
      'Mengidentifikasi partisipasi demokratis pelajar di OSIS, musyawarah kelas, dan lingkungan masyarakat.',
    ],
    p5: ['Berkebinekaan Global', 'Bergotong Royong', 'Bernalar Kritis'],
    kktp: {
      kriteria: [
        'Menjelaskan keseimbangan sikap hormat kepada pemerintah dengan kesetiaan tertinggi kepada Allah (Kis. 5:29).',
        'Menjelaskan makna nasionalisme inklusif yang menolak chauvinisme.',
        'Mempraktikkan musyawarah demokratis yang santun dan anti-hoaks politik.',
      ],
      rubrik: buatRubrikStandar('demokrasi, nasionalisme, dan tanggung jawab warga negara'),
    },
    materi: {
      ringkasan:
        'Umat Kristen di Indonesia bukan warga kelas dua atau penumpang gelap. Seperti pesan Nabi Yeremia agar umat mendoakan dan mengusahakan kesejahteraan kota, pelajar Kristen dipanggil mencintai tanah air, menjaga Pancasila, dan berpartisipasi aktif secara demokratis.',
      subtopik: [
        {
          judul: '1. Mengusahakan Kesejahteraan Bangsa (Yeremia 29:7)',
          isi: 'Cinta tanah air diwujudkan lewat doa bagi pemimpin bangsa, taat hukum, menjaga fasilitas umum, membayar pajak kelak, dan menolak politik pecah belah.',
        },
        {
          judul: '2. Etika Demokrasi Pelajar Kristen',
          isi: 'Dalam pemilihan ketua OSIS atau musyawarah kelas, pelajar Kristen menjunjung suara hati nurani, menghargai perbedaan pilihan, dan menghindari kampanye hitam.',
        },
      ],
      studiKasus:
        'Menjelang pemilihan Ketua OSIS, beredar pesan anonim yang memfitnah salah satu kandidat berdasarkan latar belakang suku/agamanya. Bagaimana pelajar Kristen menjaga demokrasi yang sehat?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa memahami nilai-nilai dasar Pancasila dan demokrasi.',
      saranaPrasarana: 'Alkitab, Teks Pancasila & Pembukaan UUD 1945, Slide.',
      targetSiswa: 'Peserta didik kelas XI.',
      modelPembelajaran: 'Discussion & Simulasi Musyawarah Demokratis.',
      pemahamanBermakna:
        'Menjadi murid Kristus yang setia berjalan seiring dengan menjadi warga negara Indonesia yang mencintai dan membangun bangsanya.',
      pertanyaanPemantik: [
        'Apa makna semboyan "100% Katolik/Kristen, 100% Indonesia"?',
        'Bagaimana sikap kita jika kebijakan penguasa bertentangan dengan kehendak Tuhan dan keadilan?',
      ],
      kegiatan: {
        pendahuluan: ['Pujian "Indonesia, Negaraku", doa syafaat untuk bangsa dan negara.'],
        inti: [
          'Kajian Yeremia 29:7, Matius 22:21, dan Roma 13:1-7.',
          'Diskusi tokoh pahlawan nasional Kristen (Sam Ratulangi, Frans Kaisiepo, T.B. Simatupang, I.J. Kasimo).',
          'Simulasi musyawarah demokratis menyelesaikan persoalan sekolah.',
        ],
        penutup: ['Kesimpulan dan doa penutup.'],
      },
      asesmen: {
        diagnostik: 'Tanya jawab pengetahuan tokoh pahlawan Kristen Indonesia.',
        formatif: 'Observasi etika berbicara dalam simulasi musyawarah.',
        sumatif: 'Esai refleksi makna Yeremia 29:7 bagi generasi muda Indonesia.',
      },
      pengayaanRemedial: 'Pengayaan: Biografi singkat satu pahlawan nasional Kristen. Remedial: Peta konsep Roma 13:1-7.',
      lkpd: {
        judul: 'LKPD Bab 9: Warga Kerajaan Sorga & Warga Negara Indonesia',
        petunjuk: 'Pelajari Yeremia 29:7 dan Matius 22:21.',
        tugas: [
          'Jelaskan arti "Berikanlah kepada Kaisar apa yang wajib kamu berikan kepada Kaisar dan kepada Allah apa yang wajib kamu berikan kepada Allah".',
          'Tuliskan 3 wujud nasionalisme pelajar SMA di masa kini.',
        ],
      },
      glosarium: [
        { istilah: 'Chauvinisme', arti: 'Nasionalisme sempit dan berlebihan yang merendahkan bangsa atau kelompok lain.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2021). Pendidikan Agama Kristen dan Budi Pekerti Kelas XI.'],
    },
  },
  {
    id: 'k11-b10',
    kelas: 11,
    fase: 'F',
    semester: 2,
    bab: 10,
    kodeTp: '11.3.4',
    elemen: 'Gereja dan Masyarakat Majemuk',
    subElemen: 'Masyarakat Majemuk',
    judul: 'Moderasi Beragama dan Kerukunan Antarumat Beragama',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Roma 12:18',
      teks: 'Sedapat-dapatnya, kalau hal itu bergantung padamu, hiduplah dalam perdamaian dengan semua orang!',
    },
    laguRohani: 'PKJ No. 265 — Bukan Karna Upahmu',
    tp: 'Peserta didik memahami prinsip moderasi beragama (komitmen kebangsaan, toleransi, anti-kekerasan, akomodatif terhadap budaya) dan membangun dialog persahabatan lintas iman.',
    atpLangkah: [
      'Menjelaskan 4 indikator moderasi beragama dan relevansinya dengan ajaran damai sejahtera Yesus.',
      'Mengkritisi sikap ekstremisme beragama maupun sikap meremehkan agama.',
      'Merancang kolaborasi kemanusiaan lintas iman di lingkungan sekolah atau masyarakat.',
    ],
    p5: ['Berkebinekaan Global', 'Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia', 'Bergotong Royong'],
    kktp: {
      kriteria: [
        'Menyebutkan 4 pilar moderasi beragama secara tepat.',
        'Membedakan moderasi beragama dengan mengorbankan akidah iman Kristen.',
        'Menunjukkan sikap santun, empatik, dan dialogis terhadap teman berbeda agama.',
      ],
      rubrik: buatRubrikStandar('moderasi beragama dan kerukunan lintas iman'),
    },
    materi: {
      ringkasan:
        'Moderasi beragama adalah cara pandang, sikap, dan praktik beragama dalam kehidupan bersama dengan cara mengejawantahkan esensi ajaran agama yang melindungi martabat kemanusiaan serta membangun kemaslahatan umum berlandaskan prinsip adil dan berimbang.',
      subtopik: [
        {
          judul: '1. Posisi Tengah yang Damai dan Adil',
          isi: 'Moderasi bukan berarti membuat iman menjadi setengah-setengah, melainkan cara beriman yang tidak ekstrem kanan (fanatisme buta, intoleransi, kekerasan) dan tidak ekstrem kiri (mengabaikan nilai agama).',
        },
        {
          judul: '2. Dialog Kehidupan dan Kerja Sama Kemanusiaan',
          isi: 'Yesus berbincang hangat dengan perwira Romawi dan perempuan Siro-Fenisia. Pelajar Kristen membangun persahabatan sejati lewat kerja bakti, bakti sosial bencana, dan belajar bersama tanpa sekat agama.',
        },
      ],
      studiKasus:
        'Ketika sekolah mengadakan kegiatan bakti sosial atau hari besar keagamaan yang berbeda, bagaimana Rohkris dapat menunjukkan dukungan solidaritas tanpa melanggar prinsip iman masing-masing?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa mengenal konsep dasar toleransi dari kelas X.',
      saranaPrasarana: 'Alkitab, Materi 4 Pilar Moderasi Beragama, Video Kerukunan.',
      targetSiswa: 'Peserta didik kelas XI.',
      modelPembelajaran: 'Cooperative Learning & Dialog Reflektif.',
      pemahamanBermakna:
        'Semakin dalam iman seseorang kepada Kristus, semakin besar kasih dan kerendahan hatinya untuk hidup damai dengan sesama yang berbeda iman.',
      pertanyaanPemantik: [
        'Apa ciri orang beragama yang moderat dibandingkan orang yang fanatik sempit?',
        'Bagaimana cara membangun persahabatan lintas agama yang tulus di sekolah?',
      ],
      kegiatan: {
        pendahuluan: ['Doa perdamaian, pujian, apersepsi video gotong royong lintas iman.'],
        inti: [
          'Kajian Roma 12:18 dan Matius 5:9 ("Berbahagialah orang yang membawa damai").',
          'Mengenal 4 indikator moderasi beragama (Komitmen Kebangsaan, Toleransi, Anti-Kekerasan, Ramah Budaya).',
          'Merancang proyek kolaborasi kemanusiaan lintas organisasi keagamaan di sekolah.',
        ],
        penutup: ['Doa syukur atas kerukunan dan berkat.'],
      },
      asesmen: {
        diagnostik: 'Tanya jawab pemahaman awal kata "moderat".',
        formatif: 'Analisis kasus kerja sama lintas iman.',
        sumatif: 'Esai atau poster kampanye "Pelajar Kristen Pembawa Damai & Moderasi Beragama".',
      },
      pengayaanRemedial: 'Pengayaan: Kajian dialog Yesus dan perwira Romawi (Matius 8:5-13). Remedial: Merangkum 4 indikator moderasi beragama.',
      lkpd: {
        judul: 'LKPD Bab 10: Menjadi Pembawa Damai di Masyarakat Majemuk',
        petunjuk: 'Lengkapi analisis moderasi beragama berikut.',
        tugas: [
          'Jelaskan mengapa ekstremisme dan ujaran kebencian bertentangan dengan Matius 5:9.',
          'Rancang 1 ide kegiatan sosial bersama teman lintas agama di sekolah.',
        ],
      },
      glosarium: [
        { istilah: 'Moderasi Beragama', arti: 'Sikap beragama yang adil, berimbang, toleran, dan menolak ekstremisme serta kekerasan.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2021). Pendidikan Agama Kristen dan Budi Pekerti Kelas XI.'],
    },
  },
  {
    id: 'k11-b11',
    kelas: 11,
    fase: 'F',
    semester: 2,
    bab: 11,
    kodeTp: '11.4.1',
    elemen: 'Alam dan Lingkungan Hidup',
    subElemen: 'Alam Ciptaan Allah',
    judul: 'Analisis Krisis Ekologi Global dalam Perspektif Iman Kristen',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Roma 8:22',
      teks: 'Sebab kita tahu, bahwa sampai sekarang segala makhluk sama-sama mengeluh dan sama-sama merasa sakit bersalin.',
    },
    laguRohani: 'KJ No. 337 — Betapa Kita Tidak Bersyukur',
    tp: 'Peserta didik mampu menganalisis akar dan dampak krisis ekologi (perubahan iklim, deforestasi, pencemaran) serta merumuskan respons eko-teologis Kristen.',
    atpLangkah: [
      'Mengidentifikasi fakta krisis ekologi lokal dan global (pemanasan global, krisis air, kerusakan hutan/laut).',
      'Menganalisis kaitan krisis ekologi dengan pola pikir antroposentrisme berlebihan dan ketidakadilan ekologis.',
      'Menafsirkan Roma 8:19-23 tentang pengharapan pemulihan seluruh ciptaan dalam Kristus.',
    ],
    p5: ['Bernalar Kritis', 'Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia'],
    kktp: {
      kriteria: [
        'Menganalisis minimal 2 krisis ekologi beserta dampaknya terhadap masyarakat rentan.',
        'Membedakan antroposentrisme egois dengan teosentrisme ekologis.',
        'Menjelaskan pesan pengharapan Roma 8:19-23 bagi pemulihan alam.',
      ],
      rubrik: buatRubrikStandar('analisis krisis ekologi dari perspektif iman'),
    },
    materi: {
      ringkasan:
        'Krisis iklim, banjir bandang, kekeringan, dan hilangnya keanekaragaman hayati bukan sekadar isu sains, melainkan krisis moral dan spiritual. Dampak terbesarnya paling menimpa masyarakat kecil. Iman Kristen memanggil kita beralih dari egoisme manusia (antroposentrisme) menuju penghormatan kepada Allah Pencipta (teosentrisme).',
      subtopik: [
        {
          judul: '1. Krisis Ekologi dan Ketidakadilan bagi Kaum Lemah',
          isi: 'Petani gagal panen, nelayan kehilangan ikan akibat polusi laut, dan warga miskin paling terdampak banjir akibat perusakan hulu sungai.',
        },
        {
          judul: '2. Eko-Teologi: Keselamatan Meliputi Segala Ciptaan',
          isi: 'Kolose 1:20 menegaskan Allah memperdamaikan segala sesuatu dengan diri-Nya melalui Kristus. Misi gereja turut memperjuangkan keadilan ekologis.',
        },
      ],
      studiKasus:
        'Sebuah daerah mengalami pencemaran sungai oleh limbah industri sehingga warga kesulitan air bersih, sementara warga ragu bersuara. Bagaimana sudut pandang eko-teologi dan keadilan Kristiani menyikapi situasi ini?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa memahami konsep penatalayanan alam dari kelas X.',
      saranaPrasarana: 'Alkitab, Data/Artikel Krisis Iklim, Peta Bencana Ekologis.',
      targetSiswa: 'Peserta didik kelas XI.',
      modelPembelajaran: 'Problem Based Learning (PBL).',
      pemahamanBermakna:
        'Keadilan sosial dan keadilan ekologis tidak terpisahkan; melukai alam berarti melukai sesama dan mendukakan Sang Pencipta.',
      pertanyaanPemantik: [
        'Perubahan cuaca atau kerusakan alam apa yang paling terasa di daerah kita dalam 5 tahun terakhir?',
        'Mengapa krisis iklim selalu berdampak lebih berat bagi masyarakat kurang mampu?',
      ],
      kegiatan: {
        pendahuluan: ['Doa, pujian, tayangan data singkat perubahan iklim di Indonesia.'],
        inti: [
          'Kajian Roma 8:19-23 dan Kolose 1:15-20.',
          'Kelompok membedah studi kasus krisis ekologi daerah (sampah TPA, banjir, deforestasi, polusi udara) menggunakan diagram tulang ikan (cause-effect).',
          'Presentasi analisis eko-teologis.',
        ],
        penutup: ['Doa bagi pemulihan bumi dan penutup.'],
      },
      asesmen: {
        diagnostik: 'Tanya jawab penyebab perubahan iklim.',
        formatif: 'Kualitas diagram sebab-akibat krisis ekologi.',
        sumatif: 'Esai analisis eko-teologi Roma 8:22 dan kasus pencemaran lingkungan.',
      },
      pengayaanRemedial: 'Pengayaan: Mengkaji gerakan Gereja Hijau (Eco-Church). Remedial: Merangkum perbedaan antroposentrisme vs teosentrisme.',
      lkpd: {
        judul: 'LKPD Bab 11: Membedah Krisis Ekologi dengan Lensa Iman',
        petunjuk: 'Lakukan analisis satu persoalan lingkungan di Indonesia.',
        tugas: [
          'Sebutkan akar penyebab, dampak sosial, dan dampak ekologis dari masalah tersebut.',
          'Tuliskan dasar ayat Alkitab yang menggerakkan orang percaya peduli lingkungan.',
        ],
      },
      glosarium: [
        { istilah: 'Eko-Teologi', arti: 'Refleksi iman Kristen tentang relasi Allah, manusia, dan alam ciptaan.' },
        { istilah: 'Antroposentrisme', arti: 'Pandangan yang menempatkan manusia sebagai pusat mutlak dan menganggap alam sekadar objek.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2021). Pendidikan Agama Kristen dan Budi Pekerti Kelas XI.'],
    },
  },
  {
    id: 'k11-b12',
    kelas: 11,
    fase: 'F',
    semester: 2,
    bab: 12,
    kodeTp: '11.4.2',
    elemen: 'Alam dan Lingkungan Hidup',
    subElemen: 'Tanggung Jawab Manusia terhadap Alam',
    judul: 'Proyek Strategis dan Berkelanjutan Pelestarian Lingkungan (Eco-Action)',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Kolose 3:23',
      teks: 'Apa pun juga yang kamu perbuat, perbuatlah dengan segenap hatimu seperti untuk Tuhan dan bukan untuk manusia.',
    },
    laguRohani: 'PKJ No. 185 — Tuhan Mengutus Kita',
    tp: 'Peserta didik merancang, mengadvokasi, dan mengevaluasi program pelestarian lingkungan yang berkelanjutan di sekolah atau komunitas gereja.',
    atpLangkah: [
      'Membedakan aksi bersih sesaat dengan program pelestarian berkelanjutan (sustainable).',
      'Merancang sistem pengelolaan lingkungan sekolah/gereja (bank sampah, biopori, kebun hidroponik, atau kampanye bebas plastik).',
      'Mengevaluasi keberlanjutan dampak proyek sebagai persiapan menuju tanggung jawab dewasa di kelas XII.',
    ],
    p5: ['Bergotong Royong', 'Kreatif', 'Bernalar Kritis'],
    kktp: {
      kriteria: [
        'Menyusun rancangan aksi ekologis dengan indikator keberlanjutan yang jelas.',
        'Melibatkan komunitas/warga sekolah dalam pelaksanaan atau kampanye aksi.',
        'Melaporkan evaluasi dampak proyek dan rencana tindak lanjut.',
      ],
      rubrik: buatRubrikStandar('aksi strategis pelestarian lingkungan berkelanjutan'),
    },
    materi: {
      ringkasan:
        'Aksi pelestarian lingkungan di kelas XI melangkah lebih jauh dari sekadar memungut sampah sesaat menuju penciptaan sistem berkelanjutan (sustainable system) dan edukasi publik agar perubahan menjadi budaya bersama.',
      subtopik: [
        {
          judul: '1. Dari Aksi Sesaat Menuju Budaya Berkelanjutan',
          isi: 'Program bank sampah kelas, pembuatan lubang biopori, atau pemanfaatan barang bekas bernilai ekonomis membangun kebiasaan jangka panjang.',
        },
        {
          judul: '2. Advokasi Lemah Lembut namun Tegas',
          isi: 'Pelajar dapat menulis surat usulan ke OSIS/kepala sekolah atau membuat kampanye digital terstruktur untuk mendorong kebijakan sekolah ramah lingkungan.',
        },
      ],
      studiKasus:
        'Program pilah sampah sekolah sering gagal karena tempat sampah terpilah akhirnya dicampur kembali saat diangkut. Bagaimana merancang sistem berkelanjutan agar pemilahan sampah benar-benar berfungsi?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa telah menganalisis krisis ekologi di Bab 11.',
      saranaPrasarana: 'Proposal Proyek, Alat/Bahan Daur Ulang/Kebun, Kamera Dokumentasi.',
      targetSiswa: 'Peserta didik kelas XI.',
      modelPembelajaran: 'Project Based Learning (PjBL) Terintegrasi.',
      pemahamanBermakna:
        'Kesetiaan melayani Tuhan mencakup ketekunan membangun sistem kehidupan yang merawat bumi bagi generasi masa depan.',
      pertanyaanPemantik: [
        'Mengapa banyak gerakan lingkungan hanya hangat di awal lalu berhenti?',
        'Bagaimana membuat program hijau di sekolah tetap berjalan meski pengurus kelas berganti?',
      ],
      kegiatan: {
        pendahuluan: ['Doa, pujian, reviu singkat hasil analisis krisis ekologi Bab 11.'],
        inti: [
          'Perancangan Proyek Eco-Action Berkelanjutan (Bank Sampah / Kompos / Kampanye Advokasi Sekolah).',
          'Implementasi prototipe dan sosialisasi ke warga kelas/sekolah.',
          'Presentasi laporan evaluasi akhir tahun ajaran kelas XI.',
        ],
        penutup: ['Doa syukur akhir tahun kelas XI dan pengutusan.'],
      },
      asesmen: {
        diagnostik: 'Kesiapan rencana kerja dan pembagian peran kelompok.',
        formatif: 'Progres implementasi mingguan proyek.',
        sumatif: 'Penilaian portofolio proyek berkelanjutan + refleksi Kolose 3:23.',
      },
      pengayaanRemedial: 'Pengayaan: Mengajukan rekomendasi kebijakan ramah lingkungan kepada OSIS. Remedial: Laporan refleksi keterlibatan pribadi.',
      lkpd: {
        judul: 'LKPD Bab 12: Rancangan Proyek Eco-Action Berkelanjutan',
        petunjuk: 'Susun rencana kerja proyek kelompok secara sistematis.',
        tugas: [
          'Tentukan tujuan, target terukur, mitra kerja sama, dan jadwal perawatan rutin.',
          'Tuliskan evaluasi kendala dan solusi agar program terus berlanjut.',
        ],
      },
      glosarium: [
        { istilah: 'Keberlanjutan (Sustainability)', arti: 'Kemampuan menjaga keseimbangan sistem sosial, ekonomi, dan ekologi untuk jangka panjang.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2021). Pendidikan Agama Kristen dan Budi Pekerti Kelas XI.'],
    },
  },
];
