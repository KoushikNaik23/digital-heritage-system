import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, Heart, X, ArrowUpRight, Music, Volume2, Square, ShieldCheck } from 'lucide-react';
import { FestivalItem, FestivalSongItem, HeritagePlace, LanguageCode } from '../types/heritage';
import { HeritageMedia } from '../components/MuseumArtwork';
import { tr } from '../i18n/translations';

interface CulturePageProps {
  lang: LanguageCode;
  festivals: FestivalItem[];
  festivalSongs: FestivalSongItem[];
  places: HeritagePlace[];
  favouriteFestivals: string[];
  onToggleFavouriteFestival: (id: string) => void;
  onSelectPlace: (id: string) => void;
}

const MONTH_LABELS_KN: Record<string, string> = {
  All: 'ಎಲ್ಲಾ ತಿಂಗಳುಗಳು',
  'Jan–Mar': 'ಜನವರಿ–ಮಾರ್ಚ್',
  'Apr–Jun': 'ಏಪ್ರಿಲ್–ಜೂನ್',
  'Jul–Sep': 'ಜುಲೈ–ಸೆಪ್ಟೆಂಬರ್',
  'Oct–Dec': 'ಅಕ್ಟೋಬರ್–ಡಿಸೆಂಬರ್',
  'Nov–Mar': 'ನವೆಂಬರ್–ಮಾರ್ಚ್',
  'Varies (Lunar/Tulu Calendar)': 'ಬದಲಾಗುತ್ತದೆ (ಚಾಂದ್ರಮಾನ/ತುಳು ಪಂಚಾಂಗ)',
};

