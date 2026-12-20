const FOLDER_FOTO = "assets/img/";
const LOKASI_FTC = "Bimbel FTC, Perumnas Pagarbatu Jl. Jeruk No. 198";
const TANGGAL_FOTO = "20 Desember 2026";
const PEMOTRET = "Tim Duo Pintar (Chandra & Falma)";

const FOTO = [
  { id: 1, file: "WhatsApp Image 2026-12-20 at 16.25.39-100kb.jpg", judul: "Belajar bersama di meja panjang", alt: "Anak-anak belajar di meja kayu panjang di teras kafe FTC, papan tulis putih terlihat di belakang", lokasi: LOKASI_FTC, tanggal: TANGGAL_FOTO, pemotret: PEMOTRET },
  { id: 2, file: "WhatsApp Image 2026-12-20 at 16.25.39 (1)-100kb.jpg", judul: "Kelas komputer dan laptop", alt: "Sejumlah peserta duduk berderet di meja panjang dengan laptop saat kelas komputer", lokasi: LOKASI_FTC, tanggal: TANGGAL_FOTO, pemotret: PEMOTRET },
  { id: 3, file: "WhatsApp Image 2026-12-20 at 16.25.41-100kb.jpg", judul: "Kelompok belajar anak perempuan", alt: "Sekelompok anak perempuan belajar bersama di meja kayu di teras FTC", lokasi: LOKASI_FTC, tanggal: TANGGAL_FOTO, pemotret: PEMOTRET },
  { id: 4, file: "WhatsApp Image 2026-12-20 at 16.25.44-100kb.jpg", judul: "Mengerjakan tugas di meja kuning", alt: "Siswa mengerjakan tugas di meja kayu kuning dengan papan tulis penuh coretan di dinding", lokasi: LOKASI_FTC, tanggal: TANGGAL_FOTO, pemotret: PEMOTRET },
  { id: 5, file: "WhatsApp Image 2026-12-20 at 16.26.11-100kb.jpg", judul: "Diskusi kelompok kecil", alt: "Beberapa siswa duduk melingkar membahas soal di meja kayu dengan dinding bergambar grafiti", lokasi: LOKASI_FTC, tanggal: TANGGAL_FOTO, pemotret: PEMOTRET },
  { id: 6, file: "WhatsApp Image 2026-12-20 at 16.26.12-100kb.jpg", judul: "Suasana ruang belajar", alt: "Anak-anak mengerjakan tugas di ruang belajar FTC dengan rak buku di latar belakang", lokasi: LOKASI_FTC, tanggal: TANGGAL_FOTO, pemotret: PEMOTRET },
  { id: 7, file: "WhatsApp Image 2026-12-20 at 16.26.12 (1)-100kb.jpg", judul: "Saling membantu menyelesaikan soal", alt: "Siswa saling membantu menyelesaikan soal di meja belajar FTC", lokasi: LOKASI_FTC, tanggal: TANGGAL_FOTO, pemotret: PEMOTRET },
  { id: 8, file: "WhatsApp Image 2026-12-20 at 16.26.14-100kb.jpg", judul: "Belajar dengan teman satu meja", alt: "Empat siswa belajar bersama di meja kayu kuning sambil memegang lembar soal", lokasi: LOKASI_FTC, tanggal: TANGGAL_FOTO, pemotret: PEMOTRET },
  { id: 9, file: "WhatsApp Image 2026-12-20 at 16.26.15-100kb.jpg", judul: "Kelas ramai di bawah lampu hangat", alt: "Ruang kelas FTC yang ramai oleh siswa dan pengajar di bawah lampu gantung hangat", lokasi: LOKASI_FTC, tanggal: TANGGAL_FOTO, pemotret: PEMOTRET },
  { id: 10, file: "WhatsApp Image 2026-12-20 at 16.26.16-100kb.jpg", judul: "Pengajar mendampingi siswa", alt: "Pengajar berdiri mendampingi siswa yang duduk belajar di ruang kelas FTC", lokasi: LOKASI_FTC, tanggal: TANGGAL_FOTO, pemotret: PEMOTRET }
];

