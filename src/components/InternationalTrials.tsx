import { Plane, FileCheck, Star, Globe, Users, Calendar } from 'lucide-react';
import FlagIcon, { type FlagCode } from './FlagIcon';

const steps = [
  { icon: Users, step: '01', title: 'Player Evaluation', desc: 'Complete technical and athletic assessment of the player\'s level, position, and career goals.' },
  { icon: Globe, step: '02', title: 'Club Matching', desc: 'Identification of suitable partner clubs based on the player\'s profile, level, and target country.' },
  { icon: FileCheck, step: '03', title: 'Visa & Admin', desc: 'Full administrative support including visa application process with our expert team — over 20 successful visas obtained.' },
  { icon: Plane, step: '04', title: 'Travel & Logistics', desc: 'Organization of travel, accommodation, and local logistics for the player\'s stay during the trial period.' },
  { icon: Calendar, step: '05', title: 'Trial Period', desc: 'Supervised participation in club training sessions and matches in front of coaches and scouts.' },
  { icon: Star, step: '06', title: 'Follow-up', desc: 'Post-trial support, negotiation of contracts, and continued career management regardless of outcome.' },
];

const origins: { country: string; code: FlagCode; count: string }[] = [
  { country: "Ivory Coast", code: "CI", count: "8+" },
  { country: "South Africa", code: "ZA", count: "3+" },
  { country: "France", code: "FR", count: "2+" },
  { country: "Other Africa", code: "AFRICA", count: "5+" },
  { country: "Americas", code: "AMERICAS", count: "2+" },
];

