# blog-api

API siap pakai untuk blogmu. Kamu **tidak perlu membaca atau mengubah kode di folder ini**. Tugasmu hanya menyalakannya, lalu memakainya dari halaman blog.

## Menyalakan

```bash
npm install     # sekali saja
npm start       # setiap mulai belajar
```

Jika berhasil, terminal menampilkan `blog-api jalan di http://localhost:3000`. Biarkan terminal itu terbuka. Untuk mematikan: `Ctrl + C`.

Setiap permintaan yang masuk tercatat di terminal, misalnya `GET /api/posts`.

## Alamat dasar

```
http://localhost:3000
```

## Bentuk satu postingan

```json
{
  "id": 5,
  "title": "Eulalie Lovesick",
  "tag": "Ilustrasi",
  "cover_url": "img/LoveHeart.png",
  "content": "Ilustrasi Eulalie dengan tema lovesick.",
  "created_at": "2025-06-02"
}
```

| Kolom | Isi |
|---|---|
| `id` | Nomor unik, dibuat oleh API |
| `title` | Judul postingan |
| `tag` | Salah satu dari `Inspirasi`, `Ilustrasi`, `Daily` |
| `cover_url` | Alamat gambar, relatif terhadap halaman blogmu (contoh `img/LoveHeart.png`) |
| `content` | Isi tulisan |
| `created_at` | Tanggal dibuat, format `tahun-bulan-tanggal`, dibuat oleh API |

## Daftar alamat (endpoint)

| Metode | Alamat | Fungsi | Jawaban berhasil | Jawaban gagal |
|---|---|---|---|---|
| GET | `/api/posts` | Semua postingan, terbaru di atas | `200` + array postingan | |
| GET | `/api/posts?tag=Ilustrasi` | Postingan dengan tag tertentu | `200` + array (bisa kosong `[]`) | |
| GET | `/api/posts/:id` | Satu postingan | `200` + 1 postingan | `404` + `{ "pesan": "..." }` |
| POST | `/api/posts` | Terbitkan postingan baru | `201` + postingan baru | `400` + `{ "pesan": "..." }` |
| DELETE | `/api/posts/:id` | Hapus postingan | `200` + `{ "pesan": "Postingan dihapus" }` | `404` + `{ "pesan": "..." }` |

### POST /api/posts

Kirim JSON dengan header `Content-Type: application/json`:

```json
{
  "title": "Sketsa Ulysses",
  "tag": "Ilustrasi",
  "cover_url": "img/UlyssesChibiPin.png",
  "content": "Sketsa pertama minggu ini."
}
```

`title`, `tag`, dan `cover_url` wajib diisi. `id` dan `created_at` dibuat otomatis oleh API.

## Mencoba tanpa kode

- **Browser:** buka `http://localhost:3000/api/posts` atau `http://localhost:3000/api/posts/5` (hanya untuk GET).
- **Bruno:** buka folder `bruno/` di aplikasi Bruno. Semua request di atas sudah tersedia.

## Untuk trainer

- Data tersimpan di `data/posts.json`. Kembalikan ke isi awal dengan `npm run reset`.
- Ganti port: `PORT=4000 npm start` (ubah juga alamat API di blog trainee).