const PROGRAM = [
  {
    id: 1, nama: "Calistung", kategori: "Akademik", jenjang: "TK - SD awal", harga: 80000,
    jadwal: "3 kali pertemuan per minggu",
    deskripsi: "Belajar membaca, menulis, dan berhitung dengan cara menyenangkan, mulai dari mengenal huruf dan angka sampai lancar membaca kalimat sederhana.",
    foto: "WhatsApp Image 2026-12-20 at 16.25.41-100kb.jpg", alt: FOTO[2].alt, unggulan: true
  },
  {
    id: 2, nama: "Bahasa Inggris SD", kategori: "Bahasa", jenjang: "SD", harga: 100000,
    jadwal: "3 kali pertemuan per minggu",
    deskripsi: "Mengenal kosakata dan percakapan dasar Bahasa Inggris lewat permainan, lagu, dan latihan singkat yang interaktif.",
    foto: "WhatsApp Image 2026-12-20 at 16.26.14-100kb.jpg", alt: FOTO[7].alt, unggulan: true
  },
  {
    id: 3, nama: "Bahasa Inggris SMP/SMA", kategori: "Bahasa", jenjang: "SMP - SMA", harga: 100000,
    jadwal: "3 kali pertemuan per minggu",
    deskripsi: "Memperkuat grammar, membaca, dan percakapan Bahasa Inggris untuk membantu nilai sekolah dan persiapan ujian.",
    foto: "WhatsApp Image 2026-12-20 at 16.26.11-100kb.jpg", alt: FOTO[4].alt, unggulan: false
  },
  {
    id: 4, nama: "Matematika SD", kategori: "Akademik", jenjang: "SD", harga: 100000,
    jadwal: "3 kali pertemuan per minggu",
    deskripsi: "Membangun dasar berhitung, logika, dan cara menyelesaikan soal cerita dengan langkah yang mudah dipahami.",
    foto: "WhatsApp Image 2026-12-20 at 16.25.44-100kb.jpg", alt: FOTO[3].alt, unggulan: false
  },
  {
    id: 5, nama: "Matematika SMP/SMA", kategori: "Akademik", jenjang: "SMP - SMA", harga: 100000,
    jadwal: "3 kali pertemuan per minggu",
    deskripsi: "Belajar Matematika dengan strategi dan logika yang kuat, dari aljabar sampai latihan soal ujian.",
    foto: "WhatsApp Image 2026-12-20 at 16.26.12 (1)-100kb.jpg", alt: FOTO[6].alt, unggulan: false
  },
  {
    id: 6, nama: "Komputer Dasar", kategori: "Komputer", jenjang: "Pelajar, mahasiswa, umum", harga: 150000,
    jadwal: "3 kali pertemuan per minggu",
    deskripsi: "Mengenal komputer dari nol: cara mengoperasikan, mengelola file, dan memakai internet dengan aman. Bersertifikat kelulusan.",
    foto: "WhatsApp Image 2026-12-20 at 16.25.39 (1)-100kb.jpg", alt: FOTO[1].alt, unggulan: false
  },
  {
    id: 7, nama: "Microsoft Office", kategori: "Komputer", jenjang: "Pelajar, mahasiswa, umum", harga: 150000,
    jadwal: "3 kali pertemuan per minggu",
    deskripsi: "Menguasai Word, Excel, dan PowerPoint untuk tugas sekolah, kuliah, dan pekerjaan. Bersertifikat kelulusan.",
    foto: "WhatsApp Image 2026-12-20 at 16.26.12-100kb.jpg", alt: FOTO[5].alt, unggulan: false
  },
  {
    id: 8, nama: "Dasar Coding Web", kategori: "Komputer", jenjang: "Pelajar, mahasiswa, umum", harga: 150000,
    jadwal: "3 kali pertemuan per minggu",
    deskripsi: "Mengenal HTML, CSS, dan JavaScript dasar untuk membuat halaman web sederhana. Bersertifikat kelulusan.",
    foto: "WhatsApp Image 2026-12-20 at 16.26.15-100kb.jpg", alt: FOTO[8].alt, unggulan: true
  },
  {
    id: 9, nama: "Desain Grafis", kategori: "Komputer", jenjang: "Pelajar, mahasiswa, umum", harga: 150000,
    jadwal: "3 kali pertemuan per minggu",
    deskripsi: "Belajar membuat poster, logo, dan materi visual sederhana dengan aplikasi desain. Bersertifikat kelulusan.",
    foto: "WhatsApp Image 2026-12-20 at 16.26.16-100kb.jpg", alt: FOTO[9].alt, unggulan: false
  }
];
