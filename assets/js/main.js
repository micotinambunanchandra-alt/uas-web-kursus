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
const formEstimasi = document.querySelector("#formEstimasi");

if (formEstimasi) {
  const pilihProgram = document.querySelector("#pilihProgram");
  const jumlahBulan = document.querySelector("#jumlahBulan");
  const pesanSalah = document.querySelector("#pesanSalah");
  const hasilEstimasi = document.querySelector("#hasilEstimasi");

  PROGRAM.forEach(function (p) {
    pilihProgram.innerHTML += "<option value='" + p.id + "'>" + p.nama + "</option>";
  });

  function tampilkanHasil() {
    const tersimpan = localStorage.getItem("estimasi");
    if (tersimpan) {
      const data = JSON.parse(tersimpan);
      hasilEstimasi.textContent = data.nama + ", " + data.bulan + " bulan: Rp" + data.total;
      pilihProgram.value = data.id;
      jumlahBulan.value = data.bulan;
    }
  }

  formEstimasi.addEventListener("submit", function (e) {
    e.preventDefault();
    const bulan = Number(jumlahBulan.value);
    if (!Number.isInteger(bulan) || bulan < 1 || bulan > 12) {
      pesanSalah.textContent = "Isi lama belajar 1 sampai 12 bulan.";
      return;
    }
    pesanSalah.textContent = "";
    const p = PROGRAM.find(function (item) {
      return item.id === Number(pilihProgram.value);
    });
    localStorage.setItem("estimasi", JSON.stringify({ id: p.id, nama: p.nama, bulan: bulan, total: p.harga * bulan }));
    tampilkanHasil();
  });

  tampilkanHasil();
}

const formEstimasi = document.querySelector("#formEstimasi");

if (formEstimasi) {
  const pilihProgram = document.querySelector("#pilihProgram");
  const jumlahBulan = document.querySelector("#jumlahBulan");
  const pesanSalah = document.querySelector("#pesanSalah");
  const hasilEstimasi = document.querySelector("#hasilEstimasi");

  PROGRAM.forEach(function (p) {
    pilihProgram.innerHTML += "<option value='" + p.id + "'>" + p.nama + "</option>";
  });

  function tampilkanHasil() {
    const tersimpan = localStorage.getItem("estimasi");
    if (tersimpan) {
      const data = JSON.parse(tersimpan);
      hasilEstimasi.textContent = data.nama + ", " + data.bulan + " bulan: Rp" + data.total;
      pilihProgram.value = data.id;
      jumlahBulan.value = data.bulan;
    }
  }

  formEstimasi.addEventListener("submit", function (e) {
    e.preventDefault();
    const bulan = Number(jumlahBulan.value);
    if (!Number.isInteger(bulan) || bulan < 1 || bulan > 12) {
      pesanSalah.textContent = "Isi lama belajar 1 sampai 12 bulan.";
      return;
    }
    pesanSalah.textContent = "";
    const p = PROGRAM.find(function (item) {
      return item.id === Number(pilihProgram.value);
    });
    localStorage.setItem("estimasi", JSON.stringify({ id: p.id, nama: p.nama, bulan: bulan, total: p.harga * bulan }));
    tampilkanHasil();
  });

  tampilkanHasil();
}
