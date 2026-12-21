const STORAGE_KEYS = {
  LOGS: "greenplate_logs_v1",
  TARGETS: "greenplate_targets_v1",
  SEEDED: "greenplate_seeded_v1",
  ACCOUNTS: "greenplate_accounts_v1",
  SESSION: "greenplate_session_v1",
  COMMUNITY_RECIPES: "greenplate_community_recipes_v1",
  COMMUNITY_SEEDED: "greenplate_community_seeded_v1",
  PROFILE: "greenplate_profile_v1",
  BUDGET: "greenplate_budget_v1"
};

const DEFAULT_TARGETS = {
  calories: 2000,
  carbs: 250,
  protein: 75,
  fat: 65,
  fiber: 30
};

const DEFAULT_PROFILE = {
  weight: null,
  height: null,
  age: null,
  sex: "male",
  activity: 1.55,
  goal: "maintain"
};

const DEFAULT_BUDGET = 35000;

const MEAL_CATEGORIES = [
  { id: "sarapan", label: "Sarapan", subtitle: "Energi awal hari", icon: "🌅" },
  { id: "siang", label: "Makan Siang", subtitle: "Nutrisi utama siang", icon: "☀️" },
  { id: "malam", label: "Makan Malam", subtitle: "Porsi ringan & seimbang", icon: "🌙" },
  { id: "camilan", label: "Camilan", subtitle: "Buah & kudapan sehat", icon: "🥑" }
];

const FOOD_DATABASE = [
  {
    id: "oatmeal-pisang",
    name: "Oatmeal Pisang & Chia Seed",
    category: "sarapan",
    portion: "1 mangkok",
    calories: 310,
    carbs: 52,
    protein: 10,
    fat: 7,
    fiber: 8,
    isGreen: true
  },
  {
    id: "roti-alpukat-telur",
    name: "Roti Gandum Alpukat & Telur Rebus",
    category: "sarapan",
    portion: "2 lembar",
    calories: 360,
    carbs: 34,
    protein: 16,
    fat: 18,
    fiber: 7,
    isGreen: true
  },
  {
    id: "smoothie-hijau",
    name: "Green Smoothie Bowl (Bayam & Mangga)",
    category: "sarapan",
    portion: "1 mangkok",
    calories: 265,
    carbs: 46,
    protein: 7,
    fat: 5,
    fiber: 7.5,
    isGreen: true
  },
  {
    id: "bubur-ayam-sehat",
    name: "Bubur Ayam Kampung Tanpa Kerupuk",
    category: "sarapan",
    portion: "1 mangkok",
    calories: 320,
    carbs: 44,
    protein: 18,
    fat: 8,
    fiber: 2.5,
    isGreen: false
  },
  {
    id: "gado-gado",
    name: "Gado-Gado Sayur & Telur + Bumbu Kacang",
    category: "nabati",
    portion: "1 piring",
    calories: 390,
    carbs: 38,
    protein: 17,
    fat: 19,
    fiber: 9,
    isGreen: true
  },
  {
    id: "pecel-tempe",
    name: "Nasi Merah Pecel Sayur & Tempe Bacem",
    category: "utama",
    portion: "1 piring",
    calories: 450,
    carbs: 62,
    protein: 18,
    fat: 13,
    fiber: 10,
    isGreen: true
  },
  {
    id: "ayam-panggang-brokoli",
    name: "Nasi Merah, Dada Ayam Panggang & Brokoli",
    category: "utama",
    portion: "1 piring",
    calories: 485,
    carbs: 48,
    protein: 38,
    fat: 12,
    fiber: 7,
    isGreen: true
  },
  {
    id: "pepes-ikan",
    name: "Pepes Ikan Kembung + Sayur Asem + Nasi",
    category: "utama",
    portion: "1 porsi",
    calories: 430,
    carbs: 50,
    protein: 29,
    fat: 11,
    fiber: 6,
    isGreen: true
  },
  {
    id: "capcay-tahu",
    name: "Capcay Sayuran Kuah & Tahu Sutera",
    category: "nabati",
    portion: "1 mangkok",
    calories: 245,
    carbs: 22,
    protein: 14,
    fat: 10,
    fiber: 7.5,
    isGreen: true
  },
  {
    id: "sup-bayam-jagung",
    name: "Sayur Bening Bayam, Jagung & Tempe Goreng Airfryer",
    category: "nabati",
    portion: "1 porsi",
    calories: 260,
    carbs: 28,
    protein: 15,
    fat: 9,
    fiber: 7,
    isGreen: true
  },
  {
    id: "salad-tuna",
    name: "Salad Sayur Segar, Tuna & Minyak Zaitun",
    category: "utama",
    portion: "1 mangkok",
    calories: 330,
    carbs: 14,
    protein: 30,
    fat: 16,
    fiber: 6,
    isGreen: true
  },
  {
    id: "nasi-goreng",
    name: "Nasi Goreng Spesial + Telur Mata Sapi",
    category: "utama",
    portion: "1 piring",
    calories: 590,
    carbs: 72,
    protein: 17,
    fat: 24,
    fiber: 2.5,
    isGreen: false
  },
  {
    id: "edamame",
    name: "Edamame Rebus Sedikit Garam",
    category: "camilan",
    portion: "1 mangkok kecil (150g)",
    calories: 180,
    carbs: 14,
    protein: 17,
    fat: 7,
    fiber: 8,
    isGreen: true
  },
  {
    id: "yogurt-berry",
    name: "Greek Yogurt Plain + Potongan Buah Segar",
    category: "camilan",
    portion: "1 cup",
    calories: 165,
    carbs: 19,
    protein: 12,
    fat: 4,
    fiber: 3.5,
    isGreen: true
  },
  {
    id: "ubi-cilembu",
    name: "Ubi Cilembu Kukus",
    category: "camilan",
    portion: "1 buah sedang",
    calories: 145,
    carbs: 34,
    protein: 2.5,
    fat: 0.3,
    fiber: 4.5,
    isGreen: true
  },
  {
    id: "apel-almond",
    name: "Potongan Apel + Kacang Almond Panggang",
    category: "camilan",
    portion: "1 porsi",
    calories: 175,
    carbs: 22,
    protein: 4.5,
    fat: 8.5,
    fiber: 5,
    isGreen: true
  },
  {
    id: "pisang-rebus",
    name: "Pisang Kepok Kukus",
    category: "camilan",
    portion: "2 buah",
    calories: 180,
    carbs: 44,
    protein: 2,
    fat: 0.5,
    fiber: 4,
    isGreen: true
  }
];

const RECIPES_DATA = [
  {
    id: "overnight-oats-pisang",
    name: "Oatmeal Pisang & Kacang Sangrai",
    summary: "Sarapan praktis cuma 5 menit pakai bahan minimarket, bikin kenyang lebih lama sampai siang.",
    tags: ["sarapan", "cepat", "nabati"],
    defaultMeal: "sarapan",
    duration: "5 mnt",
    difficulty: "Anak Kos Friendly",
    portion: "1 mangkok",
    calories: 310,
    carbs: 49,
    protein: 10,
    fat: 8,
    fiber: 7.5,
    ingredients: [
      "5 sdm oatmeal instan (mudah dicari di minimarket)",
      "150 ml susu UHT plain / susu kedelai atau air hangat",
      "1 buah pisang kepok/cavendish matang, potong tipis",
      "1 sdm kacang tanah sangrai cincang atau selai kacang"
    ],
    steps: [
      "Seduh oatmeal dengan susu hangat atau air panas, aduk hingga lembut sekitar 2 menit (atau rendam semalaman di kulkas).",
      "Tata potongan pisang segar di atasnya.",
      "Taburi kacang sangrai atau beri 1 sdt selai kacang sebelum disantap."
    ],
    tip: "Kalau mau lebih segar dan mengenyangkan, bisa tambahkan sedikit biji selasih yang mudah dibeli di warung."
  },
  {
    id: "avocado-egg-toast",
    name: "Roti Panggang Alpukat & Telur",
    summary: "Kombinasi lemak sehat alpukat dan protein telur di atas roti panggang yang gampang banget dibuat.",
    tags: ["sarapan", "cepat"],
    defaultMeal: "sarapan",
    duration: "10 mnt",
    difficulty: "Mudah",
    portion: "2 lembar roti",
    calories: 355,
    carbs: 32,
    protein: 16,
    fat: 18,
    fiber: 7,
    ingredients: [
      "2 lembar roti tawar (gandum atau roti tawar biasa)",
      "1/2 buah alpukat matang, lumatkan dengan garpu",
      "2 butir telur (rebus atau orak-arik di teflon)",
      "Sedikit perasan jeruk nipis, lada, dan sejumput garam"
    ],
    steps: [
      "Panggang roti di teflon kering sebentar hingga permukaannya agak garing.",
      "Lumatkan alpukat dengan sedikit garam, lada, dan perasan jeruk nipis biar segar.",
      "Oleskan alpukat ke roti lalu taruh potongan telur rebus atau orak-arik di atasnya."
    ],
    tip: "Kalau lagi tidak ada alpukat, bisa diganti irisan tomat segar dan timun supaya tetap segar berserat."
  },
  {
    id: "smoothie-bowl-hijau",
    name: "Smoothie Pisang Mangga & Bayam",
    summary: "Minuman kental segar dari buah lokal dan sedikit daun bayam—manis alami tanpa gula tambahan.",
    tags: ["sarapan", "cepat", "nabati"],
    defaultMeal: "sarapan",
    duration: "7 mnt",
    difficulty: "Mudah",
    portion: "1 gelas / mangkok",
    calories: 255,
    carbs: 47,
    protein: 6,
    fat: 3.5,
    fiber: 7,
    ingredients: [
      "1 genggam daun bayam segar (cuci bersih)",
      "100 g buah mangga atau pepaya matang",
      "1 buah pisang matang",
      "120 ml air matang dingin atau air kelapa muda"
    ],
    steps: [
      "Masukkan bayam, potongan mangga, pisang, dan air kelapa ke dalam blender.",
      "Blender hingga halus dan kental.",
      "Tuang ke gelas atau mangkok, bisa tambah irisan buah di atasnya."
    ],
    tip: "Simpan pisang kupas di freezer dulu supaya hasilnya dingin kental seperti es krim tanpa perlu es batu atau sirup."
  },
  {
    id: "tumis-tahu-tempe-brokoli",
    name: "Tumis Tahu Tempe & Sayur Hijau",
    summary: "Menu tinggi protein nabati dan serat yang murah meriah, semua bahannya ada di tukang sayur.",
    tags: ["utama", "cepat", "nabati"],
    defaultMeal: "malam",
    duration: "15 mnt",
    difficulty: "Anak Kos Friendly",
    portion: "1 piring",
    calories: 345,
    carbs: 28,
    protein: 23,
    fat: 15,
    fiber: 8,
    ingredients: [
      "100 g tempe, potong dadu",
      "100 g tahu putih, potong dadu",
      "150 g brokoli, sawi hijau, atau buncis potong-potong",
      "2 siung bawang putih & 3 bawang merah iris",
      "1 sdm saus tiram atau kecap manis secukupnya, lada, dan 1 sdt minyak"
    ],
    steps: [
      "Tumis bawang merah dan bawang putih dengan 1 sdt minyak sampai harum.",
      "Masukkan tempe dan tahu, aduk pelan sampai permukaannya matang.",
      "Tambahkan sayuran hijau dan 3 sdm air, bumbui saus tiram dan lada. Masak 3 menit hingga sayur matang tapi tetap renyah."
    ],
    tip: "Sayuran bebas diganti sesuai stok tukang sayur terdekat: sawi, buncis, kol, atau kacang panjang sama enaknya."
  },
  {
    id: "nasi-merah-ayam-matah",
    name: "Ayam Panggang Teflon Sambal Matah & Buncis",
    summary: "Lauk ayam gurih wangi sambal matah dengan pemakaian minyak super minimal.",
    tags: ["utama"],
    defaultMeal: "siang",
    duration: "25 mnt",
    difficulty: "Mudah",
    portion: "1 piring lengkap",
    calories: 470,
    carbs: 48,
    protein: 36,
    fat: 14,
    fiber: 7,
    ingredients: [
      "120 g dada ayam fillet (tanpa kulit)",
      "100 g nasi putih atau nasi merah",
      "1 genggam buncis atau kacang panjang rebus",
      "Sambal matah: 4 bawang merah, 3 cabai rawit, 1 batang serai iris tipis, perasan jeruk nipis/limau, 1 sdt minyak hangat"
    ],
    steps: [
      "Lumuri ayam dengan garam, lada, dan jeruk nipis, lalu panggang di teflon sampai matang kecokelatan.",
      "Campur irisan bawang merah, cabai, serai, garam, perasan jeruk nipis, dan 1 sdt minyak hangat.",
      "Sajikan nasi dengan irisan ayam panggang, buncis rebus, dan sambal matah."
    ],
    tip: "Memanggang di teflon memangkas kalori minyak jauh lebih hemat dibanding ayam goreng tepung."
  },
  {
    id: "gado-gado-sehat",
    name: "Gado-Gado Rumahan Bumbu Kacang",
    summary: "Sayuran rebus lengkap dengan tahu, tempe, dan telur rebus yang kenyangnya awet.",
    tags: ["utama", "nabati"],
    defaultMeal: "siang",
    duration: "20 mnt",
    difficulty: "Mudah",
    portion: "1 piring",
    calories: 390,
    carbs: 38,
    protein: 18,
    fat: 18,
    fiber: 9.5,
    ingredients: [
      "1 genggam bayam/kangkung, 50 g taoge, 50 g kol, dan kacang panjang",
      "1 potong tahu & 1 potong tempe kukus/panggang",
      "1 butir telur rebus",
      "2 sdm bumbu pecel/kacang sangrai instan atau ulek sendiri, encerkan dengan air hangat"
    ],
    steps: [
      "Rebus atau kukus semua sayuran sebentar lalu tiriskan.",
      "Larutkan bumbu kacang dengan air hangat secukupnya agar tidak terlalu kental.",
      "Tata sayur, tahu, tempe, dan telur rebus di piring lalu siram bumbu kacang."
    ],
    tip: "Pakai bumbu kacang sangrai secukupnya (2-3 sdm) dan tidak perlu ditambah kerupuk goreng agar lebih ringan."
  },
  {
    id: "pepes-ikan-kembung",
    name: "Ikan Kembung Kukus Kemangi & Sayur Bening",
    summary: "Ikan lokal kaya omega-3 dimasak kukus tanpa minyak goreng, wangi kemangi dan segar kuah bayam.",
    tags: ["utama"],
    defaultMeal: "malam",
    duration: "25 mnt",
    difficulty: "Mudah",
    portion: "1 porsi",
    calories: 410,
    carbs: 44,
    protein: 31,
    fat: 11.5,
    fiber: 6.5,
    ingredients: [
      "1 ekor ikan kembung segar (bisa diganti ikan tongkol atau lele)",
      "3 bawang merah, 2 bawang putih, 1 ruas kunyit, sedikit jahe, garam",
      "Segenggam daun kemangi, irisan tomat, dan serai",
      "Pelengkap: 1 mangkok sayur bening bayam + 100 g nasi"
    ],
    steps: [
      "Haluskan atau iris bawang, kunyit, dan jahe, lalu balurkan merata ke ikan.",
      "Taruh ikan di wadah tahan panas atau bungkus daun pisang bersama kemangi, tomat, dan serai.",
      "Kukus 15-20 menit hingga matang, sajikan hangat bersama sayur bening bayam."
    ],
    tip: "Tidak harus pakai daun pisang—mengukus langsung di mangkok tahan panas/rice cooker juga tetap wangi dan praktis!"
  },
  {
    id: "salad-tuna-jagung",
    name: "Salad Tuna Jagung & Jeruk Nipis",
    summary: "Menu malam super ringan tanpa kompor dan tanpa mayones tinggi kalori.",
    tags: ["utama", "cepat"],
    defaultMeal: "malam",
    duration: "10 mnt",
    difficulty: "Anak Kos Friendly",
    portion: "1 mangkok",
    calories: 300,
    carbs: 18,
    protein: 28,
    fat: 12,
    fiber: 5.5,
    ingredients: [
      "1 kaleng kecil tuna (tiriskan minyak/airnya) atau suwiran dada ayam rebus",
      "1 buah timun iris, tomat potong dadu, dan selada/kol iris tipis",
      "3 sdm jagung manis rebus",
      "Perasan 1/2 jeruk nipis, sedikit lada, dan sejumput garam"
    ],
    steps: [
      "Campurkan selada, timun, tomat, jagung rebus, dan tuna di dalam mangkok.",
      "Beri perasan jeruk nipis, lada, dan garam lalu aduk rata.",
      "Langsung sajikan selagi segar."
    ],
    tip: "Bisa juga dijadikan isian roti tawar panggang untuk bekal kerja atau kuliah."
  },
  {
    id: "telur-dadar-sayur",
    name: "Telur Dadar Sayur Bayam & Wortel",
    summary: "Upgrade telur dadar biasa biar penuh serat sayuran, cocok buat sarapan atau lauk darurat.",
    tags: ["sarapan", "cepat"],
    defaultMeal: "sarapan",
    duration: "10 mnt",
    difficulty: "Anak Kos Friendly",
    portion: "1 porsi (2 telur)",
    calories: 235,
    carbs: 8,
    protein: 15,
    fat: 15.5,
    fiber: 3,
    ingredients: [
      "2 butir telur ayam",
      "1 genggam bayam iris tipis & 2 sdm wortel parut/cincang",
      "1 batang daun bawang & 2 bawang merah iris",
      "Garam, lada secukupnya, dan 1 sdt minyak untuk teflon"
    ],
    steps: [
      "Kocok telur bersama irisan bayam, wortel, daun bawang, bawang merah, garam, dan lada.",
      "Panaskan 1 sdt minyak di teflon dengan api kecil-sedang.",
      "Tuang adonan telur, tutup teflon sebentar agar matang merata sampai dalam, lalu balik dan angkat."
    ],
    tip: "Tambahkan sedikit potongan tahu putih hancur ke kocokan telur kalau mau teksturnya makin tebal dan mengenyangkan."
  },
  {
    id: "sop-ayam-sayur-bening",
    name: "Sop Ayam Sayur Bening Rumahan",
    summary: "Kuah hangat gurih alami tanpa santan dengan wortel, buncis, kentang, dan potongan ayam.",
    tags: ["utama"],
    defaultMeal: "siang",
    duration: "25 mnt",
    difficulty: "Mudah",
    portion: "1 mangkok besar",
    calories: 315,
    carbs: 28,
    protein: 27,
    fat: 9.5,
    fiber: 5.5,
    ingredients: [
      "100 g dada ayam potong dadu",
      "1 buah wortel & 1/2 buah kentang potong dadu",
      "6 batang buncis & sedikit kol potong-potong",
      "2 siung bawang putih geprek, daun bawang, seledri, garam, dan lada"
    ],
    steps: [
      "Rebus 400 ml air bersama bawang putih geprek dan potongan ayam hingga ayam matang dan kaldu keluar.",
      "Masukkan wortel dan kentang dulu selama 5 menit sampai setengah empuk.",
      "Masukkan buncis, kol, daun bawang, seledri, garam, dan lada. Masak 3 menit lagi lalu sajikan hangat."
    ],
    tip: "Kentang di dalam sop sudah memberi karbohidrat kompleks, jadi porsi nasinya cukup sedikit saja atau bisa tanpa nasi."
  },
  {
    id: "tempe-penyet-sambal-segar",
    name: "Tempe Panggang Penyet Sambal Tomat & Timun",
    summary: "Lauk hemat sejuta umat versi lebih sehat karena tempenya dikukus/panggang teflon bukan digoreng.",
    tags: ["utama", "cepat", "nabati"],
    defaultMeal: "siang",
    duration: "12 mnt",
    difficulty: "Anak Kos Friendly",
    portion: "1 piring",
    calories: 330,
    carbs: 36,
    protein: 20,
    fat: 11,
    fiber: 7,
    ingredients: [
      "150 g tempe, potong tebal dan sayat permukaannya",
      "1 siung bawang putih halus + sedikit ketumbar & garam untuk bumbu tempe",
      "Sambal: 3 cabai rawit, 1 buah tomat segar, sedikit terasi bakar, garam",
      "Lalapan: timun iris, daun kemangi, dan 100 g nasi hangat"
    ],
    steps: [
      "Lumuri tempe dengan bumbu bawang putih ketumbar, lalu panggang di teflon tanpa minyak (atau kukus 10 menit).",
      "Ulek cabai, tomat, dan terasi bakar dengan sejumput garam tanpa disiram minyak panas.",
      "Penyet tempe di atas sambal lalu sajikan bersama lalapan timun, kemangi, dan nasi."
    ],
    tip: "Memakai tomat segar di sambal membuat rasanya tetap nendang tanpa perlu minyak jelantah."
  },
  {
    id: "orak-arik-tahu-tauge",
    name: "Orak-Arik Tahu Putih, Tauge & Daun Bawang",
    summary: "Masakan rumahan 10 menit yang super murah, ringan di perut, dan tinggi protein.",
    tags: ["utama", "cepat", "nabati"],
    defaultMeal: "malam",
    duration: "10 mnt",
    difficulty: "Anak Kos Friendly",
    portion: "1 porsi",
    calories: 225,
    carbs: 14,
    protein: 18,
    fat: 11,
    fiber: 4.5,
    ingredients: [
      "150 g tahu putih, hancurkan kasar dengan garpu",
      "1 genggam besar tauge bersih",
      "1 batang daun bawang & 2 siung bawang putih cincang",
      "1 sdt kecap asin/manis, lada, garam, dan 1 sdt minyak"
    ],
    steps: [
      "Tumis bawang putih dengan 1 sdt minyak hingga wangi.",
      "Masukkan tahu hancur, aduk rata hingga air tahu menyusut.",
      "Masukkan tauge, daun bawang, kecap, lada, dan garam. Aduk cepat 2 menit lalu angkat supaya tauge tetap renyah."
    ],
    tip: "Cocok buat menu makan malam rendah karbohidrat karena tahu dan tauge sudah sangat mengenyangkan."
  },
  {
    id: "pecel-sayur-kilat",
    name: "Pecel Sayur Bumbu Kacang Kilat",
    summary: "Tinggal rebus sayur tukang sayur lalu siram bumbu pecel—cepat, murah, dan kaya serat.",
    tags: ["utama", "cepat", "nabati"],
    defaultMeal: "siang",
    duration: "15 mnt",
    difficulty: "Anak Kos Friendly",
    portion: "1 piring",
    calories: 310,
    carbs: 34,
    protein: 13,
    fat: 14,
    fiber: 9,
    ingredients: [
      "1 ikat kangkung atau bayam, segenggam tauge, dan kacang panjang",
      "2 potong tempe/tahu kukus (opsional penambah protein)",
      "2 sdm bumbu pecel kemasan (banyak di warung/pasar)",
      "Air hangat secukupnya"
    ],
    steps: [
      "Didihkan air, rebus kacang panjang dan kangkung/bayam 2-3 menit lalu angkat, siram tauge dengan air panas sebentar.",
      "Seduh 2 sdm bumbu pecel dengan air hangat hingga mengental pas.",
      "Tata sayuran dan tempe/tahu di piring, siram bumbu pecel di atasnya."
    ],
    tip: "Stok bumbu pecel di kulkas sangat menolong pas lagi malas masak—dalam 15 menit langsung jadi makanan tinggi serat."
  },
  {
    id: "jagung-rebus-susu-keju",
    name: "Jagung Manis Rebus Susu Ringan",
    summary: "Pengganti sarapan atau camilan sore yang manis alami, tanpa kental manis dan margarin berlebihan.",
    tags: ["sarapan", "cepat"],
    defaultMeal: "sarapan",
    duration: "12 mnt",
    difficulty: "Anak Kos Friendly",
    portion: "1 mangkok",
    calories: 215,
    carbs: 36,
    protein: 7.5,
    fat: 5,
    fiber: 4.5,
    ingredients: [
      "1 buah jagung manis besar (pipil atau rebus utuh)",
      "80 ml susu UHT plain rendah lemak",
      "1 sdm keju parut secukupnya"
    ],
    steps: [
      "Rebus atau kukus jagung pipil selama 8-10 menit hingga empuk dan manisnya keluar.",
      "Tiriskan air rebusan, lalu tuang susu UHT plain hangat ke jagung.",
      "Taburi sedikit keju parut dan aduk rata sebelum dinikmati."
    ],
    tip: "Pakai susu UHT plain (tawar) daripada kental manis agar kamu tetap dapat kalsium dan protein tanpa lonjakan gula."
  },
  {
    id: "tumis-kangkung-telur",
    name: "Tumis Kangkung Tomat & Telur Rebus/Ceplok Air",
    summary: "Menu harian simpel serba ada di warung sekitar dengan tambahan protein telur tanpa goreng.",
    tags: ["utama", "cepat"],
    defaultMeal: "malam",
    duration: "12 mnt",
    difficulty: "Anak Kos Friendly",
    portion: "1 porsi",
    calories: 250,
    carbs: 13,
    protein: 15,
    fat: 15,
    fiber: 5.5,
    ingredients: [
      "1 ikat kangkung segar (petik daun dan batang mudanya)",
      "2 bawang merah, 2 bawang putih, 1 buah tomat iris, 2 cabai merah",
      "2 butir telur (rebus atau ceplok pakai sedikit air di teflon)",
      "1 sdt minyak, sedikit saus tiram/garam"
    ],
    steps: [
      "Tumis bawang merah, bawang putih, cabai, dan tomat dengan 1 sdt minyak sampai layu.",
      "Masukkan kangkung, beri 2 sdm air dan sedikit saus tiram/garam, masak cepat 2-3 menit dengan api besar.",
      "Sajikan bersama telur rebus atau telur ceplok air di piring."
    ],
    tip: "Telur ceplok air (masak telur di teflon anti-lengket dengan 2 sdm air lalu ditutup) hasilnya lembut tanpa tambahan minyak."
  },
  {
    id: "salad-buah-lokal-yogurt",
    name: "Salad Buah Lokal Segar (Pepaya, Pisang, Melon) Yogurt",
    summary: "Buah-buahan murah mudah dicari dengan saus yogurt segar tanpa kental manis dan mayones.",
    tags: ["sarapan", "cepat", "nabati"],
    defaultMeal: "camilan",
    duration: "8 mnt",
    difficulty: "Anak Kos Friendly",
    portion: "1 mangkok",
    calories: 190,
    carbs: 38,
    protein: 6,
    fat: 2,
    fiber: 5.5,
    ingredients: [
      "Potongan pepaya, melon/semangka, dan pisang secukupnya (total ~200 g)",
      "3 sdm yogurt plain atau rasa tawar (banyak di minimarket)",
      "Sejumput kacang panggang cincang atau wijen (opsional)"
    ],
    steps: [
      "Potong dadu buah pepaya, melon, dan pisang yang sudah didinginkan di kulkas.",
      "Siram dengan 3 sdm yogurt plain tanpa tambahan kental manis.",
      "Aduk perlahan dan nikmati sebagai sarapan ringan atau camilan sore."
    ],
    tip: "Mengganti campuran mayones + kental manis dengan yogurt plain memangkas lebih dari 200 kkal gula & lemak jenuh."
  }
];

