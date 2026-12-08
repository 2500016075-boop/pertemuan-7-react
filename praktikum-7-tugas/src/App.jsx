import { useEffect } from 'react';
import Header from './Header';
import About from './About';
import Projects from './Projects';

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
          } else {
            entry.target.classList.remove('show');
          }
        });
      },
      { threshold: 0.15 }
    );

    const elements = document.querySelectorAll('.reveal-left, .reveal-right');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen font-sans bg-[#09090b] text-stone-100 overflow-x-hidden selection:bg-amber-400 selection:text-stone-950">
      <Header />
      <main className="relative max-w-5xl mx-auto px-6 py-12 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_320px] gap-8 items-start">
          <Projects />
          <About />
        </div>
      </main>
    </div>
  );
}

export default App;