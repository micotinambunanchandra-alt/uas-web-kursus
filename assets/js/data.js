const S = "#0F172A";
function ikonSvg(isi) {
  return '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">' + isi + "</svg>";
}

const PROGRAM = [
  {
    id: 1, nama: "Calistung Ceria", kategori: "Dasar", jenjang: "TK – SD awal", harga: 80000, unggulan: true,
    jadwal: "Senin, Rabu, Jumat · 15.30–16.30 WIB",
    deskripsi: "Belajar membaca, menulis, dan berhitung dengan cara menyenangkan, penuh warna, dan tanpa tekanan.",
    ikon: ikonSvg('<rect x="6" y="22" width="24" height="24" rx="5" fill="#FACC15" stroke="' + S + '" stroke-width="3"/><rect x="34" y="22" width="24" height="24" rx="5" fill="#1D4ED8" stroke="' + S + '" stroke-width="3"/><text x="18" y="40" text-anchor="middle" font-size="16" font-weight="800" font-family="Arial,sans-serif" fill="' + S + '">A</text><text x="46" y="40" text-anchor="middle" font-size="16" font-weight="800" font-family="Arial,sans-serif" fill="#fff">1</text>')
  },
  {
    id: 2, nama: "Matematika SD", kategori: "Akademik", jenjang: "SD", harga: 90000, unggulan: false,
    jadwal: "Selasa, Kamis, Sabtu · 15.30–17.00 WIB",
    deskripsi: "Menguasai operasi hitung dasar, pecahan, dan soal cerita dengan strategi dan logika yang kuat.",
    ikon: ikonSvg('<circle cx="32" cy="32" r="25" fill="#1D4ED8" stroke="' + S + '" stroke-width="3"/><path d="M32 19v26M19 32h26" stroke="#FACC15" stroke-width="6" stroke-linecap="round"/>')
  },
  {
    id: 3, nama: "Matematika SMP – SMA", kategori: "Akademik", jenjang: "SMP – SMA", harga: 120000, unggulan: false,
    jadwal: "Senin, Rabu, Jumat · 16.30–18.00 WIB",
    deskripsi: "Aljabar, geometri, hingga persiapan ujian dengan latihan soal bertahap dan pembahasan langsung.",
    ikon: ikonSvg('<path d="M10 54V10l44 44z" fill="#FACC15" stroke="' + S + '" stroke-width="3" stroke-linejoin="round"/><path d="M10 22h8M10 32h8M10 42h8" stroke="' + S + '" stroke-width="3" stroke-linecap="round"/>')
  },
  {
    id: 4, nama: "English for Kids", kategori: "Bahasa", jenjang: "SD", harga: 90000, unggulan: false,
    jadwal: "Selasa, Kamis, Sabtu · 14.00–15.30 WIB",
    deskripsi: "Mengenal kosakata dan percakapan Bahasa Inggris lewat permainan, lagu, dan cerita bergambar.",
    ikon: ikonSvg('<path d="M8 12h48v30H30l-12 10V42H8z" fill="#1D4ED8" stroke="' + S + '" stroke-width="3" stroke-linejoin="round"/><text x="32" y="33" text-anchor="middle" font-size="16" font-weight="800" font-family="Arial,sans-serif" fill="#FACC15">Hi!</text>')
  },
  {
    id: 5, nama: "English Pelajar", kategori: "Bahasa", jenjang: "SMP – SMA", harga: 120000, unggulan: true,
    jadwal: "Senin, Rabu, Jumat · 14.00–15.30 WIB",
    deskripsi: "Grammar, speaking, dan listening secara interaktif untuk menunjang nilai sekolah dan percaya diri berbicara.",
    ikon: ikonSvg('<circle cx="32" cy="32" r="25" fill="#FACC15" stroke="' + S + '" stroke-width="3"/><ellipse cx="32" cy="32" rx="11" ry="25" fill="none" stroke="' + S + '" stroke-width="3"/><path d="M7 32h50M12 20h40M12 44h40" fill="none" stroke="' + S + '" stroke-width="3"/>')
  },
  {
    id: 6, nama: "Komputer Dasar", kategori: "Komputer", jenjang: "Pelajar, mahasiswa, umum", harga: 100000, unggulan: false,
    jadwal: "Selasa, Kamis, Sabtu · 16.00–17.30 WIB",
    deskripsi: "Mengenal perangkat komputer, mengetik cepat, mengelola file, dan memakai internet dengan aman.",
    ikon: ikonSvg('<rect x="6" y="10" width="52" height="36" rx="5" fill="#1D4ED8" stroke="' + S + '" stroke-width="3"/><rect x="14" y="18" width="36" height="20" rx="2" fill="#FACC15"/><path d="M22 55h20M32 46v9" stroke="' + S + '" stroke-width="3" stroke-linecap="round"/>')
  },
  {
    id: 7, nama: "Microsoft Office", kategori: "Komputer", jenjang: "Pelajar, mahasiswa, umum", harga: 150000, unggulan: false,
    jadwal: "Senin, Rabu, Jumat · 16.00–17.30 WIB",
    deskripsi: "Mahir Word, Excel, dan PowerPoint untuk tugas sekolah, kuliah, maupun kebutuhan pekerjaan.",
    ikon: ikonSvg('<path d="M14 6h26l12 12v40H14z" fill="#fff" stroke="' + S + '" stroke-width="3" stroke-linejoin="round"/><path d="M40 6v12h12" fill="#FACC15" stroke="' + S + '" stroke-width="3" stroke-linejoin="round"/><path d="M22 32h22M22 40h22M22 48h13" stroke="#1D4ED8" stroke-width="3" stroke-linecap="round"/>')
  },
  {
    id: 8, nama: "Coding Pemula", kategori: "Komputer", jenjang: "SMP – mahasiswa, umum", harga: 180000, unggulan: true,
    jadwal: "Selasa, Kamis, Sabtu · 18.00–19.30 WIB",
    deskripsi: "Belajar logika pemrograman dan menulis kode pertama Anda, dengan sertifikat kelulusan di akhir kelas.",
    ikon: ikonSvg('<rect x="6" y="12" width="52" height="40" rx="6" fill="' + S + '"/><path d="M24 26l-8 6 8 6M40 26l8 6-8 6" fill="none" stroke="#FACC15" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M35 24l-6 16" stroke="#fff" stroke-width="3" stroke-linecap="round"/>')
  },
  {
    id: 9, nama: "Web Dasar HTML, CSS & JS", kategori: "Komputer", jenjang: "SMA – mahasiswa, umum", harga: 200000, unggulan: false,
    jadwal: "Senin, Rabu, Jumat · 18.00–19.30 WIB",
    deskripsi: "Membuat website responsif pertama Anda dari nol, lalu mempublikasikannya agar bisa dibuka siapa saja.",
    ikon: ikonSvg('<rect x="6" y="10" width="52" height="44" rx="6" fill="#fff" stroke="' + S + '" stroke-width="3"/><path d="M6 24h52" stroke="' + S + '" stroke-width="3"/><circle cx="15" cy="17" r="2.5" fill="#1D4ED8"/><circle cx="23" cy="17" r="2.5" fill="#FACC15" stroke="' + S + '"/><rect x="14" y="31" width="16" height="15" rx="2" fill="#1D4ED8"/><path d="M36 33h14M36 40h14M36 47h8" stroke="' + S + '" stroke-width="3" stroke-linecap="round"/>')
  }
];
