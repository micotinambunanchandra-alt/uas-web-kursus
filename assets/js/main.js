function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

function urlFoto(namaFile) {
  return encodeURI(FOLDER_FOTO + namaFile);
}

function buatKartuProgram(p) {
  const kartu = document.createElement("article");
  kartu.className = "kartu-program reveal";

  const gambar = document.createElement("img");
  gambar.src = urlFoto(p.foto);
  gambar.alt = p.alt;
  gambar.loading = "lazy";
  gambar.width = 640;
  gambar.height = 480;

  const isi = document.createElement("div");
  isi.className = "kartu-isi";

  const lencana = document.createElement("span");
  lencana.className = "lencana";
  lencana.textContent = p.kategori;

  const judul = document.createElement("h3");
  judul.textContent = p.nama;

  const jenjang = document.createElement("p");
  jenjang.className = "jenjang";
  jenjang.textContent = p.jenjang;

  const harga = document.createElement("p");
  harga.className = "harga";
  harga.textContent = formatRupiah(p.harga) + " / bulan";

  const tautan = document.createElement("a");
  tautan.className = "tombol-sekunder";
  tautan.href = "detail.html?id=" + p.id;
  tautan.textContent = "Lihat detail";
  tautan.setAttribute("aria-label", "Lihat detail program " + p.nama);

  isi.append(lencana, judul, jenjang, harga, tautan);
  kartu.append(gambar, isi);
  return kartu;
}

function aktifkanReveal() {
  const elemen = document.querySelectorAll(".reveal:not(.terlihat)");
  if (!("IntersectionObserver" in window)) {
    elemen.forEach(function (el) { el.classList.add("terlihat"); });
    return;
  }
  const pengamat = new IntersectionObserver(function (daftar) {
    daftar.forEach(function (entri) {
      if (entri.isIntersecting) {
        entri.target.classList.add("terlihat");
        pengamat.unobserve(entri.target);
      }
    });
  }, { threshold: 0.12 });
  elemen.forEach(function (el) { pengamat.observe(el); });
}

function aktifkanMenu() {
  const tombol = document.querySelector("#tombol-menu");
  const menu = document.querySelector("#menu-nav");
  if (!tombol || !menu) return;

  function atur(buka) {
    menu.classList.toggle("terbuka", buka);
    tombol.setAttribute("aria-expanded", String(buka));
    tombol.setAttribute("aria-label", buka ? "Tutup menu navigasi" : "Buka menu navigasi");
  }

  tombol.addEventListener("click", function () {
    atur(tombol.getAttribute("aria-expanded") !== "true");
  });
  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) atur(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") atur(false);
  });
}

function tampilkanUnggulan() {
  const wadah = document.querySelector("#unggulan");
  if (!wadah || typeof PROGRAM === "undefined") return;
  PROGRAM.filter(function (p) { return p.unggulan; })
    .slice(0, 3)
    .forEach(function (p) { wadah.appendChild(buatKartuProgram(p)); });
}

function bacaPenyimpanan(kunci) {
  try {
    const data = JSON.parse(localStorage.getItem(kunci));
    return Array.isArray(data) ? data : [];
  } catch (e) {
    return [];
  }
}

function tulisPenyimpanan(kunci, data) {
  try {
    localStorage.setItem(kunci, JSON.stringify(data));
    return true;
  } catch (e) {
    return false;
  }
}

function setSalah(input, pesanId, teks) {
  document.getElementById(pesanId).textContent = teks;
  if (teks) {
    input.classList.add("salah");
    input.setAttribute("aria-invalid", "true");
  } else {
    input.classList.remove("salah");
    input.removeAttribute("aria-invalid");
  }
  return teks === "";
}

