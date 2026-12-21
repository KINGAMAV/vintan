import { Flag, Tent, Eye, TrendingUp } from 'lucide-react';
import Prog1 from '../assets/images/in_training/WhatsApp Image 2026-06-26 at 10.47.57.jpeg';
import Prog2 from '../assets/images/in_training/WhatsApp Image 2026-06-26 at 10.47.59 (11).jpeg';
import Prog3 from '../assets/images/in_training/WhatsApp Image 2026-06-26 at 10.47.59 (3).jpeg';
import Prog4 from '../assets/images/in_training/WhatsApp Image 2026-06-26 at 10.47.59 (5).jpeg';

const programs = [
  {
    icon: Flag,
    title: 'Trial Program',
    subtitle: 'Access to Professional Clubs',
    desc: 'Organized trials with our network of partner clubs across Europe. We handle every detail — club coordination, logistics, and player preparation — so you can focus entirely on performing at your best.',
    features: ['Club selection & matching', '1–4 week trial periods', 'Full logistical support', 'Post-trial negotiations'],
    img: Prog1,
  },
  {
    icon: Tent,
    title: 'Professional Camp Program',
    subtitle: 'Elite Training Environment',
    desc: 'Professional training camps organized throughout the season, allowing players to train at an elite level and showcase their abilities directly to scouts and club representatives.',
    features: ['Professional coaching staff', 'Match sessions with scouts present', 'Physical & technical evaluation', 'Video analysis & feedback'],
    img: Prog2,
  },
  {
    icon: Eye,
    title: 'Showcase Program',
    subtitle: 'Visibility to Decision Makers',
    desc: 'Football events and matches organized in front of scouts, club directors and investors. Our showcase events are designed to maximize each player\'s visibility within the professional football world.',
    features: ['Open trial events', 'Club-attended showcase matches', 'Media & video coverage', 'Direct club introductions'],
    img: Prog3,
  },
  {
    icon: TrendingUp,
    title: 'Player Development Program',
    subtitle: 'Long-Term Career Support',
    desc: 'Personalized support and career management for players at every stage of their journey. From initial profile building to contract negotiation, we are by your side at every step.',
    features: ['Career orientation & planning', 'Profile & video creation', 'Ongoing club negotiations', 'Legal & contract support'],
    img: Prog4,
  },
];

export default function Programs() {
  return (
    <section id="programs" className="py-28" style={{ background: 'var(--black)' }}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-12 bg-yellow-500 opacity-60" />
            <span className="text-yellow-500 text-xs font-medium tracking-[0.3em] uppercase">Our Programs</span>
            <div className="h-px w-12 bg-yellow-500 opacity-60" />
          </div>
          <h2 className="section-title mb-4">
            Vintana Agency <span>Programs</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto font-light leading-relaxed text-sm">
            Four structured pathways designed to take players from talent identification
            to professional contracts in the world's top football markets.
          </p>
        </div>

        {/* Programs */}
        <div className="space-y-8">
          {programs.map((p, i) => (
            <div
              key={p.title}
              className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-0 overflow-hidden border border-yellow-500/10 group hover:border-yellow-500/30 transition-colors`}
              style={{ background: 'var(--black-3)' }}
            >
              {/* Image */}
              <div className="image-frame-surface lg:w-2/5 h-60 sm:h-72 lg:h-auto lg:min-h-[280px] flex items-center justify-center overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full max-h-[360px] object-contain object-center grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </div>

              {/* Content */}
              <div className="flex-1 p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 border border-yellow-500/40 flex items-center justify-center">
                    <p.icon size={16} className="text-yellow-500" />
                  </div>
                  <span className="text-yellow-500/60 text-xs font-medium tracking-widest uppercase">{p.subtitle}</span>
                </div>

                <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-yellow-400 transition-colors">
                  {p.title}
                </h3>

                <p className="text-white/55 text-sm leading-relaxed font-light mb-6">{p.desc}</p>

                <div className="grid grid-cols-2 gap-2">
                  {p.features.map((f) => (
                    <div key={f} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-yellow-500 flex-shrink-0" />
                      <span className="text-white/50 text-xs font-light">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