const PLACES_DATA = [
  {
    id: "saladstop",
    name: "SaladStop!",
    category: "salad-plant",
    categoryLabel: "Salad & Plant-Based",
    availability: "Gerai Mal di Kota Besar & Pesan Online",
    description: "Gerai salad dan wrap populer dengan bahan sayuran segar harian serta transparansi informasi kalori tiap menu.",
    recommendedMenu: "Hail Caesar / Oh Crab Lah! Wrap (Dressing Terpisah)",
    calories: 380,
    carbs: 34,
    protein: 26,
    fat: 14,
    fiber: 8,
    defaultMeal: "siang",
    tip: "Minta saus/dressing disajikan terpisah (on the side) dan pakai setengahnya saja untuk menghemat 100–150 kkal."
  },
  {
    id: "fedwell",
    name: "Fedwell",
    category: "bowl",
    categoryLabel: "Healthy Bowl",
    availability: "Jakarta & Pesan Online",
    description: "Konsep healthy rice bowl kekinian di mana kamu bisa meracik karbohidrat kompleks, protein panggang, dan sayuran panggang.",
    recommendedMenu: "Custom Bowl: Brown Rice + Grilled Chicken + Roasted Broccoli",
    calories: 490,
    carbs: 48,
    protein: 36,
    fat: 16,
    fiber: 7.5,
    defaultMeal: "siang",
    tip: "Gunakan pola 50% sayur, 25% karbohidrat kompleks (brown rice/quinoa), dan 25% protein panggang."
  },
  {
    id: "burgreens",
    name: "Burgreens",
    category: "salad-plant",
    categoryLabel: "100% Plant-Based",
    availability: "Jabodetabek & Pesan Online",
    description: "Restoran nabati yang mengolah menu lokal dan modern menjadi makanan bebas daging yang tetap kaya protein.",
    recommendedMenu: "Rendang Mushroom Platter / Mighty Mushroom Burger",
    calories: 430,
    carbs: 49,
    protein: 19,
    fat: 16,
    fiber: 10,
    defaultMeal: "siang",
    tip: "Pas banget dipilih saat ingin menjalani hari plant-based (SDG 12) tanpa merasa makanannya hambar."
  },
  {
    id: "honu-poke",
    name: "Honu Poké & Matcha Bar",
    category: "bowl",
    categoryLabel: "Healthy Bowl",
    availability: "Jakarta, Bali & Kota Besar",
    description: "Spesialis poké bowl dengan pilihan ikan segar (salmon/tuna) kaya omega-3 dan topping sayuran renyah seperti edamame dan wakame.",
    recommendedMenu: "Two & Two Salmon/Tuna Bowl (Half Rice Half Salad)",
    calories: 440,
    carbs: 38,
    protein: 32,
    fat: 16,
    fiber: 6,
    defaultMeal: "malam",
    tip: "Pilih base half brown rice + half mixed greens agar lebih ringan dan indeks glikemiknya terjaga."
  },
  {
    id: "warung-pecel-gadogado",
    name: "Warung Pecel & Gado-Gado Lokal",
    category: "lokal",
    categoryLabel: "Kuliner Lokal Hemat",
    availability: "Mudah Ditemukan di Mana Saja",
    description: "Pilihan makan siang sehat paling merakyat dan tinggi serat karena didominasi rebusan sayur segar, tempe, tahu, dan telur.",
    recommendedMenu: "Pecel Sayur + Tempe/Telur Rebus (Bumbu Sedang)",
    calories: 410,
    carbs: 46,
    protein: 18,
    fat: 16,
    fiber: 9.5,
    defaultMeal: "siang",
    tip: "Minta bumbu kacang dituang secukupnya dan skip kerupuk/bakwan supaya komposisi gizinya tetap bersih."
  },
  {
    id: "warteg-padang-smart",
    name: "Warteg & RM Padang (Smart Pick)",
    category: "lokal",
    categoryLabel: "Kuliner Lokal Hemat",
    availability: "Mudah Ditemukan di Mana Saja",
    description: "Makan di warteg atau rumah makan Padang tetap bisa sehat asalkan pintar memilih cara pengolahan lauk dan porsi nasinya.",
    recommendedMenu: "Nasi 1/2 Porsi + Ikan Bakar/Ayam Pop + Daun Singkong/Tumis Kangkung",
    calories: 460,
    carbs: 45,
    protein: 31,
    fat: 16,
    fiber: 6.5,
    defaultMeal: "siang",
    tip: "Utamakan lauk kukus, pepes, bakar, atau rebus; ambil sayur hijau dua kali lebih banyak dan minta kuah santan dipisah."
  }
];

const QUICK_SNACKS_DATA = [
  {
    id: "snack-edamame",
    name: "Edamame Rebus",
    where: "Supermarket / Kedai Jepang",
    portion: "1 cup (150 g)",
    calories: 180,
    carbs: 14,
    protein: 17,
    fat: 7,
    fiber: 8,
    note: "Tinggi protein nabati & serat, bikin kenyang tanpa ngantuk."
  },
  {
    id: "snack-yogurt-buah",
    name: "Greek Yogurt Plain + Buah Potong",
    where: "Minimarket / Supermarket",
    portion: "1 cup",
    calories: 165,
    carbs: 19,
    protein: 12,
    fat: 4,
    fiber: 3.5,
    note: "Probiotik bagus untuk pencernaan; pilih varian tanpa gula tambahan."
  },
  {
    id: "snack-ubi-cilembu",
    name: "Ubi Cilembu / Singkong Kukus",
    where: "Pasar / Minimarket",
    portion: "1 buah sedang",
    calories: 145,
    carbs: 34,
    protein: 2.5,
    fat: 0.3,
    fiber: 4.5,
    note: "Manis alami dengan energi tahan lama sebelum olahraga atau kerja."
  },
  {
    id: "snack-telur-pisang",
    name: "2 Telur Rebus + 1 Pisang",
    where: "Minimarket / Warung",
    portion: "1 paket",
    calories: 245,
    carbs: 27,
    protein: 13.5,
    fat: 10,
    fiber: 3,
    note: "Kombinasi protein + kalium paling praktis dan hemat."
  },
  {
    id: "snack-kelapa-murni",
    name: "Air Kelapa Muda Murni (Tanpa Sirup)",
    where: "Penjual Kelapa / Minimarket",
    portion: "1 gelas (300 ml)",
    calories: 60,
    carbs: 15,
    protein: 0.5,
    fat: 0,
    fiber: 0,
    note: "Elektrolit alami sebagai pengganti minuman boba atau soda manis."
  },
  {
    id: "snack-almond-apel",
    name: "Apel Segar + Segenggam Kacang Panggang",
    where: "Minimarket / Toko Buah",
    portion: "1 porsi",
    calories: 175,
    carbs: 22,
    protein: 4.5,
    fat: 8.5,
    fiber: 5,
    note: "Renyah, segar, dan kaya lemak tak jenuh yang baik untuk jantung."
  }
];

