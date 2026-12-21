import { Globe2, ArrowUpRight, MapPin } from 'lucide-react';
import FlagIcon, { type FlagCode } from './FlagIcon';

const mainMarkets: { code: FlagCode; name: string }[] = [
  { code: 'FR', name: 'France' },
  { code: 'ES', name: 'Spain' },
  { code: 'PT', name: 'Portugal' },
  { code: 'DE', name: 'Germany' },
  { code: 'IT', name: 'Italy' },
  { code: 'NL', name: 'Netherlands' },
  { code: 'BE', name: 'Belgium' },
  { code: 'CH', name: 'Switzerland' },
  { code: 'AT', name: 'Austria' },
];

const otherMarkets: { code: FlagCode; name: string }[] = [
  { code: 'GB', name: 'United Kingdom' },
  { code: 'TR', name: 'Turkey' },
  { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' },
  { code: 'AE', name: 'UAE (Dubai)' },
  { code: 'AL', name: 'Albania' },
];

function CountryCard({
  code,
  name,
}: {
  code: FlagCode;
  name: string;
}) {
  return (
    <div
      className="country-panel-surface group relative flex items-center gap-3 min-h-[76px] p-3 sm:p-4 rounded-xl border border-white/[0.07] hover:border-yellow-500/40 hover:bg-yellow-500/[0.04] hover:-translate-y-1 transition-all duration-300"
    >
      <div className="image-frame-surface flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-lg border border-white/5 flex-shrink-0">
        <FlagIcon code={code} className="w-7 h-5" />
      </div>

      <div className="min-w-0">
        <div className="text-white/65 text-xs sm:text-sm font-medium group-hover:text-yellow-400 transition-colors duration-300">
          {name}
        </div>

        <div className="w-0 group-hover:w-7 h-px bg-yellow-500 mt-2 transition-all duration-300" />
      </div>
    </div>
  );
}

export default function TargetCountries() {
  return (
    <section
      id="countries"
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: 'var(--black-2)' }}
    >

      {/* BACKGROUND DECORATION */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/[0.035] blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* SECTION HEADER */}
        <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-20">

          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-10 bg-yellow-500/50" />

            <span className="text-yellow-500 text-[10px] sm:text-xs font-semibold tracking-[0.3em] uppercase">
              Global Reach
            </span>

            <div className="h-px w-10 bg-yellow-500/50" />
          </div>

          <h2 className="section-title mb-6">
            Target Countries <span>& Markets</span>
          </h2>

          <p className="text-white/50 max-w-2xl mx-auto font-light leading-[1.9] text-sm sm:text-base">
            Vintana Agency collaborates with clubs and academies internationally,
            covering all major Schengen countries and key global football markets.
          </p>

          {/* MARKET COUNTERS */}
          <div className="flex flex-wrap justify-center gap-4 mt-10">

            <div className="flex items-center gap-3 px-5 py-3 rounded-xl border border-yellow-500/20 bg-yellow-500/[0.04]">
              <span className="text-yellow-400 font-serif text-2xl font-bold">
                09
              </span>

              <div className="text-left">
                <div className="text-white text-[10px] font-semibold uppercase tracking-wider">
                  Main
                </div>

                <div className="text-white/40 text-[10px]">
                  Markets
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/10 bg-white/[0.02]">
              <span className="text-white font-serif text-2xl font-bold">
                06
              </span>

              <div className="text-left">
                <div className="text-white text-[10px] font-semibold uppercase tracking-wider">
                  Additional
                </div>

                <div className="text-white/40 text-[10px]">
                  Markets
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* COUNTRIES GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">

          {/* MAIN MARKETS */}
          <div className="relative p-5 sm:p-8 rounded-2xl border border-yellow-500/20 bg-gradient-to-br from-yellow-500/[0.045] to-transparent">

            <div className="flex items-center gap-4 mb-8">

              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-yellow-500/10 border border-yellow-500/20">
                <Globe2 size={21} className="text-yellow-500" />
              </div>

              <div className="flex-1">
                <div className="text-white font-semibold text-sm sm:text-base">
                  Schengen Zone
                </div>

                <div className="text-yellow-500/60 text-[10px] uppercase tracking-[0.2em] mt-1">
                  Main Markets
                </div>
              </div>

              <span className="text-white/30 font-serif text-2xl">
                01
              </span>

            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {mainMarkets.map((country) => (
                <CountryCard
                  key={country.name}
                  code={country.code}
                  name={country.name}
                />
              ))}
            </div>

          </div>

          {/* OTHER MARKETS */}
          <div className="relative p-5 sm:p-8 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.025] to-transparent">

            <div className="flex items-center gap-4 mb-8">

              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/[0.04] border border-white/10">
                <MapPin size={21} className="text-yellow-500" />
              </div>

              <div className="flex-1">
                <div className="text-white font-semibold text-sm sm:text-base">
                  International Markets
                </div>

                <div className="text-white/40 text-[10px] uppercase tracking-[0.2em] mt-1">
                  Other Important Markets
                </div>
              </div>

              <span className="text-white/30 font-serif text-2xl">
                02
              </span>

            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {otherMarkets.map((country) => (
                <CountryCard
                  key={country.name}
                  code={country.code}
                  name={country.name}
                />
              ))}
            </div>

            {/* INFORMATION CARD */}
            <div className="country-info-surface relative mt-7 p-5 sm:p-6 rounded-xl border border-yellow-500/20">

              <div className="flex items-center gap-3 mb-3">
                <Globe2 size={17} className="text-yellow-500" />

                <span className="text-yellow-500 text-[10px] uppercase tracking-[0.2em] font-semibold">
                  International Opportunities
                </span>
              </div>

              <p className="text-white/50 text-xs sm:text-sm leading-[1.9] font-light">
                These countries provide strong opportunities for football players across all levels.
                Our network creates bridges between African talent and European professional football,
                ensuring players are matched to the right markets for their profile and ambitions.
              </p>

              <ArrowUpRight
                size={18}
                className="absolute top-5 right-5 text-yellow-500/30"
              />

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}