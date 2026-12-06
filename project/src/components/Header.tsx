import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '#portfolio', label: 'Наши работы' },
  { href: '#advantages', label: 'Почему мы' },
  { href: '#process', label: 'Этапы работы' },
  { href: '#contact', label: 'Контакты' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-stone-950/90 backdrop-blur border-b border-white/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#top" className="flex flex-col leading-tight text-white">
          <span className="text-lg font-semibold tracking-[0.25em]">VILCINO</span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/60">
            Студия корпусной мебели
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-white/70 transition-colors duration-200 hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-amber-500 px-5 py-2.5 text-sm font-medium text-stone-950 transition-colors duration-200 hover:bg-amber-400"
          >
            Оставить заявку на замер
          </a>
        </nav>

        <button
          className="rounded-md p-2 text-white md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Меню"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-white/10 bg-stone-950/95 px-5 py-4 backdrop-blur md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-3 text-sm text-white/80 transition-colors hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-amber-500 px-5 py-3 text-center text-sm font-medium text-stone-950"
          >
            Оставить заявку на замер
          </a>
        </nav>
      )}
    </header>
  );
}
