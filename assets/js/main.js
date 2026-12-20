(function () {
  "use strict";

  var rupiah = new Intl.NumberFormat("id-ID");
  function harga(n) { return "Rp " + rupiah.format(n); }

  /* ---------- Animasi muncul saat di-scroll ---------- */
  var pengamat = "IntersectionObserver" in window
    ? new IntersectionObserver(function (daftar) {
        daftar.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("terlihat");
            pengamat.unobserve(e.target);
          }
        });
      }, { threshold: 0.1 })
    : null;
  function amatiSemua() {
    document.querySelectorAll(".reveal:not(.terlihat)").forEach(function (el) {
      if (pengamat) { pengamat.observe(el); } else { el.classList.add("terlihat"); }
    });
  }

  /* ---------- Menu hamburger ---------- */
  var tombolMenu = document.getElementById("tombol-menu");
  var menuNav = document.getElementById("menu-nav");
  if (tombolMenu && menuNav) {
    var aturMenu = function (buka) {
      menuNav.classList.toggle("terbuka", buka);
      tombolMenu.setAttribute("aria-expanded", String(buka));
      tombolMenu.setAttribute("aria-label", buka ? "Tutup menu navigasi" : "Buka menu navigasi");
    };
    tombolMenu.addEventListener("click", function () {
      aturMenu(tombolMenu.getAttribute("aria-expanded") !== "true");
    });
    menuNav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { aturMenu(false); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { aturMenu(false); tombolMenu.focus(); }
    });
  }

  /* ---------- Kartu program ---------- */
  function kartu(p) {
    return '<article class="kartu kartu-program reveal">' +
      '<div class="ikon-program">' + p.ikon + "</div>" +
      '<span class="rentang">' + p.kategori + "</span>" +
      "<h3>" + p.nama + "</h3>" +
      "<p>" + p.deskripsi + "</p>" +
      '<p class="harga">' + harga(p.harga) + " <small>/ bulan</small></p>" +
      '<a class="tombol tombol-sekunder" href="detail.html?id=' + p.id + '" aria-label="Lihat detail ' + p.nama + '">Lihat detail</a>' +
      "</article>";
  }

  /* ---------- Beranda: program unggulan ---------- */
  var unggulan = document.getElementById("unggulan");
  if (unggulan) {
    unggulan.innerHTML = PROGRAM.filter(function (p) { return p.unggulan; })
      .slice(0, 3).map(kartu).join("");
  }

  /* ---------- Katalog: cari + filter ---------- */
  var daftar = document.getElementById("daftar");
  if (daftar) {
    var cari = document.getElementById("cari");
    var kategori = document.getElementById("kategori");
    var info = document.getElementById("info-hasil");

    PROGRAM.map(function (p) { return p.kategori; })
      .filter(function (k, i, semua) { return semua.indexOf(k) === i; })
      .forEach(function (k) {
        var opsi = document.createElement("option");
        opsi.value = k;
        opsi.textContent = k;
        kategori.appendChild(opsi);
      });

    var tampilkan = function () {
      var kata = cari.value.trim().toLowerCase();
      var hasil = PROGRAM.filter(function (p) {
        var teks = (p.nama + " " + p.kategori + " " + p.jenjang + " " + p.deskripsi).toLowerCase();
        return teks.indexOf(kata) !== -1 && (kategori.value === "" || p.kategori === kategori.value);
      });
      info.textContent = "Menampilkan " + hasil.length + " dari " + PROGRAM.length + " program.";
      daftar.innerHTML = hasil.length
        ? hasil.map(kartu).join("")
        : '<div class="kosong"><h3>Program tidak ditemukan</h3><p>Coba kata kunci lain atau pilih kategori &quot;Semua kategori&quot;.</p></div>';
      amatiSemua();
    };
    cari.addEventListener("input", tampilkan);
    kategori.addEventListener("change", tampilkan);
    tampilkan();
  }

  /* ---------- Detail program ---------- */
  var wadahDetail = document.getElementById("detail");
  if (wadahDetail) {
    var param = new URLSearchParams(location.search).get("id");
    var p = param === null
      ? PROGRAM[0]
      : PROGRAM.find(function (x) { return String(x.id) === param; });
    var judul = document.getElementById("judul-halaman");
    var sub = document.getElementById("sub-detail");
    var terkait = document.getElementById("terkait");
    var lain = PROGRAM.filter(function (x) { return !p || x.id !== p.id; });

    if (p) {
      document.title = p.nama + " | Detail Program FTC";
      judul.textContent = p.nama;
      sub.textContent = p.kategori + " · " + p.jenjang;
      wadahDetail.innerHTML =
        '<div class="ikon-program ikon-besar">' + p.ikon + "</div>" +
        '<div class="rincian"><p>' + p.deskripsi + "</p><dl>" +
        "<dt>Jenjang</dt><dd>" + p.jenjang + "</dd>" +
        "<dt>Jadwal</dt><dd>" + p.jadwal + "</dd>" +
        "<dt>Biaya</dt><dd>" + harga(p.harga) + " per bulan (3 kali pertemuan per minggu)</dd>" +
        "<dt>Lokasi</dt><dd>Caffe Teras Rumah, Perumnas Pagarbatu, Jalan Jeruk No. 198</dd></dl>" +
        '<a class="tombol" href="https://wa.me/62895405344134?text=' +
        encodeURIComponent("Halo FTC, saya ingin mendaftar program " + p.nama) +
        '">Daftar via WhatsApp</a></div>';
      lain.sort(function (a, b) {
        return (b.kategori === p.kategori) - (a.kategori === p.kategori);
      });
    } else {
      judul.textContent = "Program tidak ditemukan";
      sub.textContent = "Periksa kembali tautan Anda atau pilih program dari katalog.";
      wadahDetail.innerHTML = "";
    }
    terkait.innerHTML = lain.slice(0, 3).map(kartu).join("");
    amatiSemua();
  }

  /* ---------- Bantuan penyimpanan & validasi ---------- */
  function baca(kunci) {
    try {
      var d = JSON.parse(localStorage.getItem(kunci));
      return Array.isArray(d) ? d : [];
    } catch (e) { return []; }
  }
  function simpan(kunci, data) {
    try { localStorage.setItem(kunci, JSON.stringify(data)); return true; } catch (e) { return false; }
  }
  function waktu(iso) {
    return new Date(iso).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
  }
  function isiPilihan(select) {
    PROGRAM.forEach(function (x) {
      var opsi = document.createElement("option");
      opsi.value = x.id;
      opsi.textContent = x.nama + " (" + harga(x.harga) + "/bulan)";
      select.appendChild(opsi);
    });
  }
  function galat(input, pesan) {
    document.getElementById("err-" + input.id).textContent = pesan;
    if (pesan) { input.setAttribute("aria-invalid", "true"); } else { input.removeAttribute("aria-invalid"); }
    return pesan === "";
  }
  function elemen(tag, teks, kelas) {
    var el = document.createElement(tag);
    el.textContent = teks;
    if (kelas) { el.className = kelas; }
    return el;
  }
  function pantauUlang(input, cek) {
    input.addEventListener("input", function () {
      if (input.getAttribute("aria-invalid") === "true") { cek(); }
    });
    input.addEventListener("blur", cek);
  }

  /* ---------- Fitur: kalkulator estimasi biaya ---------- */
  var formEst = document.getElementById("form-estimasi");
  if (formEst) {
    var KUNCI_EST = "ftc_riwayat_estimasi";
    var pProgram = document.getElementById("pilihProgram");
    var pBulan = document.getElementById("jumlahBulan");
    var pSiswa = document.getElementById("jumlahSiswa");
    var hasilEst = document.getElementById("hasil-estimasi");
    var daftarRiwayat = document.getElementById("daftar-riwayat");
    var kosongRiwayat = document.getElementById("kosong-riwayat");
    var hapusRiwayat = document.getElementById("hapus-riwayat");
    isiPilihan(pProgram);

    var cekProgram = function () {
      return galat(pProgram, pProgram.value === "" ? "Pilih salah satu program." : "");
    };
    var cekAngka = function (input, min, maks, nama) {
      var n = Number(input.value);
      var ok = input.value.trim() !== "" && Number.isInteger(n) && n >= min && n <= maks;
      return galat(input, ok ? "" : nama + " harus bilangan bulat " + min + " sampai " + maks + ".");
    };
    var cekBulan = function () { return cekAngka(pBulan, 1, 12, "Lama belajar"); };
    var cekSiswa = function () { return cekAngka(pSiswa, 1, 10, "Jumlah siswa"); };
    pantauUlang(pProgram, cekProgram);
    pantauUlang(pBulan, cekBulan);
    pantauUlang(pSiswa, cekSiswa);

    var gambarRiwayat = function () {
      var data = baca(KUNCI_EST);
      daftarRiwayat.innerHTML = "";
      kosongRiwayat.hidden = data.length > 0;
      hapusRiwayat.hidden = data.length === 0;
      data.forEach(function (r) {
        var li = document.createElement("li");
        li.className = "kartu";
        li.appendChild(elemen("strong", r.nama));
        li.appendChild(elemen("p", r.bulan + " bulan × " + r.siswa + " siswa = " + harga(r.total)));
        li.appendChild(elemen("small", waktu(r.waktu)));
        daftarRiwayat.appendChild(li);
      });
    };

    formEst.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = [cekProgram(), cekBulan(), cekSiswa()].every(Boolean);
      if (!ok) {
        hasilEst.textContent = "";
        formEst.querySelector('[aria-invalid="true"]').focus();
        return;
      }
      var x = PROGRAM.find(function (item) { return String(item.id) === pProgram.value; });
      var bulan = Number(pBulan.value);
      var siswa = Number(pSiswa.value);
      var total = x.harga * bulan * siswa;
      var data = baca(KUNCI_EST);
      data.unshift({ nama: x.nama, bulan: bulan, siswa: siswa, total: total, waktu: new Date().toISOString() });
      simpan(KUNCI_EST, data.slice(0, 10));
      hasilEst.textContent = "Estimasi: " + harga(x.harga) + " × " + bulan + " bulan × " + siswa + " siswa = " + harga(total);
      gambarRiwayat();
    });

    hapusRiwayat.addEventListener("click", function () {
      try { localStorage.removeItem(KUNCI_EST); } catch (e) { /* penyimpanan tidak tersedia */ }
      hasilEst.textContent = "Riwayat estimasi sudah dihapus.";
      gambarRiwayat();
    });
    gambarRiwayat();
  }

  /* ---------- Kontak: validasi formulir + pesan terkirim ---------- */
  var formKontak = document.getElementById("form-kontak");
  if (formKontak) {
    var KUNCI_PESAN = "ftc_pesan_terkirim";
    var kNama = document.getElementById("nama");
    var kWa = document.getElementById("wa");
    var kProgram = document.getElementById("programKontak");
    var kPesan = document.getElementById("pesan");
    var statusKontak = document.getElementById("status-kontak");
    var daftarPesan = document.getElementById("daftar-pesan");
    var kosongPesan = document.getElementById("kosong-pesan");
    isiPilihan(kProgram);

    var cekNama = function () {
      var v = kNama.value.trim();
      return galat(kNama, v === "" ? "Nama lengkap wajib diisi." : v.length < 3 ? "Nama minimal 3 karakter." : "");
    };
    var cekWa = function () {
      var v = kWa.value.trim();
      var pesan = "";
      if (v === "") { pesan = "Nomor WhatsApp wajib diisi."; }
      else if (!/^\d+$/.test(v)) { pesan = "Nomor WhatsApp hanya boleh berisi angka."; }
      else if (v.indexOf("08") !== 0) { pesan = "Nomor WhatsApp harus diawali 08."; }
      else if (v.length < 10) { pesan = "Nomor WhatsApp minimal 10 digit."; }
      return galat(kWa, pesan);
    };
    var cekProgramKontak = function () {
      return galat(kProgram, kProgram.value === "" ? "Pilih program yang diminati." : "");
    };
    var cekPesan = function () {
      var v = kPesan.value.trim();
      return galat(kPesan, v === "" ? "Pesan wajib diisi." : v.length < 10 ? "Pesan minimal 10 karakter." : "");
    };
    pantauUlang(kNama, cekNama);
    pantauUlang(kWa, cekWa);
    pantauUlang(kProgram, cekProgramKontak);
    pantauUlang(kPesan, cekPesan);

    var gambarPesan = function () {
      var data = baca(KUNCI_PESAN);
      daftarPesan.innerHTML = "";
      kosongPesan.hidden = data.length > 0;
      data.forEach(function (m) {
        var li = document.createElement("li");
        li.className = "kartu";
        li.appendChild(elemen("strong", m.nama + " · " + m.wa));
        li.appendChild(elemen("p", "Program: " + m.program));
        li.appendChild(elemen("p", m.pesan));
        li.appendChild(elemen("small", waktu(m.waktu)));
        daftarPesan.appendChild(li);
      });
    };

    formKontak.addEventListener("submit", function (e) {
      e.preventDefault();
      statusKontak.textContent = "";
      var ok = [cekNama(), cekWa(), cekProgramKontak(), cekPesan()].every(Boolean);
      if (!ok) {
        formKontak.querySelector('[aria-invalid="true"]').focus();
        return;
      }
      var x = PROGRAM.find(function (item) { return String(item.id) === kProgram.value; });
      var data = baca(KUNCI_PESAN);
      data.unshift({
        nama: kNama.value.trim(), wa: kWa.value.trim(), program: x.nama,
        pesan: kPesan.value.trim(), waktu: new Date().toISOString()
      });
      simpan(KUNCI_PESAN, data.slice(0, 20));
      statusKontak.textContent = "Terima kasih, " + kNama.value.trim() + "! Pesan Anda berhasil disimpan di bawah.";
      formKontak.reset();
      gambarPesan();
    });
    gambarPesan();
  }

  /* ---------- Galeri: lightbox ---------- */
  var lightbox = document.getElementById("lightbox");
  if (lightbox) {
    var tombolFoto = Array.prototype.slice.call(document.querySelectorAll(".foto-tombol"));
    var lbGambar = document.getElementById("lb-gambar");
    var lbTeks = document.getElementById("lb-teks");
    var lbTutup = document.getElementById("lb-tutup");
    var lbSebelum = document.getElementById("lb-sebelum");
    var lbBerikut = document.getElementById("lb-berikut");
    var indeks = 0;
    var pemicu = null;

    var tampilFoto = function (i) {
      indeks = (i + tombolFoto.length) % tombolFoto.length;
      var kartuFoto = tombolFoto[indeks].closest("li");
      var dd = kartuFoto.querySelectorAll("dd");
      lbGambar.innerHTML = tombolFoto[indeks].querySelector("svg").outerHTML;
      lbTeks.innerHTML = "";
      lbTeks.appendChild(elemen("h3", kartuFoto.querySelector("h3").textContent));
      lbTeks.appendChild(elemen("p", dd[0].textContent));
      lbTeks.appendChild(elemen("p", dd[1].textContent + " · Foto: " + dd[2].textContent));
    };
    var bukaLightbox = function (i, asal) {
      pemicu = asal;
      tampilFoto(i);
      lightbox.classList.add("terbuka");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      lbTutup.focus();
    };
    var tutupLightbox = function () {
      lightbox.classList.remove("terbuka");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (pemicu) { pemicu.focus(); }
    };

    tombolFoto.forEach(function (t, i) {
      t.addEventListener("click", function () { bukaLightbox(i, t); });
    });
    lbTutup.addEventListener("click", tutupLightbox);
    lbSebelum.addEventListener("click", function () { tampilFoto(indeks - 1); });
    lbBerikut.addEventListener("click", function () { tampilFoto(indeks + 1); });
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox) { tutupLightbox(); } });
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("terbuka")) { return; }
      if (e.key === "Escape") { tutupLightbox(); }
      else if (e.key === "ArrowLeft") { tampilFoto(indeks - 1); }
      else if (e.key === "ArrowRight") { tampilFoto(indeks + 1); }
      else if (e.key === "Tab") {
        var fokus = [lbTutup, lbSebelum, lbBerikut];
        var i = fokus.indexOf(document.activeElement);
        e.preventDefault();
        fokus[(i + (e.shiftKey ? -1 : 1) + fokus.length) % fokus.length].focus();
      }
    });
  }

  amatiSemua();
})();
