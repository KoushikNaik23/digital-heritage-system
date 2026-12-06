import React from 'react';
import { BookOpen, ShieldCheck, Globe, Accessibility } from 'lucide-react';
import { LanguageCode } from '../types/heritage';
import { tr } from '../i18n/translations';
import { VisitorEssentialsBlock } from '../components/VisitorEssentialsBlock';

interface AboutPageProps {
  lang: LanguageCode;
  textScale: 'normal' | 'large';
  onToggleLang: () => void;
  onToggleTextScale: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  lang,
  textScale,
  onToggleLang,
  onToggleTextScale,
}) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="border-b border-stone-200 dark:border-[#24382F] pb-6 space-y-2">
        <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium">
          {tr(lang, 'Curatorial Charter & Methodology', 'ಸಂಗ್ರಹಾಲಯ ಸನ್ನದು ಮತ್ತು ಕಾರ್ಯವಿಧಾನ')}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold">
          {tr(
            lang,
            'About Digital Heritage System (Moodbidre & Manglore)',
            'ಡಿಜಿಟಲ್ ಪರಂಪರೆ ವ್ಯವಸ್ಥೆ (ಮೂಡುಬಿದಿರೆ ಮತ್ತು ಮಂಗಳೂರು) ಕುರಿತು',
          )}
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400 max-w-2xl">
          {tr(
            lang,
            'A digital museum dedicated to documenting, preserving, and sharing the architectural, linguistic, maritime, and folk heritage of Moodbidri and Mangaluru.',
            'ಮೂಡುಬಿದಿರೆ ಮತ್ತು ಮಂಗಳೂರಿನ ವಾಸ್ತುಶಿಲ್ಪ, ಭಾಷೆ, ಕಡಲ ಇತಿಹಾಸ ಮತ್ತು ಜಾನಪದ ಪರಂಪರೆಯನ್ನು ದಾಖಲಿಸುವ, ಸಂರಕ್ಷಿಸುವ ಮತ್ತು ಹಂಚಿಕೊಳ್ಳುವ ಡಿಜಿಟಲ್ ವಸ್ತುಸಂಗ್ರಹಾಲಯ.',
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-3">
          <div className="flex items-center gap-2 text-[#143628] dark:text-[#7CC49E]">
            <ShieldCheck className="w-5 h-5" />
            <h2 className="font-display text-2xl font-semibold">
              {tr(lang, 'Historical Integrity Charter', 'ಐತಿಹಾಸಿಕ ನಿಖರತಾ ಸನ್ನದು')}
            </h2>
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            {tr(
              lang,
              'This portal strictly avoids inventing historical dates, coordinates, temple timings, or copyright attributions. Where epigraphy or archival records are incomplete, entries explicitly state "Date unknown" or recommend local verification. Illustrative plates in the archive are clearly separated from verified institutional negatives.',
              'ಈ ಜಾಲತಾಣವು ಐತಿಹಾಸಿಕ ದಿನಾಂಕಗಳು, ನಿರ್ದೇಶಾಂಕಗಳು, ದೇವಾಲಯದ ಸಮಯಗಳು ಅಥವಾ ಹಕ್ಕುಸ್ವಾಮ್ಯಗಳನ್ನು ಊಹಿಸಿ ಬರೆಯುವುದನ್ನು ಕಟ್ಟುನಿಟ್ಟಾಗಿ ತಪ್ಪಿಸುತ್ತದೆ. ಶಾಸನಗಳು ಅಥವಾ ದಾಖಲೆಗಳು ಅಪೂರ್ಣವಾಗಿದ್ದರೆ "ದಿನಾಂಕ ತಿಳಿದಿಲ್ಲ" ಅಥವಾ ಸ್ಥಳೀಯ ಪರಿಶೀಲನೆಗೆ ಸೂಚಿಸಲಾಗುತ್ತದೆ.',
            )}
          </p>
        </div>

        <div className="p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-3">
          <div className="flex items-center gap-2 text-[#9A3412] dark:text-[#D97757]">
            <BookOpen className="w-5 h-5" />
            <h2 className="font-display text-2xl font-semibold">
              {tr(lang, 'Verified Reference Sources', 'ದೃಢೀಕೃತ ಆಕರ ಗ್ರಂಥಗಳು')}
            </h2>
          </div>
          <ul className="text-xs text-stone-600 dark:text-stone-300 space-y-1.5 list-disc pl-4">
            <li>
              {tr(
                lang,
                'Archaeological Survey of India (ASI) Monument & Inscription Records',
                'ಭಾರತೀಯ ಪುರಾತತ್ವ ಸರ್ವೇಕ್ಷಣಾ ಇಲಾಖೆ (ASI) ಸ್ಮಾರಕ ಮತ್ತು ಶಾಸನ ದಾಖಲೆಗಳು',
              )}
            </li>
            <li>
              {tr(
                lang,
                'Karnataka State Gazetteer — Dakshina Kannada District',
                'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಗೆಜೆಟಿಯರ್ — ದಕ್ಷಿಣ ಕನ್ನಡ ಜಿಲ್ಲೆ',
              )}
            </li>
            <li>
              {tr(
                lang,
                'Epigraphia Carnatica & South Indian Inscriptions',
                'ಎಪಿಗ್ರಾಫಿಯಾ ಕರ್ನಾಟಿಕ ಮತ್ತು ದಕ್ಷಿಣ ಭಾರತದ ಶಾಸನಗಳು',
              )}
            </li>
            <li>
              {tr(
                lang,
                'Karnataka Tulu, Konkani, and Beary Sahitya Academy Publications',
                'ಕರ್ನಾಟಕ ತುಳು, ಕೊಂಕಣಿ ಮತ್ತು ಬ್ಯಾರಿ ಸಾಹಿತ್ಯ ಅಕಾಡೆಮಿ ಪ್ರಕಟಣೆಗಳು',
              )}
            </li>
            <li>
              {tr(
                lang,
                'Diocese of Mangalore & Sri Jain Matha Moodbidri Historical Chronicles',
                'ಮಂಗಳೂರು ಧರ್ಮಪ್ರಾಂತ್ಯ ಮತ್ತು ಶ್ರೀ ಜೈನ ಮಠ ಮೂಡುಬಿದಿರೆ ಐತಿಹಾಸಿಕ ದಾಖಲೆಗಳು',
              )}
            </li>
          </ul>
        </div>

        <div className="p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-3">
          <div className="flex items-center gap-2 text-[#143628] dark:text-[#7CC49E]">
            <Accessibility className="w-5 h-5" />
            <h2 className="font-display text-2xl font-semibold">
              {tr(lang, 'Accessibility & Bilingual Controls', 'ಪ್ರವೇಶ್ಯತೆ ಮತ್ತು ದ್ವಿಭಾಷಾ ನಿಯಂತ್ರಣಗಳು')}
            </h2>
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            {tr(
              lang,
              'Built with high-contrast museum typography, keyboard-navigable controls, screen-reader landmarks, and switchable English / Kannada and text scaling preferences.',
              'ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್ ಮ್ಯೂಸಿಯಂ ಮುದ್ರಣಶೈಲಿ, ಕೀಬೋರ್ಡ್ ನ್ಯಾವಿಗೇಷನ್, ಸ್ಕ್ರೀನ್-ರೀಡರ್ ಬೆಂಬಲ ಮತ್ತು ಬದಲಿಸಬಹುದಾದ ಇಂಗ್ಲಿಷ್ / ಕನ್ನಡ ಭಾಷೆ ಹಾಗೂ ಪಠ್ಯ ಗಾತ್ರದ ಆಯ್ಕೆಗಳೊಂದಿಗೆ ನಿರ್ಮಿಸಲಾಗಿದೆ.',
            )}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-300 dark:border-[#2A4237] text-xs font-medium whitespace-nowrap"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{tr(lang, 'Language: English', 'ಭಾಷೆ: ಕನ್ನಡ')}</span>
            </button>
            <button
              onClick={onToggleTextScale}
              className="px-3 py-1.5 rounded-lg border border-stone-300 dark:border-[#2A4237] text-xs font-medium whitespace-nowrap"
            >
              {tr(lang, 'Text Size:', 'ಪಠ್ಯ ಗಾತ್ರ:')}{' '}
              {textScale === 'normal' ? tr(lang, 'Standard', 'ಸಾಮಾನ್ಯ') : tr(lang, 'Large', 'ದೊಡ್ಡದು')}
            </button>
          </div>
        </div>

        <div className="p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-3">
          <h2 className="font-display text-2xl font-semibold">
            {tr(lang, 'Privacy & Community Permissions', 'ಗೌಪ್ಯತೆ ಮತ್ತು ಸಮುದಾಯದ ಅನುಮತಿಗಳು')}
          </h2>
          <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            {tr(
              lang,
              'Community submissions require explicit copyright and speaker permission declarations. Visitor favourites and sessions stay scoped to active authentication, and no third-party tracking scripts are embedded.',
              'ಸಮುದಾಯದ ಸಲ್ಲಿಕೆಗಳಿಗೆ ಸ್ಪಷ್ಟ ಹಕ್ಕುಸ್ವಾಮ್ಯ ಮತ್ತು ಭಾಷಿಕರ ಅನುಮತಿ ಘೋಷಣೆ ಅಗತ್ಯವಿದೆ. ಸಂದರ್ಶಕರ ಮೆಚ್ಚಿನವುಗಳು ಮತ್ತು ಸೆಷನ್‌ಗಳು ಸಕ್ರಿಯ ಲಾಗಿನ್‌ಗೆ ಮಾತ್ರ ಸೀಮಿತವಾಗಿರುತ್ತವೆ ಹಾಗೂ ಯಾವುದೇ ಮೂರನೇ ವ್ಯಕ್ತಿಯ ಟ್ರ್ಯಾಕಿಂಗ್ ಸ್ಕ್ರಿಪ್ಟ್‌ಗಳಿಲ್ಲ.',
            )}
          </p>
        </div>
      </div>

      <VisitorEssentialsBlock lang={lang} />
    </div>
  );
};
