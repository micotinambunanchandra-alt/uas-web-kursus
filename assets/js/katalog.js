function aktifkanKatalog() {
  const daftar = document.querySelector("#daftar-katalog");
  if (!daftar || typeof PROGRAM === "undefined") return;

  const cari = document.querySelector("#cari");
  const kategori = document.querySelector("#kategori");
  const info = document.querySelector("#info-hasil");
  const kosong = document.querySelector("#kosong");

  const daftarKategori = [];
  PROGRAM.forEach(function (p) {
    if (daftarKategori.indexOf(p.kategori) === -1) daftarKategori.push(p.kategori);
  });
  daftarKategori.forEach(function (k) {
    const opsi = document.createElement("option");
    opsi.value = k;
    opsi.textContent = k;
    kategori.appendChild(opsi);
  });

  function tampilkan() {
    const kata = cari.value.trim().toLowerCase();
    const hasil = PROGRAM.filter(function (p) {
      const teks = (p.nama + " " + p.kategori + " " + p.jenjang + " " + p.deskripsi).toLowerCase();
      const cocokKata = kata === "" || teks.includes(kata);
      const cocokKategori = kategori.value === "" || p.kategori === kategori.value;
      return cocokKata && cocokKategori;
    });

    daftar.replaceChildren();
    hasil.forEach(function (p) { daftar.appendChild(buatKartuProgram(p)); });
    kosong.hidden = hasil.length !== 0;
    info.textContent = "Menampilkan " + hasil.length + " dari " + PROGRAM.length + " program.";
    aktifkanReveal();
  }

  cari.addEventListener("input", tampilkan);
  kategori.addEventListener("change", tampilkan);
  tampilkan();
}

function buatBarisInfo(dl, label, isi) {
  const dt = document.createElement("dt");
  dt.textContent = label;
  const dd = document.createElement("dd");
  dd.textContent = isi;
  dl.append(dt, dd);
}

function aktifkanDetail() {
  const wadah = document.querySelector("#detail");
  if (!wadah || typeof PROGRAM === "undefined") return;

  const judul = document.querySelector("#judul-halaman");
  const ringkas = document.querySelector("#ringkas-detail");
  const id = Number(new URLSearchParams(window.location.search).get("id"));
  const p = PROGRAM.find(function (item) { return item.id === id; });

  const kembali = document.createElement("a");
  kembali.className = "tombol-sekunder";
  kembali.href = "katalog.html";
  kembali.textContent = "\u2190 Kembali ke katalog";

  if (!p) {
    judul.textContent = "Program tidak ditemukan";
    ringkas.textContent = "Alamat program yang kamu buka tidak valid atau sudah tidak tersedia.";
    document.title = "Program tidak ditemukan | Bimbel Future Techno Course (FTC)";
    wadah.appendChild(kembali);
    return;
  }

  judul.textContent = p.nama;
  ringkas.textContent = p.kategori + " \u2022 " + p.jenjang;
  document.title = p.nama + " | Bimbel Future Techno Course (FTC)";

  const grid = document.createElement("div");
  grid.className = "detail-grid reveal";

  const gambar = document.createElement("img");
  gambar.className = "detail-foto";
  gambar.src = urlFoto(p.foto);
  gambar.alt = p.alt;
  gambar.width = 640;
  gambar.height = 480;

  const kolom = document.createElement("div");
  const lencana = document.createElement("span");
  lencana.className = "lencana";
  lencana.textContent = p.kategori;

  const deskripsi = document.createElement("p");
  deskripsi.textContent = p.deskripsi;

  const dl = document.createElement("dl");
  dl.className = "daftar-info";
  buatBarisInfo(dl, "Jenjang", p.jenjang);
  buatBarisInfo(dl, "Biaya", formatRupiah(p.harga) + " per bulan");
  buatBarisInfo(dl, "Jadwal", p.jadwal);

  const aksi = document.createElement("p");
  const hitung = document.createElement("a");
  hitung.className = "tombol";
  hitung.href = "fitur.html";
  hitung.textContent = "Hitung estimasi biaya";
  aksi.appendChild(hitung);

  const aksiKembali = document.createElement("p");
  aksiKembali.appendChild(kembali);

  kolom.append(lencana, deskripsi, dl, aksi, aksiKembali);
  grid.append(gambar, kolom);
  wadah.appendChild(grid);

  const terkait = PROGRAM.filter(function (x) {
    return x.kategori === p.kategori && x.id !== p.id;
  });
  if (terkait.length > 0) {
    const seksi = document.querySelector("#seksi-terkait");
    const daftar = document.querySelector("#terkait");
    terkait.slice(0, 3).forEach(function (x) { daftar.appendChild(buatKartuProgram(x)); });
    seksi.hidden = false;
  }
  aktifkanReveal();
}

document.addEventListener("DOMContentLoaded", function () {
  aktifkanKatalog();
  aktifkanDetail();
});
