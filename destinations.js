// Additional days go before the return journey. Times and reservations are intentionally open.
const destinations = [
  {
    id: 'raja-ampat', name: 'Raja Ampat', region: 'Papua Barat Daya',
    alt: 'Gugusan karst yang mengelilingi laguna biru di atas awan',
    intro: 'Dari puncak Piaynemo, perbukitan karst tampak seperti pulau-pulau kecil yang mengapung di atas laguna. Turun ke dermaga Arborek untuk melihat kehidupan di balik permukaan air.',
    summary: 'Laguna Piaynemo, kampung pesisir, dan terumbu karang.',
    access: 'Mulai dari Sorong dan naik kapal ke Waisai. Tanyakan kepada penginapan tentang perahu antarpulau. Cek jadwal kapal dan kondisi laut sebelum berangkat.',
    places: [
      ['Piaynemo', 'Naiki tangga ke gardu pandang untuk melihat gugusan karst dari atas. Sisihkan waktu untuk singgah di Telaga Bintang yang berdekatan.'],
      ['Kampung Arborek', 'Lihat kerajinan tangan warga kampung, lalu ajak pemandu lokal untuk snorkeling di sekitar dermaga.'],
      ['Pasir Timbul', 'Hamparan pasir putih di dekat Mansuar muncul saat air surut. Sepakati waktu singgah dengan pengemudi perahu.']
    ],
    days: [
      'Tiba di Sorong dan naik kapal ke Waisai. Temui pengelola penginapan dan atur perahu untuk esok hari.',
      'Berangkat pagi ke Piaynemo. Nikmati pemandangan dari atas bukit, lalu singgah di Telaga Bintang sebelum kembali ke penginapan.',
      'Kunjungi Kampung Arborek. Lihat kerajinan warga dan snorkeling bersama pemandu di sekitar dermaga.',
      'Jelajahi perairan Yenbuba. Jika waktu surut sesuai, mampir ke Pasir Timbul di dekat Mansuar.',
      'Kembali ke pelabuhan Waisai dan naik kapal ke Sorong. Sisakan jeda sebelum penerbangan pulang.'
    ],
    source: 'https://www.indonesia.travel/id/id/travel-ideas/marine/raja-ampat-pristine-place-in-the-world',
    water: [[.486,.524,.017,.31],[.527,.524,.013,.245],[.463,.531,.006,.24]]
  },
  {
    id: 'bali', name: 'Bali', region: 'Indonesia',
    alt: 'Pura bertingkat di antara sawah dan air terjun saat matahari terbenam',
    intro: 'Pagi di Bali bisa dimulai di jalur hijau Campuhan. Lanjutkan perjalanan ke mata air Tampaksiring atau ke Bedugul, tempat atap pura berlapis terpantul di Danau Beratan.',
    summary: 'Bukit Campuhan, pura air, dan udara sejuk Bedugul.',
    access: 'Gunakan Ubud sebagai titik awal. Siapkan kendaraan untuk perjalanan ke luar kota. Saat memasuki pura, ikuti tata tertib dan petunjuk berpakaian dari pengelola.',
    places: [
      ['Bukit Campuhan', 'Ikuti jalur pejalan kaki di punggung bukit Ubud pada pagi hari, sebelum matahari terlalu terik.'],
      ['Pura Tirta Empul', 'Kunjungi kompleks mata air di Tampaksiring. Beri ruang bagi umat yang sedang menjalankan ritual melukat.'],
      ['Ulun Danu Beratan', 'Susuri tepian Danau Beratan di Bedugul untuk melihat siluet pura dengan latar pegunungan.']
    ],
    days: [
      'Tiba di Ubud. Jelajahi pusat kota dan mampir ke pasar seni. Jika masih ada waktu, berjalan sore di Campuhan.',
      'Berangkat pagi ke Pura Tirta Empul di Tampaksiring. Singgah di persawahan Tegallalang dalam perjalanan kembali ke Ubud.',
      'Luangkan satu hari untuk Bedugul. Lihat Pura Ulun Danu Beratan dari tepi danau dan singgah di kebun raya.',
      'Kunjungi kawasan sawah Jatiluwih. Pilih jalur jalan kaki bersama pemandu setempat untuk mengenal sistem irigasi subak.',
      'Sarapan di Ubud dan kunjungi perajin lokal. Sisakan waktu untuk perjalanan pulang sesuai kondisi lalu lintas.'
    ],
    source:'https://www.indonesia.travel/id/id/travel-ideas/heritage/6-must-visit-temples-in-bali-to-experience-bliss',
    water: [[.566,.425,.018,.28],[.592,.427,.006,.24],[.547,.422,.005,.21]]
  },
  {
    id: 'borobudur', name:'Borobudur', region:'Jawa Tengah',
    alt:'Stupa Borobudur di atas pulau melayang dengan latar pegunungan berkabut',
    intro:'Ada dua cara menikmati Borobudur. Dari Punthuk Setumbu, lihat siluet candi di tengah kabut pagi. Dari dekat, ikuti kisah yang terpahat pada dinding batu, satu panel demi satu panel.',
    summary:'Relief batu, fajar di Setumbu, dan desa di kaki Menoreh.',
    access:'Jadikan kawasan Borobudur di Magelang sebagai titik awal. Periksa pilihan tiket dan sesi kunjungan sebelum datang, terutama bila ingin naik ke struktur candi.',
    places:[
      ['Candi Borobudur','Amati relief di teras persegi dan deretan stupa di bagian atas bersama pemandu sesuai akses tiket.'],
      ['Punthuk Setumbu','Datang sebelum matahari terbit. Dari bukit ini, siluet candi terlihat di antara pepohonan saat cuaca cerah.'],
      ['Desa Candirejo','Hubungi pengelola desa wisata untuk mengatur kegiatan bersama warga atau jalan santai menyusuri desa.']
    ],
    days:[
      'Tiba di kawasan Borobudur. Jelajahi Desa Wanurejo dan tanyakan kegiatan yang sedang tersedia kepada pengelola desa wisata.',
      'Lihat matahari terbit dari Punthuk Setumbu. Setelah sarapan, kunjungi Candi Borobudur sesuai sesi tiket.',
      'Kunjungi Candi Pawon dan Mendut. Istirahat untuk makan siang dan lanjutkan perjalanan ke desa sekitar.',
      'Luangkan waktu di Desa Wringinputih. Tanyakan jadwal kegiatan seni atau kerajinan kepada pengelola setempat.',
      'Singgah di Desa Candirejo untuk jalan pagi. Kembali ke penginapan dan bersiap pulang.'
    ],
    source:'https://www.indonesia.travel/id/id/travel-ideas/heritage/7-destinasi-sekitaran-borobudur-yang-asyik-ditempuh-dengan-jalan-kaki',
    water:[[.506,.487,.017,.35],[.478,.489,.004,.21],[.637,.485,.006,.18]]
  }
];
