import { useState } from 'react';
import { Linkedin, Briefcase, Scale, Calculator, Megaphone, Monitor } from 'lucide-react';
import ImageModal from './ImageModal';
import KakouYao from '../assets/images/our_team/Kakou_Yao_Severin.png';
import KalouaZogbo from '../assets/images/our_team/Kaloua_Zogbo.png';
import EmmanuellaDjedji from '../assets/images/our_team/Emmanuella_Djedji.png';
import DorianeSogou from '../assets/images/our_team/Doriane_Sogou.png';
import Design from '../assets/images/our_team/design.jpeg';

const team = [
  {
    name: 'Kakou Yao Séverin',
    role: 'CEO & Player Agent',
    icon: Briefcase,
    img: KakouYao,
    responsibilities: [
      'Founder and CEO of Vintana Agency',
      'International strategy development',
      'Player representation & career management',
      'Club & partner negotiations',
      'International partnership development',
    ],
  },
  {
    name: 'Kaloua Zogbo Pha',
    role: 'Legal Advisor',
    icon: Scale,
    img: KalouaZogbo,
    responsibilities: [
      'Legal advisor for Vintana Agency',
      'Contract drafting & verification',
      'International agreement support',
      'Player interest protection',
      'Sports regulations compliance',
    ],
  },
  {
    name: 'Emmanuella Djedji',
    role: 'Financial Assistant',
    icon: Calculator,
    img: EmmanuellaDjedji,
    responsibilities: [
      'Administrative & financial support',
      'Payment & invoice monitoring',
      'Financial documentation organization',
      'Financial Director assistance',
      'Budget monitoring & reporting',
    ],
  },
  {
    name: 'Doriane Sogou',
    role: 'Executive Secretary & Communication',
    icon: Megaphone,
    img: DorianeSogou,
    responsibilities: [
      'Appointment & schedule management',
      'Meeting organization & coordination',
      'Administrative support',
      'Communication management',
      'Social media & external comms',
    ],
  },
  {
    name: 'Lukasz Salm',
    role: 'Digital & Social Media Partner',
    icon: Monitor,
    img: Design,
    responsibilities: [
      'Digital communication & social media',
      'International online presence',
      'Digital marketing strategies',
      'Player & agency promotion',
      'Graphic design collaboration',
    ],
  },
];

export default function Team() {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);
  return (
    <section id="team" className="py-28" style={{ background: 'var(--black)' }}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-12 bg-yellow-500 opacity-60" />
            <span className="text-yellow-500 text-xs font-medium tracking-[0.3em] uppercase">The People Behind Vintana</span>
            <div className="h-px w-12 bg-yellow-500 opacity-60" />
          </div>
          <h2 className="section-title mb-4">
            Our <span>Team</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto font-light leading-relaxed text-sm">
            A dedicated team of professionals committed to identifying talent,
            creating opportunities, and delivering results in the world of football.
          </p>
        </div>

        {/* CEO featured */}
        <div className="mb-8 flex flex-col lg:flex-row gap-0 overflow-hidden border border-yellow-500/20 group"
          style={{ background: 'var(--black-3)' }}>
          <div className="image-frame-surface lg:w-80 h-64 sm:h-72 lg:h-auto flex items-center justify-center overflow-hidden cursor-pointer" onClick={() => setSelectedImage({ src: team[0].img, alt: team[0].name })}>
            <img
              src={team[0].img}
              alt={team[0].name}
              className="w-full h-full max-h-[420px] object-contain object-center grayscale group-hover:grayscale-0 transition-all duration-700"
            />
          </div>
          <div className="flex-1 p-8 lg:p-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 border border-yellow-500/40 flex items-center justify-center">
                <Briefcase size={14} className="text-yellow-500" />
              </div>
              <span className="text-yellow-500/70 text-xs tracking-widest uppercase font-medium">Founder</span>
            </div>
            <h3 className="font-serif text-3xl font-bold text-white mb-1 group-hover:text-yellow-400 transition-colors">
              {team[0].name}
            </h3>
            <p className="text-yellow-500/70 text-sm tracking-wider mb-6">{team[0].role}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
              {team[0].responsibilities.map((r) => (
                <div key={r} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-1.5 flex-shrink-0" />
                  <span className="text-white/55 text-xs font-light leading-relaxed">{r}</span>
                </div>
              ))}
            </div>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-yellow-500/60 hover:text-yellow-500 transition-colors text-xs tracking-wider"
            >
              <Linkedin size={14} />
              Severin Kakou Yao
            </a>
          </div>
        </div>

        {/* Rest of team */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.slice(1).map(({ name, role, icon: Icon, img, responsibilities }) => (
            <div key={name} className="card-dark overflow-hidden group">
              <div className="image-frame-surface h-60 sm:h-64 flex items-center justify-center overflow-hidden cursor-pointer" onClick={() => setSelectedImage({ src: img, alt: name })}>
                <img
                  src={img}
                  alt={name}
                  className="w-full h-full object-contain object-center grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="p-5">
                <div className="w-8 h-8 border border-yellow-500/30 flex items-center justify-center mb-3">
                  <Icon size={14} className="text-yellow-500" />
                </div>
                <h4 className="font-serif text-lg font-bold text-white mb-1 group-hover:text-yellow-400 transition-colors leading-tight">
                  {name}
                </h4>
                <p className="text-yellow-500/60 text-xs tracking-wider mb-4">{role}</p>
                <ul className="space-y-1.5">
                  {responsibilities.slice(0, 3).map((r) => (
                    <li key={r} className="flex items-start gap-2">
                      <div className="w-1 h-1 rounded-full bg-yellow-500 mt-1.5 flex-shrink-0" />
                      <span className="text-white/40 text-xs font-light leading-relaxed">{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ImageModal
        isOpen={!!selectedImage}
        src={selectedImage?.src || ''}
        alt={selectedImage?.alt || ''}
        onClose={() => setSelectedImage(null)}
      />
    </section>
  );
}
