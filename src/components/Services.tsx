import { Search, Flag, Tent, TrendingUp, Network, Building2 } from 'lucide-react';

const services = [
  {
    icon: Search,
    title: 'Talent Scouting',
    desc: 'Identification and development of talented football players with high potential. Our scouts monitor emerging talents across Africa and internationally, evaluating performances and long-term potential.',
  },
  {
    icon: Flag,
    title: 'Football Trials',
    desc: 'Organization of professional trials with partner clubs in Europe and internationally. We prepare players, manage logistics, and accompany them through each stage of the trial process.',
  },
  {
    icon: Tent,
    title: 'Professional Camps',
    desc: 'Professional training camps organized throughout the season, allowing players to showcase their abilities to scouts and clubs in a competitive, professional environment.',
  },
  {
    icon: TrendingUp,
    title: 'Sports Consulting',
    desc: 'Strategic career support including career development planning, club orientation, professional guidance, and long-term player representation to maximize every player\'s potential.',
  },
  {
    icon: Network,
    title: 'International Network',
    desc: 'Strong connections with clubs, academies, scouts and sports professionals worldwide spanning Europe, Africa, the Americas, and the Middle East.',
  },
  {
    icon: Building2,
    title: 'Property Networking',
    desc: 'Vintana Agency also connects partners and clients for property opportunities through auction sales, particularly in sports and investment sectors.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-28" style={{ background: 'var(--black)' }}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-12 bg-yellow-500 opacity-60" />
            <span className="text-yellow-500 text-xs font-medium tracking-[0.3em] uppercase">What We Offer</span>
            <div className="h-px w-12 bg-yellow-500 opacity-60" />
          </div>
          <h2 className="section-title mb-4">
            Our <span>Services</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto font-light leading-relaxed text-sm">
            A comprehensive ecosystem of services designed to elevate football careers and create
            lasting professional opportunities in the global football market.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, desc }, i) => (
            <div key={title} className="card-dark p-8 group">
              {/* Number */}
              <div className="text-yellow-500/20 font-serif text-5xl font-bold leading-none mb-4 group-hover:text-yellow-500/30 transition-colors">
                {String(i + 1).padStart(2, '0')}
              </div>
              {/* Icon */}
              <div className="w-12 h-12 border border-yellow-500/30 flex items-center justify-center mb-5 group-hover:border-yellow-500/70 transition-colors">
                <Icon size={20} className="text-yellow-500" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-white mb-3 group-hover:text-yellow-400 transition-colors">
                {title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed font-light">{desc}</p>
              {/* Bottom line */}
              <div className="mt-6 h-px w-0 bg-yellow-500/50 group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
