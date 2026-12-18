const buatRubrikStandar = (aspek) => [
  {
    level: 'Baru Berkembang',
    rentang: '0 - 40%',
    deskripsi: `Peserta didik belum mampu mengidentifikasi konsep dasar ${aspek} dan memerlukan bimbingan penuh dalam memahami teks Alkitab terkait.`,
  },
  {
    level: 'Layak',
    rentang: '41 - 65%',
    deskripsi: `Peserta didik mampu menjelaskan pengertian ${aspek} secara sederhana, namun belum konsisten mengaitkannya dengan pengalaman hidup sehari-hari.`,
  },
  {
    level: 'Cakap',
    rentang: '66 - 85%',
    deskripsi: `Peserta didik mampu menganalisis ${aspek} berdasarkan landasan Alkitab dan menunjukkan penerapannya secara konsisten di sekolah dan keluarga.`,
  },
  {
    level: 'Mahir',
    rentang: '86 - 100%',
    deskripsi: `Peserta didik mampu mengevaluasi persoalan terkait ${aspek} secara kritis-teologis, memberi teladan nyata, dan menginspirasi sesama.`,
  },
];

export const MODUL_KELAS_10 = [
  {
    id: 'k10-b1',
    kelas: 10,
    fase: 'E',
    semester: 1,
    bab: 1,
    kodeTp: '10.1.1',
    elemen: 'Allah Berkarya',
    subElemen: 'Allah Pencipta',
    judul: 'Bertumbuh Menjadi Dewasa dalam Kristus',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Efesus 4:13-15',
      teks: 'Sampai kita semua telah mencapai kesatuan iman dan pengetahuan yang benar tentang Anak Allah, kedewasaan penuh, dan tingkat pertumbuhan yang sesuai dengan kepenuhan Kristus.',
    },
    laguRohani: 'KJ No. 376 — Ikut Dikau Saja, Tuhan',
    tp: 'Peserta didik memahami karya Allah dalam pertumbuhan dirinya menuju kedewasaan penuh (spiritual, fisik, emosional, intelektual, dan sosial) serta merancang komitmen pertumbuhan pribadi.',
    atpLangkah: [
      'Mengidentifikasi ciri-ciri pertumbuhan fisik, emosional, intelektual, sosial, dan spiritual pada masa remaja SMA.',
      'Menganalisis makna kedewasaan penuh menurut Efesus 4:13-15 dan 1 Korintus 13:11.',
      'Mengevaluasi sikap kekanak-kanakan yang masih menghambat pertumbuhan iman dan karakter.',
      'Merancang jurnal komitmen pertumbuhan pribadi sebagai remaja Kristen yang dewasa.',
    ],
    p5: ['Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia', 'Mandiri', 'Bernalar Kritis'],
    kktp: {
      kriteria: [
        'Menjelaskan 5 aspek kedewasaan pribadi (fisik, intelektual, emosional, sosial, spiritual) dengan tepat.',
        'Menafsirkan pesan Efesus 4:13-15 tentang ukuran kedewasaan dalam Kristus.',
        'Menyusun rencana komitmen perubahan sikap secara konkret dan terukur.',
      ],
      rubrik: buatRubrikStandar('kedewasaan pribadi dalam Kristus'),
    },
    materi: {
      ringkasan:
        'Pertumbuhan menuju kedewasaan bukan sekadar pertambahan usia dan ukuran fisik, melainkan proses menyeluruh yang dipimpin oleh Roh Kudus agar karakter remaja semakin serupa dengan Kristus.',
      subtopik: [
        {
          judul: '1. Makna Pertumbuhan Menyeluruh (Holistik)',
          isi: 'Manusia adalah pribadi utuh. Pertumbuhan fisik pada masa SMA perlu diimbangi kematangan emosi (mampu mengelola marah dan kecewa), ketajaman intelektual (berpikir kritis dan bijak), kepekaan sosial (empati), dan kedalaman spiritual (relasi intim dengan Tuhan).',
        },
        {
          judul: '2. Dewasa Menurut Ukuran Kristus (Efesus 4:13-15)',
          isi: 'Rasul Paulus menegaskan bahwa kedewasaan rohani diukur dari "kepenuhan Kristus". Orang percaya tidak lagi mudah diombang-ambingkan oleh pengaruh pergaulan negatif atau ajaran palsu, melainkan teguh berpegang pada kebenaran dalam kasih.',
        },
        {
          judul: '3. Meninggalkan Sifat Kekanak-kanakan (1 Korintus 13:11)',
          isi: 'Menjadi dewasa berarti berani bertanggung jawab atas pilihan sendiri, tidak egois, berhenti menyalahkan orang lain, dan bersedia belajar dari kesalahan.',
        },
      ],
      studiKasus:
        'Rian adalah siswa kelas X yang pintar secara akademik, tetapi masih sering meledak emosinya saat kerja kelompok dan suka menyindir teman di grup WhatsApp. Bagaimana Rian dapat bertumbuh menuju kedewasaan emosional dan spiritual sesuai Efesus 4:15?',
    },
    modulAjar: {
      kompetensiAwal: 'Peserta didik telah memahami pengalaman perubahan fisik dan psikologis sejak masa SMP.',
      saranaPrasarana: 'Alkitab, LCD Proyektor, Papan Tulis, Kartu Refleksi Diri, Video Inspirasi Remaja.',
      targetSiswa: 'Peserta didik reguler kelas X SMA/SMK (28–36 siswa).',
      modelPembelajaran: 'Discovery Learning & Reflective Inquiry.',
      pemahamanBermakna:
        'Kedewasaan sejati bukan ditentukan oleh usia, melainkan kesediaan membuka diri dipimpin Roh Kudus untuk bertumbuh dalam karakter Kristus.',
      pertanyaanPemantik: [
        'Apa perbedaan antara bertambah tua dan bertumbuh menjadi dewasa?',
        'Aspek kedewasaan mana yang paling menantang bagimu di usia SMA saat ini?',
      ],
      kegiatan: {
        pendahuluan: [
          'Guru memberi salam, mengajak siswa bernyanyi lagu rohani "Ikut Dikau Saja, Tuhan", dan memimpin doa pembuka.',
          'Apersepsi: Guru menampilkan dua foto (remaja yang bertanggung jawab vs. remaja yang tantrum) dan menggali pendapat awal siswa.',
          'Menyampaikan Tujuan Pembelajaran dan KKTP.',
        ],
        inti: [
          'Stimulasi: Siswa mengisi instrumen "Roda Kedewasaan 5 Aspek" (skala 1-5) untuk memetakan kondisi dirinya.',
          'Eksplorasi Alkitab: Dalam kelompok kecil, siswa membaca Efesus 4:13-15 dan 1 Korintus 13:11 lalu mencatat ciri orang dewasa secara rohani.',
          'Diskusi Studi Kasus: Kelompok menganalisis kasus Rian dan merumuskan solusi berbasis nilai Kristiani.',
          'Presentasi & Konfirmasi: Setiap kelompok mempresentasikan hasil diskusi; guru memberi penguatan teologis.',
        ],
        penutup: [
          'Siswa menuliskan satu komitmen konkret selama 30 hari di Jurnal Pertumbuhan Iman.',
          'Guru menyimpulkan materi, menginformasikan tugas pertemuan berikutnya, dan menutup dengan doa berkat.',
        ],
      },
      asesmen: {
        diagnostik: 'Kuis singkat pemetaan diri melalui Roda Kedewasaan 5 Aspek.',
        formatif: 'Observasi keaktifan diskusi kelompok dan ketepatan analisis ayat Efesus 4:13-15.',
        sumatif: 'Penilaian produk "Peta Komitmen Kedewasaan Pribadi" dan tes uraian reflektif.',
      },
      pengayaanRemedial:
        'Pengayaan: Membuat esai pendek tentang tokoh Alkitab muda (Timotius/Daniel). Remedial: Pendampingan membaca teks Alkitab dan menyusun tabel ciri kedewasaan.',
      lkpd: {
        judul: 'LKPD Bab 1: Roda Pertumbuhan Kedewasaanku',
        petunjuk: 'Bacalah Efesus 4:13-15 dengan saksama, lalu kerjakan refleksi dan analisis berikut secara jujur.',
        tugas: [
          'Berilah skor 1–5 untuk aspek fisik, emosional, intelektual, sosial, dan spiritual dirimu saat ini beserta alasannya.',
          'Tuliskan 3 sifat kekanak-kanakan (1 Kor. 13:11) yang ingin kamu tinggalkan di kelas X ini.',
          'Rumuskan 1 aksi nyata tiap minggu untuk melatih kedewasaan emosional dan spiritual.',
        ],
      },
      glosarium: [
        { istilah: 'Holistik', arti: 'Menyeluruh; meliputi seluruh aspek kehidupan manusia secara utuh.' },
        { istilah: 'Kedewasaan Rohani', arti: 'Kematangan iman yang tampak melalui karakter mengasihi dan kebenaran.' },
      ],
      daftarPustaka: [
        'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi. (2021). Pendidikan Agama Kristen dan Budi Pekerti untuk SMA/SMK Kelas X.',
        'Lembaga Alkitab Indonesia. (2012). Alkitab Terjemahan Baru.',
      ],
    },
  },
  {
    id: 'k10-b2',
    kelas: 10,
    fase: 'E',
    semester: 1,
    bab: 2,
    kodeTp: '10.1.2',
    elemen: 'Allah Berkarya',
    subElemen: 'Allah Pencipta',
    judul: 'Menjadi Pribadi Mandiri Secara Spiritual, Fisik, dan Sosial',
    alokasiJp: 9,
    ayatKunci: {
      ref: '1 Timotius 4:12',
      teks: 'Jangan seorang pun menganggap engkau rendah karena engkau muda. Jadilah teladan bagi orang-orang percaya, dalam perkataanmu, dalam tingkah lakumu, dalam kasihmu, dalam kesetiaanmu dan dalam kesucianmu.',
    },
    laguRohani: 'NKB No. 196 — Ku Beroleh Berkat',
    tp: 'Peserta didik memahami karya Allah dalam membentuk kemandirian spiritual, fisik, dan sosial sehingga mampu menjadi teladan di lingkungan remaja.',
    atpLangkah: [
      'Menjelaskan arti kemandirian spiritual, fisik, dan sosial bagi pelajar SMA.',
      'Menggali keteladanan Timotius dan Daniel dalam menjaga kemandirian iman di masa muda.',
      'Mengidentifikasi faktor pendorong dan penghambat kemandirian remaja.',
      'Mempraktikkan teladan hidup mandiri melalui proyek kebiasaan baik selama dua pekan.',
    ],
    p5: ['Mandiri', 'Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia', 'Kreatif'],
    kktp: {
      kriteria: [
        'Membedakan sikap mandiri vs. sikap bergantung tidak sehat dalam belajar dan beriman.',
        'Menjelaskan 5 bidang keteladanan menurut 1 Timotius 4:12.',
        'Menunjukkan bukti pelaksanaan proyek kebiasaan mandiri secara disiplin.',
      ],
      rubrik: buatRubrikStandar('kemandirian spiritual, fisik, dan sosial'),
    },
    materi: {
      ringkasan:
        'Allah memperlengkapi setiap remaja untuk berdiri teguh secara iman (tidak sekadar ikut-ikutan orang tua atau teman), menjaga kesehatan tubuh sebagai bait Roh Kudus, dan membangun relasi sosial yang sehat.',
      subtopik: [
        {
          judul: '1. Kemandirian Spiritual',
          isi: 'Kemandirian spiritual terwujud ketika siswa berdoa, membaca Alkitab, dan mengambil keputusan moral bukan karena dipaksa orang tua, melainkan karena kesadaran pribadi mengasihi Tuhan.',
        },
        {
          judul: '2. Kemandirian Fisik sebagai Bait Allah (1 Korintus 6:19-20)',
          isi: 'Menjaga kebersihan, pola tidur, olahraga, menjauhi rokok/narkoba/pergaulan bebas adalah wujud nyata kemandirian menjaga tubuh ciptaan Allah.',
        },
        {
          judul: '3. Kemandirian Sosial & Keteladanan (1 Timotius 4:12)',
          isi: 'Remaja Kristen dipanggil berani berkata "tidak" pada tekanan teman sebaya (peer pressure) yang negatif, dan menjadi teladan dalam perkataan, tingkah laku, kasih, kesetiaan, dan kesucian.',
        },
      ],
      studiKasus:
        'Sinta diajak teman-temannya membolos pelajaran terakhir untuk nongkrong di kafe agar dianggap kompak. Bagaimana Sinta mempraktikkan kemandirian sosial dan keteladanan 1 Timotius 4:12?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa mampu menyebutkan tanggung jawab pribadi di rumah dan sekolah.',
      saranaPrasarana: 'Alkitab, Lembar Kerja, Slide Presentasi, Video Studi Kasus.',
      targetSiswa: 'Peserta didik kelas X reguler.',
      modelPembelajaran: 'Problem Based Learning (PBL).',
      pemahamanBermakna:
        'Kemandirian remaja Kristen lahir dari relasi pribadi dengan Tuhan dan keberanian menjadi teladan di tengah tekanan pergaulan.',
      pertanyaanPemantik: [
        'Apakah kamu pergi beribadah karena keinginan sendiri atau sekadar rutinitas keluarga?',
        'Bagaimana cara menolak ajakan negatif teman tanpa kehilangan sikap kasih?',
      ],
      kegiatan: {
        pendahuluan: [
          'Salam, pujian "Ku Beroleh Berkat", doa pembuka oleh salah satu siswa.',
          'Apersepsi tanya jawab tentang kebiasaan pagi siswa sebelum berangkat ke sekolah.',
        ],
        inti: [
          'Siswa membaca 1 Timotius 4:12 dan Daniel 1:8-16 dalam kelompok diskusi.',
          'Kelompok menganalisis 5 area keteladanan (perkataan, tingkah laku, kasih, kesetiaan, kesucian) di era media sosial.',
          'Bermain peran (roleplay) menangani tekanan teman sebaya pada kasus Sinta.',
        ],
        penutup: [
          'Refleksi tertulis: satu langkah kemandirian fisik dan spiritual minggu ini.',
          'Doa penutup bersama.',
        ],
      },
      asesmen: {
        diagnostik: 'Jajak pendapat singkat mengenai kemandirian belajar dan beribadah.',
        formatif: 'Penilaian unjuk kerja roleplay dan lembar diskusi Alkitab.',
        sumatif: 'Laporan proyek "14 Hari Hidup Mandiri & Disiplin" disertai tanda tangan refleksi.',
      },
      pengayaanRemedial:
        'Pengayaan: Membuat poster digital ajakan hidup sehat tanpa perundungan & rokok. Remedial: Latihan terstruktur merangkum 1 Timotius 4:12.',
      lkpd: {
        judul: 'LKPD Bab 2: Tantangan Kemandirian Remaja Kristen',
        petunjuk: 'Diskusikan bersama kelompokmu berdasarkan 1 Timotius 4:12.',
        tugas: [
          'Identifikasi masing-masing 2 contoh kemandirian spiritual, fisik, dan sosial di sekolah.',
          'Tuliskan skenario respons tegas dan penuh kasih saat diajak mencontek saat ujian.',
        ],
      },
      glosarium: [
        { istilah: 'Peer Pressure', arti: 'Tekanan sosial dari kelompok teman sebaya untuk mengikuti perilaku tertentu.' },
        { istilah: 'Bait Roh Kudus', arti: 'Sebutan bagi tubuh orang percaya sebagai tempat kediaman Roh Allah.' },
      ],
      daftarPustaka: [
        'Kemendikbudristek. (2021). Buku Panduan Guru PAK dan Budi Pekerti Kelas X.',
      ],
    },
  },
  {
    id: 'k10-b3',
    kelas: 10,
    fase: 'E',
    semester: 1,
    bab: 3,
    kodeTp: '10.1.3',
    elemen: 'Allah Berkarya',
    subElemen: 'Allah Pemelihara',
    judul: 'Allah Memelihara Hidupku dalam Segala Situasi',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Matius 6:26-33',
      teks: 'Pandanglah burung-burung di langit, yang tidak menabur dan tidak menuai dan tidak mengumpulkan bekal dalam lumbung, namun diberi makan oleh Bapamu yang di sorga... Tetapi carilah dahulu Kerajaan Allah dan kebenarannya.',
    },
    laguRohani: 'KJ No. 332 — Kekuatan Serta Penghiburan',
    tp: 'Peserta didik memahami bentuk-bentuk pemeliharaan Allah (providentia Dei) dalam suka maupun duka serta menanggapinya dengan iman dan rasa syukur.',
    atpLangkah: [
      'Menjelaskan konsep teologis pemeliharaan Allah (providentia Dei).',
      'Mengidentifikasi bukti pemeliharaan Allah melalui kisah Yusuf (Kejadian 45:5-8) dan Matius 6:25-34.',
      'Membedakan sikap berserah dalam iman dengan sikap pasif/malas berusaha.',
      'Menyusun kesaksian syukur atas pemeliharaan Tuhan dalam perjalanan hidup pribadi.',
    ],
    p5: ['Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia', 'Bernalar Kritis'],
    kktp: {
      kriteria: [
        'Menjelaskan tiga bentuk pemeliharaan Allah (melestarikan, menyertai, memerintah/mengarahkan).',
        'Menganalisis makna "Carilah dahulu Kerajaan Allah" bagi pelajar SMA.',
        'Menunjukkan sikap optimis dan kerja keras sebagai respons atas pemeliharaan Tuhan.',
      ],
      rubrik: buatRubrikStandar('pemeliharaan Allah dalam hidup'),
    },
    materi: {
      ringkasan:
        'Pemeliharaan Allah (providentia Dei) berarti Allah tidak pernah meninggalkan ciptaan-Nya berjalan sendiri. Di balik keberhasilan maupun kesulitan ekonomi, sakit penyakit, dan kegagalan, tangan Tuhan tetap bekerja mendatangkan kebaikan.',
      subtopik: [
        {
          judul: '1. Pengertian Providentia Dei',
          isi: 'Allah memelihara alam semesta dan kehidupan manusia setiap detik: memberi napas kehidupan, keluarga, pendidikan, dan kekuatan menghadapi pencobaan.',
        },
        {
          judul: '2. Belajar dari Yusuf dan Matius 6:26-33',
          isi: 'Yusuf mengalami pengkhianatan dan penjara, tetapi ia mengakui bahwa Allah merencanakan semuanya untuk kebaikan banyak orang (Kej. 50:20). Yesus juga mengingatkan agar kita tidak dikuasai kekhawatiran berlebihan, melainkan mengutamakan Kerajaan Allah sambil tetap berusaha tekun.',
        },
      ],
      studiKasus:
        'Keluarga Anton mengalami kesulitan keuangan karena usaha orang tuanya menurun. Anton hampir putus asa dan malas belajar. Bagaimana pemahaman tentang pemeliharaan Allah menguatkan Anton untuk tetap beriman dan berjuang?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa pernah mengalami peristiwa suka dan duka dalam keluarga.',
      saranaPrasarana: 'Alkitab, Kertas Garis Hidup (Timeline), Alat Tulis Warna.',
      targetSiswa: 'Peserta didik kelas X reguler.',
      modelPembelajaran: 'Contextual Teaching and Learning (CTL).',
      pemahamanBermakna:
        'Pemeliharaan Allah tidak selalu berarti bebas dari masalah, melainkan kehadiran dan kekuatan Allah yang menopang kita melewati setiap musim kehidupan.',
      pertanyaanPemantik: [
        'Pernahkah kamu mengalami kejadian sulit yang ternyata di kemudian hari membawa hikmah?',
        'Apa bedanya percaya pada pemeliharaan Tuhan dengan sikap bermalas-malasan?',
      ],
      kegiatan: {
        pendahuluan: [
          'Pujian "Kekuatan Serta Penghiburan", doa pembuka.',
          'Guru mengajak siswa menyebutkan 3 hal sederhana yang sering lupa disyukuri hari ini.',
        ],
        inti: [
          'Membaca Kejadian 45:1-8 dan Matius 6:25-34 secara bergantian.',
          'Membuat "Sungai Kehidupan / Garis Syukur": siswa menggambar momen puncak dan lembah hidupnya serta menemukan tanda penyertaan Tuhan.',
          'Sharing berpasangan dan penguatan konsep Providentia Dei oleh guru.',
        ],
        penutup: [
          'Menulis doa syukur pribadi.',
          'Doa berkat oleh guru.',
        ],
      },
      asesmen: {
        diagnostik: 'Refleksi awal hal yang paling dikhawatirkan siswa saat ini.',
        formatif: 'Kualitas peta garis syukur dan partisipasi sharing.',
        sumatif: 'Tes tertulis analisis kasus dan esai kesaksian pemeliharaan Allah.',
      },
      pengayaanRemedial:
        'Pengayaan: Mewawancarai orang tua/majelis jemaat tentang pengalaman pemeliharaan Tuhan. Remedial: Ringkasan narasi kisah Yusuf.',
      lkpd: {
        judul: 'LKPD Bab 3: Peta Garis Syukur Pemeliharaan Tuhan',
        petunjuk: 'Gambarkan perjalanan hidupmu dari SD hingga Kelas X.',
        tugas: [
          'Catat 2 peristiwa menggembirakan dan 2 peristiwa sulit yang pernah kamu alami.',
          'Jelaskan bagaimana Allah menolongmu melewati masa sulit tersebut.',
        ],
      },
      glosarium: [
        { istilah: 'Providentia Dei', arti: 'Karya pemeliharaan Allah yang berkesinambungan atas ciptaan-Nya.' },
      ],
      daftarPustaka: [
        'Kemendikbudristek. (2021). Pendidikan Agama Kristen dan Budi Pekerti Kelas X.',
      ],
    },
  },
  {
    id: 'k10-b4',
    kelas: 10,
    fase: 'E',
    semester: 1,
    bab: 4,
    kodeTp: '10.2.1',
    elemen: 'Manusia dan Nilai-Nilai Kristiani',
    subElemen: 'Hakikat Manusia',
    judul: 'Mengembangkan Rasio dan Kepekaan Hati Nurani',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Roma 12:2',
      teks: 'Janganlah kamu menjadi serupa dengan dunia ini, tetapi berubahlah oleh pembaharuan budimu, sehingga kamu dapat membedakan manakah kehendak Allah: apa yang baik, yang berkenan kepada Allah dan yang sempurna.',
    },
    laguRohani: 'KJ No. 363 — Bagi Yesus Kuserahkan',
    tp: 'Peserta didik memahami bahwa manusia diciptakan dengan rasio dan hati nurani yang harus terus diperbarui oleh Firman Tuhan agar mampu mengambil keputusan etis yang benar.',
    atpLangkah: [
      'Menjelaskan hubungan antara akal budi (rasio) dan hati nurani sebagai anugerah Allah.',
      'Menganalisis bahaya hati nurani yang tumpul dan rasio yang tidak tunduk pada kehendak Allah.',
      'Menerapkan prinsip Roma 12:2 dalam menyaring informasi digital, hoaks, dan dilema moral remaja.',
    ],
    p5: ['Bernalar Kritis', 'Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia'],
    kktp: {
      kriteria: [
        'Menjelaskan fungsi rasio dan hati nurani secara seimbang.',
        'Memberikan contoh penerapan pembaruan budi dalam penggunaan media sosial.',
        'Mengambil keputusan moral yang tepat dalam simulasi dilema etika pelajar.',
      ],
      rubrik: buatRubrikStandar('penggunaan rasio dan hati nurani'),
    },
    materi: {
      ringkasan:
        'Sebagai Imago Dei, manusia dianugerahi akal budi (rasio) untuk berpikir logis dan hati nurani sebagai kompas moral. Keduanya perlu diterangi Firman Tuhan agar tidak tersesat oleh relativisme zaman.',
      subtopik: [
        {
          judul: '1. Rasio Sebagai Anugerah Pencipta',
          isi: 'Iman Kristen tidak anti-ilmu pengetahuan. Amsal 1:7 menekankan bahwa takut akan Tuhan adalah permulaan pengetahuan. Rasio menolong kita memeriksa fakta, menghindari hoaks, dan berkarya kreatif.',
        },
        {
          judul: '2. Hati Nurani yang Peka dan Terlatih',
          isi: 'Hati nurani memberi teguran batin saat hendak berbuat curang atau menyakiti sesama. Jika terus diabaikan, hati nurani menjadi tumpul (1 Timotius 4:2). Firman Tuhan dan doa mempertajam kepekaan hati nurani.',
        },
      ],
      studiKasus:
        'Di grup kelas beredar tangkapan layar yang mempermalukan seorang siswa baru tanpa bukti jelas. Teman-teman ikut menyebarkannya. Bagaimana rasio kritis dan hati nurani Kristiani membimbing sikapmu?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa aktif menggunakan media sosial dan gawai dalam keseharian.',
      saranaPrasarana: 'Alkitab, Kartu Dilema Etis, Papan Tulis.',
      targetSiswa: 'Peserta didik kelas X.',
      modelPembelajaran: 'Inquiry Learning & Value Clarification Technique (VCT).',
      pemahamanBermakna:
        'Rasio yang cerdas tanpa hati nurani dapat melahirkan manipulasi, sedangkan hati nurani yang diterangi Firman Tuhan menuntun pada hikmat sejati.',
      pertanyaanPemantik: [
        'Mengapa orang pintar sekalipun masih bisa melakukan ketidakjujuran?',
        'Bagaimana cara melatih hati nurani agar tidak mati rasa terhadap penderitaan orang lain?',
      ],
      kegiatan: {
        pendahuluan: ['Doa, nyanyian pujian, apersepsi video berita hoaks viral.'],
        inti: [
          'Kajian teks Roma 12:1-2 dan Amsal 3:5-7.',
          'Permainan "Kompas Moral": siswa memilih posisi terhadap 4 kasus dilema etika remaja dan memberi argumen berbasis rasio & hati nurani.',
          'Merumuskan 5 Pedoman Etika Digital Pelajar Kristen.',
        ],
        penutup: ['Refleksi pribadi dan doa penutup.'],
      },
      asesmen: {
        diagnostik: 'Pertanyaan pemantik awal tentang literasi informasi.',
        formatif: 'Argumen siswa dalam simulasi Kompas Moral.',
        sumatif: 'Infografis/tulisan "Etika Berpikir Kritis dan Hati Nurani di Era Digital".',
      },
      pengayaanRemedial: 'Pengayaan: Kajian etika penggunaan AI secara jujur dalam tugas sekolah. Remedial: Peta konsep fungsi rasio vs hati nurani.',
      lkpd: {
        judul: 'LKPD Bab 4: Uji Kompas Moral & Pembaruan Budi',
        petunjuk: 'Analisis kasus dilema moral berikut berdasarkan Roma 12:2.',
        tugas: [
          'Bagaimana cara memverifikasi kebenaran berita sebelum meneruskannya?',
          'Tuliskan keputusan etis ketika melihat teman menyontek saat ulangan.',
        ],
      },
      glosarium: [
        { istilah: 'Imago Dei', arti: 'Citra atau gambar Allah dalam diri manusia.' },
        { istilah: 'Hati Nurani', arti: 'Kesadaran batin moral manusia untuk membedakan baik dan jahat.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2021). Pendidikan Agama Kristen dan Budi Pekerti Kelas X.'],
    },
  },
  {
    id: 'k10-b5',
    kelas: 10,
    fase: 'E',
    semester: 1,
    bab: 5,
    kodeTp: '10.2.2',
    elemen: 'Manusia dan Nilai-Nilai Kristiani',
    subElemen: 'Nilai-Nilai Kristiani',
    judul: 'Kasih, Kesetiaan, dan Keadilan dalam Keluarga dan Sekolah',
    alokasiJp: 9,
    ayatKunci: {
      ref: '1 Korintus 13:4-7',
      teks: 'Kasih itu sabar; kasih itu murah hati; ia tidak cemburu. Ia tidak memegahkan diri dan tidak sombong.',
    },
    laguRohani: 'NKB No. 184 — Engkau Milikku Abadi',
    tp: 'Peserta didik mampu menerapkan prinsip kasih (agape), kesetiaan, dan keadilan dalam membangun relasi yang sehat di lingkungan keluarga dan sekolah.',
    atpLangkah: [
      'Membedakan jenis kasih (agape, philia, storge, eros) dalam tradisi Kristiani.',
      'Menghubungkan kasih dengan kesetiaan dan keadilan agar tidak menjadi kasih yang permisif.',
      'Merancang tindakan nyata mempraktikkan kasih dan keadilan di rumah dan kelas.',
    ],
    p5: ['Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia', 'Bergotong Royong'],
    kktp: {
      kriteria: [
        'Menjelaskan ciri-ciri kasih agape menurut 1 Korintus 13:4-7.',
        'Memberikan contoh penerapan keadilan dan kesetiaan dalam persahabatan dan keluarga.',
        'Melakukan aksi nyata rekonsiliasi/pelayanan kasih bagi anggota keluarga atau teman.',
      ],
      rubrik: buatRubrikStandar('kasih, kesetiaan, dan keadilan'),
    },
    materi: {
      ringkasan:
        'Kasih Kristen (agape) adalah kasih yang tulus dan berkorban, tidak terpisahkan dari kesetiaan dalam komitmen dan keadilan yang menghormati hak setiap orang.',
      subtopik: [
        {
          judul: '1. Kasih Agape sebagai Fondasi Nilai Kristiani',
          isi: 'Kasih agape bukan sekadar perasaan emosional yang berubah-ubah, melainkan pilihan kehendak untuk mengupayakan kebaikan sesama tanpa pamrih.',
        },
        {
          judul: '2. Kesetiaan dan Keadilan di Sekolah & Rumah',
          isi: 'Kesetiaan tampak saat menepati janji, tidak mengkhianati kepercayaan teman, dan menghormati orang tua. Keadilan tampak dalam sikap anti-pilih kasih, tidak mem-bully teman yang berbeda, dan jujur dalam tugas kelompok.',
        },
      ],
      studiKasus:
        'Dalam tugas kelompok, satu anggota kelompok sama sekali tidak bekerja tetapi meminta namanya tetap dicantumkan agar adil atas dasar persahabatan. Bagaimana menerapkan kasih sekaligus keadilan secara benar?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa mengenal nilai tolong-menolong dalam lingkungan sekitar.',
      saranaPrasarana: 'Alkitab, Kartu Apresiasi, Lembar Kasus.',
      targetSiswa: 'Peserta didik kelas X.',
      modelPembelajaran: 'Cooperative Learning (Think-Pair-Share).',
      pemahamanBermakna: 'Kasih sejati selalu berjalan beriringan dengan kebenaran, kesetiaan, dan keadilan.',
      pertanyaanPemantik: [
        'Apakah menutupi kesalahan teman selalu berarti mengasihi?',
        'Bagaimana wujud kasih yang konkret kepada orang tua atau wali di rumah?',
      ],
      kegiatan: {
        pendahuluan: ['Doa, pujian, apersepsi makna kata "kasih" dari perspektif siswa.'],
        inti: [
          'Studi teks 1 Korintus 13:1-13 dan Mikha 6:8.',
          'Diskusi kelompok membedah studi kasus keadilan vs pilih kasih.',
          'Menulis "Surat Apresiasi & Kasih" untuk anggota keluarga di rumah.',
        ],
        penutup: ['Refleksi dan doa syafaat untuk keluarga serta persahabatan di kelas.'],
      },
      asesmen: {
        diagnostik: 'Tanya jawab pemahaman awal tentang jenis kasih.',
        formatif: 'Lembar hasil Think-Pair-Share 1 Korintus 13.',
        sumatif: 'Penilaian portofolio Surat Apresiasi & catatan refleksi tindak lanjut keluarga.',
      },
      pengayaanRemedial: 'Pengayaan: Kajian teladan Rut dan Naomi tentang kesetiaan. Remedial: Menyalin dan memaknai 5 sifat kasih di 1 Kor. 13.',
      lkpd: {
        judul: 'LKPD Bab 5: Mewujudkan Agape, Kesetiaan, dan Keadilan',
        petunjuk: 'Isilah tabel analisis penerapan nilai Kristiani di rumah dan sekolah.',
        tugas: [
          'Tuliskan 3 perilaku kasih menurut 1 Korintus 13:4-7 yang paling dibutuhkan di kelasmu saat ini.',
          'Rumuskan tindakan adil bagi teman yang kesulitan belajar di kelompokmu.',
        ],
      },
      glosarium: [
        { istilah: 'Agape', arti: 'Kasih Allah yang tulus, tanpa syarat, dan rela berkorban bagi kebaikan sesama.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2021). Pendidikan Agama Kristen dan Budi Pekerti Kelas X.'],
    },
  },
  {
    id: 'k10-b6',
    kelas: 10,
    fase: 'E',
    semester: 1,
    bab: 6,
    kodeTp: '10.3.1',
    elemen: 'Gereja dan Masyarakat Majemuk',
    subElemen: 'Tugas Panggilan Gereja',
    judul: 'Keluarga sebagai Pendidik Pertama dan Utama',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Ulangan 6:6-7',
      teks: 'Apa yang kuperintahkan kepadamu pada hari ini haruslah engkau perhatikan, haruslah engkau mengajarkannya berulang-ulang kepada anak-anakmu.',
    },
    laguRohani: 'KJ No. 318 — Berbahagia Tiap Rumah Tangga',
    tp: 'Peserta didik memahami peran keluarga dan orang tua sebagai pendidik pertama dan utama dalam iman dan karakter, serta menunjukkan sikap hormat dan kolaboratif di rumah.',
    atpLangkah: [
      'Menjelaskan makna keluarga sebagai gereja mini (ecclesia domestica) dan pusat pendidikan iman pertama.',
      'Menggali landasan Alkitab Ulangan 6:4-9 dan Efesus 6:1-4 tentang relasi anak dan orang tua.',
      'Menganalisis tantangan komunikasi keluarga di era digital serta merancang strategi jembatan komunikasi.',
    ],
    p5: ['Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia', 'Bergotong Royong'],
    kktp: {
      kriteria: [
        'Menjelaskan alasan keluarga disebut pendidik pertama dan utama menurut Alkitab.',
        'Mengidentifikasi tanggung jawab timbal balik antara orang tua dan anak (Efesus 6:1-4).',
        'Mempraktikkan komunikasi hangat dengan orang tua/wali melalui proyek dialog keluarga.',
      ],
      rubrik: buatRubrikStandar('peran keluarga sebagai pendidik utama'),
    },
    materi: {
      ringkasan:
        'Sebelum anak mengenal sekolah dan guru, keluarga adalah tempat pertama nilai iman, bahasa kasih, disiplin, dan pengharapan ditanamkan secara berulang dalam kehidupan sehari-hari.',
      subtopik: [
        {
          judul: '1. Mandat Pendidikan Iman dalam Keluarga (Ulangan 6:4-9)',
          isi: 'Pendidikan iman bukan hanya tugas pendeta atau guru agama, melainkan mandat bagi keluarga untuk membicarakan firman Tuhan saat duduk di rumah, dalam perjalanan, saat berbaring, dan bangun.',
        },
        {
          judul: '2. Relasi Sehat Orang Tua dan Remaja (Efesus 6:1-4)',
          isi: 'Anak dipanggil menghormati dan menaati orang tua dalam Tuhan, sementara orang tua dipanggil mendidik dengan kasih tanpa membangkitkan amarah.',
        },
      ],
      studiKasus:
        'Kesibukan kerja orang tua dan keasyikan remaja bermain gim sering membuat suasana makan malam di rumah menjadi hening tanpa percakapan. Langkah kecil apa yang bisa dimulai oleh siswa kelas X untuk menghidupkan kehangatan keluarga?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa memahami peran anggota keluarga inti maupun keluarga besar.',
      saranaPrasarana: 'Alkitab, Kartu Dialog Keluarga, Proyektor.',
      targetSiswa: 'Peserta didik kelas X.',
      modelPembelajaran: 'Project Based Learning (PjBL) Mini.',
      pemahamanBermakna: 'Keluarga yang berakar pada firman Tuhan menjadi benteng karakter bagi remaja di tengah derasnya arus zaman.',
      pertanyaanPemantik: [
        'Nilai kebaikan apa yang pertama kali kamu pelajari dari orang tua atau walimu?',
        'Apa kendala terbesar saat kamu ingin curhat atau berdiskusi dengan orang tua?',
      ],
      kegiatan: {
        pendahuluan: ['Doa, pujian "Berbahagia Tiap Rumah Tangga", refleksi singkat tentang rumah.'],
        inti: [
          'Membaca dan menafsirkan Ulangan 6:4-9 dan Efesus 6:1-4.',
          'Diskusi kelompok: Merancang "Waktu Kualitas Keluarga Tanpa Gawai" selama 30 menit.',
          'Presentasi ide kreatif menjaga mezbah doa/dialog keluarga.',
        ],
        penutup: ['Penugasan proyek wawancara santai dengan orang tua di rumah, lalu doa penutup.'],
      },
      asesmen: {
        diagnostik: 'Survei singkat pola komunikasi siswa bersama keluarga.',
        formatif: 'Lembar hasil analisis Efesus 6:1-4.',
        sumatif: 'Laporan singkat hasil "Dialog Keluarga & Doa Bersama di Rumah".',
      },
      pengayaanRemedial: 'Pengayaan: Mengkaji peran Eunike dan Lois dalam iman Timotius (2 Tim. 1:5). Remedial: Merangkum 4 bentuk sikap hormat pada orang tua.',
      lkpd: {
        judul: 'LKPD Bab 6: Proyek Dialog Hangat Bersama Keluarga',
        petunjuk: 'Lakukan percakapan hangat bersama orang tua/wali selama 15-20 menit di rumah.',
        tugas: [
          'Tanyakan kepada orang tua: nilai iman apa yang paling mereka harapkan tumbuh dalam dirimu?',
          'Tuliskan hal yang kamu syukuri dari perjuangan orang tuamu dan doakan mereka.',
        ],
      },
      glosarium: [
        { istilah: 'Ecclesia Domestica', arti: 'Keluarga sebagai persekutuan gereja terkecil di dalam rumah tangga.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2021). Pendidikan Agama Kristen dan Budi Pekerti Kelas X.'],
    },
  },
  {
    id: 'k10-b7',
    kelas: 10,
    fase: 'E',
    semester: 2,
    bab: 7,
    kodeTp: '10.3.2',
    elemen: 'Gereja dan Masyarakat Majemuk',
    subElemen: 'Tugas Panggilan Gereja',
    judul: 'Roh Kudus Membarui Hidup Orang Percaya dan Keluarga',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Galatia 5:22-23',
      teks: 'Tetapi buah Roh ialah: kasih, sukacita, damai sejahtera, kesabaran, kemurahan, kebaikan, kesetiaan, kelemahlembutan, penguasaan diri.',
    },
    laguRohani: 'PKJ No. 98 — Ya Roh Kudus, Baharuilah',
    tp: 'Peserta didik memahami karya Roh Kudus yang membarui kehidupan orang percaya, gereja, dan memulihkan relasi keluarga melalui buah-buah Roh.',
    atpLangkah: [
      'Menjelaskan peran Roh Kudus sebagai Penolong (Parakletos) dan Pembaru hidup orang percaya.',
      'Membandingkan perbuatan daging dengan buah Roh menurut Galatia 5:16-26.',
      'Menganalisis bagaimana buah Roh memulihkan konflik dan luka batin dalam keluarga maupun gereja.',
    ],
    p5: ['Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia', 'Mandiri'],
    kktp: {
      kriteria: [
        'Menyebutkan peran Roh Kudus menurut Yohanes 14:26 dan Kisah Para Rasul 2.',
        'Menjelaskan 9 aspek buah Roh dan penerapannya dalam konflik keluarga/pertemanan.',
        'Menyusun refleksi pembaruan sikap pribadi bersama pertolongan Roh Kudus.',
      ],
      rubrik: buatRubrikStandar('karya Roh Kudus yang membarui hidup'),
    },
    materi: {
      ringkasan:
        'Perubahan karakter tidak cukup hanya mengandalkan tekad manusiawi. Roh Kudus bekerja dari dalam hati untuk mengubahkan sifat egois menjadi sembilan buah Roh yang memulihkan keluarga dan komunitas.',
      subtopik: [
        {
          judul: '1. Roh Kudus sang Parakletos (Penghibur & Pembaru)',
          isi: 'Yesus menjanjikan Roh Kudus yang tinggal menyertai, mengajar, dan menginsafkan manusia akan kebenaran sehingga lahir hidup baru.',
        },
        {
          judul: '2. Buah Roh dalam Pemulihan Keluarga (Galatia 5:22-23)',
          isi: 'Di tengah kesalahpahaman antargenerasi, buah Roh seperti kesabaran, kelemahlembutan, dan penguasaan diri menjadi obat pemulih yang meruntuhkan tembok keegoisan.',
        },
      ],
      studiKasus:
        'Kakak beradik sering bertengkar memperebutkan fasilitas di rumah hingga saling mendiamkan selama berminggu-minggu. Buah Roh mana yang paling dibutuhkan untuk memulihkan suasana rumah mereka?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa mengenal pribadi Allah Tritunggal.',
      saranaPrasarana: 'Alkitab, Kartu Buah Roh, Spidol Warna.',
      targetSiswa: 'Peserta didik kelas X.',
      modelPembelajaran: 'Cooperative Learning & Gallery Walk.',
      pemahamanBermakna:
        'Hidup yang dipimpin Roh Kudus ditandai bukan sekadar oleh emosi rohani sesaat, melainkan oleh tumbuhnya buah Roh dalam karakter sehari-hari.',
      pertanyaanPemantik: [
        'Mengapa kita sering gagal berubah hanya dengan niat diri sendiri tanpa pertolongan Tuhan?',
        'Buah Roh mana yang paling sulit dipraktikkan saat sedang marah?',
      ],
      kegiatan: {
        pendahuluan: ['Pujian "Ya Roh Kudus, Baharuilah", doa pembuka, apersepsi pohon dan buahnya.'],
        inti: [
          'Kajian Galatia 5:16-26 dan Yehezkiel 36:26.',
          'Gallery Walk: Tiap kelompok membuat poster kreatif 2-3 Buah Roh beserta contoh konkret pemulihan di keluarga dan sekolah.',
          'Presentasi keliling dan tanya jawab.',
        ],
        penutup: ['Doa penyerahan diri agar dipimpin Roh Kudus.'],
      },
      asesmen: {
        diagnostik: 'Tanya jawab pemahaman peran Roh Kudus.',
        formatif: 'Penilaian poster Gallery Walk dan keaktifan tanya jawab.',
        sumatif: 'Uji pemahaman tertulis dan jurnal refleksi penguasaan diri.',
      },
      pengayaanRemedial: 'Pengayaan: Studi peristiwa Pentakosta (Kis. 2) dan dampaknya bagi keberanian murid. Remedial: Menghafal dan memberi contoh 9 Buah Roh.',
      lkpd: {
        judul: 'LKPD Bab 7: Pohon Buah Roh dalam Keluargaku',
        petunjuk: 'Lengkapi analisis buah Roh berikut.',
        tugas: [
          'Bandingkan 3 ciri "keinginan daging" vs 3 "buah Roh" di lingkungan sekolah.',
          'Pilih 1 buah Roh yang paling kamu rindukan bertumbuh minggu ini dan tuliskan doamu.',
        ],
      },
      glosarium: [
        { istilah: 'Parakletos', arti: 'Kata Yunani untuk Roh Kudus yang berarti Penolong, Penghibur, atau Pendamping.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2021). Pendidikan Agama Kristen dan Budi Pekerti Kelas X.'],
    },
  },
  {
    id: 'k10-b8',
    kelas: 10,
    fase: 'E',
    semester: 2,
    bab: 8,
    kodeTp: '10.3.3',
    elemen: 'Gereja dan Masyarakat Majemuk',
    subElemen: 'Masyarakat Majemuk',
    judul: 'Membangun Sikap Toleran dan Solidaritas di Masyarakat Majemuk',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Lukas 10:33-37',
      teks: 'Lalu datang seorang Samaria, yang sedang dalam perjalanan, ke tempat itu; dan ketika ia melihat orang itu, tergeraklah hatinya oleh belas kasihan.',
    },
    laguRohani: 'KJ No. 249 — Serikat Persaudaraan',
    tp: 'Peserta didik memahami realitas kemajemukan bangsa Indonesia serta mengembangkan sikap toleran, inklusif, dan solidaritas tanpa memandang perbedaan agama, suku, maupun budaya.',
    atpLangkah: [
      'Mengidentifikasi keragaman suku, budaya, dan agama di lingkungan sekolah dan Indonesia sebagai anugerah Tuhan.',
      'Menafsirkan perumpamaan Orang Samaria yang Murah Hati (Lukas 10:25-37) tentang makna sesama melampaui sekat identitas.',
      'Membedakan toleransi sejati dengan sinkretisme maupun sikap eksklusif yang merendahkan orang lain.',
      'Merancang kolaborasi lintas teman berbeda latar belakang di sekolah.',
    ],
    p5: ['Berkebinekaan Global', 'Bergotong Royong', 'Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia'],
    kktp: {
      kriteria: [
        'Menjelaskan dasar alkitabiah sikap toleransi dan mengasihi sesama tanpa diskriminasi.',
        'Menganalisis bentuk-bentuk intoleransi/prasangka di kalangan remaja serta pencegahannya.',
        'Menunjukkan sikap terbuka dan hormat dalam berinteraksi dengan teman berbeda keyakinan.',
      ],
      rubrik: buatRubrikStandar('sikap toleransi dan solidaritas dalam kemajemukan'),
    },
    materi: {
      ringkasan:
        'Indonesia adalah bangsa majemuk yang dikaruniakan Allah. Iman Kristen memanggil kita teguh dalam keyakinan kepada Kristus sekaligus terbuka, ramah, dan adil berbuat baik kepada semua orang.',
      subtopik: [
        {
          judul: '1. Belajar dari Orang Samaria yang Murah Hati',
          isi: 'Yesus meruntuhkan tembok prasangka etnis dan agama antara Yahudi dan Samaria. "Sesama manusia" adalah siapa pun yang membutuhkan kasih kita tanpa syarat identitas.',
        },
        {
          judul: '2. Toleransi Aktif di Sekolah & Dunia Maya',
          isi: 'Toleransi bukan berarti mencampuradukkan keyakinan (sinkretisme) atau sekadar acuh tak acuh, melainkan menghormati hak beribadah orang lain, menolak ujaran kebencian SARA, dan bergotong royong untuk kebaikan bersama.',
        },
      ],
      studiKasus:
        'Di media sosial sekolah muncul komentar yang mengejek logat bahasa daerah dan cara berpakaian teman dari daerah lain. Sebagai pelajar Kristen, langkah bijak apa yang harus diambil?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa hidup di lingkungan masyarakat Indonesia yang beragam suku dan agama.',
      saranaPrasarana: 'Alkitab, Peta Keberagaman Indonesia, Kertas Plano.',
      targetSiswa: 'Peserta didik kelas X.',
      modelPembelajaran: 'Problem Based Learning (PBL).',
      pemahamanBermakna:
        'Keberagaman adalah lukisan keindahan karya Sang Pencipta; mengasihi sesama berarti merangkul perbedaan dengan hormat.',
      pertanyaanPemantik: [
        'Mengapa prasangka terhadap orang yang berbeda suku atau agama sering muncul di kalangan remaja?',
        'Apakah berteman akrab dengan pemeluk agama lain mengurangi iman Kristen kita?',
      ],
      kegiatan: {
        pendahuluan: ['Pujian "Serikat Persaudaraan", doa syafaat untuk bangsa Indonesia, ice breaking keragaman budaya.'],
        inti: [
          'Membaca dan membedah Lukas 10:25-37 dan Roma 12:18.',
          'Diskusi kelompok: Mengidentifikasi tantangan toleransi di kelas/medsos & merumuskan Deklarasi Persahabatan Lintas Perbedaan.',
        ],
        penutup: ['Refleksi sikap dan doa penutup.'],
      },
      asesmen: {
        diagnostik: 'Tanya jawab pengalaman berteman lintas suku/agama.',
        formatif: 'Observasi diskusi kelompok dan isi deklarasi toleransi.',
        sumatif: 'Esai analisis perumpamaan Orang Samaria dalam konteks Indonesia masa kini.',
      },
      pengayaanRemedial: 'Pengayaan: Mengulas kisah Yesus dan perempuan Samaria (Yohanes 4). Remedial: Merangkum 4 contoh toleransi aktif di sekolah.',
      lkpd: {
        judul: 'LKPD Bab 8: Menjadi Sesama di Tengah Kemajemukan',
        petunjuk: 'Kerjakan analisis berdasarkan Lukas 10:25-37.',
        tugas: [
          'Mengapa imam dan orang Lewi dalam kisah itu gagal menjadi sesama?',
          'Tuliskan 3 tindakan toleransi nyata yang dapat kamu lakukan di sekolah minggu ini.',
        ],
      },
      glosarium: [
        { istilah: 'Pluralitas', arti: 'Keadaan masyarakat yang majemuk atau beragam latar belakang.' },
        { istilah: 'Toleransi Aktif', arti: 'Sikap saling menghormati disertai kerja sama demi kebaikan bersama.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2021). Pendidikan Agama Kristen dan Budi Pekerti Kelas X.'],
    },
  },
  {
    id: 'k10-b9',
    kelas: 10,
    fase: 'E',
    semester: 2,
    bab: 9,
    kodeTp: '10.2.3',
    elemen: 'Manusia dan Nilai-Nilai Kristiani',
    subElemen: 'Nilai-Nilai Kristiani',
    judul: 'Menjadi Pembawa Keadilan dan Anti-Perundungan di Sekolah',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Amos 5:24',
      teks: 'Tetapi biarlah keadilan bergulung-gulung seperti air dan kebenaran seperti sungai yang selalu mengalir.',
    },
    laguRohani: 'KJ No. 424 — Yesus Menginginkan Daku',
    tp: 'Peserta didik memahami keadilan sebagai karakter Allah dan menerapkannya untuk mencegah serta melawan perundungan (bullying) di lingkungan sekolah dan dunia digital.',
    atpLangkah: [
      'Menjelaskan konsep keadilan Allah menurut Amos 5:21-24 dan Amsal 31:8-9.',
      'Mengidentifikasi jenis-jenis perundungan (fisik, verbal, relasional, siber) dan dampaknya.',
      'Merancang kampanye kelas ramah anak dan anti-perundungan berbasis kasih Kristus.',
    ],
    p5: ['Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia', 'Bergotong Royong', 'Kreatif'],
    kktp: {
      kriteria: [
        'Menjelaskan makna suara kenabian dalam memperjuangkan keadilan bagi yang lemah.',
        'Mengenali tanda-tanda perundungan langsung maupun cyberbullying.',
        'Menghasilkan karya kampanye anti-bullying yang edukatif.',
      ],
      rubrik: buatRubrikStandar('keadilan dan sikap anti-perundungan'),
    },
    materi: {
      ringkasan:
        'Ibadah yang sejati di mata Tuhan tidak terpisah dari perlakuan adil terhadap sesama. Sekolah harus menjadi ruang aman di mana setiap siswa dihargai sebagai ciptaan Allah yang mulia.',
      subtopik: [
        {
          judul: '1. Ibadah dan Keadilan (Amos 5:21-24)',
          isi: 'Tuhan menolak ibadah yang megah namun membiarkan ketidakadilan dan penindasan. Membela teman yang dikucilkan adalah bagian dari ibadah yang berkenan kepada Tuhan.',
        },
        {
          judul: '2. Melawan Perundungan dengan Keberanian Kasih',
          isi: 'Diam saat melihat teman ditindas (bystander) ikut melanggengkan ketidakadilan. Pelajar Kristen dipanggil berani melapor, merangkul korban, dan menghentikan ejekan verbal maupun siber.',
        },
      ],
      studiKasus:
        'Seorang siswa baru sering dijadikan bahan tertawaan karena penampilannya yang sederhana dan gugup saat presentasi. Banyak teman tertawa menganggapnya sekadar bercanda. Bagaimana membedakan bercanda dengan perundungan?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa mengenal tata tertib sekolah tentang saling menghormati.',
      saranaPrasarana: 'Alkitab, Kertas Karton/Canva, Video Edukasi Anti-Bullying.',
      targetSiswa: 'Peserta didik kelas X.',
      modelPembelajaran: 'Project Based Learning (PjBL).',
      pemahamanBermakna: 'Menegakkan keadilan berarti berani membela martabat sesama yang lemah dan menolak budaya perundungan.',
      pertanyaanPemantik: [
        'Kapan sebuah candaan berubah menjadi luka bagi orang lain?',
        'Apa yang harus dilakukan jika kamu menyaksikan teman di-bully di kelas atau di grup chat?',
      ],
      kegiatan: {
        pendahuluan: ['Doa, pujian "Yesus Menginginkan Daku", apersepsi dampak kata-kata.'],
        inti: [
          'Pendalaman teks Amos 5:21-24 dan Amsal 31:8-9.',
          'Kelompok merancang proyek poster atau video pendek 1 menit bertema "Sekolah Aman, Kasih Kristus Nyata".',
          'Presentasi rencana aksi duta anti-perundungan kelas.',
        ],
        penutup: ['Komitmen bersama menjaga lisan dan jempol di medsos, ditutup doa.'],
      },
      asesmen: {
        diagnostik: 'Kuis identifikasi perilaku candaan vs perundungan.',
        formatif: 'Draf pesan kampanye dan diskusi Amos 5:24.',
        sumatif: 'Penilaian produk poster/video kampanye anti-perundungan.',
      },
      pengayaanRemedial: 'Pengayaan: Analisis peran Ester dalam membela kaumnya. Remedial: Menyusun 5 langkah pertolongan pertama saat melihat perundungan.',
      lkpd: {
        judul: 'LKPD Bab 9: Duta Keadilan & Sekolah Tanpa Perundungan',
        petunjuk: 'Rancanglah pesan anti-perundungan bersama kelompokmu.',
        tugas: [
          'Sebutkan 4 bentuk perundungan yang sering dianggap remeh oleh remaja.',
          'Buat slogan rohani anti-perundungan yang terinspirasi dari Amsal 31:8-9.',
        ],
      },
      glosarium: [
        { istilah: 'Cyberbullying', arti: 'Perundungan yang dilakukan menggunakan perangkat digital atau media sosial.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2021). Pendidikan Agama Kristen dan Budi Pekerti Kelas X.'],
    },
  },
  {
    id: 'k10-b10',
    kelas: 10,
    fase: 'E',
    semester: 2,
    bab: 10,
    kodeTp: '10.4.1',
    elemen: 'Alam dan Lingkungan Hidup',
    subElemen: 'Alam Ciptaan Allah',
    judul: 'Alam sebagai Ciptaan Allah yang Baik dan Mulia',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Kejadian 1:31',
      teks: 'Maka Allah melihat segala yang dijadikan-Nya itu, sungguh amat baik.',
    },
    laguRohani: 'KJ No. 64 — Bila Kulihat Bintang Gemerlapan',
    tp: 'Peserta didik memahami konsep teologis bahwa alam semesta adalah ciptaan Allah yang amat baik dan manusia dipanggil menjadi penatalayan (steward), bukan perusak.',
    atpLangkah: [
      'Menjelaskan makna Kejadian 1:26-31 dan Mazmur 8 tentang mandat budaya manusia terhadap alam.',
      'Meluruskan salah tafsir kata "menaklukkan bumi" dari sikap eksploitatif menjadi sikap merawat.',
      'Menunjukkan rasa kagum dan syukur atas keindahan serta keteraturan ciptaan Allah.',
    ],
    p5: ['Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia', 'Bernalar Kritis'],
    kktp: {
      kriteria: [
        'Menjelaskan arti "amat baik" dalam Kejadian 1:31 serta relasi harmonis Tuhan-manusia-alam.',
        'Membedakan sikap eksploitasi alam dengan penatalayanan (stewardship).',
        'Menyusun doa syukur atau puisi pujian atas keagungan Allah Pencipta alam.',
      ],
      rubrik: buatRubrikStandar('pemahaman teologis alam sebagai ciptaan Allah'),
    },
    materi: {
      ringkasan:
        'Alam semesta bukan benda mati tanpa nilai, melainkan karya agung Allah yang menyaksikan kemuliaan-Nya (Mazmur 19:2). Mandat menaklukkan bumi dalam Kejadian 1:28 & 2:15 berarti mengelola dan memelihara (abad & shamar) seperti seorang penjaga taman yang bertanggung jawab.',
      subtopik: [
        {
          judul: '1. Makna "Sungguh Amat Baik"',
          isi: 'Seluruh ekosistem saling terhubung dalam keseimbangan yang dirancang Allah. Manusia adalah bagian dari ciptaan yang diberi kepercayaan istimewa untuk menjaga harmoni itu.',
        },
        {
          judul: '2. Mandat "Mengusahakan dan Memelihara" (Kejadian 2:15)',
          isi: 'Dalam bahasa Ibrani, "mengusahakan" (abad) dan "memelihara" (shamar) bermakna melayani dan melindungi bumi agar tetap lestari bagi generasi mendatang.',
        },
      ],
      studiKasus:
        'Sebagian orang beranggapan bahwa manusia bebas membabat hutan dan membuang limbah ke sungai karena Alkitab berkata manusia berkuasa atas bumi. Bagaimana meluruskan pandangan tersebut berdasarkan Kejadian 2:15?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa mengenal kisah penciptaan dalam Kejadian 1–2.',
      saranaPrasarana: 'Alkitab, Lingkungan Taman Sekolah, Foto Keindahan & Kerusakan Alam.',
      targetSiswa: 'Peserta didik kelas X.',
      modelPembelajaran: 'Outdoor Discovery Learning.',
      pemahamanBermakna:
        'Merusak alam berarti tidak menghormati Sang Pencipta; merawat alam adalah wujud ibadah dan syukur.',
      pertanyaanPemantik: [
        'Apa keindahan alam di daerahmu yang paling membuatmu takjub pada Tuhan?',
        'Mengapa manusia disebut penatalayan (pengurus) alam, bukan pemilik mutlak?',
      ],
      kegiatan: {
        pendahuluan: ['Pujian "Bila Kulihat Bintang Gemerlapan", doa syukur di halaman/kelas.'],
        inti: [
          'Observasi alam sekitar sekolah selama 10 menit (mengamati tumbuhan, udara, kebersihan).',
          'Kajian teks Kejadian 1:26-31, Kejadian 2:15, dan Mazmur 104.',
          'Diskusi kelompok meluruskan konsep penatalayanan vs eksploitasi.',
        ],
        penutup: ['Menulis Mazmur syukur pribadi atas ciptaan Tuhan, doa penutup.'],
      },
      asesmen: {
        diagnostik: 'Tanya jawab kesan siswa saat mengamati alam sekitar.',
        formatif: 'Lembar hasil kajian Kejadian 2:15.',
        sumatif: 'Penilaian karya Mazmur Syukur Modern & tes uraian teologi ciptaan.',
      },
      pengayaanRemedial: 'Pengayaan: Mengkaji Mazmur 104 secara lengkap tentang ketergantungan makhluk pada Allah. Remedial: Merangkum arti shamar dan abad.',
      lkpd: {
        judul: 'LKPD Bab 10: Mengagumi & Menjaga Taman Ciptaan Allah',
        petunjuk: 'Amati ciptaan Tuhan di sekitar sekolah dan jawab pertanyaan berikut.',
        tugas: [
          'Catat 5 tanda kebaikan Tuhan dalam ekosistem sekitar sekolah.',
          'Jelaskan arti "mengusahakan dan memelihara" dalam Kejadian 2:15 dengan bahasamu sendiri.',
        ],
      },
      glosarium: [
        { istilah: 'Penatalayanan (Stewardship)', arti: 'Tanggung jawab mengelola dan merawat milik Allah dengan setia.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2021). Pendidikan Agama Kristen dan Budi Pekerti Kelas X.'],
    },
  },
  {
    id: 'k10-b11',
    kelas: 10,
    fase: 'E',
    semester: 2,
    bab: 11,
    kodeTp: '10.4.2',
    elemen: 'Alam dan Lingkungan Hidup',
    subElemen: 'Tanggung Jawab Manusia terhadap Alam',
    judul: 'Tanggung Jawab Pelajar Kristen dalam Mengatasi Masalah Lingkungan',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Mazmur 24:1',
      teks: 'Tuhanlah yang empunya bumi serta segala isinya, dan dunia serta yang diam di dalamnya.',
    },
    laguRohani: 'KJ No. 337 — Betapa Kita Tidak Bersyukur',
    tp: 'Peserta didik mengidentifikasi penyebab kerusakan lingkungan di sekitar dan merumuskan solusi tanggung jawab iman melalui gaya hidup ramah lingkungan.',
    atpLangkah: [
      'Menganalisis masalah lingkungan lokal (sampah plastik, pemborosan energi/air, polusi) akibat keserakahan manusia.',
      'Menghubungkan gaya hidup hemat dan tidak konsumtif dengan iman Kristen.',
      'Merencanakan aksi pengurangan sampah plastik dan penghematan energi di kelas/rumah.',
    ],
    p5: ['Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia', 'Bernalar Kritis', 'Mandiri'],
    kktp: {
      kriteria: [
        'Mengidentifikasi minimal 3 persoalan lingkungan di sekolah/rumah beserta akarnya.',
        'Menjelaskan hubungan keserakahan manusia dengan kerusakan ekologi.',
        'Mempraktikkan kebiasaan bawa tumbler/kotak makan dan memilah sampah.',
      ],
      rubrik: buatRubrikStandar('tanggung jawab menjaga lingkungan hidup'),
    },
    materi: {
      ringkasan:
        'Kerusakan lingkungan berawal dari hati manusia yang serakah dan gaya hidup boros. Pelajar Kristen dipanggil mempraktikkan pertobatan ekologis melalui kebiasaan sederhana: mengurangi plastik sekali pakai, hemat air dan listrik, serta menjaga kebersihan kelas.',
      subtopik: [
        {
          judul: '1. Akar Krisis Lingkungan: Dosa Keserakahan',
          isi: 'Roma 8:22 menggambarkan seluruh makhluk turut mengeluh akibat kerusakan yang ditimbulkan manusia. Konsumerisme berlebihan menghasilkan gunungan sampah dan pemanasan global.',
        },
        {
          judul: '2. Gaya Hidup Hijau Pelajar Kristen',
          isi: 'Prinsip 3R (Reduce, Reuse, Recycle), membawa botol minum isi ulang, mematikan lampu/AC ruang kelas saat kosong, dan tidak membuang makanan adalah bentuk kasih kepada sesama dan bumi.',
        },
      ],
      studiKasus:
        'Setiap selesai jam istirahat, bak sampah kelas penuh dengan gelas plastik sekali pakai dan sisa makanan yang tidak habis. Bagaimana kelasmu dapat memulai gerakan perubahan nyata?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa mengenal konsep dasar 3R dan kebersihan lingkungan.',
      saranaPrasarana: 'Alkitab, Audit Sampah Kelas Sederhana, Proyektor.',
      targetSiswa: 'Peserta didik kelas X.',
      modelPembelajaran: 'Problem Based Learning (PBL).',
      pemahamanBermakna:
        'Pertobatan sejati mencakup perubahan gaya hidup sehari-hari agar tidak membebani bumi ciptaan Tuhan.',
      pertanyaanPemantik: [
        'Berapa banyak sampah plastik yang kamu hasilkan dalam sehari?',
        'Mengapa membuang-buang makanan berkaitan erat dengan tanggung jawab iman?',
      ],
      kegiatan: {
        pendahuluan: ['Pujian "Betapa Kita Tidak Bersyukur", doa pembuka.'],
        inti: [
          'Audit mini: Mengamati kondisi kebersihan dan penggunaan listrik/air di lingkungan kelas.',
          'Pendalaman Roma 8:19-22 dan Mazmur 24:1.',
          'Menyusun "Piagam Kelas Hijau" dan target pengurangan plastik selama 2 minggu.',
        ],
        penutup: ['Komitmen membawa tumbler dan doa penutup.'],
      },
      asesmen: {
        diagnostik: 'Cek kebiasaan harian siswa membawa botol minum/kotak bekal.',
        formatif: 'Hasil audit masalah lingkungan kelas.',
        sumatif: 'Jurnal aksi ramah lingkungan selama 2 minggu dan tes pemahaman.',
      },
      pengayaanRemedial: 'Pengayaan: Membuat kalkulasi jejak sampah pribadi. Remedial: Daftar 5 kebiasaan hemat energi.',
      lkpd: {
        judul: 'LKPD Bab 11: Audit Ekologi Diri & Kelas',
        petunjuk: 'Amati kebiasaan konsumsimu selama 3 hari terakhir.',
        tugas: [
          'Catat jenis sampah plastik terbanyak yang kamu pakai dan alternatif penggantinya.',
          'Rumuskan 3 aturan bersama untuk penghematan energi di ruang kelas.',
        ],
      },
      glosarium: [
        { istilah: 'Pertobatan Ekologis', arti: 'Perubahan cara pandang dan perilaku dari merusak menjadi merawat alam.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2021). Pendidikan Agama Kristen dan Budi Pekerti Kelas X.'],
    },
  },
  {
    id: 'k10-b12',
    kelas: 10,
    fase: 'E',
    semester: 2,
    bab: 12,
    kodeTp: '10.4.3',
    elemen: 'Alam dan Lingkungan Hidup',
    subElemen: 'Tanggung Jawab Manusia terhadap Alam',
    judul: 'Aksi Nyata Pelestarian Alam di Sekolah dan Komunitas',
    alokasiJp: 9,
    ayatKunci: {
      ref: 'Yakobus 2:17',
      teks: 'Demikian juga halnya dengan iman: Jika iman itu tidak disertai perbuatan, maka iman itu pada hakekatnya adalah mati.',
    },
    laguRohani: 'PKJ No. 185 — Tuhan Mengutus Kita',
    tp: 'Peserta didik merancang dan melaksanakan proyek nyata pelestarian alam secara kolaboratif di lingkungan sekolah/gereja sebagai wujud iman yang hidup.',
    atpLangkah: [
      'Menghubungkan iman dan perbuatan (Yakobus 2:14-17) dalam konteks aksi pelestarian alam.',
      'Merancang proyek ekologi terpadu (penghijauan kelas, kompos, atau daur ulang kreatif).',
      'Melaksanakan, mendokumentasikan, dan merefleksikan dampak proyek lingkungan.',
    ],
    p5: ['Bergotong Royong', 'Kreatif', 'Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia'],
    kktp: {
      kriteria: [
        'Menyusun proposal mini proyek lingkungan dengan tujuan dan langkah kerja jelas.',
        'Bekerja sama aktif dalam tim menyelesaikan aksi pelestarian alam.',
        'Menyajikan laporan dokumentasi dan refleksi teologis hasil proyek.',
      ],
      rubrik: buatRubrikStandar('aksi nyata pelestarian lingkungan hidup'),
    },
    materi: {
      ringkasan:
        'Pengetahuan teologi tentang lingkungan hidup harus berpuncak pada tindakan nyata. Melalui proyek kolaboratif di akhir kelas X, siswa membuktikan bahwa iman Kristen hidup dan membawa pembaruan bagi lingkungan sekitar.',
      subtopik: [
        {
          judul: '1. Iman yang Bekerja Bagi Keutuhan Ciptaan',
          isi: 'Iman tanpa aksi nyata adalah sia-sia (Yakobus 2:17). Menanam satu pohon, mengolah sampah menjadi karya guna, atau membersihkan selokan lingkungan adalah kesaksian nyata kasih Kristus.',
        },
        {
          judul: '2. Kolaborasi Lintas Komunitas',
          isi: 'Merawat bumi adalah panggilan bersama seluruh warga sekolah tanpa membedakan latar belakang suku maupun agama.',
        },
      ],
      studiKasus:
        'Area taman depan kelas X tampak gersang dan penuh botol plastik bekas. Bagaimana merancang aksi setengah hari yang berdampak jangka panjang dan melibatkan seluruh teman sekelas?',
    },
    modulAjar: {
      kompetensiAwal: 'Siswa telah melakukan audit ekologi pada Bab 11.',
      saranaPrasarana: 'Bibit tanaman/pot daur ulang, alat kebersihan, kamera HP untuk dokumentasi.',
      targetSiswa: 'Peserta didik kelas X.',
      modelPembelajaran: 'Project Based Learning (PjBL) — Puncak Semester.',
      pemahamanBermakna: 'Langkah kecil yang dikerjakan bersama dengan kasih akan membawa pembaruan nyata bagi kelestarian ciptaan Allah.',
      pertanyaanPemantik: [
        'Proyek kecil apa yang paling realistis dan berdampak jangka panjang bagi sekolah kita?',
        'Bagaimana memastikan tanaman atau program bersih kelas tetap berjalan setelah penilaian selesai?',
      ],
      kegiatan: {
        pendahuluan: ['Pujian "Tuhan Mengutus Kita", doa pengutusan proyek.'],
        inti: [
          'Pembentukan kelompok proyek (Taman Kelas / Daur Ulang Kreatif / Eco-Brick / Komposter Mini).',
          'Eksekusi aksi nyata di lingkungan sekolah dan dokumentasi sebelum-sesudah.',
          'Presentasi hasil proyek dan refleksi iman di kelas.',
        ],
        penutup: ['Ucapan syukur akhir tahun ajaran kelas X dan doa berkat.'],
      },
      asesmen: {
        diagnostik: 'Kesiapan alat dan rencana kerja tim.',
        formatif: 'Observasi gotong royong saat pelaksanaan proyek.',
        sumatif: 'Penilaian produk proyek pelestarian alam + laporan refleksi Yakobus 2:17.',
      },
      pengayaanRemedial: 'Pengayaan: Mengajak Rohkris atau OSIS memperluas gerakan kelas hijau. Remedial: Laporan refleksi individu peran dalam tim.',
      lkpd: {
        judul: 'LKPD Bab 12: Proposal & Laporan Proyek Iman Ekologis',
        petunjuk: 'Isilah lembar rencana dan hasil aksi nyata kelompokmu.',
        tugas: [
          'Tuliskan nama proyek, tujuan, alat/bahan, pembagian tugas anggota.',
          'Lampirkan foto sebelum dan sesudah serta refleksi iman dari Yakobus 2:17.',
        ],
      },
      glosarium: [
        { istilah: 'Keutuhan Ciptaan', arti: 'Keselarasan seluruh ciptaan Allah (manusia dan alam) dalam damai sejahtera.' },
      ],
      daftarPustaka: ['Kemendikbudristek. (2021). Pendidikan Agama Kristen dan Budi Pekerti Kelas X.'],
    },
  },
];
