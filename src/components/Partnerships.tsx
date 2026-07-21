import { useState } from 'react';
import { Handshake, Award, Shield } from 'lucide-react';
import ImageModal from './ImageModal';
import Partner1 from '../assets/images/partnership/WhatsApp Image 2026-06-26 at 10.47.58 (1).jpeg';
import Partner2 from '../assets/images/partnership/WhatsApp Image 2026-06-26 at 10.47.58.jpeg';
import Partner3 from '../assets/images/partnership/WhatsApp Image 2026-06-26 at 10.47.59 (10).jpeg';
import Partner4 from '../assets/images/partnership/WhatsApp Image 2026-06-26 at 10.47.59 (12).jpeg';
import Partner5 from '../assets/images/partnership/WhatsApp Image 2026-06-26 at 10.47.59 (6).jpeg';
import PartnerPsg from '../assets/images/partnership/WhatsApp Image 2026-06-26 at 10.47.59 (7).jpeg';

const partnerClubs = [
  { name: 'UD Sanse', country: 'Spain', league: '3ª RFEF', desc: 'Partenariat sportif centré sur l’identification de talents, les stages et les opportunités d’essai en Espagne.', img: Partner1 },
  { name: 'Palencia CF', country: 'Spain', league: '3ª RFEF', desc: 'Collaboration dédiée au suivi technique, à la préparation des joueurs et à l’accès à des essais compétitifs.', img: Partner2 },
  { name: 'Valladolid Liga', country: 'Spain', league: '3ª RFEF', desc: 'Partenariat orienté développement avec un accompagnement pour la progression des profils jeunes.', img: Partner3 },
  { name: 'Getafe Football', country: 'Spain', league: 'Liga San Roque Football 3ª RFEF', desc: 'Alliance stratégique pour la mise en relation des joueurs, les stages et les opportunités de placement.', img: Partner4 },
  { name: 'SAN Roque Football 3RFEF', country: 'Spain', league: '3ª RFEF', desc: 'Partenariat footballistique axé sur l’évaluation des talents et l’accès à des parcours professionnels.', img: Partner5 },
  { name: 'PSG Partnership', country: 'France', league: 'Ligue 1 Network', desc: 'Partenariat avec le réseau PSG pour la découverte de talents et l’ouverture vers des opportunités européennes.', img: PartnerPsg },
];

const partnerTypes = [
  { icon: Shield, label: 'Professional Clubs', desc: 'Direct partnerships with licensed professional clubs across Europe.' },
  { icon: Award, label: 'Football Academies', desc: 'Collaboration with development academies to place young talents early in their careers.' },
  { icon: Handshake, label: 'Scouts & Agents', desc: 'Network of scouts, agents, and sports professionals for talent identification.' },
];

export default function Partnerships() {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);
  
  return (
    <section id="partnerships" className="py-28" style={{ background: 'var(--black)' }}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-12 bg-yellow-500 opacity-60" />
            <span className="text-yellow-500 text-xs font-medium tracking-[0.3em] uppercase">Club Network</span>
            <div className="h-px w-12 bg-yellow-500 opacity-60" />
          </div>
          <h2 className="section-title mb-4">
            Our Club <span>Partnerships</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto font-light leading-relaxed text-sm">
            Quelques-uns de nos partenariats en club — a selection of our active club collaborations
            across Europe, built on trust, professionalism, and mutual benefit.
          </p>
        </div>

        {/* Partner type pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          {partnerTypes.map(({ icon: Icon, label, desc }) => (
            <div key={label} className="flex flex-col items-center text-center p-6 border border-yellow-500/15 group hover:border-yellow-500/40 transition-colors">
              <div className="w-12 h-12 border border-yellow-500/40 flex items-center justify-center mb-4 group-hover:bg-yellow-500/10 transition-colors">
                <Icon size={20} className="text-yellow-500" />
              </div>
              <div className="text-white font-semibold text-sm mb-2">{label}</div>
              <div className="text-white/40 text-xs leading-relaxed font-light">{desc}</div>
            </div>
          ))}
        </div>

        {/* Club grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {partnerClubs.map((club) => (
            <div key={club.name} className="card-dark overflow-hidden group relative">
              {/* Image */}
              <div className="relative h-48 overflow-hidden cursor-pointer" onClick={() => setSelectedImage({ src: club.img, alt: club.name })}>
                <img
                  src={club.img}
                  alt={club.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8) 30%, transparent)' }} />
              </div>

              <div className="p-6">
                {/* Gold accent bar */}
                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-white group-hover:text-yellow-400 transition-colors">
                      {club.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-white/50 text-xs">{club.country}</span>
                      <span className="text-yellow-500/40">•</span>
                      <span className="text-yellow-500/70 text-xs">{club.league}</span>
                    </div>
                  </div>
                  <div className="w-8 h-8 border border-yellow-500/20 flex items-center justify-center flex-shrink-0">
                    <Shield size={14} className="text-yellow-500/50" />
                  </div>
                </div>

                <p className="text-white/45 text-sm leading-relaxed font-light">{club.desc}</p>

                <div className="mt-4 inline-flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
                  <span className="text-yellow-500/70 text-xs font-medium tracking-wider">Active Partner</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Full network note */}
        <div className="mt-12 text-center p-8 border border-yellow-500/10" style={{ background: 'var(--black-3)' }}>
          <p className="text-white/40 text-sm font-light max-w-2xl mx-auto leading-relaxed">
            Grâce à leur entreprise, plus de 20 joueurs ayant quitté l’Afrique ont déjà été mis à l’essai
            sur le sol européen, et plus de 30 joueurs ont bénéficié d’une vraie opportunité d’essai.
            Notre réseau s’étend désormais sur plusieurs clubs, académies et structures sportives à travers l’Europe.
          </p>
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
