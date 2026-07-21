import { Mail, Phone, MapPin } from 'lucide-react';

const navLinks = [
  { label: 'À propos', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Joueurs', href: '#players' },
  { label: 'Partenariats', href: '#partnerships' },
  { label: 'Essais internationaux', href: '#trials' },
  { label: 'Programmes', href: '#programs' },
  { label: 'Équipe', href: '#team' },
  { label: 'Nous contacter', href: '#contact' },
];

export default function Footer() {
  return (
    <footer style={{ background: 'var(--black)' }} className="border-t border-yellow-500/10">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <svg width="36" height="36" viewBox="0 0 42 42" fill="none">
                <polygon points="21,2 40,38 2,38" fill="none" stroke="#C9A227" strokeWidth="1.5"/>
                <circle cx="21" cy="14" r="5" fill="#C9A227" opacity="0.9"/>
                <path d="M14 28 Q21 20 28 28" stroke="#C9A227" strokeWidth="1.5" fill="none"/>
                <circle cx="21" cy="10" r="2.5" fill="#C9A227"/>
              </svg>
              <div>
                <div className="text-white font-serif text-lg font-bold tracking-widest leading-none">VINTANA</div>
                <div className="text-yellow-500/60 text-xs tracking-[0.25em] font-light">AGENCY</div>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed font-light max-w-sm mb-5">
              International football agency based in Alcalá de Henares, Spain.
              Supporting football talents and developing international opportunities worldwide.
            </p>
            <div className="flex items-center gap-2 text-yellow-500/60 text-xs font-light">
              <span>Talent</span>
              <span className="text-yellow-500">•</span>
              <span>Opportunities</span>
              <span className="text-yellow-500">•</span>
              <span>International Network</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-widest uppercase mb-5">Navigation</h4>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-white/40 text-sm font-light hover:text-yellow-500 transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-widest uppercase mb-5">Contact</h4>
            <div className="space-y-4">
              <a href="mailto:agencyvintana@gmail.com" className="flex items-center gap-3 group">
                <Mail size={14} className="text-yellow-500 flex-shrink-0" />
                <span className="text-white/40 text-xs font-light group-hover:text-white/70 transition-colors">agencyvintana@gmail.com</span>
              </a>
              <a href="tel:+34674825126" className="flex items-center gap-3 group">
                <Phone size={14} className="text-yellow-500 flex-shrink-0" />
                <span className="text-white/40 text-xs font-light group-hover:text-white/70 transition-colors">+34 674 82 51 26</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin size={14} className="text-yellow-500 flex-shrink-0 mt-0.5" />
                <span className="text-white/40 text-xs font-light leading-relaxed">
                  Avenida Reyes Católicos 27, 3A<br />
                  Alcalá de Henares, Spain
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-yellow-500/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs font-light">
            &copy; {new Date().getFullYear()} Vintana Agency. All rights reserved.
          </p>
          <p className="text-white/20 text-xs font-light">
            Alcalá de Henares, España
          </p>
        </div>
      </div>
    </footer>
  );
}
