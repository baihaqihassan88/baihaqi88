export interface RealityItem {
  number: string;
  title: string;
  description: string;
}

export interface OpportunityConcept {
  number: string;
  title: string;
  description: string;
  featured?: boolean;
}

export interface ModelAdvantage {
  number: string;
  title: string;
  detail: string;
}

export interface TeamPerspective {
  role: string;
  context: string;
  reflection: string;
  focusArea: string;
}

export interface FaqItem {
  id: string;
  category: 'kerjaya' | 'modal' | 'bimbingan';
  categoryLabel: string;
  question: string;
  answer: string;
}

/**
 * Konfigurasi Utama Website Freedom Baihaqi Aisyah (FBA)
 * --------------------------------------------------------
 * Mudah dikemas kini: Tukar nombor WhatsApp, laluan gambar sebenar,
 * atau teks utama di sini tanpa perlu menyentuh struktur komponen.
 */
export const siteConfig = {
  brand: {
    wordmark: 'Freedom Baihaqi Aisyah',
    shortName: 'FBA',
    teamName: 'Team Freedom',
    concept: 'Build Your Own Freedom',
    tagline: 'Bina bisnes. Tambah pendapatan. Cipta masa depan yang lebih bebas.',
    bigIdea: 'Jangan tunggu sampai kita perlukan sumber pendapatan kedua, baru kita mula mencarinya.',
  },
  contact: {
    // Format antarabangsa tanpa tanda '+' atau ruang (contoh: 60123456789)
    whatsappNumber: '60123456789',
    defaultWhatsappMessage:
      'Assalamualaikum Dr. Baihaqi. Saya berminat nak tahu lebih lanjut tentang peluang bisnes Amway.',
    mentorNames: 'Dr. Baihaqi & Aisyah',
    location: 'Malaysia',
  },
  images: {
    // Tukar laluan di bawah apabila ingin memuat naik gambar sebenar Dr. Baihaqi, Aisyah & Team Freedom
    heroLifestyle: '/src/assets/images/hero_family_laptop_1796541372792.jpg',
    productsShowcase: '/src/assets/images/daily_wellness_products_1796541372905.jpg',
    founderPortrait: '/src/assets/images/founder_doctor_couple_1796541374978.jpg',
    communityEvent: '/src/assets/images/team_freedom_community_1796541374748.jpg',
  },
  navigation: [
    { label: 'Realiti', href: '#realiti' },
    { label: 'Peluang', href: '#peluang' },
    { label: 'Kisah Kami', href: '#kisah' },
    { label: 'Komuniti', href: '#komuniti' },
    { label: 'Soalan Lazim', href: '#faq' },
  ],
  hero: {
    headline: 'Kalau Ada Peluang Bina Bisnes Tanpa Perlu Cipta Produk Sendiri, Kenapa Tak Ambil Tahu?',
    subheadline:
      'Bayangkan anda masih boleh bekerja seperti biasa, sambil membina satu lagi sumber pendapatan dan masa depan bersama keluarga.',
    ctaLabel: 'SAYA NAK TAHU LEBIH LANJUT',
    anchorFacts: [
      { label: 'Konsep Utama', value: 'Build Your Own Freedom' },
      { label: 'Pengasas', value: 'Dr. Baihaqi & Aisyah' },
      { label: 'Pengalaman', value: '7 Tahun · Tahap Diamond' },
      { label: 'Pendekatan', value: 'Part-Time Bersama Kerjaya' },
    ],
  },
  reality: {
    title: 'Sampai Bila Kita Nak Bergantung Kepada Satu Sumber Pendapatan?',
    intro:
      'Ramai antara kita mempunyai kerjaya yang baik, gaji bulanan yang stabil dan rutin harian yang teratur. Namun di sebalik kestabilan itu, ada beberapa realiti yang perlahan-lahan kita mula rasai.',
    closingQuestion: 'Bagaimana kalau kita mula bina sesuatu hari ini, untuk masa depan yang lebih baik?',
    items: [
      {
        number: '01.',
        title: 'Kos sara hidup semakin meningkat',
        description:
          'Harga barangan keperluan, yuran pendidikan anak-anak dan kos kesihatan terus bergerak naik setiap tahun, sedangkan kenaikan gaji tahunan selalunya bergerak perlahan.',
      },
      {
        number: '02.',
        title: 'Komitmen keluarga semakin bertambah',
        description:
          'Semakin meningkat usia, semakin besar tanggungjawab terhadap pasangan, anak-anak serta ibu bapa yang memerlukan persediaan kewangan yang lebih kukuh.',
      },
      {
        number: '03.',
        title: 'Masa bersama keluarga semakin terhad',
        description:
          'Sebahagian besar waktu terbaik dalam sehari dihabiskan di tempat kerja atau di jalan raya, sehingga masa berkualiti di rumah menjadi semakin singkat.',
      },
      {
        number: '04.',
        title: 'Pendapatan aktif bergantung pada masa dan tenaga',
        description:
          'Selagi kita bekerja, gaji berjalan. Namun apabila kita letih, sakit atau terpaksa bercuti panjang tanpa gaji, aliran pendapatan turut terhenti.',
      },
      {
        number: '05.',
        title: 'Persaraan memerlukan perancangan awal',
        description:
          'Tempoh bersara bukan sekadar menunggu tarikh tamat perkhidmatan, tetapi menuntut simpanan dan aset sokongan yang mampu menampung gaya hidup keluarga.',
      },
      {
        number: '06.',
        title: 'Impian besar tanpa pelan tindakan yang jelas',
        description:
          'Ramai golongan profesional menyimpan hasrat untuk hidup lebih tenang dan bebas memilih masa sendiri, tetapi masih belum menemui kenderaan bisnes yang sesuai dengan jadual kerja.',
      },
    ] as RealityItem[],
  },
  opportunity: {
    title: 'Kenali Satu Model Bisnes Yang Berbeza.',
    intro:
      'Amway merupakan syarikat bertaraf antarabangsa yang menyediakan produk berkualiti tinggi, sistem pengedaran yang tersusun serta platform perniagaan yang membolehkan individu membina rangkaian pelanggan dan usahawan secara sah dan beretika.',
    concepts: [
      {
        number: '01.',
        title: 'Produk Kegunaan Harian Berkualiti',
        description:
          'Daripada suplemen kesihatan, penjagaan kulit dan kebersihan diri sehinggalah keperluan rumah—semuanya barangan yang memang digunakan oleh setiap isi rumah setiap hari.',
        featured: true,
      },
      {
        number: '02.',
        title: 'Pemasaran & Perkongsian Jujur',
        description:
          'Bermula dengan menggunakan sendiri produk tersebut dan berkongsi manfaat sebenar kepada kenalan tanpa pendekatan memaksa.',
      },
      {
        number: '03.',
        title: 'Membina Pelanggan Setia',
        description:
          'Fokus kepada perkhidmatan selepas jualan yang baik supaya pelanggan berpuas hati dan terus menggunakan produk secara berulang.',
      },
      {
        number: '04.',
        title: 'Membina Rangkaian Bisnes',
        description:
          'Menghubungkan rakan-rakan yang berkongsi visi yang sama untuk membina cabang perniagaan masing-masing di bawah satu sistem yang adil.',
      },
      {
        number: '05.',
        title: 'Melatih & Membimbing Pasukan',
        description:
          'Berkongsi ilmu asas pengurusan pelanggan, pemahaman produk dan disiplin perniagaan supaya ahli pasukan mampu berdiri kukuh.',
      },
      {
        number: '06.',
        title: 'Berkembang Secara Berperingkat',
        description:
          'Tiada tekanan untuk berjaya semalaman. Bisnes ini dibina langkah demi langkah selari dengan keupayaan masa, tenaga dan kematangan diri.',
        featured: true,
      },
    ] as OpportunityConcept[],
  },
  businessModel: {
    title: 'Tak Perlu Cipta Produk. Tak Perlu Bina Kilang. Fokus Kepada Membina Perniagaan.',
    subtitle:
      'Bagi individu yang sedang bekerja sepenuh masa, cabaran terbesar untuk berniaga ialah kekangan masa dan risiko operasi. Di sinilah kelebihan struktur perniagaan Amway bersama Team Freedom.',
    advantages: [
      {
        number: '01.',
        title: 'Tidak perlu menghasilkan produk sendiri',
        detail: 'Semua penyelidikan saintifik, formulasi dan kawalan kualiti diuruskan sepenuhnya oleh syarikat.',
      },
      {
        number: '02.',
        title: 'Tidak perlu menguruskan kilang',
        detail: 'Anda bebas daripada kos pembinaan fasiliti, gaji pekerja kilang dan penyelenggaraan mesin.',
      },
      {
        number: '03.',
        title: 'Tidak perlu membina sistem pengedaran sendiri',
        detail: 'Penghantaran, gudang, sistem tempahan atas talian dan pengiraan bonus telah tersedia.',
      },
      {
        number: '04.',
        title: 'Boleh bermula secara part-time',
        detail: 'Direka untuk disesuaikan di celah-celah jadual kerja hakiki tanpa perlu mengambil risiko berhenti kerja.',
      },
      {
        number: '05.',
        title: 'Ada latihan dan bimbingan berterusan',
        detail: 'Anda dibantu oleh mentor dan komuniti yang sudah melalui fasa permulaan yang sama.',
      },
      {
        number: '06.',
        title: 'Boleh membina pelanggan dan pasukan',
        detail: 'Pendapatan berkembang melalui gabungan jualan produk berkualiti dan pembangunan rangkaian yang produktif.',
      },
      {
        number: '07.',
        title: 'Berkembang mengikut usaha sendiri',
        detail: 'Tiada jalan pintas; setiap hasil adalah cerminan konsistensi, pembelajaran dan nilai yang anda sumbangkan.',
      },
    ] as ModelAdvantage[],
    comparison: {
      conventional: [
        'Perlu modal besar untuk R&D, kilang atau sewa premis perniagaan.',
        'Menanggung risiko stok tidak terjual dan kos penggajian staf.',
        'Sukar dimulakan jika masih terikat dengan waktu kerja pejabat atau syif.',
        'Perlu mencari mentor dan membina sistem operasi dari sifar seorang diri.',
      ],
      fbaModel: [
        'Bermula dengan modal pendaftaran yang rendah tanpa beban kos kilang.',
        'Sistem pesanan terus kepada syarikat—tidak perlu simpan stok berlebihan.',
        'Fleksibel diuruskan pada waktu malam, hujung minggu dan masa lapang.',
        'Dilengkapi bimbingan berstruktur bersama Dr. Baihaqi, Aisyah & Team Freedom.',
      ],
    },
  },
  story: {
    title: 'Saya Seorang Doktor. Saya Juga Seorang Usahawan.',
    subtitle: 'Kisah Perjalanan Dr. Baihaqi & Aisyah',
    paragraphs: [
      'Sebagai seorang doktor perubatan kerajaan, jadual harian saya sememangnya padat dengan tugasan klinikal, syif panggilan dan tanggungjawab terhadap pesakit. Pada awalnya, saya juga tertanya-tanya sama ada mungkin untuk membina sebuah perniagaan tanpa menjejaskan amanah kerjaya hakiki.',
      'Sekitar tujuh tahun lalu, saya dan isteri, Aisyah, memilih untuk memberi peluang kepada diri sendiri mengenali model bisnes Amway dengan fikiran yang terbuka. Kami tidak berhenti kerja. Sebaliknya, kami belajar mengurus masa dengan lebih berdisiplin—memanfaatkan waktu malam selepas bertugas, hujung minggu, waktu rehat dan masa lapang yang terhad.',
      'Perjalanan ini mengajar kami bahawa membina perniagaan bukan soal siapa paling cepat, tetapi siapa yang paling konsisten belajar dan membantu orang lain. Dengan izin Allah, sokongan keluarga dan sistem Team Freedom, kami melangkah setapak demi setapak sehingga mencapai tahap Diamond sambil kekal berkhidmat dalam bidang perubatan.',
      'Kami memilih jalan ini bukan sekadar untuk menambah angka di dalam akaun, tetapi kerana kami mahu mempunyai lebih banyak pilihan dalam hidup, masa berkualiti yang lebih bermakna bersama keluarga, serta peluang membina sebuah legasi kewangan jangka panjang untuk generasi seterusnya.',
    ],
    milestones: [
      { label: 'Kerjaya Hakiki', value: 'Doktor Perubatan Kerajaan' },
      { label: 'Tempoh Membina', value: 'Sekitar 7 Tahun Konsisten' },
      { label: 'Pencapaian Semasa', value: 'Tahap Diamond Amway' },
      { label: 'Rakan Kongsi', value: 'Dibina Bersama Isteri (Aisyah)' },
    ],
  },
  community: {
    title: 'Anda Tak Perlu Belajar Semuanya Seorang Diri.',
    subtitle: 'Memperkenalkan Team Freedom — Ekosistem Bimbingan & Pembangunan Diri',
    intro:
      'Ramai orang gagal bukan kerana tiada potensi, tetapi kerana tiada persekitaran yang membimbing mereka apabila berdepan cabaran. Di dalam Team Freedom, anda bergerak bersama komuniti yang saling menghormati, profesional dan berkongsi matlamat yang sama.',
    pillars: [
      {
        number: '01.',
        title: 'Komuniti yang saling menyokong',
        description: 'Dikelilingi golongan penjawat awam, profesional dan pasangan suami isteri yang positif serta bersedia membantu.',
      },
      {
        number: '02.',
        title: 'Latihan dan perkongsian ilmu',
        description: 'Sesi pembelajaran berkala secara dalam talian dan bersemuka yang praktikal untuk individu sibuk.',
      },
      {
        number: '03.',
        title: 'Bimbingan terus daripada mentor',
        description: 'Panduan langkah demi langkah daripada Dr. Baihaqi, Aisyah dan barisan pemimpin berpengalaman.',
      },
      {
        number: '04.',
        title: 'Aktiviti pembangunan diri',
        description: 'Membentuk kemahiran komunikasi, pengurusan masa, kepimpinan dan ketahanan emosi yang turut membantu kerjaya hakiki.',
      },
      {
        number: '05.',
        title: 'Program dan acara komuniti',
        description: 'Bengkel, perjumpaan pasukan dan sesi perkongsian pengalaman yang menyuntik kejelasan matlamat.',
      },
      {
        number: '06.',
        title: 'Ilmu produk dan pemasaran beretika',
        description: 'Memahami kelebihan produk secara tepat dan cara berkongsi nilai kepada pelanggan dengan penuh integriti.',
      },
    ],
  },
  socialProof: {
    title: 'Di Sebalik Setiap Perjalanan, Ada Cerita Yang Berbeza.',
    intro:
      'Setiap individu menyertai Team Freedom dengan latar belakang, jadual dan matlamat keluarga yang berbeza. Kami tidak menjanjikan jalan pintas atau angka pendapatan tertentu—sebaliknya kami berkongsi realiti proses pembelajaran dan pengalaman sebenar komuniti kami.',
    perspectives: [
      {
        role: 'Penjawat Awam & Pendidik',
        context: 'Bermula secara part-time selepas waktu persekolahan dan hujung minggu',
        reflection:
          'Perkara paling melegakan ialah tidak perlu berhenti kerja atau menyimpan stok penuh di rumah. Sesi bimbingan malam banyak membantu menyusun langkah walaupun jadual kerja hakiki padat.',
        focusArea: 'Pengurusan Masa & Pelanggan Harian',
      },
      {
        role: 'Pasangan Suami Isteri Bekerja',
        context: 'Membina perancangan kewangan kedua bersama keluarga',
        reflection:
          'Bisnes ini menjadi ruang untuk kami pasangan suami isteri berkongsi satu matlamat yang sama—belajar kemahiran baru, memperluas rangkaian kenalan positif dan merancang masa depan anak-anak.',
        focusArea: 'Kerjasama Pasangan & Pembangunan Diri',
      },
      {
        role: 'Golongan Profesional & Teknikal',
        context: 'Mencari model perniagaan berstruktur tanpa risiko kilang',
        reflection:
          'Sebagai orang makan gaji yang tiada latar belakang berniaga, sistem latihan Team Freedom memberi panduan yang jelas dari asas—bermula daripada memahami produk hingga membimbing rakan sepasukan.',
        focusArea: 'Sistem Bimbingan & Rangkaian Beretika',
      },
    ] as TeamPerspective[],
    verificationNote:
      'Nota ketelusan: Profil di atas mewakili latar belakang sebenar kategori ahli dalam komuniti Team Freedom. Testimoni individu beserta gambar dan pengesahan rasmi boleh dimuat naik terus ke dalam konfigurasi laman ini dengan keizinan bertulis pemilik kisah.',
  },
  faqs: [
    {
      id: 'faq-1',
      category: 'kerjaya',
      categoryLabel: 'Kerjaya & Masa',
      question: 'Saya bekerja kerajaan. Boleh buat Amway?',
      answer:
        'Ya, ramai ahli dalam Team Freedom terdiri daripada penjawat awam termasuk doktor, guru, jurutera dan pegawai pentadbiran. Bisnes ini dibina pada waktu lapang di luar waktu bertugas rasmi dan tidak mengganggu tugas hakiki anda, tertakluk kepada pematuhan peraturan perkhidmatan awam berkaitan kerja luar di jabatan masing-masing.',
    },
    {
      id: 'faq-2',
      category: 'kerjaya',
      categoryLabel: 'Kerjaya & Masa',
      question: 'Perlu berhenti kerja untuk bermula?',
      answer:
        'Tidak perlu sama sekali. Malah kami sangat menggalakkan anda mengekalkan kerjaya hakiki anda. Dr. Baihaqi sendiri membina bisnes ini selama sekitar 7 tahun secara part-time di samping tugas sebagai doktor perubatan kerajaan.',
    },
    {
      id: 'faq-3',
      category: 'bimbingan',
      categoryLabel: 'Bimbingan',
      question: 'Perlu ada pengalaman berniaga sebelum ini?',
      answer:
        'Tidak perlu. Majoriti rakan pasukan kami bermula daripada sifar tanpa sebarang latar belakang perniagaan. Apa yang lebih penting ialah kesediaan untuk belajar, sikap terbuka terhadap bimbingan dan konsistensi bertindak.',
    },
    {
      id: 'faq-4',
      category: 'modal',
      categoryLabel: 'Modal & Sistem',
      question: 'Berapa modal permulaan yang diperlukan?',
      answer:
        'Anda tidak memerlukan modal ribuan ringgit untuk membuka kedai atau membeli stok borong. Permulaan hanya melibatkan yuran pendaftaran keahlian rasmi Amway yang sangat rendah, dan anda boleh bermula dengan menukar barangan keperluan harian yang memang sudah anda gunakan di rumah.',
    },
    {
      id: 'faq-5',
      category: 'modal',
      categoryLabel: 'Modal & Sistem',
      question: 'Bagaimana sistem pendapatan Amway berfungsi?',
      answer:
        'Sistem pendapatan Amway adalah telus dan berasaskan jualan produk sebenar kepada pengguna serta perkembangan organisasi perniagaan yang produktif. Pendapatan dijana melalui keuntungan runcit serta bonus prestasi bulanan yang dikira berdasarkan jumlah jualan dan nilai mata (PV/BV) mengikut pelan pemasaran rasmi syarikat.',
    },
    {
      id: 'faq-6',
      category: 'modal',
      categoryLabel: 'Modal & Sistem',
      question: 'Adakah saya perlu menyimpan stok produk yang banyak di rumah?',
      answer:
        'Tidak perlu. Amway mempunyai gudang, kedai fizikal dan platform e-dagang rasmi. Apabila pelanggan membuat tempahan, penghantaran boleh diuruskan terus oleh sistem syarikat ke alamat pelanggan tanpa anda perlu menanggung lambakan stok.',
    },
    {
      id: 'faq-7',
      category: 'bimbingan',
      categoryLabel: 'Bimbingan',
      question: 'Bagaimana cara untuk mendapatkan pelanggan?',
      answer:
        'Anda akan dibimbing cara berkongsi manfaat produk secara natural dan profesional—sama ada melalui perkongsian peribadi bersama keluarga dan rakan sekerja, mahupun menggunakan pendekatan digital yang berhemah tanpa taktik menjual yang memaksa.',
    },
    {
      id: 'faq-8',
      category: 'bimbingan',
      categoryLabel: 'Bimbingan',
      question: 'Adakah saya akan dibimbing selepas mendaftar?',
      answer:
        'Ya. Sebaik menyertai Team Freedom, anda akan dimasukkan ke dalam ekosistem bimbingan termasuk sesi orientasi asas, kelas produk, bimbingan mentor secara berkala dan sokongan kumpulan supaya anda tahu langkah seterusnya dengan jelas.',
    },
    {
      id: 'faq-9',
      category: 'kerjaya',
      categoryLabel: 'Kerjaya & Masa',
      question: 'Berapa banyak masa yang perlu diperuntukkan setiap minggu?',
      answer:
        'Masa adalah fleksibel mengikut jadual kerja dan komitmen keluarga anda. Ramai yang bermula dengan memperuntukkan sekitar 4 hingga 6 jam seminggu—seperti 1 jam pada waktu malam atau beberapa jam pada hujung minggu—untuk sesi pembelajaran dan aktiviti perniagaan.',
    },
    {
      id: 'faq-10',
      category: 'modal',
      categoryLabel: 'Modal & Sistem',
      question: 'Adakah pendapatan dalam bisnes ini dijamin?',
      answer:
        'Tidak. Tiada sebarang jaminan pendapatan tetap atau pulangan automatik dalam bisnes Amway. Hasil setiap individu adalah berbeza dan bergantung sepenuhnya kepada usaha, kemahiran jualan, kos pengurusan diri, disiplin serta perkembangan rangkaian perniagaan masing-masing.',
    },
  ] as FaqItem[],
  finalCta: {
    title: 'Mungkin Ini Peluang Yang Anda Sedang Cari.',
    paragraphs: [
      'Tak perlu terus buat keputusan.',
      'Tak perlu terus percaya.',
      'Ambil masa untuk kenali dahulu bagaimana model bisnes ini berfungsi.',
      'Saya sedia berkongsi pengalaman dan menerangkan bagaimana anda boleh bermula.',
      'Mana tahu, perbualan ringkas hari ini menjadi permulaan kepada sesuatu yang besar dalam kehidupan anda.',
    ],
    buttonLabel: 'WHATSAPP DR. BAIHAQI SEKARANG',
  },
};

export function buildWhatsAppUrl(customName?: string, customRole?: string): string {
  const baseNumber = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  let message = siteConfig.contact.defaultWhatsappMessage;

  const trimmedName = customName?.trim();
  const trimmedRole = customRole?.trim();

  if (trimmedName || trimmedRole) {
    const details = [
      trimmedName ? `Nama saya ${trimmedName}` : '',
      trimmedRole ? `latar belakang kerjaya: ${trimmedRole}` : '',
    ]
      .filter(Boolean)
      .join(', ');
    message = `${siteConfig.contact.defaultWhatsappMessage} (${details}).`;
  }

  return `https://wa.me/${baseNumber}?text=${encodeURIComponent(message)}`;
}
