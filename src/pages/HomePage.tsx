import React, { useState } from 'react';
import {
  ArrowRight,
  Compass,
  Map as MapIcon,
  Calendar,
  Mic,
  Camera,
  Languages as LanguagesIcon,
  Clock,
  Sparkles,
  Music,
  Drum,
} from 'lucide-react';
import {
  AppPage,
  ArchivePhotoItem,
  FestivalItem,
  FestivalSongItem,
  HeritageCategory,
  HeritagePlace,
  LanguageCode,
  LanguageItem,
  OralHistoryItem,
  PerformingArtItem,
  PlaceSectionKey,
  TimelineEventItem,
} from '../types/heritage';
import { HeritageCard } from '../components/HeritageCard';
import { HeritageMedia } from '../components/MuseumArtwork';
import { VisitorEssentialsBlock } from '../components/VisitorEssentialsBlock';
import { PLACE_SECTIONS } from '../data/placeSections';
import { CATEGORY_KN, DISTRICT_KN, PERIOD_KN, t, tr } from '../i18n/translations';
import { publicAssetUrl } from '../utils/publicAssetUrl';

interface HomePageProps {
  lang: LanguageCode;
  places: HeritagePlace[];
  festivals: FestivalItem[];
  arts: PerformingArtItem[];
  festivalSongs: FestivalSongItem[];
  languages: LanguageItem[];
  archive: ArchivePhotoItem[];
  oralHistories: OralHistoryItem[];
  timeline: TimelineEventItem[];
  favourites: string[];
  onToggleFavourite: (id: string) => void;
  onSelectPlace: (id: string) => void;
  onNavigate: (page: AppPage, opts?: { category?: HeritageCategory; section?: PlaceSectionKey; hash?: string }) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  places,
  festivals,
  arts,
  festivalSongs,
  languages,
  archive,
  oralHistories,
  timeline,
  favourites,
  onToggleFavourite,
  onSelectPlace,
  onNavigate,
}) => {
  const [activePlaceTab, setActivePlaceTab] = useState<PlaceSectionKey>('all');
  const [templesSubFilter, setTemplesSubFilter] = useState<'both' | 'Temple' | 'Jain Basadi'>('both');

  const featuredIds = [
    'saavira-kambada-basadi',
    'mangaladevi-temple',
    'karkala-bahubali-chaturmukha-basadi',
    'kadri-saptateertha-wells',
    'gujjarakere-lake',
    'car-street-rathabeedi-mangaluru',
  ];
  const featured = featuredIds
    .map((id) => places.find((p) => p.id === id))
    .filter((p): p is HeritagePlace => Boolean(p));

  const activeSectionObj = PLACE_SECTIONS.find((sec) => sec.key === activePlaceTab);
  const tabFilteredPlaces = activeSectionObj
    ? places.filter((p) => {
        if (!activeSectionObj.categories.includes(p.category)) return false;
        if (activePlaceTab === 'temples' && templesSubFilter !== 'both') {
          return p.category === templesSubFilter;
        }
        return true;
      })
    : featured;

  const templePlaces = places.filter((p) => p.category === 'Temple');
  const basadiPlaces = places.filter((p) => p.category === 'Jain Basadi');

  const displayedCards = activePlaceTab === 'all' ? featured : tabFilteredPlaces.slice(0, 6);
  const morePlaces =
    activePlaceTab === 'all'
      ? places.filter((p) => !featuredIds.includes(p.id))
      : tabFilteredPlaces.slice(6);

  const spotlight = places[0];

  const dances = arts.filter((a) => a.artGroup === 'dance');
  const musicList = arts.filter((a) => a.artGroup === 'music');

  const placeTabs: { key: PlaceSectionKey; labelEn: string; labelKn: string; count: number }[] = [
    { key: 'all', labelEn: 'Featured Highlights', labelKn: 'ಪ್ರಮುಖ ಸ್ಥಳಗಳು', count: places.length },
    ...PLACE_SECTIONS.map((sec) => ({
      key: sec.key as PlaceSectionKey,
      labelEn: sec.titleEn,
      labelKn: sec.titleKn,
      count: places.filter((p) => sec.categories.includes(p.category)).length,
    })),
  ];

  const categories: { key: HeritageCategory; count: number; noteEn: string; noteKn: string }[] = [
    {
      key: 'Temple',
      count: places.filter((p) => p.category === 'Temple').length,
      noteEn: 'Ancient Alupa, riverside island & car-street temples',
      noteKn: 'ಪ್ರಾಚೀನ ಆಳುಪ, ನದಿ ದ್ವೀಪ ಮತ್ತು ರಥಬೀದಿ ದೇವಾಲಯಗಳು',
    },
    {
      key: 'Jain Basadi',
      count: places.filter((p) => p.category === 'Jain Basadi').length,
      noteEn: 'Moodbidri’s monumental stone & timber shrines',
      noteKn: 'ಮೂಡುಬಿದಿರೆಯ ಭವ್ಯ ಕಲ್ಲು ಮತ್ತು ಮರದ ಬಸದಿಗಳು',
    },
    {
      key: 'Monument',
      count: places.filter((p) => p.category === 'Monument').length,
      noteEn: 'Monolithic Manastambha pillars & civic clock towers',
      noteKn: 'ಏಕಶಿಲಾ ಮಾನಸ್ತಂಭಗಳು ಮತ್ತು ನಾಗರಿಕ ಸ್ಮಾರಕಗಳು',
    },
    {
      key: 'Well & Tank',
      count: places.filter((p) => p.category === 'Well & Tank').length,
      noteEn: 'Perennial spring pushkarinis & laterite stepped wells',
      noteKn: 'ನೈಸರ್ಗಿಕ ಬುಗ್ಗೆ ಪುಷ್ಕರಣಿಗಳು ಮತ್ತು ಮೆಟ್ಟಿಲು ಬಾವಿಗಳು',
    },
    {
      key: 'Lake',
      count: places.filter((p) => p.category === 'Lake').length,
      noteEn: 'Historic freshwater lakes & Kambala water basins',
      noteKn: 'ಐತಿಹಾಸಿಕ ಸಿಹಿನೀರಿನ ಕೆರೆಗಳು ಮತ್ತು ಕಂಬಳ ಸರೋವರಗಳು',
    },
    {
      key: 'Fairground & Gathering',
      count: places.filter((p) => p.category === 'Fairground & Gathering').length,
      noteEn: 'Famous Jatre streets, public maidans & beach plazas',
      noteKn: 'ಪ್ರಸಿದ್ಧ ಜಾತ್ರಾ ಬೀದಿ, ಮೈದಾನ ಮತ್ತು ಸಾರ್ವಜನಿಕ ತಾಣಗಳು',
    },
    {
      key: 'Fort',
      count: places.filter((p) => p.category === 'Fort').length,
      noteEn: 'Laterite coastal watchtowers & estuary defence',
      noteKn: 'ಜಂಬಿಟ್ಟಿಗೆ ಕಲ್ಲಿನ ಕಡಲ ಕಾವಲು ಕೋಟೆಗಳು',
    },
    {
      key: 'Church',
      count: places.filter((p) => p.category === 'Church').length,
      noteEn: 'Frescoes, historic domes & coastal parishes',
      noteKn: 'ಭಿತ್ತಿಚಿತ್ರಗಳು, ಗುಮ್ಮಟಗಳು ಮತ್ತು ಐತಿಹಾಸಿಕ ಚರ್ಚ್‌ಗಳು',
    },
    {
      key: 'Mosque',
      count: places.filter((p) => p.category === 'Mosque').length,
      noteEn: 'Vernacular timber coastal craftsmanship',
      noteKn: 'ಸಾಂಪ್ರದಾಯಿಕ ಮರದ ಕೆತ್ತನೆಯ ಕರಾವಳಿ ಮಸೀದಿಗಳು',
    },
    {
      key: 'Historic Port',
      count: places.filter((p) => p.category === 'Historic Port').length,
      noteEn: 'Indian Ocean spice, tile & coffee wharves',
      noteKn: 'ಮಸಾಲೆ, ಹಂಚು ಮತ್ತು ಕಾಫಿ ವಾಣಿಜ್ಯದ ಹಳೆಯ ಬಂದರು',
    },
    {
      key: 'Museum',
      count: places.filter((p) => p.category === 'Museum').length,
      noteEn: 'Sculptures, Guttu manors & civic collections',
      noteKn: 'ಶಿಲ್ಪಗಳು, ಗುತ್ತು ಮನೆ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಸಂಗ್ರಹ',
    },
    {
      key: 'Cultural Landmark',
      count: places.filter((p) => p.category === 'Cultural Landmark').length,
      noteEn: 'Royal Chowta palaces, lighthouses & coastal capitals',
      noteKn: 'ಚೌಟ ಅರಮನೆಗಳು, ದೀಪಸ್ತಂಭಗಳು ಮತ್ತು ರಾಜಧಾನಿ ತಾಣಗಳು',
    },
  ];

  return (
    <div className="space-y-20 pb-8">
      {/* Hero Section */}
      <section className="relative border-b border-stone-200 dark:border-[#24382F] bg-[#FBF9F5] dark:bg-[#111C17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs tracking-widest uppercase text-[#9A3412] dark:text-[#D97757] font-medium">
                {t(lang, 'heroKicker')}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-tight leading-[1.08] text-balance text-[#1C1917] dark:text-[#ECE7DC]">
                {t(lang, 'heroTitle')}
              </h1>
              <p className="text-base sm:text-lg text-stone-600 dark:text-stone-300 leading-relaxed max-w-xl">
                {t(lang, 'heroSubtitle')}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => onNavigate('explorer')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#143628] hover:bg-[#1B4332] dark:bg-[#2D6A4F] dark:hover:bg-[#40916C] text-white text-sm font-medium transition-colors"
                >
                  <span>{t(lang, 'ctaExploreHeritage')}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onNavigate('map')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-stone-300 dark:border-[#2F4B3E] hover:bg-stone-100 dark:hover:bg-[#192821] text-sm font-medium transition-colors"
                >
                  <MapIcon className="w-4 h-4 text-[#9A3412] dark:text-[#D97757]" />
                  <span>{t(lang, 'ctaViewMap')}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col">
              <div className="relative flex-1 rounded-xl overflow-hidden border border-stone-200 dark:border-[#24382F]">
                <HeritageMedia
                  src={publicAssetUrl('/images/heritage/saavira-kambada-basadi.jpg')}
                  alt={tr(lang, 'Saavira Kambada Basadi in Moodbidri, Karnataka', 'ಮೂಡುಬಿದಿರೆಯ ಸಾವಿರ ಕಂಬದ ಬಸದಿ')}
                  title={tr(lang, 'Saavira Kambada Basadi', 'ಸಾವಿರ ಕಂಬದ ಬಸದಿ')}
                  category={tr(lang, 'Moodbidri · 1430 CE', 'ಮೂಡುಬಿದಿರೆ · ಕ್ರಿ.ಶ. 1430')}
                  aspectClass="aspect-[16/10] lg:h-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 text-white">
                  <p className="text-xs text-stone-200 font-mono-tabular">
                    {tr(lang, 'Fig. 1 · Moodbidri · KHE-MDB-001', 'ಚಿತ್ರ 1 · ಮೂಡುಬಿದಿರೆ · KHE-MDB-001')}
                  </p>
                  <p className="font-display text-xl font-semibold">
                    {tr(
                      lang,
                      'Tribhuvana Tilaka Chudamani Basadi (Saavira Kambada)',
                      'ತ್ರಿಭುವನ ತಿಲಕ ಚೂಡಾಮಣಿ ಬಸದಿ (ಸಾವಿರ ಕಂಬದ ಬಸದಿ)',
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Operational Utility & Scope Ribbon */}
          <div className="mt-10 pt-6 border-t border-stone-200 dark:border-[#24382F] grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
            <div>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                {tr(lang, 'Places Registry', 'ಸ್ಥಳಗಳ ಸಂಗ್ರಹ')}
              </p>
              <p className="font-display text-2xl font-semibold tabular-nums mt-0.5">
                {places.length} {tr(lang, 'Historical Places', 'ಐತಿಹಾಸಿಕ ಸ್ಥಳಗಳು')}
              </p>
            </div>
            <div>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                {tr(lang, 'Dances & Music', 'ನೃತ್ಯ ಮತ್ತು ಸಂಗೀತ')}
              </p>
              <p className="font-display text-2xl font-semibold tabular-nums mt-0.5">
                {dances.length} {tr(lang, 'Dances', 'ನೃತ್ಯಗಳು')} · {musicList.length} {tr(lang, 'Music', 'ಸಂಗೀತ')}
              </p>
            </div>
            <div>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                {tr(lang, 'Festivals & Songs', 'ಹಬ್ಬಗಳು ಮತ್ತು ಹಾಡುಗಳು')}
              </p>
              <p className="font-display text-2xl font-semibold tabular-nums mt-0.5">
                {festivals.length} {tr(lang, 'Festivals', 'ಹಬ್ಬಗಳು')} · {festivalSongs.length} {tr(lang, 'Songs', 'ಹಾಡುಗಳು')}
              </p>
            </div>
            <div>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                {tr(lang, 'Coastal Languages', 'ಕರಾವಳಿ ಭಾಷೆಗಳು')}
              </p>
              <p className="font-display text-2xl font-semibold tabular-nums mt-0.5">
                {languages.length} {tr(lang, 'Regional Tongues', 'ಪ್ರಾದೇಶಿಕ ಭಾಷೆಗಳು')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Centerpiece Section: Places (Temples, Monuments, Wells, Lakes & Fairgrounds) */}
      <section id="places-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 dark:border-[#24382F] pb-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium">
              {tr(
                lang,
                'Core Portal Section · Historical Buildings, Water Heritage & Gathering Places',
                'ಪ್ರಮುಖ ವಿಭಾಗ · ಐತಿಹಾಸಿಕ ಕಟ್ಟಡಗಳು, ಜಲ ಪರಂಪರೆ ಮತ್ತು ಜನಪ್ರಿಯ ತಾಣಗಳು',
              )}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-1">
              {t(lang, 'featuredPlaces')}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {activePlaceTab !== 'all' && (
              <button
                onClick={() => onNavigate('explorer', { section: activePlaceTab })}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9A3412] dark:text-[#D97757] hover:underline whitespace-nowrap shrink-0"
              >
                <span>{tr(lang, 'Open This Section in Places', 'ಈ ವಿಭಾಗವನ್ನು ತೆರೆಯಿರಿ')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => onNavigate('explorer')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#143628] dark:text-[#7CC49E] hover:underline whitespace-nowrap shrink-0"
            >
              <span>
                {tr(lang, `Open Places Section (${places.length})`, `ಸ್ಥಳಗಳ ವಿಭಾಗ ತೆರೆಯಿರಿ (${places.length})`)}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Place Type Tabs */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            {placeTabs.map((tab) => {
              const active = activePlaceTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => {
                    setActivePlaceTab(tab.key);
                    setTemplesSubFilter('both');
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#143628] text-white border-[#143628] dark:bg-[#2D6A4F] dark:border-[#2D6A4F]'
                      : 'bg-[#FBF9F5] dark:bg-[#14211B] border-stone-200 dark:border-[#24382F] text-stone-700 dark:text-stone-300 hover:border-[#143628] dark:hover:border-[#6EB28D]'
                  }`}
                >
                  {tr(lang, tab.labelEn, tab.labelKn)}{' '}
                  <span className="opacity-75 font-mono-tabular">({tab.count})</span>
                </button>
              );
            })}
          </div>

          {activePlaceTab === 'temples' && (
            <div className="flex flex-wrap items-center gap-2 p-3 rounded-lg bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F]">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 mr-1">
                {tr(lang, 'Two Sections:', 'ಎರಡು ವಿಭಾಗಗಳು:')}
              </span>
              <button
                onClick={() => setTemplesSubFilter('both')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                  templesSubFilter === 'both'
                    ? 'bg-[#143628] text-white border-[#143628] dark:bg-[#2D6A4F] dark:border-[#2D6A4F]'
                    : 'bg-white dark:bg-[#0E1713] border-stone-200 dark:border-[#24382F] text-stone-700 dark:text-stone-300'
                }`}
              >
                {tr(lang, `Both (${templePlaces.length + basadiPlaces.length})`, `ಎರಡೂ (${templePlaces.length + basadiPlaces.length})`)}
              </button>
              <button
                onClick={() => setTemplesSubFilter('Temple')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                  templesSubFilter === 'Temple'
                    ? 'bg-[#9A3412] text-white border-[#9A3412] dark:bg-[#D97757] dark:border-[#D97757] dark:text-[#1C1917]'
                    : 'bg-white dark:bg-[#0E1713] border-stone-200 dark:border-[#24382F] text-stone-700 dark:text-stone-300'
                }`}
              >
                {tr(lang, `1. Temples (${templePlaces.length})`, `1. ದೇವಾಲಯಗಳು (${templePlaces.length})`)}
              </button>
              <button
                onClick={() => setTemplesSubFilter('Jain Basadi')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                  templesSubFilter === 'Jain Basadi'
                    ? 'bg-[#9A3412] text-white border-[#9A3412] dark:bg-[#D97757] dark:border-[#D97757] dark:text-[#1C1917]'
                    : 'bg-white dark:bg-[#0E1713] border-stone-200 dark:border-[#24382F] text-stone-700 dark:text-stone-300'
                }`}
              >
                {tr(lang, `2. Basadis (${basadiPlaces.length})`, `2. ಬಸದಿಗಳು (${basadiPlaces.length})`)}
              </button>
            </div>
          )}
        </div>

        {activePlaceTab === 'temples' && templesSubFilter === 'both' ? (
          <div className="space-y-10">
            {/* Section 1: Temples */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-2 border-l-4 border-[#9A3412] dark:border-[#D97757] pl-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wider font-mono-tabular text-[#9A3412] dark:text-[#D97757] font-semibold">
                    {tr(lang, 'Section 1 of 2 · Temples', 'ವಿಭಾಗ 1 / 2 · ದೇವಾಲಯಗಳು')}
                  </p>
                  <h3 className="font-display text-2xl font-semibold">
                    {tr(lang, `Temples (${templePlaces.length})`, `ದೇವಾಲಯಗಳು (${templePlaces.length})`)}
                  </h3>
                </div>
                <button
                  onClick={() => onNavigate('explorer', { section: 'temples', category: 'Temple' })}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A3412] dark:text-[#D97757] hover:underline"
                >
                  <span>{tr(lang, `Open Only Temples (${templePlaces.length})`, `ದೇವಾಲಯಗಳು ಮಾತ್ರ ತೆರೆಯಿರಿ (${templePlaces.length})`)}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {templePlaces.slice(0, 6).map((place) => (
                  <HeritageCard
                    key={place.id}
                    place={place}
                    lang={lang}
                    isFavourite={favourites.includes(place.id)}
                    onToggleFavourite={onToggleFavourite}
                    onSelect={onSelectPlace}
                  />
                ))}
              </div>
            </div>

            {/* Section 2: Basadis */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-2 border-l-4 border-[#143628] dark:border-[#6EB28D] pl-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wider font-mono-tabular text-[#143628] dark:text-[#7CC49E] font-semibold">
                    {tr(lang, 'Section 2 of 2 · Basadis', 'ವಿಭಾಗ 2 / 2 · ಬಸದಿಗಳು')}
                  </p>
                  <h3 className="font-display text-2xl font-semibold">
                    {tr(lang, `Basadis / Jain Temples (${basadiPlaces.length})`, `ಬಸದಿಗಳು / ಜೈನ ದೇವಾಲಯಗಳು (${basadiPlaces.length})`)}
                  </h3>
                </div>
                <button
                  onClick={() => onNavigate('explorer', { section: 'temples', category: 'Jain Basadi' })}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#143628] dark:text-[#7CC49E] hover:underline"
                >
                  <span>{tr(lang, `Open Only Basadis (${basadiPlaces.length})`, `ಬಸದಿಗಳು ಮಾತ್ರ ತೆರೆಯಿರಿ (${basadiPlaces.length})`)}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {basadiPlaces.map((place) => (
                  <HeritageCard
                    key={place.id}
                    place={place}
                    lang={lang}
                    isFavourite={favourites.includes(place.id)}
                    onToggleFavourite={onToggleFavourite}
                    onSelect={onSelectPlace}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedCards.map((place) => (
                <HeritageCard
                  key={place.id}
                  place={place}
                  lang={lang}
                  isFavourite={favourites.includes(place.id)}
                  onToggleFavourite={onToggleFavourite}
                  onSelect={onSelectPlace}
                />
              ))}
            </div>

            {/* Additional Places Directory Strip */}
            {morePlaces.length > 0 && (
              <div className="p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-2xl font-semibold">
                    {activeSectionObj
                      ? tr(
                          lang,
                          `More in ${
                            activePlaceTab === 'temples' && templesSubFilter === 'Temple'
                              ? 'Temples'
                              : activePlaceTab === 'temples' && templesSubFilter === 'Jain Basadi'
                                ? 'Basadis'
                                : activeSectionObj.titleEn
                          }`,
                          `${
                            activePlaceTab === 'temples' && templesSubFilter === 'Temple'
                              ? 'ದೇವಾಲಯಗಳು'
                              : activePlaceTab === 'temples' && templesSubFilter === 'Jain Basadi'
                                ? 'ಬಸದಿಗಳು'
                                : activeSectionObj.titleKn
                          } ವಿಭಾಗದ ಇನ್ನಷ್ಟು ಸ್ಥಳಗಳು`,
                        )
                      : t(lang, 'morePlacesTitle')}
                  </h3>
                  <button
                    onClick={() => onNavigate('map')}
                    className="text-xs font-semibold text-[#9A3412] dark:text-[#D97757] hover:underline"
                  >
                    {tr(lang, 'Locate on Interactive Map →', 'ನಕ್ಷೆಯಲ್ಲಿ ಸ್ಥಳಗಳನ್ನು ನೋಡಿ →')}
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {morePlaces.slice(0, 12).map((p) => (
                    <button
                      key={p.id}
                      onClick={() => onSelectPlace(p.id)}
                      className="text-left p-3.5 rounded-lg bg-[#F7F4EE] dark:bg-[#0E1713] border border-stone-200/80 dark:border-[#24382F] hover:border-[#143628] dark:hover:border-[#6EB28D] transition-colors flex items-start justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#1C1917] dark:text-[#ECE7DC] truncate">
                          {p.name}
                        </p>
                        <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5 truncate">
                          {lang === 'kn' ? DISTRICT_KN[p.district] : p.district} ·{' '}
                          {lang === 'kn' ? CATEGORY_KN[p.category] : p.category}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
                    </button>
                  ))}
                </div>
                {morePlaces.length > 12 && (
                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={() =>
                        onNavigate(
                          'explorer',
                          activePlaceTab === 'all'
                            ? undefined
                            : activePlaceTab === 'temples' && templesSubFilter !== 'both'
                              ? { section: 'temples', category: templesSubFilter }
                              : { section: activePlaceTab },
                        )
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#143628] dark:text-[#7CC49E] hover:underline"
                    >
                      <span>
                        {tr(
                          lang,
                          `Open Full Section in Places →`,
                          `ಸ್ಥಳಗಳಲ್ಲಿ ಸಂಪೂರ್ಣ ವಿಭಾಗವನ್ನು ತೆರೆಯಿರಿ →`,
                        )}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </section>

      {/* Explore Places by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-stone-200 dark:border-[#24382F] pb-4">
          <p className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
            {tr(lang, 'Typological Index', 'ವರ್ಗೀಕೃತ ಸ್ಥಳಗಳ ಸೂಚಿ')}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-1">
            {t(lang, 'exploreByCategory')}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => onNavigate('explorer', { category: cat.key })}
              className="text-left p-5 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] hover:border-[#143628] dark:hover:border-[#6EB28D] transition-colors flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-xl font-semibold">
                  {lang === 'kn' ? CATEGORY_KN[cat.key] || cat.key : cat.key}
                </span>
                <span className="text-xs font-mono-tabular text-stone-500 dark:text-stone-400 shrink-0">
                  {cat.count}
                </span>
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                {lang === 'kn' ? cat.noteKn : cat.noteEn}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Heritage of the Month */}
      {spotlight && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <HeritageMedia
                src={spotlight.imageUrl}
                alt={spotlight.name}
                title={spotlight.name}
                category={spotlight.accessionNumber}
                aspectClass="aspect-[4/3]"
                className="rounded-lg"
              />
            </div>
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium">
                {t(lang, 'featuredOfMonth')} · {lang === 'kn' ? DISTRICT_KN[spotlight.district] : spotlight.district}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#ECE7DC]">
                {spotlight.name}
              </h2>
              <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed max-w-2xl">
                {spotlight.history}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-stone-500 dark:text-stone-400">
                <span>
                  {tr(lang, 'Period', 'ಕಾಲಘಟ್ಟ')}: {lang === 'kn' ? PERIOD_KN[spotlight.period] || spotlight.period : spotlight.period}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {tr(lang, 'Established', 'ಸ್ಥಾಪನೆ')}: {spotlight.established}
                </span>
              </div>
              <div className="pt-2">
                <button
                  onClick={() => onSelectPlace(spotlight.id)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#143628] hover:bg-[#1B4332] dark:bg-[#2D6A4F] text-white text-xs font-medium transition-colors"
                >
                  <span>{tr(lang, 'Examine Full Architectural Record', 'ಪೂರ್ಣ ವಾಸ್ತುಶಿಲ್ಪ ದಾಖಲೆ ನೋಡಿ')}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Separate Section 1: Traditional Dances & Section 2: Folk Music */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Section 1: Dances */}
        <div className="lg:col-span-6 p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-end justify-between border-b border-stone-200 dark:border-[#24382F] pb-3">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium flex items-center gap-1.5">
                  <Drum className="w-3.5 h-3.5" />
                  <span>{tr(lang, 'Section 1 · Stage & Folk Choreography', 'ವಿಭಾಗ 1 · ನೃತ್ಯ ಪರಂಪರೆ')}</span>
                </p>
                <h2 className="font-display text-3xl font-semibold mt-1">
                  {t(lang, 'dancesTitle')}
                </h2>
              </div>
              <button
                onClick={() => onNavigate('dances')}
                className="text-xs font-semibold text-[#143628] dark:text-[#7CC49E] hover:underline whitespace-nowrap shrink-0"
              >
                {tr(lang, `All ${dances.length} Dances →`, `ಎಲ್ಲಾ ${dances.length} ನೃತ್ಯಗಳು →`)}
              </button>
            </div>

            <HeritageMedia
              src={publicAssetUrl('/images/heritage/art-yakshagana.jpg')}
              alt={tr(lang, 'Yakshagana Thenkuthittu artist', 'ತೆಂಕುತಿಟ್ಟು ಯಕ್ಷಗಾನ ಕಲಾವಿದರು')}
              title={tr(lang, 'Yakshagana, Pili Nalike & Folk Dances', 'ಯಕ್ಷಗಾನ, ಪಿಲಿ ನಲಿಕೆ ಮತ್ತು ಜಾನಪದ ನೃತ್ಯಗಳು')}
              aspectClass="aspect-[16/9]"
              className="rounded-lg"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {dances.slice(0, 6).map((dance) => (
                <button
                  key={dance.id}
                  onClick={() => onNavigate('dances')}
                  className="text-left p-3 rounded-lg bg-[#F7F4EE] dark:bg-[#0E1713] border border-stone-200/80 dark:border-[#24382F] hover:border-[#143628] transition-colors"
                >
                  <p className="font-semibold text-[#1C1917] dark:text-[#ECE7DC] truncate">
                    {dance.name}
                  </p>
                  <p className="text-stone-500 dark:text-stone-400 mt-0.5 truncate">
                    {dance.instruments.slice(0, 2).join(', ')}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => onNavigate('dances')}
            className="w-full py-2.5 rounded-lg bg-[#143628] hover:bg-[#1B4332] dark:bg-[#2D6A4F] text-white text-xs font-semibold transition-colors"
          >
            {tr(lang, 'Open Dances Gallery & Rhythm Previews', 'ನೃತ್ಯ ವಿಭಾಗ ಮತ್ತು ಲಯಗಳನ್ನು ತೆರೆಯಿರಿ')}
          </button>
        </div>

        {/* Section 2: Music */}
        <div className="lg:col-span-6 p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-end justify-between border-b border-stone-200 dark:border-[#24382F] pb-3">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium flex items-center gap-1.5">
                  <Music className="w-3.5 h-3.5" />
                  <span>{tr(lang, 'Section 2 · Vocal Epics & Instruments', 'ವಿಭಾಗ 2 · ಸಂಗೀತ ಪರಂಪರೆ')}</span>
                </p>
                <h2 className="font-display text-3xl font-semibold mt-1">
                  {t(lang, 'musicTitle')}
                </h2>
              </div>
              <button
                onClick={() => onNavigate('music')}
                className="text-xs font-semibold text-[#143628] dark:text-[#7CC49E] hover:underline whitespace-nowrap shrink-0"
              >
                {tr(lang, `All ${musicList.length} Music Forms →`, `ಎಲ್ಲಾ ${musicList.length} ಸಂಗೀತ ಪ್ರಕಾರಗಳು →`)}
              </button>
            </div>

            <div className="divide-y divide-stone-200 dark:divide-[#24382F]">
              {musicList.map((m) => (
                <button
                  key={m.id}
                  onClick={() => onNavigate('music')}
                  className="w-full py-3.5 text-left hover:bg-[#F7F4EE] dark:hover:bg-[#0E1713] px-2 rounded transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-xl font-semibold text-[#1C1917] dark:text-[#ECE7DC]">
                      {m.name}
                    </p>
                    <ArrowRight className="w-4 h-4 text-stone-400 shrink-0" />
                  </div>
                  <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 line-clamp-2">
                    {m.description}
                  </p>
                  <p className="text-[11px] text-[#9A3412] dark:text-[#D97757] mt-1">
                    {m.instruments.join(' · ')}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => onNavigate('music')}
            className="w-full py-2.5 rounded-lg border border-[#143628] dark:border-[#6EB28D] text-[#143628] dark:text-[#7CC49E] text-xs font-semibold hover:bg-[#143628] hover:text-white dark:hover:bg-[#2D6A4F] transition-colors"
          >
            {tr(lang, 'Explore Music & Festival Songs', 'ಸಂಗೀತ ಮತ್ತು ಹಬ್ಬದ ಹಾಡುಗಳನ್ನು ಅನ್ವೇಷಿಸಿ')}
          </button>
        </div>
      </section>

      {/* Festivals & Cultural Songs Used During Festivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-end justify-between border-b border-stone-200 dark:border-[#24382F] pb-3">
            <div>
              <p className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
                {tr(lang, 'Living Traditions', 'ಜೀವಂತ ಸಂಪ್ರದಾಯಗಳು')}
              </p>
              <h2 className="font-display text-3xl font-semibold mt-1">
                {t(lang, 'festivalsTitle')}
              </h2>
            </div>
            <button
              onClick={() => onNavigate('culture')}
              className="text-xs font-semibold text-[#143628] dark:text-[#7CC49E] hover:underline whitespace-nowrap shrink-0"
            >
              {tr(lang, 'View Calendar →', 'ಕ್ಯಾಲೆಂಡರ್ ನೋಡಿ →')}
            </button>
          </div>
          <div className="divide-y divide-stone-200 dark:divide-[#24382F] bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] rounded-xl px-5">
            {festivals.slice(0, 5).map((fest) => (
              <div key={fest.id} className="py-4 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold">{fest.name}</h3>
                  <span className="text-xs text-[#9A3412] dark:text-[#D97757]">
                    {fest.monthWindow}
                  </span>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2">
                  {fest.culturalMeaning}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-end justify-between border-b border-stone-200 dark:border-[#24382F] pb-3">
            <div>
              <p className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
                {tr(lang, 'Oral & Ritual Song Repertoire', 'ಹಬ್ಬ ಮತ್ತು ಆಚರಣೆಗಳ ಹಾಡುಗಳು')}
              </p>
              <h2 className="font-display text-3xl font-semibold mt-1">
                {t(lang, 'festivalSongsTitle')}
              </h2>
            </div>
            <button
              onClick={() => onNavigate('culture')}
              className="text-xs font-semibold text-[#143628] dark:text-[#7CC49E] hover:underline whitespace-nowrap shrink-0"
            >
              {tr(lang, `All ${festivalSongs.length} Songs →`, `ಎಲ್ಲಾ ${festivalSongs.length} ಹಾಡುಗಳು →`)}
            </button>
          </div>
          <div className="divide-y divide-stone-200 dark:divide-[#24382F] bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] rounded-xl px-5">
            {festivalSongs.slice(0, 5).map((song) => (
              <button
                key={song.id}
                onClick={() => onNavigate('culture')}
                className="w-full text-left py-4 space-y-1 hover:opacity-85 transition-opacity"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold">{song.title}</h3>
                  <span className="text-xs text-[#9A3412] dark:text-[#D97757] shrink-0">
                    {song.festivalName}
                  </span>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2">
                  {song.culturalContext}
                </p>
                <p className="text-[11px] text-stone-500 dark:text-stone-400">
                  {song.language} · {song.instruments.join(', ')}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Languages of Coastal Karnataka */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 dark:border-[#24382F] pb-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
              {tr(lang, 'Multilingual Heritage', 'ಬಹುಭಾಷಾ ಪರಂಪರೆ')}
            </p>
            <h2 className="font-display text-3xl font-semibold mt-1">
              {t(lang, 'languagesTitle')}
            </h2>
          </div>
          <button
            onClick={() => onNavigate('languages')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#143628] dark:text-[#7CC49E] hover:underline"
          >
            <LanguagesIcon className="w-4 h-4" />
            <span>{tr(lang, 'Open Phrase & Script Guide', 'ಪದಕೋಶ ಮತ್ತು ಲಿಪಿ ಮಾರ್ಗದರ್ಶಿ ತೆರೆಯಿರಿ')}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {languages.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate('languages')}
              className="text-left p-5 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] hover:border-[#143628] dark:hover:border-[#6EB28D] transition-colors space-y-2"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl font-semibold">{item.name}</h3>
                <span className="text-sm text-[#9A3412] dark:text-[#D97757]">{item.nativeName}</span>
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2">
                {item.regionAndBackground}
              </p>
              <p className="text-xs font-medium text-[#143628] dark:text-[#7CC49E] pt-1">
                {tr(lang, 'Greeting', 'ಅಭಿವಂದನೆ')}: {item.greetings[0]?.phrase} ({item.greetings[0]?.transliteration})
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Historical Archive & Oral Histories Pair */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
              <Camera className="w-4 h-4" />
              <span>
                {archive.length} {tr(lang, 'Cataloged Archival Plates', 'ಸಂಗ್ರಹಿತ ಐತಿಹಾಸಿಕ ಫಲಕಗಳು')}
              </span>
            </div>
            <button
              onClick={() => onNavigate('archive')}
              className="text-xs font-semibold text-[#143628] dark:text-[#7CC49E] hover:underline"
            >
              {tr(lang, 'Open Archive →', 'ಸಂಗ್ರಹಾಲಯ ತೆರೆಯಿರಿ →')}
            </button>
          </div>
          <h2 className="font-display text-3xl font-semibold">{t(lang, 'archiveTitle')}</h2>
          <HeritageMedia
            src={publicAssetUrl('/images/heritage/arch-kadri-dpla.jpg')}
            alt={tr(lang, 'Archival photograph of Kadri Manjunatha Temple in Mangaluru (South Canara)', 'ಮಂಗಳೂರಿನ ಕದ್ರಿ ಮಂಜುನಾಥ ದೇವಾಲಯದ ಐತಿಹಾಸಿಕ ಛಾಯಾಚಿತ್ರ')}
            title={tr(lang, 'Kadri Manjunatha Temple — Historical Archive Plate', 'ಕದ್ರಿ ಮಂಜುನಾಥ ದೇವಾಲಯ — ಐತಿಹಾಸಿಕ ಸಂಗ್ರಹ ಫಲಕ')}
            aspectClass="aspect-[16/9]"
            className="rounded-lg"
          />
          <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
            {tr(
              lang,
              'Includes then-and-now comparisons, provenance citations, and transparent distinction between illustrative plates and institutional negatives.',
              'ಹಿಂದಿನ ಮತ್ತು ಇಂದಿನ ಹೋಲಿಕೆ, ಮೂಲ ಉಲ್ಲೇಖಗಳು ಹಾಗೂ ಚಿತ್ರಣಾತ್ಮಕ ಫಲಕಗಳು ಮತ್ತು ಮೂಲ ನೆಗೆಟಿವ್‌ಗಳ ನಡುವಿನ ಸ್ಪಷ್ಟ ವ್ಯತ್ಯಾಸವನ್ನು ಒಳಗೊಂಡಿದೆ.',
            )}
          </p>
        </div>

        <div className="lg:col-span-6 p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                <Mic className="w-4 h-4" />
                <span>
                  {oralHistories.length} {tr(lang, 'Recorded Voices', 'ದಾಖಲಾದ ಧ್ವನಿಗಳು')}
                </span>
              </div>
              <button
                onClick={() => onNavigate('oral-histories')}
                className="text-xs font-semibold text-[#143628] dark:text-[#7CC49E] hover:underline"
              >
                {tr(lang, 'Read Transcripts →', 'ಲಿಪ್ಯಂತರ ಓದಿ →')}
              </button>
            </div>
            <h2 className="font-display text-3xl font-semibold">{t(lang, 'oralHistoriesTitle')}</h2>
            <div className="divide-y divide-stone-200 dark:divide-[#24382F]">
              {oralHistories.slice(0, 3).map((story) => (
                <div key={story.id} className="py-3">
                  <p className="text-sm font-medium">{story.title}</p>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                    {story.speakerName} · {story.location}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => onNavigate('contribute')}
            className="w-full py-2.5 rounded-lg border border-[#143628] dark:border-[#6EB28D] text-[#143628] dark:text-[#7CC49E] text-xs font-semibold hover:bg-[#143628] hover:text-white dark:hover:bg-[#2D6A4F] transition-colors"
          >
            {t(lang, 'submitStory')}
          </button>
        </div>
      </section>

      {/* Timeline Preview + Seasonal Calendar + Visitor Information */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#9A3412] dark:text-[#D97757]" />
              <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                {t(lang, 'timelineTitle')}
              </h2>
            </div>
            <button
              onClick={() => onNavigate('timeline')}
              className="text-xs font-semibold text-[#143628] dark:text-[#7CC49E] hover:underline"
            >
              {tr(lang, 'Full Timeline →', 'ಸಂಪೂರ್ಣ ಕಾಲಾನುಕ್ರಮಣಿಕೆ →')}
            </button>
          </div>
          <div className="space-y-4">
            {timeline.slice(0, 4).map((ev) => (
              <div key={ev.id} className="flex gap-4 items-baseline border-b border-stone-200/70 dark:border-[#24382F] pb-3 last:border-0">
                <span className="font-mono-tabular text-xs text-[#9A3412] dark:text-[#D97757] w-36 shrink-0">
                  {ev.yearLabel.split('(')[0].trim()}
                </span>
                <div>
                  <p className="text-sm font-semibold">{ev.title}</p>
                  <p className="text-xs text-stone-600 dark:text-stone-400 mt-0.5 line-clamp-2">
                    {ev.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-3">
            <div className="flex items-center gap-2 text-xs text-[#9A3412] dark:text-[#D97757] font-medium">
              <Calendar className="w-4 h-4" />
              <span>{t(lang, 'seasonalCalendarTitle')}</span>
            </div>
            <h3 className="font-display text-2xl font-semibold">
              {tr(lang, 'Seasonal Observances & Cultural Windows', 'ಋತುಮಾನದ ಆಚರಣೆಗಳು ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ಕಾಲಾವಧಿ')}
            </h3>
            <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
              {tr(
                lang,
                'Coastal Karnataka festivals follow traditional Tulu solar and Hindu/Islamic lunar calendars. Exact annual dates are confirmed locally by temple, basadi, parish, and community calendars—never guessed or fabricated here.',
                'ಕರಾವಳಿ ಕರ್ನಾಟಕದ ಹಬ್ಬಗಳು ತುಳು ಸೌರಮಾನ ಮತ್ತು ಚಾಂದ್ರಮಾನ ಪಂಚಾಂಗಗಳನ್ನು ಅನುಸರಿಸುತ್ತವೆ. ನಿಖರ ವಾರ್ಷಿಕ ದಿನಾಂಕಗಳನ್ನು ಸ್ಥಳೀಯ ದೇವಾಲಯ, ಬಸದಿ ಮತ್ತು ಸಮುದಾಯದ ಪಂಚಾಂಗಗಳಿಂದ ದೃಢೀಕರಿಸಲಾಗುತ್ತದೆ.',
              )}
            </p>
            <button
              onClick={() => onNavigate('culture')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#143628] dark:text-[#7CC49E] hover:underline"
            >
              <span>{tr(lang, 'Explore Month-by-Month Seasonal Guide', 'ತಿಂಗಳ ಪ್ರಕಾರ ಸಾಂಸ್ಕೃತಿಕ ಮಾರ್ಗದರ್ಶಿ ನೋಡಿ')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-6 rounded-xl bg-[#143628] dark:bg-[#18392B] text-white space-y-3">
            <div className="flex items-center gap-2 text-xs text-stone-200">
              <Compass className="w-4 h-4" />
              <span>{t(lang, 'visitorInfoTitle')}</span>
            </div>
            <h3 className="font-display text-2xl font-semibold">
              {t(lang, 'contributeCtaTitle')}
            </h3>
            <p className="text-xs text-stone-200 leading-relaxed">
              {tr(
                lang,
                'Have family photographs of old Mangaluru or Moodbidri, oral recollections, or verified documents? Submit them for curator verification.',
                'ಹಳೆಯ ಮಂಗಳೂರು ಅಥವಾ ಮೂಡುಬಿದಿರೆಯ ಕುಟುಂಬದ ಛಾಯಾಚಿತ್ರಗಳು, ಮೌಖಿಕ ನೆನಪುಗಳು ಅಥವಾ ದಾಖಲೆಗಳಿವೆಯೇ? ಪರಿಶೀಲನೆಗಾಗಿ ಸಲ್ಲಿಸಿ.',
              )}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                onClick={() => onNavigate('contribute')}
                className="px-4 py-2 rounded-lg bg-white text-[#143628] text-xs font-semibold hover:bg-stone-100 transition-colors"
              >
                {tr(lang, 'Contribute Record', 'ದಾಖಲೆ ಸಲ್ಲಿಸಿ')}
              </button>
              <button
                onClick={() => onNavigate('ai-guide')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/30 text-white text-xs font-medium hover:bg-white/10 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{tr(lang, 'Ask AI Heritage Guide', 'AI ಮಾರ್ಗದರ್ಶಿಯನ್ನು ಕೇಳಿ')}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Essential Visitor & Practical Information */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <VisitorEssentialsBlock lang={lang} onNavigate={onNavigate} />
      </div>
    </div>
  );
};