const EVERYDAY_HEALTHY_FOODS = [
  {
    id: "everyday-tempe-tahu",
    name: "Tempe & Tahu Bacem / Kukus",
    categoryTag: "Protein Nabati",
    where: "Pasar, Tukang Sayur & Warteg",
    portion: "2 potong sedang (100 g)",
    calories: 195,
    carbs: 11,
    protein: 18,
    fat: 9,
    fiber: 4,
    defaultMeal: "siang",
    note: "Sumber protein nabati murah, kaya probiotik alami dari fermentasi tempe, gampang diolah tanpa banyak minyak."
  },
  {
    id: "everyday-ikan-kembung",
    name: "Ikan Kembung Bakar / Pindang",
    categoryTag: "Protein & Omega-3",
    where: "Pasar Tradisional & RM Lokal",
    portion: "1 ekor sedang",
    calories: 185,
    carbs: 0,
    protein: 24,
    fat: 9.5,
    fiber: 0,
    defaultMeal: "siang",
    note: "Ikan lokal yang super terjangkau dengan kandungan omega-3 tinggi untuk kesehatan jantung dan otak."
  },
  {
    id: "everyday-telur-rebus",
    name: "Telur Ayam Rebus",
    categoryTag: "Protein Praktis",
    where: "Warung, Minimarket & Pasar",
    portion: "2 butir",
    calories: 155,
    carbs: 1.2,
    protein: 13,
    fat: 10.5,
    fiber: 0,
    defaultMeal: "sarapan",
    note: "Protein lengkap paling mudah didapat di mana saja, cocok buat sarapan atau pelengkap makan siang."
  },
  {
    id: "everyday-sayur-bening",
    name: "Sayur Bening Bayam & Jagung",
    categoryTag: "Sayuran Hijau",
    where: "Tukang Sayur & Warteg",
    portion: "1 mangkok",
    calories: 95,
    carbs: 18,
    protein: 3.5,
    fat: 1,
    fiber: 4.5,
    defaultMeal: "siang",
    note: "Rendah kalori, kaya zat besi, folat, dan serat tanpa tambahan santan atau minyak goreng."
  },
  {
    id: "everyday-tumis-kangkung",
    name: "Tumis Kangkung / Capcay Kuah",
    categoryTag: "Sayur Harian",
    where: "Warteg, Kaki Lima & Pasar",
    portion: "1 porsi",
    calories: 130,
    carbs: 14,
    protein: 4.5,
    fat: 6,
    fiber: 5,
    defaultMeal: "malam",
    note: "Menu sayur yang hampir selalu tersedia di warung makan mana pun untuk memenuhi kebutuhan serat harian."
  },
  {
    id: "everyday-jagung-singkong",
    name: "Jagung Manis Rebus / Nasi Merah",
    categoryTag: "Karbo Kompleks",
    where: "Pasar, Penjual Jagung & Supermarket",
    portion: "1 tongkol / 100 g nasi merah",
    calories: 130,
    carbs: 28,
    protein: 3.5,
    fat: 1,
    fiber: 3.5,
    defaultMeal: "siang",
    note: "Memberi energi lebih stabil dan serat lebih tinggi dibanding nasi putih biasa."
  },
  {
    id: "everyday-pepaya",
    name: "Buah Pepaya Potong Segar",
    categoryTag: "Buah Lokal",
    where: "Tukang Buah, Pasar & Minimarket",
    portion: "1 piring kecil (150 g)",
    calories: 65,
    carbs: 16,
    protein: 0.8,
    fat: 0.2,
    fiber: 3,
    defaultMeal: "camilan",
    note: "Kaya vitamin C, beta-karoten, dan enzim papain yang sangat bagus untuk kelancaran pencernaan."
  },
  {
    id: "everyday-jambu-pisang",
    name: "Jambu Biji Merah / Pisang Cavendish",
    categoryTag: "Buah Lokal",
    where: "Pasar, Toko Buah & Minimarket",
    portion: "1 buah sedang",
    calories: 105,
    carbs: 26,
    protein: 1.5,
    fat: 0.4,
    fiber: 4.5,
    defaultMeal: "camilan",
    note: "Jambu biji punya vitamin C tinggi untuk daya tahan tubuh, sementara pisang kaya kalium untuk pemulihan energi."
  },
  {
    id: "everyday-karedok-lalapan",
    name: "Karedok / Lalapan Sayur Segar + Sambal",
    categoryTag: "Sayur Segar",
    where: "Warung Sunda, Pecel Lele & Pasar",
    portion: "1 porsi",
    calories: 165,
    carbs: 18,
    protein: 5.5,
    fat: 8,
    fiber: 6,
    defaultMeal: "malam",
    note: "Sayuran mentah segar seperti timun, kol, kemangi, dan kacang panjang menjaga vitamin tetap utuh."
  }
];

const SEEDED_COMMUNITY_RECIPES = [
  {
    id: "comm-tahu-kukus-jahe",
    name: "Tahu Kukus Jamur Kecap Jahe",
    summary: "Lauk hangat bebas minyak yang wangi jahe dan cocok buat makan malam ringan.",
    tags: ["komunitas", "utama", "cepat", "nabati"],
    defaultMeal: "malam",
    duration: "15 mnt",
    difficulty: "Anak Kos Friendly",
    portion: "1 mangkok",
    calories: 210,
    carbs: 14,
    protein: 17,
    fat: 9.5,
    fiber: 4.5,
    ingredients: [
      "150 g tahu putih potong kotak",
      "100 g jamur tiram suwir bersih",
      "1 ruas jahe iris korek api & 2 siung bawang putih cincang",
      "1 sdm kecap asin, 1/2 sdt minyak wijen/goreng, daun bawang"
    ],
    steps: [
      "Tata tahu dan jamur tiram di mangkok tahan panas.",
      "Taburkan jahe, bawang putih, kecap asin, dan sejumput lada di atasnya.",
      "Kukus selama 12 menit hingga matang, lalu taburi daun bawang iris."
    ],
    tip: "Bisa dikukus langsung di atas nasi yang hampir matang di rice cooker biar super hemat waktu!",
    isCommunity: true,
    authorId: "seed-sari",
    authorName: "Sari Lestari",
    authorUsername: "sari_green",
    likes: 14,
    likedBy: [],
    createdAt: "2026-12-08T10:00:00Z"
  },
  {
    id: "comm-nasi-oatmeal-jamur",
    name: "Bubur Oatmeal Gurih Ayam & Jamur",
    summary: "Oatmeal dimasak gurih ala bubur ayam hangat dengan potongan wortel dan jamur.",
    tags: ["komunitas", "sarapan", "cepat"],
    defaultMeal: "sarapan",
    duration: "12 mnt",
    difficulty: "Mudah",
    portion: "1 mangkok",
    calories: 315,
    carbs: 41,
    protein: 20,
    fat: 7.5,
    fiber: 6.5,
    ingredients: [
      "5 sdm oatmeal instan",
      "80 g dada ayam cincang atau suwir matang",
      "50 g jamur kancing/tiram & 2 sdm wortel parut",
      "250 ml air kaldu/air matang, 1 siung bawang putih, garam, lada, daun bawang"
    ],
    steps: [
      "Rebus air bersama bawang putih cincang, ayam, jamur, dan wortel selama 5 menit.",
      "Masukkan oatmeal sambil diaduk hingga mengental seperti bubur selama 3 menit.",
      "Bumbui garam dan lada secukupnya, sajikan dengan irisan daun bawang."
    ],
    tip: "Cocok banget buat yang kurang suka oatmeal manis tapi pengen sarapan tinggi serat.",
    isCommunity: true,
    authorId: "seed-rani",
    authorName: "Rani Wijaya",
    authorUsername: "rani_sehat",
    likes: 21,
    likedBy: [],
    createdAt: "2026-12-08T08:30:00Z"
  },
  {
    id: "comm-es-timun-nipis",
    name: "Es Timun Serut Selasih Jeruk Nipis",
    summary: "Minuman segar pelepas dahaga pengganti es teh manis atau sirup kemasan.",
    tags: ["komunitas", "sarapan", "cepat", "nabati"],
    defaultMeal: "camilan",
    duration: "5 mnt",
    difficulty: "Anak Kos Friendly",
    portion: "1 gelas besar",
    calories: 55,
    carbs: 13,
    protein: 1,
    fat: 0.2,
    fiber: 2,
    ingredients: [
      "1 buah timun segar, kupas dan serut kasar",
      "1 sdt biji selasih (rendam air hangat hingga mengembang)",
      "Perasan 1 buah jeruk nipis",
      "250 ml air dingin + 1 sdt madu murni (opsional)"
    ],
    steps: [
      "Masukkan serutan timun dan selasih ke dalam gelas besar.",
      "Tambahkan perasan jeruk nipis, air dingin, dan sedikit madu jika suka.",
      "Aduk rata dan sajikan dingin."
    ],
    tip: "Tanpa tambahan gula pasir, minuman ini bikin tubuh tetap terhidrasi dengan kalori sangat rendah.",
    isCommunity: true,
    authorId: "seed-bima",
    authorName: "Bima Pratama",
    authorUsername: "bima_fit",
    likes: 9,
    likedBy: [],
    createdAt: "2026-12-07T16:15:00Z"
  }
];

const RING_CIRCUMFERENCE = 2 * Math.PI * 74;

const state = {
  activeView: "tracker",
  currentDate: getLocalDateKey(new Date()),
  selectedMealCategory: "sarapan",
  searchQuery: "",
  recipeFilter: "semua",
  recipeSearch: "",
  placeFilter: "semua",
  placeSearch: "",
  currentUser: loadCurrentSession(),
  accounts: loadAccounts(),
  communityRecipes: loadCommunityRecipes(),
  pendingActionAfterAuth: null,
  logs: {},
  targets: { ...DEFAULT_TARGETS },
  profile: { ...DEFAULT_PROFILE },
  budget: DEFAULT_BUDGET,
  _suggestPlan: []
};

let cloudReady = false;

function getScopedStorageKey(baseKey) {
  return state.currentUser ? `${baseKey}::${state.currentUser.id}` : baseKey;
}

function loadAccounts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ACCOUNTS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveAccounts() {
  localStorage.setItem(STORAGE_KEYS.ACCOUNTS, JSON.stringify(state.accounts));
}

function loadCurrentSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveCurrentSession(user) {
  if (user) {
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  }
}

function loadCommunityRecipes() {
  try {
    const seeded = localStorage.getItem(STORAGE_KEYS.COMMUNITY_SEEDED);
    const raw = localStorage.getItem(STORAGE_KEYS.COMMUNITY_RECIPES);
    if (!seeded) {
      localStorage.setItem(STORAGE_KEYS.COMMUNITY_RECIPES, JSON.stringify(SEEDED_COMMUNITY_RECIPES));
      localStorage.setItem(STORAGE_KEYS.COMMUNITY_SEEDED, "1");
      return [...SEEDED_COMMUNITY_RECIPES];
    }
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [...SEEDED_COMMUNITY_RECIPES];
  }
}

function saveCommunityRecipes() {
  localStorage.setItem(STORAGE_KEYS.COMMUNITY_RECIPES, JSON.stringify(state.communityRecipes));
}

function getLocalDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function shiftDateKey(dateKey, offsetDays) {
  const [y, m, d] = dateKey.split("-").map(Number);
  const dt = new Date(y, m - 1, d + offsetDays);
  return getLocalDateKey(dt);
}

