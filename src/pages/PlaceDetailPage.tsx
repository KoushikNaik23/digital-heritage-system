import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { QRCodeSVG } from 'qrcode.react';
import {
  ArrowLeft,
  Heart,
  Share2,
  Navigation,
  Download,
  Flag,
  QrCode,
  Clock,
  MapPin,
  BookOpen,
  X,
  Check,
  Building2,
  CalendarClock,
  Utensils,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { FestivalItem, HeritageCategory, HeritagePlace, LanguageCode, PlaceSectionKey } from '../types/heritage';
import { getSectionForCategory } from '../data/placeSections';
import { HeritageMedia } from '../components/MuseumArtwork';
import { ReportIssueModal } from '../components/ReportIssueModal';
import { CATEGORY_KN, DISTRICT_KN, HERITAGE_TYPE_KN, PERIOD_KN, t, tr } from '../i18n/translations';
import { publicAssetUrl } from '../utils/publicAssetUrl';

interface PlaceDetailPageProps {
  lang: LanguageCode;
  place: HeritagePlace;
  allPlaces: HeritagePlace[];
  festivals: FestivalItem[];
  isFavourite: boolean;
  onToggleFavourite: (id: string) => void;
  onBack: (section?: PlaceSectionKey, category?: HeritageCategory) => void;
  onSelectPlace: (id: string) => void;
  onOpenMapWithPlace: (id: string) => void;
  onOpenCulture: () => void;
}

export const PlaceDetailPage: React.FC<PlaceDetailPageProps> = ({
  lang,
  place,
  allPlaces,
  festivals,
  isFavourite,
  onToggleFavourite,
  onBack,
  onSelectPlace,
  onOpenMapWithPlace,
  onOpenCulture,
}) => {
  const [comparisonSlider, setComparisonSlider] = useState(50);
  const [reportOpen, setReportOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [shareFeedback, setShareFeedback] = useState('');
  const miniMapRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!miniMapRef.current) return;
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }
    const map = L.map(miniMapRef.current, {
      center: [place.coordinates.lat, place.coordinates.lng],
      zoom: 15,
      scrollWheelZoom: false,
    });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);
    L.circleMarker([place.coordinates.lat, place.coordinates.lng], {
      radius: 9,
      color: '#143628',
      fillColor: '#9A3412',
      fillOpacity: 0.9,
      weight: 2,
    })
      .addTo(map)
      .bindPopup(place.name);
    mapInstanceRef.current = map;
    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [place]);

  const nearby = allPlaces.filter((p) => place.nearbyPlaceIds.includes(p.id));
  const relatedFests = festivals.filter((f) => place.relatedFestivals.includes(f.id));

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/?place=${place.id}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: place.name, text: place.summary, url: shareUrl });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
      }
      setShareFeedback(tr(lang, 'Link copied', 'ಲಿಂಕ್ ನಕಲಿಸಲಾಗಿದೆ'));
      setTimeout(() => setShareFeedback(''), 2500);
    } catch {
      setShareFeedback(tr(lang, 'Ready to share', 'ಹಂಚಿಕೊಳ್ಳಲು ಸಿದ್ಧ'));
      setTimeout(() => setShareFeedback(''), 2500);
    }
  };

  const handleDownloadBrief = () => {
    const content = [
      `DIGITAL HERITAGE SYSTEM (MOODBIDRE & MANGLORE) — ARCHIVAL BRIEF`,
      `Accession: ${place.accessionNumber}`,
      `Name: ${place.name} (${place.nameKn})`,
      `District: ${place.district} · Category: ${place.category}`,
      `Period: ${place.period} · Established: ${place.established}`,
      `Coordinates: ${place.coordinates.lat}, ${place.coordinates.lng}`,
      `Address: ${place.address}`,
      ``,
      `HISTORICAL BACKGROUND`,
      place.history,
      ``,
      `ARCHITECTURE`,
      place.architecture,
      ``,
      `CULTURAL SIGNIFICANCE`,
      place.culturalSignificance,
      ``,
      `VISITOR & OPERATIONAL INFORMATION`,
      `Opening Hours: ${place.openingHours}`,
      place.dailySchedule ? `Daily Schedule: ${place.dailySchedule}` : '',
      place.administration ? `Administration: ${place.administration}` : '',
      place.worshipConduct ? `How Worship / Conduct Is Held: ${place.worshipConduct}` : '',
      place.prasadaAndAnnadana ? `Prasada & Afternoon Food / Annadana: ${place.prasadaAndAnnadana}` : '',
      place.visitorFacilities ? `Visitor Facilities & Access: ${place.visitorFacilities}` : '',
      place.visitorInfo,
      ``,
      `VERIFIED SOURCES`,
      ...place.sources.map((s) => `- ${s}`),
    ]
      .filter(Boolean)
      .join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${place.id}-heritage-brief.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const districtLabel = lang === 'kn' ? DISTRICT_KN[place.district] || place.district : place.district;
  const categoryLabel = lang === 'kn' ? CATEGORY_KN[place.category] || place.category : place.category;
  const parentSection = getSectionForCategory(place.category);
  const isWorshipSite =
    ['Temple', 'Jain Basadi', 'Church', 'Mosque'].includes(place.category) ||
    place.id === 'ullal-dargah' ||
    place.id === 'anekere-lake-padmavathi-basadi';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-stone-600 dark:text-stone-300">
          <button
            onClick={() => onBack('all')}
            className="inline-flex items-center gap-1.5 hover:text-[#143628] dark:hover:text-white font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{tr(lang, 'Places', 'ಸ್ಥಳಗಳು')}</span>
          </button>
          {parentSection && (
            <>
              <span className="text-stone-400">/</span>
              <button
                onClick={() => onBack(parentSection.key)}
                className="text-[#9A3412] dark:text-[#D97757] hover:underline font-medium"
              >
                {lang === 'kn' ? parentSection.titleKn : parentSection.titleEn}
              </button>
              {parentSection.key === 'temples' && (
                <>
                  <span className="text-stone-400">/</span>
                  <button
                    onClick={() => onBack('temples', place.category)}
                    className="text-[#143628] dark:text-[#7CC49E] hover:underline font-medium"
                  >
                    {place.category === 'Jain Basadi'
                      ? tr(lang, 'Basadis', 'ಬಸದಿಗಳು')
                      : tr(lang, 'Temples', 'ದೇವಾಲಯಗಳು')}
                  </button>
                </>
              )}
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => onToggleFavourite(place.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors ${
              isFavourite
                ? 'bg-[#9A3412] text-white border-[#9A3412]'
                : 'border-stone-300 dark:border-[#2A4237] hover:bg-stone-100 dark:hover:bg-[#192821]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isFavourite ? 'fill-white' : ''}`} />
            <span>{isFavourite ? t(lang, 'savedFavourite') : t(lang, 'saveFavourite')}</span>
          </button>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] hover:bg-stone-100 dark:hover:bg-[#192821] text-xs font-medium"
          >
            {shareFeedback ? <Check className="w-3.5 h-3.5 text-[#143628]" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{shareFeedback || t(lang, 'sharePlace')}</span>
          </button>

          <button
            onClick={() => onOpenMapWithPlace(place.id)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#143628] hover:bg-[#1B4332] text-white text-xs font-medium"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>{t(lang, 'getDirections')}</span>
          </button>

          <button
            onClick={handleDownloadBrief}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] hover:bg-stone-100 dark:hover:bg-[#192821] text-xs font-medium"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t(lang, 'downloadSheet')}</span>
          </button>

          <button
            onClick={() => setQrOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] hover:bg-stone-100 dark:hover:bg-[#192821] text-xs font-medium"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>{tr(lang, 'QR Plaque', 'QR ಫಲಕ')}</span>
          </button>
        </div>
      </div>

      {/* Hero Photo & Museum Accession Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-2">
          <div className="rounded-xl overflow-hidden border border-stone-200 dark:border-[#24382F]">
            <HeritageMedia
              src={place.imageUrl}
              alt={place.name}
              title={place.name}
              category={place.accessionNumber}
              aspectClass="aspect-[16/10]"
              imageCrop={place.imageCrop}
            />
          </div>
          <p className="text-xs font-serif italic text-stone-500 dark:text-stone-400">
            {tr(lang, 'Fig. 1', 'ಚಿತ್ರ 1')} — {place.name}, {districtLabel} · {tr(lang, 'Accession', 'ಸಂಗ್ರಹ ಸಂಖ್ಯೆ')} {place.accessionNumber}
          </p>
        </div>

        <div className="lg:col-span-5 p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-5">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium">
              {districtLabel} · {categoryLabel}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold mt-1 text-[#1C1917] dark:text-[#ECE7DC]">
              {place.name}
            </h1>
            {lang === 'en' && (
              <p className="text-base text-stone-600 dark:text-stone-300 mt-1">{place.nameKn}</p>
            )}
          </div>

          <dl className="divide-y divide-stone-200 dark:divide-[#24382F] text-xs">
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-stone-500 dark:text-stone-400">
                {tr(lang, 'Accession Number', 'ದಾಖಲೆ ಸಂಖ್ಯೆ')}
              </dt>
              <dd className="font-mono-tabular font-medium text-right">{place.accessionNumber}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-stone-500 dark:text-stone-400">
                {tr(lang, 'Historical Period', 'ಐತಿಹಾಸಿಕ ಕಾಲಘಟ್ಟ')}
              </dt>
              <dd className="font-medium text-right">
                {lang === 'kn' ? PERIOD_KN[place.period] || place.period : place.period}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-stone-500 dark:text-stone-400">
                {tr(lang, 'Established', 'ಸ್ಥಾಪನೆ')}
              </dt>
              <dd className="font-medium text-right max-w-[60%]">{place.established}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-stone-500 dark:text-stone-400">
                {tr(lang, 'Coordinates', 'ಭೌಗೋಳಿಕ ನಿರ್ದೇಶಾಂಕ')}
              </dt>
              <dd className="font-mono-tabular text-right">
                {place.coordinates.lat.toFixed(4)}° N, {place.coordinates.lng.toFixed(4)}° E
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-stone-500 dark:text-stone-400">
                {tr(lang, 'Heritage Class', 'ಪರಂಪರೆಯ ವರ್ಗ')}
              </dt>
              <dd className="font-medium text-right">
                {lang === 'kn' ? HERITAGE_TYPE_KN[place.heritageType] || place.heritageType : place.heritageType}
              </dd>
            </div>
          </dl>

          <button
            onClick={() => setReportOpen(true)}
            className="inline-flex items-center gap-1.5 text-xs text-stone-500 hover:text-[#9A3412] dark:text-stone-400 dark:hover:text-[#D97757]"
          >
            <Flag className="w-3.5 h-3.5" />
            <span>{t(lang, 'reportInfo')}</span>
          </button>
        </div>
      </section>

      {/* Main Essay & Margin Notes */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-8">
          <div className="space-y-3 max-w-prose">
            <h2 className="font-display text-3xl font-semibold">
              {tr(lang, 'Historical Background', 'ಐತಿಹಾಸಿಕ ಹಿನ್ನೆಲೆ')}
            </h2>
            <p className="text-base leading-relaxed text-stone-700 dark:text-stone-300 first-letter:text-5xl first-letter:font-display first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#143628] dark:first-letter:text-[#7CC49E]">
              {place.history}
            </p>
          </div>

          <div className="karavali-divider max-w-prose" />

          <div className="space-y-3 max-w-prose">
            <h2 className="font-display text-3xl font-semibold">
              {tr(lang, 'Architecture & Craftsmanship', 'ವಾಸ್ತುಶಿಲ್ಪ ಮತ್ತು ಕಲಾತ್ಮಕತೆ')}
            </h2>
            <p className="text-base leading-relaxed text-stone-700 dark:text-stone-300">
              {place.architecture}
            </p>
          </div>

          <div className="space-y-3 max-w-prose">
            <h2 className="font-display text-3xl font-semibold">
              {tr(lang, 'Cultural Significance', 'ಸಾಂಸ್ಕೃತಿಕ ಮಹತ್ವ')}
            </h2>
            <p className="text-base leading-relaxed text-stone-700 dark:text-stone-300">
              {place.culturalSignificance}
            </p>
          </div>

          {(place.administration ||
            place.dailySchedule ||
            place.worshipConduct ||
            place.prasadaAndAnnadana ||
            place.visitorFacilities) && (
            <div className="p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-5">
              <div className="border-b border-stone-200 dark:border-[#24382F] pb-3 space-y-1">
                <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium">
                  {tr(lang, 'Verified Ground & Visitor Facts', 'ದೃಢೀಕೃತ ಸ್ಥಳ ಮತ್ತು ಸಂದರ್ಶಕರ ಮಾಹಿತಿ')}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#ECE7DC]">
                  {isWorshipSite
                    ? tr(
                        lang,
                        'Timings, Administration, Prasada & Worship Conduct',
                        'ದರ್ಶನ ವೇಳೆ, ಆಡಳಿತ, ಪ್ರಸಾದ ಮತ್ತು ಪೂಜಾ ಕ್ರಮ',
                      )
                    : tr(
                        lang,
                        'Visiting Hours, Administration, Traditions & Facilities',
                        'ಸಂದರ್ಶನ ವೇಳೆ, ಆಡಳಿತ, ಸಂಪ್ರದಾಯ ಮತ್ತು ಸೌಲಭ್ಯಗಳು',
                      )}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-white dark:bg-[#0E1713] border border-stone-200/80 dark:border-[#24382F] space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#143628] dark:text-[#7CC49E]">
                    <Clock className="w-4 h-4 shrink-0" />
                    <span>{tr(lang, 'Opening Hours', 'ತೆರೆಯುವ ವೇಳೆ')}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                    {place.openingHours}
                  </p>
                </div>

                {place.administration && (
                  <div className="p-4 rounded-lg bg-white dark:bg-[#0E1713] border border-stone-200/80 dark:border-[#24382F] space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#143628] dark:text-[#7CC49E]">
                      <Building2 className="w-4 h-4 shrink-0" />
                      <span>{tr(lang, 'Administration & Governance', 'ಆಡಳಿತ ಮತ್ತು ನಿರ್ವಹಣೆ')}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                      {place.administration}
                    </p>
                  </div>
                )}

                {place.dailySchedule && (
                  <div className="p-4 rounded-lg bg-white dark:bg-[#0E1713] border border-stone-200/80 dark:border-[#24382F] space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9A3412] dark:text-[#D97757]">
                      <CalendarClock className="w-4 h-4 shrink-0" />
                      <span>
                        {isWorshipSite
                          ? tr(lang, 'Daily Pooja / Prayer Schedule', 'ದೈನಂದಿನ ಪೂಜೆ / ಪ್ರಾರ್ಥನಾ ವೇಳಾಪಟ್ಟಿ')
                          : tr(lang, 'Daily Activity & Event Schedule', 'ದೈನಂದಿನ ಚಟುವಟಿಕೆ ಮತ್ತು ವೇಳಾಪಟ್ಟಿ')}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                      {place.dailySchedule}
                    </p>
                  </div>
                )}

                {place.prasadaAndAnnadana && (
                  <div className="p-4 rounded-lg bg-[#FFF8F1] dark:bg-[#19261F] border border-[#E7CBB4] dark:border-[#395546] space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9A3412] dark:text-[#D97757]">
                      <Utensils className="w-4 h-4 shrink-0" />
                      <span>{tr(lang, 'Prasada & Afternoon Food (Annadana)', 'ಪ್ರಸಾದ ಮತ್ತು ಮಧ್ಯಾಹ್ನದ ಅನ್ನದಾನ')}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                      {place.prasadaAndAnnadana}
                    </p>
                  </div>
                )}

                {place.worshipConduct && (
                  <div className="p-4 rounded-lg bg-white dark:bg-[#0E1713] border border-stone-200/80 dark:border-[#24382F] space-y-1.5 md:col-span-2">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#143628] dark:text-[#7CC49E]">
                      <Sparkles className="w-4 h-4 shrink-0" />
                      <span>
                        {isWorshipSite
                          ? tr(lang, 'How Worship Is Conducted', 'ಪೂಜೆ ಮತ್ತು ಆರಾಧನೆ ನಡೆಯುವ ವಿಧಾನ')
                          : tr(lang, 'How Traditions & Activities Are Conducted', 'ಸಂಪ್ರದಾಯಗಳು ಮತ್ತು ಚಟುವಟಿಕೆಗಳು ನಡೆಯುವ ವಿಧಾನ')}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                      {place.worshipConduct}
                    </p>
                  </div>
                )}

                {place.visitorFacilities && (
                  <div className="p-4 rounded-lg bg-white dark:bg-[#0E1713] border border-stone-200/80 dark:border-[#24382F] space-y-1.5 md:col-span-2">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-300">
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                      <span>{tr(lang, 'Visitor Facilities & Access Rules', 'ಸಂದರ್ಶಕರ ಸೌಲಭ್ಯಗಳು ಮತ್ತು ಪ್ರವೇಶ ನಿಯಮ')}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                      {place.visitorFacilities}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="space-y-4 max-w-prose">
            <h2 className="font-display text-3xl font-semibold">
              {tr(lang, 'Chronology', 'ಕಾಲಾನುಕ್ರಮಣಿಕೆ')}
            </h2>
            <div className="divide-y divide-stone-200 dark:divide-[#24382F] border-y border-stone-200 dark:border-[#24382F]">
              {place.timeline.map((item, idx) => (
                <div key={idx} className="py-3.5 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                  <span className="font-mono-tabular text-xs font-medium text-[#9A3412] dark:text-[#D97757] w-40 shrink-0">
                    {item.year}
                  </span>
                  <span className="text-sm text-stone-700 dark:text-stone-300">{item.event}</span>
                </div>
              ))}
            </div>
          </div>

          {place.hasHistoricalComparison && place.imageUrl && (
            <div className="p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-semibold">
                  {tr(lang, 'Archival Comparison: Historical vs. Present', 'ಹಿಂದಿನ ಮತ್ತು ಇಂದಿನ ಹೋಲಿಕೆ')}
                </h3>
                <span className="text-xs text-stone-500 dark:text-stone-400">
                  {tr(lang, 'Slide to compare', 'ಹೋಲಿಸಲು ಸ್ಲೈಡ್ ಮಾಡಿ')}
                </span>
              </div>
              <div className="relative aspect-[16/9] rounded-lg overflow-hidden border border-stone-300 dark:border-[#2A4237] select-none">
                <img
                  src={publicAssetUrl(place.imageUrl)}
                  alt={`${place.name} present view`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <img
                  src={publicAssetUrl(place.oldImageUrl || place.imageUrl)}
                  alt={`${place.name} historical archive view`}
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover ${place.oldImageUrl ? '' : 'grayscale sepia-[.35] contrast-110'}`}
                  style={{ clipPath: `inset(0 ${100 - comparisonSlider}% 0 0)` }}
                />
                <div
                  className="absolute inset-y-0 w-0.5 bg-white shadow-md pointer-events-none"
                  style={{ left: `${comparisonSlider}%` }}
                />
              </div>
              <input
                type="range"
                min={5}
                max={95}
                value={comparisonSlider}
                onChange={(e) => setComparisonSlider(Number(e.target.value))}
                aria-label="Compare archival and present photograph"
                className="w-full accent-[#143628]"
              />
              <p className="text-xs text-stone-500 dark:text-stone-400">
                {place.oldPhotoNote}
              </p>
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="p-5 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-4">
            <h3 className="font-display text-2xl font-semibold">
              {tr(lang, 'Visitor Information', 'ಸಂದರ್ಶಕರ ಮಾಹಿತಿ')}
            </h3>
            <div className="space-y-3 text-xs text-stone-600 dark:text-stone-300">
              <div className="flex gap-2.5">
                <MapPin className="w-4 h-4 text-[#9A3412] shrink-0 mt-0.5" />
                <span>{place.address}</span>
              </div>
              <div className="flex gap-2.5">
                <Clock className="w-4 h-4 text-[#143628] dark:text-[#7CC49E] shrink-0 mt-0.5" />
                <span>{place.openingHours}</span>
              </div>
              <dl className="pt-2 border-t border-stone-200/70 dark:border-[#24382F] space-y-2">
                <div className="flex justify-between gap-3">
                  <dt className="text-stone-500 dark:text-stone-400 shrink-0">
                    {tr(lang, 'Entry Fee', 'ಪ್ರವೇಶ ಶುಲ್ಕ')}
                  </dt>
                  <dd className="text-right font-medium">
                    {place.entryFee ||
                      (place.category === 'Museum'
                        ? tr(lang, 'Nominal museum ticket; verify locally', 'ಸಣ್ಣ ವಸ್ತುಸಂಗ್ರಹಾಲಯ ಶುಲ್ಕ; ಸ್ಥಳೀಯವಾಗಿ ಪರಿಶೀಲಿಸಿ')
                        : tr(lang, 'Free public entry', 'ಉಚಿತ ಪ್ರವೇಶ'))}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-stone-500 dark:text-stone-400 shrink-0">
                    {tr(lang, 'Best Season', 'ಉತ್ತಮ ಸಮಯ')}
                  </dt>
                  <dd className="text-right font-medium">
                    {place.bestTimeToVisit ||
                      tr(lang, 'Oct–Feb (morning & evening hours)', 'ಅಕ್ಟೋಬರ್–ಫೆಬ್ರವರಿ (ಬೆಳಗ್ಗೆ ಮತ್ತು ಸಂಜೆ)')}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-stone-500 dark:text-stone-400 shrink-0">
                    {tr(lang, 'Etiquette', 'ಶಿಷ್ಟಾಚಾರ')}
                  </dt>
                  <dd className="text-right font-medium">
                    {place.dressCode ||
                      (['Temple', 'Jain Basadi', 'Mosque'].includes(place.category)
                        ? tr(lang, 'Modest attire; remove footwear', 'ಸಭ್ಯ ಉಡುಪು; ಪಾದರಕ್ಷೆ ಹೊರಗಿಡಿ')
                        : place.category === 'Church'
                          ? tr(lang, 'Quiet decorum; no flash photos', 'ಶಾಂತತೆ ಪಾಲಿಸಿ; ಫ್ಲ್ಯಾಶ್ ನಿಷೇಧಿತ')
                          : tr(lang, 'Plastic-free heritage grounds', 'ಪ್ಲಾಸ್ಟಿಕ್ ಮುಕ್ತ ಪರಂಪರೆ ತಾಣ'))}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-stone-500 dark:text-stone-400 shrink-0">
                    {tr(lang, 'Transit Hub', 'ಸಾರಿಗೆ ಸಂಪರ್ಕ')}
                  </dt>
                  <dd className="text-right font-medium">
                    {place.nearestTransport ||
                      (place.district === 'Moodbidri'
                        ? tr(lang, 'Moodbidri Bus Stand (~35 km from Mangaluru)', 'ಮೂಡುಬಿದಿರೆ ಬಸ್ ನಿಲ್ದಾಣ (ಮಂಗಳೂರಿನಿಂದ ~35 ಕಿ.ಮೀ)')
                        : tr(lang, 'Hampankatta / State Bank Bus & Rail Hub', 'ಹಂಪನಕಟ್ಟೆ / ಸ್ಟೇಟ್ ಬ್ಯಾಂಕ್ ಬಸ್ ಮತ್ತು ರೈಲು ಕೇಂದ್ರ'))}
                  </dd>
                </div>
              </dl>
              <p className="pt-2 border-t border-stone-200/70 dark:border-[#24382F] leading-relaxed">
                {place.visitorInfo}
              </p>
            </div>
            <div
              ref={miniMapRef}
              className="h-52 w-full rounded-lg overflow-hidden border border-stone-200 dark:border-[#24382F]"
            />
            <button
              onClick={() => onOpenMapWithPlace(place.id)}
              className="w-full py-2.5 rounded-lg bg-[#143628] hover:bg-[#1B4332] text-white text-xs font-medium"
            >
              {tr(lang, 'Open in Interactive Historical Map', 'ಸಂವಾದಾತ್ಮಕ ನಕ್ಷೆಯಲ್ಲಿ ತೆರೆಯಿರಿ')}
            </button>
          </div>

          {relatedFests.length > 0 && (
            <div className="p-5 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-3">
              <h3 className="font-display text-2xl font-semibold">
                {tr(lang, 'Related Festivals', 'ಸಂಬಂಧಿತ ಹಬ್ಬಗಳು')}
              </h3>
              <div className="space-y-2">
                {relatedFests.map((f) => (
                  <button
                    key={f.id}
                    onClick={onOpenCulture}
                    className="w-full text-left p-3 rounded-lg border border-stone-200/80 dark:border-[#24382F] hover:bg-stone-100 dark:hover:bg-[#1D2F27]"
                  >
                    <p className="text-sm font-semibold">{f.name}</p>
                    <p className="text-xs text-stone-500 dark:text-stone-400">{f.seasonalTiming}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {nearby.length > 0 && (
            <div className="p-5 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-3">
              <h3 className="font-display text-2xl font-semibold">
                {tr(lang, 'Nearby Heritage Places', 'ಸಮೀಪದ ಪರಂಪರೆಯ ತಾಣಗಳು')}
              </h3>
              <div className="space-y-2">
                {nearby.map((np) => (
                  <button
                    key={np.id}
                    onClick={() => onSelectPlace(np.id)}
                    className="w-full text-left p-3 rounded-lg border border-stone-200/80 dark:border-[#24382F] hover:bg-stone-100 dark:hover:bg-[#1D2F27]"
                  >
                    <p className="text-sm font-semibold">{np.name}</p>
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                      {lang === 'kn' ? DISTRICT_KN[np.district] || np.district : np.district} ·{' '}
                      {lang === 'kn' ? CATEGORY_KN[np.category] || np.category : np.category}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="p-5 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-3">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#9A3412] dark:text-[#D97757]" />
              <h3 className="font-display text-2xl font-semibold">
                {tr(lang, 'Sources & References', 'ಮೂಲಗಳು ಮತ್ತು ಉಲ್ಲೇಖಗಳು')}
              </h3>
            </div>
            <ul className="space-y-2 text-xs text-stone-600 dark:text-stone-300 list-disc pl-4">
              {place.sources.map((src, i) => (
                <li key={i}>{src}</li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      {qrOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setQrOpen(false)}
        >
          <div
            className="bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] rounded-xl p-6 max-w-sm w-full text-center space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-semibold">
                {tr(lang, 'Heritage Site QR Plaque', 'ತಾಣದ QR ಫಲಕ')}
              </h3>
              <button onClick={() => setQrOpen(false)} className="p-1.5 rounded-lg hover:bg-stone-100 dark:hover:bg-[#1D2F27]">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="inline-block p-4 bg-white rounded-xl border border-stone-200">
              <QRCodeSVG value={`${window.location.origin}/?place=${place.id}`} size={160} />
            </div>
            <div>
              <p className="text-sm font-semibold">{place.name}</p>
              <p className="text-xs font-mono-tabular text-stone-500 mt-0.5">{place.accessionNumber}</p>
            </div>
          </div>
        </div>
      )}

      <ReportIssueModal
        open={reportOpen}
        lang={lang}
        targetType="heritage-place"
        targetId={place.id}
        targetTitle={place.name}
        onClose={() => setReportOpen(false)}
      />
    </div>
  );
};
