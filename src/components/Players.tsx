import { useState } from 'react';
import { CheckCircle, Activity, ChevronRight } from 'lucide-react';
import ImageModal from './ImageModal';
import FlagIcon, { type FlagCode } from './FlagIcon';

// ==========================================
// PHOTOGRAPHIES DES JOUEURS SIGNÉS
// ==========================================

import TafeKubo from '../assets/images/signed_players/Tafe_Kubo.jpeg';
import TonySamuel from '../assets/images/signed_players/Tony_samuel_Kakou.jpeg';
import ChristKangah from '../assets/images/signed_players/Christ_Kangah.jpeg';
import YohouAxel from '../assets/images/signed_players/Yohou_Axel.jpeg';
import NoeMoiseAtto from '../assets/images/signed_players/Noé-moise_Atto.jpeg';
import MomoOuattara from '../assets/images/signed_players/Momo_Ouattara.jpeg';
import StefenBosso from '../assets/images/signed_players/Stefen_Bosso.jpeg';
import IvanMonin from '../assets/images/signed_players/ivan.jpeg';
import Israel from '../assets/images/signed_players/israel.jpeg';

// Ajouter ici les imports des nouveaux joueurs signés


// ==========================================
// PHOTOGRAPHIES DES JOUEURS EN FORMATION
// ==========================================

import Training1 from '../assets/images/in_training/WhatsApp Image 2026-06-26 at 10.47.57.jpeg';
import Training2 from '../assets/images/in_training/WhatsApp Image 2026-06-26 at 10.47.59 (3).jpeg';
import Training3 from '../assets/images/in_training/WhatsApp Image 2026-06-26 at 10.47.59 (5).jpeg';
import Training4 from '../assets/images/in_training/WhatsApp Image 2026-06-26 at 10.47.59 (8).jpeg';
import Training5 from '../assets/images/in_training/WhatsApp Image 2026-06-26 at 10.47.59 (11).jpeg';
import Training6 from '../assets/images/in_training/WhatsApp Image 2026-06-26 at 10.53.58 (1).jpeg';  
import Training7 from '../assets/images/in_training/WhatsApp Image 2026-06-26 at 10.53.58.jpeg';

import Training8 from '../assets/images/in_training/WhatsApp Image 2026-12-10 at 20.36.07.jpeg';
import Training9 from '../assets/images/in_training/WhatsApp Image 2026-12-10 at 20.44.33.jpeg';
import Training10 from '../assets/images/in_training/WhatsApp Image 2026-12-10 at 20.51.36.jpeg';
import Training11 from '../assets/images/in_training/WhatsApp Image 2026-12-10 at 20.52.59.jpeg';
import Training12 from '../assets/images/in_training/WhatsApp Image 2026-12-10 at 21.03.22.jpeg';
import Training13 from '../assets/images/in_training/WhatsApp Image 2026-12-10 at 20.54.54.jpeg';


type Category = 'signed' | 'training';


// ==========================================
// JOUEURS SIGNÉS
// ==========================================

