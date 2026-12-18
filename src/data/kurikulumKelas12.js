const buatRubrikStandar = (aspek) => [
  {
    level: 'Baru Berkembang',
    rentang: '0 - 40%',
    deskripsi: `Peserta didik belum memahami konsep ${aspek} secara utuh dan membutuhkan bimbingan dalam analisis Alkitab.`,
  },
  {
    level: 'Layak',
    rentang: '41 - 65%',
    deskripsi: `Peserta didik mampu mengidentifikasi prinsip ${aspek}, tetapi belum mendalam dalam merumuskan sikap etisnya.`,
  },
  {
    level: 'Cakap',
    rentang: '66 - 85%',
    deskripsi: `Peserta didik mampu menganalisis dan menerapkan ${aspek} secara kritis dan bertanggung jawab dalam konteks masyarakat.`,
  },
  {
    level: 'Mahir',
    rentang: '86 - 100%',
    deskripsi: `Peserta didik mampu mengevaluasi tantangan ${aspek} secara komprehensif-teologis dan menjadi teladan pemimpin muda Kristiani.`,
  },
];

export const MODUL_KELAS_12 = [
  {
    id: 'k12-b1',
    kelas: 12,
    fase: 'F',
    semester: 1,
    bab: 1,
    kodeTp: '12.1.1',
    elemen: 'Allah Berkarya',
    subElemen: 'Allah Pencipta & Pemelihara',
    judul: 'Pribadi Dewasa yang Mandiri dan Bertanggung Jawab Menyongsong Masa Depan',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Yeremia 29:11',
      teks: 'Sebab Aku ini mengetahui rancangan-rancangan apa yang ada pada-Ku mengenai kamu, demikianlah firman TUHAN, yaitu rancangan damai sejahtera dan bukan rancangan kecelakaan, untuk memberikan kepadamu hari depan yang penuh harapan.',
    },
    laguRohani: 'KJ No. 416 — Tersembunyi Ujung Jalan',
    tp: 'Peserta didik mensyukuri penyertaan Allah dalam mempersiapkan kedewasaan penuh (sosial, intelektual, budaya, dan vokasional) menyongsong masa depan pasca-SMA.',
    atpLangkah: [
      'Merefleksikan kematangan iman dan karakter selama menempuh pendidikan di SMA.',
      'Menafsirkan Yeremia 29:11 dan Amsal 16:3 tentang peran Tuhan dan perencanaan manusia dalam menentukan masa depan.',
      'Menyusun Peta Jalan Hidup (Life Plan) meliputi studi lanjut, karier/vokasi, dan panggilan pelayanan.',
    ],
    p5: ['Mandiri', 'Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia', 'Bernalar Kritis'],
    kktp: {
      kriteria: [
        'Menjelaskan hubungan antara kedaulatan Allah dan tanggung jawab perencanaan manusia.',
        'Menganalisis potensi diri, minat, dan panggilan hidup (vokasi) dalam terang firman Tuhan.',
        'Menyusun rencana masa depan pasca-SMA yang realistis dan berintegritas.',
      ],
      rubrik: buatRubrikStandar('kemandirian dan perencanaan masa depan dalam iman'),
    },
    materi: {
      ringkasan:
        'Siswa kelas XII berada di gerbang peralihan menuju dunia kuliah, kerja, atau wirausaha. Iman kepada rancangan damai sejahtera Allah (Yeremia 29:11) tidak meniadakan perencanaan matang dan kerja keras, melainkan memberi ketenangan dan arah moral dalam memilih panggilan hidup (vokasi).',
      subtopik: [
        {
          judul: '1. Vokasi sebagai Panggilan Allah',
          isi: 'Segala profesi yang halal dan membangun kehidupan—guru, dokter, teknisi, petani, pengusaha, seniman—adalah panggilan kudus dari Tuhan bila dijalankan dengan jujur dan melayani sesama (Kolose 3:23).',
        },
        {
          judul: '2. Menyerahkan Rancangan kepada Tuhan (Amsal 16:3)',
          isi: 'Ketakutan menghadapi SNBP/SNBT, ujian kelulusan, atau persaingan kerja diserahkan dalam doa sambil berdisiplin mempersiapkan diri sebaik mungkin.',
        },
      ],
      studiKasus:
        'Kevin bingung memilih jurusan kuliah antara keinginan pribadinya di bidang desain dan tuntutan orang tua agar mengambil jurusan lain yang dianggap lebih menjanjikan secara finansial. Bagaimana Kevin mengambil keputusan secara dewasa dan beriman?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa telah memetakan minat dan bakat dasar sejak kelas XI.',
      saranaPrasarana: 'Alkitab, Lembar Life Plan, Slide Inspirasi Vokasi.',
      targetSiswa: 'Peserta didik kelas XII.',
      modelPembelajaran: 'Reflective Discovery & Career-Faith Coaching.',
      pemahamanBermakna:
        'Masa depan bukan sekadar mengejar status atau kekayaan, melainkan mempersembahkan talenta terbaik sebagai wujud syukur kepada Sang Pencipta.',
      pertanyaanPemantik: [
        'Apa perbedaan antara sekadar mencari pekerjaan dan menghidupi panggilan (vokasi)?',
        'Kekhawatiran terbesar apa yang kamu hadapi menjelang kelulusan SMA?',
      ],
      kegiatan: {
        pendahuluan: ['Pujian "Tersembunyi Ujung Jalan", doa pembuka memohon hikmat masa depan.'],
        inti: [
          'Kajian Yeremia 29:11, Amsal 16:3 & 9, dan Kolose 3:23-24.',
          'Menyusun "Peta Jalan Vokasi 5 Tahun ke Depan" (Studi/Karier, Karakter, Pelayanan).',
          'Diskusi berpasangan membahas studi kasus Kevin dan komunikasi dengan orang tua.',
        ],
        penutup: ['Doa pengutusan dan saling mendoakan rencana masa depan teman.'],
      },
      asesmen: {
        diagnostik: 'Survei minat rencana studi/kerja pasca-SMA.',
        formatif: 'Draf Peta Jalan Vokasi dan diskusi kasus.',
        sumatif: 'Produk "Portofolio Life Plan & Refleksi Panggilan Iman".',
      },
      pengayaanRemedial: 'Pengayaan: Mengkaji konsep panggilan (Beruf) menurut tokoh Reformasi Gereja. Remedial: Merangkum 3 prinsip memilih jurusan/pekerjaan secara Kristiani.',
      lkpd: {
        judul: 'LKPD Bab 1: Peta Jalan Panggilan Hidupku (Life Plan)',
        petunjuk: 'Isilah rencana masa depanmu dalam terang Yeremia 29:11.',
        tugas: [
          'Identifikasi 3 talenta utamamu dan bidang studi/kerja yang relevan.',
          'Tuliskan bagaimana profesimu kelak dapat menjadi berkat bagi masyarakat.',
        ],
      },
      glosarium: [
        { istilah: 'Vokasi (Calling)', arti: 'Panggilan hidup dari Allah bagi setiap orang untuk berkarya melayani sesama melalui profesi.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2022). Pendidikan Agama Kristen dan Budi Pekerti untuk SMA/SMK Kelas XII.'],
    },
  },
  {
    id: 'k12-b2',
    kelas: 12,
    fase: 'F',
    semester: 1,
    bab: 2,
    kodeTp: '12.2.1',
    elemen: 'Manusia dan Nilai-Nilai Kristiani',
    subElemen: 'Hakikat Manusia & Nilai-Nilai Kristiani',
    judul: 'Pembawa Damai Sejahtera (Shalom) di Tengah Konflik Sosial',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Matius 5:9',
      teks: 'Berbahagialah orang yang membawa damai, karena mereka akan disebut anak-anak Allah.',
    },
    laguRohani: 'KJ No. 426 — Kita Harus Membawa Berita',
    tp: 'Peserta didik memahami makna mendalam Shalom Allah serta mampu berperan aktif sebagai pendamai (peacemaker) dalam menyelesaikan konflik interpersonal dan sosial.',
    atpLangkah: [
      'Menjelaskan konsep Shalom dalam Alkitab yang bukan sekadar tiadanya perang, melainkan keutuhan, keadilan, dan pemulihan relasi.',
      'Menganalisis pemicu konflik sosial dan kekerasan di kalangan remaja/masyarakat (tawuran, hoaks provokatif, dendam).',
      'Mempraktikkan langkah mediasi damai dan pengampunan tanpa mengabaikan keadilan.',
    ],
    p5: ['Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia', 'Bergotong Royong', 'Berkebinekaan Global'],
    kktp: {
      kriteria: [
        'Menjelaskan arti Shalom dan perbedaan antara "penjaga damai pasif" dengan "pembawa damai aktif".',
        'Menerapkan prinsip Matius 18:15-17 dan Roma 12:17-21 dalam menyelesaikan konflik.',
        'Menunjukkan keterampilan komunikasi tanpa kekerasan (non-violent communication).',
      ],
      rubrik: buatRubrikStandar('peran pembawa damai sejahtera di tengah konflik'),
    },
    materi: {
      ringkasan:
        'Damai sejahtera (Shalom) mencakup keutuhan relasi dengan Allah, diri sendiri, sesama, dan alam. Yesus memuji "pembawa damai" (peacemaker) yang berani melangkah memulihkan perpecahan, bukan sekadar menghindari masalah.',
      subtopik: [
        {
          judul: '1. Makna Shalom dan Rekonsiliasi',
          isi: 'Rekonsiliasi berarti memulihkan hubungan yang retak melalui pengakuan jujur, pengampunan, dan perbaikan keadilan.',
        },
        {
          judul: '2. Resolusi Konflik Ala Yesus (Matius 18:15)',
          isi: 'Saat berselisih, Yesus mengajarkan berbicara empat mata dengan rendah hati, bukan menyebarkan gosip atau memprovokasi kelompok.',
        },
      ],
      studiKasus:
        'Terjadi perselisihan tajam antara dua tim ekstrakurikuler di sekolah akibat kesalahpahaman penggunaan aula yang hampir memicu bentrokan di media sosial. Bagaimana pelajar Kristen menjadi mediator damai?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa memahami nilai kasih dan pengampunan.',
      saranaPrasarana: 'Alkitab, Skenario Mediasi Konflik, Papan Tulis.',
      targetSiswa: 'Peserta didik kelas XII.',
      modelPembelajaran: 'Roleplay & Problem Based Learning.',
      pemahamanBermakna:
        'Pembawa damai tidak takut menghadapi konflik; ia hadir mendengar dengan empati dan menjembatani rekonsiliasi.',
      pertanyaanPemantik: [
        'Mengapa berdiam diri membiarkan ketidakadilan bukanlah damai sejati?',
        'Langkah apa yang paling sulit saat harus memaafkan orang yang melukai kita?',
      ],
      kegiatan: {
        pendahuluan: ['Pujian "Kita Harus Membawa Berita", doa perdamaian.'],
        inti: [
          'Kajian Matius 5:9, Matius 18:15-17, dan 2 Korintus 5:18-19.',
          'Simulasi Mediasi Konflik: kelompok memerankan pihak berselisih dan mediator.',
          'Evaluasi penggunaan kalimat empatik dalam meredam amarah.',
        ],
        penutup: ['Refleksi pribadi hubungan yang perlu dipulihkan, doa penutup.'],
      },
      asesmen: {
        diagnostik: 'Refleksi pengalaman menghadapi konflik teman.',
        formatif: 'Observasi simulasi mediasi.',
        sumatif: 'Uji uraian analisis konflik sosial dan konsep Shalom.',
      },
      pengayaanRemedial: 'Pengayaan: Kajian teladan rekonsiliasi Nelson Mandela / Desmond Tutu. Remedial: Peta langkah Matius 18:15-17.',
      lkpd: {
        judul: 'LKPD Bab 2: Menjadi Mediator Shalom',
        petunjuk: 'Analisis skenario konflik dan susun langkah penyelesaiannya.',
        tugas: [
          'Jelaskan perbedaan peacekeeper (pasif) dan peacemaker (aktif) menurut Matius 5:9.',
          'Tuliskan dialog mediasi damai untuk menyelesaikan kesalahpahaman dua teman sekelas.',
        ],
      },
      glosarium: [
        { istilah: 'Shalom', arti: 'Damai sejahtera utuh yang mencakup keadilan, kesejahteraan, dan pemulihan relasi.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2022). Pendidikan Agama Kristen dan Budi Pekerti Kelas XII.'],
    },
  },
  {
    id: 'k12-b3',
    kelas: 12,
    fase: 'F',
    semester: 1,
    bab: 3,
    kodeTp: '12.2.2',
    elemen: 'Manusia dan Nilai-Nilai Kristiani',
    subElemen: 'Hakikat Manusia & Nilai-Nilai Kristiani',
    judul: 'Tanggung Jawab Etis Umat Kristen terhadap HAM dan Martabat Manusia',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Amsal 31:8-9',
      teks: 'Bukalah mulutmu untuk orang yang bisu, untuk hak semua orang yang merana. Bukalah mulutmu, hakimilah dengan adil dan belalah hak orang yang tertindas dan miskin.',
    },
    laguRohani: 'PKJ No. 264 — Apalah Arti Ibadahmu',
    tp: 'Peserta didik mengevaluasi isu-isu kontemporer pelanggaran martabat manusia (perdagangan orang, kekerasan seksual, eksploitasi pekerja, diskriminasi) dan merumuskan aksi advokasi etis.',
    atpLangkah: [
      'Mengkaji tantangan penegakan HAM kontemporer di Indonesia dan dunia.',
      'Menafsirkan suara kenabian dalam Amsal 31:8-9 dan Yesaya 58:6-7 tentang pembelaan kaum rentan.',
      'Merancang kampanye kesadaran hukum dan perlindungan martabat sesama bagi generasi muda.',
    ],
    p5: ['Bernalar Kritis', 'Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia', 'Berkebinekaan Global'],
    kktp: {
      kriteria: [
        'Menganalisis isu pelanggaran martabat manusia (TPPO, kekerasan verbal/seksual, eksploitasi) secara objektif.',
        'Menunjukkan keberpihakan etis kepada korban berdasarkan ajaran Yesus.',
        'Menyusun pesan advokasi yang santun, faktual, dan konstruktif.',
      ],
      rubrik: buatRubrikStandar('tanggung jawab etis membela martabat manusia'),
    },
    materi: {
      ringkasan:
        'Di kelas XII, pemahaman HAM diperdalam ke ranah tanggung jawab etis dan advokasi. Orang percaya tidak boleh bungkam melihat perdagangan orang (TPPO), kekerasan terhadap perempuan dan anak, serta eksploitasi buruh.',
      subtopik: [
        {
          judul: '1. Ibadah Sosial dalam Yesaya 58:6-7',
          isi: 'Puasa dan ibadah yang dikehendaki Tuhan adalah membuka belenggu kelaliman, memerdekakan yang teraniaya, berbagi roti dengan yang lapar, dan melindungi yang tak berdaya.',
        },
        {
          judul: '2. Waspada Penipuan Kerja & Perdagangan Orang bagi Lulusan SMA',
          isi: 'Lulusan SMA/SMK sering menjadi target lowongan kerja palsu/TPPO dan penipuan daring. Kesadaran HAM membekali siswa melindungi diri dan sesama.',
        },
      ],
      studiKasus:
        'Seorang alumni sekolah mendapat tawaran kerja ke luar negeri dengan gaji sangat besar tanpa prosedur resmi dan paspornya diminta diserahkan di awal. Bagaimana edukasi martabat manusia dan kewaspadaan TPPO melindungi kaum muda?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa telah mempelajari dasar teologis HAM di kelas XI.',
      saranaPrasarana: 'Alkitab, Materi Edukasi Anti-TPPO & Anti-Kekerasan, Proyektor.',
      targetSiswa: 'Peserta didik kelas XII.',
      modelPembelajaran: 'Case Study & Cooperative Inquiry.',
      pemahamanBermakna:
        'Membela martabat manusia yang rentan adalah panggilan iman yang menuntut keberanian suara dan kepekaan nurani.',
      pertanyaanPemantik: [
        'Mengapa Amsal 31:8 memerintahkan kita "membuka mulut untuk orang yang bisu"?',
        'Bagaimana cara lulusan SMA membentengi diri dari jeratan penipuan kerja dan eksploitasi?',
      ],
      kegiatan: {
        pendahuluan: ['Doa bagi perlindungan kaum rentan, pujian, apersepsi berita TPPO/eksploitasi remaja.'],
        inti: [
          'Kajian Amsal 31:8-9 dan Yesaya 58:6-10.',
          'Kelompok menganalisis kasus penipuan lowongan kerja dan kekerasan berbasis gender.',
          'Merancang leaflet/poster digital edukasi perlindungan diri lulusan SMA.',
        ],
        penutup: ['Kesimpulan dan doa penutup.'],
      },
      asesmen: {
        diagnostik: 'Kuis pemahaman risiko eksploitasi kerja bagi remaja.',
        formatif: 'Diskusi analisis Yesaya 58:6-7.',
        sumatif: 'Produk kampanye edukasi HAM & esai refleksi etis.',
      },
      pengayaanRemedial: 'Pengayaan: Mengkaji lembaga pelayanan hukum/advokasi gerejawi di Indonesia. Remedial: Ringkasan pesan Amsal 31:8-9.',
      lkpd: {
        judul: 'LKPD Bab 3: Suara Kenabian untuk Martabat Manusia',
        petunjuk: 'Analisis studi kasus tawaran kerja ilegal dan kekerasan.',
        tugas: [
          'Sebutkan ciri-ciri tawaran kerja yang berpotensi melanggar HAM/TPPO.',
          'Rumuskan 3 aksi solidaritas gereja bagi korban ketidakadilan.',
        ],
      },
      glosarium: [
        { istilah: 'TPPO', arti: 'Tindak Pidana Perdagangan Orang; perekrutan/penampungan manusia untuk tujuan eksploitasi.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2022). Pendidikan Agama Kristen dan Budi Pekerti Kelas XII.'],
    },
  },
  {
    id: 'k12-b4',
    kelas: 12,
    fase: 'F',
    semester: 1,
    bab: 4,
    kodeTp: '12.3.1',
    elemen: 'Gereja dan Masyarakat Majemuk',
    subElemen: 'Tugas Panggilan Gereja',
    judul: 'Gereja Transformatif: Solidaritas Lintas Ras, Etnis, Gender, dan Agama',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Galatia 3:28',
      teks: 'Dalam hal ini tidak ada orang Yahudi atau orang Yunani, tidak ada hamba atau orang merdeka, tidak ada laki-laki atau perempuan, karena kamu semua adalah satu di dalam Kristus Yesus.',
    },
    laguRohani: 'KJ No. 256 — Kita Satu di dalam Tuhan',
    tp: 'Peserta didik memahami panggilan gereja yang inklusif dan transformatif dalam membangun solidaritas lintas ras, etnis, gender, status sosial, dan agama.',
    atpLangkah: [
      'Mengevaluasi sikap eksklusif atau diskriminatif yang masih muncul dalam komunitas gereja atau masyarakat.',
      'Menafsirkan Galatia 3:28 tentang kesetaraan radikal di dalam Kristus.',
      'Merancang model pelayanan gereja/pemuda yang ramah dan solider terhadap semua kalangan.',
    ],
    p5: ['Berkebinekaan Global', 'Bergotong Royong', 'Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia'],
    kktp: {
      kriteria: [
        'Menjelaskan makna kesetaraan etnis, kelas sosial, dan gender dalam Galatia 3:28.',
        'Mengkritisi stereotip gender atau prasangka rasial di masyarakat.',
        'Merancang gagasan gerakan solidaritas lintas batas.',
      ],
      rubrik: buatRubrikStandar('gereja transformatif dan solidaritas lintas identitas'),
    },
    materi: {
      ringkasan:
        'Gereja bukan menara gading yang menutup diri dari persoalan masyarakat, melainkan komunitas transformatif yang merangkul semua orang—menolak rasisme, kesenjangan kelas, dan ketidakadilan gender.',
      subtopik: [
        {
          judul: '1. Meruntuhkan Tembok Pemisah (Efesus 2:14)',
          isi: 'Kristus telah merobohkan tembok perseteruan antaretnis dan kelompok sosial. Gereja masa kini harus menjadi rumah ramah bagi suku apa pun dan status ekonomi mana pun.',
        },
        {
          judul: '2. Keadilan Gender dalam Terang Alkitab',
          isi: 'Laki-laki dan perempuan diciptakan setara sebagai mitra kerja Allah (Kej. 1:27-28). Dalam pelayanan Yesus, perempuan (Maria, Marta, Maria Magdalena) dan rasul Paulus (Febe, Priskila) berperan penting dalam misi gereja.',
        },
      ],
      studiKasus:
        'Di sebuah organisasi kepemudaan muncul anggapan bahwa posisi ketua selalu harus laki-laki dan anggota dari kelompok ekonomi sederhana sering tidak dilibatkan dalam kepanitiaan. Bagaimana mengevaluasi budaya ini menurut Galatia 3:28?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa telah memahami tri-tugas gereja dan multikulturalisme.',
      saranaPrasarana: 'Alkitab, Slide Tokoh Perempuan dalam Alkitab, Kertas Diskusi.',
      targetSiswa: 'Peserta didik kelas XII.',
      modelPembelajaran: 'Inquiry & Seminar Kelas.',
      pemahamanBermakna:
        'Solidaritas sejati dalam Kristus melampaui batas suku, gender, kelas sosial, dan agama untuk melayani kemanusiaan.',
      pertanyaanPemantik: [
        'Apakah masih ada diskriminasi sosial atau gender yang terselubung di sekitar kita?',
        'Bagaimana peran perempuan dalam pelayanan Yesus dan gereja mula-mula?',
      ],
      kegiatan: {
        pendahuluan: ['Pujian "Kita Satu di dalam Tuhan", doa pembuka.'],
        inti: [
          'Seminar mini teks Galatia 3:26-28, Efesus 2:14-19, dan Roma 16:1-4.',
          'Diskusi kelompok membedah isu kesetaraan gender dan solidaritas lintas ras/agama.',
          'Presentasi rekomendasi komunitas inklusif bagi generasi Z.',
        ],
        penutup: ['Kesimpulan dan doa syafaat bagi gereja-gereja di Indonesia.'],
      },
      asesmen: {
        diagnostik: 'Curah pendapat mengenai peran setara laki-laki dan perempuan.',
        formatif: 'Kualitas argumen dalam seminar kelompok.',
        sumatif: 'Esai analisis Galatia 3:28 untuk gereja Indonesia masa kini.',
      },
      pengayaanRemedial: 'Pengayaan: Kajian kepemimpinan Debora (Hakim-hakim 4) dan Priskila. Remedial: Merangkum 3 tembok pemisah yang diruntuhkan dalam Galatia 3:28.',
      lkpd: {
        judul: 'LKPD Bab 4: Gereja Inklusif & Solidaritas Tanpa Sekat',
        petunjuk: 'Pelajari Galatia 3:28 dan jawab pertanyaan analisis berikut.',
        tugas: [
          'Mengapa rasisme dan seksisme bertentangan dengan Injil Kristus?',
          'Tuliskan contoh konkret solidaritas lintas agama saat terjadi bencana alam di Indonesia.',
        ],
      },
      glosarium: [
        { istilah: 'Inklusif', arti: 'Terbuka merangkul dan melibatkan semua pihak tanpa diskriminasi.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2022). Pendidikan Agama Kristen dan Budi Pekerti Kelas XII.'],
    },
  },
  {
    id: 'k12-b5',
    kelas: 12,
    fase: 'F',
    semester: 1,
    bab: 5,
    kodeTp: '12.1.2',
    elemen: 'Allah Berkarya',
    subElemen: 'Allah Pembaru',
    judul: 'Etika Kristen dalam Dunia Digital, Kecerdasan Buatan (AI), dan Media Sosial',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Filipi 4:8',
      teks: 'Jadi akhirnya, saudara-saudara, semua yang benar, semua yang mulia, semua yang adil, semua yang suci, semua yang manis, semua yang sedap didengar... pikirkanlah semuanya itu.',
    },
    laguRohani: 'PKJ No. 255 — Firman-Mu Kupegang Selalu',
    tp: 'Peserta didik mengevaluasi tantangan etika di era digital dan kecerdasan buatan (AI) serta mempraktikkan literasi digital yang berhikmat sesuai Filipi 4:8.',
    atpLangkah: [
      'Menganalisis isu etika digital mutakhir (deepfake, plagiarisme AI, algoritma polarisasi, FOMO, ujaran kebencian).',
      'Menerapkan filter etika Filipi 4:8 dalam mengonsumsi dan memproduksi konten digital.',
      'Merancang jejak digital positif (digital footprint) untuk persiapan kuliah dan dunia kerja.',
    ],
    p5: ['Bernalar Kritis', 'Kreatif', 'Mandiri'],
    kktp: {
      kriteria: [
        'Mengidentifikasi risiko etis teknologi AI dan media sosial bagi karakter dan privasi.',
        'Menerapkan prinsip Filipi 4:8 sebagai standar kurasi konten digital.',
        'Mengevaluasi dan merapikan jejak digital pribadi secara bertanggung jawab.',
      ],
      rubrik: buatRubrikStandar('etika Kristen dalam dunia digital dan AI'),
    },
    materi: {
      ringkasan:
        'Menjelang masuk dunia kampus dan kerja, jejak digital siswa menjadi cermin integritas. Kecerdasan buatan (AI) dan media sosial menuntut kebijaksanaan Kristen: mengutamakan kebenaran (anti-hoaks/deepfake), keaslian karya (anti-plagiat), dan kasih dalam berinteraksi daring.',
      subtopik: [
        {
          judul: '1. Filter Filipi 4:8 di Tengah Banjir Informasi',
          isi: 'Apakah konten yang kita bagikan benar, mulia, adil, dan membangun? Jika tidak, pelajar Kristen berani berhenti di jari sendiri sebelum menekan tombol share.',
        },
        {
          judul: '2. Integritas di Era Kecerdasan Buatan (AI)',
          isi: 'AI mampu menulis esai dan membuat gambar dalam hitungan detik, tetapi tidak memiliki hati nurani. Manusia tetap pemegang tanggung jawab moral atas kejujuran akademik dan keadilan.',
        },
      ],
      studiKasus:
        'Sebuah akun anonim menyebarkan video editan AI (deepfake) untuk menjatuhkan reputasi seorang guru atau teman menjelang kelulusan. Bagaimana tanggung jawab hukum, etika digital, dan iman Kristen merespons hal ini?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa telah belajar dasar etika IPTEK di kelas XI.',
      saranaPrasarana: 'Alkitab, Contoh Kasus Deepfake/Hoaks, Proyektor.',
      targetSiswa: 'Peserta didik kelas XII.',
      modelPembelajaran: 'Problem Based Learning (PBL).',
      pemahamanBermakna:
        'Kecerdasan buatan dapat meniru kata-kata manusia, tetapi tidak pernah dapat menggantikan kasih, hikmat, dan integritas hati nurani.',
      pertanyaanPemantik: [
        'Bagaimana jejak digitalmu hari ini bisa memengaruhi peluang beasiswa atau pekerjaanmu nanti?',
        'Di mana batas penggunaan AI yang etis vs tidak etis dalam tugas sekolah/kuliah?',
      ],
      kegiatan: {
        pendahuluan: ['Doa, pujian, refleksi cepat jejak digital siswa.'],
        inti: [
          'Kajian Filipi 4:8 dan Efesus 4:29.',
          'Diskusi kelompok mengevaluasi kasus deepfake, FOMO, dan plagiarisme AI.',
          'Workshop mini: Audit Jejak Digital Pribadi & Strategi Konten Bermakna.',
        ],
        penutup: ['Komitmen etika digital lulusan SMA dan doa penutup.'],
      },
      asesmen: {
        diagnostik: 'Kuis literasi hoaks dan AI.',
        formatif: 'Analisis kasus etika digital kelompok.',
        sumatif: 'Esai atau konten video reflektif berbasis Filipi 4:8.',
      },
      pengayaanRemedial: 'Pengayaan: Kajian etika data pribadi dan privasi digital. Remedial: Tabel 6 kriteria Filipi 4:8.',
      lkpd: {
        judul: 'LKPD Bab 5: Audit Jejak Digital & Hikmat di Era AI',
        petunjuk: 'Terapkan standar Filipi 4:8 dalam aktivitas digitalmu.',
        tugas: [
          'Evaluasi akun media sosialmu: konten apa yang layak dipertahankan dan apa yang perlu diperbaiki?',
          'Buat 4 aturan etis penggunaan AI untuk mahasiswa/pekerja pemula Kristen.',
        ],
      },
      glosarium: [
        { istilah: 'Jejak Digital', arti: 'Rekam jejak data dan aktivitas seseorang yang tersimpan di internet.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2022). Pendidikan Agama Kristen dan Budi Pekerti Kelas XII.'],
    },
  },
  {
    id: 'k12-b6',
    kelas: 12,
    fase: 'F',
    semester: 1,
    bab: 6,
    kodeTp: '12.2.3',
    elemen: 'Manusia dan Nilai-Nilai Kristiani',
    subElemen: 'Nilai-Nilai Kristiani',
    judul: 'Kepemimpinan Melayani (Servant Leadership) dan Integritas Antikorupsi',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Markus 10:45',
      teks: 'Karena Anak Manusia juga datang bukan untuk dilayani, melainkan untuk melayani dan untuk memberikan nyawa-Nya menjadi tebusan bagi banyak orang.',
    },
    laguRohani: 'KJ No. 424 — Yesus Menginginkan Daku',
    tp: 'Peserta didik memahami paradigma kepemimpinan melayani ala Kristus serta berkomitmen menolak segala bentuk korupsi, kolusi, dan nepotisme (KKN) di masyarakat.',
    atpLangkah: [
      'Membandingkan gaya kepemimpinan otoriter/mencari keuntungan pribadi dengan Servant Leadership menurut Markus 10:42-45 dan Yohanes 13:1-17.',
      'Menganalisis dampak merusak korupsi dan nepotisme terhadap kesejahteraan rakyat.',
      'Merancang profil pemimpin muda Kristiani berintegritas di kampus, gereja, dan masyarakat.',
    ],
    p5: ['Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia', 'Bernalar Kritis', 'Bergotong Royong'],
    kktp: {
      kriteria: [
        'Menjelaskan prinsip kepemimpinan melayani Yesus yang membasuh kaki murid.',
        'Mengidentifikasi bentuk-bentuk KKN dan dampak sosialnya.',
        'Menunjukkan sikap kepemimpinan yang rendah hati dan akuntabel dalam tugas tim.',
      ],
      rubrik: buatRubrikStandar('kepemimpinan melayani dan integritas antikorupsi'),
    },
    materi: {
      ringkasan:
        'Dunia sering mengukur pemimpin dari kekuasaan, hak istimewa, dan jumlah pengikut. Yesus membalikkan logika itu: pemimpin sejati adalah hamba yang melayani, berintegritas, transparan, dan tidak menyalahgunakan jabatan untuk memperkaya diri.',
      subtopik: [
        {
          judul: '1. Membasuh Kaki Sesama (Yohanes 13:1-17)',
          isi: 'Yesus sebagai Guru dan Tuhan rela membasuh kaki murid-murid-Nya. Kepemimpinan Kristiani berpusat pada memampukan orang lain, bukan mendominasi.',
        },
        {
          judul: '2. Ketegasan Antikorupsi & Anti-Nepotisme',
          isi: 'Pelajar kelas XII yang kelak menjadi mahasiswa, ASN, profesional, atau pengusaha dipanggil berani menolak suap, gratifikasi ilegal, dan penyalahgunaan wewenang.',
        },
      ],
      studiKasus:
        'Dalam seleksi kepanitiaan acara perpisahan kelas XII, seorang panitia inti meloloskan vendor milik kerabatnya meskipun harganya lebih mahal dan kualitasnya kurang baik, dengan janji komisi pribadi. Bagaimana prinsip Servant Leadership dan antikorupsi menilainya?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa pernah terlibat dalam kepanitiaan kelas/OSIS/Rohkris.',
      saranaPrasarana: 'Alkitab, Studi Kasus Kepemimpinan, Papan Tulis.',
      targetSiswa: 'Peserta didik kelas XII.',
      modelPembelajaran: 'Problem Based Learning & Case Analysis.',
      pemahamanBermakna:
        'Jabatan bukanlah peluang mencari keuntungan pribadi, melainkan amanah pelayanan yang dipertanggungjawabkan di hadapan Allah dan manusia.',
      pertanyaanPemantik: [
        'Mengapa banyak pemimpin berprestasi jatuh karena godaan uang dan kekuasaan?',
        'Apa ciri nyata teman yang memiliki jiwa servant leader di kelas kita?',
      ],
      kegiatan: {
        pendahuluan: ['Pujian "Yesus Menginginkan Daku", doa pembuka.'],
        inti: [
          'Kajian Markus 10:42-45, Yohanes 13:12-17, dan Nehemia 5:14-19 (keteladanan gubernur yang menolak tunjangan berlebihan).',
          'Analisis kasus konflik kepentingan panitia acara sekolah.',
          'Menyusun "Piagam Pemimpin Muda Berintegritas".',
        ],
        penutup: ['Refleksi dan doa penutup semester 1.'],
      },
      asesmen: {
        diagnostik: 'Refleksi pengalaman menjadi pemimpin atau anggota tim.',
        formatif: 'Analisis kasus Nehemia 5 dan konflik kepentingan.',
        sumatif: 'Penilaian Sumatif Akhir Semester 1 & esai Servant Leadership.',
      },
      pengayaanRemedial: 'Pengayaan: Mengkaji integritas Nehemia dalam membangun kembali Yerusalem. Remedial: Membandingkan 4 ciri pemimpin dunia vs pemimpin pelayan.',
      lkpd: {
        judul: 'LKPD Bab 6: Pemimpin yang Membasuh Kaki & Antikorupsi',
        petunjuk: 'Pelajari Markus 10:45 dan Nehemia 5:14-19.',
        tugas: [
          'Jelaskan mengapa Nehemia menolak menggunakan hak tunjangannya demi meringankan beban rakyat.',
          'Tuliskan 3 komitmen integritas jika kelak kamu dipercaya memimpin organisasi.',
        ],
      },
      glosarium: [
        { istilah: 'Servant Leadership', arti: 'Model kepemimpinan yang menempatkan pelayanan dan pemberdayaan sesama sebagai prioritas utama.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2022). Pendidikan Agama Kristen dan Budi Pekerti Kelas XII.'],
    },
  },
  {
    id: 'k12-b7',
    kelas: 12,
    fase: 'F',
    semester: 2,
    bab: 7,
    kodeTp: '12.3.2',
    elemen: 'Gereja dan Masyarakat Majemuk',
    subElemen: 'Masyarakat Majemuk',
    judul: 'Dialog Antarumat Beragama dan Merawat Kebinekaan Indonesia',
    alokasiJp: 9,
    ayatKunci: {
      ref: '1 Petrus 3:15-16',
      teks: 'Dan siap sedialah pada segala waktu untuk memberi pertanggungan jawab kepada tiap-tiap orang yang meminta pertanggungan jawab dari kamu tentang pengharapan yang ada padamu, tetapi haruslah dengan lemah lembut dan hormat.',
    },
    laguRohani: 'KJ No. 249 — Serikat Persaudaraan',
    tp: 'Peserta didik mampu mempraktikkan dialog antarumat beragama yang dewasa, lemah lembut, penuh hormat, dan berkomitmen merawat Pancasila serta kebinekaan Indonesia.',
    atpLangkah: [
      'Menjelaskan 4 bentuk dialog antarumat beragama (dialog kehidupan, dialog karya, dialog teologis, dialog pengalaman religius).',
      'Menerapkan prinsip 1 Petrus 3:15-16: teguh dalam pengharapan Kristus sekaligus lemah lembut dan hormat terhadap keyakinan lain.',
      'Merumuskan sikap bijak menghadapi isu sensitif pendirian rumah ibadah atau perayaan hari besar keagamaan.',
    ],
    p5: ['Berkebinekaan Global', 'Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia'],
    kktp: {
      kriteria: [
        'Menjelaskan 4 model dialog antaragama dengan contoh nyata di Indonesia.',
        'Menunjukkan sikap apologetika yang santun (tidak menyerang/merendahkan agama lain).',
        'Merancang solusi damai berbasis musyawarah terhadap ketegangan antarumat.',
      ],
      rubrik: buatRubrikStandar('dialog antarumat beragama dan merawat kebinekaan'),
    },
    materi: {
      ringkasan:
        'Menjadi orang Kristen di Indonesia yang majemuk menuntut kedewasaan dalam berdialog. Kita memberi pertanggungjawaban iman bukan dengan debat kasar atau merendahkan keyakinan lain, melainkan dengan kelemahlembutan, rasa hormat, dan kerja nyata merawat Bhinneka Tunggal Ika.',
      subtopik: [
        {
          judul: '1. Empat Wujud Dialog Lintas Iman',
          isi: 'Dialog Kehidupan (bertetangga rukun), Dialog Karya (kerja sama sosial/kemanusiaan), Dialog Teologis (saling memahami ajaran secara akademis dan hormat), dan Dialog Pengalaman Iman.',
        },
        {
          judul: '2. Keteguhan Iman dan Kelemahlembutan (1 Petrus 3:15)',
          isi: 'Dialog tidak menuntut kita meleburkan keunikan iman Kristen, tetapi mendengarkan sesama dengan hati terbuka dan membangun persaudaraan kebangsaan.',
        },
      ],
      studiKasus:
        'Di media sosial terjadi perdebatan panas saling ejek antarpemeluk agama mengenai tradisi perayaan hari raya. Bagaimana pelajar kelas XII menjadi penyejuk dan teladan dialog yang dewasa?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa telah mempelajari moderasi beragama di kelas XI.',
      saranaPrasarana: 'Alkitab, Artikel FKUB/Dialog Lintas Iman, Slide.',
      targetSiswa: 'Peserta didik kelas XII.',
      modelPembelajaran: 'Dialog Socratic & Case Study.',
      pemahamanBermakna:
        'Iman yang dewasa tidak merasa terancam oleh perbedaan; ia justru sanggup berdialog dengan lemah lembut dan membangun damai.',
      pertanyaanPemantik: [
        'Mengapa debat agama di kolom komentar media sosial sering kali justru memperkeruh suasana?',
        'Bentuk dialog lintas iman mana yang paling efektif dilakukan oleh mahasiswa atau pekerja muda?',
      ],
      kegiatan: {
        pendahuluan: ['Pujian "Serikat Persaudaraan", doa syafaat bagi kerukunan bangsa.'],
        inti: [
          'Kajian 1 Petrus 3:15-16 dan Kisah Para Rasul 17:22-24 (Paulus berdialog santun di Areopagus).',
          'Diskusi kelompok memetakan 4 model dialog antaragama.',
          'Simulasi dialog santun menghadapi kesalahpahaman antarumat.',
        ],
        penutup: ['Kesimpulan dan doa penutup.'],
      },
      asesmen: {
        diagnostik: 'Tanya jawab sikap siswa melihat debat agama di medsos.',
        formatif: 'Ketepatan analisis teladan Paulus di Areopagus (Kis. 17).',
        sumatif: 'Esai reflektif "Merawat Kebinekaan Indonesia dengan Semangat 1 Petrus 3:15".',
      },
      pengayaanRemedial: 'Pengayaan: Mengkaji peran Forum Kerukunan Umat Beragama (FKUB). Remedial: Tabel 4 bentuk dialog antaragama.',
      lkpd: {
        judul: 'LKPD Bab 7: Seni Berdialog Lintas Iman ala Rasul Paulus',
        petunjuk: 'Bacalah Kisah Para Rasul 17:22-24 dan 1 Petrus 3:15.',
        tugas: [
          'Mengapa Rasul Paulus memulai pidatonya di Athena dengan menghargai kesalehan pendengarnya sebelum memperkenalkan Kristus?',
          'Berikan contoh nyata Dialog Kehidupan dan Dialog Karya di lingkungan tempat tinggalmu.',
        ],
      },
      glosarium: [
        { istilah: 'Dialog Karya', arti: 'Kerja sama lintas umat beragama dalam aksi kemanusiaan, pendidikan, atau pelestarian alam.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2022). Pendidikan Agama Kristen dan Budi Pekerti Kelas XII.'],
    },
  },
  {
    id: 'k12-b8',
    kelas: 12,
    fase: 'F',
    semester: 2,
    bab: 8,
    kodeTp: '12.4.1',
    elemen: 'Alam dan Lingkungan Hidup',
    subElemen: 'Tanggung Jawab Manusia terhadap Alam',
    judul: 'Eko-Spiritualisme dan Gaya Hidup Berkelanjutan Menuju Masa Depan',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Wahyu 21:5',
      teks: 'Ia yang duduk di atas takhta itu berkata: "Lihatlah, Aku menjadikan segala sesuatu baru!"',
    },
    laguRohani: 'KJ No. 64 — Bila Kulihat Bintang Gemerlapan',
    tp: 'Peserta didik mengintegrasikan spiritualitas ekologis ke dalam pilihan karier, konsumsi, dan gaya hidup berkelanjutan sebagai calon alumni SMA.',
    atpLangkah: [
      'Menghubungkan pengharapan langit baru dan bumi baru (Wahyu 21:1-5) dengan tanggung jawab merawat bumi saat ini.',
      'Merancang gaya hidup berkelanjutan (konsumsi bijak, ekonomi sirkular, efisiensi energi) di masa transisi kuliah/kerja.',
      'Menyusun komitmen ekologis alumni Kristen.',
    ],
    p5: ['Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia', 'Kreatif', 'Bernalar Kritis'],
    kktp: {
      kriteria: [
        'Meluruskan pandangan salah bahwa bumi saat ini tidak perlu dirawat karena akan diganti baru.',
        'Merancang gaya hidup berkelanjutan yang realistis untuk anak kos/mahasiswa/pekerja muda.',
        'Menunjukkan kepedulian ekologis dalam persiapan kegiatan kelulusan (mis. perpisahan minim sampah).',
      ],
      rubrik: buatRubrikStandar('eko-spiritualisme dan gaya hidup berkelanjutan'),
    },
    materi: {
      ringkasan:
        'Eko-spiritualisme memandang seluruh alam sebagai ruang perjumpaan dengan Allah (Mazmur 24:1). Pengharapan akan pembaruan segala sesuatu (Wahyu 21:5) tidak berarti bumi sekarang boleh dirusak, melainkan mendorong kita ikut berpartisipasi dalam karya pembaruan Allah sejak sekarang.',
      subtopik: [
        {
          judul: '1. Bumi yang Diperbarui, Bukan Dibuang',
          isi: 'Kata Yunani "kainos" (baru) dalam Wahyu 21:5 berarti pembaruan kualitas, bukan pemusnahan total. Upaya menjaga kelestarian alam hari ini selaras dengan visi Kerajaan Allah.',
        },
        {
          judul: '2. Etika Konsumsi Generasi Muda',
          isi: 'Menghindari fast fashion berlebihan, meminimalkan food waste, memilih transportasi ramah lingkungan, dan mendukung produk lokal berkelanjutan.',
        },
      ],
      studiKasus:
        'Acara pelepasan siswa kelas XII sering menghasilkan ratusan kotak makanan plastik dan dekorasi styrofoam sekali pakai. Bagaimana panitia siswa dapat merancang acara perpisahan yang tetap berkesan sekaligus ramah lingkungan?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa telah melakukan proyek ekologis di kelas X dan XI.',
      saranaPrasarana: 'Alkitab, Panduan Acara Ramah Lingkungan, Slide.',
      targetSiswa: 'Peserta didik kelas XII.',
      modelPembelajaran: 'Reflective Design & Project Planning.',
      pemahamanBermakna:
        'Spiritualitas sejati selalu membumi: mengasihi Allah Pencipta tampak dalam kesederhanaan konsumsi dan penghormatan terhadap kelestarian bumi.',
      pertanyaanPemantik: [
        'Mengapa keliru jika orang Kristen berkata "Untuk apa jaga bumi, toh nanti kiamat dan ada bumi baru"?',
        'Kebiasaan konsumsi apa yang paling ingin kamu ubah saat nanti kuliah atau bekerja?',
      ],
      kegiatan: {
        pendahuluan: ['Pujian "Bila Kulihat Bintang Gemerlapan", doa syukur atas ciptaan.'],
        inti: [
          'Kajian Wahyu 21:1-5 dan Roma 8:21.',
          'Diskusi kelompok: Merancang konsep "Acara Kelulusan Zero Waste" dan "Gaya Hidup Mahasiswa/Pekerja Muda Ramah Bumi".',
        ],
        penutup: ['Doa komitmen pelestarian ciptaan.'],
      },
      asesmen: {
        diagnostik: 'Tanya jawab pemahaman eskatologi dan lingkungan.',
        formatif: 'Rancangan konsep acara perpisahan ramah lingkungan.',
        sumatif: 'Esai refleksi eko-spiritualisme dan komitmen gaya hidup berkelanjutan.',
      },
      pengayaanRemedial: 'Pengayaan: Kajian konsep Ekonomi Sirkular dalam perspektif penatalayanan Kristen. Remedial: Merangkum 5 kebiasaan ramah lingkungan anak muda.',
      lkpd: {
        judul: 'LKPD Bab 8: Eko-Spiritualisme Menuju Kehidupan Mandiri',
        petunjuk: 'Pelajari Wahyu 21:5 dan susun rencana gaya hidupmu.',
        tugas: [
          'Jelaskan makna teologis kata "baru" (kainos) dalam Wahyu 21:5 bagi kepedulian ekologi.',
          'Tuliskan 4 prinsip gaya hidup ramah bumi saat hidup mandiri/ngekos nanti.',
        ],
      },
      glosarium: [
        { istilah: 'Eko-Spiritualisme', arti: 'Penghayatan iman yang melihat pemeliharaan alam sebagai bagian utuh dari relasi dengan Tuhan.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2022). Pendidikan Agama Kristen dan Budi Pekerti Kelas XII.'],
    },
  },
  {
    id: 'k12-b9',
    kelas: 12,
    fase: 'F',
    semester: 2,
    bab: 9,
    kodeTp: '12.1.3',
    elemen: 'Allah Berkarya',
    subElemen: 'Allah Penyelamat & Pembaru',
    judul: 'Ketangguhan Iman di Tengah Budaya Global dan Dunia Kerja/Kampus',
    alokasiJp: 9,
    ayatKunci: {
      ref: '1 Korintus 16:13-14',
      teks: 'Berjaga-jagalah! Berdirilah dengan teguh dalam iman! Bersikaplah sebagai laki-laki! Dan tetap kuat! Lakukanlah segala pekerjaanmu dalam kasih!',
    },
    laguRohani: 'KJ No. 369a — Ya Yesus, Ku Berjanji',
    tp: 'Peserta didik mengidentifikasi tantangan iman dan moral di perguruan tinggi maupun dunia kerja serta menyiapkan strategi ketahanan iman pribadi.',
    atpLangkah: [
      'Memetakan godaan dan tantangan khas masa pasca-SMA (pergaulan bebas, pragmatisme, krisis identitas di perantauan, tekanan kerja).',
      'Menafsirkan nasihat Paulus dalam 1 Korintus 16:13-14 dan teladan Daniel di Babel.',
      'Menemukan pentingnya komunitas iman (persekutuan kampus/gereja lokal) di tempat studi atau kerja baru.',
    ],
    p5: ['Mandiri', 'Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia'],
    kktp: {
      kriteria: [
        'Mengidentifikasi minimal 3 tantangan iman remaja di masa transisi ke perguruan tinggi/dunia kerja.',
        'Menjelaskan 4 nasihat keteguhan iman dalam 1 Korintus 16:13-14.',
        'Menyusun strategi menjaga disiplin rohani dan komunitas iman saat merantau.',
      ],
      rubrik: buatRubrikStandar('ketangguhan iman menyongsong dunia kampus dan kerja'),
    },
    materi: {
      ringkasan:
        'Saat lulus SMA, struktur pengawasan orang tua dan guru sekolah berkurang drastis. Ketangguhan iman menentukan apakah seorang alumni tetap berpegang pada nilai Kristus di tengah kebebasan kampus dan tekanan dunia kerja.',
      subtopik: [
        {
          judul: '1. Berjaga-jaga dan Teguh dalam Iman (1 Kor. 16:13-14)',
          isi: 'Berjaga-jaga berarti sadar akan godaan kompromi moral (plagiat, seks bebas, narkoba, materialisme). Teguh dalam iman harus selalu dibungkus dengan kasih.',
        },
        {
          judul: '2. Jangan Berjalan Sendirian: Pentingnya Komunitas Iman',
          isi: 'Di kota baru atau tempat kerja baru, segera mencari gereja lokal atau persekutuan mahasiswa Kristen (PMK) menjaga api iman tetap menyala (Ibrani 10:25).',
        },
      ],
      studiKasus:
        'Setelah merantau kuliah di kota besar, Dina merasa bebas karena jauh dari orang tua. Ia mulai meninggalkan ibadah Minggu, tergoda pergaulan malam, dan sering menyontek tugas. Bagaimana strategi pencegahan yang perlu disiapkan sejak kelas XII?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa sedang bersiap mengikuti seleksi perguruan tinggi atau dunia kerja.',
      saranaPrasarana: 'Alkitab, Sesi Sharing Alumni/Guru, Kartu Doa.',
      targetSiswa: 'Peserta didik kelas XII.',
      modelPembelajaran: 'Reflective Seminar & Mentoring.',
      pemahamanBermakna:
        'Kebebasan sejati pasca-SMA bukanlah kebebasan berbuat semau diri, melainkan kedewasaan memilih yang memuliakan Tuhan.',
      pertanyaanPemantik: [
        'Mengapa banyak mahasiswa baru mengalami penurunan semangat rohani di semester-semester awal?',
        'Bagaimana cara menjaga saat teduh dan persekutuan di tengah jadwal kuliah atau kerja yang padat?',
      ],
      kegiatan: {
        pendahuluan: ['Pujian "Ya Yesus, Ku Berjanji", doa pembuka.'],
        inti: [
          'Kajian 1 Korintus 16:13-14, Daniel 1:8, dan Ibrani 10:24-25.',
          'Diskusi panel tantangan perantauan dan persiapan benteng iman.',
          'Menulis "Surat untuk Diriku 1 Tahun Lagi".',
        ],
        penutup: ['Doa penguatan untuk seluruh siswa kelas XII.'],
      },
      asesmen: {
        diagnostik: 'Curah pendapat kekhawatiran hidup mandiri di perantauan.',
        formatif: 'Analisis kasus Dina dan solusi komunitas iman.',
        sumatif: 'Produk "Surat untuk Diriku 1 Tahun Lagi" & uji pemahaman.',
      },
      pengayaanRemedial: 'Pengayaan: Mengenal gerakan persekutuan mahasiswa Kristen di Indonesia. Remedial: Merangkum 4 pesan 1 Korintus 16:13-14.',
      lkpd: {
        judul: 'LKPD Bab 9: Bekal Iman Memasuki Dunia Kampus & Kerja',
        petunjuk: 'Susunlah strategi ketahanan iman pribadimu.',
        tugas: [
          'Sebutkan 3 tantangan moral utama di perantauan/dunia kerja dan ayat penguat untuk menghadapinya.',
          'Tuliskan target komunitas gereja/persekutuan yang akan kamu cari setelah lulus SMA.',
        ],
      },
      glosarium: [
        { istilah: 'Pragmatisme Moral', arti: 'Sikap membenarkan segala cara demi hasil praktis/untung tanpa peduli nilai etis.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2022). Pendidikan Agama Kristen dan Budi Pekerti Kelas XII.'],
    },
  },
  {
    id: 'k12-b10',
    kelas: 12,
    fase: 'F',
    semester: 2,
    bab: 10,
    kodeTp: '12.3.3',
    elemen: 'Gereja dan Masyarakat Majemuk',
    subElemen: 'Tugas Panggilan Gereja & Masyarakat Majemuk',
    judul: 'Menjadi Pembawa Berkat dan Kesaksian Hidup Lulusan PAK SMA',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Matius 5:16',
      teks: 'Demikianlah hendaknya terangmu bercahaya di depan orang, supaya mereka melihat perbuatanmu yang baik dan memuliakan Bapamu yang di sorga.',
    },
    laguRohani: 'PKJ No. 185 — Tuhan Mengutus Kita',
    tp: 'Peserta didik merangkum keseluruhan pembelajaran PAK Fase E–F dalam bentuk kesaksian iman, komitmen pelayanan, dan karya refleksi kelulusan.',
    atpLangkah: [
      'Merefleksikan perjalanan iman dan karakter dari kelas X hingga kelas XII.',
      'Merumuskan misi hidup pribadi untuk menjadi pembawa berkat bagi keluarga, gereja, bangsa, dan ciptaan.',
      'Melaksanakan ibadah syukur/refleksi pengutusan lulusan PAK SMA.',
    ],
    p5: ['Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia', 'Berkebinekaan Global', 'Bergotong Royong'],
    kktp: {
      kriteria: [
        'Menyintesis nilai utama dari keempat elemen PAK (Allah Berkarya, Manusia & Nilai Kristiani, Gereja & Masyarakat Majemuk, Alam & Lingkungan Hidup).',
        'Menyusun pernyataan misi hidup pribadi (Personal Mission Statement) berbasis Matius 5:16.',
        'Menunjukkan sikap syukur, kerendahan hati, dan kesiapan diutus ke tengah masyarakat.',
      ],
      rubrik: buatRubrikStandar('kesaksian hidup dan misi pengutusan lulusan PAK'),
    },
    materi: {
      ringkasan:
        'Bab penutup kelas XII merangkum seluruh perjalanan iman SMA: berakar pada karya Allah Tritunggal, berbuah dalam nilai kasih-keadilan-kejujuran, hadir bagi gereja dan masyarakat Indonesia yang majemuk, serta setia merawat bumi ciptaan Tuhan.',
      subtopik: [
        {
          judul: '1. Sintesis 4 Pilar Pendidikan Agama Kristen SMA',
          isi: 'Iman kepada Allah (vertikal) selalu memancar menjadi kasih kepada sesama, kesetiaan pada kebangsaan yang majemuk, dan kepedulian kepada alam (horizontal).',
        },
        {
          judul: '2. Diutus Menjadi Berkat (Matius 5:16)',
          isi: 'Kelulusan SMA bukan akhir belajar iman, melainkan awal pengutusan menjadi saksi Kristus melalui keunggulan prestasi, kerendahan hati, dan pelayanan.',
        },
      ],
      studiKasus:
        'Menjelang pengumuman kelulusan, sebagian siswa merayakan dengan aksi konvoi jalanan dan coret-coret seragam. Bagaimana siswa kelas XII PAK dapat menginisiasi perayaan kelulusan yang bermakna (misalnya donasi seragam layak pakai dan doa syukur bersama)?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa telah menuntaskan seluruh materi PAK kelas X, XI, dan XII.',
      saranaPrasarana: 'Alkitab, Kartu Misi Pribadi, Perlengkapan Ibadah Syukur Kelas XII.',
      targetSiswa: 'Peserta didik kelas XII menjelang kelulusan.',
      modelPembelajaran: 'Reflective Portfolio & Service Celebration.',
      pemahamanBermakna:
        'Keberhasilan sejati lulusan PAK SMA diukur dari seberapa besar hidupnya memancarkan terang kasih Kristus dan menjadi berkat bagi sesama.',
      pertanyaanPemantik: [
        'Pelajaran iman apa yang paling membekas bagimu selama 3 tahun belajar PAK di SMA?',
        'Warisan kebaikan apa yang ingin kamu tinggalkan bagi adik-adik kelas di sekolah ini?',
      ],
      kegiatan: {
        pendahuluan: ['Pujian "Tuhan Mengutus Kita", doa syukur perjalanan SMA.'],
        inti: [
          'Kilas balik 4 Elemen PAK (Kelas X–XII) melalui galeri refleksi.',
          'Penulisan "Personal Mission Statement" (Misi Hidup Lulusan PAK).',
          'Aksi syukur kelulusan (pengumpulan buku/seragam layak pakai atau bakti kasih) & doa pengutusan guru.',
        ],
        penutup: ['Ucapan berkat Harun (Bilangan 6:24-26) oleh guru bagi seluruh siswa kelas XII.'],
      },
      asesmen: {
        diagnostik: 'Refleksi kilas balik pembelajaran PAK kelas X–XII.',
        formatif: 'Draf Personal Mission Statement.',
        sumatif: 'Portofolio Akhir Kelulusan PAK & Ujian Praktik Kesaksian/Refleksi Iman.',
      },
      pengayaanRemedial: 'Pengayaan: Menulis artikel kenangan rohani untuk majalah/mading sekolah. Remedial: Ringkasan misi pribadi Matius 5:16.',
      lkpd: {
        judul: 'LKPD Bab 10: Pernyataan Misi Hidup Lulusan PAK (Personal Mission Statement)',
        petunjuk: 'Rangkum perjalanan imanmu selama di SMA berdasarkan Matius 5:16.',
        tugas: [
          'Tuliskan 1 nilai utama dari masing-masing elemen PAK yang paling mengubah hidupmu.',
          'Rumuskan Personal Mission Statement dalam 1 paragraf: siapa dirimu di hadapan Tuhan dan bagaimana kamu akan menjadi berkat pasca-SMA.',
        ],
      },
      glosarium: [
        { istilah: 'Personal Mission Statement', arti: 'Pernyataan kompas tujuan hidup dan nilai yang dipegang seseorang dalam berkarya.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2022). Pendidikan Agama Kristen dan Budi Pekerti Kelas XII.'],
    },
  },
];
