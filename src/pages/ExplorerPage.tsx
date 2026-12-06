import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Clock,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  Sparkles,
  Utensils,
} from 'lucide-react';
import {
  AppPage,
  DistrictName,
  HeritageCategory,
  HeritagePeriod,
  HeritagePlace,
  LanguageCode,
  PlaceSectionKey,
} from '../types/heritage';
import { HeritageCard } from '../components/HeritageCard';
import { VisitorEssentialsBlock } from '../components/VisitorEssentialsBlock';
import { PLACE_SECTIONS } from '../data/placeSections';
import { PLACE_SECTION_GUIDES } from '../data/placeOperationsData';
import {
  CATEGORY_KN,
  DISTRICT_KN,
  HERITAGE_TYPE_KN,
  PERIOD_KN,
  t,
  tr,
} from '../i18n/translations';

interface ExplorerPageProps {
  lang: LanguageCode;
  places: HeritagePlace[];
  favourites: string[];
  initialCategory?: HeritageCategory | 'All';
  initialSection?: PlaceSectionKey;
  onToggleFavourite: (id: string) => void;
  onSelectPlace: (id: string) => void;
  onNavigate?: (page: AppPage) => void;
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

const GUIDE_ICONS = [Clock, Building2, Utensils, Sparkles];

const SectionGuidePanel: React.FC<{
  sectionKey: Exclude<PlaceSectionKey, 'all'>;
  lang: LanguageCode;
}> = ({ sectionKey, lang }) => {
  const guide = PLACE_SECTION_GUIDES[sectionKey];
  if (!guide) return null;

  return (
    <div className="p-5 sm:p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-4">
      <div className="space-y-1 border-b border-stone-200 dark:border-[#24382F] pb-3">
        <p className="text-[11px] uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-semibold">
          {tr(lang, 'Verified Section Reference', 'ದೃಢೀಕೃತ ವಿಭಾಗದ ಮಾಹಿತಿ')}
        </p>
        <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#ECE7DC]">
          {lang === 'kn' ? guide.titleKn : guide.titleEn}
        </h3>
        <p className="text-xs text-stone-600 dark:text-stone-400 max-w-3xl leading-relaxed">
          {lang === 'kn' ? guide.subtitleKn : guide.subtitleEn}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {guide.cards.map((card, idx) => {
          const Icon = GUIDE_ICONS[idx % GUIDE_ICONS.length];
          const points = lang === 'kn' ? card.pointsKn : card.pointsEn;
          return (
            <div
              key={card.labelEn}
              className="p-4 rounded-lg bg-white dark:bg-[#0E1713] border border-stone-200/80 dark:border-[#24382F] space-y-2.5"
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#143628] dark:text-[#7CC49E]">
                <Icon className="w-4 h-4 shrink-0 text-[#9A3412] dark:text-[#D97757]" />
                <span>{lang === 'kn' ? card.labelKn : card.labelEn}</span>
              </div>
              <p className="text-xs font-medium text-stone-700 dark:text-stone-200 leading-relaxed">
                {lang === 'kn' ? card.summaryKn : card.summaryEn}
              </p>
              <ul className="space-y-1.5 text-xs text-stone-600 dark:text-stone-300 list-disc pl-4 leading-relaxed">
                {points.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const ExplorerPage: React.FC<ExplorerPageProps> = ({
  lang,
  places,
  favourites,
  initialCategory = 'All',
  initialSection = 'all',
  onToggleFavourite,
  onSelectPlace,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const [district, setDistrict] = useState<'All' | DistrictName>('All');
  const [activeSection, setActiveSection] = useState<PlaceSectionKey>(initialSection);
  const [category, setCategory] = useState<'All' | HeritageCategory>(initialCategory);
  const [period, setPeriod] = useState<'All' | HeritagePeriod>('All');
  const [heritageType, setHeritageType] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [referenceCenter, setReferenceCenter] = useState<'mangaluru' | 'moodbidri'>('mangaluru');
  const [beltFilter, setBeltFilter] = useState<'all' | 'core' | 'surround'>('all');

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setActiveSection(initialSection);
  }, [initialSection]);

  const centerCoords = useMemo(
    () =>
      referenceCenter === 'mangaluru'
        ? { lat: 12.8732, lng: 74.8458 }
        : { lat: 13.0691, lng: 74.9942 },
    [referenceCenter],
  );

  const activeSectionDef = PLACE_SECTIONS.find((s) => s.key === activeSection);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return places.filter((p) => {
      if (activeSectionDef && !activeSectionDef.categories.includes(p.category)) return false;
      if (district !== 'All' && p.district !== district) return false;
      if (category !== 'All' && p.category !== category) return false;
      if (period !== 'All' && p.period !== period) return false;
      if (heritageType !== 'All' && p.heritageType !== heritageType) return false;
      if (beltFilter !== 'all') {
        const dist = haversineKm(centerCoords.lat, centerCoords.lng, p.coordinates.lat, p.coordinates.lng);
        if (beltFilter === 'core' && dist > 8) return false;
        if (beltFilter === 'surround' && (dist <= 8 || dist > 35)) return false;
      }
      if (q) {
        const hay = `${p.name} ${p.nameKn} ${p.district} ${p.category} ${p.summary} ${p.summaryKn} ${p.address}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [places, activeSectionDef, query, district, category, period, heritageType, beltFilter, centerCoords]);

  const categories: ('All' | HeritageCategory)[] = [
    'All',
    'Temple',
    'Jain Basadi',
    'Monument',
    'Well & Tank',
    'Lake',
    'Fairground & Gathering',
    'Fort',
    'Church',
    'Mosque',
    'Historic Port',
    'Museum',
    'Cultural Landmark',
  ];

  const periods: ('All' | HeritagePeriod)[] = [
    'All',
    'Ancient & Alupa Era',
    'Vijayanagara & Feudatory Era',
    'Early Modern & Tipu Era',
    'Colonial & 19th–20th Century',
  ];

  const clearInnerFilters = () => {
    setQuery('');
    setDistrict('All');
    setCategory('All');
    setPeriod('All');
    setHeritageType('All');
    setBeltFilter('all');
  };

  const resetAll = () => {
    clearInnerFilters();
    setActiveSection('all');
  };

  // Group filtered places into the 4 structured sections inside Places
  const groupedSections = useMemo(() => {
    return PLACE_SECTIONS.map((sec) => ({
      section: sec,
      items: filtered.filter((p) => sec.categories.includes(p.category)),
    })).filter((group) => group.items.length > 0);
  }, [filtered]);

  const showGroupedSections = activeSection === 'all' && category === 'All';

  const templesSectionCount = useMemo(
    () => places.filter((p) => p.category === 'Temple' || p.category === 'Jain Basadi').length,
    [places],
  );
  const templesOnlyCount = useMemo(
    () => places.filter((p) => p.category === 'Temple').length,
    [places],
  );
  const basadisOnlyCount = useMemo(
    () => places.filter((p) => p.category === 'Jain Basadi').length,
    [places],
  );

  const filteredTemples = useMemo(
    () => filtered.filter((p) => p.category === 'Temple'),
    [filtered],
  );
  const filteredBasadis = useMemo(
    () => filtered.filter((p) => p.category === 'Jain Basadi'),
    [filtered],
  );

  const pageHeadingEn = activeSectionDef
    ? activeSectionDef.key === 'temples' && category === 'Temple'
      ? 'Temples'
      : activeSectionDef.key === 'temples' && category === 'Jain Basadi'
        ? 'Basadis (Jain Temples)'
        : activeSectionDef.titleEn
    : 'Places';

  const pageHeadingKn = activeSectionDef
    ? activeSectionDef.key === 'temples' && category === 'Temple'
      ? 'ದೇವಾಲಯಗಳು'
      : activeSectionDef.key === 'temples' && category === 'Jain Basadi'
        ? 'ಜೈನ ಬಸದಿಗಳು'
        : activeSectionDef.titleKn
    : 'ಸ್ಥಳಗಳು';

  const pageSubtitleEn = activeSectionDef
    ? activeSectionDef.key === 'temples' && category === 'Temple'
      ? 'Ancient Alupa, riverside island, hilltop, and car-street Hindu temples across Moodbidri, Mangaluru, and the 30 km coastal belt.'
      : activeSectionDef.key === 'temples' && category === 'Jain Basadi'
        ? 'Monumental 15th-century stone and carved timber Jain Basadis of Moodbidri and its surrounding Jain heritage corridor.'
        : activeSectionDef.subtitleEn
    : 'Organized into four clear heritage sub-categories—Temples & Basadis, Monuments & Forts, Natural Sites (Wells, Lakes), and Cultural Gathering Spots—across central Moodbidri, Mangaluru, and their 30 km surroundings.';

  const pageSubtitleKn = activeSectionDef
    ? activeSectionDef.key === 'temples' && category === 'Temple'
      ? 'ಮೂಡುಬಿದಿರೆ, ಮಂಗಳೂರು ಮತ್ತು 30 ಕಿ.ಮೀ ಸುತ್ತಳತೆಯ ಪ್ರಾಚೀನ ಆಳುಪ, ನದಿ ದ್ವೀಪ ಮತ್ತು ರಥಬೀದಿ ದೇವಾಲಯಗಳು.'
      : activeSectionDef.key === 'temples' && category === 'Jain Basadi'
        ? 'ಮೂಡುಬಿದಿರೆ ಮತ್ತು ಸುತ್ತಮುತ್ತಲಿನ 15ನೇ ಶತಮಾನದ ಭವ್ಯ ಕಲ್ಲು ಹಾಗೂ ಮರದ ಕೆತ್ತನೆಯ ಜೈನ ಬಸದಿಗಳು.'
        : activeSectionDef.subtitleKn
    : 'ಮೂಡುಬಿದಿರೆ, ಮಂಗಳೂರು ಮತ್ತು ಸುತ್ತಮುತ್ತಲಿನ 30 ಕಿ.ಮೀ ವ್ಯಾಪ್ತಿಯ ತಾಣಗಳನ್ನು ದೇವಾಲಯಗಳು ಮತ್ತು ಬಸದಿಗಳು, ಸ್ಮಾರಕಗಳು ಮತ್ತು ಕೋಟೆಗಳು, ನೈಸರ್ಗಿಕ ತಾಣಗಳು (ಬಾವಿಗಳು, ಕೆರೆಗಳು) ಹಾಗೂ ಸಾಂಸ್ಕೃತಿಕ ಸಮ್ಮಿಲನ ತಾಣಗಳೆಂದು ನಾಲ್ಕು ವಿಭಾಗಗಳಲ್ಲಿ ಜೋಡಿಸಲಾಗಿದೆ.';

  const renderCards = (items: HeritagePlace[]) =>
    viewMode === 'grid' ? (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((place) => (
          <HeritageCard
            key={place.id}
            place={place}
            lang={lang}
            isFavourite={favourites.includes(place.id)}
            distanceKm={haversineKm(
              centerCoords.lat,
              centerCoords.lng,
              place.coordinates.lat,
              place.coordinates.lng,
            )}
            layout="grid"
            onToggleFavourite={onToggleFavourite}
            onSelect={onSelectPlace}
          />
        ))}
      </div>
    ) : (
      <div className="space-y-4">
        {items.map((place) => (
          <HeritageCard
            key={place.id}
            place={place}
            lang={lang}
            isFavourite={favourites.includes(place.id)}
            distanceKm={haversineKm(
              centerCoords.lat,
              centerCoords.lng,
              place.coordinates.lat,
              place.coordinates.lng,
            )}
            layout="list"
            onToggleFavourite={onToggleFavourite}
            onSelect={onSelectPlace}
          />
        ))}
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Focused Section Back Bar (only when a separate section is opened) */}
      {activeSectionDef && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
            <button
              onClick={() => {
                setActiveSection('all');
                setCategory('All');
              }}
              className="inline-flex items-center gap-1.5 font-medium text-[#143628] dark:text-[#7CC49E] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{tr(lang, 'All Places Sections', 'ಎಲ್ಲಾ ಸ್ಥಳ ವಿಭಾಗಗಳು')}</span>
            </button>
            <span className="text-stone-400">/</span>
            <button
              onClick={() => setCategory('All')}
              className={`font-medium ${
                category === 'All'
                  ? 'text-[#9A3412] dark:text-[#D97757]'
                  : 'text-stone-600 dark:text-stone-300 hover:underline'
              }`}
            >
              {lang === 'kn' ? activeSectionDef.titleKn : activeSectionDef.titleEn}
            </button>
            {activeSectionDef.key === 'temples' && category !== 'All' && (
              <>
                <span className="text-stone-400">/</span>
                <span className="font-medium text-[#9A3412] dark:text-[#D97757]">
                  {category === 'Temple'
                    ? tr(lang, 'Section 1 · Temples', 'ವಿಭಾಗ 1 · ದೇವಾಲಯಗಳು')
                    : tr(lang, 'Section 2 · Basadis', 'ವಿಭಾಗ 2 · ಬಸದಿಗಳು')}
                </span>
              </>
            )}
          </div>
          <span className="text-xs font-mono-tabular text-stone-500 dark:text-stone-400">
            {tr(lang, `Section ${activeSectionDef.numberLabel} Only`, `ವಿಭಾಗ ${activeSectionDef.numberLabel} ಮಾತ್ರ`)}
          </span>
        </div>
      )}

      {/* Page Title */}
      <div className="border-b border-stone-200 dark:border-[#24382F] pb-6 space-y-2">
        <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium">
          {activeSectionDef
            ? tr(
                lang,
                `Places · Section ${activeSectionDef.numberLabel} (${filtered.length} ${filtered.length === 1 ? 'Place' : 'Places'})`,
                `ಸ್ಥಳಗಳು · ವಿಭಾಗ ${activeSectionDef.numberLabel} (${filtered.length} ಸ್ಥಳಗಳು)`,
              )
            : tr(
                lang,
                'Moodbidri & Mangaluru + 30 km Heritage Surrounds',
                'ಮೂಡುಬಿದಿರೆ ಮತ್ತು ಮಂಗಳೂರು + 30 ಕಿ.ಮೀ ಸುತ್ತಮುತ್ತಲಿನ ಪರಂಪರೆ ಸೂಚಿ',
              )}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold">
          {tr(lang, pageHeadingEn, pageHeadingKn)}
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400 max-w-3xl">
          {tr(lang, pageSubtitleEn, pageSubtitleKn)}
        </p>

        {/* Quick Visitor Essentials Summary Strip */}
        <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-lg bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F]">
            <span className="text-stone-500 dark:text-stone-400 block">
              {tr(lang, 'Regional 30 km Corridor', '30 ಕಿ.ಮೀ ಪ್ರಾದೇಶಿಕ ವ್ಯಾಪ್ತಿ')}
            </span>
            <span className="font-semibold text-[#1C1917] dark:text-[#ECE7DC]">
              {tr(lang, 'Mangaluru & Moodbidri + 30 km Surrounds', 'ಮಂಗಳೂರು & ಮೂಡುಬಿದಿರೆ + 30 ಕಿ.ಮೀ ಸುತ್ತಳತೆ')}
            </span>
          </div>
          <div className="p-3 rounded-lg bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F]">
            <span className="text-stone-500 dark:text-stone-400 block">
              {tr(lang, 'Best Season', 'ಉತ್ತಮ ಋತುಮಾನ')}
            </span>
            <span className="font-semibold text-[#1C1917] dark:text-[#ECE7DC]">
              {tr(lang, 'Oct–Feb · Morning & Evening Visits', 'ಅಕ್ಟೋಬರ್–ಫೆಬ್ರವರಿ · ಬೆಳಗ್ಗೆ ಮತ್ತು ಸಂಜೆ')}
            </span>
          </div>
          <div className="p-3 rounded-lg bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F]">
            <span className="text-stone-500 dark:text-stone-400 block">
              {tr(lang, 'Entry & Dress Code', 'ಪ್ರವೇಶ ಮತ್ತು ವಸ್ತ್ರಸಂಹಿತೆ')}
            </span>
            <span className="font-semibold text-[#1C1917] dark:text-[#ECE7DC]">
              {tr(lang, 'Mostly Free · Modest Attire & No Footwear', 'ಬಹುತೇಕ ಉಚಿತ · ಪಾದರಕ್ಷೆ ಹೊರಗಿಡಿ')}
            </span>
          </div>
          <div className="p-3 rounded-lg bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F]">
            <span className="text-stone-500 dark:text-stone-400 block">
              {tr(lang, 'Public Helplines', 'ತುರ್ತು ಸಹಾಯವಾಣಿ')}
            </span>
            <span className="font-semibold text-[#1C1917] dark:text-[#ECE7DC] tabular-nums">
              {tr(lang, 'Emergency 112 · Tourism 1800-425-4747', 'ತುರ್ತು 112 · ಪ್ರವಾಸೋದ್ಯಮ 1800-425-4747')}
            </span>
          </div>
        </div>
      </div>

      {/* When viewing All Places, show the 4 Sub-Category Cards; when inside a specific section, show ONLY its inner controls */}
      {!activeSectionDef ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              {tr(lang, 'Places Sub-Categories', 'ಸ್ಥಳಗಳ ಉಪ-ವಿಭಾಗಗಳು')}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <button
              onClick={() => {
                setActiveSection('all');
                setCategory('All');
              }}
              className={`text-left p-4 rounded-xl border transition-colors flex flex-col justify-between gap-2 ${
                activeSection === 'all' && category === 'All'
                  ? 'bg-[#143628] text-white border-[#143628] dark:bg-[#2D6A4F] dark:border-[#2D6A4F]'
                  : 'bg-[#FBF9F5] dark:bg-[#14211B] border-stone-200 dark:border-[#24382F] hover:border-[#143628] dark:hover:border-[#6EB28D]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono-tabular opacity-75">ALL</span>
                <span className="text-xs font-mono-tabular opacity-80">{places.length}</span>
              </div>
              <p className="font-display text-base sm:text-lg font-semibold leading-snug">
                {tr(lang, 'All Places', 'ಎಲ್ಲಾ ಸ್ಥಳಗಳು')}
              </p>
            </button>

            {PLACE_SECTIONS.map((sec) => {
              const count = places.filter((p) => sec.categories.includes(p.category)).length;
              return (
                <div
                  key={sec.key}
                  className="rounded-xl border bg-[#FBF9F5] dark:bg-[#14211B] border-stone-200 dark:border-[#24382F] hover:border-[#143628] dark:hover:border-[#6EB28D] transition-colors p-4 flex flex-col justify-between gap-2"
                >
                  <button
                    onClick={() => {
                      setActiveSection(sec.key);
                      setCategory('All');
                    }}
                    className="text-left space-y-2 flex-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono-tabular text-stone-500 dark:text-stone-400">
                        {sec.numberLabel}
                      </span>
                      <span className="text-xs font-mono-tabular text-stone-500 dark:text-stone-400">
                        {count}
                      </span>
                    </div>
                    <p className="font-display text-base sm:text-lg font-semibold leading-snug text-[#1C1917] dark:text-[#ECE7DC]">
                      {lang === 'kn' ? sec.titleKn : sec.titleEn}
                    </p>
                  </button>
                  {sec.key === 'temples' && (
                    <div className="pt-2 border-t border-stone-200/80 dark:border-[#24382F] flex items-center justify-between gap-2 text-[11px]">
                      <button
                        onClick={() => {
                          setActiveSection('temples');
                          setCategory('Temple');
                        }}
                        className="font-medium text-[#9A3412] dark:text-[#D97757] hover:underline"
                      >
                        {tr(lang, `Temples (${templesOnlyCount})`, `ದೇವಾಲಯಗಳು (${templesOnlyCount})`)}
                      </button>
                      <button
                        onClick={() => {
                          setActiveSection('temples');
                          setCategory('Jain Basadi');
                        }}
                        className="font-medium text-[#143628] dark:text-[#7CC49E] hover:underline"
                      >
                        {tr(lang, `Basadis (${basadisOnlyCount})`, `ಬಸದಿಗಳು (${basadisOnlyCount})`)}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
            <span className="text-[11px] font-medium text-stone-500 dark:text-stone-400 mr-1">
              {tr(lang, 'Jump to section:', 'ನೇರವಾಗಿ ವಿಭಾಗಕ್ಕೆ ಹೋಗಿ:')}
            </span>
            {groupedSections.map(({ section, items }) => (
              <a
                key={section.key}
                href={`#places-sub-${section.key}`}
                className="px-2.5 py-1 rounded-lg bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] hover:border-[#143628] dark:hover:border-[#6EB28D] text-stone-700 dark:text-stone-300 transition-colors"
              >
                {section.numberLabel}. {lang === 'kn' ? section.titleKn : section.titleEn} ({items.length})
              </a>
            ))}
          </div>
        </div>
      ) : activeSectionDef.key === 'temples' ? (
        /* Dedicated Two-Section Controls inside Temples & Basadis */
        <div className="p-4 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
            {tr(
              lang,
              'Two Sections Inside Temples & Basadis',
              'ದೇವಾಲಯಗಳು ಮತ್ತು ಬಸದಿಗಳ ಒಳಗಿನ ಎರಡು ವಿಭಾಗಗಳು',
            )}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={() => setCategory('All')}
              className={`text-left p-3.5 rounded-lg border transition-colors ${
                category === 'All'
                  ? 'bg-[#143628] text-white border-[#143628] dark:bg-[#2D6A4F] dark:border-[#2D6A4F]'
                  : 'bg-white dark:bg-[#0E1713] border-stone-200 dark:border-[#24382F] hover:border-[#143628]'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono-tabular opacity-75">
                <span>{tr(lang, 'BOTH SECTIONS', 'ಎರಡೂ ವಿಭಾಗಗಳು')}</span>
                <span>{templesSectionCount}</span>
              </div>
              <p className="font-display text-base font-semibold mt-1">
                {tr(lang, 'Temples & Basadis', 'ದೇವಾಲಯಗಳು ಮತ್ತು ಬಸದಿಗಳು')}
              </p>
            </button>

            <button
              onClick={() => setCategory('Temple')}
              className={`text-left p-3.5 rounded-lg border transition-colors ${
                category === 'Temple'
                  ? 'bg-[#9A3412] text-white border-[#9A3412] dark:bg-[#D97757] dark:border-[#D97757] dark:text-[#1C1917]'
                  : 'bg-white dark:bg-[#0E1713] border-stone-200 dark:border-[#24382F] hover:border-[#9A3412]'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono-tabular opacity-75">
                <span>{tr(lang, 'SECTION 1', 'ವಿಭಾಗ 1')}</span>
                <span>{templesOnlyCount}</span>
              </div>
              <p className="font-display text-base font-semibold mt-1">
                {tr(lang, 'Temples', 'ದೇವಾಲಯಗಳು')}
              </p>
            </button>

            <button
              onClick={() => setCategory('Jain Basadi')}
              className={`text-left p-3.5 rounded-lg border transition-colors ${
                category === 'Jain Basadi'
                  ? 'bg-[#9A3412] text-white border-[#9A3412] dark:bg-[#D97757] dark:border-[#D97757] dark:text-[#1C1917]'
                  : 'bg-white dark:bg-[#0E1713] border-stone-200 dark:border-[#24382F] hover:border-[#9A3412]'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono-tabular opacity-75">
                <span>{tr(lang, 'SECTION 2', 'ವಿಭಾಗ 2')}</span>
                <span>{basadisOnlyCount}</span>
              </div>
              <p className="font-display text-base font-semibold mt-1">
                {tr(lang, 'Basadis (Jain Temples)', 'ಬಸದಿಗಳು (ಜೈನ ದೇವಾಲಯಗಳು)')}
              </p>
            </button>
          </div>
        </div>
      ) : (
        activeSectionDef.categories.length > 1 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[11px] font-medium text-stone-500 dark:text-stone-400 mr-1">
              {tr(lang, 'Sub-types in this section:', 'ಈ ವಿಭಾಗದ ಉಪ-ಪ್ರಕಾರಗಳು:')}
            </span>
            <button
              onClick={() => setCategory('All')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                category === 'All'
                  ? 'bg-[#9A3412] text-white border-[#9A3412] dark:bg-[#D97757] dark:border-[#D97757] dark:text-[#1C1917]'
                  : 'bg-white dark:bg-[#0E1713] border-stone-300 dark:border-[#2A4237] text-stone-700 dark:text-stone-300 hover:border-[#143628]'
              }`}
            >
              {tr(lang, 'All in Section', 'ಈ ವಿಭಾಗದ ಎಲ್ಲಾ')}
            </button>
            {activeSectionDef.categories.map((subCat) => {
              const subCount = places.filter((p) => p.category === subCat).length;
              const isSelected = category === subCat;
              return (
                <button
                  key={subCat}
                  onClick={() => setCategory(subCat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    isSelected
                      ? 'bg-[#9A3412] text-white border-[#9A3412] dark:bg-[#D97757] dark:border-[#D97757] dark:text-[#1C1917]'
                      : 'bg-white dark:bg-[#0E1713] border-stone-300 dark:border-[#2A4237] text-stone-700 dark:text-stone-300 hover:border-[#143628]'
                  }`}
                >
                  {lang === 'kn' ? CATEGORY_KN[subCat] || subCat : subCat} ({subCount})
                </button>
              );
            })}
          </div>
        )
      )}

      {/* Search & Filter Toolbar */}
      <div className="p-5 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tr(
                lang,
                'Search temples, monuments, wells, lakes, fairgrounds, or addresses...',
                'ದೇವಾಲಯ, ಸ್ಮಾರಕ, ಬಾವಿ, ಕೆರೆ, ಜಾತ್ರಾ ಮೈದಾನ ಅಥವಾ ಸ್ಥಳದ ಹೆಸರು ಹುಡುಕಿ...',
              )}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-sm outline-none focus:border-[#143628]"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-stone-500 dark:text-stone-400 hidden sm:inline">
              {tr(lang, 'Distance from:', 'ದೂರದ ಕೇಂದ್ರ:')}
            </span>
            <select
              value={referenceCenter}
              onChange={(e) => setReferenceCenter(e.target.value as 'mangaluru' | 'moodbidri')}
              className="px-3 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-xs font-medium"
            >
              <option value="mangaluru">{tr(lang, 'Mangaluru Central', 'ಮಂಗಳೂರು ಕೇಂದ್ರ')}</option>
              <option value="moodbidri">{tr(lang, 'Moodbidri Town', 'ಮೂಡುಬಿದಿರೆ ಪಟ್ಟಣ')}</option>
            </select>

            <div className="flex items-center p-1 rounded-lg bg-stone-200/70 dark:bg-[#0E1713] border border-stone-300/60 dark:border-[#24382F]">
              <button
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-white dark:bg-[#1F342B] shadow-xs' : 'text-stone-500'}`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-white dark:bg-[#1F342B] shadow-xs' : 'text-stone-500'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-1">
          <div>
            <label className="block text-[11px] text-stone-500 dark:text-stone-400 mb-1">
              {tr(lang, 'District / Belt', 'ಪ್ರದೇಶ / ತಾಲೂಕು')}
            </label>
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value as 'All' | DistrictName)}
              className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-xs"
            >
              <option value="All">{lang === 'kn' ? DISTRICT_KN.All : 'All Locations'}</option>
              <option value="Moodbidri">{lang === 'kn' ? DISTRICT_KN.Moodbidri : 'Moodbidri'}</option>
              <option value="Mangaluru">{lang === 'kn' ? DISTRICT_KN.Mangaluru : 'Mangaluru'}</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] text-stone-500 dark:text-stone-400 mb-1">
              {tr(lang, 'City Core / 30 km Surround', 'ನಗರ / 30 ಕಿ.ಮೀ ವ್ಯಾಪ್ತಿ')}
            </label>
            <select
              value={beltFilter}
              onChange={(e) => setBeltFilter(e.target.value as 'all' | 'core' | 'surround')}
              className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-xs"
            >
              <option value="all">{tr(lang, 'All Distances (Hub + 30 km)', 'ಎಲ್ಲಾ ದೂರಗಳು (ನಗರ + 30 ಕಿ.ಮೀ)')}</option>
              <option value="core">{tr(lang, 'City Core (≤ 8 km)', 'ನಗರ ಕೇಂದ್ರ (≤ 8 ಕಿ.ಮೀ)')}</option>
              <option value="surround">{tr(lang, '30 km Surround Belt (8–35 km)', '30 ಕಿ.ಮೀ ಸುತ್ತಲಿನ ವಲಯ (8–35 ಕಿ.ಮೀ)')}</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] text-stone-500 dark:text-stone-400 mb-1">
              {tr(lang, 'Specific Category', 'ನಿರ್ದಿಷ್ಟ ವರ್ಗ')}
            </label>
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value as 'All' | HeritageCategory);
              }}
              className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-xs"
            >
              {(activeSectionDef ? ['All', ...activeSectionDef.categories] : categories).map((c) => (
                <option key={c} value={c}>
                  {lang === 'kn' ? CATEGORY_KN[c] || c : c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] text-stone-500 dark:text-stone-400 mb-1">
              {tr(lang, 'Historical Period', 'ಐತಿಹಾಸಿಕ ಕಾಲಘಟ್ಟ')}
            </label>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value as 'All' | HeritagePeriod)}
              className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-xs"
            >
              {periods.map((pr) => (
                <option key={pr} value={pr}>
                  {lang === 'kn' ? PERIOD_KN[pr] || pr : pr}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] text-stone-500 dark:text-stone-400 mb-1">
              {tr(lang, 'Heritage Type', 'ಪರಂಪರೆಯ ಪ್ರಕಾರ')}
            </label>
            <select
              value={heritageType}
              onChange={(e) => setHeritageType(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-xs"
            >
              {['All', 'Sacred', 'Architectural', 'Maritime & Defense', 'Institutional'].map((ht) => (
                <option key={ht} value={ht}>
                  {lang === 'kn' ? HERITAGE_TYPE_KN[ht] || ht : ht}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400 pt-1">
          <span className="tabular-nums">
            {activeSectionDef
              ? tr(
                  lang,
                  `Showing ${filtered.length} places in ${pageHeadingEn}`,
                  `${pageHeadingKn} ವಿಭಾಗದಲ್ಲಿ ${filtered.length} ಸ್ಥಳಗಳನ್ನು ಪ್ರದರ್ಶಿಸಲಾಗುತ್ತಿದೆ`,
                )
              : tr(
                  lang,
                  `Showing ${filtered.length} of ${places.length} verified places`,
                  `${places.length} ದೃಢೀಕೃತ ಸ್ಥಳಗಳಲ್ಲಿ ${filtered.length} ಪ್ರದರ್ಶಿಸಲಾಗುತ್ತಿದೆ`,
                )}
          </span>
          {(query || district !== 'All' || beltFilter !== 'all' || category !== 'All' || period !== 'All' || heritageType !== 'All') && (
            <button
              onClick={clearInnerFilters}
              className="inline-flex items-center gap-1 text-[#9A3412] dark:text-[#D97757] hover:underline font-medium"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{tr(lang, 'Clear Filters', 'ಫಿಲ್ಟರ್ ತೆರವುಗೊಳಿಸಿ')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Section-specific Verified Guide (when viewing a single Places section) */}
      {activeSectionDef && (
        <SectionGuidePanel sectionKey={activeSectionDef.key} lang={lang} />
      )}

      {/* Results: Sectioned Layout or Strictly Isolated Single Section / Two-Section Temples & Basadis */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center rounded-xl border border-stone-200 dark:border-[#24382F] bg-[#FBF9F5] dark:bg-[#14211B] space-y-3">
          <p className="font-display text-2xl">{t(lang, 'noResults')}</p>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            {tr(
              lang,
              'Adjust your district, category, or search term to view documented sites.',
              'ದಾಖಲಿತ ಸ್ಥಳಗಳನ್ನು ನೋಡಲು ಪ್ರದೇಶ, ವರ್ಗ ಅಥವಾ ಹುಡುಕಾಟ ಪದವನ್ನು ಬದಲಾಯಿಸಿ.',
            )}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={clearInnerFilters}
              className="px-4 py-2 rounded-lg bg-[#143628] text-white text-xs font-medium"
            >
              {tr(lang, 'Clear Section Filters', 'ವಿಭಾಗದ ಫಿಲ್ಟರ್ ತೆರವುಗೊಳಿಸಿ')}
            </button>
            {activeSectionDef && (
              <button
                onClick={resetAll}
                className="px-4 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] text-xs font-medium"
              >
                {tr(lang, 'View All Places Sections', 'ಎಲ್ಲಾ ಸ್ಥಳ ವಿಭಾಗಗಳನ್ನು ನೋಡಿ')}
              </button>
            )}
          </div>
        </div>
      ) : showGroupedSections ? (
        <div className="space-y-14">
          {groupedSections.map(({ section, items }) => (
            <section key={section.key} id={`places-sub-${section.key}`} className="space-y-6 scroll-mt-24">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-stone-200 dark:border-[#24382F] pb-4">
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium font-mono-tabular">
                    {tr(lang, `Sub-Category ${section.numberLabel}`, `ಉಪ-ವಿಭಾಗ ${section.numberLabel}`)} · {items.length}{' '}
                    {tr(lang, items.length === 1 ? 'Place' : 'Places', 'ಸ್ಥಳಗಳು')}
                  </p>
                  <h2 className="font-display text-3xl font-semibold text-[#1C1917] dark:text-[#ECE7DC]">
                    {lang === 'kn' ? section.titleKn : section.titleEn}
                  </h2>
                  <p className="text-xs text-stone-600 dark:text-stone-400 max-w-3xl">
                    {lang === 'kn' ? section.subtitleKn : section.subtitleEn}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setActiveSection(section.key);
                    setCategory('All');
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#143628] dark:text-[#7CC49E] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>{tr(lang, 'Open Only This Section', 'ಈ ವಿಭಾಗ ಮಾತ್ರ ತೆರೆಯಿರಿ')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <details className="group rounded-xl border border-stone-200 dark:border-[#24382F] bg-[#FBF9F5] dark:bg-[#14211B]">
                <summary className="cursor-pointer list-none px-4 py-3 flex items-center justify-between gap-3 text-xs font-semibold text-[#143628] dark:text-[#7CC49E]">
                  <span>
                    {tr(
                      lang,
                      `Section Info: Timings, Administration, ${section.key === 'temples' ? 'Prasada / Annadana & Worship Conduct' : 'Fees, Governance & Conduct'}`,
                      `ವಿಭಾಗದ ಮಾಹಿತಿ: ವೇಳಾಪಟ್ಟಿ, ಆಡಳಿತ, ${section.key === 'temples' ? 'ಪ್ರಸಾದ / ಅನ್ನದಾನ ಮತ್ತು ಪೂಜಾ ವಿಧಾನ' : 'ಶುಲ್ಕ, ನಿರ್ವಹಣೆ ಮತ್ತು ನಿಯಮ'}`,
                    )}
                  </span>
                  <span className="text-[11px] text-[#9A3412] dark:text-[#D97757] group-open:hidden">
                    {tr(lang, 'Expand Guide +', 'ವಿವರ ನೋಡಿ +')}
                  </span>
                  <span className="text-[11px] text-[#9A3412] dark:text-[#D97757] hidden group-open:inline">
                    {tr(lang, 'Hide Guide −', 'ಮರೆಮಾಡಿ −')}
                  </span>
                </summary>
                <div className="px-4 pb-4">
                  <SectionGuidePanel sectionKey={section.key} lang={lang} />
                </div>
              </details>

              {section.key === 'temples' ? (
                <div className="space-y-10">
                  {items.some((p) => p.category === 'Temple') && (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-l-4 border-[#9A3412] dark:border-[#D97757] pl-3">
                        <div>
                          <p className="text-[11px] uppercase tracking-wider font-mono-tabular text-[#9A3412] dark:text-[#D97757] font-semibold">
                            {tr(lang, 'Section 01A · Temples', 'ವಿಭಾಗ 01A · ದೇವಾಲಯಗಳು')}
                          </p>
                          <h3 className="font-display text-xl font-semibold">
                            {tr(
                              lang,
                              `Temples (${items.filter((p) => p.category === 'Temple').length})`,
                              `ದೇವಾಲಯಗಳು (${items.filter((p) => p.category === 'Temple').length})`,
                            )}
                          </h3>
                        </div>
                        <button
                          onClick={() => {
                            setActiveSection('temples');
                            setCategory('Temple');
                          }}
                          className="text-xs font-semibold text-[#9A3412] dark:text-[#D97757] hover:underline"
                        >
                          {tr(lang, 'Open Only Temples →', 'ದೇವಾಲಯಗಳು ಮಾತ್ರ ತೆರೆಯಿರಿ →')}
                        </button>
                      </div>
                      {renderCards(items.filter((p) => p.category === 'Temple'))}
                    </div>
                  )}

                  {items.some((p) => p.category === 'Jain Basadi') && (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-l-4 border-[#143628] dark:border-[#6EB28D] pl-3">
                        <div>
                          <p className="text-[11px] uppercase tracking-wider font-mono-tabular text-[#143628] dark:text-[#7CC49E] font-semibold">
                            {tr(lang, 'Section 01B · Basadis', 'ವಿಭಾಗ 01B · ಬಸದಿಗಳು')}
                          </p>
                          <h3 className="font-display text-xl font-semibold">
                            {tr(
                              lang,
                              `Basadis / Jain Temples (${items.filter((p) => p.category === 'Jain Basadi').length})`,
                              `ಬಸದಿಗಳು / ಜೈನ ದೇವಾಲಯಗಳು (${items.filter((p) => p.category === 'Jain Basadi').length})`,
                            )}
                          </h3>
                        </div>
                        <button
                          onClick={() => {
                            setActiveSection('temples');
                            setCategory('Jain Basadi');
                          }}
                          className="text-xs font-semibold text-[#143628] dark:text-[#7CC49E] hover:underline"
                        >
                          {tr(lang, 'Open Only Basadis →', 'ಬಸದಿಗಳು ಮಾತ್ರ ತೆರೆಯಿರಿ →')}
                        </button>
                      </div>
                      {renderCards(items.filter((p) => p.category === 'Jain Basadi'))}
                    </div>
                  )}
                </div>
              ) : (
                renderCards(items)
              )}
            </section>
          ))}
        </div>
      ) : activeSectionDef?.key === 'temples' && category === 'All' ? (
        /* Focused Temples & Basadis Section: Split Strictly into Two Sub-Sections */
        <div className="space-y-12">
          {filteredTemples.length > 0 && (
            <section className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-stone-200 dark:border-[#24382F] pb-3 border-l-4 border-l-[#9A3412] dark:border-l-[#D97757] pl-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium font-mono-tabular">
                    {tr(lang, 'Section 1 of 2 · Temples', 'ವಿಭಾಗ 1 / 2 · ದೇವಾಲಯಗಳು')} · {filteredTemples.length}{' '}
                    {tr(lang, filteredTemples.length === 1 ? 'Place' : 'Places', 'ಸ್ಥಳಗಳು')}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                    {tr(lang, 'Temples', 'ದೇವಾಲಯಗಳು')}
                  </h2>
                </div>
                <button
                  onClick={() => setCategory('Temple')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A3412] dark:text-[#D97757] hover:underline"
                >
                  <span>{tr(lang, 'Show Temples Only', 'ದೇವಾಲಯಗಳು ಮಾತ್ರ ತೋರಿಸಿ')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              {renderCards(filteredTemples)}
            </section>
          )}

          {filteredBasadis.length > 0 && (
            <section className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-stone-200 dark:border-[#24382F] pb-3 border-l-4 border-l-[#143628] dark:border-l-[#6EB28D] pl-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#143628] dark:text-[#7CC49E] font-medium font-mono-tabular">
                    {tr(lang, 'Section 2 of 2 · Basadis', 'ವಿಭಾಗ 2 / 2 · ಬಸದಿಗಳು')} · {filteredBasadis.length}{' '}
                    {tr(lang, filteredBasadis.length === 1 ? 'Place' : 'Places', 'ಸ್ಥಳಗಳು')}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                    {tr(lang, 'Basadis (Jain Temples)', 'ಬಸದಿಗಳು (ಜೈನ ದೇವಾಲಯಗಳು)')}
                  </h2>
                </div>
                <button
                  onClick={() => setCategory('Jain Basadi')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#143628] dark:text-[#7CC49E] hover:underline"
                >
                  <span>{tr(lang, 'Show Basadis Only', 'ಬಸದಿಗಳು ಮಾತ್ರ ತೋರಿಸಿ')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              {renderCards(filteredBasadis)}
            </section>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {activeSectionDef && (
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-stone-200 dark:border-[#24382F] pb-4">
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium font-mono-tabular">
                  {activeSectionDef.key === 'temples' && category === 'Temple'
                    ? tr(lang, `Section ${activeSectionDef.numberLabel} · Sub-Section 1`, `ವಿಭಾಗ ${activeSectionDef.numberLabel} · ಉಪ-ವಿಭಾಗ 1`)
                    : activeSectionDef.key === 'temples' && category === 'Jain Basadi'
                      ? tr(lang, `Section ${activeSectionDef.numberLabel} · Sub-Section 2`, `ವಿಭಾಗ ${activeSectionDef.numberLabel} · ಉಪ-ವಿಭಾಗ 2`)
                      : tr(lang, `Section ${activeSectionDef.numberLabel}`, `ವಿಭಾಗ ${activeSectionDef.numberLabel}`)}{' '}
                  · {filtered.length} {tr(lang, filtered.length === 1 ? 'Place' : 'Places', 'ಸ್ಥಳಗಳು')}
                </p>
                <h2 className="font-display text-3xl font-semibold">
                  {tr(lang, pageHeadingEn, pageHeadingKn)}
                </h2>
              </div>
              {activeSectionDef.key === 'temples' && category !== 'All' && (
                <button
                  onClick={() => setCategory('All')}
                  className="text-xs font-semibold text-[#143628] dark:text-[#7CC49E] hover:underline"
                >
                  {tr(lang, 'Show Both Temples & Basadis →', 'ದೇವಾಲಯಗಳು ಮತ್ತು ಬಸದಿಗಳು ಎರಡನ್ನೂ ನೋಡಿ →')}
                </button>
              )}
            </div>
          )}

          {renderCards(filtered)}
        </div>
      )}

      <VisitorEssentialsBlock lang={lang} compact onNavigate={onNavigate} />
    </div>
  );
};
