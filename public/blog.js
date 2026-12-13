// 1. Alamat API(lihat README.md di folder blog-api)
const wadah = document.getElementById("daftar-post");

// 2. Ubah "2025-06-02" menjadi "2 Juni 2025
function formatTanggal(teks) {
  const tanggal = new Date(teks);
  return tanggal.toLocaleDateString("id-ID", {
    day: "numeric", month: "long", year:"numeric"
  });
}

// 3. Cetakan: 1 post masuk, 1 kartu (bisa diklik) keluar
function buatKartu(post) {
  return `
  <a href ="post.html?id=${post.id}" class="kartu-link">
  <article class="kartu-post">
  <img src="${post.cover_url}" alt="${post.title}">
  <span class="tag">${post.tag}</span>
  <h3>${post.title}</h3>
  <time>${formatTanggal(post.created_at)}</time>
  </article>
  </a>`;
}

// 4. Tulis pesan di wadah: memuat, kosong, atau gagal
function tulisPesan(teks) {
  wadah.innerHTML = `<p class="kosong">${teks}</p>`;
}

// 5. Tampilkan semua kartu, atau pesan jika kosong
function tampilkanPosts(daftar) {
  if (daftar.length === 0) {
    tulisPesan("Belum ada postingan.");
  } else {
    wadah.innerHTML = "";
    daftar.forEach(function (post) {
      wadah.innerHTML += buatKartu(post);
    });
  }
}

// 6. Minta daftar postingan ke API
async function muatPosts(tag) {
  tulisPesan("Memuat postingan...");
  let alamat = API + "/api/posts";
  if (tag && tag !=="Semua") {
    alamat = alamat +"?tag="+ tag;
  }
  try {
    const respon = await fetch(alamat);
    const posts = await respon.json();
    tampilkanPosts(posts);
  } catch (error) {
    tulisPesan("API belum menyala. Cek terminal blog-api.");
  }
}

muatPosts();

// 7. Tombol filter: minta ulang ke API dengan tag yang diklik
const semuaTombol = document.querySelectorAll(".tombol-filter");

semuaTombol.forEach(function(tombol) {
  tombol.addEventListener("click",function() {
    muatPosts(tombol.dataset.tag);
    semuaTombol.forEach(function(t) {
      t.classList.remove("aktif");
    });
    tombol.classList.add("aktif");
    });
});

// P5: semua data diambil, browser yang memilah
posts.filter(function(post) {
  return post.tag === tag;
});