function formatReadableDate(dateKey) {
  const todayKey = getLocalDateKey(new Date());
  const yesterdayKey = shiftDateKey(todayKey, -1);
  const tomorrowKey = shiftDateKey(todayKey, 1);

  if (dateKey === todayKey) return "Hari Ini";
  if (dateKey === yesterdayKey) return "Kemarin";
  if (dateKey === tomorrowKey) return "Besok";

  const [y, m, d] = dateKey.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

function loadLogs() {
  try {
    const raw = localStorage.getItem(getScopedStorageKey(STORAGE_KEYS.LOGS));
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveLogs() {
  localStorage.setItem(getScopedStorageKey(STORAGE_KEYS.LOGS), JSON.stringify(state.logs));
  if (cloudReady && Cloud.enabled) Cloud.schedulePush({ logs: state.logs });
}

function loadTargets() {
  try {
    const raw = localStorage.getItem(getScopedStorageKey(STORAGE_KEYS.TARGETS));
    return raw ? { ...DEFAULT_TARGETS, ...JSON.parse(raw) } : { ...DEFAULT_TARGETS };
  } catch {
    return { ...DEFAULT_TARGETS };
  }
}

function saveTargets() {
  localStorage.setItem(getScopedStorageKey(STORAGE_KEYS.TARGETS), JSON.stringify(state.targets));
  if (cloudReady && Cloud.enabled) Cloud.schedulePush({ targets: state.targets });
}

function loadProfile() {
  try {
    const raw = localStorage.getItem(getScopedStorageKey(STORAGE_KEYS.PROFILE));
    return raw ? { ...DEFAULT_PROFILE, ...JSON.parse(raw) } : { ...DEFAULT_PROFILE };
  } catch {
    return { ...DEFAULT_PROFILE };
  }
}

function saveProfile() {
  localStorage.setItem(getScopedStorageKey(STORAGE_KEYS.PROFILE), JSON.stringify(state.profile));
  if (cloudReady && Cloud.enabled) Cloud.schedulePush({ profile: state.profile });
}

function loadBudget() {
  try {
    const raw = localStorage.getItem(getScopedStorageKey(STORAGE_KEYS.BUDGET));
    return raw != null ? Number(JSON.parse(raw)) || DEFAULT_BUDGET : DEFAULT_BUDGET;
  } catch {
    return DEFAULT_BUDGET;
  }
}

function saveBudget() {
  localStorage.setItem(getScopedStorageKey(STORAGE_KEYS.BUDGET), JSON.stringify(state.budget));
  if (cloudReady && Cloud.enabled) Cloud.schedulePush({ budget: state.budget });
}

function formatRupiah(value) {
  const n = Math.round(Number(value) || 0);
  return `Rp${Math.abs(n).toLocaleString("id-ID")}`;
}

function estimatePrice(calories) {
  const c = Number(calories) || 0;
  const rounded = Math.round((c * 45) / 500) * 500;
  return Math.max(3000, rounded);
}

function getItemPrice(item) {
  if (item && typeof item.price === "number") return item.price;
  return estimatePrice(item ? item.calories : 0);
}

function inferFoodEmoji(name = "") {
  const n = String(name).toLowerCase();
  if (/nasi|beras|lontong|ketupat/.test(n)) return "🍚";
  if (/ayam|daging|sapi|kambing/.test(n)) return "🍗";
  if (/ikan|udang|seafood|tongkol|salmon/.test(n)) return "🐟";
  if (/telur/.test(n)) return "🥚";
  if (/tempe/.test(n)) return "🟤";
  if (/tahu/.test(n)) return "⚪";
  if (/brokoli|sayur|bayam|kangkung|kol|wortel|buncis|timun|tomat|labu/.test(n)) return "🥬";
  if (/pisang/.test(n)) return "🍌";
  if (/apel/.test(n)) return "🍎";
  if (/mangga/.test(n)) return "🥭";
  if (/pepaya/.test(n)) return "🍈";
  if (/semangka|melon/.test(n)) return "🍉";
  if (/jeruk/.test(n)) return "🍊";
  if (/susu|yogurt|yoghurt/.test(n)) return "🥛";
  if (/roti|gandum|oat/.test(n)) return "🍞";
  if (/kacang|almond|kenari/.test(n)) return "🥜";
  if (/air|minum/.test(n)) return "💧";
  if (/salad/.test(n)) return "🥗";
  return "🍽️";
}

const PORTION_PHOTOS = [
  [/nasi goreng/i, "assets/portion/nasi-goreng.jpg"],
  [/gado|pecel|karedok/i, "assets/portion/gado-gado.jpg"],
  [/bubur/i, "assets/portion/bubur.jpg"],
  [/capcay|cap cai/i, "assets/portion/capcay.jpg"],
  [/oatmeal|havermut/i, "assets/portion/oatmeal.jpg"],
  [/alpukat|avocado/i, "assets/portion/avocado.jpg"],
  [/smoothie/i, "assets/portion/smoothie.jpg"],
  [/edamame/i, "assets/portion/edamame.jpg"],
  [/yogurt|yoghurt/i, "assets/portion/yogurt.jpg"],
  [/ubi|singkong/i, "assets/portion/ubi.jpg"],
  [/apel|apple/i, "assets/portion/apel.jpg"],
  [/salad/i, "assets/portion/sayur.jpg"],
  [/kembung|ikan|tuna|salmon|udang|seafood|mackerel/i, "assets/portion/ikan.jpg"],
  [/nasi merah|beras merah|brown rice|red rice/i, "assets/portion/nasi-merah.jpg"],
  [/tempe/i, "assets/portion/tempe.jpg"],
  [/tahu/i, "assets/portion/tahu.jpg"],
  [/ayam|daging|sapi|kambing/i, "assets/portion/ayam.jpg"],
  [/telur/i, "assets/portion/telur.jpg"],
  [/pisang|banana/i, "assets/portion/pisang.jpg"],
  [/brokoli|sayur|bayam|kangkung|kol|wortel|buncis|timun|tomat|labu|jagung/i, "assets/portion/sayur.jpg"],
  [/nasi|beras|lontong|ketupat/i, "assets/portion/rice.jpg"]
];

function findPortionPhoto(name = "") {
  for (const [re, file] of PORTION_PHOTOS) {
    if (re.test(name)) return file;
  }
  return null;
}

const UNIT_FACTORS = {
  centong: 1,
  butir: 1,
  potong: 1,
  buah: 1,
  porsi: 1,
  piring: 2.5,
  mangkok: 1.5,
  gelas: 1,
  bungkus: 1,
  lembar: 1,
  biji: 1,
  iris: 1,
  sdm: 0.15,
  sendok: 0.15,
  ons: 1,
  kilogram: 10,
  kg: 10,
  gram: 0.01,
  gr: 0.01,
  g: 0.01
};

const QUICK_FOODS = [
  {
    name: "Nasi goreng",
    aliases: ["nasi goreng"],
    unit: "piring",
    isGreen: false,
    per: { calories: 430, carbs: 55, protein: 12, fat: 15, fiber: 2 }
  },
  {
    name: "Nasi merah",
    aliases: ["nasi merah", "beras merah"],
    unit: "centong",
    isGreen: true,
    per: { calories: 110, carbs: 23, protein: 2.6, fat: 0.9, fiber: 1.8 }
  },
  {
    name: "Nasi putih",
    aliases: ["nasi putih", "nasi"],
    unit: "centong",
    isGreen: false,
    per: { calories: 130, carbs: 28, protein: 2.7, fat: 0.3, fiber: 0.4 }
  },
  {
    name: "Mie goreng",
    aliases: ["mie goreng", "mi goreng", "mie", "mi"],
    unit: "bungkus",
    isGreen: false,
    per: { calories: 380, carbs: 55, protein: 8, fat: 14, fiber: 2 }
  },
  {
    name: "Bubur ayam",
    aliases: ["bubur ayam", "bubur"],
    unit: "porsi",
    isGreen: false,
    per: { calories: 320, carbs: 44, protein: 18, fat: 8, fiber: 2.5 }
  },
  {
    name: "Gado-gado",
    aliases: ["gado gado", "gado-gado", "gado"],
    unit: "porsi",
    isGreen: true,
    per: { calories: 390, carbs: 38, protein: 17, fat: 19, fiber: 9 }
  },
  {
    name: "Orek tempe",
    aliases: ["orek tempe", "orek"],
    unit: "porsi",
    isGreen: true,
    per: { calories: 180, carbs: 12, protein: 9, fat: 11, fiber: 2 }
  },
  {
    name: "Tempe",
    aliases: ["tempe goreng", "tempe bacem", "tempe"],
    unit: "potong",
    isGreen: true,
    per: { calories: 60, carbs: 3, protein: 3.5, fat: 3.5, fiber: 0.5 }
  },
  {
    name: "Tahu",
    aliases: ["tahu goreng", "tahu"],
    unit: "potong",
    isGreen: true,
    per: { calories: 55, carbs: 1.5, protein: 4, fat: 3.5, fiber: 0.3 }
  },
  {
    name: "Telur dadar",
    aliases: ["telur dadar", "telor dadar", "dadar"],
    unit: "butir",
    isGreen: false,
    per: { calories: 120, carbs: 1, protein: 8, fat: 9, fiber: 0 }
  },
  {
    name: "Telur rebus",
    aliases: ["telur rebus", "telor rebus", "telur", "telor"],
    unit: "butir",
    isGreen: true,
    per: { calories: 78, carbs: 0.6, protein: 6.3, fat: 5.3, fiber: 0 }
  },
  {
    name: "Ayam",
    aliases: ["ayam goreng", "ayam bakar", "ayam"],
    unit: "potong",
    isGreen: false,
    per: { calories: 150, carbs: 0, protein: 13, fat: 11, fiber: 0 }
  },
  {
    name: "Ikan",
    aliases: ["ikan goreng", "ikan bakar", "ikan"],
    unit: "potong",
    isGreen: true,
    per: { calories: 110, carbs: 0, protein: 15, fat: 5, fiber: 0 }
  },
  {
    name: "Sayur",
    aliases: ["sayur bening", "tumis sayur", "sayuran", "sayur", "kangkung", "bayam", "brokoli", "sop", "sup"],
    unit: "mangkok",
    isGreen: true,
    per: { calories: 60, carbs: 8, protein: 3, fat: 1.5, fiber: 3 }
  },
  {
    name: "Bakso",
    aliases: ["bakso"],
    unit: "porsi",
    isGreen: false,
    per: { calories: 250, carbs: 20, protein: 15, fat: 12, fiber: 1 }
  },
  {
    name: "Susu",
    aliases: ["susu"],
    unit: "gelas",
    isGreen: true,
    per: { calories: 120, carbs: 12, protein: 6, fat: 4, fiber: 0 }
  },
  {
    name: "Kopi",
    aliases: ["kopi"],
    unit: "gelas",
    isGreen: false,
    per: { calories: 30, carbs: 4, protein: 1, fat: 1, fiber: 0 }
  },
  {
    name: "Teh",
    aliases: ["teh"],
    unit: "gelas",
    isGreen: false,
    per: { calories: 25, carbs: 6, protein: 0, fat: 0, fiber: 0 }
  },
  {
    name: "Air putih",
    aliases: ["air putih", "air mineral", "air"],
    unit: "gelas",
    isGreen: false,
    per: { calories: 0, carbs: 0, protein: 0, fat: 0, fiber: 0 }
  },
  {
    name: "Pisang",
    aliases: ["pisang"],
    unit: "buah",
    isGreen: true,
    per: { calories: 90, carbs: 23, protein: 1, fat: 0.3, fiber: 2.6 }
  },
  {
    name: "Apel",
    aliases: ["apel"],
    unit: "buah",
    isGreen: true,
    per: { calories: 72, carbs: 19, protein: 0.4, fat: 0.2, fiber: 2.4 }
  },
  {
    name: "Jeruk",
    aliases: ["jeruk"],
    unit: "buah",
    isGreen: true,
    per: { calories: 45, carbs: 11, protein: 0.9, fat: 0.1, fiber: 2.3 }
  },
  {
    name: "Roti",
    aliases: ["roti tawar", "roti"],
    unit: "lembar",
    isGreen: false,
    per: { calories: 70, carbs: 12, protein: 2, fat: 1, fiber: 1 }
  },
  {
    name: "Oatmeal",
    aliases: ["oatmeal", "oat"],
    unit: "porsi",
    isGreen: true,
    per: { calories: 150, carbs: 27, protein: 5, fat: 3, fiber: 4 }
  }
];

const QUICK_BASE_PRICES = {
  "Nasi goreng": 15000,
  "Nasi merah": 3000,
  "Nasi putih": 2500,
  "Mie goreng": 8000,
  "Bubur ayam": 10000,
  "Gado-gado": 12000,
  "Orek tempe": 5000,
  "Tempe": 1500,
  "Tahu": 1500,
  "Telur dadar": 5000,
  "Telur rebus": 3000,
  "Ayam": 8000,
  "Ikan": 8000,
  "Sayur": 5000,
  "Bakso": 12000,
  "Susu": 5000,
  "Kopi": 5000,
  "Teh": 3000,
  "Air putih": 1000,
  "Pisang": 2000,
  "Apel": 4000,
  "Jeruk": 2500,
  "Roti": 2000,
  "Oatmeal": 8000
};

function formatQuickQty(qty) {
  if (Number.isInteger(qty)) return String(qty);
  return String(qty).replace(".", ",");
}

const SPOKEN_NUMBERS = {
  setengah: "0,5",
  separuh: "0,5",
  seperempat: "0,25",
  satu: "1",
  dua: "2",
  tiga: "3",
  empat: "4",
  lima: "5",
  enam: "6",
  tujuh: "7",
  delapan: "8",
  sembilan: "9",
  sepuluh: "10"
};

function normalizeSpokenNumbers(s) {
  let out = s.replace(
    /\bse(centong|piring|mangkok|butir|potong|gelas|bungkus|lembar|porsi|biji|iris)\b/g,
    "1 $1"
  );
  return out.replace(
    /\b(setengah|separuh|seperempat|satu|dua|tiga|empat|lima|enam|tujuh|delapan|sembilan|sepuluh)\b/g,
    (m) => SPOKEN_NUMBERS[m] || m
  );
}

function findQuickFoodAt(s, pos) {
  let best = null;
  for (const food of QUICK_FOODS) {
    for (const alias of food.aliases) {
      if (s.startsWith(alias, pos) && (!best || alias.length > best.alias.length)) {
        best = { food, alias };
      }
    }
  }
  return best;
}

function segmentFoodPhrases(s) {
  const segments = [];
  let i = 0;
  let pending = "";
  let current = null;
  while (i < s.length) {
    const match = findQuickFoodAt(s, i);
    if (match) {
      if (current) segments.push(current);
      current = { food: match.food, text: match.alias };
      i += match.alias.length;
    } else {
      if (current) current.text += s[i];
      else pending += s[i];
      i += 1;
    }
  }
  if (current) segments.push(current);
  if (segments.length && pending.trim()) {
    segments[0].text = `${pending} ${segments[0].text}`;
  }
  return segments;
}

function parseQuickLog(text) {
  let s = String(text || "")
    .toLowerCase()
    .replace(/[.;]/g, ",");
  s = normalizeSpokenNumbers(s).trim();
  let mealId = state.selectedMealCategory || "sarapan";

  const mealRules = [
    [/\b(sarapan|pagi|breakfast)\b/, "sarapan"],
    [/\b(makan siang|siang|lunch)\b/, "siang"],
    [/\b(makan malam|malam|dinner)\b/, "malam"],
    [/\b(camilan|ngemil|snack)\b/, "camilan"]
  ];
  for (const [re, id] of mealRules) {
    if (re.test(s)) {
      mealId = id;
      s = s.replace(re, " ");
      break;
    }
  }
  s = s.replace(/\b(makan|menu)\b/g, " ").trim();

  const segments = segmentFoodPhrases(s);
  const items = [];
  const unmatched = [];
  if (!segments.length) {
    if (s) unmatched.push(s);
  } else {
    for (const seg of segments) {
      const item = parseQuickItem(seg.text, seg.food);
      if (item) items.push(item);
    }
  }
  return { mealId, items, unmatched };
}

function parsePriceFromText(text) {
  const unitPattern =
    "centong|butir|potong|buah|porsi|piring|mangkok|gelas|bungkus|lembar|biji|iris|sdm|sendok|ons|kilogram|kg|gram|gr|g";
  const unitAfter = new RegExp(`^\\s*(${unitPattern})\\b`);
  const re = /(?:rp\.?\s*)?(\d+(?:[.,]\d+)*)\s*(rb|ribu|k)?\b/g;
  let m;
  let price = null;
  let cleaned = text;
  while ((m = re.exec(text))) {
    const raw = m[1];
    const suffix = m[2];
    const after = text.slice(re.lastIndex);
    if (!suffix && unitAfter.test(after)) continue;
    let num;
    if (suffix) {
      num = Number(raw.replace(",", ".")) * 1000;
    } else {
      num = Number(raw.replace(/[.,]/g, ""));
    }
    if (!Number.isFinite(num)) continue;
    if (!suffix && num < 500) continue;
    price = Math.round(num);
    cleaned = (text.slice(0, m.index) + " " + after).trim();
    break;
  }
  return { price, cleaned };
}

function parseQuickItem(part, foodOverride) {
  if (!part) return null;
  const food = foodOverride || QUICK_FOODS.find((f) => f.aliases.some((a) => part.includes(a)));
  if (!food) return null;

  const parsedPrice = parsePriceFromText(part);
  const qtyText = parsedPrice.cleaned;

  const unitPattern =
    "(centong|butir|potong|buah|porsi|piring|mangkok|gelas|bungkus|lembar|biji|iris|sdm|sendok|ons|kilogram|kg|gram|gr|g)";
  const m = qtyText.match(new RegExp(`(\\d+(?:[.,]\\d+)?)\\s*${unitPattern}?`));

  let qty = 1;
  let unit = null;
  if (m) {
    qty = Number(m[1].replace(",", ".")) || 1;
    if (m[2]) unit = m[2];
  }

  const factor = unit ? (unit === food.unit ? 1 : UNIT_FACTORS[unit] ?? 1) : 1;
  const mult = qty * factor;
  const basePrice = QUICK_BASE_PRICES[food.name] ?? estimatePrice(food.per.calories);

  return {
    uid: cryptoId(),
    name: food.name,
    portion: `${formatQuickQty(qty)} ${unit || food.unit}`,
    calories: Math.round(food.per.calories * mult),
    carbs: roundNum(food.per.carbs * mult),
    protein: roundNum(food.per.protein * mult),
    fat: roundNum(food.per.fat * mult),
    fiber: roundNum(food.per.fiber * mult),
    isGreen: !!food.isGreen,
    price: parsedPrice.price != null ? parsedPrice.price : Math.round(basePrice * mult)
  };
}

function applyQuickLog() {
  const input = els.quickLogInput;
  if (!input) return;
  const text = input.value.trim();
  if (!text) {
    input.focus();
    return;
  }

  const result = parseQuickLog(text);
  if (!result.items.length) {
    showToast('Belum ada makanan dikenali. Coba: "nasi 2 centong, telur dadar, orek tempe".');
    return;
  }

  const dayData = getDayData();
  for (const item of result.items) {
    dayData[result.mealId].push(item);
  }
  saveLogs();
  renderApp();
  input.value = "";

  const catObj = MEAL_CATEGORIES.find((c) => c.id === result.mealId);
  let msg = `${result.items.length} item ditambahkan ke ${catObj ? catObj.label : result.mealId}`;
  if (result.unmatched.length) msg += ` - belum dikenali: ${result.unmatched.join(", ")}`;
  showToast(msg);
  renderRecentItems();
}

const SpeechRecognitionCtor =
  typeof window !== "undefined"
    ? window.SpeechRecognition || window.webkitSpeechRecognition
    : null;
let speechRecognition = null;
let speechActive = false;
let speechBaseText = "";

function initSpeech() {
  if (!els.micBtn) return;
  if (!SpeechRecognitionCtor) {
    els.micBtn.addEventListener("click", () => {
      showToast("Browser ini belum mendukung input suara. Coba Chrome atau Edge.");
    });
    return;
  }
  els.micBtn.addEventListener("click", toggleSpeech);
}

function toggleSpeech() {
  if (speechActive) stopSpeech();
  else startSpeech();
}

function startSpeech() {
  if (!SpeechRecognitionCtor || !els.quickLogInput) return;
  const rec = new SpeechRecognitionCtor();
  rec.lang = "id-ID";
  rec.interimResults = true;
  rec.continuous = false;
  rec.maxAlternatives = 1;
  speechBaseText = els.quickLogInput.value.trim();

  rec.onstart = () => {
    speechActive = true;
    setMicState(true);
  };
  rec.onresult = (event) => {
    let transcript = "";
    for (let i = 0; i < event.results.length; i += 1) {
      transcript += event.results[i][0].transcript;
      if (event.results[i].isFinal) transcript += " ";
    }
    transcript = transcript.trim();
    els.quickLogInput.value = (speechBaseText ? speechBaseText + " " : "") + transcript;
  };
  rec.onerror = (event) => {
    speechActive = false;
    setMicState(false);
    if (event.error === "no-speech") {
      showToast("Tidak ada suara terdeteksi. Coba lagi.");
    } else if (event.error === "not-allowed" || event.error === "service-not-allowed") {
      showToast("Izin mikrofon ditolak. Aktifkan mikrofon untuk situs ini.");
    } else if (event.error !== "aborted") {
      showToast("Gagal mendengar suara. Coba lagi.");
    }
  };
  rec.onend = () => {
    speechActive = false;
    setMicState(false);
  };

  speechRecognition = rec;
  try {
    rec.start();
  } catch (err) {
    speechActive = false;
    setMicState(false);
  }
}

function stopSpeech() {
  if (speechRecognition) {
    try {
      speechRecognition.stop();
    } catch (err) {
      /* ignore */
    }
  }
}

function setMicState(active) {
  if (!els.micBtn) return;
  els.micBtn.classList.toggle("is-recording", active);
  if (els.micLabel) els.micLabel.textContent = active ? "Stop" : "Suara";
  els.micBtn.setAttribute("aria-pressed", String(active));
  els.micBtn.setAttribute(
    "aria-label",
    active ? "Hentikan rekaman suara" : "Rekam input lewat suara"
  );
}

function getFrequentItems(limit = 8) {
  const freq = new Map();
  const logs = state.logs || {};
  for (const dateKey of Object.keys(logs)) {
    const day = logs[dateKey];
    if (!day) continue;
    for (const cat of MEAL_CATEGORIES) {
      for (const item of day[cat.id] || []) {
        const key = `${item.name}|${item.portion}`;
        const entry = freq.get(key) || { item, count: 0 };
        entry.count += 1;
        freq.set(key, entry);
      }
    }
  }
  return [...freq.values()]
    .sort((a, b) => b.count - a.count)
    .slice(0, limit)
    .map((e) => e.item);
}

function renderRecentItems() {
  const block = els.recentBlock;
  const wrap = els.recentChips;
  if (!block || !wrap) return;
  const items = getFrequentItems(8);
  wrap.innerHTML = "";
  if (!items.length) {
    block.hidden = true;
    return;
  }
  block.hidden = false;
  for (const item of items) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "recent-chip";

    const name = document.createElement("span");
    name.className = "recent-chip-name";
    name.textContent = item.name;

    const cal = document.createElement("span");
    cal.className = "recent-chip-cal";
    cal.textContent = `${Math.round(item.calories)} kkal`;

    chip.append(name, cal);
    chip.title = `Tambah ${item.name} (${item.portion})`;
    chip.addEventListener("click", () => {
      addFoodToDay(state.selectedMealCategory, {
        uid: cryptoId(),
        name: item.name,
        portion: item.portion,
        calories: item.calories,
        carbs: item.carbs,
        protein: item.protein,
        fat: item.fat,
        fiber: item.fiber,
        isGreen: item.isGreen
      });
      renderRecentItems();
    });
    wrap.appendChild(chip);
  }
}

function parsePortionGrams(text = "") {
  const m = String(text).match(/(\d+(?:[.,]\d+)?)\s*(kg|kilogram|g|gram|gr)\b/i);
  if (!m) return null;
  const val = Number(m[1].replace(",", "."));
  if (!val) return null;
  const unit = m[2].toLowerCase();
  if (unit.startsWith("k")) return val * 1000;
  return val;
}

function formatFraction(x) {
  const whole = Math.floor(x);
  const frac = Math.round((x - whole) * 2) / 2;
  if (frac === 0) return String(whole);
  if (frac === 1) return String(whole + 1);
  return whole === 0 ? "½" : `${whole}½`;
}

function gramsToHousehold(grams, name = "") {
  const g = Number(grams);
  if (!g) return null;
  const n = String(name).toLowerCase();
  let base = 100;
  let unit = "kepal";
  if (/nasi|beras|lontong|ketupat/.test(n)) {
    base = 100;
    unit = "centong nasi";
  } else if (/ayam|daging|sapi|kambing|ikan|udang|telur/.test(n)) {
    base = 100;
    unit = "telapak tangan";
  } else if (/tempe|tahu/.test(n)) {
    base = 50;
    unit = "potong sedang";
  } else if (/sayur|brokoli|bayam|kangkung|kol|wortel|buncis|timun|tomat|labu/.test(n)) {
    base = 100;
    unit = "mangkok sayur";
  } else if (/pisang|mangga|pepaya|apel|melon|semangka|jeruk|buah/.test(n)) {
    base = 100;
    unit = "potong buah";
  } else if (/susu|yogurt|yoghurt|air|minum/.test(n)) {
    base = 250;
    unit = "gelas";
  } else if (/roti|gandum|oat/.test(n)) {
    base = 30;
    unit = "lembar";
  } else if (/kacang|almond|kenari/.test(n)) {
    base = 30;
    unit = "genggam";
  }

  const count = g / base;
  const rounded = Math.max(0.5, Math.round(count * 2) / 2);
  return `± ${formatFraction(rounded)} ${unit}`;
}

function portionVisual(name, portionText) {
  const grams = parsePortionGrams(portionText);
  if (!grams) return null;
  return { emoji: inferFoodEmoji(name), grams, hint: gramsToHousehold(grams, name) };
}

function createPortionHint(name, portionText) {
  const visual = portionVisual(name, portionText);
  if (!visual) return null;
  const hint = document.createElement("span");
  hint.className = "portion-hint";
  const photo = findPortionPhoto(name);
  if (photo) {
    const img = document.createElement("img");
    img.className = "portion-thumb";
    img.src = photo;
    img.alt = "";
    img.loading = "lazy";
    hint.appendChild(img);
  } else {
    const emoji = document.createElement("span");
    emoji.textContent = visual.emoji;
    hint.appendChild(emoji);
  }
  const label = document.createElement("span");
  label.textContent = visual.hint;
  hint.appendChild(label);
  hint.title = `Perkiraan visual dari ${visual.grams} gram`;
  return hint;
}

function reloadUserWorkspace() {
  state.logs = loadLogs();
  state.targets = loadTargets();
  state.profile = loadProfile();
  state.budget = loadBudget();
  seedSampleDataIfFirstVisit();
  renderApp();
  renderAccountUI();
  renderRecipes();
}

function mergeCloudRecipes(remote) {
  const byId = new Map();
  SEEDED_COMMUNITY_RECIPES.forEach((recipe) => byId.set(recipe.id, recipe));
  state.communityRecipes.forEach((recipe) => byId.set(recipe.id, recipe));
  remote.forEach((recipe) => {
    if (recipe && recipe.id) byId.set(recipe.id, recipe);
  });
  state.communityRecipes = Array.from(byId.values()).sort(
    (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
  );
  localStorage.setItem(STORAGE_KEYS.COMMUNITY_RECIPES, JSON.stringify(state.communityRecipes));
}

async function syncFromCloud() {
  if (!Cloud.enabled || !state.currentUser) return;
  const row = await Cloud.pullState();
  if (row) {
    state.logs = row.logs || {};
    state.targets = { ...DEFAULT_TARGETS, ...(row.targets || {}) };
    state.profile = { ...DEFAULT_PROFILE, ...(row.profile || {}) };
    state.budget = Number(row.budget) || DEFAULT_BUDGET;
    localStorage.setItem(getScopedStorageKey(STORAGE_KEYS.LOGS), JSON.stringify(state.logs));
    localStorage.setItem(getScopedStorageKey(STORAGE_KEYS.TARGETS), JSON.stringify(state.targets));
    localStorage.setItem(getScopedStorageKey(STORAGE_KEYS.PROFILE), JSON.stringify(state.profile));
    localStorage.setItem(getScopedStorageKey(STORAGE_KEYS.BUDGET), JSON.stringify(state.budget));
  }
  const recipes = await Cloud.listRecipes();
  if (recipes) mergeCloudRecipes(recipes);
  cloudReady = true;
}

function createEmptyDay() {
  return {
    sarapan: [],
    siang: [],
    malam: [],
    camilan: [],
    water: 0
  };
}

function getDayData(dateKey = state.currentDate) {
  if (!state.logs[dateKey]) {
    state.logs[dateKey] = createEmptyDay();
  }
  return state.logs[dateKey];
}

function seedSampleDataIfFirstVisit() {
  const seedKey = getScopedStorageKey(STORAGE_KEYS.SEEDED);
  if (localStorage.getItem(seedKey)) return;

  const today = getLocalDateKey(new Date());
  state.logs[today] = createSampleDayData();
  saveLogs();
  localStorage.setItem(seedKey, "1");
}

function createSampleDayData() {
  const pick = (id) => {
    const item = FOOD_DATABASE.find((f) => f.id === id);
    return {
      uid: cryptoId(),
      name: item.name,
      portion: item.portion,
      calories: item.calories,
      carbs: item.carbs,
      protein: item.protein,
      fat: item.fat,
      fiber: item.fiber,
      isGreen: item.isGreen
    };
  };

  return {
    sarapan: [pick("roti-alpukat-telur")],
    siang: [pick("pecel-tempe")],
    malam: [pick("capcay-tahu")],
    camilan: [pick("edamame")],
    water: 5
  };
}

function cryptoId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function roundNum(val) {
  return Math.round(val * 10) / 10;
}

function computeDayTotals(dayData) {
  const totals = {
    calories: 0,
    carbs: 0,
    protein: 0,
    fat: 0,
    fiber: 0,
    spent: 0,
    itemsCount: 0,
    greenItemsCount: 0
  };

  for (const cat of MEAL_CATEGORIES) {
    for (const item of dayData[cat.id]) {
      totals.calories += Number(item.calories) || 0;
      totals.carbs += Number(item.carbs) || 0;
      totals.protein += Number(item.protein) || 0;
      totals.fat += Number(item.fat) || 0;
      totals.fiber += Number(item.fiber) || 0;
      totals.spent += getItemPrice(item);
      totals.itemsCount += 1;
      if (item.isGreen) totals.greenItemsCount += 1;
    }
  }

  return {
    calories: Math.round(totals.calories),
    carbs: roundNum(totals.carbs),
    protein: roundNum(totals.protein),
    fat: roundNum(totals.fat),
    fiber: roundNum(totals.fiber),
    spent: Math.round(totals.spent),
    itemsCount: totals.itemsCount,
    greenItemsCount: totals.greenItemsCount
  };
}

function computeGreenScore(totals, dayData) {
  if (totals.itemsCount === 0) {
    return {
      score: 0,
      title: "Mulai Catat Menu Sehat",
      desc: "Tambahkan makanan kaya sayur, buah, atau protein seimbang untuk menaikkan skor."
    };
  }

  const greenRatio = totals.greenItemsCount / totals.itemsCount;
  const fiberRatio = Math.min(1, totals.fiber / Math.max(1, state.targets.fiber));
  const proteinRatio = Math.min(1, totals.protein / Math.max(1, state.targets.protein));
  const waterRatio = Math.min(1, (dayData.water || 0) / 8);

  const rawScore = greenRatio * 45 + fiberRatio * 25 + proteinRatio * 15 + waterRatio * 15;
  const score = Math.min(100, Math.round(rawScore));

  if (score >= 80) {
    return {
      score,
      title: "Piring Hijau Optimal!",
      desc: "Kombinasi sayur, serat, protein, dan hidrasimu hari ini sangat terjaga."
    };
  }
  if (score >= 55) {
    return {
      score,
      title: "Sudah Cukup Baik",
      desc: "Teruskan! Tambah sedikit sayuran berserat atau air putih agar makin seimbang."
    };
  }
  return {
    score,
    title: "Bisa Ditingkatkan Lagi",
    desc: "Coba selipkan lauk nabati, buah segar, atau sayuran hijau di waktu makan berikutnya."
  };
}

function computeTargetsFromProfile(profile) {
  const weight = Number(profile.weight);
  const height = Number(profile.height);
  const age = Number(profile.age);
  const activity = Number(profile.activity) || 1.55;
  if (!weight || !height || !age) return null;

  let bmr = 10 * weight + 6.25 * height - 5 * age;
  bmr += profile.sex === "female" ? -161 : 5;

  let tdee = bmr * activity;
  if (profile.goal === "lose") tdee -= 400;
  else if (profile.goal === "gain") tdee += 300;

  const calories = Math.max(1200, Math.round(tdee / 10) * 10);
  const protein = Math.round(weight * 1.6);
  const fat = Math.max(20, Math.round((calories * 0.27) / 9));
  const carbs = Math.max(20, Math.round((calories - protein * 4 - fat * 9) / 4));
  const fiber = Math.max(15, Math.round((calories / 1000) * 14));

  return { calories, carbs, protein, fat, fiber };
}

function openSuggestModal() {
  els.suggestModal.hidden = false;
  renderSuggestions();
}

function closeSuggestModal() {
  els.suggestModal.hidden = true;
}

function renderSuggestions() {
  const day = getDayData();
  const totals = computeDayTotals(day);
  const remCal = Math.max(0, state.targets.calories - totals.calories);
  const remBudget = Math.max(0, state.budget - totals.spent);

  const meals = [
    { id: "sarapan", label: "Sarapan", cats: ["sarapan"] },
    { id: "siang", label: "Makan Siang", cats: ["utama"] },
    { id: "malam", label: "Makan Malam", cats: ["utama", "nabati"] },
    { id: "camilan", label: "Camilan", cats: ["camilan"] }
  ];

  let calLeft = remCal;
  let budgetLeft = remBudget;
  const plan = [];

  for (const meal of meals) {
    if ((day[meal.id] || []).length > 0) continue;
    const options = FOOD_DATABASE.filter((f) => meal.cats.includes(f.category));
    if (options.length === 0) continue;

    const fits = options.filter(
      (f) => estimatePrice(f.calories) <= budgetLeft && f.calories <= calLeft
    );

    let chosen;
    if (fits.length > 0) {
      fits.sort((a, b) => b.calories - a.calories);
      const topN = fits.slice(0, Math.min(3, fits.length));
      chosen = topN[Math.floor(Math.random() * topN.length)];
    } else {
      chosen = options.slice().sort((a, b) => estimatePrice(a.calories) - estimatePrice(b.calories))[0];
    }

    const price = estimatePrice(chosen.calories);
    plan.push({ mealId: meal.id, mealLabel: meal.label, food: chosen, price });
    calLeft -= chosen.calories;
    budgetLeft -= price;
  }

  els.suggestSummary.innerHTML = "";
  const sum = document.createElement("p");
  sum.className = "suggest-summary-text";
  sum.textContent = `Sisa hari ini: ${remCal.toLocaleString("id-ID")} kkal • Budget ${formatRupiah(
    remBudget
  )}`;
  els.suggestSummary.appendChild(sum);

  els.suggestList.innerHTML = "";
  state._suggestPlan = plan;

  if (plan.length === 0) {
    const empty = document.createElement("div");
    empty.className = "meal-empty";
    empty.textContent =
      "Semua waktu makan sudah terisi, atau sisa kalori/budget sudah habis. Kosongkan salah satu atau naikkan budget dulu ya.";
    els.suggestList.appendChild(empty);
    els.suggestAddAllBtn.disabled = true;
    return;
  }

  els.suggestAddAllBtn.disabled = false;
  for (const p of plan) {
    const card = document.createElement("div");
    card.className = "suggest-item";

    const info = document.createElement("div");
    info.className = "suggest-item-info";
    const title = document.createElement("h4");
    title.textContent = p.food.name;
    const meta = document.createElement("p");
    meta.textContent = `${p.mealLabel} • ${p.food.portion} • ${p.food.calories} kkal • ${formatRupiah(
      p.price
    )}`;
    info.append(title, meta);

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-primary btn-sm";
    addBtn.textContent = "Tambah";
    addBtn.addEventListener("click", () => addSuggested(p));

    card.append(info, addBtn);
    els.suggestList.appendChild(card);
  }
}

function addSuggested(planItem) {
  addFoodToDay(planItem.mealId, {
    uid: cryptoId(),
    name: planItem.food.name,
    portion: planItem.food.portion,
    calories: planItem.food.calories,
    carbs: planItem.food.carbs,
    protein: planItem.food.protein,
    fat: planItem.food.fat,
    fiber: planItem.food.fiber,
    isGreen: planItem.food.isGreen,
    price: planItem.price
  });
  renderSuggestions();
}

function addAllSuggested() {
  const plan = state._suggestPlan || [];
  if (plan.length === 0) return;
  const day = getDayData();
  for (const p of plan) {
    day[p.mealId].push({
      uid: cryptoId(),
      name: p.food.name,
      portion: p.food.portion,
      calories: p.food.calories,
      carbs: p.food.carbs,
      protein: p.food.protein,
      fat: p.food.fat,
      fiber: p.food.fiber,
      isGreen: p.food.isGreen,
      price: p.price
    });
  }
  saveLogs();
  renderApp();
  renderSuggestions();
  showToast("Semua saran menu ditambahkan ke catatan!");
}

/* DOM References */
const els = {
  datePicker: document.getElementById("datePicker"),
  prevDayBtn: document.getElementById("prevDayBtn"),
  nextDayBtn: document.getElementById("nextDayBtn"),
  heroDateLabel: document.getElementById("heroDateLabel"),
  heroInsightText: document.getElementById("heroInsightText"),
  calorieRingProgress: document.getElementById("calorieRingProgress"),
  totalCaloriesValue: document.getElementById("totalCaloriesValue"),
  targetCaloriesLabel: document.getElementById("targetCaloriesLabel"),
  remainingCaloriesValue: document.getElementById("remainingCaloriesValue"),
  totalItemsValue: document.getElementById("totalItemsValue"),
  calorieStatusChip: document.getElementById("calorieStatusChip"),
  macroCompletenessLabel: document.getElementById("macroCompletenessLabel"),
  carbsCurrent: document.getElementById("carbsCurrent"),
  carbsTarget: document.getElementById("carbsTarget"),
  carbsBar: document.getElementById("carbsBar"),
  proteinCurrent: document.getElementById("proteinCurrent"),
  proteinTarget: document.getElementById("proteinTarget"),
  proteinBar: document.getElementById("proteinBar"),
  fatCurrent: document.getElementById("fatCurrent"),
  fatTarget: document.getElementById("fatTarget"),
  fatBar: document.getElementById("fatBar"),
  fiberCurrent: document.getElementById("fiberCurrent"),
  fiberTarget: document.getElementById("fiberTarget"),
  fiberBar: document.getElementById("fiberBar"),
  greenScoreValue: document.getElementById("greenScoreValue"),
  greenScoreTitle: document.getElementById("greenScoreTitle"),
  greenScoreDesc: document.getElementById("greenScoreDesc"),
  waterCountLabel: document.getElementById("waterCountLabel"),
  waterGlasses: document.getElementById("waterGlasses"),
  addWaterBtn: document.getElementById("addWaterBtn"),
  removeWaterBtn: document.getElementById("removeWaterBtn"),
  mealsGrid: document.getElementById("mealsGrid"),
  mealModal: document.getElementById("mealModal"),
  closeMealModalBtn: document.getElementById("closeMealModalBtn"),
  quickAddBtn: document.getElementById("quickAddBtn"),
  heroAddMealBtn: document.getElementById("heroAddMealBtn"),
  clearDayBtn: document.getElementById("clearDayBtn"),
  mealCategoryPills: document.getElementById("mealCategoryPills"),
  tabPresetBtn: document.getElementById("tabPresetBtn"),
  tabCustomBtn: document.getElementById("tabCustomBtn"),
  presetTabPanel: document.getElementById("presetTabPanel"),
  customFoodForm: document.getElementById("customFoodForm"),
  foodSearchInput: document.getElementById("foodSearchInput"),
  presetFoodList: document.getElementById("presetFoodList"),
  customName: document.getElementById("customName"),
  customPortion: document.getElementById("customPortion"),
  customCalories: document.getElementById("customCalories"),
  customCarbs: document.getElementById("customCarbs"),
  customProtein: document.getElementById("customProtein"),
  customFat: document.getElementById("customFat"),
  customFiber: document.getElementById("customFiber"),
  customPrice: document.getElementById("customPrice"),
  customIsGreen: document.getElementById("customIsGreen"),
  targetModal: document.getElementById("targetModal"),
  openTargetsBtn: document.getElementById("openTargetsBtn"),
  closeTargetModalBtn: document.getElementById("closeTargetModalBtn"),
  targetForm: document.getElementById("targetForm"),
  targetCaloriesInput: document.getElementById("targetCaloriesInput"),
  targetCarbsInput: document.getElementById("targetCarbsInput"),
  targetProteinInput: document.getElementById("targetProteinInput"),
  targetFatInput: document.getElementById("targetFatInput"),
  targetFiberInput: document.getElementById("targetFiberInput"),
  defaultTargetsBtn: document.getElementById("defaultTargetsBtn"),
  viewTabs: document.querySelectorAll(".view-tab"),
  trackerView: document.getElementById("trackerView"),
  recipesView: document.getElementById("recipesView"),
  placesView: document.getElementById("placesView"),
  jumpToRecipesBtn: document.getElementById("jumpToRecipesBtn"),
  jumpToPlacesBtn: document.getElementById("jumpToPlacesBtn"),
  recipeSearchInput: document.getElementById("recipeSearchInput"),
  recipeFilterChips: document.getElementById("recipeFilterChips"),
  recipesGrid: document.getElementById("recipesGrid"),
  placeSearchInput: document.getElementById("placeSearchInput"),
  placeFilterChips: document.getElementById("placeFilterChips"),
  placesGrid: document.getElementById("placesGrid"),
  everydayFoodsGrid: document.getElementById("everydayFoodsGrid"),
  quickSnacksGrid: document.getElementById("quickSnacksGrid"),
  recipeModal: document.getElementById("recipeModal"),
  closeRecipeModalBtn: document.getElementById("closeRecipeModalBtn"),
  recipeModalTitle: document.getElementById("recipeModalTitle"),
  recipeModalMeta: document.getElementById("recipeModalMeta"),
  recipeModalBody: document.getElementById("recipeModalBody"),
  accountNavBtn: document.getElementById("accountNavBtn"),
  openShareRecipeBtn: document.getElementById("openShareRecipeBtn"),
  communityStatusText: document.getElementById("communityStatusText"),
  communityAuthShortcutBtn: document.getElementById("communityAuthShortcutBtn"),
  authModal: document.getElementById("authModal"),
  authModalTitle: document.getElementById("authModalTitle"),
  authModalSub: document.getElementById("authModalSub"),
  closeAuthModalBtn: document.getElementById("closeAuthModalBtn"),
  authFormsWrapper: document.getElementById("authFormsWrapper"),
  tabLoginBtn: document.getElementById("tabLoginBtn"),
  tabRegisterBtn: document.getElementById("tabRegisterBtn"),
  authErrorMsg: document.getElementById("authErrorMsg"),
  loginForm: document.getElementById("loginForm"),
  loginIdentifier: document.getElementById("loginIdentifier"),
  loginPassword: document.getElementById("loginPassword"),
  registerForm: document.getElementById("registerForm"),
  regName: document.getElementById("regName"),
  regUsername: document.getElementById("regUsername"),
  regEmail: document.getElementById("regEmail"),
  regPassword: document.getElementById("regPassword"),
  profilePanel: document.getElementById("profilePanel"),
  profileAvatar: document.getElementById("profileAvatar"),
  profileName: document.getElementById("profileName"),
  profileHandle: document.getElementById("profileHandle"),
  profileEmail: document.getElementById("profileEmail"),
  profileRecipeCount: document.getElementById("profileRecipeCount"),
  profileLikesCount: document.getElementById("profileLikesCount"),
  profileShareRecipeBtn: document.getElementById("profileShareRecipeBtn"),
  logoutBtn: document.getElementById("logoutBtn"),
  shareRecipeModal: document.getElementById("shareRecipeModal"),
  closeShareRecipeModalBtn: document.getElementById("closeShareRecipeModalBtn"),
  cancelShareRecipeBtn: document.getElementById("cancelShareRecipeBtn"),
  shareRecipeForm: document.getElementById("shareRecipeForm"),
  shareTitle: document.getElementById("shareTitle"),
  shareMealType: document.getElementById("shareMealType"),
  shareSummary: document.getElementById("shareSummary"),
  sharePortion: document.getElementById("sharePortion"),
  shareDifficulty: document.getElementById("shareDifficulty"),
  shareCalories: document.getElementById("shareCalories"),
  shareCarbs: document.getElementById("shareCarbs"),
  shareProtein: document.getElementById("shareProtein"),
  shareFat: document.getElementById("shareFat"),
  shareFiber: document.getElementById("shareFiber"),
  shareIngredients: document.getElementById("shareIngredients"),
  shareSteps: document.getElementById("shareSteps"),
  shareTip: document.getElementById("shareTip"),
  shareIsQuick: document.getElementById("shareIsQuick"),
  shareIsPlant: document.getElementById("shareIsPlant"),
  budgetRemainingValue: document.getElementById("budgetRemainingValue"),
  quickLogInput: document.getElementById("quickLogInput"),
  quickLogBtn: document.getElementById("quickLogBtn"),
  micBtn: document.getElementById("micBtn"),
  micLabel: document.getElementById("micLabel"),
  recentBlock: document.getElementById("recentBlock"),
  recentChips: document.getElementById("recentChips"),
  suggestMenuBtn: document.getElementById("suggestMenuBtn"),
  suggestModal: document.getElementById("suggestModal"),
  closeSuggestModalBtn: document.getElementById("closeSuggestModalBtn"),
  suggestSummary: document.getElementById("suggestSummary"),
  suggestList: document.getElementById("suggestList"),
  suggestAddAllBtn: document.getElementById("suggestAddAllBtn"),
  suggestRerollBtn: document.getElementById("suggestRerollBtn"),
  profileWeight: document.getElementById("profileWeight"),
  profileHeight: document.getElementById("profileHeight"),
  profileAge: document.getElementById("profileAge"),
  profileSex: document.getElementById("profileSex"),
  profileActivity: document.getElementById("profileActivity"),
  profileGoal: document.getElementById("profileGoal"),
  autoTargetBtn: document.getElementById("autoTargetBtn"),
  budgetInput: document.getElementById("budgetInput"),
  toast: document.getElementById("toast")
};

let toastTimer = null;
function showToast(message) {
  els.toast.textContent = message;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.hidden = true;
  }, 2600);
}

/* Render Functions */
function renderApp() {
  const dayData = getDayData();
  const totals = computeDayTotals(dayData);
  const { targets } = state;

  // Date & Hero
  els.datePicker.value = state.currentDate;
  els.heroDateLabel.textContent = formatReadableDate(state.currentDate);

  const calRemaining = targets.calories - totals.calories;
  if (totals.itemsCount === 0) {
    els.heroInsightText.textContent =
      "Belum ada makanan tercatat di tanggal ini. Mulai catat sarapan atau menu pertamamu sekarang.";
  } else if (calRemaining >= 0) {
    els.heroInsightText.textContent = `Kamu sudah mencatat ${totals.itemsCount} menu (${totals.calories} kkal). Masih tersisa ${calRemaining} kkal dari target harianmu.`;
  } else {
    els.heroInsightText.textContent = `Asupan hari ini melewati target sebesar ${Math.abs(calRemaining)} kkal. Imbangi dengan pilihan rendah lemak dan air putih cukup.`;
  }

  // Calorie Ring
  const ratio = Math.min(1, totals.calories / Math.max(1, targets.calories));
  const offset = RING_CIRCUMFERENCE * (1 - ratio);
  els.calorieRingProgress.style.strokeDasharray = `${RING_CIRCUMFERENCE}`;
  els.calorieRingProgress.style.strokeDashoffset = `${offset}`;
  els.calorieRingProgress.style.stroke = calRemaining < 0 ? "#d97706" : "#6bb319";

  els.totalCaloriesValue.textContent = totals.calories.toLocaleString("id-ID");
  els.targetCaloriesLabel.textContent = targets.calories.toLocaleString("id-ID");
  els.totalItemsValue.textContent = `${totals.itemsCount} menu`;

  const budgetLeft = state.budget - totals.spent;
  els.budgetRemainingValue.textContent =
    budgetLeft < 0 ? `-${formatRupiah(-budgetLeft)}` : formatRupiah(budgetLeft);
  els.budgetRemainingValue.classList.toggle("over", budgetLeft < 0);

  if (calRemaining >= 0) {
    els.remainingCaloriesValue.textContent = `${calRemaining.toLocaleString("id-ID")} kkal`;
    els.calorieStatusChip.textContent = totals.calories === 0 ? "Siap Mulai" : "On Track";
    els.calorieStatusChip.classList.remove("over");
  } else {
    els.remainingCaloriesValue.textContent = `+${Math.abs(calRemaining).toLocaleString("id-ID")} kkal`;
    els.calorieStatusChip.textContent = "Melebihi Target";
    els.calorieStatusChip.classList.add("over");
  }

  // Macro Bars
  renderMacroBar(els.carbsCurrent, els.carbsTarget, els.carbsBar, totals.carbs, targets.carbs);
  renderMacroBar(els.proteinCurrent, els.proteinTarget, els.proteinBar, totals.protein, targets.protein);
  renderMacroBar(els.fatCurrent, els.fatTarget, els.fatBar, totals.fat, targets.fat);
  renderMacroBar(els.fiberCurrent, els.fiberTarget, els.fiberBar, totals.fiber, targets.fiber);

  const avgMacroPct = Math.round(
    ((Math.min(1, totals.carbs / Math.max(1, targets.carbs)) +
      Math.min(1, totals.protein / Math.max(1, targets.protein)) +
      Math.min(1, totals.fat / Math.max(1, targets.fat)) +
      Math.min(1, totals.fiber / Math.max(1, targets.fiber))) /
      4) *
      100
  );
  els.macroCompletenessLabel.textContent = `${avgMacroPct}% terpenuhi`;

  // Green Score & Water
  const greenInfo = computeGreenScore(totals, dayData);
  els.greenScoreValue.textContent = greenInfo.score;
  els.greenScoreTitle.textContent = greenInfo.title;
  els.greenScoreDesc.textContent = greenInfo.desc;

  renderWaterTracker(dayData.water || 0);
  renderMealCards(dayData);
}

function renderMacroBar(currentEl, targetEl, barEl, currentVal, targetVal) {
  currentEl.textContent = currentVal;
  targetEl.textContent = targetVal;
  const pct = Math.min(100, (currentVal / Math.max(1, targetVal)) * 100);
  barEl.style.width = `${pct}%`;
}

function renderWaterTracker(waterCount) {
  els.waterCountLabel.textContent = `${waterCount} / 8 gelas`;
  els.waterGlasses.innerHTML = "";
  for (let i = 1; i <= 8; i += 1) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `water-drop${i <= waterCount ? " filled" : ""}`;
    btn.textContent = "💧";
    btn.title = `Set ${i} gelas air`;
    btn.setAttribute("aria-label", `Set ${i} gelas air`);
    btn.addEventListener("click", () => {
      const dayData = getDayData();
      dayData.water = dayData.water === i ? i - 1 : i;
      saveLogs();
      renderApp();
    });
    els.waterGlasses.appendChild(btn);
  }
}

