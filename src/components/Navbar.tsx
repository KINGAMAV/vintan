import { useState, useEffect } from 'react';
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Sun,
  Moon
} from 'lucide-react';
import type { Theme } from '../App';

import logo from '../assets/images/logo.jpeg';

const primaryLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Players', href: '#players' },
];

const dropdownLinks = [
  {
    label: 'Opportunities',
    key: 'opportunities',
    links: [
      { label: 'International Trials', href: '#trials' },
      { label: 'Development Programs', href: '#programs' },
      { label: 'Target Markets', href: '#countries' },
    ],
  },
  {
    label: 'Network',
    key: 'network',
    links: [
      { label: 'Partnerships', href: '#partnerships' },
      { label: 'Our Team', href: '#team' },
    ],
  },
];

const linkStyle =
  'text-[11px] font-medium uppercase tracking-[0.12em] text-white/70 hover:text-yellow-400 transition-colors duration-300';

export default function Navbar({
  theme,
  onToggleTheme,
}: {
  theme: Theme;
  onToggleTheme: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const closeMenus = () => {
    setOpen(false);
    setActiveDropdown(null);
  };

  const toggleDropdown = (key: string) => {
    setActiveDropdown((current) =>
      current === key ? null : key
    );
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-500 ${
        scrolled
          ? 'nav-surface-scrolled backdrop-blur-xl shadow-xl shadow-black/15'
          : 'nav-surface-top backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6">

        <div className="h-[82px] flex items-center justify-between">

          {/* LOGO */}
          <a
            href="#hero"
            onClick={closeMenus}
            className="flex items-center gap-3 group flex-shrink-0"
          >
            <img
              src={logo}
              alt="Vintana Agency"
              className="w-11 h-11 md:w-12 md:h-12 rounded-full object-contain border border-yellow-500/30 transition-transform duration-300 group-hover:scale-105"
            />

            <div>
              <div className="text-white font-serif text-lg md:text-xl font-bold tracking-[0.18em] leading-none group-hover:text-yellow-400 transition-colors">
                VINTANA
              </div>

              <div className="text-yellow-500/80 text-[9px] tracking-[0.35em] font-light mt-1">
                FOOTBALL AGENCY
              </div>
            </div>
          </a>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden xl:flex items-center gap-5">

            {primaryLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={linkStyle}
              >
                {link.label}
              </a>
            ))}

            {/* DROPDOWN MENUS */}
            {dropdownLinks.map((group) => (
              <div key={group.key} className="relative">

                <button
                  type="button"
                  onClick={() => toggleDropdown(group.key)}
                  aria-expanded={activeDropdown === group.key}
                  className={`flex items-center gap-1.5 ${linkStyle}`}
                >
                  {group.label}

                  <ChevronDown
                    size={13}
                    className={`transition-transform duration-300 ${
                      activeDropdown === group.key ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`absolute top-full left-0 pt-4 w-60 transition-all duration-300 ${
                    activeDropdown === group.key
                      ? 'visible opacity-100 translate-y-0'
                      : 'invisible opacity-0 -translate-y-2 pointer-events-none'
                  }`}
                >
                  <div className="nav-dropdown-panel rounded-xl border border-yellow-500/20 shadow-2xl shadow-black/25 p-2">

                    {group.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={closeMenus}
                        className="block px-4 py-3 rounded-lg text-xs text-white/65 hover:text-yellow-400 hover:bg-yellow-500/5 transition-all duration-300"
                      >
                        {link.label}
                      </a>
                    ))}

                  </div>
                </div>

              </div>
            ))}

          </div>

          {/* THEME TOGGLE + CONTACT BUTTON */}
          <div className="hidden xl:flex items-center gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
              className="w-10 h-10 rounded-full border border-yellow-500/30 flex items-center justify-center text-yellow-500 hover:bg-yellow-500/10 transition-colors"
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-yellow-500 text-black text-[10px] font-bold uppercase tracking-[0.12em] hover:bg-yellow-400 hover:shadow-lg hover:shadow-yellow-500/20 transition-all duration-300"
            >
              Contact Us
              <ArrowUpRight size={15} />
            </a>
          </div>

          {/* MOBILE THEME + MENU BUTTONS */}
          <div className="xl:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Mode clair' : 'Mode sombre'}
              className="flex items-center justify-center w-10 h-10 rounded-full border border-yellow-500/30 text-yellow-500 hover:bg-yellow-500/10 transition-colors"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="flex items-center justify-center w-11 h-11 rounded-full border border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10 transition-colors"
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        className={`nav-mobile-drawer xl:hidden overflow-y-auto transition-all duration-300 ${
          open
            ? 'max-h-[calc(100vh-82px)] opacity-100 border-t border-yellow-500/20'
            : 'max-h-0 opacity-0 border-transparent'
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-6">

          {/* MAIN LINKS */}
          {primaryLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenus}
              className="text-white/80 text-sm uppercase tracking-widest hover:text-yellow-400 transition-colors"
            >
              {link.label}
            </a>
          ))}

          {/* GROUPED LINKS */}
          {dropdownLinks.map((group) => (
            <div key={group.key} className="space-y-3">

              <div className="flex items-center gap-3">
                <span className="text-yellow-500 text-xs font-semibold uppercase tracking-[0.2em]">
                  {group.label}
                </span>

                <div className="h-px flex-1 bg-yellow-500/20" />
              </div>

              <div className="pl-4 flex flex-col gap-4 border-l border-yellow-500/20">
                {group.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={closeMenus}
                    className="text-white/60 text-sm hover:text-yellow-400 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

            </div>
          ))}

          {/* MOBILE CTA */}
          <a
            href="#contact"
            onClick={closeMenus}
            className="flex items-center justify-between px-5 py-4 rounded-xl bg-yellow-500 text-black font-bold text-xs uppercase tracking-widest"
          >
            Contact Us
            <ArrowUpRight size={18} />
          </a>

        </div>
      </div>
    </nav>
  );
}