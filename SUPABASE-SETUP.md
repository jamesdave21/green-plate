# Setup Supabase — Green Plate

Selama `supabase-config.js` masih kosong, aplikasi tetap berjalan seperti sekarang
(data disimpan di browser). Setelah diisi, akun dan data tersimpan di cloud.

## 1. Buat project
1. Buka https://supabase.com → daftar/masuk.
2. **New project** → isi nama (mis. `green-plate`), password database, pilih region terdekat (Singapore).
3. Tunggu sampai project selesai dibuat (±1–2 menit).

## 2. Buat tabel
1. Buka **SQL Editor** → **New query**.
2. Copy seluruh isi `supabase-schema.sql`, tempel, lalu **Run**.
3. Cek di **Table Editor**: harus ada `greenplate_state` dan `greenplate_recipes`.

## 3. Atur autentikasi
1. Buka **Authentication → Sign In / Providers → Email**.
2. Untuk demo/presentasi, matikan **Confirm email** supaya user langsung bisa masuk
   setelah daftar. (Kalau dibiarkan aktif, user harus klik link di email dulu.)

## 4. Ambil kunci API
1. Buka **Project Settings → API**.
2. Copy **Project URL** dan **anon public** key.
3. Isi `supabase-config.js`:

```js
window.SUPABASE_CONFIG = {
  url: "https://xxxxxxxx.supabase.co",
  anonKey: "eyJhbGciOi......"
};
```

## 5. Tes
1. Buka aplikasi → **Daftar** dengan email asli (bukan username).
2. Login → catat makanan → refresh halaman → data harus tetap ada.
3. Login dari browser lain / mode incognito dengan akun yang sama → data ikut.
4. Bagikan resep → resep muncul di bagian komunitas.

## Catatan keamanan
- `anonKey` memang aman ditaruh di frontend **selama RLS aktif** (sudah diatur di SQL).
- Jangan pernah memakai **service_role key** di frontend.
- Login memakai **email**, bukan username (batasan Supabase Auth).
