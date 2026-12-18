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

const detail = document.querySelector("#detail");

if (detail) {
  const id = Number(new URLSearchParams(location.search).get("id"));
  const p = PROGRAM.find(function (item) {
    return item.id === id;
  });

  if (p) {
    detail.innerHTML = "<h1>" + p.nama + "</h1><p>Kategori: " + p.kategori + "</p><p>Biaya: Rp" + p.harga + "</p>";
    const terkait = document.querySelector("#terkait");
    PROGRAM.forEach(function (x) {
      if (x.kategori === p.kategori && x.id !== p.id) {
        terkait.innerHTML += "<p><a href='detail.html?id=" + x.id + "'>" + x.nama + "</a></p>";
      }
    });
  } else {
    detail.innerHTML = "<h1>Program tidak ditemukan</h1>";
  }
}