function renderMealCards(dayData) {
  els.mealsGrid.innerHTML = "";

  for (const cat of MEAL_CATEGORIES) {
    const items = dayData[cat.id] || [];
    const catCalories = Math.round(items.reduce((acc, item) => acc + (Number(item.calories) || 0), 0));

    const card = document.createElement("article");
    card.className = "meal-card";

    // Header
    const head = document.createElement("div");
    head.className = "meal-card-head";

    const titleWrap = document.createElement("div");
    titleWrap.className = "meal-title-wrap";

    const iconBox = document.createElement("div");
    iconBox.className = "meal-icon";
    iconBox.textContent = cat.icon;

    const textBox = document.createElement("div");
    const title = document.createElement("h3");
    title.className = "meal-title";
    title.textContent = cat.label;
    const meta = document.createElement("p");
    meta.className = "meal-meta";
    meta.textContent = items.length > 0 ? `${items.length} menu tercatat` : cat.subtitle;

    textBox.append(title, meta);
    titleWrap.append(iconBox, textBox);

    const kcalBadge = document.createElement("span");
    kcalBadge.className = "meal-kcal-badge";
    kcalBadge.textContent = `${catCalories} kkal`;

    head.append(titleWrap, kcalBadge);

    // Items list
    const list = document.createElement("div");
    list.className = "meal-items";

    if (items.length === 0) {
      const empty = document.createElement("div");
      empty.className = "meal-empty";
      empty.textContent = `Belum ada catatan untuk ${cat.label.toLowerCase()}.`;
      list.appendChild(empty);
    } else {
      for (const item of items) {
        const row = document.createElement("div");
        row.className = "food-row";

        const thumb = document.createElement("div");
        thumb.className = "food-thumb";
        const photo = findPortionPhoto(item.name);
        if (photo) {
          const img = document.createElement("img");
          img.src = photo;
          img.alt = "";
          img.loading = "lazy";
          thumb.appendChild(img);
        } else {
          thumb.textContent = inferFoodEmoji(item.name);
        }

        const main = document.createElement("div");
        main.className = "food-row-main";

        const rowTitle = document.createElement("div");
        rowTitle.className = "food-row-title";
        const nameSpan = document.createElement("span");
        nameSpan.textContent = item.name;
        rowTitle.appendChild(nameSpan);

        if (item.isGreen) {
          const leafTag = document.createElement("span");
          leafTag.className = "green-leaf-tag";
          leafTag.textContent = "Pilihan Sehat";
          rowTitle.appendChild(leafTag);
        }

        const sub = document.createElement("div");
        sub.className = "food-row-sub";
        sub.textContent = `${item.portion} • K ${item.carbs}g • P ${item.protein}g • L ${item.fat}g • Serat ${item.fiber}g`;

        const hint = createPortionHint(item.name, item.portion);
        main.append(rowTitle, sub);
        if (hint) main.appendChild(hint);

        const right = document.createElement("div");
        right.className = "food-row-right";

        const kcal = document.createElement("span");
        kcal.className = "food-kcal";
        kcal.textContent = `${item.calories} kkal`;

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "delete-item-btn";
        delBtn.title = `Hapus ${item.name}`;
        delBtn.setAttribute("aria-label", `Hapus ${item.name}`);
        delBtn.textContent = "✕";
        delBtn.addEventListener("click", () => deleteMealItem(cat.id, item.uid));

        right.append(kcal, delBtn);
        row.append(thumb, main, right);
        list.appendChild(row);
      }
    }

    // Add button
    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-soft btn-sm btn-block";
    addBtn.textContent = `+ Tambah ke ${cat.label}`;
    addBtn.addEventListener("click", () => openMealModal(cat.id));

    card.append(head, list, addBtn);
    els.mealsGrid.appendChild(card);
  }
}

