import React, { useMemo, useState } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import {
  AppPage,
  ArchivePhotoItem,
  FestivalItem,
  FestivalSongItem,
  HeritagePlace,
  LanguageCode,
  OralHistoryItem,
  PerformingArtItem,
  TimelineEventItem,
} from '../types/heritage';
import { CATEGORY_KN, DISTRICT_KN, t, tr } from '../i18n/translations';

interface CommandSearchModalProps {
  open: boolean;
  lang: LanguageCode;
  places: HeritagePlace[];
  festivals: FestivalItem[];
  arts: PerformingArtItem[];
  festivalSongs: FestivalSongItem[];
  archive: ArchivePhotoItem[];
  oralHistories: OralHistoryItem[];
  timeline: TimelineEventItem[];
  onClose: () => void;
  onSelectPlace: (placeId: string) => void;
  onNavigate: (page: AppPage) => void;
}

export const CommandSearchModal: React.FC<CommandSearchModalProps> = ({
  open,
  lang,
  places,
  festivals,
  arts,
  festivalSongs,
  archive,
  oralHistories,
  timeline,
  onClose,
  onSelectPlace,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        places: places.slice(0, 4),
        festivals: festivals.slice(0, 3),
        dances: arts.filter((a) => a.artGroup === 'dance').slice(0, 2),
        music: arts.filter((a) => a.artGroup === 'music').slice(0, 2),
        songs: festivalSongs.slice(0, 2),
        archive: archive.slice(0, 2),
        oral: oralHistories.slice(0, 2),
        timeline: timeline.slice(0, 2),
      };
    }
    return {
      places: places.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.nameKn.toLowerCase().includes(q) ||
          p.district.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q),
      ),
      festivals: festivals.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.nameKn.toLowerCase().includes(q) ||
          f.culturalMeaning.toLowerCase().includes(q),
      ),
      dances: arts.filter(
        (a) =>
          a.artGroup === 'dance' &&
          (a.name.toLowerCase().includes(q) || a.description.toLowerCase().includes(q)),
      ),
      music: arts.filter(
        (a) =>
          a.artGroup === 'music' &&
          (a.name.toLowerCase().includes(q) || a.description.toLowerCase().includes(q)),
      ),
      songs: festivalSongs.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.festivalName.toLowerCase().includes(q) ||
          s.language.toLowerCase().includes(q) ||
          s.culturalContext.toLowerCase().includes(q),
      ),
      archive: archive.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.placeName.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q),
      ),
      oral: oralHistories.filter(
        (o) =>
          o.title.toLowerCase().includes(q) ||
          o.speakerName.toLowerCase().includes(q) ||
          o.location.toLowerCase().includes(q),
      ),
      timeline: timeline.filter(
        (tl) => tl.title.toLowerCase().includes(q) || tl.yearLabel.toLowerCase().includes(q),
      ),
    };
  }, [query, places, festivals, arts, festivalSongs, archive, oralHistories, timeline]);

  if (!open) return null;

  const totalMatches =
    results.places.length +
    results.festivals.length +
    results.dances.length +
    results.music.length +
    results.songs.length +
    results.archive.length +
    results.oral.length +
    results.timeline.length;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-start justify-center pt-16 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#FBF9F5] dark:bg-[#14211B] rounded-xl border border-stone-200 dark:border-[#24382F] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-stone-200 dark:border-[#24382F]">
          <Search className="w-5 h-5 text-stone-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(lang, 'searchPlaceholder')}
            className="w-full bg-transparent text-sm sm:text-base outline-none text-[#1C1917] dark:text-[#ECE7DC] placeholder:text-stone-400"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs text-stone-500 hover:text-stone-800 dark:hover:text-stone-200"
            >
              {tr(lang, 'Clear', 'ತೆರವುಗೊಳಿಸಿ')}
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-stone-100 dark:hover:bg-[#1D2F27]"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          {totalMatches === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="font-display text-xl text-stone-700 dark:text-stone-200">
                {t(lang, 'noResults')}
              </p>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                {tr(
                  lang,
                  'Try searching for "Saavira Kambada", "Chowta Palace", "Yakshagana", "Paddana", or "Monti Fest".',
                  '"ಸಾವಿರ ಕಂಬ", "ಚೌಟ ಅರಮನೆ", "ಯಕ್ಷಗಾನ", "ಪಾಡ್ದನ", ಅಥವಾ "ಮೊಂತಿ ಫೆಸ್ಟ್" ಎಂದು ಹುಡುಕಿ ನೋಡಿ.',
                )}
              </p>
            </div>
          ) : (
            <>
              {results.places.length > 0 && (
                <div>
                  <h4 className="text-xs font-medium text-stone-500 dark:text-stone-400 mb-2">
                    {tr(lang, 'Heritage Places', 'ಪರಂಪರೆಯ ತಾಣಗಳು')}
                  </h4>
                  <div className="divide-y divide-stone-200/70 dark:divide-[#24382F]">
                    {results.places.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          onSelectPlace(p.id);
                          onClose();
                        }}
                        className="w-full flex items-center justify-between gap-3 py-2.5 px-2 rounded hover:bg-stone-100 dark:hover:bg-[#1D2F27] text-left"
                      >
                        <div>
                          <p className="text-sm font-medium text-[#1C1917] dark:text-[#ECE7DC]">
                            {p.name}
                          </p>
                          <p className="text-xs text-stone-500 dark:text-stone-400">
                            {lang === 'kn' ? DISTRICT_KN[p.district] || p.district : p.district} ·{' '}
                            {lang === 'kn' ? CATEGORY_KN[p.category] || p.category : p.category} · {p.established}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-stone-400 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.festivals.length > 0 && (
                <div>
                  <h4 className="text-xs font-medium text-stone-500 dark:text-stone-400 mb-2">
                    {tr(lang, 'Festivals & Traditions', 'ಹಬ್ಬಗಳು ಮತ್ತು ಸಂಪ್ರದಾಯಗಳು')}
                  </h4>
                  <div className="divide-y divide-stone-200/70 dark:divide-[#24382F]">
                    {results.festivals.map((f) => (
                      <button
                        key={f.id}
                        onClick={() => {
                          onNavigate('culture');
                          onClose();
                        }}
                        className="w-full flex items-center justify-between gap-3 py-2.5 px-2 rounded hover:bg-stone-100 dark:hover:bg-[#1D2F27] text-left"
                      >
                        <div>
                          <p className="text-sm font-medium">{f.name}</p>
                          <p className="text-xs text-stone-500 dark:text-stone-400">
                            {f.seasonalTiming}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-stone-400 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.dances.length > 0 && (
                <div>
                  <h4 className="text-xs font-medium text-stone-500 dark:text-stone-400 mb-2">
                    {tr(lang, 'Traditional Dances', 'ಸಾಂಪ್ರದಾಯಿಕ ನೃತ್ಯಗಳು')}
                  </h4>
                  {results.dances.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => {
                        onNavigate('dances');
                        onClose();
                      }}
                      className="w-full flex items-center justify-between gap-3 py-2 px-2 rounded hover:bg-stone-100 dark:hover:bg-[#1D2F27] text-left"
                    >
                      <span className="text-sm font-medium">{a.name}</span>
                      <span className="text-xs text-stone-500">{a.category}</span>
                    </button>
                  ))}
                </div>
              )}

              {results.music.length > 0 && (
                <div>
                  <h4 className="text-xs font-medium text-stone-500 dark:text-stone-400 mb-2">
                    {tr(lang, 'Folk Music', 'ಜಾನಪದ ಸಂಗೀತ')}
                  </h4>
                  {results.music.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => {
                        onNavigate('music');
                        onClose();
                      }}
                      className="w-full flex items-center justify-between gap-3 py-2 px-2 rounded hover:bg-stone-100 dark:hover:bg-[#1D2F27] text-left"
                    >
                      <span className="text-sm font-medium">{a.name}</span>
                      <span className="text-xs text-stone-500">{a.category}</span>
                    </button>
                  ))}
                </div>
              )}

              {results.songs.length > 0 && (
                <div>
                  <h4 className="text-xs font-medium text-stone-500 dark:text-stone-400 mb-2">
                    {tr(lang, 'Cultural Songs Used During Festivals', 'ಹಬ್ಬಗಳಲ್ಲಿ ಬಳಸುವ ಸಾಂಸ್ಕೃತಿಕ ಹಾಡುಗಳು')}
                  </h4>
                  {results.songs.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => {
                        onNavigate('culture');
                        onClose();
                      }}
                      className="w-full flex items-center justify-between gap-3 py-2 px-2 rounded hover:bg-stone-100 dark:hover:bg-[#1D2F27] text-left"
                    >
                      <span className="text-sm font-medium">{s.title}</span>
                      <span className="text-xs text-stone-500">{s.festivalName}</span>
                    </button>
                  ))}
                </div>
              )}

              {results.archive.length > 0 && (
                <div>
                  <h4 className="text-xs font-medium text-stone-500 dark:text-stone-400 mb-2">
                    {tr(lang, 'Historical Archive', 'ಐತಿಹಾಸಿಕ ಛಾಯಾಚಿತ್ರ ಸಂಗ್ರಹ')}
                  </h4>
                  {results.archive.map((ar) => (
                    <button
                      key={ar.id}
                      onClick={() => {
                        onNavigate('archive');
                        onClose();
                      }}
                      className="w-full flex items-center justify-between gap-3 py-2 px-2 rounded hover:bg-stone-100 dark:hover:bg-[#1D2F27] text-left"
                    >
                      <span className="text-sm font-medium">{ar.title}</span>
                      <span className="text-xs font-mono-tabular text-stone-500">{ar.accessionCode}</span>
                    </button>
                  ))}
                </div>
              )}

              {results.oral.length > 0 && (
                <div>
                  <h4 className="text-xs font-medium text-stone-500 dark:text-stone-400 mb-2">
                    {tr(lang, 'Oral Histories', 'ಮೌಖಿಕ ಇತಿಹಾಸ')}
                  </h4>
                  {results.oral.map((o) => (
                    <button
                      key={o.id}
                      onClick={() => {
                        onNavigate('oral-histories');
                        onClose();
                      }}
                      className="w-full flex items-center justify-between gap-3 py-2 px-2 rounded hover:bg-stone-100 dark:hover:bg-[#1D2F27] text-left"
                    >
                      <span className="text-sm font-medium">{o.title}</span>
                      <span className="text-xs text-stone-500">{o.location}</span>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
