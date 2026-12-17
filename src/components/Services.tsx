import {
  Search,
  Flag,
  Tent,
  TrendingUp,
  Network,
  Building2,
  ArrowUpRight,
} from 'lucide-react';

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
    <section
      id="services"
      className="relative py-24 lg:py-32 overflow-hidden scroll-mt-24"
      style={{ background: 'var(--black)' }}
    >

      {/* BACKGROUND DECORATION */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-500/[0.035] blur-[130px] rounded-full pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-80 h-80 bg-yellow-600/[0.025] blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* SECTION HEADER */}
        <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-20">

          <div className="flex items-center justify-center gap-3 mb-6">

            <div className="h-px w-10 bg-yellow-500/50" />

            <span className="text-yellow-500 text-[10px] sm:text-xs font-semibold tracking-[0.3em] uppercase">
              What We Offer
            </span>

            <div className="h-px w-10 bg-yellow-500/50" />

          </div>

          <h2 className="section-title mb-6">
            Our <span>Services</span>
          </h2>

          <p className="text-white/50 max-w-2xl mx-auto font-light leading-[1.9] text-sm sm:text-base">
            A comprehensive ecosystem of services designed to elevate football careers and create
            lasting professional opportunities in the global football market.
          </p>

        </div>

        {/* SERVICES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">

          {services.map(({ icon: Icon, title, desc }, index) => (

            <article
              key={title}
              className="group relative flex flex-col min-h-[340px] p-7 sm:p-8 rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#151515] to-[#0b0b0b] hover:border-yellow-500/40 hover:-translate-y-2 transition-all duration-500 overflow-hidden"
            >

              {/* HOVER BACKGROUND */}
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/[0.045] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* CARD TOP */}
              <div className="relative z-10 flex items-center justify-between mb-9">

                {/* ICON */}
                <div className="relative w-14 h-14 flex items-center justify-center rounded-xl border border-yellow-500/20 bg-yellow-500/[0.06] group-hover:bg-yellow-500/10 group-hover:border-yellow-500/50 transition-all duration-500">

                  <Icon
                    size={23}
                    strokeWidth={1.5}
                    className="text-yellow-500 group-hover:scale-110 transition-transform duration-500"
                  />

                </div>

                {/* NUMBER */}
                <span className="font-serif text-4xl font-bold text-white/[0.08] group-hover:text-yellow-500/30 transition-colors duration-500">
                  {String(index + 1).padStart(2, '0')}
                </span>

              </div>

              {/* CARD CONTENT */}
              <div className="relative z-10 flex-1">

                <h3 className="font-serif text-xl sm:text-[22px] font-semibold text-white mb-4 group-hover:text-yellow-400 transition-colors duration-300">
                  {title}
                </h3>

                <p className="text-white/45 text-[13px] sm:text-sm leading-[1.9] font-light group-hover:text-white/60 transition-colors duration-300">
                  {desc}
                </p>

              </div>

              {/* CARD FOOTER */}
              <div className="relative z-10 flex items-center justify-between mt-8 pt-5 border-t border-white/[0.07]">

                <div className="flex items-center gap-2">

                  <div className="w-5 h-px bg-yellow-500/50 group-hover:w-9 transition-all duration-500" />

                  <span className="text-white/25 text-[9px] uppercase tracking-[0.2em] font-medium group-hover:text-yellow-500/70 transition-colors">
                    Vintana Agency
                  </span>

                </div>

                <ArrowUpRight
                  size={17}
                  className="text-white/20 group-hover:text-yellow-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                />

              </div>

            </article>

          ))}

        </div>

        {/* BOTTOM STATEMENT */}
        <div className="mt-16 lg:mt-20 flex flex-col md:flex-row items-center justify-between gap-6 py-8 border-t border-white/[0.08]">

          <div className="flex items-center gap-4">

            <div className="w-10 h-10 flex items-center justify-center rounded-full border border-yellow-500/20 bg-yellow-500/[0.05]">
              <Network size={18} className="text-yellow-500" />
            </div>

            <div>
              <div className="text-white text-sm font-medium">
                An International Football Network
              </div>

              <div className="text-white/35 text-xs mt-1">
                Connecting talent, clubs and opportunities.
              </div>
            </div>

          </div>

          <div className="text-yellow-500/60 text-[10px] uppercase tracking-[0.25em]">
            Excellence · Opportunity · Development
          </div>

        </div>

      </div>
    </section>
  );
}