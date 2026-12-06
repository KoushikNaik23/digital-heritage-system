import React, { useEffect, useState } from 'react';
import { Mic, Volume2, Square, PlusCircle, ShieldCheck } from 'lucide-react';
import { CommunityContribution, LanguageCode, OralHistoryItem } from '../types/heritage';
import { tr } from '../i18n/translations';

interface OralHistoriesPageProps {
  lang: LanguageCode;
  oralHistories: OralHistoryItem[];
  approvedStories: CommunityContribution[];
  onNavigateContribute: () => void;
}

const THEME_KN: Record<string, string> = {
  All: 'ಎಲ್ಲಾ ವಿಷಯಗಳು',
  'Fishing & Coast': 'ಮೀನುಗಾರಿಕೆ ಮತ್ತು ಕರಾವಳಿ',
  'Agriculture & Estates': 'ಕೃಷಿ ಮತ್ತು ತೋಟಗಳು',
  'Old Markets': 'ಹಳೆಯ ಮಾರುಕಟ್ಟೆಗಳು',
  'Traditional Homes': 'ಸಾಂಪ್ರದಾಯಿಕ ಮನೆಗಳು',
};

export const OralHistoriesPage: React.FC<OralHistoriesPageProps> = ({
  lang,
  oralHistories,
  approvedStories,
  onNavigateContribute,
}) => {
  const [themeFilter, setThemeFilter] = useState('All');
  const [transcriptLang, setTranscriptLang] = useState<'en' | 'kn'>(lang);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  useEffect(() => {
    setTranscriptLang(lang);
  }, [lang]);

  const themes = ['All', 'Fishing & Coast', 'Agriculture & Estates', 'Old Markets', 'Traditional Homes'];

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, []);

  const toggleListen = (story: OralHistoryItem) => {
    if (!('speechSynthesis' in window)) return;
    if (speakingId === story.id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const text = transcriptLang === 'kn' ? story.transcriptKn : story.transcriptEn;
    const utt = new SpeechSynthesisUtterance(text.replace(/"/g, ''));
    utt.lang = transcriptLang === 'kn' ? 'kn-IN' : 'en-IN';
    utt.rate = 0.92;
    utt.onend = () => setSpeakingId(null);
    setSpeakingId(story.id);
    window.speechSynthesis.speak(utt);
  };

  const filtered =
    themeFilter === 'All' ? oralHistories : oralHistories.filter((o) => o.theme === themeFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 dark:border-[#24382F] pb-6">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium">
            {tr(lang, 'Community Memory & Living Folklore', 'ಸಮುದಾಯದ ಸ್ಮರಣೆ ಮತ್ತು ಜೀವಂತ ಜಾನಪದ')}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold">
            {tr(lang, 'Oral Histories & Community Stories', 'ಮೌಖಿಕ ಇತಿಹಾಸ ಮತ್ತು ಸಮುದಾಯದ ಕಥೆಗಳು')}
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 max-w-2xl">
            {tr(
              lang,
              'Preserving voices of fishers, paddy cultivators, spice tally clerks, and Moodbidri families with speaker permission and bilingual transcripts.',
              'ಮೀನುಗಾರರು, ಭತ್ತದ ಕೃಷಿಕರು, ಸಾಂಬಾರು ವ್ಯಾಪಾರ ಲೆಕ್ಕಿಗರು ಮತ್ತು ಮೂಡುಬಿದಿರೆಯ ಕುಟುಂಬಗಳ ಅನುಭವಗಳನ್ನು ದ್ವಿಭಾಷಾ ಲಿಪ್ಯಂತರಗಳೊಂದಿಗೆ ಸಂರಕ್ಷಿಸಲಾಗಿದೆ.',
            )}
          </p>
        </div>

        <button
          onClick={onNavigateContribute}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#143628] hover:bg-[#1B4332] text-white text-xs font-medium shrink-0 whitespace-nowrap"
        >
          <PlusCircle className="w-4 h-4" />
          <span>{tr(lang, 'Submit Your Story', 'ನಿಮ್ಮ ಕಥೆಯನ್ನು ಸಲ್ಲಿಸಿ')}</span>
        </button>
      </div>

      {/* Filters & Transcript Language */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {themes.map((th) => (
            <button
              key={th}
              onClick={() => setThemeFilter(th)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
                themeFilter === th
                  ? 'bg-[#143628] text-white dark:bg-[#2D6A4F]'
                  : 'bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#2A4237]'
              }`}
            >
              {lang === 'kn' ? THEME_KN[th] ?? th : th}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-stone-200/70 dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] self-start">
          <button
            onClick={() => setTranscriptLang('en')}
            className={`px-3 py-1 rounded text-xs font-medium whitespace-nowrap ${
              transcriptLang === 'en' ? 'bg-white dark:bg-[#263D33] shadow-xs' : 'text-stone-500'
            }`}
          >
            English Transcript
          </button>
          <button
            onClick={() => setTranscriptLang('kn')}
            className={`px-3 py-1 rounded text-xs font-medium whitespace-nowrap ${
              transcriptLang === 'kn' ? 'bg-white dark:bg-[#263D33] shadow-xs' : 'text-stone-500'
            }`}
          >
            ಕನ್ನಡ ಅನುವಾದ
          </button>
        </div>
      </div>

      {/* Stories List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filtered.map((story) => {
          const isSpeaking = speakingId === story.id;
          return (
            <article
              key={story.id}
              className="p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
                  <span>{lang === 'kn' ? THEME_KN[story.theme] ?? story.theme : story.theme} · {story.location}</span>
                  <span className="font-mono-tabular">{story.durationLabel}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                  {story.title}
                </h2>
                <p className="text-xs text-[#9A3412] dark:text-[#D97757] font-medium">
                  {story.speakerName} — {story.speakerRole}
                </p>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  {story.summary}
                </p>

                <blockquote className="p-4 rounded-lg bg-[#F7F4EE] dark:bg-[#0E1713] border border-stone-200/80 dark:border-[#24382F] font-serif italic text-sm text-stone-800 dark:text-stone-200 leading-relaxed">
                  {transcriptLang === 'kn' ? story.transcriptKn : story.transcriptEn}
                </blockquote>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-stone-200/70 dark:border-[#24382F]">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-stone-500 dark:text-stone-400">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#143628] dark:text-[#7CC49E]" />
                  <span>{story.permissionStatus}</span>
                </span>

                <button
                  onClick={() => toggleListen(story)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
                    isSpeaking
                      ? 'bg-[#9A3412] text-white'
                      : 'bg-[#143628] hover:bg-[#1B4332] text-white'
                  }`}
                >
                  {isSpeaking ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  <span>
                    {isSpeaking
                      ? tr(lang, 'Stop Reading', 'ಓದುವಿಕೆ ನಿಲ್ಲಿಸಿ')
                      : tr(lang, 'Listen to Transcript', 'ಲಿಪ್ಯಂತರ ಕೇಳಿ')}
                  </span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Approved Community Submissions */}
      {approvedStories.length > 0 && (
        <section className="pt-4 space-y-4">
          <h2 className="font-display text-3xl font-semibold border-b border-stone-200 dark:border-[#24382F] pb-3">
            {tr(lang, 'Approved Community Contributions', 'ಅನುಮೋದಿತ ಸಮುದಾಯ ಕೊಡುಗೆಗಳು')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {approvedStories.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-2"
              >
                <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
                  <span>{item.type} · {item.placeName}</span>
                  <span>{item.yearOrDate}</span>
                </div>
                <h3 className="font-display text-2xl font-semibold">{item.title}</h3>
                <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  {item.description}
                </p>
                <p className="text-xs text-stone-500 dark:text-stone-400 pt-1">
                  {tr(lang, 'Contributed by', 'ಕೊಡುಗೆದಾರರು:')} {item.contributorName} · {tr(lang, 'Source:', 'ಮೂಲ:')} {item.sourceCitation}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
