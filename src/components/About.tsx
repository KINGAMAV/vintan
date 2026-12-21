import { Target, Eye, Users, Globe } from 'lucide-react';
import LogoImage from '../assets/images/logo.jpeg';

const pillars = [
  {
    icon: Eye,
    title: 'Showcase Talent',
    desc: 'We give players the platform to demonstrate their abilities to professional clubs and scouts worldwide.'
  },
  {
    icon: Target,
    title: 'Access Clubs',
    desc: 'Direct connections with professional clubs in Europe and beyond through our established network.'
  },
  {
    icon: Users,
    title: 'Trial & Training',
    desc: 'Organized trials and professional training camps throughout the season at partner clubs.'
  },
  {
    icon: Globe,
    title: 'International Career',
    desc: 'Strategic guidance to develop players\' careers across international football markets.'
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-24 lg:py-32"
      style={{ background: 'var(--black-2)' }}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* MAIN CONTENT */}
        <div className="flex flex-col lg:flex-row gap-14 lg:gap-20 items-start">

          {/* LEFT IMAGE */}
          <div className="flex-shrink-0 relative w-full max-w-sm mx-auto lg:mx-0 lg:sticky lg:top-32">

            <div className="image-frame-surface relative z-10 overflow-hidden">
              <img
                src={LogoImage}
                alt="Vintana Agency"
                className="w-full h-auto max-h-[420px] object-contain"
                style={{ filter: 'contrast(1.05)' }}
              />
            </div>

            {/* Offset frame */}
            <div className="absolute top-5 left-5 right-5 bottom-5 border border-yellow-500/30 z-0" />

            {/* Bottom badge */}
            <div
              className="absolute -bottom-6 -right-3 sm:-right-6 p-4 z-20"
              style={{
                background: 'var(--black-3)',
                border: '1px solid rgba(201,162,39,0.3)'
              }}
            >
              <div className="text-yellow-500 font-serif text-2xl font-bold leading-none">
                5+
              </div>
              <div className="text-white/50 text-xs tracking-widest uppercase mt-1">
                Years Active
              </div>
            </div>

            {/* Triangle decoration */}
            <div className="absolute -top-6 -left-6 opacity-40">
              <svg width="50" height="50" viewBox="0 0 50 50">
                <polygon
                  points="25,2 48,47 2,47"
                  fill="none"
                  stroke="#C9A227"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="flex-1 min-w-0">

            {/* SECTION LABEL */}
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-yellow-500" />

              <span className="text-yellow-500 text-xs font-medium tracking-[0.3em] uppercase">
                Who We Are
              </span>
            </div>

            {/* MAIN TITLE */}
            <h2 className="section-title mb-12">
              What is <span>Vintana Agency?</span>
            </h2>

            {/* VISION */}
            <div className="mb-12">

              <div className="flex items-center gap-3 mb-6">
                <Eye size={19} className="text-yellow-500" />

                <h3 className="text-yellow-500 text-sm font-semibold tracking-[0.2em] uppercase">
                  Our Vision
                </h3>
              </div>

              <div className="space-y-5 text-white/65 leading-[1.9] font-light text-sm sm:text-base">

                <p>
                  Vintana Agency is an international football agency specializing in player representation, talent identification and development, as well as the creation of professional opportunities across the global football industry.
                </p>

                <p>
                  With offices in Madrid, Spain, and Abidjan, Côte d’Ivoire, our agency operates through an international network of professional football clubs, academies, scouts and strategic partners across different football markets.
                </p>

                <p>
                  Our vision is to contribute to the growth and development of football by building strong connections between talented players, sporting organizations and key industry stakeholders, while creating new opportunities on a global scale.
                </p>

              </div>
            </div>

            {/* DIVIDER */}
            <div className="w-full h-px bg-white/10 mb-12" />

            {/* MISSION */}
            <div className="mb-14">

              <div className="flex items-center gap-3 mb-6">
                <Target size={19} className="text-yellow-500" />

                <h3 className="text-yellow-500 text-sm font-semibold tracking-[0.2em] uppercase">
                  Our Mission
                </h3>
              </div>

              <div className="space-y-5 text-white/65 leading-[1.9] font-light text-sm sm:text-base">

                <p>
                  Our mission is to identify, support, develop and promote football talent by providing players with access to genuine opportunities for professional growth and career advancement.
                </p>

                <p>
                  Through our international network and knowledge of different football markets, we facilitate connections between players, clubs, academies and strategic sporting partners.
                </p>

                <p>
                  Our activities include player representation and career support, the organization of football trials, talent development programmes, access to club opportunities and international career management.
                </p>

                <p>
                  We are committed to building long-term partnerships with football stakeholders and actively contributing to the development of talent, regardless of age, background or nationality.
                </p>

              </div>

              {/* FINAL STATEMENT */}
              <div
                className="mt-8 pl-5 py-2 border-l-2 border-yellow-500"
              >
                <p className="text-white font-serif italic text-base sm:text-lg leading-relaxed">
                  At Vintana Agency, we believe football has no borders. Our ambition is to connect talent with opportunity and help shape the football careers of tomorrow.
                </p>
              </div>

            </div>

            {/* FOUR PILLARS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 pt-10 border-t border-white/10">

              {pillars.map(({ icon: Icon, title, desc }) => (

                <div key={title} className="flex gap-4">

                  <div className="flex-shrink-0 w-11 h-11 border border-yellow-500/40 flex items-center justify-center">
                    <Icon size={17} className="text-yellow-500" />
                  </div>

                  <div>
                    <div className="text-white font-semibold text-sm mb-2">
                      {title}
                    </div>

                    <div className="text-white/45 text-xs leading-relaxed font-light">
                      {desc}
                    </div>
                  </div>

                </div>

              ))}

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}