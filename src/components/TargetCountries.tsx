const mainMarkets = [
  { flag: '🇫🇷', name: 'France' },
  { flag: '🇪🇸', name: 'Spain' },
  { flag: '🇵🇹', name: 'Portugal' },
  { flag: '🇩🇪', name: 'Germany' },
  { flag: '🇮🇹', name: 'Italy' },
  { flag: '🇳🇱', name: 'Netherlands' },
  { flag: '🇧🇪', name: 'Belgium' },
  { flag: '🇨🇭', name: 'Switzerland' },
  { flag: '🇦🇹', name: 'Austria' },
];

const otherMarkets = [
  { flag: '🇬🇧', name: 'United Kingdom' },
  { flag: '🇹🇷', name: 'Turkey' },
  { flag: '🇺🇸', name: 'United States' },
  { flag: '🇨🇦', name: 'Canada' },
  { flag: '🇦🇪', name: 'UAE (Dubai)' },
  { flag: '🇦🇱', name: 'Albania' },
];

export default function TargetCountries() {
  return (
    <section id="countries" className="py-28 relative" style={{ background: 'var(--black-2)' }}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-12 bg-yellow-500 opacity-60" />
            <span className="text-yellow-500 text-xs font-medium tracking-[0.3em] uppercase">Global Reach</span>
            <div className="h-px w-12 bg-yellow-500 opacity-60" />
          </div>
          <h2 className="section-title mb-4">
            Target Countries <span>& Markets</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto font-light leading-relaxed text-sm">
            Vintana Agency collaborates with clubs and academies internationally,
            covering all major Schengen countries and key global football markets.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Schengen / Main */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px flex-1 bg-yellow-500/20" />
              <h3 className="text-white font-semibold text-sm tracking-widest uppercase whitespace-nowrap">
                Schengen Zone — Main Markets
              </h3>
              <div className="h-px flex-1 bg-yellow-500/20" />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {mainMarkets.map(({ flag, name }) => (
                <div
                  key={name}
                  className="flex flex-col items-center gap-2 p-4 border border-yellow-500/10 group hover:border-yellow-500/40 transition-all duration-300 hover:bg-yellow-500/5"
                >
                  <span className="text-3xl">{flag}</span>
                  <span className="text-white/60 text-xs font-medium tracking-wider group-hover:text-yellow-400 transition-colors">{name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Other markets */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px flex-1 bg-yellow-500/20" />
              <h3 className="text-white font-semibold text-sm tracking-widest uppercase whitespace-nowrap">
                Other Important Markets
              </h3>
              <div className="h-px flex-1 bg-yellow-500/20" />
            </div>
            <div className="grid grid-cols-3 gap-3 mb-8">
              {otherMarkets.map(({ flag, name }) => (
                <div
                  key={name}
                  className="flex flex-col items-center gap-2 p-4 border border-yellow-500/10 group hover:border-yellow-500/40 transition-all duration-300 hover:bg-yellow-500/5"
                >
                  <span className="text-3xl">{flag}</span>
                  <span className="text-white/60 text-xs font-medium tracking-wider text-center group-hover:text-yellow-400 transition-colors">{name}</span>
                </div>
              ))}
            </div>

            {/* Note */}
            <div className="p-6 border border-yellow-500/20 mt-4" style={{ background: 'var(--black-3)' }}>
              <p className="text-white/50 text-sm leading-relaxed font-light">
                These countries provide strong opportunities for football players across all levels.
                Our network creates bridges between African talent and European professional football,
                ensuring players are matched to the right markets for their profile and ambitions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
