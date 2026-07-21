import { Target, Eye, Users, Globe } from 'lucide-react';
import LogoImage from '../assets/images/logo.jpeg';

const pillars = [
  { icon: Eye, title: 'Showcase Talent', desc: 'We give players the platform to demonstrate their abilities to professional clubs and scouts worldwide.' },
  { icon: Target, title: 'Access Clubs', desc: 'Direct connections with professional clubs in Europe and beyond through our established network.' },
  { icon: Users, title: 'Trial & Training', desc: 'Organized trials and professional training camps throughout the season at partner clubs.' },
  { icon: Globe, title: 'International Career', desc: 'Strategic guidance to develop players\' careers across international football markets.' },
];

export default function About() {
  return (
    <section id="about" className="py-28" style={{ background: 'var(--black-2)' }}>
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Left image stack */}
          <div className="flex-shrink-0 relative w-full max-w-sm mx-auto lg:mx-0">
            <div className="relative z-10">
              <img
                src={LogoImage}
                alt="Logo de Vintana Agency"
                className="w-full h-80 object-cover"
                style={{ filter: 'contrast(1.05)' }}
              />
            </div>
            {/* Offset frame */}
            <div className="absolute top-5 left-5 right-5 bottom-5 border border-yellow-500/30 z-0" />
            {/* Bottom badge */}
            <div className="absolute -bottom-6 -right-6 p-4 z-20" style={{ background: 'var(--black-3)', border: '1px solid rgba(201,162,39,0.3)' }}>
              <div className="text-yellow-500 font-serif text-2xl font-bold leading-none">5+</div>
              <div className="text-white/50 text-xs tracking-widest uppercase mt-1">Years Active</div>
            </div>
            {/* Triangle decoration */}
            <div className="absolute -top-6 -left-6 opacity-40">
              <svg width="50" height="50" viewBox="0 0 50 50">
                <polygon points="25,2 48,47 2,47" fill="none" stroke="#C9A227" strokeWidth="1.5"/>
              </svg>
            </div>
          </div>

          {/* Right content */}
          <div className="flex-1">
            {/* Label */}
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-yellow-500" />
              <span className="text-yellow-500 text-xs font-medium tracking-[0.3em] uppercase">Who We Are</span>
            </div>

            <h2 className="section-title mb-6">
              What is <span>Vintana Agency?</span>
            </h2>

            {/* Vision */}
            <div className="mb-5">
              <h3 className="text-yellow-500 text-sm font-semibold tracking-widest uppercase mb-3">Our Vision</h3>
              <p className="text-white/65 leading-relaxed font-light">
                Vintana Agency is an international structure specialized in supporting football players
                and developing professional opportunities. Founded and led from Alcala de Henares, Spain,
                we operate at the intersection of African talent and European professional football.
              </p>
            </div>

            {/* Mission */}
            <div className="mb-10">
              <h3 className="text-yellow-500 text-sm font-semibold tracking-widest uppercase mb-3">Our Mission</h3>
              <p className="text-white/65 leading-relaxed font-light">
                To create real opportunities for talented players by connecting them with clubs, scouts
                and international partners — regardless of their origin. We bridge the gap between
                raw talent and professional recognition, with particular focus on developing
                African football talents within the European football ecosystem.
              </p>
            </div>

            {/* 4 pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {pillars.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 border border-yellow-500/40 flex items-center justify-center mt-0.5">
                    <Icon size={16} className="text-yellow-500" />
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm mb-1">{title}</div>
                    <div className="text-white/45 text-xs leading-relaxed font-light">{desc}</div>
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