export default function InternationalTrials() {
  return (
    <section id="trials" className="py-28 relative overflow-hidden" style={{ background: 'var(--black-2)' }}>
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5">
        <img
          src="https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-12 bg-yellow-500 opacity-60" />
            <span className="text-yellow-500 text-xs font-medium tracking-[0.3em] uppercase">International Program</span>
            <div className="h-px w-12 bg-yellow-500 opacity-60" />
          </div>
          <h2 className="section-title mb-4">
            International Trials <span>Program</span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto font-light leading-relaxed text-sm">
            Our flagship paid international trials program gives talented players from Africa and around
            the world a genuine opportunity to be seen by professional clubs in Europe. With nearly
            <strong className="text-yellow-500"> 20 successful visas</strong> obtained and players from Ivory Coast,
            South Africa and beyond, our track record speaks for itself.
          </p>
        </div>

        {/* MY CHANCE program */}
        <div className="mb-16 p-8 md:p-10 border border-yellow-500/20" style={{ background: 'linear-gradient(135deg, rgba(201,162,39,0.08), rgba(201,162,39,0.02))' }}>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-10 bg-yellow-500/60" />
            <h3 className="font-serif text-2xl text-white">MY CHANCE</h3>
            <div className="h-px w-10 bg-yellow-500/60" />
          </div>

          <p className="text-white/70 text-sm leading-relaxed mb-4">
            MY CHANCE is a program exclusively dedicated to amateur football players seeking a real opportunity to showcase their talent in the professional football world.
          </p>
          <p className="text-white/70 text-sm leading-relaxed mb-4">
            Developed by our team in partnership with more than 20 clubs across Europe and the Middle East, the program offers amateur players the opportunity to participate in professional trials lasting from one to four weeks. Our partner clubs are located in Spain, Portugal, Italy, France, the United Arab Emirates, and several other countries.
          </p>
          <p className="text-white/70 text-sm leading-relaxed mb-4">
            The mission of MY CHANCE is to provide talented amateur players with a genuine pathway to professional football. During their trial period, players train in a professional environment, work alongside high-level teams, and gain valuable exposure in front of club officials, coaches, and international scouts.
          </p>
          <p className="text-white/70 text-sm leading-relaxed mb-4">
            The program is exclusively reserved for amateur players and operates on a paid basis. Regardless of a player’s level, age, or background, MY CHANCE offers everyone the opportunity to prove themselves in a professional setting and maximize their chances of being discovered.
          </p>
          <p className="text-white/70 text-sm leading-relaxed mb-4">
            For nearly a year, we have been actively developing this project across Africa. To date, more than 20 players from countries including Côte d’Ivoire, South Africa, Rwanda, Cameroon, Togo, Morocco, and several others have successfully attended trials with our partner clubs in Spain, Italy, Portugal, and the United Arab Emirates.
          </p>
          <p className="text-white/70 text-sm leading-relaxed">
            Beyond organizing football trials, MY CHANCE provides comprehensive administrative support throughout the entire process. Our agency assists players with visa applications, travel documentation, and all necessary administrative procedures. Thanks to our expertise and personalized guidance, we have achieved a visa approval rate of up to 95%, particularly for Schengen countries. Our mission is simple: to give every ambitious amateur player a genuine chance to pursue a professional football career.
          </p>
        </div>

        {/* Stats banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {[
            { num: '20+', label: 'Successful Visas' },
            { num: '10+', label: 'Countries Reached' },
            { num: '15+', label: 'Partner Clubs' },
            { num: '100%', label: 'Admin Support' },
          ].map(({ num, label }) => (
            <div key={label} className="text-center p-6 border border-yellow-500/15" style={{ background: 'var(--black-3)' }}>
              <div className="stat-number text-5xl">{num}</div>
              <div className="text-white/40 text-xs tracking-widest uppercase mt-2 font-light">{label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left - Process */}
          <div>
            <h3 className="font-serif text-2xl text-white mb-8">
              How It <span className="text-yellow-500">Works</span>
            </h3>
            <div className="space-y-6">
              {steps.map(({ icon: Icon, step, title, desc }) => (
                <div key={step} className="flex gap-5 group">
                  {/* Step number & connector */}
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div className="w-10 h-10 border border-yellow-500/40 flex items-center justify-center group-hover:bg-yellow-500/10 transition-colors">
                      <Icon size={16} className="text-yellow-500" />
                    </div>
                    <div className="w-px flex-1 bg-yellow-500/15 mt-2" />
                  </div>
                  {/* Content */}
                  <div className="pb-6">
                    <div className="text-yellow-500/40 text-xs font-bold tracking-widest mb-1">STEP {step}</div>
                    <div className="text-white font-semibold text-sm mb-2 group-hover:text-yellow-400 transition-colors">{title}</div>
                    <div className="text-white/45 text-xs leading-relaxed font-light">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - What's included + Origins */}
          <div className="space-y-8">
            {/* What's included */}
            <div className="p-8 border border-yellow-500/20" style={{ background: 'var(--black-3)' }}>
              <h3 className="font-serif text-xl text-white mb-6">
                What's <span className="text-yellow-500">Included</span>
              </h3>
              <ul className="space-y-4">
                {[
                  'Full visa application support & documentation',
                  'Club selection & negotiation on your behalf',
                  'Accommodation during trial period',
                  'Transport from airport to club',
                  'Professional video profile for clubs',
                  'Post-trial career guidance & follow-up',
                  'Legal contract review & player protection',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-2 flex-shrink-0" />
                    <span className="text-white/60 text-sm font-light leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Player origins */}
            <div className="p-8 border border-yellow-500/20" style={{ background: 'var(--black-3)' }}>
              <h3 className="font-serif text-xl text-white mb-6">
                Players <span className="text-yellow-500">We've Helped</span>
              </h3>
              <div className="space-y-3">
                {origins.map(({ country, code, count }) => (
                  <div key={country} className="flex items-center justify-between py-2 border-b border-yellow-500/10 last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-6 flex items-center justify-center">
                        <FlagIcon code={code} className="w-6 h-[17px]" iconSize={18} />
                      </div>
                      <span className="text-white/70 text-sm font-light">{country}</span>
                    </div>
                    <span className="text-yellow-500 font-bold font-serif">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="p-8 border border-yellow-500/30" style={{ background: 'rgba(201,162,39,0.05)' }}>
              <h4 className="font-serif text-lg text-white mb-3">Ready for Your Trial?</h4>
              <p className="text-white/50 text-sm font-light leading-relaxed mb-5">
                Contact us today to learn about our international trials program and whether your
                profile matches our current club partnerships.
              </p>
              <a href="#contact" className="gold-btn inline-block">
                Apply Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
