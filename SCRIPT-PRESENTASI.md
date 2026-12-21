# Script Presentasi Green Plate

Target durasi: ±4 menit. Bagian dalam tanda kurung adalah arahan, tidak perlu dibaca.

---

## 1. Pembuka (±30 detik)

"Selamat pagi/siang semua. Perkenalkan, ini **Green Plate** — aplikasi web untuk mencatat makanan sehat harian dengan cara yang sesantai ngobrol.

Ide awalnya sederhana: banyak orang tahu apa itu makanan sehat, tapi malas mencatat. Harus nimbang gram, cari nama makanan di database, hitung kalori satu-satu. Akhirnya berhenti di tengah jalan.

Green Plate mencoba menghapus hambatan itu. Cukup ketik atau ngomong apa yang kamu makan hari ini, sisanya dihitung otomatis."

## 2. Masalah & Solusi (±30 detik)

"Masalah utamanya ada tiga: **malas mencatat**, **bingung pilih menu sehat**, dan **bingung soal harga** — apalagi buat mahasiswa yang makan dengan budget terbatas.

Solusi kami: satu halaman web yang bisa mencatat makan dengan bahasa sehari-hari, menghitung kalori dan nutrisi, memberi skor kesehatan piring, sampai merekomendasikan menu sehat yang ramah kantong."

## 3. Demo Fitur Utama (±1,5 menit)

(arahkan ke fitur yang sedang didemokan)

- **Input cepat bahasa sehari-hari.** Di kolom utama, ketik misalnya: *'siang nasi 3 centong, telur dadar, orek tempe'*. Aplikasi memecah kalimat itu, mengenali angka kata seperti 'tiga', satuan rumahan seperti centong dan piring, lalu langsung menghitung kalori, protein, lemak, serat, dan estimasi harga. Harga juga bisa ditulis sekalian — misalnya *'telur dadar 8rb'* atau *'nasi 3 centong 7500'* — dan kalau tidak ditulis, aplikasi memakai harga dasar per jenis makanan.
- **Input suara.** Tinggal tekan tombol mikrofon, ngomong dalam bahasa Indonesia, kalimatnya otomatis terisi dan diproses. Cocok buat yang malas ngetik.
- **Menu yang sering dicatat.** Makanan yang paling sering kamu catat muncul sebagai chip, tinggal klik sekali untuk menambah lagi.
- **Target otomatis.** Dari profil berupa berat, tinggi, dan umur, aplikasi menghitung kebutuhan kalori harian (rumus Mifflin-St Jeor). Ada juga budget harian — default-nya Rp35.000 — dan setiap makanan ditampilkan estimasi harganya.
- **Green Score & hidrasi.** Piring dinilai dari keseimbangan karbohidrat, protein, lemak, dan serat, ditambah catatan minum air.
- **Rekomendasi.** Ada fitur 'Hari Ini Makan Apa?' untuk saran menu, daftar tempat makan dan menu sehat, serta resep rumahan dan resep komunitas yang bisa dibagikan pengguna lain — lengkap dengan foto porsi biar gampang bayangin ukurannya.
- **Akun cloud.** Pengguna bisa daftar dan login dengan email. Data catatan tersimpan di database Supabase, jadi bisa dibuka dari perangkat mana pun, dan resep komunitas dibagikan antar pengguna.

## 4. Keunggulan (±45 detik)

"Yang membedakan Green Plate dari aplikasi pencatat kalori lain:

1. **Bahasa Indonesia sehari-hari** — tidak perlu tahu nama resmi makanan atau menimbang gram. Satuan seperti centong, piring, potong, dan mangkok sudah dipahami.
2. **Cepat** — dua mode input: ketik santai atau suara. Mencatat makan selesai dalam hitungan detik.
3. **Tanpa instalasi** — cukup buka browser. Data tersimpan aman di cloud dengan autentikasi, dan tetap ada cache lokal sehingga aplikasi terasa cepat.
4. **Ramah kantong** — ada estimasi harga dan batas budget harian, cocok untuk mahasiswa.
5. **Menyeluruh** — bukan cuma kalori: ada keseimbangan nutrisi, skor piring, hidrasi, resep, dan rekomendasi tempat makan.
6. **Desain minimalis** — tampilan bersih dan sederhana, mudah dipakai pengguna baru.

Dari sisi teknis, aplikasi ini dibuat murni dengan **HTML, CSS, dan JavaScript** tanpa framework berat, sehingga ringan dan cepat dibuka. Input suara memanfaatkan **Web Speech API** bawaan browser, dan situs di-hosting gratis di **GitHub Pages**."

## 5. Penutup (±30 detik)

"Jadi kesimpulannya, Green Plate membantu orang makan lebih sehat dengan cara yang paling gampang: cukup ceritakan apa yang dimakan, dan aplikasi yang menghitung serta mengingatkan.

Silakan dicoba di **jamesdave21.github.io/green-plate**. Terima kasih."

---

## Link & Info Cepat

- Live: https://jamesdave21.github.io/green-plate/
- Repo: https://github.com/jamesdave21/green-plate
- Teknologi: HTML, CSS, JavaScript vanilla, Supabase (Auth + Postgres + RLS), Web Speech API (id-ID), GitHub Pages
- Rumus target kalori: Mifflin-St Jeor
- Budget default: Rp35.000/hari
