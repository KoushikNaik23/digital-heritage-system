import React, { useMemo, useState } from 'react';
import { Clock, ArrowUpRight, X } from 'lucide-react';
import { HeritagePeriod, HeritagePlace, LanguageCode, TimelineEventItem } from '../types/heritage';
import { PERIOD_KN, tr } from '../i18n/translations';

interface TimelinePageProps {
  lang: LanguageCode;
  timeline: TimelineEventItem[];
  places: HeritagePlace[];
  onSelectPlace: (id: string) => void;
}

const TIMELINE_CAT_KN: Record<string, string> = {
  All: 'ಎಲ್ಲಾ ವರ್ಗಗಳು',
  Architecture: 'ವಾಸ್ತುಶಿಲ್ಪ',
  'Maritime & Trade': 'ಕಡಲ ಮತ್ತು ವ್ಯಾಪಾರ',
  'Maritime & Defense': 'ಕಡಲ ಮತ್ತು ರಕ್ಷಣೆ',
  'Culture & Literature': 'ಸಂಸ್ಕೃತಿ ಮತ್ತು ಸಾಹಿತ್ಯ',
  Polity: 'ರಾಜಕೀಯ ಇತಿಹಾಸ',
};

export const TimelinePage: React.FC<TimelinePageProps> = ({
  lang,
  timeline,
  places,
  onSelectPlace,
}) => {
  const [periodFilter, setPeriodFilter] = useState<'All' | HeritagePeriod>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [selectedEvent, setSelectedEvent] = useState<TimelineEventItem | null>(null);

  const periods: ('All' | HeritagePeriod)[] = [
    'All',
    'Ancient & Alupa Era',
    'Vijayanagara & Feudatory Era',
    'Early Modern & Tipu Era',
    'Colonial & 19th–20th Century',
  ];

  const categories = ['All', 'Architecture', 'Maritime & Trade', 'Maritime & Defense', 'Culture & Literature', 'Polity'];

  const filtered = useMemo(() => {
    return [...timeline]
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .filter((ev) => {
        if (periodFilter !== 'All' && ev.period !== periodFilter) return false;
        if (categoryFilter !== 'All' && ev.category !== categoryFilter) return false;
        return true;
      });
  }, [timeline, periodFilter, categoryFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-stone-200 dark:border-[#24382F] pb-6 space-y-2">
        <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium">
          {tr(lang, 'Documented Chronology', 'ದಾಖಲಿತ ಕಾಲಾನುಕ್ರಮಣಿಕೆ')}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold">
          {tr(lang, 'Historical Timeline of Moodbidri & Mangaluru', 'ಮೂಡುಬಿದಿರೆ ಮತ್ತು ಮಂಗಳೂರಿನ ಐತಿಹಾಸಿಕ ಕಾಲಾನುಕ್ರಮಣಿಕೆ')}
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400 max-w-3xl">
          {tr(
            lang,
            'Tracing documented inscriptions, monument foundations, maritime ports, and cultural milestones. Where epigraphic precision is unavailable, entries explicitly state "Date unknown" rather than speculating.',
            'ದಾಖಲಿತ ಶಾಸನಗಳು, ಸ್ಮಾರಕ ಸ್ಥಾಪನೆಗಳು, ಕಡಲ ಬಂದರುಗಳು ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ಮೈಲಿಗಲ್ಲುಗಳ ವಿವರಣೆ. ಶಾಸನದ ನಿಖರ ದಿನಾಂಕ ಲಭ್ಯವಿಲ್ಲದ ಕಡೆ ಊಹಿಸದೆ "ದಿನಾಂಕ ತಿಳಿದಿಲ್ಲ" ಎಂದು ನಮೂದಿಸಲಾಗಿದೆ.',
          )}
        </p>
      </div>

      {/* Filters */}
      <div className="p-4 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] text-stone-500 dark:text-stone-400 mb-1.5">
            {tr(lang, 'Filter by Historical Period', 'ಐತಿಹಾಸಿಕ ಕಾಲಘಟ್ಟದಿಂದ ಶೋಧಿಸಿ')}
          </label>
          <select
            value={periodFilter}
            onChange={(e) => setPeriodFilter(e.target.value as 'All' | HeritagePeriod)}
            className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-xs"
          >
            {periods.map((p) => (
              <option key={p} value={p}>
                {lang === 'kn' ? PERIOD_KN[p] ?? p : p}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[11px] text-stone-500 dark:text-stone-400 mb-1.5">
            {tr(lang, 'Filter by Category', 'ವರ್ಗದ ಪ್ರಕಾರ ಶೋಧಿಸಿ')}
          </label>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-xs"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {lang === 'kn' ? TIMELINE_CAT_KN[c] ?? c : c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Timeline List */}
      <div className="divide-y divide-stone-200 dark:divide-[#24382F] bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] rounded-xl">
        {filtered.map((ev) => {
          const relatedPlace = places.find((p) => p.id === ev.relatedPlaceId);
          return (
            <div
              key={ev.id}
              onClick={() => setSelectedEvent(ev)}
              className="p-6 hover:bg-[#F7F4EE] dark:hover:bg-[#192821] transition-colors cursor-pointer grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
            >
              <div className="md:col-span-3 space-y-1">
                <p className="font-mono-tabular text-sm font-semibold text-[#9A3412] dark:text-[#D97757]">
                  {ev.yearLabel}
                </p>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  {lang === 'kn' ? PERIOD_KN[ev.period] ?? ev.period : ev.period}
                </p>
              </div>
              <div className="md:col-span-7 space-y-1.5">
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  {lang === 'kn' ? TIMELINE_CAT_KN[ev.category] ?? ev.category : ev.category}
                </p>
                <h2 className="font-display text-2xl font-semibold">{ev.title}</h2>
                <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  {ev.description}
                </p>
                <p className="text-[11px] text-stone-500 dark:text-stone-400 pt-1">
                  {tr(lang, 'Source:', 'ಮೂಲ:')} {ev.source}
                </p>
              </div>
              <div className="md:col-span-2 flex md:justify-end items-center">
                {relatedPlace && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectPlace(relatedPlace.id);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#143628] dark:text-[#7CC49E] hover:underline"
                  >
                    <span>{relatedPlace.name.split('(')[0].trim()}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Timeline Event Detail Modal */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] rounded-xl max-w-lg w-full p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-stone-200 dark:border-[#24382F] pb-3">
              <div>
                <p className="font-mono-tabular text-xs text-[#9A3412] dark:text-[#D97757]">
                  {selectedEvent.yearLabel}
                </p>
                <h3 className="font-display text-2xl font-semibold mt-1">{selectedEvent.title}</h3>
              </div>
              <button
                onClick={() => setSelectedEvent(null)}
                className="p-1.5 rounded hover:bg-stone-100 dark:hover:bg-[#1D2F27]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
              {selectedEvent.description}
            </p>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {tr(lang, 'Period:', 'ಕಾಲಘಟ್ಟ:')}{' '}
              {lang === 'kn' ? PERIOD_KN[selectedEvent.period] ?? selectedEvent.period : selectedEvent.period} ·{' '}
              {tr(lang, 'Category:', 'ವರ್ಗ:')}{' '}
              {lang === 'kn' ? TIMELINE_CAT_KN[selectedEvent.category] ?? selectedEvent.category : selectedEvent.category}
            </p>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {tr(lang, 'Verified Source:', 'ದೃಢೀಕೃತ ಆಕರ:')} {selectedEvent.source}
            </p>
            {selectedEvent.relatedPlaceId && (
              <button
                onClick={() => {
                  const id = selectedEvent.relatedPlaceId!;
                  setSelectedEvent(null);
                  onSelectPlace(id);
                }}
                className="w-full py-2.5 rounded-lg bg-[#143628] text-white text-xs font-medium"
              >
                {tr(lang, 'Open Related Monument Record', 'ಸಂಬಂಧಿತ ಸ್ಮಾರಕದ ದಾಖಲೆ ತೆರೆಯಿರಿ')}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
