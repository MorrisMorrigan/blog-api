// blog-api: API siap pakai untuk Pertemuan 8.
// Trainee TIDAK perlu membaca atau mengubah file ini.
// Jalankan: npm install (sekali), lalu npm start.

const express = require("express");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const DATA = path.join(__dirname, "data", "posts.json");
const SEED = path.join(__dirname, "data", "seed.json");
const TAG_VALID = ["Inspirasi", "Ilustrasi", "Daily"];

// Data awal: jika posts.json belum ada, salin dari seed.json
if (!fs.existsSync(DATA)) {
  fs.copyFileSync(SEED, DATA);
}

function bacaPosts() {
  return JSON.parse(fs.readFileSync(DATA, "utf-8"));
}

function simpanPosts(posts) {
  fs.writeFileSync(DATA, JSON.stringify(posts, null, 2));
}

const app = express();
app.use(express.json());

// Izinkan halaman dari alamat lain (Live Server :5500) memanggil API ini
app.use(function (req, res, next) {
  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Headers", "Content-Type");
  res.set("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  console.log(req.method, req.url);
  next();
});

// GET /api/posts  (opsional: ?tag=Ilustrasi)
app.get("/api/posts", function (req, res) {
  let posts = bacaPosts();
  if (req.query.tag) {
    posts = posts.filter(function (p) {
      return p.tag === req.query.tag;
    });
  }
  res.json(posts);
});

// GET /api/posts/:id
app.get("/api/posts/:id", function (req, res) {
  const id = Number(req.params.id);
  const post = bacaPosts().find(function (p) {
    return p.id === id;
  });
  if (post) {
    res.json(post);
  } else {
    res.status(404).json({ pesan: "Postingan tidak ditemukan" });
  }
});

// POST /api/posts
app.post("/api/posts", function (req, res) {
  const data = req.body || {};
  if (!data.title || !data.tag || !data.cover_url) {
    return res.status(400).json({ pesan: "title, tag, dan cover_url wajib diisi" });
  }
  if (!TAG_VALID.includes(data.tag)) {
    return res.status(400).json({ pesan: "tag harus salah satu dari: " + TAG_VALID.join(", ") });
  }
  const posts = bacaPosts();
  const idTerbesar = posts.reduce(function (maks, p) {
    return Math.max(maks, p.id);
  }, 0);
  const postBaru = {
    id: idTerbesar + 1,
    title: String(data.title),
    tag: data.tag,
    cover_url: String(data.cover_url),
    content: String(data.content || ""),
    created_at: new Date().toISOString().slice(0, 10)
  };
  posts.unshift(postBaru);
  simpanPosts(posts);
  res.status(201).json(postBaru);
});

// DELETE /api/posts/:id
app.delete("/api/posts/:id", function (req, res) {
  const id = Number(req.params.id);
  const posts = bacaPosts();
  const sisa = posts.filter(function (p) {
    return p.id !== id;
  });
  if (sisa.length === posts.length) {
    return res.status(404).json({ pesan: "Postingan tidak ditemukan" });
  }
  simpanPosts(sisa);
  res.json({ pesan: "Postingan dihapus" });
});

// Alamat lain: 404
app.use(function (req, res) {
  res.status(404).json({ pesan: "Alamat API tidak ditemukan. Cek README.md" });
});

app.listen(PORT, function (error) {
  if (error) {
    console.log("GAGAL: port " + PORT + " sudah dipakai program lain.");
    console.log("Tutup server lain (Ctrl + C di terminalnya), lalu coba lagi.");
    process.exit(1);
  }
  console.log("blog-api jalan di http://localhost:" + PORT);
  console.log("Dokumentasi: buka README.md. Berhenti: Ctrl + C");
});
