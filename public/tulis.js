// 1. Alamat API & elemen di tulis.html
const API = "http://localhost:3000";
const form = document.getElementById("form-post");
const pesan = document.getElementById("pesan");

// 2. Saat form dikirim: kirim isinya ke API (POST)
form.addEventListener("submit", async function (event) {
    event.preventDefault();
    const postBaru = {
        title: form.elements.title.value,
        tag: form.elements.tag.value,
        cover_url: form.elements.cover_url.value,
        content: form.elements.content.value
    };
    const respon = await fetch(API + "/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postBaru)
    }); 
    const hasil = await respon.json();
    if (respon.ok) {
        pesan.innerHTML =
        `Terbit! <a href="post.html?id=${hasil.id}">Lihat</a>`;
        form.reset();
    } else {
        pesan.textContent = hasil.pesan;
    }
});