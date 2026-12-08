function About() {
  const location = 'Yogyakarta, Indonesia';
  const skills = ['Java', 'Python', 'Tailwind CSS','react & vite'];

  return (
    <aside className="bg-gradient-to-b from-stone-900/90 to-stone-950/95 border border-stone-800/90 hover:border-amber-500/30 rounded-2xl p-6 sm:p-7 shadow-2xl shadow-black/60 transition-colors reveal-right">
      <span className="text-[11px] font-semibold tracking-[0.2em] text-amber-400 uppercase block mb-1.5">
        Tentang Penulis
      </span>
      <h2 className="font-serif text-xl font-bold text-stone-100 mb-1.5">
        Tentang Saya
      </h2>
      <p className="text-xs text-stone-400 mb-4 flex items-center gap-1.5">
        <span className="text-amber-400">◈</span> {location}
      </p>
      <p className="text-sm text-stone-300/90 leading-relaxed mb-6">
        Selamat datang di ruang catatan digital saya. Di halaman profil ini saya
        mendokumentasikan perjalanan belajar membangun antarmuka web modern
        dengan React serta eksperimen pengolahan data menggunakan Python.
      </p>

      <div className="pt-5 border-t border-stone-800/80">
        <h3 className="text-[11px] font-semibold text-stone-300 uppercase tracking-[0.16em] mb-3.5">
          Keahlian & Teknologi
        </h3>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, index) => (
            <span
              key={index}
              className="bg-stone-900 text-amber-200/90 border border-amber-500/25 text-xs font-medium px-3 py-1.5 rounded-lg"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}

export default About;