export const CulturePage: React.FC<CulturePageProps> = ({
  lang,
  festivals,
  festivalSongs,
  places,
  favouriteFestivals,
  onToggleFavouriteFestival,
  onSelectPlace,
}) => {
  const [monthFilter, setMonthFilter] = useState<string>('All');
  const [songFestivalFilter, setSongFestivalFilter] = useState<string>('All');
  const [selectedFestival, setSelectedFestival] = useState<FestivalItem | null>(null);
  const [playingSongId, setPlayingSongId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const stopAudio = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setPlayingSongId(null);
  };

  useEffect(() => {
    return () => stopAudio();
  }, []);

  const toggleSongAudio = (song: FestivalSongItem) => {
    if (playingSongId === song.id) {
      stopAudio();
      return;
    }
    stopAudio();

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    audioCtxRef.current = ctx;
    setPlayingSongId(song.id);

    let step = 0;
    const playStep = () => {
      const now = ctx.currentTime;
      if (song.audioDemoPattern === 'yakshagana' || song.audioDemoPattern === 'dudi') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const isAccent = step % 4 === 0;
        osc.type = isAccent ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(isAccent ? 190 : step % 2 === 0 ? 140 : 280, now);
        osc.frequency.exponentialRampToValueAtTime(75, now + 0.14);
        gain.gain.setValueAtTime(isAccent ? 0.25 : 0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.19);
      } else {
        const notes = [261.63, 293.66, 329.63, 392.0, 329.63, 293.66];
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(notes[step % notes.length], now);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.46);
      }
      step += 1;
    };

    playStep();
    const intervalMs =
      song.audioDemoPattern === 'yakshagana' ? 280 : song.audioDemoPattern === 'dudi' ? 320 : 520;
    timerRef.current = window.setInterval(playStep, intervalMs);
  };

  const monthOptions = [
    'All',
    'Jan–Mar',
    'Apr–Jun',
    'Jul–Sep',
    'Oct–Dec',
    'Nov–Mar',
    'Varies (Lunar/Tulu Calendar)',
  ];

  const filtered = useMemo(() => {
    if (monthFilter === 'All') return festivals;
    return festivals.filter((f) => f.monthWindow === monthFilter);
  }, [festivals, monthFilter]);

  const filteredSongs = useMemo(() => {
    if (songFestivalFilter === 'All') return festivalSongs;
    return festivalSongs.filter((s) => s.festivalId === songFestivalFilter);
  }, [festivalSongs, songFestivalFilter]);

  const modalLinkedSongs = useMemo(() => {
    if (!selectedFestival) return [];
    return festivalSongs.filter((s) => s.festivalId === selectedFestival.id);
  }, [selectedFestival, festivalSongs]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="border-b border-stone-200 dark:border-[#24382F] pb-6 space-y-2">
        <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium">
          {tr(lang, 'Living Cultural Calendar', 'ಜೀವಂತ ಸಾಂಸ್ಕೃತಿಕ ಕ್ಯಾಲೆಂಡರ್')}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold">
          {tr(lang, 'Culture, Rituals & Festivals', 'ಸಂಸ್ಕೃತಿ, ಆಚರಣೆಗಳು ಮತ್ತು ಹಬ್ಬಗಳು')}
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400 max-w-3xl">
          {tr(
            lang,
            'Celebrations of Moodbidri and Mangaluru rooted in Tulu solar and regional lunar calendars. Exact annual dates depend on local temple, basadi, parish, and community announcements and are never invented here.',
            'ಮೂಡುಬಿದಿರೆ ಮತ್ತು ಮಂಗಳೂರಿನ ಹಬ್ಬಗಳು ತುಳು ಸೌರಮಾನ ಮತ್ತು ಪ್ರಾದೇಶಿಕ ಚಾಂದ್ರಮಾನ ಪಂಚಾಂಗಗಳನ್ನು ಆಧರಿಸಿವೆ. ನಿಖರ ವಾರ್ಷಿಕ ದಿನಾಂಕಗಳು ಸ್ಥಳೀಯ ದೇವಾಲಯ, ಬಸದಿ ಮತ್ತು ಸಮುದಾಯದ ಪ್ರಕಟಣೆಗಳಿಗೆ ಒಳಪಟ್ಟಿರುತ್ತವೆ.',
          )}
        </p>
      </div>

      {/* Cultural Calendar Seasonal Filter */}
      <div className="p-5 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-3">
        <div className="flex items-center gap-2 text-xs font-medium text-stone-600 dark:text-stone-300">
          <Calendar className="w-4 h-4 text-[#9A3412] dark:text-[#D97757]" />
          <span>{tr(lang, 'Filter Cultural Calendar by Seasonal Window:', 'ಋತುಮಾನದ ಪ್ರಕಾರ ಹಬ್ಬಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ:')}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {monthOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setMonthFilter(opt)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                monthFilter === opt
                  ? 'bg-[#143628] text-white dark:bg-[#2D6A4F]'
                  : 'bg-[#F7F4EE] dark:bg-[#0E1713] border border-stone-200 dark:border-[#2A4237] text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-[#1D2F27]'
              }`}
            >
              {lang === 'kn' ? MONTH_LABELS_KN[opt] || opt : opt}
            </button>
          ))}
        </div>
      </div>

      {/* Festival Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((fest) => {
          const isFav = favouriteFestivals.includes(fest.id);
          return (
            <article
              key={fest.id}
              className="group flex flex-col bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] rounded-xl overflow-hidden hover:border-stone-300 dark:hover:border-[#3A594B] transition-colors"
            >
              <div className="cursor-pointer" onClick={() => setSelectedFestival(fest)}>
                <HeritageMedia
                  src={fest.imageUrl}
                  alt={fest.name}
                  title={fest.name}
                  subtitle={fest.nameKn}
                  category={lang === 'kn' ? MONTH_LABELS_KN[fest.monthWindow] || fest.monthWindow : fest.monthWindow}
                  aspectClass="aspect-[4/3]"
                  imageCrop={fest.imageCrop}
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
                    <span className="truncate">
                      {lang === 'kn' ? MONTH_LABELS_KN[fest.monthWindow] || fest.monthWindow : fest.monthWindow}
                    </span>
                    <button
                      onClick={() => onToggleFavouriteFestival(fest.id)}
                      aria-label={isFav ? 'Remove festival from favourites' : 'Save festival'}
                      className="p-1.5 rounded hover:bg-stone-100 dark:hover:bg-[#1D2F27]"
                    >
                      <Heart
                        className={`w-4 h-4 ${isFav ? 'fill-[#9A3412] text-[#9A3412] dark:fill-[#D97757] dark:text-[#D97757]' : ''}`}
                      />
                    </button>
                  </div>
                  <h2
                    onClick={() => setSelectedFestival(fest)}
                    className="font-display text-2xl font-semibold mt-1 cursor-pointer hover:text-[#143628] dark:hover:text-[#7CC49E]"
                  >
                    {fest.name}
                  </h2>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                    {fest.communityAndRegion}
                  </p>
                  <p className="text-sm text-stone-600 dark:text-stone-300 mt-2.5 line-clamp-3 leading-relaxed">
                    {fest.culturalMeaning}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-200/70 dark:border-[#24382F] flex items-center justify-between">
                  <span className="text-[11px] text-stone-500 dark:text-stone-400 truncate max-w-[60%]">
                    {fest.seasonalTiming.split('(')[0].trim()}
                  </span>
                  <button
                    onClick={() => setSelectedFestival(fest)}
                    className="text-xs font-semibold text-[#143628] dark:text-[#7CC49E] hover:underline whitespace-nowrap shrink-0"
                  >
                    {tr(lang, 'Read Tradition →', 'ವಿವರ ಓದಿ →')}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Cultural Songs Used During Festivals Section */}
      <section className="pt-8 border-t border-stone-200 dark:border-[#24382F] space-y-6">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium flex items-center gap-1.5">
            <Music className="w-3.5 h-3.5" />
            <span>{tr(lang, 'Festival Songs & Oral Heritage', 'ಹಬ್ಬದ ಹಾಡುಗಳು ಮತ್ತು ಮೌಖಿಕ ಸಂಗೀತ')}</span>
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold">
            {tr(lang, 'Cultural Songs Used During Festivals', 'ಹಬ್ಬಗಳಲ್ಲಿ ಬಳಸುವ ಸಾಂಸ್ಕೃತಿಕ ಹಾಡುಗಳು')}
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400 max-w-3xl">
            {tr(
              lang,
              'Explore the Paddanas, ritual hymns, harvest ballads, Sobane verses, and percussion cycles traditionally sung and played during Moodbidri and Mangaluru festivals.',
              'ಮೂಡುಬಿದಿರೆ ಮತ್ತು ಮಂಗಳೂರಿನ ಹಬ್ಬಗಳಲ್ಲಿ ಸಾಂಪ್ರದಾಯಿಕವಾಗಿ ಹಾಡುವ ಪಾಡ್ದನಗಳು, ಭಕ್ತಿ ಗೀತೆಗಳು, ಸುಗ್ಗಿ ಹಾಡುಗಳು, ಸೋಬಾನೆ ಪದಗಳು ಮತ್ತು ವಾದ್ಯ ಲಯಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.',
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSongFestivalFilter('All')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              songFestivalFilter === 'All'
                ? 'bg-[#143628] text-white dark:bg-[#2D6A4F]'
                : 'bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#2A4237] text-stone-700 dark:text-stone-300'
            }`}
          >
            {tr(lang, 'All Festivals', 'ಎಲ್ಲಾ ಹಬ್ಬಗಳು')}
          </button>
          {festivalSongs.map((song) => (
            <button
              key={song.festivalId}
              onClick={() => setSongFestivalFilter(song.festivalId)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                songFestivalFilter === song.festivalId
                  ? 'bg-[#143628] text-white dark:bg-[#2D6A4F]'
                  : 'bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#2A4237] text-stone-700 dark:text-stone-300'
              }`}
            >
              {song.festivalName}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSongs.map((song) => {
            const isPlaying = playingSongId === song.id;
            return (
              <article
                key={song.id}
                className="flex flex-col justify-between p-5 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#9A3412] dark:text-[#D97757] font-medium">
                    <span className="truncate">{song.festivalName}</span>
                    <span className="text-stone-500 dark:text-stone-400 shrink-0">{song.language}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold leading-snug">
                    {song.title}
                  </h3>
                  <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                    {song.culturalContext}
                  </p>
                  <div className="text-xs text-stone-600 dark:text-stone-400 space-y-1.5 pt-1">
                    <p>
                      <strong className="text-[#1C1917] dark:text-stone-200">
                        {tr(lang, 'When Performed:', 'ಹಾಡುವ ಸಂದರ್ಭ:')}
                      </strong>{' '}
                      {song.occasions}
                    </p>
                    <p>
                      <strong className="text-[#1C1917] dark:text-stone-200">
                        {tr(lang, 'Theme:', 'ವಸ್ತು ವಿಷಯ:')}
                      </strong>{' '}
                      {song.lyricalTheme}
                    </p>
                    <p>
                      <strong className="text-[#1C1917] dark:text-stone-200">
                        {tr(lang, 'Instruments:', 'ವಾದ್ಯಗಳು:')}
                      </strong>{' '}
                      {song.instruments.join(', ')}
                    </p>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-[#F7F4EE] dark:bg-[#0E1713] border border-stone-200 dark:border-[#24382F] space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-stone-600 dark:text-stone-300">
                      {tr(lang, 'Cadence Preview', 'ಲಯದ ಮುನ್ನೋಟ')}
                    </span>
                    <button
                      onClick={() => toggleSongAudio(song)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        isPlaying
                          ? 'bg-[#9A3412] text-white'
                          : 'bg-[#143628] hover:bg-[#1B4332] text-white'
                      }`}
                    >
                      {isPlaying ? <Square className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
                      <span>
                        {isPlaying
                          ? tr(lang, 'Stop Audio', 'ನಿಲ್ಲಿಸಿ')
                          : tr(lang, 'Play Rhythm', 'ಲಯ ಕೇಳಿ')}
                      </span>
                    </button>
                  </div>
                  <p className="flex items-start gap-1 text-[11px] text-stone-500 dark:text-stone-400">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#143628] dark:text-[#7CC49E]" />
                    <span>{song.permissionNote}</span>
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Festival Detail Modal */}
      {selectedFestival && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedFestival(null)}
        >
          <div
            className="bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] rounded-xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-stone-200 dark:border-[#24382F] pb-4">
              <div>
                <p className="text-xs text-[#9A3412] dark:text-[#D97757] font-medium">
                  {selectedFestival.seasonalTiming}
                </p>
                <h2 className="font-display text-3xl font-semibold mt-1">
                  {selectedFestival.name}
                </h2>
                {lang === 'en' && (
                  <p className="text-sm text-stone-500 dark:text-stone-400">{selectedFestival.nameKn}</p>
                )}
              </div>
              <button
                onClick={() => setSelectedFestival(null)}
                className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-[#1D2F27]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#1C1917] dark:text-white">
                  {tr(lang, 'Cultural Meaning', 'ಸಾಂಸ್ಕೃತಿಕ ಮಹತ್ವ')}
                </h3>
                <p className="mt-1">{selectedFestival.culturalMeaning}</p>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[#1C1917] dark:text-white">
                  {tr(lang, 'Documented History & Origin', 'ಇತಿಹಾಸ ಮತ್ತು ಮೂಲ')}
                </h3>
                <p className="mt-1">{selectedFestival.historyOrigin}</p>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[#1C1917] dark:text-white">
                  {tr(lang, 'Traditional Activities', 'ಸಾಂಪ್ರದಾಯಿಕ ಆಚರಣೆಗಳು')}
                </h3>
                <ul className="mt-1 list-disc pl-5 space-y-1">
                  {selectedFestival.traditionalActivities.map((act, idx) => (
                    <li key={idx}>{act}</li>
                  ))}
                </ul>
              </div>

              {modalLinkedSongs.length > 0 && (
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#1C1917] dark:text-white">
                    {tr(lang, 'Cultural Songs Used During This Festival', 'ಈ ಹಬ್ಬದಲ್ಲಿ ಹಾಡುವ ಸಾಂಸ್ಕೃತಿಕ ಹಾಡುಗಳು')}
                  </h3>
                  <div className="mt-2 space-y-2.5">
                    {modalLinkedSongs.map((song) => {
                      const isPlaying = playingSongId === song.id;
                      return (
                        <div
                          key={song.id}
                          className="p-3.5 rounded-lg bg-[#F7F4EE] dark:bg-[#0E1713] border border-stone-200 dark:border-[#24382F] space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <p className="font-semibold text-sm text-[#1C1917] dark:text-white">
                              {song.title}
                            </p>
                            <button
                              onClick={() => toggleSongAudio(song)}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium shrink-0 ${
                                isPlaying
                                  ? 'bg-[#9A3412] text-white'
                                  : 'bg-[#143628] text-white'
                              }`}
                            >
                              {isPlaying ? <Square className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
                              <span>{isPlaying ? tr(lang, 'Stop', 'ನಿಲ್ಲಿಸಿ') : tr(lang, 'Listen', 'ಕೇಳಿ')}</span>
                            </button>
                          </div>
                          <p className="text-xs text-stone-600 dark:text-stone-400">
                            {song.language} · {song.instruments.join(', ')}
                          </p>
                          <p className="text-xs text-stone-600 dark:text-stone-300">
                            {song.occasions}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div>
                <h3 className="font-display text-xl font-semibold text-[#1C1917] dark:text-white">
                  {tr(lang, 'Related Heritage Places', 'ಸಂಬಂಧಿತ ಪರಂಪರೆಯ ತಾಣಗಳು')}
                </h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedFestival.relatedPlaceIds.map((pid) => {
                    const p = places.find((item) => item.id === pid);
                    if (!p) return null;
                    return (
                      <button
                        key={pid}
                        onClick={() => {
                          setSelectedFestival(null);
                          onSelectPlace(pid);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-stone-300 dark:border-[#2A4237] text-xs font-medium hover:bg-stone-100 dark:hover:bg-[#1D2F27]"
                      >
                        <span>{p.name}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="pt-3 border-t border-stone-200 dark:border-[#24382F] text-xs text-stone-500 dark:text-stone-400">
                {tr(lang, 'Sources:', 'ಮೂಲಗಳು:')} {selectedFestival.sources.join(' · ')}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