function renderPresetFoods() {
  const query = state.searchQuery.trim().toLowerCase();
  const multiplier = 1;

  const filtered = FOOD_DATABASE.filter((item) => {
    return !query || item.name.toLowerCase().includes(query);
  });

  els.presetFoodList.innerHTML = "";

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "meal-empty";
    empty.textContent = "Menu tidak ditemukan. Coba kata kunci lain atau gunakan tab Input Manual.";
    els.presetFoodList.appendChild(empty);
    return;
  }

  for (const food of filtered) {
    const row = document.createElement("div");
    row.className = "preset-item";

    const info = document.createElement("div");
    info.className = "preset-info";

    const title = document.createElement("h4");
    const nameText = document.createElement("span");
    nameText.textContent = food.name;
    title.appendChild(nameText);

    if (food.isGreen) {
      const badge = document.createElement("span");
      badge.className = "green-leaf-tag";
      badge.textContent = "Sehat";
      title.appendChild(badge);
    }

    const cal = Math.round(food.calories * multiplier);
    const carbs = roundNum(food.carbs * multiplier);
    const protein = roundNum(food.protein * multiplier);
    const fat = roundNum(food.fat * multiplier);
    const fiber = roundNum(food.fiber * multiplier);
    const portionLabel = multiplier === 1 ? food.portion : `${multiplier}x (${food.portion})`;

    const details = document.createElement("p");
    details.textContent = `${portionLabel} • ${cal} kkal | Karbo ${carbs}g • Protein ${protein}g • Lemak ${fat}g • Serat ${fiber}g`;

    const hint = createPortionHint(food.name, portionLabel);
    info.append(title, details);
    if (hint) info.appendChild(hint);

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-primary btn-sm";
    addBtn.textContent = "Tambah";
    addBtn.addEventListener("click", () => {
      addFoodToDay(state.selectedMealCategory, {
        uid: cryptoId(),
        name: food.name,
        portion: portionLabel,
        calories: cal,
        carbs,
        protein,
        fat,
        fiber,
        isGreen: food.isGreen
      });
      closeMealModal();
    });

    row.append(info, addBtn);
    els.presetFoodList.appendChild(row);
  }
}

function switchView(viewName) {
  state.activeView = viewName;
  els.viewTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.view === viewName);
  });
  els.trackerView.hidden = viewName !== "tracker";
  els.recipesView.hidden = viewName !== "recipes";
  els.placesView.hidden = viewName !== "places";

  if (viewName === "recipes") renderRecipes();
  if (viewName === "places") {
    renderPlaces();
    renderEverydayFoods();
    renderQuickSnacks();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function createMacroChips(item) {
  const wrap = document.createElement("div");
  wrap.className = "macro-chips";
  const specs = [
    `${item.calories} kkal`,
    `Karbo ${item.carbs}g`,
    `Protein ${item.protein}g`,
    `Lemak ${item.fat}g`,
    `Serat ${item.fiber}g`
  ];
  for (const label of specs) {
    const chip = document.createElement("span");
    chip.className = "macro-chip";
    chip.textContent = label;
    wrap.appendChild(chip);
  }
  return wrap;
}

function getAllRecipes() {
  return [...state.communityRecipes, ...RECIPES_DATA];
}

function renderAccountUI() {
  const user = state.currentUser;
  if (user) {
    els.accountNavBtn.textContent = `👤 ${user.name.split(" ")[0]}`;
    els.accountNavBtn.classList.add("btn-account-active");
    els.communityStatusText.textContent = `Masuk sebagai ${user.name} (@${user.username}). Kamu bisa membagikan resep sehat dan menyukai resep teman lain.`;
    els.communityAuthShortcutBtn.textContent = "Lihat Profil";
  } else {
    els.accountNavBtn.textContent = "Masuk / Daftar";
    els.accountNavBtn.classList.remove("btn-account-active");
    els.communityStatusText.textContent =
      "Masuk atau daftar akun untuk ikut membagikan resep sehat versimu ke komunitas Green Plate.";
    els.communityAuthShortcutBtn.textContent = "Daftar / Masuk Akun";
  }
}

function renderRecipes() {
  const query = state.recipeSearch.trim().toLowerCase();
  const filtered = getAllRecipes().filter((recipe) => {
    const matchesFilter = state.recipeFilter === "semua" || recipe.tags.includes(state.recipeFilter);
    const authorText = recipe.isCommunity ? `@${recipe.authorUsername} ${recipe.authorName}` : "";
    const haystack = `${recipe.name} ${recipe.summary} ${authorText} ${recipe.ingredients.join(" ")}`.toLowerCase();
    const matchesSearch = !query || haystack.includes(query);
    return matchesFilter && matchesSearch;
  });

  els.recipesGrid.innerHTML = "";

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "meal-empty";
    empty.textContent = "Resep belum ditemukan. Coba kata kunci lain atau pilih filter Semua.";
    els.recipesGrid.appendChild(empty);
    return;
  }

  const currentUserId = state.currentUser ? state.currentUser.id : null;

  for (const recipe of filtered) {
    const card = document.createElement("article");
    card.className = "feature-card";

    const top = document.createElement("div");
    top.className = "feature-card-top";

    const tagRow = document.createElement("div");
    tagRow.className = "tag-row";

    if (recipe.isCommunity) {
      const authorPill = document.createElement("span");
      authorPill.className = "author-badge";
      authorPill.textContent = `@${recipe.authorUsername}`;
      tagRow.appendChild(authorPill);
    }

    if (recipe.duration) {
      const durPill = document.createElement("span");
      durPill.className = "meta-pill";
      durPill.textContent = `⏱ ${recipe.duration}`;
      tagRow.appendChild(durPill);
    }

    const diffPill = document.createElement("span");
    diffPill.className = "meta-pill neutral";
    diffPill.textContent = recipe.difficulty;
    tagRow.appendChild(diffPill);

    if (recipe.tags.includes("nabati")) {
      const greenPill = document.createElement("span");
      greenPill.className = "green-leaf-tag";
      greenPill.textContent = "Ramah Nabati";
      tagRow.appendChild(greenPill);
    }

    top.appendChild(tagRow);

    if (recipe.isCommunity) {
      const liked = currentUserId && Array.isArray(recipe.likedBy) && recipe.likedBy.includes(currentUserId);
      const likeBtn = document.createElement("button");
      likeBtn.type = "button";
      likeBtn.className = `like-btn${liked ? " liked" : ""}`;
      likeBtn.textContent = `${liked ? "❤️" : "🤍"} ${recipe.likes || 0}`;
      likeBtn.title = "Sukai resep ini";
      likeBtn.addEventListener("click", () => toggleLikeRecipe(recipe.id));
      top.appendChild(likeBtn);
    }

    const title = document.createElement("h3");
    title.className = "feature-title";
    title.textContent = recipe.name;

    const desc = document.createElement("p");
    desc.className = "feature-desc";
    desc.textContent = recipe.summary;

    const macros = createMacroChips(recipe);

    const actions = document.createElement("div");
    actions.className = "feature-actions";

    const viewBtn = document.createElement("button");
    viewBtn.type = "button";
    viewBtn.className = "btn btn-outline btn-sm";
    viewBtn.textContent = "Lihat Resep & Cara Buat";
    viewBtn.addEventListener("click", () => openRecipeModal(recipe));

    const logBtn = document.createElement("button");
    logBtn.type = "button";
    logBtn.className = "btn btn-primary btn-sm";
    logBtn.textContent = "+ Catat ke Catatan";
    logBtn.addEventListener("click", () => {
      addFoodToDay(recipe.defaultMeal, {
        uid: cryptoId(),
        name: recipe.name,
        portion: recipe.portion,
        calories: recipe.calories,
        carbs: recipe.carbs,
        protein: recipe.protein,
        fat: recipe.fat,
        fiber: recipe.fiber,
        isGreen: true
      });
    });

    actions.append(viewBtn, logBtn);

    if (recipe.isCommunity && currentUserId && recipe.authorId === currentUserId) {
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn btn-danger-soft btn-sm";
      delBtn.textContent = "Hapus";
      delBtn.addEventListener("click", () => deleteCommunityRecipe(recipe.id));
      actions.appendChild(delBtn);
    }

    const recipePhoto = findPortionPhoto(recipe.name);
    if (recipePhoto) {
      const recipeImg = document.createElement("img");
      recipeImg.className = "recipe-thumb";
      recipeImg.src = recipePhoto;
      recipeImg.alt = recipe.name;
      recipeImg.loading = "lazy";
      card.appendChild(recipeImg);
    }

    card.append(top, title, desc, macros, actions);
    els.recipesGrid.appendChild(card);
  }
}

