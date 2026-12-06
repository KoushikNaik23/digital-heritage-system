import React from 'react';
import { Heart, MapPin, ArrowUpRight, Clock, Building2 } from 'lucide-react';
import { HeritagePlace, LanguageCode } from '../types/heritage';
import { HeritageMedia } from './MuseumArtwork';
import { CATEGORY_KN, DISTRICT_KN, t, tr } from '../i18n/translations';

interface HeritageCardProps {
  place: HeritagePlace;
  lang: LanguageCode;
  isFavourite: boolean;
  distanceKm?: number | null;
  layout?: 'grid' | 'list';
  onToggleFavourite: (id: string) => void;
  onSelect: (id: string) => void;
}

export const HeritageCard: React.FC<HeritageCardProps> = ({
  place,
  lang,
  isFavourite,
  distanceKm,
  layout = 'grid',
  onToggleFavourite,
  onSelect,
}) => {
  const title = lang === 'kn' ? place.nameKn : place.name;
  const summary = lang === 'kn' ? place.summaryKn : place.summary;
  const districtLabel = lang === 'kn' ? DISTRICT_KN[place.district] || place.district : place.district;
  const categoryLabel = lang === 'kn' ? CATEGORY_KN[place.category] || place.category : place.category;

  if (layout === 'list') {
    return (
      <article className="group flex flex-col sm:flex-row bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] rounded-xl overflow-hidden transition-colors hover:border-stone-300 dark:hover:border-[#355346]">
        <div className="sm:w-64 shrink-0">
          <HeritageMedia
            src={place.imageUrl}
            alt={title}
            title={title}
            subtitle={districtLabel}
            category={categoryLabel}
            aspectClass="aspect-[4/3] sm:h-full"
            imageCrop={place.imageCrop}
          />
        </div>
        <div className="flex-1 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs text-stone-500 dark:text-stone-400">
                {districtLabel} · {categoryLabel} · <span className="font-mono-tabular">{place.accessionNumber}</span>
              </p>
              <button
                onClick={() => onToggleFavourite(place.id)}
                aria-label={isFavourite ? t(lang, 'savedFavourite') : t(lang, 'saveFavourite')}
                className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-[#1D2F27] text-stone-600 dark:text-stone-300"
              >
                <Heart
                  className={`w-4 h-4 ${isFavourite ? 'fill-[#9A3412] text-[#9A3412] dark:fill-[#D97757] dark:text-[#D97757]' : ''}`}
                />
              </button>
            </div>
            <h3 className="font-display text-2xl font-semibold text-[#1C1917] dark:text-[#ECE7DC]">
              {title}
            </h3>
            <p className="text-sm text-stone-600 dark:text-stone-300 line-clamp-2 leading-relaxed">
              {summary}
            </p>
            <div className="pt-1 space-y-1 text-xs text-stone-500 dark:text-stone-400">
              <p className="flex items-start gap-1.5 line-clamp-1">
                <Clock className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#143628] dark:text-[#7CC49E]" />
                <span className="truncate">{place.openingHours}</span>
              </p>
              {place.administration && (
                <p className="flex items-start gap-1.5 line-clamp-1">
                  <Building2 className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#9A3412] dark:text-[#D97757]" />
                  <span className="truncate">{place.administration}</span>
                </p>
              )}
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-stone-200/70 dark:border-[#24382F]">
            <span className="inline-flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400 tabular-nums">
              <MapPin className="w-3.5 h-3.5" />
              {distanceKm !== null && distanceKm !== undefined
                ? `${distanceKm.toFixed(1)} ${tr(lang, 'km away', 'ಕಿ.ಮೀ ದೂರ')}`
                : place.established}
            </span>
            <button
              onClick={() => onSelect(place.id)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#143628] hover:bg-[#1B4332] dark:bg-[#2D6A4F] dark:hover:bg-[#40916C] text-white text-xs font-medium transition-colors"
            >
              <span>{t(lang, 'viewDetails')}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] rounded-xl overflow-hidden transition-colors hover:border-stone-300 dark:hover:border-[#355346]">
      <div className="relative cursor-pointer" onClick={() => onSelect(place.id)}>
        <HeritageMedia
          src={place.imageUrl}
          alt={title}
          title={title}
          subtitle={districtLabel}
          category={categoryLabel}
          aspectClass="aspect-[4/3]"
          imageCrop={place.imageCrop}
        />
      </div>
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
            <span className="truncate">
              {districtLabel} · {categoryLabel}
            </span>
            <button
              onClick={() => onToggleFavourite(place.id)}
              aria-label={isFavourite ? t(lang, 'savedFavourite') : t(lang, 'saveFavourite')}
              className="p-1.5 rounded-lg hover:bg-stone-100 dark:hover:bg-[#1D2F27] text-stone-600 dark:text-stone-300 shrink-0"
            >
              <Heart
                className={`w-4 h-4 ${isFavourite ? 'fill-[#9A3412] text-[#9A3412] dark:fill-[#D97757] dark:text-[#D97757]' : ''}`}
              />
            </button>
          </div>
          <h3
            onClick={() => onSelect(place.id)}
            className="font-display text-2xl font-semibold text-[#1C1917] dark:text-[#ECE7DC] cursor-pointer hover:text-[#143628] dark:hover:text-[#84C5A3] transition-colors"
          >
            {title}
          </h3>
          <p className="text-sm text-stone-600 dark:text-stone-300 line-clamp-3 leading-relaxed">
            {summary}
          </p>
          <p className="pt-1 flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
            <Clock className="w-3.5 h-3.5 shrink-0 text-[#143628] dark:text-[#7CC49E]" />
            <span className="truncate">{place.openingHours}</span>
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-3 border-t border-stone-200/70 dark:border-[#24382F]">
          <span className="text-xs text-stone-500 dark:text-stone-400 truncate tabular-nums">
            {distanceKm !== null && distanceKm !== undefined
              ? `${distanceKm.toFixed(1)} ${tr(lang, 'km away', 'ಕಿ.ಮೀ ದೂರ')}`
              : place.established.split('(')[0].trim()}
          </span>
          <button
            onClick={() => onSelect(place.id)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#143628] dark:text-[#7CC49E] hover:underline whitespace-nowrap shrink-0"
          >
            <span>{t(lang, 'viewDetails')}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
};
