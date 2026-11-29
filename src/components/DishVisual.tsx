import { useState } from 'react';
import { Utensils } from 'lucide-react';
import { getLocalizedDish, TRANSLATIONS } from '../i18n/translations';
import type { Language, MenuItem, MotifVariant } from '../utils/menuLogic';

interface DishVisualProps {
  item: MenuItem;
  language: Language;
  className?: string;
}

function MotifArtwork({ motif }: { motif: MotifVariant }) {
  switch (motif) {
    case 'broth':
      return (
        <svg
          viewBox="0 0 120 90"
          className="w-24 h-18 text-[#244235]/75"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M22 44 C22 65, 98 65, 98 44 Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line x1="26" y1="44" x2="94" y2="44" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          <path d="M46 28 C44 21, 50 18, 48 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M60 26 C58 19, 64 16, 62 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M74 28 C72 21, 78 18, 76 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="40" y1="68" x2="80" y2="68" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'crudo':
      return (
        <svg
          viewBox="0 0 120 90"
          className="w-24 h-18 text-[#244235]/75"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="60" cy="45" r="28" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="60" cy="45" r="19" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
          <circle cx="52" cy="42" r="4" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="66" cy="48" r="5" stroke="currentColor" strokeWidth="1.2" />
          <path d="M68 33 L76 26" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'hearth':
      return (
        <svg
          viewBox="0 0 120 90"
          className="w-24 h-18 text-[#244235]/75"
          fill="none"
          aria-hidden="true"
        >
          <ellipse cx="60" cy="54" rx="34" ry="12" stroke="currentColor" strokeWidth="1.5" />
          <path d="M40 48 C48 30, 56 26, 60 18 C64 26, 72 30, 80 48" stroke="currentColor" strokeWidth="1.5" />
          <path d="M51 48 C55 37, 60 32, 60 28 C60 32, 65 37, 69 48" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      );
    case 'grain':
      return (
        <svg
          viewBox="0 0 120 90"
          className="w-24 h-18 text-[#244235]/75"
          fill="none"
          aria-hidden="true"
        >
          <path d="M26 52 Q60 34 94 52" stroke="currentColor" strokeWidth="1.5" />
          <path d="M30 58 Q60 40 90 58" stroke="currentColor" strokeWidth="1.2" />
          <ellipse cx="60" cy="45" rx="32" ry="22" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
        </svg>
      );
    case 'ember':
      return (
        <svg
          viewBox="0 0 120 90"
          className="w-24 h-18 text-[#244235]/75"
          fill="none"
          aria-hidden="true"
        >
          <rect x="34" y="34" width="52" height="26" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <line x1="24" y1="68" x2="96" y2="68" stroke="currentColor" strokeWidth="1.5" />
          <path d="M44 24 L48 16 M60 24 L64 14 M76 24 L80 16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'ice':
      return (
        <svg
          viewBox="0 0 120 90"
          className="w-24 h-18 text-[#244235]/75"
          fill="none"
          aria-hidden="true"
        >
          <path d="M36 42 C36 60, 84 60, 84 42 Z" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="60" cy="36" r="10" stroke="currentColor" strokeWidth="1.4" />
          <line x1="52" y1="68" x2="68" y2="68" stroke="currentColor" strokeWidth="1.5" />
          <line x1="60" y1="56" x2="60" y2="68" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'tea':
      return (
        <svg
          viewBox="0 0 120 90"
          className="w-24 h-18 text-[#244235]/75"
          fill="none"
          aria-hidden="true"
        >
          <path d="M42 36 H78 V58 C78 65, 42 65, 42 58 Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M54 24 C52 18, 57 15, 55 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M66 24 C64 18, 69 15, 67 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="34" y1="68" x2="86" y2="68" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case 'cellar':
    default:
      return (
        <svg
          viewBox="0 0 120 90"
          className="w-24 h-18 text-[#244235]/75"
          fill="none"
          aria-hidden="true"
        >
          <path d="M46 20 H74 L70 42 C68 50, 52 50, 50 42 Z" stroke="currentColor" strokeWidth="1.5" />
          <line x1="60" y1="48" x2="60" y2="70" stroke="currentColor" strokeWidth="1.5" />
          <line x1="46" y1="70" x2="74" y2="70" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
  }
}

export function DishVisual({ item, language, className = '' }: DishVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const localized = getLocalizedDish(item, language);
  const copy = TRANSLATIONS[language].menu;

  if (item.imageUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#EFEDE8] ${className}`}>
        <img
          src={item.imageUrl}
          alt={localized.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgFailed(true)}
          className={`h-full w-full object-cover transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05] ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-[#EFEDE8] p-5 text-[#141413] ${className}`}
    >
      <div className="flex items-center justify-between text-xs font-mono tracking-wider text-stone-500 tabular-nums">
        <span>
          {copy.courseLabel} {item.courseNumber}
        </span>
        <span>
          {item.prepMinutes} {copy.minLabel}
        </span>
      </div>

      <div className="my-auto flex items-center justify-center">
        {imgFailed ? (
          <div className="flex flex-col items-center gap-2 text-stone-500">
            <Utensils className="h-6 w-6" aria-hidden="true" />
            <span className="text-xs font-medium">{localized.name}</span>
          </div>
        ) : (
          <div className="flex h-28 w-28 items-center justify-center rounded-full border border-stone-300/90 bg-[#F8F7F4]/80 transition-transform duration-300 group-hover:scale-105">
            <MotifArtwork motif={item.motif} />
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-stone-300/70 pt-2.5 text-xs text-stone-600">
        <span className="truncate">
          {localized.ingredients.slice(0, 2).join(' · ')}
        </span>
      </div>
    </div>
  );
}
