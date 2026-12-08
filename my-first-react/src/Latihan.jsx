import './App.css';

function Latihan() {
  // --- Expression ---
  const mataKuliah = "Teknologi Web";
  const kodeMK = "CPMK-010";
  const semester = "Semester Ganjil 2026/2027";
  const sks = 3;
  const nilaiUTS = 85;
  const nilaiUAS = 90;

  // --- Conditional Rendering ---
  const rataRata = (nilaiUTS + nilaiUAS) / 2;
  const lulus = rataRata >= 60;

  // --- List Rendering ---
  const mahasiswa = [
    { id: 1, nim: "2500016075", nama: "Akbar Ramadhan", nilai: 88 },
    { id: 2, nim: "2500016064", nama: "Fadhilah Muhammad Firdaus", nilai: 75 },
    { id: 3, nim: "2500016085", nama: "M. Guspi Ananda", nilai: 92 },
    { id: 4, nim: "2500016053", nama: "Naufal Abyan", nilai: 58 },
  ];

  return (
    <div className="latihan-container">
      {/* Header Portal Akademik */}
      <div className="latihan-header">
        <span className="semester-pill">{semester}</span>
        <h1>Portal Evaluasi Akademik</h1>
        <p>Sistem Informasi Rekapitulasi Hasil Studi & Daftar Nilai Mahasiswa</p>
      </div>

      {/* Bagian 1: Ringkasan Mata Kuliah (Expression) */}
      <section className="card-section">
        <div className="section-title-row">
          <h2>Ringkasan Mata Kuliah</h2>
          <span className="kode-mk">{kodeMK}</span>
        </div>

        <div className="info-grid">
          <div className="info-box">
            <span>Mata Kuliah</span>
            <strong>{mataKuliah} ({sks} SKS)</strong>
          </div>
          <div className="info-box highlight-box">
            <span>Nilai Akhir (Rata-Rata)</span>
            <strong>{rataRata.toFixed(1)}</strong>
          </div>
          <div className="info-box">
            <span>Evaluasi Tengah Semester (UTS)</span>
            <strong>{nilaiUTS} / 100</strong>
          </div>
          <div className="info-box">
            <span>Evaluasi Akhir Semester (UAS)</span>
            <strong>{nilaiUAS} / 100</strong>
          </div>
        </div>
      </section>

      {/* Bagian 2: Keputusan Kelulusan (Conditional Rendering) */}
      <section className="card-section">
        <h2>Status Kelulusan Mata Kuliah</h2>
        <div className="status-wrapper">
          {lulus ? (
            <div className="status-lulus">✓ DINYATAKAN LULUS</div>
          ) : (
            <div className="status-tidak-lulus">✕ BELUM LULUS</div>
          )}

          {rataRata >= 85 && (
            <div className="apresiasi-text">
              <strong>Predikat Istimewa (Grade A):</strong> Performa akademik sangat memuaskan dan memenuhi standar kelulusan terbaik.
            </div>
          )}
        </div>
      </section>

      {/* Bagian 3: Rekapitulasi Nilai Kelas (List Rendering) */}
      <section className="card-section">
        <div className="section-title-row">
          <h2>Daftar Nilai Peserta Kelas</h2>
          <span className="total-mhs">{mahasiswa.length} Mahasiswa</span>
        </div>

        <table className="tabel-nilai">
          <thead>
            <tr>
              <th>No</th>
              <th>Mahasiswa</th>
              <th>Skor Akhir</th>
              <th>Keterangan</th>
            </tr>
          </thead>
          <tbody>
            {mahasiswa.map((mhs) => (
              <tr key={mhs.id}>
                <td>{mhs.id}</td>
                <td>
                  <div className="mhs-profile">
                    <div className="mhs-avatar">{mhs.nama.charAt(0)}</div>
                    <div>
                      <div className="mhs-name">{mhs.nama}</div>
                      <div className="mhs-nim">NIM: {mhs.nim}</div>
                    </div>
                  </div>
                </td>
                <td><strong>{mhs.nilai}</strong></td>
                <td>
                  <span className={mhs.nilai >= 60 ? "badge-lulus" : "badge-gagal"}>
                    {mhs.nilai >= 60 ? "Lulus" : "Tidak Lulus"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default Latihan;