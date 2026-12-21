import { Compass, Globe, Globe2 } from 'lucide-react';

export type FlagCode =
  | 'FR'
  | 'ES'
  | 'PT'
  | 'DE'
  | 'IT'
  | 'NL'
  | 'BE'
  | 'CH'
  | 'AT'
  | 'GB'
  | 'TR'
  | 'US'
  | 'CA'
  | 'AE'
  | 'AL'
  | 'CI'
  | 'ZA'
  | 'EU'
  | 'WORLD'
  | 'AFRICA'
  | 'NORTH_AFRICA'
  | 'AMERICAS';

interface FlagIconProps {
  code: FlagCode;
  className?: string;
  iconSize?: number;
}

const EU_STARS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i * 30 - 90) * (Math.PI / 180);
  return {
    cx: 12 + Math.cos(angle) * 5.2,
    cy: 9 + Math.sin(angle) * 5.2,
  };
});

/** Renders a crisp vector SVG country flag or a Lucide globe icon for regional codes. */
export default function FlagIcon({
  code,
  className = 'w-6 h-[18px]',
  iconSize = 18,
}: FlagIconProps) {
  if (code === 'WORLD' || code === 'AFRICA') {
    return <Globe2 size={iconSize} className="text-yellow-500 flex-shrink-0" aria-hidden="true" />;
  }
  if (code === 'NORTH_AFRICA') {
    return <Compass size={iconSize} className="text-yellow-500 flex-shrink-0" aria-hidden="true" />;
  }
  if (code === 'AMERICAS') {
    return <Globe size={iconSize} className="text-yellow-500 flex-shrink-0" aria-hidden="true" />;
  }

  return (
    <svg
      viewBox="0 0 24 18"
      className={`${className} rounded-[2px] overflow-hidden flex-shrink-0 ring-1 ring-black/15`}
      aria-hidden="true"
    >
      {code === 'FR' && (
        <>
          <rect width="8" height="18" fill="#0055A4" />
          <rect x="8" width="8" height="18" fill="#FFFFFF" />
          <rect x="16" width="8" height="18" fill="#EF4135" />
        </>
      )}

      {code === 'IT' && (
        <>
          <rect width="8" height="18" fill="#009246" />
          <rect x="8" width="8" height="18" fill="#FFFFFF" />
          <rect x="16" width="8" height="18" fill="#CE2B37" />
        </>
      )}

      {code === 'BE' && (
        <>
          <rect width="8" height="18" fill="#111111" />
          <rect x="8" width="8" height="18" fill="#FDDA24" />
          <rect x="16" width="8" height="18" fill="#EF3340" />
        </>
      )}

      {code === 'CI' && (
        <>
          <rect width="8" height="18" fill="#F77F00" />
          <rect x="8" width="8" height="18" fill="#FFFFFF" />
          <rect x="16" width="8" height="18" fill="#009E60" />
        </>
      )}

      {code === 'DE' && (
        <>
          <rect width="24" height="6" fill="#111111" />
          <rect y="6" width="24" height="6" fill="#DD0000" />
          <rect y="12" width="24" height="6" fill="#FFCE00" />
        </>
      )}

      {code === 'NL' && (
        <>
          <rect width="24" height="6" fill="#AE1C28" />
          <rect y="6" width="24" height="6" fill="#FFFFFF" />
          <rect y="12" width="24" height="6" fill="#21468B" />
        </>
      )}

      {code === 'AT' && (
        <>
          <rect width="24" height="6" fill="#ED2939" />
          <rect y="6" width="24" height="6" fill="#FFFFFF" />
          <rect y="12" width="24" height="6" fill="#ED2939" />
        </>
      )}

      {code === 'ES' && (
        <>
          <rect width="24" height="18" fill="#AA151B" />
          <rect y="4.5" width="24" height="9" fill="#F1BF00" />
          <rect x="5.5" y="6.8" width="2.4" height="4.4" rx="0.6" fill="#AA151B" />
        </>
      )}

      {code === 'PT' && (
        <>
          <rect width="9.5" height="18" fill="#006600" />
          <rect x="9.5" width="14.5" height="18" fill="#FF0000" />
          <circle cx="9.5" cy="9" r="3.2" fill="#FFCC00" />
          <rect x="8.3" y="7.5" width="2.4" height="3" rx="0.5" fill="#FFFFFF" />
        </>
      )}

      {code === 'CH' && (
        <>
          <rect width="24" height="18" fill="#D52B1E" />
          <rect x="10.2" y="4" width="3.6" height="10" fill="#FFFFFF" />
          <rect x="7" y="7.2" width="10" height="3.6" fill="#FFFFFF" />
        </>
      )}

      {code === 'GB' && (
        <>
          <rect width="24" height="18" fill="#012169" />
          <path d="M0,0 L24,18 M24,0 L0,18" stroke="#FFFFFF" strokeWidth="3.2" />
          <path d="M0,0 L24,18 M24,0 L0,18" stroke="#C8102E" strokeWidth="1.4" />
          <rect x="9.5" width="5" height="18" fill="#FFFFFF" />
          <rect y="6.5" width="24" height="5" fill="#FFFFFF" />
          <rect x="10.5" width="3" height="18" fill="#C8102E" />
          <rect y="7.5" width="24" height="3" fill="#C8102E" />
        </>
      )}

      {code === 'TR' && (
        <>
          <rect width="24" height="18" fill="#E30A17" />
          <circle cx="9.5" cy="9" r="4.2" fill="#FFFFFF" />
          <circle cx="10.8" cy="9" r="3.3" fill="#E30A17" />
          <polygon points="15.5,9 13.7,9.6 14.8,8 14.8,10 13.7,8.4" fill="#FFFFFF" />
        </>
      )}

      {code === 'US' && (
        <>
          <rect width="24" height="18" fill="#B22234" />
          <rect y="2.6" width="24" height="1.3" fill="#FFFFFF" />
          <rect y="5.2" width="24" height="1.3" fill="#FFFFFF" />
          <rect y="7.8" width="24" height="1.3" fill="#FFFFFF" />
          <rect y="10.4" width="24" height="1.3" fill="#FFFFFF" />
          <rect y="13" width="24" height="1.3" fill="#FFFFFF" />
          <rect y="15.6" width="24" height="1.3" fill="#FFFFFF" />
          <rect width="10.5" height="9.5" fill="#3C3B6E" />
          <circle cx="2.5" cy="2.5" r="0.6" fill="#FFFFFF" />
          <circle cx="5.2" cy="2.5" r="0.6" fill="#FFFFFF" />
          <circle cx="8" cy="2.5" r="0.6" fill="#FFFFFF" />
          <circle cx="3.8" cy="4.8" r="0.6" fill="#FFFFFF" />
          <circle cx="6.6" cy="4.8" r="0.6" fill="#FFFFFF" />
          <circle cx="2.5" cy="7.2" r="0.6" fill="#FFFFFF" />
          <circle cx="5.2" cy="7.2" r="0.6" fill="#FFFFFF" />
          <circle cx="8" cy="7.2" r="0.6" fill="#FFFFFF" />
        </>
      )}

      {code === 'CA' && (
        <>
          <rect width="6" height="18" fill="#FF0000" />
          <rect x="6" width="12" height="18" fill="#FFFFFF" />
          <rect x="18" width="6" height="18" fill="#FF0000" />
          <polygon
            points="12,4 13,6.8 15.6,6.4 14.3,8.5 15.8,9.8 13.4,10.3 13.7,12.2 12.4,11.6 12.4,14 11.6,14 11.6,11.6 10.3,12.2 10.6,10.3 8.2,9.8 9.7,8.5 8.4,6.4 11,6.8"
            fill="#FF0000"
          />
        </>
      )}

      {code === 'AE' && (
        <>
          <rect x="6" width="18" height="6" fill="#00732F" />
          <rect x="6" y="6" width="18" height="6" fill="#FFFFFF" />
          <rect x="6" y="12" width="18" height="6" fill="#111111" />
          <rect width="6" height="18" fill="#FF0000" />
        </>
      )}

      {code === 'AL' && (
        <>
          <rect width="24" height="18" fill="#E41E20" />
          <path
            d="M12,4.5 L10.2,6.2 L8.2,6 L9.5,8.2 L8,10.2 L10.5,10 L11,13 L12,11.5 L13,13 L13.5,10 L16,10.2 L14.5,8.2 L15.8,6 L13.8,6.2 Z"
            fill="#111111"
          />
        </>
      )}

      {code === 'ZA' && (
        <>
          <rect width="24" height="9" fill="#DE3831" />
          <rect y="9" width="24" height="9" fill="#002395" />
          <polygon points="0,0 11,9 0,18" fill="#111111" />
          <path d="M0,1.5 L9.5,9 L0,16.5 M9.5,9 L24,9" stroke="#FFFFFF" strokeWidth="4.2" fill="none" />
          <path d="M0,1.5 L9.5,9 L0,16.5 M9.5,9 L24,9" stroke="#007A4D" strokeWidth="2.6" fill="none" />
          <polyline points="0,3.2 7,9 0,14.8" stroke="#FFB612" strokeWidth="1.2" fill="none" />
        </>
      )}

      {code === 'EU' && (
        <>
          <rect width="24" height="18" fill="#003399" />
          {EU_STARS.map((star, idx) => (
            <circle key={idx} cx={star.cx} cy={star.cy} r="0.65" fill="#FFCC00" />
          ))}
        </>
      )}
    </svg>
  );
}
