const wadah = document.querySelector("#unggulan");

if (wadah) {
  PROGRAM.slice(0, 3).forEach(function (p) {
    wadah.innerHTML += "<article><h2>" + p.nama + "</h2><p>Rp" + p.harga + "</p></article>";
  });
}