function toggleLikeRecipe(recipeId) {
  if (!state.currentUser) {
    showToast("Masuk atau daftar akun dulu untuk menyukai resep.");
    openAuthModal("login");
    return;
  }

  const target = state.communityRecipes.find((r) => r.id === recipeId);
  if (!target) return;
  if (!Array.isArray(target.likedBy)) target.likedBy = [];

  const idx = target.likedBy.indexOf(state.currentUser.id);
  if (idx >= 0) {
    target.likedBy.splice(idx, 1);
    target.likes = Math.max(0, (target.likes || 1) - 1);
  } else {
    target.likedBy.push(state.currentUser.id);
    target.likes = (target.likes || 0) + 1;
  }

  saveCommunityRecipes();
  if (Cloud.enabled) Cloud.upsertRecipe(target);
  renderRecipes();
}

function deleteCommunityRecipe(recipeId) {
  if (!state.currentUser) return;
  state.communityRecipes = state.communityRecipes.filter(
    (r) => !(r.id === recipeId && r.authorId === state.currentUser.id)
  );
  saveCommunityRecipes();
  if (Cloud.enabled) Cloud.deleteRecipe(recipeId);
  renderRecipes();
  showToast("Resep komunitasmu dihapus.");
}

function createRecipePortionSection(recipe) {
  const items = recipe.ingredients
    .map((ing) => ({ ing, grams: parsePortionGrams(ing) }))
    .filter((item) => item.grams);
  if (items.length === 0) return null;

  const section = document.createElement("div");
  section.className = "recipe-detail-section";

  const title = document.createElement("h3");
  title.textContent = "Gambaran Porsi Bahan";

  const note = document.createElement("p");
  note.className = "recipe-portion-note";
  note.textContent = "Foto dan perkiraan rumahan biar tahu ukuran gram-nya.";

  const grid = document.createElement("div");
  grid.className = "recipe-portion-grid";

  for (const item of items) {
    const card = document.createElement("div");
    card.className = "recipe-portion-card";

    const photo = findPortionPhoto(item.ing);
    if (photo) {
      const img = document.createElement("img");
      img.src = photo;
      img.alt = "";
      img.loading = "lazy";
      card.appendChild(img);
    } else {
      const emoji = document.createElement("span");
      emoji.className = "recipe-portion-emoji";
      emoji.textContent = inferFoodEmoji(item.ing);
      card.appendChild(emoji);
    }

    const text = document.createElement("div");
    text.className = "recipe-portion-text";
    const ing = document.createElement("strong");
    ing.textContent = item.ing;
    const hint = document.createElement("span");
    hint.textContent = gramsToHousehold(item.grams, item.ing);
    text.append(ing, hint);
    card.appendChild(text);
    grid.appendChild(card);
  }

  section.append(title, note, grid);
  return section;
}

function openRecipeModal(recipe) {
  els.recipeModalTitle.textContent = recipe.name;
  const metaParts = [recipe.portion];
  if (recipe.duration) metaParts.push(`⏱ ${recipe.duration}`);
  metaParts.push(`Tingkat: ${recipe.difficulty}`);
  els.recipeModalMeta.textContent = metaParts.join(" • ");
  els.recipeModalBody.innerHTML = "";

  const heroPhoto = findPortionPhoto(recipe.name);
  if (heroPhoto) {
    const hero = document.createElement("figure");
    hero.className = "recipe-hero";
    const heroImg = document.createElement("img");
    heroImg.src = heroPhoto;
    heroImg.alt = recipe.name;
    heroImg.loading = "lazy";
    const heroCap = document.createElement("figcaption");
    heroCap.textContent = `Ilustrasi porsi: ${recipe.portion}`;
    hero.append(heroImg, heroCap);
    els.recipeModalBody.appendChild(hero);
  }

  const macros = createMacroChips(recipe);

  const ingSection = document.createElement("div");
  ingSection.className = "recipe-detail-section";
  const ingTitle = document.createElement("h3");
  ingTitle.textContent = "Bahan-bahan yang Disiapkan";
  const ingList = document.createElement("ul");
  ingList.className = "recipe-list";
  for (const ing of recipe.ingredients) {
    const li = document.createElement("li");
    li.textContent = ing;
    ingList.appendChild(li);
  }
  ingSection.append(ingTitle, ingList);

  const stepSection = document.createElement("div");
  stepSection.className = "recipe-detail-section";
  const stepTitle = document.createElement("h3");
  stepTitle.textContent = "Langkah Membuat";
  const stepList = document.createElement("ol");
  stepList.className = "recipe-list";
  for (const step of recipe.steps) {
    const li = document.createElement("li");
    li.textContent = step;
    stepList.appendChild(li);
  }
  stepSection.append(stepTitle, stepList);

  const tipBox = document.createElement("div");
  tipBox.className = "recipe-tip-box";
  tipBox.textContent = `💡 Tips Green Plate: ${recipe.tip}`;

  const logBar = document.createElement("div");
  logBar.className = "recipe-log-bar";

  const mealSelect = document.createElement("select");
  mealSelect.className = "input select-sm";
  mealSelect.setAttribute("aria-label", "Pilih waktu makan");
  for (const cat of MEAL_CATEGORIES) {
    const opt = document.createElement("option");
    opt.value = cat.id;
    opt.textContent = cat.label;
    if (cat.id === recipe.defaultMeal) opt.selected = true;
    mealSelect.appendChild(opt);
  }

  const logBtn = document.createElement("button");
  logBtn.type = "button";
  logBtn.className = "btn btn-primary";
  logBtn.textContent = "+ Catat Hasil Masak ke Catatan";
  logBtn.addEventListener("click", () => {
    addFoodToDay(mealSelect.value, {
      uid: cryptoId(),
      name: recipe.name,
      portion: recipe.portion,
      calories: recipe.calories,
      carbs: recipe.carbs,
      protein: recipe.protein,
      fat: recipe.fat,
      fiber: recipe.fiber,
      isGreen: true
    });
    closeRecipeModal();
  });

  logBar.append(mealSelect, logBtn);

  const portionSection = createRecipePortionSection(recipe);
  const parts = [macros];
  if (portionSection) parts.push(portionSection);
  parts.push(ingSection, stepSection, tipBox, logBar);
  els.recipeModalBody.append(...parts);
  els.recipeModal.hidden = false;
}

function closeRecipeModal() {
  els.recipeModal.hidden = true;
}

function renderPlaces() {
  const query = state.placeSearch.trim().toLowerCase();
  const filtered = PLACES_DATA.filter((place) => {
    const matchesFilter = state.placeFilter === "semua" || place.category === state.placeFilter;
    const haystack = `${place.name} ${place.categoryLabel} ${place.description} ${place.recommendedMenu} ${place.tip}`.toLowerCase();
    const matchesSearch = !query || haystack.includes(query);
    return matchesFilter && matchesSearch;
  });

  els.placesGrid.innerHTML = "";

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "meal-empty";
    empty.textContent = "Tempat makan atau menu tidak ditemukan. Coba kata kunci lain.";
    els.placesGrid.appendChild(empty);
    return;
  }

  for (const place of filtered) {
    const card = document.createElement("article");
    card.className = "feature-card";

    const top = document.createElement("div");
    top.className = "feature-card-top";

    const catPill = document.createElement("span");
    catPill.className = "meta-pill forest";
    catPill.textContent = place.categoryLabel;

    const availPill = document.createElement("span");
    availPill.className = "meta-pill neutral";
    availPill.textContent = place.availability;

    top.append(catPill, availPill);

    const title = document.createElement("h3");
    title.className = "feature-title";
    title.textContent = place.name;

    const desc = document.createElement("p");
    desc.className = "feature-desc";
    desc.textContent = place.description;

    const menuBox = document.createElement("div");
    menuBox.className = "place-menu-box";

    const menuLabel = document.createElement("span");
    menuLabel.className = "place-menu-label";
    menuLabel.textContent = "Rekomendasi Menu Sehat";

    const menuName = document.createElement("div");
    menuName.className = "place-menu-name";
    menuName.textContent = place.recommendedMenu;

    const menuTip = document.createElement("p");
    menuTip.className = "place-tip";
    menuTip.textContent = `💡 Tips pesan: ${place.tip}`;

    menuBox.append(menuLabel, menuName, menuTip);

    const macros = createMacroChips(place);

    const actions = document.createElement("div");
    actions.className = "feature-actions";

    const logBtn = document.createElement("button");
    logBtn.type = "button";
    logBtn.className = "btn btn-primary btn-sm";
    logBtn.textContent = `+ Catat "${place.name}" ke Catatan`;
    logBtn.addEventListener("click", () => {
      addFoodToDay(place.defaultMeal, {
        uid: cryptoId(),
        name: `${place.name}: ${place.recommendedMenu}`,
        portion: "1 porsi",
        calories: place.calories,
        carbs: place.carbs,
        protein: place.protein,
        fat: place.fat,
        fiber: place.fiber,
        isGreen: true
      });
    });

    actions.appendChild(logBtn);
    card.append(top, title, desc, menuBox, macros, actions);
    els.placesGrid.appendChild(card);
  }
}

function renderEverydayFoods() {
  const query = state.placeSearch.trim().toLowerCase();
  const filtered = EVERYDAY_HEALTHY_FOODS.filter((item) => {
    if (!query) return true;
    const haystack = `${item.name} ${item.categoryTag} ${item.where} ${item.note}`.toLowerCase();
    return haystack.includes(query);
  });

  els.everydayFoodsGrid.innerHTML = "";

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "meal-empty";
    empty.textContent = "Tidak ada makanan harian yang cocok dengan pencarianmu.";
    els.everydayFoodsGrid.appendChild(empty);
    return;
  }

  for (const item of filtered) {
    const card = document.createElement("article");
    card.className = "feature-card";

    const top = document.createElement("div");
    top.className = "feature-card-top";

    const catPill = document.createElement("span");
    catPill.className = "meta-pill forest";
    catPill.textContent = item.categoryTag;

    const wherePill = document.createElement("span");
    wherePill.className = "meta-pill neutral";
    wherePill.textContent = item.where;

    top.append(catPill, wherePill);

    const title = document.createElement("h3");
    title.className = "feature-title";
    title.textContent = item.name;

    const desc = document.createElement("p");
    desc.className = "feature-desc";
    desc.textContent = `${item.portion} — ${item.note}`;

    const macros = createMacroChips(item);

    const actions = document.createElement("div");
    actions.className = "feature-actions";

    const mealLabel = MEAL_CATEGORIES.find((c) => c.id === item.defaultMeal)?.label || "Catatan";
    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-primary btn-sm";
    addBtn.textContent = `+ Catat ke ${mealLabel}`;
    addBtn.addEventListener("click", () => {
      addFoodToDay(item.defaultMeal, {
        uid: cryptoId(),
        name: item.name,
        portion: item.portion,
        calories: item.calories,
        carbs: item.carbs,
        protein: item.protein,
        fat: item.fat,
        fiber: item.fiber,
        isGreen: true
      });
    });

    actions.appendChild(addBtn);
    const hint = createPortionHint(item.name, item.portion);
    card.append(top, title, desc);
    if (hint) card.appendChild(hint);
    card.append(macros, actions);
    els.everydayFoodsGrid.appendChild(card);
  }
}

function renderQuickSnacks() {
  const query = state.placeSearch.trim().toLowerCase();
  const filtered = QUICK_SNACKS_DATA.filter((snack) => {
    if (!query) return true;
    const haystack = `${snack.name} ${snack.where} ${snack.note}`.toLowerCase();
    return haystack.includes(query);
  });

  els.quickSnacksGrid.innerHTML = "";

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "meal-empty";
    empty.textContent = "Tidak ada camilan praktis yang cocok dengan pencarianmu.";
    els.quickSnacksGrid.appendChild(empty);
    return;
  }

  for (const snack of filtered) {
    const card = document.createElement("article");
    card.className = "feature-card";

    const top = document.createElement("div");
    top.className = "feature-card-top";

    const wherePill = document.createElement("span");
    wherePill.className = "meta-pill";
    wherePill.textContent = snack.where;

    const kcalPill = document.createElement("span");
    kcalPill.className = "meta-pill neutral";
    kcalPill.textContent = `${snack.calories} kkal`;

    top.append(wherePill, kcalPill);

    const title = document.createElement("h3");
    title.className = "feature-title";
    title.textContent = snack.name;

    const note = document.createElement("p");
    note.className = "feature-desc";
    note.textContent = `${snack.portion} — ${snack.note}`;

    const actions = document.createElement("div");
    actions.className = "feature-actions";

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-soft btn-sm";
    addBtn.textContent = "+ Catat ke Camilan";
    addBtn.addEventListener("click", () => {
      addFoodToDay("camilan", {
        uid: cryptoId(),
        name: snack.name,
        portion: snack.portion,
        calories: snack.calories,
        carbs: snack.carbs,
        protein: snack.protein,
        fat: snack.fat,
        fiber: snack.fiber,
        isGreen: true
      });
    });

    actions.appendChild(addBtn);
    const hint = createPortionHint(snack.name, snack.portion);
    card.append(top, title, note);
    if (hint) card.appendChild(hint);
    card.append(actions);
    els.quickSnacksGrid.appendChild(card);
  }
}

/* Actions */
function addFoodToDay(categoryId, foodItem) {
  if (foodItem.price == null) foodItem.price = estimatePrice(foodItem.calories);
  const dayData = getDayData();
  dayData[categoryId].push(foodItem);
  saveLogs();
  renderApp();

  const catObj = MEAL_CATEGORIES.find((c) => c.id === categoryId);
  showToast(`"${foodItem.name}" ditambahkan ke ${catObj ? catObj.label : categoryId}`);
}

function deleteMealItem(categoryId, uid) {
  const dayData = getDayData();
  dayData[categoryId] = dayData[categoryId].filter((item) => item.uid !== uid);
  saveLogs();
  renderApp();
  showToast("Menu dihapus dari catatan.");
}

function setMealCategorySelection(categoryId) {
  state.selectedMealCategory = categoryId;
  const pills = els.mealCategoryPills.querySelectorAll(".meal-pill");
  pills.forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.meal === categoryId);
  });
}

function openMealModal(categoryId = "sarapan") {
  setMealCategorySelection(categoryId);
  els.mealModal.hidden = false;
  renderPresetFoods();
  renderRecentItems();
  els.foodSearchInput.focus();
}

function closeMealModal() {
  stopSpeech();
  els.mealModal.hidden = true;
}

function switchModalTab(tab) {
  const isPreset = tab === "preset";
  els.tabPresetBtn.classList.toggle("active", isPreset);
  els.tabCustomBtn.classList.toggle("active", !isPreset);
  els.tabPresetBtn.setAttribute("aria-selected", String(isPreset));
  els.tabCustomBtn.setAttribute("aria-selected", String(!isPreset));
  els.presetTabPanel.hidden = !isPreset;
  els.customFoodForm.hidden = isPreset;
}

function openTargetModal() {
  els.targetCaloriesInput.value = state.targets.calories;
  els.targetCarbsInput.value = state.targets.carbs;
  els.targetProteinInput.value = state.targets.protein;
  els.targetFatInput.value = state.targets.fat;
  els.targetFiberInput.value = state.targets.fiber;

  const profile = state.profile || {};
  els.profileWeight.value = profile.weight || "";
  els.profileHeight.value = profile.height || "";
  els.profileAge.value = profile.age || "";
  els.profileSex.value = profile.sex || "male";
  els.profileActivity.value = String(profile.activity || 1.55);
  els.profileGoal.value = profile.goal || "maintain";
  els.budgetInput.value = state.budget;

  els.targetModal.hidden = false;
}

function closeTargetModal() {
  els.targetModal.hidden = true;
}

function showAuthError(message) {
  if (!message) {
    els.authErrorMsg.hidden = true;
    els.authErrorMsg.textContent = "";
    return;
  }
  els.authErrorMsg.textContent = message;
  els.authErrorMsg.hidden = false;
}

function switchAuthTab(tab) {
  const isLogin = tab === "login";
  els.tabLoginBtn.classList.toggle("active", isLogin);
  els.tabRegisterBtn.classList.toggle("active", !isLogin);
  els.tabLoginBtn.setAttribute("aria-selected", String(isLogin));
  els.tabRegisterBtn.setAttribute("aria-selected", String(!isLogin));
  els.loginForm.hidden = !isLogin;
  els.registerForm.hidden = isLogin;
  showAuthError("");
}

