import React, { useMemo, useState } from 'react';
import { Search, ZoomIn, X, Info, ShieldAlert } from 'lucide-react';
import { ArchivePhotoItem, LanguageCode } from '../types/heritage';
import { HeritageMedia } from '../components/MuseumArtwork';
import { tr } from '../i18n/translations';

interface ArchivePageProps {
  lang: LanguageCode;
  archive: ArchivePhotoItem[];
}

const ARCHIVE_CAT_KN: Record<string, string> = {
  All: 'ಎಲ್ಲಾ ವರ್ಗಗಳು',
  Architecture: 'ವಾಸ್ತುಶಿಲ್ಪ',
  'Ports & Trade': 'ಬಂದರು ಮತ್ತು ವ್ಯಾಪಾರ',
  'Streets & Markets': 'ಬೀದಿಗಳು ಮತ್ತು ಮಾರುಕಟ್ಟೆಗಳು',
  'Everyday Life': 'ದೈನಂದಿನ ಜೀವನ',
  'Documents & Postcards': 'ದಾಖಲೆಗಳು ಮತ್ತು ಪೋಸ್ಟ್‌ಕಾರ್ಡ್‌ಗಳು',
};

export const ArchivePage: React.FC<ArchivePageProps> = ({ lang, archive }) => {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [lightboxItem, setLightboxItem] = useState<ArchivePhotoItem | null>(null);
  const [zoomScale, setZoomScale] = useState(1);

  const categories = ['All', 'Architecture', 'Ports & Trade', 'Streets & Markets', 'Everyday Life', 'Documents & Postcards'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return archive.filter((item) => {
      if (categoryFilter !== 'All' && item.category !== categoryFilter) return false;
      if (q) {
        const hay = `${item.title} ${item.placeName} ${item.yearLabel} ${item.source}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [archive, query, categoryFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-stone-200 dark:border-[#24382F] pb-6 space-y-2">
        <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium">
          {tr(lang, 'Digital Provenance Repository', 'ಡಿಜಿಟಲ್ ಮೂಲದಾಖಲೆ ಭಂಡಾರ')}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold">
          {tr(lang, 'Historical Photography Archive', 'ಐತಿಹಾಸಿಕ ಛಾಯಾಚಿತ್ರ ಸಂಗ್ರಹ')}
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400 max-w-3xl">
          {tr(
            lang,
            'Dedicated to preserving historical architecture, streets, ports, and everyday life of Moodbidri and Mangaluru. Where original public-domain negatives are unavailable, records are transparently labelled as museum placeholders rather than presenting generated images as genuine historical negatives.',
            'ಮೂಡುಬಿದಿರೆ ಮತ್ತು ಮಂಗಳೂರಿನ ಐತಿಹಾಸಿಕ ವಾಸ್ತುಶಿಲ್ಪ, ಬೀದಿಗಳು, ಬಂದರುಗಳು ಮತ್ತು ಜನಜೀವನವನ್ನು ಸಂರಕ್ಷಿಸಲು ಮೀಸಲಾದ ಸಂಗ್ರಹ. ಮೂಲ ನೆಗೆಟಿವ್‌ಗಳು ಲಭ್ಯವಿಲ್ಲದ ಕಡೆ ಪಾರದರ್ಶಕವಾಗಿ ಮ್ಯೂಸಿಯಂ ಪ್ಲೇಸ್‌ಹೋಲ್ಡರ್ ಎಂದು ಸೂಚಿಸಲಾಗಿದೆ.',
          )}
        </p>
      </div>

      {/* Filters */}
      <div className="p-4 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tr(lang, 'Search by place, year, or archive source...', 'ಸ್ಥಳ, ವರ್ಷ ಅಥವಾ ಆಕರದಿಂದ ಹುಡುಕಿ...')}
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-xs outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
                categoryFilter === cat
                  ? 'bg-[#143628] text-white dark:bg-[#2D6A4F]'
                  : 'border border-stone-200 dark:border-[#2A4237] hover:bg-stone-100 dark:hover:bg-[#1D2F27]'
              }`}
            >
              {lang === 'kn' ? ARCHIVE_CAT_KN[cat] ?? cat : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Archive Cards */}
      {filtered.length === 0 ? (
        <div className="py-14 text-center rounded-xl border border-stone-200 dark:border-[#24382F] bg-[#FBF9F5] dark:bg-[#14211B]">
          <p className="font-display text-2xl">
            {tr(lang, 'No archival records match your filter.', 'ನಿಮ್ಮ ಶೋಧನೆಗೆ ಹೊಂದುವ ಸಂಗ್ರಹ ದಾಖಲೆಗಳಿಲ್ಲ.')}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] rounded-xl overflow-hidden"
            >
              <div
                className="relative cursor-pointer"
                onClick={() => {
                  setLightboxItem(item);
                  setZoomScale(1);
                }}
              >
                <HeritageMedia
                  src={item.imageUrl}
                  alt={item.title}
                  title={item.title}
                  subtitle={item.yearLabel}
                  category={`${tr(lang, 'Archive', 'ಸಂಗ್ರಹ')} · ${item.accessionCode}`}
                  aspectClass="aspect-[4/3]"
                />
                <button
                  type="button"
                  aria-label={tr(lang, 'Open archive lightbox', 'ದೊಡ್ಡ ಚಿತ್ರ ನೋಡಿ')}
                  className="absolute bottom-3 right-3 p-2 rounded-lg bg-black/65 text-white hover:bg-black/80"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
                    <span className="font-mono-tabular">{item.accessionCode}</span>
                    <span>{lang === 'kn' ? ARCHIVE_CAT_KN[item.category] ?? item.category : item.category}</span>
                  </div>
                  <h2 className="font-display text-2xl font-semibold">{item.title}</h2>
                  <p className="text-xs text-[#9A3412] dark:text-[#D97757]">{item.yearLabel}</p>
                  <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-200/70 dark:border-[#24382F] space-y-2 text-[11px] text-stone-500 dark:text-stone-400">
                  <p className="flex items-start gap-1.5 text-amber-800 dark:text-amber-300">
                    <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{item.authenticityNotice}</span>
                  </p>
                  <p>{tr(lang, 'Source:', 'ಮೂಲ:')} {item.source}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-stone-200 dark:border-[#24382F] pb-4">
              <div>
                <p className="text-xs font-mono-tabular text-stone-500">
                  {lightboxItem.accessionCode} · {lightboxItem.placeName}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold mt-0.5">
                  {lightboxItem.title}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setZoomScale((z) => (z >= 1.8 ? 1 : Number((z + 0.4).toFixed(1))))}
                  className="px-3 py-1.5 rounded-lg border border-stone-300 dark:border-[#2A4237] text-xs font-medium whitespace-nowrap"
                >
                  {tr(lang, 'Zoom', 'ಜೂಮ್')} {zoomScale}x
                </button>
                <button
                  onClick={() => setLightboxItem(null)}
                  className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-[#1D2F27]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="overflow-auto rounded-lg border border-stone-200 dark:border-[#24382F] bg-stone-100 dark:bg-[#0E1713]">
              <div style={{ transform: `scale(${zoomScale})`, transformOrigin: 'center center' }} className="transition-transform">
                <HeritageMedia
                  src={lightboxItem.imageUrl}
                  alt={lightboxItem.title}
                  title={lightboxItem.title}
                  subtitle={lightboxItem.yearLabel}
                  category={`${tr(lang, 'Archive', 'ಸಂಗ್ರಹ')} · ${lightboxItem.accessionCode}`}
                  aspectClass="aspect-[16/10]"
                />
              </div>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
              <div>
                <dt className="text-stone-500">{tr(lang, 'Date / Period', 'ದಿನಾಂಕ / ಕಾಲಘಟ್ಟ')}</dt>
                <dd className="font-medium mt-0.5">{lightboxItem.yearLabel}</dd>
              </div>
              <div>
                <dt className="text-stone-500">{tr(lang, 'Photographer / Creator', 'ಛಾಯಾಗ್ರಾಹಕ / ಕರ್ತೃ')}</dt>
                <dd className="font-medium mt-0.5">{lightboxItem.photographer}</dd>
              </div>
              <div>
                <dt className="text-stone-500">{tr(lang, 'Source Citation', 'ಆಕರ ಉಲ್ಲೇಖ')}</dt>
                <dd className="font-medium mt-0.5">{lightboxItem.source}</dd>
              </div>
              <div>
                <dt className="text-stone-500">{tr(lang, 'Copyright & Licence', 'ಹಕ್ಕುಸ್ವಾಮ್ಯ ಮತ್ತು ಪರವಾನಗಿ')}</dt>
                <dd className="font-medium mt-0.5">{lightboxItem.license}</dd>
              </div>
            </dl>
            <div className="flex items-start gap-2 p-3 rounded-lg bg-[#F7F4EE] dark:bg-[#0E1713] text-xs text-stone-600 dark:text-stone-300">
              <Info className="w-4 h-4 text-[#9A3412] shrink-0 mt-0.5" />
              <span>{lightboxItem.authenticityNotice}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
