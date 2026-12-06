import React, { useState } from 'react';
import { Volume2, BookOpen, RotateCw } from 'lucide-react';
import { LanguageCode, LanguageItem } from '../types/heritage';
import { tr } from '../i18n/translations';

interface LanguagesPageProps {
  lang: LanguageCode;
  languages: LanguageItem[];
}

export const LanguagesPage: React.FC<LanguagesPageProps> = ({ lang, languages }) => {
  const [selectedLangId, setSelectedLangId] = useState(languages[0]?.id || 'tulu');
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [showMeaning, setShowMeaning] = useState(false);

  const active = languages.find((l) => l.id === selectedLangId) || languages[0];
  const allPhrases = active ? [...active.greetings, ...active.commonPhrases] : [];
  const card = allPhrases[flashcardIndex % Math.max(allPhrases.length, 1)];

  const speakPhrase = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = active?.id === 'malayalam' ? 'ml-IN' : 'kn-IN';
    utterance.rate = 0.88;
    window.speechSynthesis.speak(utterance);
  };

  if (!active) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="border-b border-stone-200 dark:border-[#24382F] pb-6 space-y-2">
        <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium">
          {tr(lang, 'Pancha-Dravida & Coastal Multilingualism', 'ಪಂಚ-ದ್ರಾವಿಡ ಮತ್ತು ಕರಾವಳಿ ಬಹುಭಾಷಾ ಸಂಗಮ')}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold">
          {tr(lang, 'Languages of Coastal Karnataka', 'ಕರಾವಳಿ ಕರ್ನಾಟಕದ ಭಾಷೆಗಳು')}
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400 max-w-3xl">
          {tr(
            lang,
            'Moodbidri and Mangaluru preserve a vibrant confluence of Tulu, Kannada, Konkani, Beary (Byari), border Malayalam, and Havyaka Kannada.',
            'ಮೂಡುಬಿದಿರೆ ಮತ್ತು ಮಂಗಳೂರು ತುಳು, ಕನ್ನಡ, ಕೊಂಕಣಿ, ಬ್ಯಾರಿ, ಗಡಿನಾಡ ಮಲಯಾಳಂ ಮತ್ತು ಹವ್ಯಕ ಕನ್ನಡ ಭಾಷೆಗಳ ಜೀವಂತ ಸಂಗಮವನ್ನು ಉಳಿಸಿಕೊಂಡಿವೆ.',
          )}
        </p>
      </div>

      {/* Language Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {languages.map((l) => (
          <button
            key={l.id}
            onClick={() => {
              setSelectedLangId(l.id);
              setFlashcardIndex(0);
              setShowMeaning(false);
            }}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
              active.id === l.id
                ? 'bg-[#143628] text-white dark:bg-[#2D6A4F]'
                : 'bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#2A4237] hover:bg-stone-100'
            }`}
          >
            {l.name} · {l.nativeName}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-6">
          <div>
            <p className="text-sm text-[#9A3412] dark:text-[#D97757] font-medium">
              {active.nativeName}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-1">
              {active.name}
            </h2>
          </div>

          <div className="space-y-4 text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#1C1917] dark:text-white">
                {tr(lang, 'Region & Cultural Context', 'ಪ್ರದೇಶ ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ಹಿನ್ನೆಲೆ')}
              </h3>
              <p className="mt-1">{active.regionAndBackground}</p>
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-[#1C1917] dark:text-white">
                {tr(lang, 'Writing System', 'ಲಿಪಿ ವ್ಯವಸ್ಥೆ')}
              </h3>
              <p className="mt-1">{active.writingSystem}</p>
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-[#1C1917] dark:text-white">
                {tr(lang, 'Literature & Oral Traditions', 'ಸಾಹಿತ್ಯ ಮತ್ತು ಮೌಖಿಕ ಪರಂಪರೆ')}
              </h3>
              <p className="mt-1">{active.literatureAndOralTraditions}</p>
            </div>
          </div>

          <div className="space-y-4 pt-3 border-t border-stone-200 dark:border-[#24382F]">
            <h3 className="font-display text-2xl font-semibold">
              {tr(lang, 'Greetings & Common Phrases', 'ಶುಭಾಶಯಗಳು ಮತ್ತು ಸಾಮಾನ್ಯ ವಾಕ್ಯಗಳು')}
            </h3>
            <div className="divide-y divide-stone-200 dark:divide-[#24382F]">
              {allPhrases.map((p, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-base font-medium text-[#1C1917] dark:text-[#ECE7DC]">
                      {p.phrase}
                    </p>
                    <p className="text-xs text-[#9A3412] dark:text-[#D97757] mt-0.5">
                      {p.transliteration}
                    </p>
                    <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                      {p.meaning}
                    </p>
                  </div>
                  <button
                    onClick={() => speakPhrase(p.transliteration)}
                    aria-label={`${tr(lang, 'Pronounce', 'ಉಚ್ಚಾರಣೆ')} ${p.transliteration}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-300 dark:border-[#2A4237] hover:bg-stone-100 dark:hover:bg-[#1D2F27] text-xs font-medium shrink-0 whitespace-nowrap"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{tr(lang, 'Listen', 'ಕೇಳಿ')}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Learning Flashcard + Related Stories */}
        <aside className="lg:col-span-5 space-y-6">
          {card && (
            <div className="p-6 rounded-xl bg-[#143628] dark:bg-[#18392B] text-white space-y-5">
              <div className="flex items-center justify-between text-xs text-stone-200">
                <span>{tr(lang, 'Interactive Practice Card', 'ಸಂವಾದಾತ್ಮಕ ಅಭ್ಯಾಸ ಕಾರ್ಡ್')}</span>
                <span className="font-mono-tabular">
                  {(flashcardIndex % allPhrases.length) + 1} / {allPhrases.length}
                </span>
              </div>

              <div
                onClick={() => setShowMeaning((prev) => !prev)}
                className="p-6 rounded-lg bg-white/10 border border-white/15 cursor-pointer min-h-[150px] flex flex-col justify-center items-center text-center space-y-2"
              >
                <p className="text-2xl font-semibold">{card.phrase}</p>
                <p className="text-sm text-stone-200">{card.transliteration}</p>
                {showMeaning ? (
                  <p className="text-sm font-medium text-[#FCD34D] pt-2">{card.meaning}</p>
                ) : (
                  <p className="text-xs text-stone-300 pt-2">
                    {tr(lang, 'Click card to reveal meaning', 'ಅರ್ಥ ನೋಡಲು ಕಾರ್ಡ್ ಕ್ಲಿಕ್ ಮಾಡಿ')}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between gap-3">
                <button
                  onClick={() => speakPhrase(card.transliteration)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-medium whitespace-nowrap shrink-0"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{tr(lang, 'Pronounce', 'ಉಚ್ಚರಿಸಿ')}</span>
                </button>
                <button
                  onClick={() => {
                    setFlashcardIndex((prev) => prev + 1);
                    setShowMeaning(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-[#143628] text-xs font-semibold hover:bg-stone-100 whitespace-nowrap shrink-0"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>{tr(lang, 'Next Phrase', 'ಮುಂದಿನ ವಾಕ್ಯ')}</span>
                </button>
              </div>
            </div>
          )}

          <div className="p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-3">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#9A3412] dark:text-[#D97757]" />
              <h3 className="font-display text-2xl font-semibold">
                {tr(lang, 'Related Literature & Stories', 'ಸಂಬಂಧಿತ ಸಾಹಿತ್ಯ ಮತ್ತು ಕಥೆಗಳು')}
              </h3>
            </div>
            <ul className="space-y-2 text-xs text-stone-600 dark:text-stone-300 list-disc pl-4">
              {active.relatedStories.map((st, idx) => (
                <li key={idx}>{st}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};