function tampilkanGaleri() {
  const grid = document.querySelector("#grid-galeri");
  const lightbox = document.querySelector("#lightbox");
  if (!grid || !lightbox || typeof FOTO === "undefined") return;

  const gambar = document.querySelector("#lb-gambar");
  const teks = document.querySelector("#lb-teks");
  const tutup = document.querySelector("#lb-tutup");
  const sebelum = document.querySelector("#lb-sebelum");
  const berikut = document.querySelector("#lb-berikut");
  let aktif = 0;
  let pemicu = null;

  FOTO.forEach(function (f, i) {
    const li = document.createElement("li");
    li.className = "kartu-foto reveal";

    const tombol = document.createElement("button");
    tombol.type = "button";
    tombol.className = "foto-tombol";
    tombol.setAttribute("aria-label", "Perbesar foto: " + f.judul);
    const img = document.createElement("img");
    img.src = urlFoto(f.file);
    img.alt = f.alt;
    img.width = 640;
    img.height = 480;
    img.loading = "lazy";
    tombol.appendChild(img);
    tombol.addEventListener("click", function () { buka(i, tombol); });

    const ket = document.createElement("div");
    ket.className = "foto-keterangan";
    const judul = document.createElement("h3");
    judul.textContent = f.judul;
    const dl = document.createElement("dl");
    [["Lokasi", f.lokasi], ["Tanggal", f.tanggal], ["Pemotret", f.pemotret]].forEach(function (b) {
      const dt = document.createElement("dt");
      dt.textContent = b[0];
      const dd = document.createElement("dd");
      dd.textContent = b[1];
      dl.append(dt, dd);
    });
    ket.append(judul, dl);
    li.append(tombol, ket);
    grid.appendChild(li);
  });

  function tampil(i) {
    aktif = (i + FOTO.length) % FOTO.length;
    const f = FOTO[aktif];
    gambar.src = urlFoto(f.file);
    gambar.alt = f.alt;
    teks.replaceChildren();
    const p1 = document.createElement("p");
    p1.textContent = f.judul + " (" + (aktif + 1) + " dari " + FOTO.length + ")";
    const p2 = document.createElement("p");
    p2.textContent = f.lokasi + " | " + f.tanggal + " | Foto: " + f.pemotret;
    teks.append(p1, p2);
  }

  function buka(i, elemen) {
    pemicu = elemen;
    tampil(i);
    lightbox.hidden = false;
    lightbox.classList.add("terbuka");
    document.body.style.overflow = "hidden";
    tutup.focus();
  }

  function tutupLightbox() {
    lightbox.classList.remove("terbuka");
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (pemicu) pemicu.focus();
  }

  tutup.addEventListener("click", tutupLightbox);
  sebelum.addEventListener("click", function () { tampil(aktif - 1); });
  berikut.addEventListener("click", function () { tampil(aktif + 1); });
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) tutupLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (lightbox.hidden) return;
    if (e.key === "Escape") tutupLightbox();
    if (e.key === "ArrowLeft") tampil(aktif - 1);
    if (e.key === "ArrowRight") tampil(aktif + 1);
    if (e.key === "Tab") {
      const fokusable = [tutup, sebelum, berikut];
      const idx = fokusable.indexOf(document.activeElement);
      e.preventDefault();
      const next = e.shiftKey ? idx - 1 : idx + 1;
      fokusable[(next + fokusable.length) % fokusable.length].focus();
    }
  });
}

function aktifkanEstimasi() {
  const form = document.querySelector("#form-estimasi");
  if (!form || typeof PROGRAM === "undefined") return;

  const KUNCI = "ftcRiwayatEstimasi";
  const pilih = document.querySelector("#pilih-program");
  const bulan = document.querySelector("#jumlah-bulan");
  const siswa = document.querySelector("#jumlah-siswa");
  const hasil = document.querySelector("#hasil-hitung");
  const daftar = document.querySelector("#daftar-riwayat");
  const kosong = document.querySelector("#riwayat-kosong");
  const hapus = document.querySelector("#hapus-riwayat");

  const opsiAwal = document.createElement("option");
  opsiAwal.value = "";
  opsiAwal.textContent = "Pilih program";
  pilih.appendChild(opsiAwal);
  PROGRAM.forEach(function (p) {
    const o = document.createElement("option");
    o.value = String(p.id);
    o.textContent = p.nama + " - " + formatRupiah(p.harga) + "/bulan";
    pilih.appendChild(o);
  });

  function ringkasan(r) {
    return r.nama + ": " + r.bulan + " bulan x " + r.siswa + " siswa = " + formatRupiah(r.total);
  }

  function gambarRiwayat() {
    const data = bacaPenyimpanan(KUNCI);
    daftar.replaceChildren();
    data.forEach(function (r) {
      const li = document.createElement("li");
      li.textContent = ringkasan(r) + " (" + r.waktu + ")";
      daftar.appendChild(li);
    });
    kosong.hidden = data.length > 0;
    hapus.hidden = data.length === 0;
    if (data.length > 0) hasil.textContent = "Estimasi terakhir: " + ringkasan(data[0]);
    else hasil.textContent = "Belum ada perhitungan.";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const p = PROGRAM.find(function (x) { return String(x.id) === pilih.value; });
    const b = Number(bulan.value);
    const s = Number(siswa.value);
    const okP = setSalah(pilih, "salah-program", p ? "" : "Pilih salah satu program.");
    const okB = setSalah(bulan, "salah-bulan", Number.isInteger(b) && b >= 1 && b <= 12 && bulan.value !== "" ? "" : "Isi lama belajar dengan angka bulat 1 sampai 12.");
    const okS = setSalah(siswa, "salah-siswa", Number.isInteger(s) && s >= 1 && s <= 10 && siswa.value !== "" ? "" : "Isi jumlah siswa dengan angka bulat 1 sampai 10.");
    if (!(okP && okB && okS)) return;

    const data = bacaPenyimpanan(KUNCI);
    data.unshift({
      nama: p.nama,
      bulan: b,
      siswa: s,
      total: p.harga * b * s,
      waktu: new Date().toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })
    });
    tulisPenyimpanan(KUNCI, data.slice(0, 10));
    gambarRiwayat();
  });

  hapus.addEventListener("click", function () {
    tulisPenyimpanan(KUNCI, []);
    gambarRiwayat();
  });

  gambarRiwayat();
}

