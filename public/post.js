// 1. Alamat API & id dari alamat post.html?id=5
const wadah = document.getElementById("detail-post");
const id = new URLSearchParams(location.search).get("id");

// 2. Sama dengan blog.js: format tanggal & tulis pesan
function formatTanggal(teks) {
  const tanggal = new Date(teks);
  return tanggal.toLocaleDateString("id-ID", {
    day: "numeric", month: "long", year: "numeric"
  });
}

function tulisPesan(teks) {
  wadah.innerHTML = `<p class="kosong">${teks}</p>`;
}

// 3. Minta satu postingan ke API, lalu tampilkan
async function muatDetail() {
  tulisPesan("Memuat postingan...");
  try {
    const respon = await fetch(API + "/api/posts/" + id);
    if (respon.ok) {
      const post = await respon.json();
      document.title = post.title;
      wadah.innerHTML = `
      <img src="${post.cover_url}" alt="${post.title}">
      <span class="tag">${post.tag}</span>
      <h1>${post.title}</h1>
      <time>${formatTanggal(post.created_at)}</time>
      <p>${post.content}</p>`
    } else {
      tulisPesan("Postingan tidak ditemukan.");
    }
  } catch (error) {
    tulisPesan("API belum menyala. Cek terminal blog-api.");
  }
}

muatDetail();


async function deletePost() {
  // 1. Pastikan ada id postingan
  if (!id) return;

  // 2. Minta konfirmasi agar tidak terhapus tidak sengaja
  const yakin = confirm("Yakin ingin menghapus postingan ini?");
  if (!yakin) return;

  try {
    // 3. Kirim permintaan DELETE ke API sesuai endpoint di README
    const respon = await fetch(`${API}/api/posts/${id}`, {
      method: "DELETE",
    });

    if (respon.ok) {
      alert("Postingan berhasil dihapus.");
      window.location.href = "http://localhost:5500/public/index.html";
    } else {
      const data = await respon.json().catch(() => ({}));
      alert(data.pesan || "Gagal menghapus postingan.");
    }
  } catch (error) {
    alert("API belum menyala. Cek terminal blog-api.");
  }
}

function ambilLove(postId) {
  if (!postId) return 0;
  const tersimpan = localStorage.getItem(`love_post_${postId}`);
  return Number(tersimpan) || 0;
}

function simpanLove(postId, jumlah) {
  if (!postId) return;
  localStorage.setItem(`love_post_${postId}`, String(jumlah));
}

async function muatDetail() {
  tulisPesan("Memuat postingan...");
  try {
    const respon = await fetch(API + "/api/posts/" + id);
    if (respon.ok) {
      const post = await respon.json();
      const jumlahLove = ambilLove(id);
      document.title = post.title;
      wadah.innerHTML = `
      <img src="${post.cover_url}" alt="${post.title}">
      <span class="tag">${post.tag}</span>
      <div class="judul-love">
        <h1>${post.title}</h1>
        <button type="button" class="love-btn" onclick="tambahLove()" aria-label="Sukai postingan">
          <span>♥</span>
          <span id="jumlah-love">${jumlahLove}</span>
        </button>
      </div>
      <time>${formatTanggal(post.created_at)}</time>
      <p>${post.content}</p>`;
    } else {
      tulisPesan("Postingan tidak ditemukan.");
    }
  } catch (error) {
    tulisPesan("API belum menyala. Cek terminal blog-api.");
  }
}

function tambahLove() {
  const elemenJumlah = document.getElementById("jumlah-love");
  if (!elemenJumlah) return;

  const angkaBaru = (Number(elemenJumlah.textContent) || 0) + 1;
  elemenJumlah.textContent = angkaBaru;
  simpanLove(id, angkaBaru);
}
