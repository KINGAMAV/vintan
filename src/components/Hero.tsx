import NetworkImage from '../assets/images/our_team/design.jpeg';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Football stadium"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(8,8,8,0.97) 45%, rgba(8,8,8,0.5) 100%)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(8,8,8,1) 0%, transparent 30%)' }} />
      </div>

      {/* Decorative gold triangle top-right */}
      <div className="absolute top-32 right-12 hidden lg:block opacity-20">
        <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
          <polygon points="100,10 190,190 10,190" stroke="#C9A227" strokeWidth="1.5" fill="none"/>
          <polygon points="100,30 175,175 25,175" stroke="#C9A227" strokeWidth="0.5" fill="none" opacity="0.5"/>
        </svg>
      </div>

      {/* Grid lines decoration */}
      <div className="absolute top-0 right-0 bottom-0 w-1/2 hidden lg:block opacity-5">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="absolute top-0 bottom-0 border-r border-yellow-400"
            style={{ left: `${i * 14.28}%` }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 flex flex-col lg:flex-row items-center gap-16">
        {/* Left content */}
        <div className="flex-1 max-w-2xl">
          {/* Tag */}
          <div className="inline-flex items-center gap-3 mb-8">
            <div className="h-px w-12 bg-yellow-500" />
            <span className="text-yellow-500 text-xs font-medium tracking-[0.3em] uppercase">
              Based in Alcala de Henares, Spain
            </span>
          </div>

          {/* Main heading */}
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-none mb-6 text-white">
            <span className="block">VINTANA</span>
            <span className="block gradient-gold">AGENCY</span>
          </h1>

          {/* Tagline */}
          <div className="flex items-center gap-3 mb-8">
            <span className="text-yellow-500/80 text-sm md:text-base tracking-[0.2em] font-light">Talent</span>
            <span className="text-yellow-500 text-lg">•</span>
            <span className="text-yellow-500/80 text-sm md:text-base tracking-[0.2em] font-light">Opportunities</span>
            <span className="text-yellow-500 text-lg">•</span>
            <span className="text-yellow-500/80 text-sm md:text-base tracking-[0.2em] font-light">International Network</span>
          </div>

          {/* Description */}
          <p className="text-white/60 text-base leading-relaxed mb-10 max-w-xl font-light">
            Opportunities for football players, investors and sports professionals.
            Vintana Agency supports football talents and develops international
            opportunities in the world of football.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4">
            <a href="#players" className="gold-btn">
              Our Players
            </a>
            <a href="#trials" className="outline-btn">
              International Trials
            </a>
          </div>

          {/* Stats row */}
          <div className="mt-14 flex flex-wrap gap-10">
            <div>
              <div className="stat-number">20+</div>
              <div className="text-white/40 text-xs tracking-widest uppercase mt-1">Visas Obtained</div>
            </div>
            <div className="border-l border-yellow-700/30 pl-10">
              <div className="stat-number">7+</div>
              <div className="text-white/40 text-xs tracking-widest uppercase mt-1">Players Signed</div>
            </div>
            <div className="border-l border-yellow-700/30 pl-10">
              <div className="stat-number">15+</div>
              <div className="text-white/40 text-xs tracking-widest uppercase mt-1">Club Partners</div>
            </div>
          </div>
        </div>

        {/* Right - floating card */}
        <div className="hidden lg:block flex-shrink-0">
          <div className="relative w-72">
            {/* Gold frame */}
            <div className="absolute -inset-3 border border-yellow-500/20 pointer-events-none" />
            <div className="absolute -inset-6 border border-yellow-500/10 pointer-events-none" />

            <img
              src={NetworkImage}
              alt="International network"
              className="w-full h-96 object-cover grayscale"
              style={{ filter: 'grayscale(30%) contrast(1.1)' }}
            />

            {/* Overlay card */}
            <div className="absolute bottom-0 left-0 right-0 p-5" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.95) 80%, transparent)' }}>
              <div className="text-yellow-500 text-xs tracking-widest uppercase font-medium mb-1">International Network</div>
              <div className="text-white font-serif text-lg font-semibold">Europe • Africa • Americas</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-yellow-500 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
