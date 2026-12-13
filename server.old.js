// Tangga 1: server pertama membalas dengan teks biasa
// 1. Modul bawaan Node.js + data postingan 
const http = require("http");
const posts = require("./posts.json")

// 2. Balas permitaan dengan data JSON
function kirim(res, status, data) {
    res.statusCode = status;
    res.setHeader("Content-Type", "application/json");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.end(JSON.stringify(data));
}
// 3. Server: baca alamat yang diminta, pilih jawabannya
const server = http.createServer(function (req, res){
    console.log(req.method, req.url);
    if(req.url === "/api/posts"){
        kirim(res, 200, posts);
    } else {
        kirim(res, 404, {pesan:"Alamat tidak ditemukan"});
    }
});

const appPort = 3005

server.listen(appPort, function () {
    console.log(`Server running in http://localhost:${appPort}`);
});



