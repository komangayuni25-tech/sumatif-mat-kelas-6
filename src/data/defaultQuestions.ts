import { Question } from '../types';

/**
 * Bank Soal Standar Asesmen Sumatif Mata Pelajaran MATEMATIKA
 * Kelas 6 SD - Kurikulum Merdeka
 * SD Negeri 3 Loloan Timur
 *
 * Lingkup Materi:
 * 1. Perkalian Pecahan
 * 2. Pembagian Pecahan
 * 3. Bilangan Desimal
 * 4. Konsep Rasio
 * 5. Konsep Kesamaan Rasio
 * 6. Penerapan Rasio
 *
 * Komposisi Soal:
 * - 35 Butir Pilihan Ganda (PG) [Nomor 1 - 35] (Bobot: 2 poin/butir = 70 poin)
 * - 5 Butir Pilihan Ganda Kompleks Kategori (3 Pernyataan Benar/Salah) [Nomor 36 - 40] (Bobot: 6 poin/butir = 30 poin)
 * Total: 40 Butir Soal (Skor Maksimal: 100 poin)
 */

export const INITIAL_QUESTIONS: Question[] = [
  // ============================================================================
  // BAGIAN I: 35 SOAL PILIHAN GANDA (PG)
  // ============================================================================

  // --- LINGKUP MATERI 1: PERKALIAN PECAHAN (SOAL 1 - 6) ---
  {
    id: 1,
    type: 'pg',
    element: 'Mengoperasikan perkalian pecahan dengan bilangan asli dan sebaliknya',
    topic: 'Perkalian Pecahan',
    level: 'L1',
    difficulty: 'Mudah',
    scoreWeight: 2,
    indicator: 'Disajikan model gambar persegi pecahan, siswa dapat menentukan bentuk perkalian bilangan asli dengan pecahan dan hasilnya.',
    image: `<svg viewBox="0 0 420 130" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
      <rect width="420" height="130" rx="12" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5"/>
      <text x="210" y="22" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1e3a8a" text-anchor="middle">MODEL PERKALIAN PECAHAN (3 KELOMPOK)</text>
      <g transform="translate(24, 38)">
        <rect x="0" y="0" width="22" height="60" fill="#2563eb" stroke="#1e40af" stroke-width="1.5"/>
        <rect x="22" y="0" width="22" height="60" fill="#2563eb" stroke="#1e40af" stroke-width="1.5"/>
        <rect x="44" y="0" width="22" height="60" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
        <rect x="66" y="0" width="22" height="60" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
        <rect x="88" y="0" width="22" height="60" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
        <text x="55" y="76" font-family="sans-serif" font-size="10" font-weight="bold" fill="#1e40af" text-anchor="middle">2/5 bagian</text>
      </g>
      <text x="145" y="74" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1e3a8a" text-anchor="middle">+</text>
      <g transform="translate(155, 38)">
        <rect x="0" y="0" width="22" height="60" fill="#2563eb" stroke="#1e40af" stroke-width="1.5"/>
        <rect x="22" y="0" width="22" height="60" fill="#2563eb" stroke="#1e40af" stroke-width="1.5"/>
        <rect x="44" y="0" width="22" height="60" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
        <rect x="66" y="0" width="22" height="60" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
        <rect x="88" y="0" width="22" height="60" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
        <text x="55" y="76" font-family="sans-serif" font-size="10" font-weight="bold" fill="#1e40af" text-anchor="middle">2/5 bagian</text>
      </g>
      <text x="276" y="74" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1e3a8a" text-anchor="middle">+</text>
      <g transform="translate(286, 38)">
        <rect x="0" y="0" width="22" height="60" fill="#2563eb" stroke="#1e40af" stroke-width="1.5"/>
        <rect x="22" y="0" width="22" height="60" fill="#2563eb" stroke="#1e40af" stroke-width="1.5"/>
        <rect x="44" y="0" width="22" height="60" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
        <rect x="66" y="0" width="22" height="60" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
        <rect x="88" y="0" width="22" height="60" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
        <text x="55" y="76" font-family="sans-serif" font-size="10" font-weight="bold" fill="#1e40af" text-anchor="middle">2/5 bagian</text>
      </g>
    </svg>`,
    text: 'Perhatikan gambar model pecahan di atas! Setiap batang persegi panjang bernilai 2/5 bagian yang diarsir biru. Bentuk perkalian dan hasil paling tepat yang ditunjukkan oleh gambar tersebut adalah ...',
    options: [
      { id: 'A', text: '3 × 2/5 = 6/5 atau 1 1/5' },
      { id: 'B', text: '3 × 2/5 = 6/15 atau 2/5' },
      { id: 'C', text: '2 × 3/5 = 5/5 atau 1' },
      { id: 'D', text: '3 × 3/5 = 9/5 atau 1 4/5' },
    ],
    correctAnswer: 'A',
    explanation: 'Terdapat 3 kelompok bagian yang masing-masing bernilai 2/5, sehingga bentuk perkaliannya adalah 3 × 2/5 = (3 × 2)/5 = 6/5 = 1 1/5.',
  },
  {
    id: 2,
    type: 'pg',
    element: 'Mengoperasikan perkalian pecahan dengan bilangan asli dan sebaliknya',
    topic: 'Perkalian Pecahan',
    level: 'L1',
    difficulty: 'Mudah',
    scoreWeight: 2,
    indicator: 'Siswa dapat menghitung hasil perkalian bilangan asli dengan pecahan biasa dalam bentuk paling sederhana.',
    text: 'Hasil dari operasi perkalian 4 × 3/8 dalam bentuk pecahan campuran paling sederhana adalah ...',
    options: [
      { id: 'A', text: '1 1/4' },
      { id: 'B', text: '1 1/2' },
      { id: 'C', text: '2 1/2' },
      { id: 'D', text: '3/4' },
    ],
    correctAnswer: 'B',
    explanation: '4 × 3/8 = (4 × 3)/8 = 12/8. Jika disederhanakan dengan membagi pembilang dan penyebut dengan 4, diperoleh 3/2 = 1 1/2.',
  },
  {
    id: 3,
    type: 'pg',
    element: 'Mengoperasikan perkalian pecahan dengan bilangan asli dan sebaliknya',
    topic: 'Perkalian Pecahan',
    level: 'L2',
    difficulty: 'Sedang',
    scoreWeight: 2,
    indicator: 'Disajikan ilustrasi kumpulan benda, siswa dapat menentukan nilai pecahan dari suatu bilangan asli.',
    image: `<svg viewBox="0 0 420 135" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
      <rect width="420" height="135" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="210" y="22" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#0f172a" text-anchor="middle">12 BUAH BINTANG DIBAGI MENJADI 3 KELOMPOK SAMA BANYAK</text>
      <rect x="24" y="34" width="246" height="84" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5,3"/>
      <text x="147" y="112" font-family="sans-serif" font-size="10" font-weight="bold" fill="#b45309" text-anchor="middle">2/3 bagian diberikan kepada Sari</text>
      <g fill="#f59e0b" stroke="#b45309" stroke-width="1">
        <circle cx="54" cy="54" r="10"/><circle cx="108" cy="54" r="10"/><circle cx="178" cy="54" r="10"/><circle cx="232" cy="54" r="10"/>
        <circle cx="54" cy="84" r="10"/><circle cx="108" cy="84" r="10"/><circle cx="178" cy="84" r="10"/><circle cx="232" cy="84" r="10"/>
      </g>
      <g fill="#e2e8f0" stroke="#94a3b8" stroke-width="1">
        <circle cx="316" cy="54" r="10"/><circle cx="366" cy="54" r="10"/>
        <circle cx="316" cy="84" r="10"/><circle cx="366" cy="84" r="10"/>
      </g>
      <text x="341" y="112" font-family="sans-serif" font-size="10" fill="#64748b" text-anchor="middle">1/3 bagian sisa</text>
    </svg>`,
    text: 'Perhatikan ilustrasi di atas! Ibu memiliki 12 buah hiasan bintang. Sebanyak 2/3 bagian dari seluruh hiasan bintang tersebut diberikan kepada Sari. Banyak hiasan bintang yang diterima Sari adalah ...',
    options: [
      { id: 'A', text: '4 buah' },
      { id: 'B', text: '6 buah' },
      { id: 'C', text: '8 buah' },
      { id: 'D', text: '9 buah' },
    ],
    correctAnswer: 'C',
    explanation: '2/3 dari 12 = 2/3 × 12 = (2 × 12) / 3 = 24 / 3 = 8 buah hiasan bintang.',
  },
  {
    id: 4,
    type: 'pg',
    element: 'Mengoperasikan perkalian pecahan dengan bilangan asli dan sebaliknya',
    topic: 'Perkalian Pecahan',
    level: 'L2',
    difficulty: 'Sedang',
    scoreWeight: 2,
    indicator: 'Siswa dapat menyelesaikan soal cerita sehari-hari yang melibatkan perkalian bilangan asli dengan pecahan.',
    text: 'Sebuah botol minum berisi 3/4 liter air. Jika Dayu membawa 6 botol minum yang sama untuk kegiatan kemah di sekolah, total air minum yang dibawa Dayu adalah ...',
    options: [
      { id: 'A', text: '3 1/2 liter' },
      { id: 'B', text: '4 1/4 liter' },
      { id: 'C', text: '5 liter' },
      { id: 'D', text: '4 1/2 liter' },
    ],
    correctAnswer: 'D',
    explanation: 'Total air = 6 × 3/4 = 18/4 = 9/2 = 4 1/2 liter.',
  },
  {
    id: 5,
    type: 'pg',
    element: 'Mengoperasikan perkalian pecahan dengan bilangan asli dan sebaliknya',
    topic: 'Perkalian Pecahan',
    level: 'L2',
    difficulty: 'Sedang',
    scoreWeight: 2,
    indicator: 'Siswa dapat menghitung hasil perkalian pecahan biasa dengan bilangan asli.',
    text: 'Nilai dari perkalian 5/6 × 18 adalah ...',
    options: [
      { id: 'A', text: '15' },
      { id: 'B', text: '12' },
      { id: 'C', text: '18' },
      { id: 'D', text: '21' },
    ],
    correctAnswer: 'A',
    explanation: '5/6 × 18 = 5 × (18 : 6) = 5 × 3 = 15.',
  },
  {
    id: 6,
    type: 'pg',
    element: 'Mengoperasikan perkalian pecahan dengan bilangan asli dan sebaliknya',
    topic: 'Perkalian Pecahan',
    level: 'L3',
    difficulty: 'Sukar',
    scoreWeight: 2,
    indicator: 'Siswa dapat memecahkan masalah kontekstual multi-langkah menggunakan perkalian pecahan dengan bilangan asli.',
    text: 'Pak Made memiliki kebun seluas 32 are. Sebanyak 3/8 bagian kebun ditanami pohon mangga, dan 1/4 bagian dari sisa kebun digunakan untuk membuat kolam ikan. Luas kebun Pak Made yang dijadikan kolam ikan adalah ...',
    options: [
      { id: 'A', text: '8 are' },
      { id: 'B', text: '5 are' },
      { id: 'C', text: '12 are' },
      { id: 'D', text: '20 are' },
    ],
    correctAnswer: 'B',
    explanation: 'Luas kebun mangga = 3/8 × 32 = 12 are. Sisa luas kebun = 32 - 12 = 20 are. Luas kolam ikan = 1/4 × 20 = 5 are.',
  },

  // --- LINGKUP MATERI 2: PEMBAGIAN PECAHAN (SOAL 7 - 12) ---
  {
    id: 7,
    type: 'pg',
    element: 'Menghitung pembagian pecahan dengan bilangan asli dan sebaliknya',
    topic: 'Pembagian Pecahan',
    level: 'L1',
    difficulty: 'Mudah',
    scoreWeight: 2,
    indicator: 'Disajikan model pita pecahan, siswa dapat menentukan hasil pembagian pecahan oleh bilangan asli.',
    image: `<svg viewBox="0 0 420 125" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
      <rect width="420" height="125" rx="12" fill="#f0fdf4" stroke="#bbf7d0" stroke-width="1.5"/>
      <text x="210" y="22" font-family="sans-serif" font-size="12" font-weight="bold" fill="#166534" text-anchor="middle">PITA PECAHAN: 3/4 METER DIBAGI 3 BAGIAN SAMA PANJANG</text>
      <g transform="translate(50, 40)">
        <rect x="0" y="0" width="80" height="36" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>
        <rect x="80" y="0" width="80" height="36" fill="#4ade80" stroke="#15803d" stroke-width="1.5"/>
        <rect x="160" y="0" width="80" height="36" fill="#86efac" stroke="#15803d" stroke-width="1.5"/>
        <rect x="240" y="0" width="80" height="36" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,2"/>
        <text x="40" y="22" font-family="sans-serif" font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">Pot. 1</text>
        <text x="120" y="22" font-family="sans-serif" font-size="11" font-weight="bold" fill="#14532d" text-anchor="middle">Pot. 2</text>
        <text x="200" y="22" font-family="sans-serif" font-size="11" font-weight="bold" fill="#14532d" text-anchor="middle">Pot. 3</text>
        <text x="280" y="22" font-family="sans-serif" font-size="10" fill="#64748b" text-anchor="middle">(Kosong 1/4)</text>
        <path d="M 0 46 L 240 46" stroke="#166534" stroke-width="1.5"/>
        <text x="120" y="60" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#166534" text-anchor="middle">Panjang Pita Awal = 3/4 meter</text>
      </g>
    </svg>`,
    text: 'Perhatikan gambar pita pecahan di atas! Pita sepanjang 3/4 meter dipotong menjadi 3 bagian sama panjang. Panjang masing-masing potongan pita tersebut adalah ...',
    options: [
      { id: 'A', text: '1/3 meter' },
      { id: 'B', text: '9/4 meter' },
      { id: 'C', text: '1/4 meter' },
      { id: 'D', text: '1/12 meter' },
    ],
    correctAnswer: 'C',
    explanation: '3/4 : 3 = 3/4 × 1/3 = 3/12 = 1/4 meter. Pada gambar terlihat jelas bahwa 3/4 meter terdiri dari 3 potongan yang masing-masing berukuran 1/4 meter.',
  },
  {
    id: 8,
    type: 'pg',
    element: 'Menghitung pembagian pecahan dengan bilangan asli dan sebaliknya',
    topic: 'Pembagian Pecahan',
    level: 'L1',
    difficulty: 'Mudah',
    scoreWeight: 2,
    indicator: 'Siswa dapat menghitung hasil pembagian pecahan biasa oleh bilangan asli.',
    text: 'Hasil dari operasi pembagian pecahan 4/5 : 2 dalam bentuk paling sederhana adalah ...',
    options: [
      { id: 'A', text: '8/5' },
      { id: 'B', text: '1/5' },
      { id: 'C', text: '3/5' },
      { id: 'D', text: '2/5' },
    ],
    correctAnswer: 'D',
    explanation: '4/5 : 2 = 4/5 × 1/2 = 4/10 = 2/5.',
  },
  {
    id: 9,
    type: 'pg',
    element: 'Menghitung pembagian pecahan dengan bilangan asli dan sebaliknya',
    topic: 'Pembagian Pecahan',
    level: 'L2',
    difficulty: 'Sedang',
    scoreWeight: 2,
    indicator: 'Disajikan ilustrasi 3 kue utuh yang dipotong seperempat bagian, siswa dapat menghitung pembagian bilangan asli oleh pecahan.',
    image: `<svg viewBox="0 0 420 130" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
      <rect width="420" height="130" rx="12" fill="#fffbeb" stroke="#fde68a" stroke-width="1.5"/>
      <text x="210" y="22" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#92400e" text-anchor="middle">3 KUE BOLU UTUH DIPOTONG MASING-MASING 1/4 BAGIAN</text>
      <g transform="translate(80, 72)">
        <circle cx="0" cy="0" r="34" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
        <line x1="-34" y1="0" x2="34" y2="0" stroke="#92400e" stroke-width="1.5"/>
        <line x1="0" y1="-34" x2="0" y2="34" stroke="#92400e" stroke-width="1.5"/>
        <text x="0" y="47" font-family="sans-serif" font-size="10" font-weight="bold" fill="#78350f" text-anchor="middle">Kue 1</text>
      </g>
      <g transform="translate(210, 72)">
        <circle cx="0" cy="0" r="34" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
        <line x1="-34" y1="0" x2="34" y2="0" stroke="#92400e" stroke-width="1.5"/>
        <line x1="0" y1="-34" x2="0" y2="34" stroke="#92400e" stroke-width="1.5"/>
        <text x="0" y="47" font-family="sans-serif" font-size="10" font-weight="bold" fill="#78350f" text-anchor="middle">Kue 2</text>
      </g>
      <g transform="translate(340, 72)">
        <circle cx="0" cy="0" r="34" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
        <line x1="-34" y1="0" x2="34" y2="0" stroke="#92400e" stroke-width="1.5"/>
        <line x1="0" y1="-34" x2="0" y2="34" stroke="#92400e" stroke-width="1.5"/>
        <text x="0" y="47" font-family="sans-serif" font-size="10" font-weight="bold" fill="#78350f" text-anchor="middle">Kue 3</text>
      </g>
    </svg>`,
    text: 'Perhatikan gambar 3 buah kue bolu utuh di atas! Setiap kue dipotong menjadi bagian-bagian kecil berukuran 1/4 bagian. Banyak potongan kue kecil yang dihasilkan seluruhnya adalah ...',
    options: [
      { id: 'A', text: '12 potongan' },
      { id: 'B', text: '7 potongan' },
      { id: 'C', text: '16 potongan' },
      { id: 'D', text: '3/4 potongan' },
    ],
    correctAnswer: 'A',
    explanation: '3 : 1/4 = 3 × 4/1 = 12 potongan kue kecil.',
  },
  {
    id: 10,
    type: 'pg',
    element: 'Menghitung pembagian pecahan dengan bilangan asli dan sebaliknya',
    topic: 'Pembagian Pecahan',
    level: 'L2',
    difficulty: 'Sedang',
    scoreWeight: 2,
    indicator: 'Siswa dapat menghitung hasil pembagian bilangan asli oleh pecahan biasa.',
    text: 'Hasil dari operasi hitung pembagian 6 : 3/4 adalah ...',
    options: [
      { id: 'A', text: '4 1/2' },
      { id: 'B', text: '8' },
      { id: 'C', text: '9' },
      { id: 'D', text: '18/4' },
    ],
    correctAnswer: 'B',
    explanation: '6 : 3/4 = 6 × 4/3 = 24/3 = 8.',
  },
  {
    id: 11,
    type: 'pg',
    element: 'Menghitung pembagian pecahan dengan bilangan asli dan sebaliknya',
    topic: 'Pembagian Pecahan',
    level: 'L2',
    difficulty: 'Sedang',
    scoreWeight: 2,
    indicator: 'Siswa dapat menyelesaikan masalah pembagian pecahan dengan bilangan asli dalam konteks sehari-hari.',
    text: 'Ibu mempunyai 5/6 liter minyak goreng yang akan dituang secara merata ke dalam 5 botol kecil. Banyak minyak goreng dalam setiap botol kecil adalah ...',
    options: [
      { id: 'A', text: '1/5 liter' },
      { id: 'B', text: '1/3 liter' },
      { id: 'C', text: '1/6 liter' },
      { id: 'D', text: '4 1/6 liter' },
    ],
    correctAnswer: 'C',
    explanation: '5/6 : 5 = 5/6 × 1/5 = 5/30 = 1/6 liter setiap botol.',
  },
  {
    id: 12,
    type: 'pg',
    element: 'Menghitung pembagian pecahan dengan bilangan asli dan sebaliknya',
    topic: 'Pembagian Pecahan',
    level: 'L3',
    difficulty: 'Sukar',
    scoreWeight: 2,
    indicator: 'Siswa dapat memecahkan masalah gabungan perkalian dan pembagian pecahan dalam kehidupan sehari-hari.',
    text: 'Seorang pedagang memiliki 12 kg gula pasir. Sebanyak 2/3 bagian dari gula tersebut dikemas ulang ke dalam kantong plastik kecil berukuran 1/2 kg per kantong. Banyak kantong plastik yang diperlukan adalah ...',
    options: [
      { id: 'A', text: '4 kantong' },
      { id: 'B', text: '8 kantong' },
      { id: 'C', text: '24 kantong' },
      { id: 'D', text: '16 kantong' },
    ],
    correctAnswer: 'D',
    explanation: 'Gula yang dikemas = 2/3 × 12 = 8 kg. Banyak kantong = 8 : 1/2 = 8 × 2 = 16 kantong.',
  },

  // --- LINGKUP MATERI 3: BILANGAN DESIMAL (SOAL 13 - 18) ---
  {
    id: 13,
    type: 'pg',
    element: 'Mengubah pecahan menjadi desimal serta membandingkan dan mengurutkan bilangan desimal',
    topic: 'Bilangan Desimal',
    level: 'L1',
    difficulty: 'Mudah',
    scoreWeight: 2,
    indicator: 'Disajikan gambar petak ratusan (10 × 10), siswa dapat mengubah representasi pecahan per seratus menjadi bilangan desimal.',
    image: `<svg viewBox="0 0 360 175" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
      <rect width="360" height="175" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="180" y="20" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e293b" text-anchor="middle">PETAK RATUSAN (10 × 10 = 100 PETAK)</text>
      <g transform="translate(115, 30)">
        <rect x="0" y="0" width="130" height="130" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
        <!-- 3 kolom penuh (30 petak) + 5 petak kolom ke-4 -->
        <rect x="0" y="0" width="39" height="130" fill="#3b82f6"/>
        <rect x="39" y="0" width="13" height="65" fill="#3b82f6"/>
        <!-- Garis grid 10x10 -->
        <path d="M13 0 V130 M26 0 V130 M39 0 V130 M52 0 V130 M65 0 V130 M78 0 V130 M91 0 V130 M104 0 V130 M117 0 V130" stroke="#1e293b" stroke-width="0.6"/>
        <path d="M0 13 H130 M0 26 H130 M0 39 H130 M0 52 H130 M0 65 H130 M0 78 H130 M0 91 H130 M0 104 H130 M0 117 H130" stroke="#1e293b" stroke-width="0.6"/>
      </g>
    </svg>`,
    text: 'Perhatikan gambar petak ratusan (10 × 10) di atas! Terdapat 35 petak kecil yang diarsir biru dari 100 petak keseluruhan. Bentuk pecahan perseratus dan bilangan desimal yang tepat untuk bagian yang diarsir adalah ...',
    options: [
      { id: 'A', text: '35/100 dan 0,35' },
      { id: 'B', text: '35/100 dan 3,5' },
      { id: 'C', text: '35/10 dan 0,35' },
      { id: 'D', text: '35/100 dan 0,035' },
    ],
    correctAnswer: 'A',
    explanation: '35 bagian dari 100 petak dinyatakan sebagai pecahan 35/100, yang dalam bentuk bilangan desimal ditulis 0,35.',
  },
  {
    id: 14,
    type: 'pg',
    element: 'Mengubah pecahan menjadi desimal serta membandingkan dan mengurutkan bilangan desimal',
    topic: 'Bilangan Desimal',
    level: 'L1',
    difficulty: 'Mudah',
    scoreWeight: 2,
    indicator: 'Siswa dapat mengubah pecahan biasa menjadi bentuk bilangan desimal.',
    text: 'Bentuk bilangan desimal dari pecahan 3/4 adalah ...',
    options: [
      { id: 'A', text: '0,34' },
      { id: 'B', text: '0,75' },
      { id: 'C', text: '0,25' },
      { id: 'D', text: '1,25' },
    ],
    correctAnswer: 'B',
    explanation: 'Pecahan 3/4 diubah menjadi penyebut 100: (3 × 25) / (4 × 25) = 75/100 = 0,75.',
  },
  {
    id: 15,
    type: 'pg',
    element: 'Mengubah pecahan menjadi desimal serta membandingkan dan mengurutkan bilangan desimal',
    topic: 'Bilangan Desimal',
    level: 'L2',
    difficulty: 'Sedang',
    scoreWeight: 2,
    indicator: 'Siswa dapat mengubah pecahan berpenyebut 8 menjadi bilangan desimal tiga angka di belakang koma.',
    text: 'Bentuk bilangan desimal dari pecahan 3/8 adalah ...',
    options: [
      { id: 'A', text: '0,38' },
      { id: 'B', text: '0,625' },
      { id: 'C', text: '0,375' },
      { id: 'D', text: '3,8' },
    ],
    correctAnswer: 'C',
    explanation: '3/8 = (3 × 125) / (8 × 125) = 375/1.000 = 0,375.',
  },
  {
    id: 16,
    type: 'pg',
    element: 'Mengubah pecahan menjadi desimal serta membandingkan dan mengurutkan bilangan desimal',
    topic: 'Bilangan Desimal',
    level: 'L2',
    difficulty: 'Sedang',
    scoreWeight: 2,
    indicator: 'Disajikan data berat beberapa buah dalam bilangan desimal, siswa dapat mengurutkan dari yang terkecil ke terbesar.',
    image: `<svg viewBox="0 0 420 115" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
      <rect width="420" height="115" rx="12" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.5"/>
      <text x="210" y="22" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#0369a1" text-anchor="middle">CATATAN BERAT HASIL PANEN BUAH</text>
      <g transform="translate(18, 36)">
        <rect width="88" height="60" rx="8" fill="#ffffff" stroke="#ef4444" stroke-width="1.8"/>
        <text x="44" y="24" font-family="sans-serif" font-size="11" font-weight="bold" fill="#991b1b" text-anchor="middle">Apel</text>
        <text x="44" y="45" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">1,45 kg</text>
      </g>
      <g transform="translate(116, 36)">
        <rect width="88" height="60" rx="8" fill="#ffffff" stroke="#f97316" stroke-width="1.8"/>
        <text x="44" y="24" font-family="sans-serif" font-size="11" font-weight="bold" fill="#9a3412" text-anchor="middle">Jeruk</text>
        <text x="44" y="45" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">1,405 kg</text>
      </g>
      <g transform="translate(214, 36)">
        <rect width="88" height="60" rx="8" fill="#ffffff" stroke="#22c55e" stroke-width="1.8"/>
        <text x="44" y="24" font-family="sans-serif" font-size="11" font-weight="bold" fill="#166534" text-anchor="middle">Mangga</text>
        <text x="44" y="45" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">1,5 kg</text>
      </g>
      <g transform="translate(312, 36)">
        <rect width="88" height="60" rx="8" fill="#ffffff" stroke="#8b5cf6" stroke-width="1.8"/>
        <text x="44" y="24" font-family="sans-serif" font-size="11" font-weight="bold" fill="#5b21b6" text-anchor="middle">Anggur</text>
        <text x="44" y="45" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">1,09 kg</text>
      </g>
    </svg>`,
    text: 'Perhatikan catatan berat hasil panen buah pada gambar di atas! Urutan nama buah dari yang paling ringan hingga yang paling berat adalah ...',
    options: [
      { id: 'A', text: 'Mangga, Apel, Jeruk, Anggur' },
      { id: 'B', text: 'Anggur, Apel, Jeruk, Mangga' },
      { id: 'C', text: 'Jeruk, Anggur, Apel, Mangga' },
      { id: 'D', text: 'Anggur, Jeruk, Apel, Mangga' },
    ],
    correctAnswer: 'D',
    explanation: 'Samakan menjadi tiga angka di belakang koma: Anggur 1,090 kg; Jeruk 1,405 kg; Apel 1,450 kg; Mangga 1,500 kg. Urutan dari yang paling ringan: Anggur, Jeruk, Apel, Mangga.',
  },
  {
    id: 17,
    type: 'pg',
    element: 'Mengubah pecahan menjadi desimal serta membandingkan dan mengurutkan bilangan desimal',
    topic: 'Bilangan Desimal',
    level: 'L2',
    difficulty: 'Sedang',
    scoreWeight: 2,
    indicator: 'Siswa dapat membandingkan dua pasang bilangan desimal dengan tanda ketidaksamaan atau sama dengan.',
    text: 'Tanda perbandingan yang tepat untuk mengisi titik-titik antara (0,48 ... 0,409) dan (2,3 ... 2,30) secara berturut-turut adalah ...',
    options: [
      { id: 'A', text: '> dan =' },
      { id: 'B', text: '< dan =' },
      { id: 'C', text: '> dan <' },
      { id: 'D', text: '< dan >' },
    ],
    correctAnswer: 'A',
    explanation: '0,48 = 0,480 lebih besar daripada 0,409 (tanda >), sedangkan 2,3 bernilai sama dengan 2,30 (tanda =).',
  },
  {
    id: 18,
    type: 'pg',
    element: 'Mengubah pecahan menjadi desimal serta membandingkan dan mengurutkan bilangan desimal',
    topic: 'Bilangan Desimal',
    level: 'L3',
    difficulty: 'Sukar',
    scoreWeight: 2,
    indicator: 'Siswa dapat menafsirkan dan mengurutkan catatan waktu desimal dalam konteks lomba lari.',
    text: 'Dalam lomba lari jarak 100 meter kelas 6, tercatat waktu tempuh empat pelari: Putu 14,25 detik; Made 14,09 detik; Komang 14,3 detik; dan Ketut 14,18 detik. Urutan pelari dari yang paling cepat (waktu tempuh paling singkat) adalah ...',
    options: [
      { id: 'A', text: 'Komang, Putu, Ketut, Made' },
      { id: 'B', text: 'Made, Ketut, Putu, Komang' },
      { id: 'C', text: 'Made, Putu, Ketut, Komang' },
      { id: 'D', text: 'Ketut, Made, Putu, Komang' },
    ],
    correctAnswer: 'B',
    explanation: 'Pelari tercepat memiliki waktu terkecil. 14,09 (Made) < 14,18 (Ketut) < 14,25 (Putu) < 14,30 (Komang). Jadi urutannya: Made, Ketut, Putu, Komang.',
  },

  // --- LINGKUP MATERI 4: KONSEP RASIO (SOAL 19 - 24) ---
  {
    id: 19,
    type: 'pg',
    element: 'Mengenal konsep rasio dan menjelaskan hubungan perbandingan antara dua besaran',
    topic: 'Konsep Rasio',
    level: 'L1',
    difficulty: 'Mudah',
    scoreWeight: 2,
    indicator: 'Disajikan gambar dua kelompok buah, siswa dapat menyatakan rasio kedua besaran dalam bentuk paling sederhana.',
    image: `<svg viewBox="0 0 420 120" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
      <rect width="420" height="120" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="210" y="20" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#0f172a" text-anchor="middle">PERBANDINGAN APEL MERAH DAN APEL HIJAU</text>
      <g transform="translate(22, 34)">
        <rect width="215" height="72" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
        <circle cx="28" cy="30" r="12" fill="#ef4444"/><circle cx="62" cy="30" r="12" fill="#ef4444"/><circle cx="96" cy="30" r="12" fill="#ef4444"/>
        <circle cx="130" cy="30" r="12" fill="#ef4444"/><circle cx="164" cy="30" r="12" fill="#ef4444"/><circle cx="195" cy="30" r="12" fill="#ef4444"/>
        <text x="107" y="60" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#991b1b" text-anchor="middle">6 Apel Merah</text>
      </g>
      <g transform="translate(250, 34)">
        <rect width="148" height="72" rx="10" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
        <circle cx="28" cy="30" r="12" fill="#22c55e"/><circle cx="60" cy="30" r="12" fill="#22c55e"/>
        <circle cx="92" cy="30" r="12" fill="#22c55e"/><circle cx="124" cy="30" r="12" fill="#22c55e"/>
        <text x="74" y="60" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#166534" text-anchor="middle">4 Apel Hijau</text>
      </g>
    </svg>`,
    text: 'Perhatikan gambar buah apel di atas! Rasio banyak apel merah terhadap banyak apel hijau dalam bentuk paling sederhana adalah ...',
    options: [
      { id: 'A', text: '2 : 3' },
      { id: 'B', text: '6 : 10' },
      { id: 'C', text: '3 : 2' },
      { id: 'D', text: '4 : 6' },
    ],
    correctAnswer: 'C',
    explanation: 'Apel merah : Apel hijau = 6 : 4. Jika masing-masing dibagi FPB-nya (2), diperoleh rasio paling sederhana yaitu 3 : 2.',
  },
  {
    id: 20,
    type: 'pg',
    element: 'Mengenal konsep rasio dan menjelaskan hubungan perbandingan antara dua besaran',
    topic: 'Konsep Rasio',
    level: 'L1',
    difficulty: 'Mudah',
    scoreWeight: 2,
    indicator: 'Siswa dapat menentukan rasio dua besaran dengan memperhatikan urutan penyebutan besaran.',
    text: 'Di kelas 6 SD Negeri 3 Loloan Timur terdapat 15 siswa laki-laki dan 20 siswa perempuan. Rasio banyak siswa perempuan terhadap banyak siswa laki-laki adalah ...',
    options: [
      { id: 'A', text: '3 : 4' },
      { id: 'B', text: '4 : 7' },
      { id: 'C', text: '3 : 7' },
      { id: 'D', text: '4 : 3' },
    ],
    correctAnswer: 'D',
    explanation: 'Urutan perbandingan yang ditanyakan adalah siswa perempuan terhadap siswa laki-laki = 20 : 15. Sederhanakan dengan dibagi 5 menjadi 4 : 3.',
  },
  {
    id: 21,
    type: 'pg',
    element: 'Mengenal konsep rasio dan menjelaskan hubungan perbandingan antara dua besaran',
    topic: 'Konsep Rasio',
    level: 'L1',
    difficulty: 'Mudah',
    scoreWeight: 2,
    indicator: 'Siswa dapat menjelaskan makna hubungan perbandingan (rasio) antara dua besaran.',
    text: 'Pernyataan yang paling tepat untuk menjelaskan arti rasio 2 : 5 antara banyak buku cerita dan buku pelajaran di rak perpustakaan adalah ...',
    options: [
      { id: 'A', text: 'Untuk setiap 2 buku cerita, terdapat 5 buku pelajaran di rak tersebut' },
      { id: 'B', text: 'Jumlah seluruh buku di rak tersebut pasti tepat sebanyak 7 buah' },
      { id: 'C', text: 'Banyak buku cerita lebih banyak dibandingkan buku pelajaran' },
      { id: 'D', text: 'Untuk setiap 5 buku cerita, terdapat 2 buku pelajaran di rak tersebut' },
    ],
    correctAnswer: 'A',
    explanation: 'Rasio 2 : 5 antara buku cerita dan buku pelajaran berarti setiap ada 2 buku cerita, terdapat 5 buku pelajaran (bukan berarti jumlah pastinya hanya 7 buah, karena bisa kelipatannya seperti 4 dan 10, atau 6 dan 15).',
  },
  {
    id: 22,
    type: 'pg',
    element: 'Mengenal konsep rasio dan menjelaskan hubungan perbandingan antara dua besaran',
    topic: 'Konsep Rasio',
    level: 'L2',
    difficulty: 'Sedang',
    scoreWeight: 2,
    indicator: 'Disajikan gambar dua pita dengan panjang berbeda, siswa dapat menentukan rasio kedua panjang pita.',
    image: `<svg viewBox="0 0 420 115" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
      <rect width="420" height="115" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="210" y="20" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#0f172a" text-anchor="middle">PERBANDINGAN PANJANG PITA A DAN PITA B</text>
      <g transform="translate(26, 36)">
        <text x="0" y="16" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1d4ed8">Pita A</text>
        <rect x="60" y="2" width="180" height="20" rx="4" fill="#3b82f6"/>
        <text x="250" y="16" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1e3a8a">12 cm</text>
      </g>
      <g transform="translate(26, 72)">
        <text x="0" y="16" font-family="sans-serif" font-size="11" font-weight="bold" fill="#047857">Pita B</text>
        <rect x="60" y="2" width="270" height="20" rx="4" fill="#10b981"/>
        <text x="340" y="16" font-family="sans-serif" font-size="11" font-weight="bold" fill="#065f46">18 cm</text>
      </g>
    </svg>`,
    text: 'Perhatikan gambar panjang kedua pita di atas! Perbandingan panjang Pita A terhadap panjang Pita B dalam bentuk rasio paling sederhana adalah ...',
    options: [
      { id: 'A', text: '3 : 2' },
      { id: 'B', text: '2 : 3' },
      { id: 'C', text: '4 : 9' },
      { id: 'D', text: '2 : 5' },
    ],
    correctAnswer: 'B',
    explanation: 'Pita A : Pita B = 12 cm : 18 cm. Masing-masing dibagi 6, menjadi 2 : 3.',
  },
  {
    id: 23,
    type: 'pg',
    element: 'Mengenal konsep rasio dan menjelaskan hubungan perbandingan antara dua besaran',
    topic: 'Konsep Rasio',
    level: 'L2',
    difficulty: 'Sedang',
    scoreWeight: 2,
    indicator: 'Siswa dapat menentukan nilai salah satu besaran apabila rasio dan nilai besaran lainnya diketahui.',
    text: 'Rasio umur Ayu dan umur kakaknya adalah 3 : 5. Jika umur Ayu saat ini adalah 12 tahun, maka umur kakak Ayu adalah ...',
    options: [
      { id: 'A', text: '15 tahun' },
      { id: 'B', text: '18 tahun' },
      { id: 'C', text: '20 tahun' },
      { id: 'D', text: '24 tahun' },
    ],
    correctAnswer: 'C',
    explanation: 'Umur kakak = (5 / 3) × 12 tahun = 5 × 4 = 20 tahun.',
  },
  {
    id: 24,
    type: 'pg',
    element: 'Mengenal konsep rasio dan menjelaskan hubungan perbandingan antara dua besaran',
    topic: 'Konsep Rasio',
    level: 'L3',
    difficulty: 'Sukar',
    scoreWeight: 2,
    indicator: 'Siswa dapat menentukan nilai besaran jika diketahui rasio dan selisih kedua besaran tersebut.',
    text: 'Di perpustakaan sekolah, rasio banyak buku fiksi terhadap buku nonfiksi adalah 5 : 3. Jika selisih banyak buku fiksi dan buku nonfiksi adalah 16 eksemplar, maka banyak buku fiksi adalah ...',
    options: [
      { id: 'A', text: '24 eksemplar' },
      { id: 'B', text: '32 eksemplar' },
      { id: 'C', text: '64 eksemplar' },
      { id: 'D', text: '40 eksemplar' },
    ],
    correctAnswer: 'D',
    explanation: 'Selisih perbandingan = 5 - 3 = 2 bagian, mewakili 16 eksemplar (1 bagian = 8 eksemplar). Jadi banyak buku fiksi = 5 × 8 = 40 eksemplar.',
  },

  // --- LINGKUP MATERI 5: KONSEP KESAMAAN RASIO & SATUAN RASIO (SOAL 25 - 29) ---
  {
    id: 25,
    type: 'pg',
    element: 'Menentukan kesamaan rasio menggunakan tabel rasio dan menentukan satuan rasio',
    topic: 'Konsep Kesamaan Rasio',
    level: 'L1',
    difficulty: 'Mudah',
    scoreWeight: 2,
    indicator: 'Disajikan tabel rasio pembuatan minuman, siswa dapat melengkapi nilai yang belum diketahui.',
    image: `<svg viewBox="0 0 420 115" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
      <rect width="420" height="115" rx="12" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5"/>
      <text x="210" y="22" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#1e3a8a" text-anchor="middle">TABEL RASIO TAKARAN MINUMAN SIRUP</text>
      <g transform="translate(20, 34)">
        <rect x="0" y="0" width="140" height="32" fill="#1d4ed8" stroke="#1e40af"/>
        <rect x="140" y="0" width="60" height="32" fill="#ffffff" stroke="#94a3b8"/>
        <rect x="200" y="0" width="60" height="32" fill="#ffffff" stroke="#94a3b8"/>
        <rect x="260" y="0" width="60" height="32" fill="#dbeafe" stroke="#3b82f6"/>
        <rect x="320" y="0" width="60" height="32" fill="#ffffff" stroke="#94a3b8"/>
        <text x="70" y="20" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#ffffff" text-anchor="middle">Gelas Sirup</text>
        <text x="170" y="20" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">2</text>
        <text x="230" y="20" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">4</text>
        <text x="290" y="20" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1d4ed8" text-anchor="middle">6</text>
        <text x="350" y="20" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">8</text>

        <rect x="0" y="32" width="140" height="32" fill="#1d4ed8" stroke="#1e40af"/>
        <rect x="140" y="32" width="60" height="32" fill="#ffffff" stroke="#94a3b8"/>
        <rect x="200" y="32" width="60" height="32" fill="#ffffff" stroke="#94a3b8"/>
        <rect x="260" y="32" width="60" height="32" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
        <rect x="320" y="32" width="60" height="32" fill="#ffffff" stroke="#94a3b8"/>
        <text x="70" y="52" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#ffffff" text-anchor="middle">Gelas Air Putih</text>
        <text x="170" y="52" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">5</text>
        <text x="230" y="52" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">10</text>
        <text x="290" y="52" font-family="sans-serif" font-size="12" font-weight="bold" fill="#b45309" text-anchor="middle">?</text>
        <text x="350" y="52" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">20</text>
      </g>
    </svg>`,
    text: 'Perhatikan tabel rasio pembuatan minuman sirup di atas! Agar tingkat rasa manisnya tetap sama, banyak gelas air putih yang dibutuhkan untuk campuran 6 gelas sirup adalah ...',
    options: [
      { id: 'A', text: '15 gelas' },
      { id: 'B', text: '12 gelas' },
      { id: 'C', text: '18 gelas' },
      { id: 'D', text: '25 gelas' },
    ],
    correctAnswer: 'A',
    explanation: 'Dari rasio dasar 2 : 5, untuk 6 gelas sirup (dikali 3), maka gelas air putih juga dikali 3, yaitu 5 × 3 = 15 gelas.',
  },
  {
    id: 26,
    type: 'pg',
    element: 'Menentukan kesamaan rasio menggunakan tabel rasio dan menentukan satuan rasio',
    topic: 'Konsep Kesamaan Rasio',
    level: 'L2',
    difficulty: 'Sedang',
    scoreWeight: 2,
    indicator: 'Siswa dapat mengidentifikasi pasangan rasio yang senilai (ekivalen) dengan suatu rasio.',
    text: 'Pasangan rasio di bawah ini yang senilai (memiliki kesamaan rasio) dengan 4 : 6 adalah ...',
    options: [
      { id: 'A', text: '8 : 14' },
      { id: 'B', text: '10 : 15' },
      { id: 'C', text: '12 : 16' },
      { id: 'D', text: '6 : 8' },
    ],
    correctAnswer: 'B',
    explanation: '4 : 6 jika disederhanakan (dibagi 2) menjadi 2 : 3. Dari opsi yang tersedia, 10 : 15 jika dibagi 5 juga menjadi 2 : 3, sehingga 10 : 15 senilai dengan 4 : 6.',
  },
  {
    id: 27,
    type: 'pg',
    element: 'Menentukan kesamaan rasio menggunakan tabel rasio dan menentukan satuan rasio',
    topic: 'Konsep Kesamaan Rasio',
    level: 'L2',
    difficulty: 'Sedang',
    scoreWeight: 2,
    indicator: 'Siswa dapat menentukan satuan rasio (unit rate) harga barang per satu satuan.',
    text: 'Toko Alat Tulis "Cerdas" menjual 1 paket berisi 5 buah pensil seharga Rp15.000,00. Satuan rasio harga pensil untuk setiap 1 buahnya adalah ...',
    options: [
      { id: 'A', text: 'Rp5.000,00 per pensil' },
      { id: 'B', text: 'Rp2.500,00 per pensil' },
      { id: 'C', text: 'Rp3.000,00 per pensil' },
      { id: 'D', text: 'Rp7.500,00 per pensil' },
    ],
    correctAnswer: 'C',
    explanation: 'Satuan rasio = Harga total : Jumlah pensil = Rp15.000,00 : 5 = Rp3.000,00 per pensil.',
  },
  {
    id: 28,
    type: 'pg',
    element: 'Menentukan kesamaan rasio menggunakan tabel rasio dan menentukan satuan rasio',
    topic: 'Konsep Kesamaan Rasio',
    level: 'L2',
    difficulty: 'Sedang',
    scoreWeight: 2,
    indicator: 'Disajikan dua kemasan produk berbeda berat dan harga, siswa dapat membandingkan paket yang lebih hemat menggunakan satuan rasio.',
    image: `<svg viewBox="0 0 420 115" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
      <rect width="420" height="115" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="210" y="20" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#0f172a" text-anchor="middle">PERBANDINGAN HARGA KEMASAN BERAS</text>
      <g transform="translate(22, 32)">
        <rect width="176" height="68" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
        <text x="88" y="22" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1d4ed8" text-anchor="middle">PAKET A</text>
        <text x="88" y="40" font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">Isi: 3 kg Beras</text>
        <text x="88" y="57" font-family="sans-serif" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">Rp42.000,00</text>
      </g>
      <g transform="translate(222, 32)">
        <rect width="176" height="68" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8"/>
        <text x="88" y="22" font-family="sans-serif" font-size="12" font-weight="bold" fill="#047857" text-anchor="middle">PAKET B</text>
        <text x="88" y="40" font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">Isi: 5 kg Beras</text>
        <text x="88" y="57" font-family="sans-serif" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">Rp65.000,00</text>
      </g>
    </svg>`,
    text: 'Perhatikan gambar penawaran dua kemasan beras dengan kualitas sama di atas! Berdasarkan satuan rasio harga per kilogram, pernyataan yang benar adalah ...',
    options: [
      { id: 'A', text: 'Paket A lebih hemat karena total harga yang dibayar lebih kecil' },
      { id: 'B', text: 'Kedua paket memiliki harga satuan sama yaitu Rp14.000,00/kg' },
      { id: 'C', text: 'Paket A lebih hemat Rp2.000,00 per kg daripada Paket B' },
      { id: 'D', text: 'Paket B lebih hemat karena harga satuannya Rp13.000,00/kg sedangkan Paket A Rp14.000,00/kg' },
    ],
    correctAnswer: 'D',
    explanation: 'Harga satuan Paket A = Rp42.000 : 3 = Rp14.000/kg. Harga satuan Paket B = Rp65.000 : 5 = Rp13.000/kg. Jadi Paket B lebih hemat Rp1.000 per kg.',
  },
  {
    id: 29,
    type: 'pg',
    element: 'Menentukan kesamaan rasio menggunakan tabel rasio dan menentukan satuan rasio',
    topic: 'Konsep Kesamaan Rasio',
    level: 'L3',
    difficulty: 'Sukar',
    scoreWeight: 2,
    indicator: 'Siswa dapat menggunakan satuan rasio untuk memprediksi jarak tempuh kendaraan pada pemakaian bahan bakar tertentu.',
    text: 'Sebuah sepeda motor menempuh jarak 135 km dengan menghabiskan 3 liter bahan bakar. Jika rasio jarak terhadap bahan bakar tetap sama, jarak yang dapat ditempuh dengan 7 liter bahan bakar adalah ...',
    options: [
      { id: 'A', text: '315 km' },
      { id: 'B', text: '270 km' },
      { id: 'C', text: '305 km' },
      { id: 'D', text: '405 km' },
    ],
    correctAnswer: 'A',
    explanation: 'Satuan rasio = 135 km : 3 liter = 45 km/liter. Untuk 7 liter = 45 × 7 = 315 km.',
  },

  // --- LINGKUP MATERI 6: PENERAPAN RASIO (SOAL 30 - 35) ---
  {
    id: 30,
    type: 'pg',
    element: 'Menentukan rasio bagian terhadap bagian dan rasio bagian terhadap keseluruhan',
    topic: 'Penerapan Rasio',
    level: 'L1',
    difficulty: 'Mudah',
    scoreWeight: 2,
    indicator: 'Disajikan gambar kumpulan kelereng dua warna, siswa dapat menentukan rasio bagian terhadap keseluruhan.',
    image: `<svg viewBox="0 0 420 115" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
      <rect width="420" height="115" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="210" y="20" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#0f172a" text-anchor="middle">KOTAK KELERENG (4 BIRU &amp; 6 KUNING)</text>
      <rect x="30" y="32" width="360" height="68" rx="10" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
      <g fill="#2563eb" stroke="#1e40af" stroke-width="1.2">
        <circle cx="62" cy="66" r="14"/><circle cx="96" cy="66" r="14"/><circle cx="130" cy="66" r="14"/><circle cx="164" cy="66" r="14"/>
      </g>
      <g fill="#facc15" stroke="#ca8a04" stroke-width="1.2">
        <circle cx="204" cy="66" r="14"/><circle cx="238" cy="66" r="14"/><circle cx="272" cy="66" r="14"/>
        <circle cx="306" cy="66" r="14"/><circle cx="340" cy="66" r="14"/><circle cx="372" cy="66" r="14"/>
      </g>
    </svg>`,
    text: 'Perhatikan gambar kumpulan kelereng di dalam kotak di atas! Rasio banyak kelereng biru terhadap seluruh kelereng di dalam kotak (bagian terhadap keseluruhan) adalah ...',
    options: [
      { id: 'A', text: '2 : 3' },
      { id: 'B', text: '2 : 5' },
      { id: 'C', text: '3 : 5' },
      { id: 'D', text: '5 : 2' },
    ],
    correctAnswer: 'B',
    explanation: 'Kelereng biru = 4 buah, keseluruhan kelereng = 4 + 6 = 10 buah. Rasio biru terhadap keseluruhan = 4 : 10 = 2 : 5.',
  },
  {
    id: 31,
    type: 'pg',
    element: 'Menentukan rasio bagian terhadap bagian dan rasio bagian terhadap keseluruhan',
    topic: 'Penerapan Rasio',
    level: 'L2',
    difficulty: 'Sedang',
    scoreWeight: 2,
    indicator: 'Siswa dapat membedakan dan menentukan rasio bagian terhadap keseluruhan dari data jumlah dua kelompok benda.',
    text: 'Dalam sebuah keranjang terdapat 12 buah mangga matang dan 8 buah mangga masih mengkal. Rasio banyak mangga matang terhadap keseluruhan mangga di keranjang adalah ...',
    options: [
      { id: 'A', text: '3 : 2' },
      { id: 'B', text: '2 : 5' },
      { id: 'C', text: '3 : 5' },
      { id: 'D', text: '5 : 3' },
    ],
    correctAnswer: 'C',
    explanation: 'Mangga matang = 12, keseluruhan mangga = 12 + 8 = 20. Rasio mangga matang terhadap keseluruhan = 12 : 20 = 3 : 5.',
  },
  {
    id: 32,
    type: 'pg',
    element: 'Menentukan rasio bagian terhadap bagian dan rasio bagian terhadap keseluruhan',
    topic: 'Penerapan Rasio',
    level: 'L2',
    difficulty: 'Sedang',
    scoreWeight: 2,
    indicator: 'Siswa dapat menentukan jumlah bagian tertentu apabila diketahui rasio bagian terhadap bagian dan jumlah keseluruhan.',
    text: 'Jumlah seluruh siswa peserta ekstrakurikuler melukis dan menari adalah 36 anak. Jika rasio peserta melukis terhadap peserta menari adalah 4 : 5, maka banyak peserta ekstrakurikuler menari adalah ...',
    options: [
      { id: 'A', text: '16 anak' },
      { id: 'B', text: '24 anak' },
      { id: 'C', text: '15 anak' },
      { id: 'D', text: '20 anak' },
    ],
    correctAnswer: 'D',
    explanation: 'Jumlah perbandingan = 4 + 5 = 9 bagian. Banyak peserta menari = (5 / 9) × 36 = 20 anak.',
  },
  {
    id: 33,
    type: 'pg',
    element: 'Menentukan rasio bagian terhadap bagian dan rasio bagian terhadap keseluruhan',
    topic: 'Penerapan Rasio',
    level: 'L2',
    difficulty: 'Sedang',
    scoreWeight: 2,
    indicator: 'Siswa dapat menghitung komposisi bahan dalam resep berdasarkan rasio bagian terhadap keseluruhan.',
    text: 'Untuk membuat 1 loyang kue bolu diperlukan campuran tepung terigu dan gula pasir dengan rasio 3 : 2. Jika berat total campuran tepung terigu dan gula pasir tersebut adalah 500 gram, maka berat tepung terigu yang diperlukan adalah ...',
    options: [
      { id: 'A', text: '300 gram' },
      { id: 'B', text: '200 gram' },
      { id: 'C', text: '250 gram' },
      { id: 'D', text: '350 gram' },
    ],
    correctAnswer: 'A',
    explanation: 'Jumlah perbandingan = 3 + 2 = 5 bagian. Berat tepung terigu = (3 / 5) × 500 = 300 gram.',
  },
  {
    id: 34,
    type: 'pg',
    element: 'Menentukan rasio bagian terhadap bagian dan rasio bagian terhadap keseluruhan',
    topic: 'Penerapan Rasio',
    level: 'L3',
    difficulty: 'Sukar',
    scoreWeight: 2,
    indicator: 'Disajikan gambar denah rute beserta skala peta, siswa dapat menentukan jarak sebenarnya dalam satuan kilometer.',
    image: `<svg viewBox="0 0 420 115" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
      <rect width="420" height="115" rx="12" fill="#f0fdf4" stroke="#bbf7d0" stroke-width="1.5"/>
      <text x="210" y="20" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#14532d" text-anchor="middle">DENAH JARAK SEKOLAH KE TAMAN KOTA (SKALA 1 : 25.000)</text>
      <circle cx="70" cy="64" r="14" fill="#2563eb"/>
      <text x="70" y="92" font-family="sans-serif" font-size="10" font-weight="bold" fill="#1e3a8a" text-anchor="middle">SDN 3 Loloan Timur</text>
      <line x1="84" y1="64" x2="336" y2="64" stroke="#16a34a" stroke-width="3" stroke-dasharray="6,4"/>
      <rect x="165" y="48" width="90" height="22" rx="6" fill="#ffffff" stroke="#16a34a"/>
      <text x="210" y="63" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#15803d" text-anchor="middle">Jarak Denah: 4 cm</text>
      <circle cx="350" cy="64" r="14" fill="#16a34a"/>
      <text x="350" y="92" font-family="sans-serif" font-size="10" font-weight="bold" fill="#14532d" text-anchor="middle">Taman Kota</text>
    </svg>`,
    text: 'Perhatikan denah rute pada gambar di atas! Jarak antara SD Negeri 3 Loloan Timur dan Taman Kota pada denah adalah 4 cm dengan skala 1 : 25.000. Jarak sebenarnya kedua tempat tersebut adalah ...',
    options: [
      { id: 'A', text: '10 km' },
      { id: 'B', text: '1 km' },
      { id: 'C', text: '100 meter' },
      { id: 'D', text: '2,5 km' },
    ],
    correctAnswer: 'B',
    explanation: 'Jarak sebenarnya = Jarak denah × Skala = 4 cm × 25.000 = 100.000 cm = 1.000 meter = 1 km.',
  },
  {
    id: 35,
    type: 'pg',
    element: 'Menentukan rasio bagian terhadap bagian dan rasio bagian terhadap keseluruhan',
    topic: 'Penerapan Rasio',
    level: 'L3',
    difficulty: 'Sukar',
    scoreWeight: 2,
    indicator: 'Siswa dapat menyelesaikan masalah perbandingan bertingkat yang melibatkan tiga besaran.',
    text: 'Rasio banyak ayam terhadap bebek di peternakan Pak Nyoman adalah 7 : 3, sedangkan rasio banyak bebek terhadap entok adalah 2 : 5. Jika banyak bebek ada 12 ekor, maka banyak ayam dan entok berturut-turut adalah ...',
    options: [
      { id: 'A', text: '21 ekor ayam dan 25 ekor entok' },
      { id: 'B', text: '28 ekor ayam dan 24 ekor entok' },
      { id: 'C', text: '28 ekor ayam dan 30 ekor entok' },
      { id: 'D', text: '35 ekor ayam dan 30 ekor entok' },
    ],
    correctAnswer: 'C',
    explanation: 'Banyak bebek = 12 ekor. Banyak ayam = (7/3) × 12 = 28 ekor. Banyak entok = (5/2) × 12 = 30 ekor.',
  },

  // ============================================================================
  // BAGIAN II: 5 SOAL PILIHAN GANDA KOMPLEKS KATEGORI (3 PERNYATAAN BENAR/SALAH)
  // ============================================================================
  {
    id: 36,
    type: 'pgk_kategori',
    element: 'Mengoperasikan perkalian pecahan dengan bilangan asli dan sebaliknya',
    topic: 'Perkalian Pecahan',
    level: 'L2',
    difficulty: 'Sedang',
    scoreWeight: 6,
    indicator: 'Disajikan gambar takaran gelas ukur jus jeruk, siswa dapat mengevaluasi kebenaran 3 pernyataan terkait perkalian pecahan dengan bilangan asli.',
    image: `<svg viewBox="0 0 420 120" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
      <rect width="420" height="120" rx="12" fill="#fff7ed" stroke="#fed7aa" stroke-width="1.5"/>
      <text x="210" y="20" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#9a3412" text-anchor="middle">4 GELAS UKUR JUS JERUK (MASING-MASING 2/5 LITER)</text>
      <g transform="translate(46, 36)">
        <rect x="0" y="0" width="54" height="58" rx="4" fill="#ffffff" stroke="#475569" stroke-width="1.8"/>
        <rect x="2" y="34" width="50" height="22" rx="2" fill="#fb923c"/>
        <text x="27" y="49" font-family="sans-serif" font-size="10" font-weight="bold" fill="#ffffff" text-anchor="middle">2/5 L</text>
      </g>
      <g transform="translate(136, 36)">
        <rect x="0" y="0" width="54" height="58" rx="4" fill="#ffffff" stroke="#475569" stroke-width="1.8"/>
        <rect x="2" y="34" width="50" height="22" rx="2" fill="#fb923c"/>
        <text x="27" y="49" font-family="sans-serif" font-size="10" font-weight="bold" fill="#ffffff" text-anchor="middle">2/5 L</text>
      </g>
      <g transform="translate(226, 36)">
        <rect x="0" y="0" width="54" height="58" rx="4" fill="#ffffff" stroke="#475569" stroke-width="1.8"/>
        <rect x="2" y="34" width="50" height="22" rx="2" fill="#fb923c"/>
        <text x="27" y="49" font-family="sans-serif" font-size="10" font-weight="bold" fill="#ffffff" text-anchor="middle">2/5 L</text>
      </g>
      <g transform="translate(316, 36)">
        <rect x="0" y="0" width="54" height="58" rx="4" fill="#ffffff" stroke="#475569" stroke-width="1.8"/>
        <rect x="2" y="34" width="50" height="22" rx="2" fill="#fb923c"/>
        <text x="27" y="49" font-family="sans-serif" font-size="10" font-weight="bold" fill="#ffffff" text-anchor="middle">2/5 L</text>
      </g>
    </svg>`,
    text: 'Perhatikan gambar 4 gelas ukur jus jeruk di atas! Setiap gelas berisi tepat 2/5 liter jus jeruk. Tentukan nilai kebenaran (Benar atau Salah) dari masing-masing pernyataan berikut:',
    statements: [
      { id: 's1', text: 'Total volume jus jeruk dari keempat gelas tersebut adalah 8/5 liter atau 1 3/5 liter.', correctAnswer: true },
      { id: 's2', text: 'Jika hanya diambil 3 gelas, volume jus jeruknya menjadi 6/15 liter.', correctAnswer: false },
      { id: 's3', text: 'Untuk mendapatkan tepat 2 liter jus jeruk, diperlukan 5 gelas ukur yang sama.', correctAnswer: true },
    ],
    explanation: 'Pernyataan 1 BENAR (4 × 2/5 = 8/5 = 1 3/5 liter). Pernyataan 2 SALAH karena penyebut tidak ikut dikalikan (3 × 2/5 = 6/5 = 1 1/5 liter, bukan 6/15). Pernyataan 3 BENAR (5 × 2/5 = 10/5 = 2 liter).',
  },
  {
    id: 37,
    type: 'pgk_kategori',
    element: 'Menghitung pembagian pecahan dengan bilangan asli dan sebaliknya',
    topic: 'Pembagian Pecahan',
    level: 'L3',
    difficulty: 'Sukar',
    scoreWeight: 6,
    indicator: 'Siswa dapat menilai kebenaran 3 pernyataan tentang pembagian bilangan asli oleh pecahan dan pecahan oleh bilangan asli.',
    text: 'Ibu membeli 6 kg beras yang akan dibagikan ke dalam kantong plastik, serta memiliki 3/4 liter madu murni yang akan dituang merata ke dalam 3 botol kecil. Tentukan nilai kebenaran (Benar atau Salah) dari pernyataan berikut:',
    statements: [
      { id: 's1', text: 'Jika setiap kantong plastik diisi 3/4 kg beras, maka diperlukan 8 kantong plastik.', correctAnswer: true },
      { id: 's2', text: 'Isi madu pada setiap botol kecil adalah 1/4 liter.', correctAnswer: true },
      { id: 's3', text: 'Hasil operasi pembagian 3/4 : 3 bernilai sama dengan 3 : 3/4.', correctAnswer: false },
    ],
    explanation: 'Pernyataan 1 BENAR (6 : 3/4 = 6 × 4/3 = 8 kantong). Pernyataan 2 BENAR (3/4 : 3 = 3/4 × 1/3 = 1/4 liter). Pernyataan 3 SALAH karena 3/4 : 3 = 1/4, sedangkan 3 : 3/4 = 4 (pembagian tidak bersifat komutatif).',
  },
  {
    id: 38,
    type: 'pgk_kategori',
    element: 'Mengubah pecahan menjadi desimal serta membandingkan dan mengurutkan bilangan desimal',
    topic: 'Bilangan Desimal',
    level: 'L2',
    difficulty: 'Sedang',
    scoreWeight: 6,
    indicator: 'Disajikan 4 kartu bilangan pecahan dan desimal, siswa dapat membandingkan dan mengurutkan nilai bilangan tersebut.',
    image: `<svg viewBox="0 0 420 105" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
      <rect width="420" height="105" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="210" y="20" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#0f172a" text-anchor="middle">EMPAT KARTU BILANGAN PECAHAN &amp; DESIMAL</text>
      <g transform="translate(26, 32)">
        <rect width="80" height="54" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
        <text x="40" y="33" font-family="sans-serif" font-size="16" font-weight="bold" fill="#1e3a8a" text-anchor="middle">3/4</text>
      </g>
      <g transform="translate(122, 32)">
        <rect width="80" height="54" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
        <text x="40" y="33" font-family="sans-serif" font-size="16" font-weight="bold" fill="#14532d" text-anchor="middle">0,8</text>
      </g>
      <g transform="translate(218, 32)">
        <rect width="80" height="54" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="40" y="33" font-family="sans-serif" font-size="16" font-weight="bold" fill="#78350f" text-anchor="middle">2/5</text>
      </g>
      <g transform="translate(314, 32)">
        <rect width="80" height="54" rx="8" fill="#f3e8ff" stroke="#7c3aed" stroke-width="2"/>
        <text x="40" y="33" font-family="sans-serif" font-size="16" font-weight="bold" fill="#4c1d95" text-anchor="middle">0,45</text>
      </g>
    </svg>`,
    text: 'Perhatikan empat kartu bilangan pada gambar di atas! Tentukan nilai kebenaran (Benar atau Salah) dari masing-masing pernyataan berikut:',
    statements: [
      { id: 's1', text: 'Bentuk desimal dari pecahan 3/4 adalah 0,75 sehingga nilainya lebih kecil dari 0,8.', correctAnswer: true },
      { id: 's2', text: 'Bilangan desimal 0,45 lebih kecil nilainya dibandingkan pecahan 2/5.', correctAnswer: false },
      { id: 's3', text: 'Urutan keempat kartu bilangan dari yang terbesar ke terkecil adalah 0,8; 3/4; 0,45; 2/5.', correctAnswer: true },
    ],
    explanation: 'Ubah semuanya ke bentuk desimal: 3/4 = 0,75; 0,8 = 0,80; 2/5 = 0,40; 0,45 = 0,45. Maka Pernyataan 1 BENAR (0,75 < 0,80). Pernyataan 2 SALAH (0,45 > 0,40). Pernyataan 3 BENAR (0,80 > 0,75 > 0,45 > 0,40).',
  },
  {
    id: 39,
    type: 'pgk_kategori',
    element: 'Menentukan kesamaan rasio menggunakan tabel rasio dan menentukan satuan rasio',
    topic: 'Konsep Kesamaan Rasio',
    level: 'L2',
    difficulty: 'Sedang',
    scoreWeight: 6,
    indicator: 'Disajikan tabel rasio takaran bahan kue, siswa dapat menentukan kesamaan rasio pada beberapa ukuran adonan.',
    image: `<svg viewBox="0 0 420 112" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
      <rect width="420" height="112" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="210" y="20" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#0f172a" text-anchor="middle">TABEL RASIO ADONAN KUE (TEPUNG TERIGU : GULA)</text>
      <g transform="translate(20, 32)">
        <rect x="0" y="0" width="140" height="32" fill="#0f172a"/>
        <rect x="140" y="0" width="80" height="32" fill="#ffffff" stroke="#cbd5e1"/>
        <rect x="220" y="0" width="80" height="32" fill="#ffffff" stroke="#cbd5e1"/>
        <rect x="300" y="0" width="80" height="32" fill="#ffffff" stroke="#cbd5e1"/>
        <text x="70" y="20" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#ffffff" text-anchor="middle">Tepung (gram)</text>
        <text x="180" y="20" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">300</text>
        <text x="260" y="20" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">600</text>
        <text x="340" y="20" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">900</text>

        <rect x="0" y="32" width="140" height="32" fill="#334155"/>
        <rect x="140" y="32" width="80" height="32" fill="#ffffff" stroke="#cbd5e1"/>
        <rect x="220" y="32" width="80" height="32" fill="#ffffff" stroke="#cbd5e1"/>
        <rect x="300" y="32" width="80" height="32" fill="#ffffff" stroke="#cbd5e1"/>
        <text x="70" y="52" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#ffffff" text-anchor="middle">Gula (gram)</text>
        <text x="180" y="52" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">200</text>
        <text x="260" y="52" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">400</text>
        <text x="340" y="52" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">600</text>
      </g>
    </svg>`,
    text: 'Perhatikan tabel rasio takaran adonan kue di atas! Tentukan nilai kebenaran (Benar atau Salah) dari pernyataan berikut:',
    statements: [
      { id: 's1', text: 'Rasio paling sederhana antara berat tepung terigu dan gula adalah 3 : 2.', correctAnswer: true },
      { id: 's2', text: 'Jika digunakan 1.200 gram tepung terigu, gula yang diperlukan agar adonan tetap sama adalah 900 gram.', correctAnswer: false },
      { id: 's3', text: 'Jika digunakan 1.000 gram gula pasir, maka tepung terigu yang dibutuhkan adalah 1.500 gram.', correctAnswer: true },
    ],
    explanation: 'Pernyataan 1 BENAR (300 : 200 = 3 : 2). Pernyataan 2 SALAH karena untuk 1.200 gram tepung (4 × 300), gula yang diperlukan adalah 4 × 200 = 800 gram, bukan 900 gram. Pernyataan 3 BENAR (5 × 200 = 1.000 gram gula, maka tepungnya 5 × 300 = 1.500 gram).',
  },
  {
    id: 40,
    type: 'pgk_kategori',
    element: 'Menentukan rasio bagian terhadap bagian dan rasio bagian terhadap keseluruhan',
    topic: 'Penerapan Rasio',
    level: 'L3',
    difficulty: 'Sukar',
    scoreWeight: 6,
    indicator: 'Siswa dapat membedakan dan mengevaluasi rasio bagian terhadap bagian serta rasio bagian terhadap keseluruhan pada masalah nyata.',
    text: 'Di halaman sekolah SD Negeri 3 Loloan Timur terdapat 18 pot bunga kamboja dan 12 pot bunga pucuk bang (bunga sepatu). Tentukan nilai kebenaran (Benar atau Salah) dari masing-masing pernyataan berikut:',
    statements: [
      { id: 's1', text: 'Rasio banyak pot bunga kamboja terhadap pot bunga pucuk bang adalah 3 : 2.', correctAnswer: true },
      { id: 's2', text: 'Rasio banyak pot bunga pucuk bang terhadap seluruh pot bunga di halaman adalah 2 : 3.', correctAnswer: false },
      { id: 's3', text: 'Banyak pot bunga kamboja merupakan 3/5 bagian dari keseluruhan pot bunga yang ada.', correctAnswer: true },
    ],
    explanation: 'Total pot bunga = 18 + 12 = 30 pot. Pernyataan 1 BENAR (18 : 12 = 3 : 2). Pernyataan 2 SALAH karena rasio pucuk bang terhadap keseluruhan adalah 12 : 30 = 2 : 5 (bukan 2 : 3). Pernyataan 3 BENAR (18/30 = 3/5 bagian).',
  },
];
