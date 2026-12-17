import { ArrowDown, ArrowUpRight, Globe2 } from 'lucide-react';
import NetworkImage from '../assets/images/our_team/design.jpeg';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#080808]"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Football stadium"
          className="w-full h-full object-cover object-center opacity-40"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/90 to-[#080808]/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/40" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-28 right-10 hidden lg:block opacity-20">
        <svg width="220" height="220" viewBox="0 0 200 200" fill="none">
          <polygon
            points="100,10 190,190 10,190"
            stroke="#C9A227"
            strokeWidth="1.5"
          />
          <polygon
            points="100,30 175,175 25,175"
            stroke="#C9A227"
            strokeWidth="0.5"
          />
        </svg>
      </div>

      {/* Grid decoration */}
      <div className="absolute right-0 top-0 h-full w-1/2 hidden lg:flex justify-between opacity-[0.04] pointer-events-none">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-full border-r border-yellow-400" />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-32 pb-28 lg:py-36">

        <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-20">

          {/* Left content */}
          <div className="flex-1 w-full max-w-3xl">

            {/* Location */}
            <div className="flex items-center gap-3 mb-8">
              <span className="h-px w-10 bg-[#C9A227]" />

              <span className="text-[#D8B84E] text-[10px] sm:text-xs font-semibold tracking-[0.25em] uppercase">
                Based in Alcala de Henares, Spain
              </span>
            </div>

            {/* Heading */}
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight text-white mb-7">
              <span className="block">VINTANA</span>

              <span className="block gradient-gold">
                AGENCY<span className="text-[#C9A227]">.</span>
              </span>
            </h1>

            {/* Tagline */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-8">
              <span className="text-[#D8B84E] text-xs sm:text-sm tracking-[0.15em] uppercase">
                Talent
              </span>

              <span className="text-[#C9A227]">•</span>

              <span className="text-[#D8B84E] text-xs sm:text-sm tracking-[0.15em] uppercase">
                Opportunities
              </span>

              <span className="text-[#C9A227]">•</span>

              <span className="text-[#D8B84E] text-xs sm:text-sm tracking-[0.15em] uppercase">
                International Network
              </span>
            </div>

            {/* Description */}
            <p className="text-white/65 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mb-9 font-light">
              Opportunities for football players, investors and sports professionals.
              Vintana Agency supports football talents and develops international
              opportunities in the world of football.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a
                href="#players"
                className="gold-btn inline-flex items-center justify-center gap-3 group"
              >
                Our Players
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="#trials"
                className="outline-btn inline-flex items-center justify-center gap-3 group"
              >
                International Trials
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </div>

            {/* Mobile image */}
            <div className="relative mt-12 lg:hidden">
              <div className="absolute -inset-2 border border-[#C9A227]/20" />

              <div className="relative h-64 sm:h-80 overflow-hidden">
                <img
                  src={NetworkImage}
                  alt="Vintana Agency international network"
                  className="w-full h-full object-cover"
                  style={{ filter: 'grayscale(20%) contrast(1.1)' }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex items-center gap-2 text-[#D8B84E] text-[10px] tracking-[0.2em] uppercase mb-2">
                    <Globe2 size={14} />
                    International Network
                  </div>

                  <p className="text-white font-serif text-xl font-semibold">
                    Europe • Africa • Americas
                  </p>
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="mt-12 sm:mt-16 grid grid-cols-3 gap-3 sm:gap-8 max-w-xl">

              {/* Visas */}
              <div>
                <div className="stat-number text-2xl sm:text-4xl">
                  20+
                </div>

                <div className="text-white/40 text-[9px] sm:text-[10px] tracking-wider uppercase mt-2 leading-relaxed">
                  Visas Obtained
                </div>
              </div>

              {/* Players */}
              <div className="border-l border-[#C9A227]/25 pl-3 sm:pl-8">
                <div className="stat-number text-2xl sm:text-4xl">
                  7+
                </div>

                <div className="text-white/40 text-[9px] sm:text-[10px] tracking-wider uppercase mt-2 leading-relaxed">
                  Players Signed
                </div>
              </div>

              {/* Partners */}
              <div className="border-l border-[#C9A227]/25 pl-3 sm:pl-8">
                <div className="stat-number text-2xl sm:text-4xl">
                  15+
                </div>

                <div className="text-white/40 text-[9px] sm:text-[10px] tracking-wider uppercase mt-2 leading-relaxed">
                  Club Partners
                </div>
              </div>

            </div>
          </div>

          {/* Right image - Desktop */}
          <div className="hidden lg:block flex-shrink-0">
            <div className="relative w-[310px] xl:w-[370px]">

              {/* Gold frames */}
              <div className="absolute -inset-3 border border-[#C9A227]/30" />
              <div className="absolute -inset-6 border border-[#C9A227]/10" />

              {/* Image */}
              <div className="relative h-[470px] overflow-hidden">
                <img
                  src={NetworkImage}
                  alt="Vintana Agency international network"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  style={{ filter: 'grayscale(20%) contrast(1.1)' }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-7">
                  <div className="flex items-center gap-2 text-[#D8B84E] text-xs tracking-[0.2em] uppercase mb-3">
                    <Globe2 size={15} />
                    International Network
                  </div>

                  <p className="text-white font-serif text-2xl font-semibold">
                    Europe • Africa • Americas
                  </p>

                  <div className="h-px w-12 bg-[#C9A227] mt-5" />
                </div>
              </div>

              {/* Floating label */}
              <div className="absolute -bottom-5 -left-8 bg-[#111111] border border-[#C9A227]/30 px-5 py-4 shadow-2xl">
                <div className="text-[#C9A227] text-[10px] tracking-[0.2em] uppercase mb-1">
                  Beyond Borders
                </div>

                <div className="text-white text-sm font-medium">
                  Connecting Football Talent
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#players"
        aria-label="Scroll to players section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity"
      >
        <span className="text-white/40 text-[9px] tracking-[0.25em] uppercase">
          Scroll
        </span>

        <ArrowDown size={17} className="text-[#C9A227] animate-bounce" />
      </a>

    </section>
  );
}