const wadah = document.querySelector("#unggulan");

if (wadah) {
  PROGRAM.slice(0, 3).forEach(function (p) {
    wadah.innerHTML += "<article><h2>" + p.nama + "</h2><p>Rp" + p.harga + "</p></article>";
  });
}
const daftar = document.querySelector("#daftar");

if (daftar) {
  const cari = document.querySelector("#cari");
  const kategori = document.querySelector("#kategori");

  function tampilkan() {
    const kata = cari.value.toLowerCase();
    daftar.innerHTML = "";
    PROGRAM.forEach(function (p) {
      const cocokNama = p.nama.toLowerCase().includes(kata);
      const cocokKategori = kategori.value === "" || p.kategori === kategori.value;
      if (cocokNama && cocokKategori) {
        daftar.innerHTML += "<article><h2>" + p.nama + "</h2><p>" + p.kategori + " - Rp" + p.harga + "</p></article>";
      }
    });
  }

  cari.addEventListener("input", tampilkan);
  kategori.addEventListener("change", tampilkan);
  tampilkan();
}