function openAuthModal(defaultTab = "login", subtitleText = "") {
  showAuthError("");
  if (state.currentUser) {
    const user = state.currentUser;
    const myRecipes = state.communityRecipes.filter((r) => r.authorId === user.id);
    const totalLikes = myRecipes.reduce((acc, r) => acc + (r.likes || 0), 0);

    els.authModalTitle.textContent = "Profil Akun";
    els.authModalSub.textContent = "Kelola akun dan resep yang kamu bagikan";
    els.authFormsWrapper.hidden = true;
    els.profilePanel.hidden = false;
    els.profileAvatar.textContent = user.name.charAt(0).toUpperCase();
    els.profileName.textContent = user.name;
    els.profileHandle.textContent = `@${user.username}`;
    els.profileEmail.textContent = user.email;
    els.profileRecipeCount.textContent = `${myRecipes.length} resep`;
    els.profileLikesCount.textContent = `${totalLikes} suka`;
  } else {
    els.authModalTitle.textContent = "Akun Green Plate";
    els.authModalSub.textContent =
      subtitleText || "Daftar atau masuk untuk berbagi resep & simpan catatanmu";
    els.authFormsWrapper.hidden = false;
    els.profilePanel.hidden = true;
    switchAuthTab(defaultTab);
  }
  els.authModal.hidden = false;
}

function closeAuthModal() {
  els.authModal.hidden = true;
  state.pendingActionAfterAuth = null;
}

function openShareRecipeModal() {
  if (!state.currentUser) {
    state.pendingActionAfterAuth = "openShareRecipe";
    openAuthModal("register", "Daftar atau masuk akun dulu supaya namamu tampil sebagai penulis resep!");
    return;
  }
  els.shareRecipeModal.hidden = false;
  els.shareTitle.focus();
}

function closeShareRecipeModal() {
  els.shareRecipeModal.hidden = true;
}

function encodeSimplePassword(str) {
  return btoa(unescape(encodeURIComponent(`gp:${str}`)));
}

/* Event Bindings */
function initEvents() {
  els.datePicker.addEventListener("change", (e) => {
    if (e.target.value) {
      state.currentDate = e.target.value;
      renderApp();
    }
  });

  els.prevDayBtn.addEventListener("click", () => {
    state.currentDate = shiftDateKey(state.currentDate, -1);
    renderApp();
  });

  els.nextDayBtn.addEventListener("click", () => {
    state.currentDate = shiftDateKey(state.currentDate, 1);
    renderApp();
  });

  els.addWaterBtn.addEventListener("click", () => {
    const dayData = getDayData();
    if (dayData.water < 12) {
      dayData.water += 1;
      saveLogs();
      renderApp();
    }
  });

  els.removeWaterBtn.addEventListener("click", () => {
    const dayData = getDayData();
    if (dayData.water > 0) {
      dayData.water -= 1;
      saveLogs();
      renderApp();
    }
  });

  els.quickAddBtn.addEventListener("click", () => openMealModal("sarapan"));
  els.heroAddMealBtn.addEventListener("click", () => openMealModal("siang"));
  els.closeMealModalBtn.addEventListener("click", closeMealModal);

  if (els.quickLogBtn) {
    els.quickLogBtn.addEventListener("click", applyQuickLog);
  }
  if (els.quickLogInput) {
    els.quickLogInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        applyQuickLog();
      }
    });
  }
  initSpeech();

  els.mealModal.addEventListener("click", (e) => {
    if (e.target === els.mealModal) closeMealModal();
  });

  els.suggestMenuBtn.addEventListener("click", openSuggestModal);
  els.closeSuggestModalBtn.addEventListener("click", closeSuggestModal);
  els.suggestModal.addEventListener("click", (e) => {
    if (e.target === els.suggestModal) closeSuggestModal();
  });
  els.suggestAddAllBtn.addEventListener("click", addAllSuggested);
  els.suggestRerollBtn.addEventListener("click", renderSuggestions);

  els.mealCategoryPills.addEventListener("click", (e) => {
    const btn = e.target.closest(".meal-pill");
    if (btn) setMealCategorySelection(btn.dataset.meal);
  });

  els.tabPresetBtn.addEventListener("click", () => switchModalTab("preset"));
  els.tabCustomBtn.addEventListener("click", () => switchModalTab("custom"));

  els.foodSearchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderPresetFoods();
  });

  els.customFoodForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = els.customName.value.trim();
    if (!name) return;

    const calories = Math.round(Number(els.customCalories.value) || 0);
    const priceInput = Number(els.customPrice.value);

    const item = {
      uid: cryptoId(),
      name,
      portion: els.customPortion.value.trim() || "1 porsi",
      calories,
      carbs: roundNum(Number(els.customCarbs.value) || 0),
      protein: roundNum(Number(els.customProtein.value) || 0),
      fat: roundNum(Number(els.customFat.value) || 0),
      fiber: roundNum(Number(els.customFiber.value) || 0),
      price: priceInput > 0 ? Math.round(priceInput) : estimatePrice(calories),
      isGreen: els.customIsGreen.checked
    };

    addFoodToDay(state.selectedMealCategory, item);
    els.customFoodForm.reset();
    els.customPortion.value = "1 porsi";
    els.customIsGreen.checked = true;
    switchModalTab("preset");
    closeMealModal();
  });

  els.openTargetsBtn.addEventListener("click", openTargetModal);
  els.closeTargetModalBtn.addEventListener("click", closeTargetModal);

  els.targetModal.addEventListener("click", (e) => {
    if (e.target === els.targetModal) closeTargetModal();
  });

  els.targetForm.addEventListener("submit", (e) => {
    e.preventDefault();
    state.targets = {
      calories: Math.max(800, Math.round(Number(els.targetCaloriesInput.value) || 2000)),
      carbs: Math.max(20, Math.round(Number(els.targetCarbsInput.value) || 250)),
      protein: Math.max(20, Math.round(Number(els.targetProteinInput.value) || 75)),
      fat: Math.max(10, Math.round(Number(els.targetFatInput.value) || 65)),
      fiber: Math.max(5, Math.round(Number(els.targetFiberInput.value) || 30))
    };
    state.profile = {
      weight: Number(els.profileWeight.value) || null,
      height: Number(els.profileHeight.value) || null,
      age: Number(els.profileAge.value) || null,
      sex: els.profileSex.value,
      activity: Number(els.profileActivity.value) || 1.55,
      goal: els.profileGoal.value
    };
    state.budget = Math.max(0, Math.round(Number(els.budgetInput.value) || 0));
    saveTargets();
    saveProfile();
    saveBudget();
    renderApp();
    closeTargetModal();
    showToast("Target, profil, dan budget harian diperbarui!");
  });

  els.autoTargetBtn.addEventListener("click", () => {
    const profile = {
      weight: Number(els.profileWeight.value) || null,
      height: Number(els.profileHeight.value) || null,
      age: Number(els.profileAge.value) || null,
      sex: els.profileSex.value,
      activity: Number(els.profileActivity.value) || 1.55,
      goal: els.profileGoal.value
    };
    const computed = computeTargetsFromProfile(profile);
    if (!computed) {
      showToast("Isi berat badan, tinggi, dan umur dulu ya.");
      return;
    }
    els.targetCaloriesInput.value = computed.calories;
    els.targetCarbsInput.value = computed.carbs;
    els.targetProteinInput.value = computed.protein;
    els.targetFatInput.value = computed.fat;
    els.targetFiberInput.value = computed.fiber;
    showToast("Target dihitung otomatis dari profil. Cek lalu tekan Simpan.");
  });

  els.defaultTargetsBtn.addEventListener("click", () => {
    els.targetCaloriesInput.value = DEFAULT_TARGETS.calories;
    els.targetCarbsInput.value = DEFAULT_TARGETS.carbs;
    els.targetProteinInput.value = DEFAULT_TARGETS.protein;
    els.targetFatInput.value = DEFAULT_TARGETS.fat;
    els.targetFiberInput.value = DEFAULT_TARGETS.fiber;
  });

  els.clearDayBtn.addEventListener("click", () => {
    state.logs[state.currentDate] = createEmptyDay();
    saveLogs();
    renderApp();
    showToast("Catatan makan hari ini dikosongkan.");
  });

  els.viewTabs.forEach((tab) => {
    tab.addEventListener("click", () => switchView(tab.dataset.view));
  });

  els.jumpToRecipesBtn.addEventListener("click", () => switchView("recipes"));
  els.jumpToPlacesBtn.addEventListener("click", () => switchView("places"));

  els.recipeSearchInput.addEventListener("input", (e) => {
    state.recipeSearch = e.target.value;
    renderRecipes();
  });

  els.recipeFilterChips.addEventListener("click", (e) => {
    const chip = e.target.closest(".filter-chip");
    if (!chip) return;
    state.recipeFilter = chip.dataset.filter;
    els.recipeFilterChips.querySelectorAll(".filter-chip").forEach((c) => {
      c.classList.toggle("active", c === chip);
    });
    renderRecipes();
  });

  els.placeSearchInput.addEventListener("input", (e) => {
    state.placeSearch = e.target.value;
    renderPlaces();
    renderEverydayFoods();
    renderQuickSnacks();
  });

  els.placeFilterChips.addEventListener("click", (e) => {
    const chip = e.target.closest(".filter-chip");
    if (!chip) return;
    state.placeFilter = chip.dataset.filter;
    els.placeFilterChips.querySelectorAll(".filter-chip").forEach((c) => {
      c.classList.toggle("active", c === chip);
    });
    renderPlaces();
  });

  els.closeRecipeModalBtn.addEventListener("click", closeRecipeModal);
  els.recipeModal.addEventListener("click", (e) => {
    if (e.target === els.recipeModal) closeRecipeModal();
  });

  els.accountNavBtn.addEventListener("click", () => openAuthModal("login"));
  els.communityAuthShortcutBtn.addEventListener("click", () => openAuthModal("register"));
  els.closeAuthModalBtn.addEventListener("click", closeAuthModal);
  els.authModal.addEventListener("click", (e) => {
    if (e.target === els.authModal) closeAuthModal();
  });

  els.tabLoginBtn.addEventListener("click", () => switchAuthTab("login"));
  els.tabRegisterBtn.addEventListener("click", () => switchAuthTab("register"));

  els.registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = els.regName.value.trim();
    const username = els.regUsername.value.trim().toLowerCase().replace(/[^a-z0-9_]/g, "");
    const email = els.regEmail.value.trim().toLowerCase();
    const password = els.regPassword.value;

    if (!name || username.length < 3) {
      showAuthError("Nama wajib diisi dan username minimal 3 huruf/angka (tanpa spasi).");
      return;
    }

    if (Cloud.enabled) {
      const res = await Cloud.signUp({ name, username, email, password });
      if (res.error) {
        showAuthError(res.error);
        return;
      }
      if (res.needsConfirm) {
        showAuthError("Akun dibuat. Cek email untuk konfirmasi, lalu masuk.");
        return;
      }

      state.currentUser = res.user;
      saveCurrentSession(res.user);
      cloudReady = true;

      const pending = state.pendingActionAfterAuth;
      els.registerForm.reset();
      closeAuthModal();
      reloadUserWorkspace();
      showToast(`Selamat datang di Green Plate, ${name}!`);

      if (pending === "openShareRecipe") {
        openShareRecipeModal();
      }
      return;
    }

    const exists = state.accounts.some((a) => a.email === email || a.username === username);
    if (exists) {
      showAuthError("Email atau username sudah terdaftar. Silakan masuk atau gunakan yang lain.");
      return;
    }

    const newUser = {
      id: `user-${cryptoId()}`,
      name,
      username,
      email,
      passwordHash: encodeSimplePassword(password),
      createdAt: new Date().toISOString()
    };

    state.accounts.push(newUser);
    saveAccounts();

    const sessionUser = { id: newUser.id, name: newUser.name, username: newUser.username, email: newUser.email };
    state.currentUser = sessionUser;
    saveCurrentSession(sessionUser);

    const pending = state.pendingActionAfterAuth;
    els.registerForm.reset();
    closeAuthModal();
    reloadUserWorkspace();
    showToast(`Selamat datang di Green Plate, ${newUser.name}!`);

    if (pending === "openShareRecipe") {
      openShareRecipeModal();
    }
  });

  els.loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const identifier = els.loginIdentifier.value.trim().toLowerCase().replace(/^@/, "");
    const password = els.loginPassword.value;

    if (Cloud.enabled) {
      if (!identifier.includes("@")) {
        showAuthError("Masuk memakai email (contoh: nama@email.com).");
        return;
      }

      const res = await Cloud.signIn(identifier, password);
      if (res.error) {
        showAuthError(res.error);
        return;
      }

      state.currentUser = res.user;
      saveCurrentSession(res.user);
      await syncFromCloud();

      const pending = state.pendingActionAfterAuth;
      els.loginForm.reset();
      closeAuthModal();
      reloadUserWorkspace();
      showToast(`Berhasil masuk sebagai @${res.user.username}`);

      if (pending === "openShareRecipe") {
        openShareRecipeModal();
      }
      return;
    }

    const passwordHash = encodeSimplePassword(password);

    const found = state.accounts.find(
      (a) => (a.email === identifier || a.username === identifier) && a.passwordHash === passwordHash
    );

    if (!found) {
      showAuthError("Email/username atau kata sandi tidak cocok.");
      return;
    }

    const sessionUser = { id: found.id, name: found.name, username: found.username, email: found.email };
    state.currentUser = sessionUser;
    saveCurrentSession(sessionUser);

    const pending = state.pendingActionAfterAuth;
    els.loginForm.reset();
    closeAuthModal();
    reloadUserWorkspace();
    showToast(`Berhasil masuk sebagai @${found.username}`);

    if (pending === "openShareRecipe") {
      openShareRecipeModal();
    }
  });

  els.logoutBtn.addEventListener("click", () => {
    state.currentUser = null;
    cloudReady = false;
    if (Cloud.enabled) Cloud.signOut();
    saveCurrentSession(null);
    closeAuthModal();
    reloadUserWorkspace();
    showToast("Kamu sudah keluar dari akun.");
  });

  els.profileShareRecipeBtn.addEventListener("click", () => {
    closeAuthModal();
    switchView("recipes");
    openShareRecipeModal();
  });

  els.openShareRecipeBtn.addEventListener("click", openShareRecipeModal);
  els.closeShareRecipeModalBtn.addEventListener("click", closeShareRecipeModal);
  els.cancelShareRecipeBtn.addEventListener("click", closeShareRecipeModal);
  els.shareRecipeModal.addEventListener("click", (e) => {
    if (e.target === els.shareRecipeModal) closeShareRecipeModal();
  });

  els.shareRecipeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!state.currentUser) {
      openShareRecipeModal();
      return;
    }

    const ingredients = els.shareIngredients.value
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    const steps = els.shareSteps.value
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    if (ingredients.length === 0 || steps.length === 0) {
      showToast("Mohon isi minimal 1 bahan dan 1 langkah membuat.");
      return;
    }

    const mealType = els.shareMealType.value;
    const tags = ["komunitas", mealType];
    if (els.shareIsQuick.checked) tags.push("cepat");
    if (els.shareIsPlant.checked) tags.push("nabati");

    const newRecipe = {
      id: `comm-${cryptoId()}`,
      name: els.shareTitle.value.trim(),
      summary: els.shareSummary.value.trim(),
      tags,
      defaultMeal: mealType === "utama" ? "siang" : mealType,
      difficulty: els.shareDifficulty.value,
      portion: els.sharePortion.value.trim() || "1 porsi",
      calories: Math.max(10, Math.round(Number(els.shareCalories.value) || 0)),
      carbs: roundNum(Number(els.shareCarbs.value) || 0),
      protein: roundNum(Number(els.shareProtein.value) || 0),
      fat: roundNum(Number(els.shareFat.value) || 0),
      fiber: roundNum(Number(els.shareFiber.value) || 0),
      ingredients,
      steps,
      tip: els.shareTip.value.trim() || "Sajikan selagi segar agar nutrisinya terjaga.",
      isCommunity: true,
      authorId: state.currentUser.id,
      authorName: state.currentUser.name,
      authorUsername: state.currentUser.username,
      likes: 0,
      likedBy: [],
      createdAt: new Date().toISOString()
    };

    state.communityRecipes.unshift(newRecipe);
    saveCommunityRecipes();
    if (Cloud.enabled) Cloud.upsertRecipe(newRecipe);
    els.shareRecipeForm.reset();
    els.sharePortion.value = "1 piring";
    els.shareCarbs.value = "30";
    els.shareProtein.value = "18";
    els.shareFat.value = "10";
    els.shareFiber.value = "6";
    els.shareIsQuick.checked = true;
    closeShareRecipeModal();

    state.recipeFilter = "semua";
    els.recipeFilterChips.querySelectorAll(".filter-chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.filter === "semua");
    });
    renderRecipes();
    showToast(`Resep "${newRecipe.name}" berhasil dibagikan ke komunitas!`);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMealModal();
      closeTargetModal();
      closeRecipeModal();
      closeAuthModal();
      closeShareRecipeModal();
      closeSuggestModal();
    }
  });
}

/* Init */
state.logs = loadLogs();
state.targets = loadTargets();
state.profile = loadProfile();
state.budget = loadBudget();
seedSampleDataIfFirstVisit();
initEvents();
renderAccountUI();
renderApp();
renderRecipes();
renderPlaces();
renderEverydayFoods();
renderQuickSnacks();

/* Supabase (opsional, aktif kalau supabase-config.js diisi) */
async function bootCloud() {
  if (typeof Cloud === "undefined" || !Cloud.enabled) return;
  const user = await Cloud.getSessionUser();
  if (!user) return;
  state.currentUser = user;
  saveCurrentSession(user);
  await syncFromCloud();
  reloadUserWorkspace();
}

if (typeof Cloud !== "undefined" && Cloud.enabled) {
  if (els.loginIdentifier) els.loginIdentifier.placeholder = "contoh: budi@email.com";
  bootCloud();
}
