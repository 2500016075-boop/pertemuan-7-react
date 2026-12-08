function Header() {
  const fullName = 'Akbar Ramadhan';
  const roleTagline =
    'Mahasiswa Sistem Informasi | Berbagi Catatan Seputar Web Development, React & Analisis Data';
  const isAvailable = true;

  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-[#09090b] via-stone-950 to-stone-900 border-b border-amber-500/20 text-stone-100 py-14 px-6">
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="relative max-w-5xl mx-auto flex flex-col sm:flex-row items-center gap-7 text-center sm:text-left">
        <img
          src="/poto header.jpeg"
          alt={fullName}
          className="w-24 h-24 min-w-24 rounded-full object-cover border-2 border-amber-400/80 ring-4 ring-amber-500/15 shadow-2xl shadow-black"
        />

        <div>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3.5 mb-2.5">
            <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-stone-50 via-amber-100 to-amber-300 bg-clip-text text-transparent">
              {fullName}
            </h1>
            {isAvailable && (
              <span className="bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-medium tracking-wider px-3.5 py-1 rounded-full">
                ✦ Open to Collaborate
              </span>
            )}
          </div>
          <p className="font-sans text-stone-400 text-sm sm:text-base max-w-2xl leading-relaxed">
            {roleTagline}
          </p>
        </div>
      </div>
    </header>
  );
}

export default Header;