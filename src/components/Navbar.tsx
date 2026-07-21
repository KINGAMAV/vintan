import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/images/logo.jpeg';

const links = [
  { label: 'À propos', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Joueurs', href: '#players' },
  { label: 'Partenariats', href: '#partnerships' },
  { label: 'Essais internationaux', href: '#trials' },
  { label: 'Programmes', href: '#programs' },
  { label: 'Équipe', href: '#team' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-black/95 backdrop-blur-sm shadow-lg shadow-black/50 border-b border-yellow-700/20' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="relative">
            <img src={logo} alt="Vintana Agency logo" className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain rounded-full border border-yellow-500/20 flex-shrink-0" />
          </div>
          <div>
            <div className="text-white font-serif text-lg md:text-xl font-bold tracking-[0.18em] leading-none group-hover:text-yellow-400 transition-colors">
              VINTANA
            </div>
            <div className="text-yellow-500/70 text-[0.6rem] tracking-[0.3em] font-light mt-0.5">
              AGENCY
            </div>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden xl:flex items-center gap-5">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav-link text-xs tracking-[0.06em] px-2 py-1">
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden xl:inline-flex items-center overflow-hidden rounded-full bg-yellow-500 text-black font-semibold uppercase tracking-[0.08em] transition-all duration-300 hover:bg-yellow-400"
          aria-label="Nous contacter"
        >
          <span className="inline-flex items-center justify-center h-14 w-14 bg-black/10 text-2xl rounded-full">
            ⚽
          </span>
          <span className="px-3 py-1 text-[0.68rem] md:text-xs">Nous contacter</span>
        </a>

        {/* Mobile burger */}
        <button
          className="block xl:hidden text-white p-2 z-50 rounded-full bg-black/20 hover:bg-black/30"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`xl:hidden transition-all duration-300 overflow-hidden ${
          open ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ background: 'rgba(8,8,8,0.98)' }}
      >
        <div className="px-6 py-4 flex flex-col gap-5 border-t border-yellow-700/20">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="nav-link text-base py-1"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a href="#contact" className="gold-btn text-center mt-2">
            Contact Us
          </a>
        </div>
      </div>
    </nav>
  );
}
