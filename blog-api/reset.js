// npm run reset: kembalikan data ke isi awal (seed.json)
const fs = require("fs");
const path = require("path");

fs.copyFileSync(
  path.join(__dirname, "data", "seed.json"),
  path.join(__dirname, "data", "posts.json")
);
console.log("Data dikembalikan ke isi awal.");