const signedPlayers: {
  name: string;
  detail: string;
  club: string;
  country: FlagCode;
  img: string | null;
}[] = [
  {
    name: 'Tafe Kubo',
    detail: '16-year-old right winger — signed to Fuenlabrada CF via Vintana Agency. One of our youngest success stories, discovered and placed into a competitive Spanish third division environment.',
    club: 'Fuenlabrada CF — Spain',
    country: 'ES',
    img: TafeKubo,
  },
  {
    name: 'Tony Samuel Kakou',
    detail: 'Discovered in the Cocody suburbs by Vintana Agency. Successfully joined the Frosinone Academy in Italy, affiliate of the Serie B club.',
    club: 'Frosinone Calcio Academy — Italy',
    country: 'IT',
    img: TonySamuel,
  },
  {
    name: 'Christ Kangah',
    detail: '19-year-old French player followed by Vintana Agency, with trials at Alverca (Portugal) and Palencia (Spain). Now a professional footballer in Albania.',
    club: 'Professional Club — Albania',
    country: 'AL',
    img: ChristKangah,
  },
  {
    name: 'Noe-Moise Atto',
    detail: ' French- Canadian football player who previously developed his  football career in spain, with experience in the European football environment. vintana Agency continues to support his development and professional progression through its international network and strategic patnerships.',
    club: 'Development Program — Europe',
    country: 'WORLD',
    img: NoeMoiseAtto,
  },
  {
    name: 'Momo Ouattara',
    detail: '24-year-old currently active in the Spanish third division with the Fuenlabrada team, benefiting from Vintana Agency’s ongoing support and career management.',
    club: 'Fuenlabrada CF — Spain',
    country: 'ES',
    img: MomoOuattara,
  },
  {
    name: 'Stefen Bosso',
    detail: 'A talented prospect supported by Vintana Agency, with professional trials in Spain and growing European exposure.',
    club: 'Professional Track — Europe',
    country: 'WORLD',
    img: StefenBosso,
  },

  // NOUVEAUX JOUEURS SIGNÉS

  {
    name: 'Ivan Monin',
    detail: 'French football player currently playing for CD Leganés C (Spain), under the representation and career support of Vintana agency .',
    club: 'CD Leganés C — Spain',
    country: 'WORLD',
    img: IvanMonin,
  },
  {
    name: 'Israel',
    detail: 'Football player currently undertaking a development and preparation programme with CD San Roque de Lepe (Spain), through the international support and coordination of Vintana Agency.',
    club: 'CD San Roque de Lepe — Spain',
    country: 'ES',
    img: Israel,
  },
];


// ==========================================
// JOUEURS EN FORMATION
// ==========================================

const trainingPlayers: {
  name: string;
  detail: string;
  club: string;
  country: FlagCode;
  img: string | null;
}[] = [
  {
    name: 'Yohou Axel',
    detail: 'Currently progressing through an intensive training path coordinated by Vintana Agency with a focus on development and exposure.',
    club: 'Training Camp — Europe',
    country: 'WORLD',
    img: YohouAxel,
  },
  {
    name: 'Training Prospect #1',
    detail: 'Currently in a high-level training program organized by Vintana Agency for professional exposure.',
    club: 'Training Camp — Europe',
    country: 'WORLD',
    img: Training1,
  },
  {
    name: 'Training Prospect #2',
    detail: 'A promising talent in development, supported through targeted coaching and club outreach.',
    club: 'Training Camp — Europe',
    country: 'WORLD',
    img: Training2,
  },
  {
    name: 'Training Prospect #3',
    detail: 'Working on technical and tactical progression under Vintana Agency’s training structure.',
    club: 'Training Camp — Europe',
    country: 'WORLD',
    img: Training3,
  },
  {
    name: 'Training Prospect #4',
    detail: 'Preparing for professional trials with a focus on speed, strength, and match-readiness.',
    club: 'Training Camp — Europe',
    country: 'WORLD',
    img: Training4,
  },
  {
    name: 'Training Prospect #5',
    detail: 'Recently selected for an intensive development squad and receiving international exposure.',
    club: 'Training Camp — Europe',
    country: 'WORLD',
    img: Training5,
  },
  {
    name: 'Training Prospect #6',
    detail: 'A rising talent currently followed by Vintana Agency specialists for future placement.',
    club: 'Training Camp — Europe',
    country: 'WORLD',
    img: Training6,
  },
  {
    name: 'Training Prospect #7',
    detail: 'Undergoing a professional preparation path designed to connect with clubs and scouts.',
    club: 'Training Camp — Europe',
    country: 'WORLD',
    img: Training7,
  },

  // SIX NOUVEAUX JOUEURS EN FORMATION

  {
    name: 'Samassi Axel Junior',
    detail: 'Football player currently undertaking a trial with Estoril Praia, a club competing in the Portuguese Primeira Liga (First Division), through the international network and coordination of Vintana Agency.',
    club: '',
    country: 'WORLD',
    img: Training8,
  },
  {
    name: 'Eliel Kangah',
    detail: 'Coming from Ivoire Académie in Côte d’Ivoire, Eliel Kangah is currently undergoing a trial with Cádiz CF in Spain.',
    club: '',
    country: 'WORLD',
    img: Training9,
  },
  {
    name: 'VAHI, AMANY & BOUBA',
    detail: 'Three promising Ivorian talents from Côte d’Ivoire are currently in Spain for a trial with UD Sanse, accompanied by the CEO of Vintana Agency.',
    club: '',
    country: 'WORLD',
    img: Training10,
  },
  {
    name: 'SERE',
    detail: 'Arriving from Côte d’Ivoire, Sere is currently undergoing a trial with San Roque de Lepe in Spain.',
    club: ' San Roque de Lepe',
    country: 'WORLD',
    img: Training11,
  },
  {
    name: 'Mitche Larry Brou ',
    detail: 'Arriving from Côte d’Ivoire, Mitche Larry Brou is currently undergoing a trial with Juventude Desportiva Lajense (J.D. Lajense), competing in the Portuguese Fourth Division.',
    club: 'Juventude Desportiva Lajense (J.D. Lajense)',
    country: 'WORLD',
    img: Training12,
  },
  {
    name: 'YANNICK OUESSIAO',
    detail: 'Coming from the Ivorian Second Division, Yannick Ouessiao is currently undergoing a trial with Cádiz CF in Spain, through Vintana Agency.',
    club: 'Cádiz CF',
    country: 'WORLD',
    img: Training13,
  },
];


