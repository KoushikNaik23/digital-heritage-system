import React, { useEffect, useRef, useState } from 'react';
import { Volume2, Square, Music, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import { AppPage, FestivalSongItem, LanguageCode, PerformingArtItem } from '../types/heritage';
import { HeritageMedia } from '../components/MuseumArtwork';
import { tr } from '../i18n/translations';

interface ArtsPageProps {
  lang: LanguageCode;
  mode: 'dances' | 'music';
  arts: PerformingArtItem[];
  festivalSongs?: FestivalSongItem[];
  onNavigate?: (page: AppPage) => void;
}

const ART_CAT_KN: Record<string, string> = {
  All: 'ಎಲ್ಲಾ ವರ್ಗಗಳು',
  'Dance-Drama': 'ನೃತ್ಯ-ನಾಟಕ',
  'Folk Dance': 'ಜಾನಪದ ನೃತ್ಯ',
  'Ritual Performance': 'ಧಾರ್ಮಿಕ ಮತ್ತು ಆಚರಣಾ ನೃತ್ಯ',
  'Oral & Folk Music': 'ಮೌಖಿಕ ಮತ್ತು ಜಾನಪದ ಸಂಗೀತ',
};

export const ArtsPage: React.FC<ArtsPageProps> = ({
  lang,
  mode,
  arts,
  festivalSongs = [],
  onNavigate,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [playingId, setPlayingId] = useState<string | null>(null);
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
    setPlayingId(null);
  };

  useEffect(() => {
    setCategoryFilter('All');
    stopAudio();
  }, [mode]);

  useEffect(() => {
    return () => stopAudio();
  }, []);

  /**
   * Plays a respectful synthesized rhythmic/drone demonstration using the browser Web Audio API
   * so no third-party copyrighted audio files are needed.
   */
  const toggleDemoAudio = (id: string, pattern: 'yakshagana' | 'paddana' | 'dudi' | 'ambient') => {
    if (playingId === id) {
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
    setPlayingId(id);

    let step = 0;
    const playStep = () => {
      const now = ctx.currentTime;
      if (pattern === 'yakshagana' || pattern === 'dudi') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const isAccent = step % 4 === 0;
        osc.type = isAccent ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(isAccent ? 190 : step % 2 === 0 ? 140 : 280, now);
        osc.frequency.exponentialRampToValueAtTime(75, now + 0.14);
        gain.gain.setValueAtTime(isAccent ? 0.28 : 0.16, now);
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
    const intervalMs = pattern === 'yakshagana' ? 280 : pattern === 'dudi' ? 320 : 520;
    timerRef.current = window.setInterval(playStep, intervalMs);
  };

  const groupItems = arts.filter((a) => a.artGroup === (mode === 'dances' ? 'dance' : 'music'));
  const categories =
    mode === 'dances'
      ? ['All', 'Dance-Drama', 'Folk Dance', 'Ritual Performance']
      : ['All', 'Oral & Folk Music'];

  const filtered =
    categoryFilter === 'All' ? groupItems : groupItems.filter((a) => a.category === categoryFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Quick Section Switcher Bar */}
      {onNavigate && (
        <div className="flex flex-wrap items-center gap-2 pb-2 text-xs">
          <button
            onClick={() => onNavigate('home')}
            className="px-3 py-1.5 rounded-lg border border-stone-300 dark:border-[#2A4237] hover:bg-stone-100 dark:hover:bg-[#1D2F27] whitespace-nowrap"
          >
            ← {tr(lang, 'Home', 'ಮುಖಪುಟ')}
          </button>
          <button
            onClick={() => onNavigate('explorer')}
            className="px-3.5 py-1.5 rounded-lg bg-[#9A3412] hover:bg-[#7C2D12] text-white font-medium whitespace-nowrap"
          >
            {tr(lang, 'Go to Places Section', 'ಸ್ಥಳಗಳ ವಿಭಾಗಕ್ಕೆ ಹೋಗಿ')}
          </button>
          <button
            onClick={() => onNavigate('dances')}
            className={`px-3 py-1.5 rounded-lg border whitespace-nowrap ${
              mode === 'dances'
                ? 'bg-[#143628] text-white border-[#143628] dark:bg-[#2D6A4F] dark:border-[#2D6A4F]'
                : 'border-stone-300 dark:border-[#2A4237] hover:bg-stone-100 dark:hover:bg-[#1D2F27]'
            }`}
          >
            {tr(lang, 'Dances', 'ನೃತ್ಯಗಳು')}
          </button>
          <button
            onClick={() => onNavigate('music')}
            className={`px-3 py-1.5 rounded-lg border whitespace-nowrap ${
              mode === 'music'
                ? 'bg-[#143628] text-white border-[#143628] dark:bg-[#2D6A4F] dark:border-[#2D6A4F]'
                : 'border-stone-300 dark:border-[#2A4237] hover:bg-stone-100 dark:hover:bg-[#1D2F27]'
            }`}
          >
            {tr(lang, 'Music & Festival Songs', 'ಸಂಗೀತ ಮತ್ತು ಹಬ್ಬದ ಹಾಡುಗಳು')}
          </button>
          <button
            onClick={() => onNavigate('map')}
            className="px-3 py-1.5 rounded-lg border border-stone-300 dark:border-[#2A4237] hover:bg-stone-100 dark:hover:bg-[#1D2F27] whitespace-nowrap"
          >
            {tr(lang, 'Historical Map', 'ಐತಿಹಾಸಿಕ ನಕ್ಷೆ')}
          </button>
        </div>
      )}

      <div className="border-b border-stone-200 dark:border-[#24382F] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium">
            {mode === 'dances'
              ? tr(lang, 'Living Stage & Folk Choreography', 'ಜೀವಂತ ರಂಗಭೂಮಿ ಮತ್ತು ಜಾನಪದ ನೃತ್ಯ ಪರಂಪರೆ')
              : tr(lang, 'Oral Epics, Folk Melodies & Percussion', 'ಮೌಖಿಕ ಮಹಾಕಾವ್ಯಗಳು ಮತ್ತು ಜಾನಪದ ಸಂಗೀತ')}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold">
            {mode === 'dances'
              ? tr(lang, 'Traditional Dances of Moodbidre & Manglore', 'ಮೂಡುಬಿದಿರೆ ಮತ್ತು ಮಂಗಳೂರಿನ ಸಾಂಪ್ರದಾಯಿಕ ನೃತ್ಯಗಳು')
              : tr(lang, 'Folk Music & Cultural Festival Songs', 'ಜಾನಪದ ಸಂಗೀತ ಮತ್ತು ಹಬ್ಬದ ಸಾಂಸ್ಕೃತಿಕ ಹಾಡುಗಳು')}
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 max-w-3xl">
            {mode === 'dances'
              ? tr(
                  lang,
                  'Explore Yakshagana (Thenkuthittu), Pili Nalike (Tiger Dance), Dudi Kunitha, Karangolu Kunitha, Kangilu Kunitha, Aati Kalenja ritual movements, and Kolkali. Built-in synthesized rhythm previews demonstrate each percussive tradition.',
                  'ಯಕ್ಷಗಾನ (ತೆಂಕುತಿಟ್ಟು), ಪಿಲಿ ನಲಿಕೆ (ಹುಲಿ ವೇಷ), ದುಡಿ ಕುಣಿತ, ಕರಂಗೋಲು, ಕಂಗಿಲು ಕುಣಿತ, ಆಟಿ ಕಳೆಂಜ ಮತ್ತು ಕೋಲ್ಕಲಿ ನೃತ್ಯ ಪರಂಪರೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.',
                )
              : tr(
                  lang,
                  'Discover Tulu Paddana oral epics, Konkani Mandos & Voviyos, Beary folk songs, Yakshagana Bhagavathike, Nagaswara & Dakke Bali temple music, Sobane agrarian songs, and cultural songs sung during festivals.',
                  'ತುಳು ಪಾಡ್ದನ, ಕೊಂಕಣಿ ಮಾಂಡೋ–ವೋವಿಯೋ, ಬ್ಯಾರಿ ಜಾನಪದ ಗೀತೆಗಳು, ಯಕ್ಷಗಾನ ಭಾಗವತಿಕೆ, ನಾಗಸ್ವರ–ಡಕ್ಕೆ ಬಲಿ ಮತ್ತು ಹಬ್ಬಗಳಲ್ಲಿ ಹಾಡುವ ಸಾಂಸ್ಕೃತಿಕ ಹಾಡುಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.',
                )}
          </p>
        </div>

        {onNavigate && (
          <button
            onClick={() => onNavigate(mode === 'dances' ? 'music' : 'dances')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] text-xs font-medium hover:bg-stone-100 dark:hover:bg-[#1D2F27] whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>
              {mode === 'dances'
                ? tr(lang, 'Explore Music & Festival Songs', 'ಸಂಗೀತ ಮತ್ತು ಹಬ್ಬದ ಹಾಡುಗಳನ್ನು ನೋಡಿ')
                : tr(lang, 'Explore Traditional Dances', 'ಸಾಂಪ್ರದಾಯಿಕ ನೃತ್ಯಗಳನ್ನು ನೋಡಿ')}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {categories.length > 2 && (
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                categoryFilter === cat
                  ? 'bg-[#143628] text-white dark:bg-[#2D6A4F]'
                  : 'bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#2A4237] hover:bg-stone-100'
              }`}
            >
              {lang === 'kn' ? ART_CAT_KN[cat] ?? cat : cat}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filtered.map((art) => {
          const isPlaying = playingId === art.id;
          return (
            <article
              key={art.id}
              className="flex flex-col bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] rounded-xl overflow-hidden"
            >
              <HeritageMedia
                src={art.imageUrl}
                alt={art.name}
                title={art.name}
                subtitle={lang === 'kn' ? art.name : art.nameKn}
                category={lang === 'kn' ? ART_CAT_KN[art.category] ?? art.category : art.category}
                aspectClass="aspect-[16/9]"
                imageCrop={art.imageCrop}
              />
              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#9A3412] dark:text-[#D97757]">
                    <span>{lang === 'kn' ? ART_CAT_KN[art.category] ?? art.category : art.category}</span>
                    <span className="truncate max-w-[60%] text-right">{art.relatedFestivals.join(' · ')}</span>
                  </div>
                  <h2 className="font-display text-3xl font-semibold">
                    {lang === 'kn' ? art.nameKn : art.name}
                  </h2>
                  <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                    {art.description}
                  </p>
                  <div className="pt-2 space-y-1.5 text-xs text-stone-600 dark:text-stone-400">
                    <p>
                      <strong className="text-[#1C1917] dark:text-stone-200">
                        {tr(lang, 'Instruments:', 'ವಾದ್ಯಗಳು:')}
                      </strong>{' '}
                      {art.instruments.join(', ')}
                    </p>
                    <p>
                      <strong className="text-[#1C1917] dark:text-stone-200">
                        {tr(lang, 'Community & Artists:', 'ಸಮುದಾಯ ಮತ್ತು ಕಲಾವಿದರು:')}
                      </strong>{' '}
                      {art.artistAndCommunity}
                    </p>
                    <p>
                      <strong className="text-[#1C1917] dark:text-stone-200">
                        {tr(lang, 'Significance:', 'ಮಹತ್ವ:')}
                      </strong>{' '}
                      {art.culturalSignificance}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-[#F7F4EE] dark:bg-[#0E1713] border border-stone-200 dark:border-[#24382F] space-y-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs font-medium">
                      <Music className="w-4 h-4 text-[#143628] dark:text-[#7CC49E]" />
                      <span>
                        {tr(lang, 'Educational Rhythm / Scale Preview', 'ಶೈಕ್ಷಣಿಕ ಲಯ / ಸ್ವರ ಪೂರ್ವವೀಕ್ಷಣೆ')}
                      </span>
                    </div>
                    <button
                      onClick={() => toggleDemoAudio(art.id, art.audioDemoPattern)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        isPlaying
                          ? 'bg-[#9A3412] text-white'
                          : 'bg-[#143628] hover:bg-[#1B4332] text-white'
                      }`}
                    >
                      {isPlaying ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                      <span>
                        {isPlaying
                          ? tr(lang, 'Stop Audio', 'ನಿಲ್ಲಿಸಿ')
                          : tr(lang, 'Play Cadence', 'ಲಯ ಕೇಳಿ')}
                      </span>
                    </button>
                  </div>
                  <p className="flex items-start gap-1.5 text-[11px] text-stone-500 dark:text-stone-400">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#143628] dark:text-[#7CC49E]" />
                    <span>{art.permissionNote}</span>
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Cultural Songs Used During Festivals (displayed in Music section) */}
      {mode === 'music' && festivalSongs.length > 0 && (
        <section className="pt-8 border-t border-stone-200 dark:border-[#24382F] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{tr(lang, 'Ceremonial & Seasonal Repertoire', 'ಹಬ್ಬ ಮತ್ತು ಆಚರಣೆಗಳ ಸಂಗೀತ')}</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-1">
                {tr(lang, 'Cultural Songs Used During Festivals', 'ಹಬ್ಬಗಳಲ್ಲಿ ಬಳಸುವ ಸಾಂಸ್ಕೃತಿಕ ಹಾಡುಗಳು')}
              </h2>
            </div>
            {onNavigate && (
              <button
                onClick={() => onNavigate('culture')}
                className="text-xs font-semibold text-[#143628] dark:text-[#7CC49E] hover:underline whitespace-nowrap shrink-0"
              >
                {tr(lang, 'Open Festival Calendar →', 'ಹಬ್ಬಗಳ ಕ್ಯಾಲೆಂಡರ್ ನೋಡಿ →')}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {festivalSongs.map((song) => {
              const isPlaying = playingId === song.id;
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
                    <div className="text-xs text-stone-600 dark:text-stone-400 space-y-1 pt-1">
                      <p>
                        <strong className="text-[#1C1917] dark:text-stone-200">
                          {tr(lang, 'Occasion:', 'ಸಂದರ್ಭ:')}
                        </strong>{' '}
                        {song.occasions}
                      </p>
                      <p>
                        <strong className="text-[#1C1917] dark:text-stone-200">
                          {tr(lang, 'Instruments:', 'ವಾದ್ಯಗಳು:')}
                        </strong>{' '}
                        {song.instruments.join(', ')}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-stone-200/70 dark:border-[#24382F] flex items-center justify-between gap-2">
                    <span className="text-[11px] text-stone-500 dark:text-stone-400 line-clamp-1">
                      {song.lyricalTheme}
                    </span>
                    <button
                      onClick={() => toggleDemoAudio(song.id, song.audioDemoPattern)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        isPlaying
                          ? 'bg-[#9A3412] text-white'
                          : 'bg-[#143628] hover:bg-[#1B4332] text-white'
                      }`}
                    >
                      {isPlaying ? <Square className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
                      <span>{isPlaying ? tr(lang, 'Stop', 'ನಿಲ್ಲಿಸಿ') : tr(lang, 'Listen', 'ಕೇಳಿ')}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
