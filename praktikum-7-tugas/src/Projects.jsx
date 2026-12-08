import { useState } from 'react';

const projectsData = [
  {
    id: 1,
    category: 'Web Development',
    date: '6 Desember 2026',
    readTime: '4 mnt baca',
    featured: true,
    title: 'Membangun Halaman Profil & Blog Modular Menggunakan React',
    excerpt:
      'Catatan praktikum merancang arsitektur komponen terpisah (Header, About, Projects) dengan Vite, JSX expression, dan Tailwind CSS.',
    detail:
      'Proyek ini menerapkan pola component-based architecture pada React dengan memisahkan bagian antarmuka menjadi modul independen (Header, About, dan Projects) yang dirangkai di dalam App.jsx. Seluruh data profil, daftar keahlian, dan katalog karya dikelola secara dinamis menggunakan ekspresi JSX, list rendering (.map()), serta animasi scroll reveal berbasis IntersectionObserver API tanpa pustaka animasi tambahan.',
    highlights: [
      'Pemisahan struktur antarmuka ke dalam 3 komponen fungsional terpisah (Header.jsx, About.jsx, Projects.jsx).',
      'Penerapan conditional rendering untuk status ketersediaan kolaborasi dan lencana proyek pilihan.',
      'Integrasi Tailwind CSS v4 dengan kombinasi tipografi serif dan sans-serif serta transisi scroll dari kiri ke kanan.',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS'],
  },
  {
    id: 2,
    category: 'Data & Statistik',
    date: '28 November 2026',
    readTime: '6 mnt baca',
    featured: false,
    title: 'Eksplorasi Uji Normalitas & Hipotesis Dua Sampel dengan Python',
    excerpt:
      'Dokumentasi penerapan uji Shapiro-Wilk serta perbandingan uji t-test independen dan Mann-Whitney U pada dataset penelitian.',
    detail:
      'Eksplorasi ini berfokus pada alur pengambilan keputusan uji statistika inferensial dua kelompok independen menggunakan Python. Sebelum melakukan pengujian hipotesis, dataset terlebih dahulu dievaluasi distribusi normalitasnya menggunakan uji Shapiro-Wilk pada taraf signifikansi α = 0,05 untuk menentukan apakah analisis dilanjutkan dengan metode parametrik (Independent Samples t-test) atau non-parametrik (Mann-Whitney U).',
    highlights: [
      'Pengujian asumsi normalitas data menggunakan fungsi scipy.stats.shapiro dan pemeriksaan sebaran pencilan.',
      'Komparasi nilai statistik uji dan p-value antara t-test independen dan uji Mann-Whitney U.',
      'Penyusunan ringkasan statistik deskriptif (mean, median, standar deviasi, dan interquartile range) secara otomatis.',
    ],
    stack: ['Python', 'NumPy', 'SciPy'],
  },
  {
    id: 3,
    category: 'Sistem Informasi',
    date: '15 November 2026',
    readTime: '5 mnt baca',
    featured: false,
    title: 'Merancang Portal Evaluasi Nilai & Status Kelulusan Mahasiswa',
    excerpt:
      'Implementasi logika conditional rendering dan perhitungan nilai akhir otomatis untuk menampilkan rekapitulasi akademik kelas.',
    detail:
      'Portal ini dirancang untuk menyederhanakan rekapitulasi evaluasi akademik mahasiswa berbasis komponen React. Sistem menghitung nilai akhir berdasarkan bobot komponen tugas, UTS, dan UAS secara otomatis, kemudian mengonversinya menjadi predikat huruf mutu serta menampilkan indikator status kelulusan (Lulus atau Remedial) melalui logika conditional rendering.',
    highlights: [
      'Perhitungan skor akhir terboboti dan pemetaan indeks nilai huruf (A, B, C, D, E) secara real-time.',
      'Penggunaan operator ternary dan && pada JSX untuk membedakan badge status kelulusan secara visual.',
      'Tampilan tabel dan kartu ringkasan kelas yang responsif untuk memudahkan pemantauan progres akademik.',
    ],
    stack: ['React', 'JSX', 'UI Design'],
  },
];

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section>
      <div className="flex justify-between items-center mb-7">
        <div>
          <span className="text-[11px] font-semibold tracking-[0.2em] text-amber-400/90 uppercase block mb-1">
            Portofolio & Jurnal
          </span>
          <h2 className="font-serif text-2xl font-bold tracking-tight text-stone-100">
            Tulisan & Proyek Terbaru
          </h2>
        </div>
        <span className="bg-stone-900 border border-amber-500/25 text-amber-300 text-xs font-medium tracking-wide px-3.5 py-1.5 rounded-full">
          {projectsData.length} Karya
        </span>
      </div>

      <div className="flex flex-col gap-6">
        {projectsData.map((item, index) => (
          <article
            key={item.id}
            style={{ transitionDelay: `${index * 120}ms` }}
            className="group bg-gradient-to-b from-stone-900/90 to-stone-950/95 border border-stone-800/90 hover:border-amber-400/40 rounded-2xl p-6 sm:p-7 shadow-2xl shadow-black/60 transition-all duration-300 reveal-left"
          >
            <div className="flex flex-wrap justify-between items-center gap-2 mb-3.5 text-xs text-stone-400">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-amber-500/10 text-amber-300 border border-amber-500/20 font-medium tracking-wide px-2.5 py-1 rounded-md">
                  {item.category}
                </span>
                <span className="text-stone-600">•</span>
                <span>{item.date}</span>
                <span className="text-stone-600">•</span>
                <span>{item.readTime}</span>
              </div>
              {item.featured ? (
                <span className="bg-gradient-to-r from-amber-500/20 to-yellow-500/10 border border-amber-400/35 text-amber-300 font-medium tracking-wide px-2.5 py-1 rounded-md">
                  ★ Pilihan Editor
                </span>
              ) : (
                <span className="bg-stone-900 border border-stone-800 text-stone-400 font-medium px-2.5 py-1 rounded-md">
                  Arsip Praktikum
                </span>
              )}
            </div>

            <h3 className="font-serif text-xl font-semibold text-stone-100 group-hover:text-amber-200 transition-colors mb-2.5 leading-snug">
              {item.title}
            </h3>
            <p className="text-sm text-stone-400 mb-6 leading-relaxed">
              {item.excerpt}
            </p>

            <div className="flex flex-wrap justify-between items-center gap-3 pt-4 border-t border-stone-800/80">
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-stone-500 font-medium mr-1">Stack:</span>
                {item.stack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="bg-stone-900 border border-stone-800 text-stone-300 font-medium px-2.5 py-1 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(item)}
                className="text-xs font-semibold tracking-wide text-amber-300 hover:text-stone-950 bg-amber-500/10 hover:bg-amber-400 border border-amber-400/30 px-4 py-2 rounded-lg transition-all cursor-pointer"
              >
                Lihat Detail →
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Modal Detail Proyek saat Tombol Diklik */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-gradient-to-b from-stone-900 to-[#09090b] border border-amber-400/35 rounded-2xl p-6 sm:p-8 shadow-2xl shadow-black text-stone-100 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-start gap-4 mb-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-400">
                <span className="bg-amber-500/15 text-amber-300 border border-amber-400/30 font-semibold px-2.5 py-1 rounded-md">
                  {selectedProject.category}
                </span>
                <span>•</span>
                <span>{selectedProject.date}</span>
                <span>•</span>
                <span>{selectedProject.readTime}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup modal"
                className="text-stone-400 hover:text-amber-300 bg-stone-800/80 hover:bg-stone-800 border border-stone-700 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <h3 className="font-serif text-2xl font-bold text-amber-100 mb-4 leading-snug">
              {selectedProject.title}
            </h3>

            <p className="text-sm text-stone-300 leading-relaxed mb-6">
              {selectedProject.detail}
            </p>

            <div className="bg-stone-950/90 border border-stone-800 rounded-xl p-4 sm:p-5 mb-6">
              <h4 className="text-xs font-semibold tracking-[0.15em] text-amber-400 uppercase mb-3">
                Poin Utama & Implementasi
              </h4>
              <ul className="space-y-2.5 text-sm text-stone-300">
                {selectedProject.highlights.map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-amber-400 mt-0.5">◈</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap justify-between items-center gap-4 pt-4 border-t border-stone-800">
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-stone-500 font-medium mr-1">Teknologi:</span>
                {selectedProject.stack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="bg-stone-900 border border-amber-500/20 text-amber-200/90 font-medium px-2.5 py-1 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="text-xs font-semibold tracking-wide text-stone-950 bg-amber-400 hover:bg-amber-300 px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
              >
                Tutup Detail
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;