// ==========================================
// CATÉGORIES
// ==========================================

const categories: {
  id: Category;
  label: string;
  icon: typeof CheckCircle;
  count: number;
}[] = [
  {
    id: 'signed',
    label: 'Signed Players',
    icon: CheckCircle,
    count: signedPlayers.length,
  },
  {
    id: 'training',
    label: 'In Training',
    icon: Activity,
    count: trainingPlayers.length,
  },
];

const players: Record<
  Category,
  {
    name: string;
    detail: string;
    club: string;
    country: FlagCode;
    img: string | null;
  }[]
> = {
  signed: signedPlayers,
  training: trainingPlayers,
};


// ==========================================
// COMPOSANT PRINCIPAL
// ==========================================

export default function Players() {
  const [active, setActive] = useState<Category>('signed');

  const [selectedImage, setSelectedImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  // GALERIE : uniquement les joueurs ayant une photo
  const galleryImages = players[active].flatMap((player) =>
    player.img
      ? [{ src: player.img, alt: player.name }]
      : []
  );

  const badgeClass = {
    signed: 'badge-signed',
    training: 'badge-trial',
  };

  const badgeLabel = {
    signed: 'Signed',
    training: 'In Training',
  };

  return (
    <section
      id="players"
      className="py-28"
      style={{ background: 'var(--black-2)' }}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}

        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-12 bg-yellow-500 opacity-60" />

            <span className="text-yellow-500 text-xs font-medium tracking-[0.3em] uppercase">
              Our Athletes
            </span>

            <div className="h-px w-12 bg-yellow-500 opacity-60" />
          </div>

          <h2 className="section-title mb-4">
            Players Who <span>Trust Us</span>
          </h2>

          <p className="text-white/50 max-w-xl mx-auto font-light leading-relaxed text-sm">
            Presentation of promising players working with Vintana Agency — from initial discovery
            to professional contracts in European clubs.
          </p>
        </div>


        {/* NAVIGATION DES CATÉGORIES */}

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(({ id, label, icon: Icon, count }) => (
            <button
              key={id}
              onClick={() => setActive(id)}
              className={`flex items-center gap-3 px-6 py-3 text-xs font-medium tracking-widest uppercase transition-all duration-300 ${
                active === id
                  ? 'text-black'
                  : 'text-white/50 border border-white/10 hover:border-yellow-500/40 hover:text-white/80'
              }`}
              style={active === id ? { background: 'var(--gold)' } : {}}
            >
              <Icon size={14} />

              {label}

              <span
                className={`w-5 h-5 rounded-full text-xs flex items-center justify-center ${
                  active === id
                    ? 'bg-black/20 text-black'
                    : 'bg-white/10'
                }`}
              >
                {count}
              </span>
            </button>
          ))}
        </div>


        {/* CARTES DES JOUEURS */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {players[active].map((p) => (
            <div
              key={p.name}
              className="card-dark overflow-hidden group"
            >

              {/* IMAGE */}

              <div
                className={`image-frame-surface relative h-64 sm:h-72 lg:h-80 flex items-center justify-center overflow-hidden ${
                  p.img ? 'cursor-pointer' : ''
                }`}
                role={p.img ? 'button' : undefined}
                tabIndex={p.img ? 0 : undefined}
                aria-label={p.img ? `View photos of ${p.name}` : undefined}
                onClick={() => {
                  if (p.img) {
                    setSelectedImage({
                      src: p.img,
                      alt: p.name,
                    });
                  }
                }}
                onKeyDown={(event) => {
                  if (p.img && (event.key === 'Enter' || event.key === ' ')) {
                    event.preventDefault();
                    setSelectedImage({
                      src: p.img,
                      alt: p.name,
                    });
                  }
                }}
              >
                {p.img ? (
                  <img
                    src={p.img}
                    alt={p.name}
                    className="w-full h-full object-contain object-center grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-white/5">
                    <div className="text-center">
                      <Activity
                        size={32}
                        className="text-yellow-500/40 mx-auto mb-3"
                      />
                      <span className="text-white/30 text-xs tracking-widest uppercase">
                        Photo to be added
                      </span>
                    </div>
                  </div>
                )}

                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 35%)',
                  }}
                />

                {/* BADGE */}

                <div
                  className={`absolute top-3 right-3 px-3 py-1 text-xs font-semibold tracking-wider uppercase ${badgeClass[active]}`}
                >
                  {badgeLabel[active]}
                </div>

                {/* DRAPEAU */}

                <div className="absolute top-3 left-3 w-8 h-6 rounded bg-black/70 backdrop-blur-sm border border-white/15 flex items-center justify-center">
                  <FlagIcon code={p.country} className="w-6 h-[17px]" iconSize={15} />
                </div>
              </div>


              {/* INFORMATIONS */}

              <div className="p-6">
                <h3 className="font-serif text-xl font-bold text-white mb-1 group-hover:text-yellow-400 transition-colors">
                  {p.name}
                </h3>

                {p.club && (
                  <div className="flex items-center gap-2 mb-4">
                    <ChevronRight
                      size={12}
                      className="text-yellow-500 flex-shrink-0"
                    />

                    <span className="text-yellow-500/80 text-xs tracking-wider font-medium">
                      {p.club}
                    </span>
                  </div>
                )}

                {p.detail && (
                  <p className="text-white/50 text-sm leading-relaxed font-light">
                    {p.detail}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>


        {/* STATISTIQUES */}

        <div
          className="mt-16 p-8 border border-yellow-500/15"
          style={{ background: 'var(--black-3)' }}
        >
          <div className="text-center mb-8">
            <h3 className="font-serif text-2xl text-white mb-2">
              Player Distribution
            </h3>

            <p className="text-white/40 text-xs tracking-widest">
              Vintana Agency focuses on developing African football talents while working with international players
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-10">
            {[
              { region: 'West Africa', pct: '60%', code: 'AFRICA' as FlagCode },
              { region: 'North Africa', pct: '15%', code: 'NORTH_AFRICA' as FlagCode },
              { region: 'Europe', pct: '10%', code: 'EU' as FlagCode },
              { region: 'Southern Africa', pct: '8%', code: 'AFRICA' as FlagCode },
              { region: 'Americas', pct: '7%', code: 'AMERICAS' as FlagCode },
            ].map(({ region, pct, code }) => (
              <div key={region} className="text-center">
                <div className="h-8 flex items-center justify-center mb-2">
                  <FlagIcon code={code} className="w-7 h-5" iconSize={24} />
                </div>

                <div className="font-serif text-3xl font-bold text-yellow-500">
                  {pct}
                </div>

                <div className="text-white/40 text-xs tracking-wider mt-1">
                  {region}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>


      {/* MODAL IMAGE */}

      <ImageModal
        isOpen={!!selectedImage}
        src={selectedImage?.src || ''}
        alt={selectedImage?.alt || ''}
        images={galleryImages}
        onClose={() => setSelectedImage(null)}
      />
    </section>
  );
}