function aktifkanKontak() {
  const form = document.querySelector("#form-kontak");
  if (!form || typeof PROGRAM === "undefined") return;

  const KUNCI = "ftcPesanTerkirim";
  const nama = document.querySelector("#nama");
  const wa = document.querySelector("#wa");
  const program = document.querySelector("#program-minat");
  const pesan = document.querySelector("#pesan");
  const status = document.querySelector("#status-kirim");
  const daftar = document.querySelector("#daftar-pesan");
  const kosong = document.querySelector("#pesan-kosong");

  PROGRAM.forEach(function (p) {
    const o = document.createElement("option");
    o.value = p.nama;
    o.textContent = p.nama;
    program.appendChild(o);
  });

  function gambarPesan() {
    const data = bacaPenyimpanan(KUNCI);
    daftar.replaceChildren();
    data.forEach(function (m) {
      const li = document.createElement("li");
      const judul = document.createElement("strong");
      judul.textContent = m.nama + " (" + m.wa + ") - " + m.program;
      const isi = document.createElement("p");
      isi.textContent = m.pesan;
      const waktu = document.createElement("small");
      waktu.textContent = m.waktu;
      li.append(judul, isi, waktu);
      daftar.appendChild(li);
    });
    kosong.hidden = data.length > 0;
  }

  function cekNomor(nilai) {
    if (nilai === "") return "Nomor WhatsApp wajib diisi.";
    if (!/^[0-9]+$/.test(nilai)) return "Nomor WhatsApp hanya boleh berisi angka.";
    if (!nilai.startsWith("08")) return "Nomor WhatsApp harus diawali 08.";
    if (nilai.length < 10) return "Nomor WhatsApp minimal 10 digit.";
    return "";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.textContent = "";
    const n = nama.value.trim();
    const w = wa.value.trim();
    const m = pesan.value.trim();
    const ok = [
      setSalah(nama, "salah-nama", n === "" ? "Nama lengkap wajib diisi." : ""),
      setSalah(wa, "salah-wa", cekNomor(w)),
      setSalah(program, "salah-program-minat", program.value === "" ? "Pilih salah satu program." : ""),
      setSalah(pesan, "salah-pesan", m === "" ? "Pesan wajib diisi." : "")
    ];
    if (ok.indexOf(false) !== -1) {
      const pertama = form.querySelector("[aria-invalid='true']");
      if (pertama) pertama.focus();
      return;
    }

    const data = bacaPenyimpanan(KUNCI);
    data.unshift({
      nama: n,
      wa: w,
      program: program.value,
      pesan: m,
      waktu: new Date().toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })
    });
    const tersimpan = tulisPenyimpanan(KUNCI, data.slice(0, 20));
    form.reset();
    status.textContent = tersimpan ? "Pesan terkirim dan tersimpan di browser kamu. Terima kasih!" : "Pesan terkirim, tetapi browser menolak menyimpan riwayat.";
    gambarPesan();
  });

  gambarPesan();
}

document.addEventListener("DOMContentLoaded", function () {
  aktifkanMenu();
  tampilkanUnggulan();
  tampilkanGaleri();
  aktifkanEstimasi();
  aktifkanKontak();
  aktifkanReveal();
});
