import React from 'react';
import { AppPage, HeritageCategory, LanguageCode, PlaceSectionKey } from '../types/heritage';
import { PLACE_SECTIONS } from '../data/placeSections';
import { t, tr } from '../i18n/translations';
import { MuseumSealMark } from './MuseumArtwork';

interface FooterProps {
  lang: LanguageCode;
  onNavigate: (
    page: AppPage,
    opts?: { section?: PlaceSectionKey; category?: HeritageCategory; hash?: string },
  ) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate }) => {
  return (
    <footer className="border-t border-stone-200 dark:border-[#24382F] bg-[#FBF9F5] dark:bg-[#101B16] text-[#1C1917] dark:text-[#ECE7DC] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-stone-200 dark:border-[#24382F]">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3 text-[#143628] dark:text-[#6EB28D]">
              <MuseumSealMark className="w-7 h-7 shrink-0" />
              <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#1C1917] dark:text-[#ECE7DC]">
                {t(lang, 'brandFull')}
              </span>
            </div>
            <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed max-w-md">
              {t(lang, 'footerTagline')}
            </p>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              {tr(
                lang,
                'Moodbidri & Mangaluru · Dakshina Kannada · Karnataka, India',
                'ಮೂಡುಬಿದಿರೆ ಮತ್ತು ಮಂಗಳೂರು · ದಕ್ಷಿಣ ಕನ್ನಡ · ಕರ್ನಾಟಕ, ಭಾರತ',
              )}
            </p>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-sm">
            <h3 className="font-display text-lg font-semibold">
              {tr(lang, 'Places', 'ಸ್ಥಳಗಳು')}
            </h3>
            <ul className="space-y-2 text-stone-600 dark:text-stone-400">
              <li>
                <button onClick={() => onNavigate('explorer', { section: 'all' })} className="hover:text-[#143628] dark:hover:text-white transition-colors font-medium">
                  {tr(lang, 'All Places', 'ಎಲ್ಲಾ ಸ್ಥಳಗಳು')}
                </button>
              </li>
              {PLACE_SECTIONS.map((sec) => (
                <li key={sec.key} className="space-y-1">
                  <button
                    onClick={() => onNavigate('explorer', { section: sec.key })}
                    className="text-left hover:text-[#143628] dark:hover:text-white transition-colors text-xs"
                  >
                    {lang === 'kn' ? sec.titleKn : sec.titleEn}
                  </button>
                  {sec.key === 'temples' && (
                    <div className="pl-2.5 border-l border-stone-200 dark:border-[#24382F] flex flex-col gap-1">
                      <button
                        onClick={() => onNavigate('explorer', { section: 'temples', category: 'Temple' })}
                        className="text-left text-[11px] hover:text-[#9A3412] dark:hover:text-[#D97757] transition-colors"
                      >
                        {tr(lang, '1. Temples Only', '1. ದೇವಾಲಯಗಳು ಮಾತ್ರ')}
                      </button>
                      <button
                        onClick={() => onNavigate('explorer', { section: 'temples', category: 'Jain Basadi' })}
                        className="text-left text-[11px] hover:text-[#9A3412] dark:hover:text-[#D97757] transition-colors"
                      >
                        {tr(lang, '2. Basadis Only', '2. ಬಸದಿಗಳು ಮಾತ್ರ')}
                      </button>
                    </div>
                  )}
                </li>
              ))}
              <li>
                <button onClick={() => onNavigate('map')} className="hover:text-[#143628] dark:hover:text-white transition-colors">
                  {t(lang, 'navMap')}
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-sm">
            <h3 className="font-display text-lg font-semibold">
              {tr(lang, 'Culture & Archives', 'ಸಂಸ್ಕೃತಿ ಮತ್ತು ದಾಖಲೆ')}
            </h3>
            <ul className="space-y-2 text-stone-600 dark:text-stone-400">
              <li>
                <button onClick={() => onNavigate('culture')} className="hover:text-[#143628] dark:hover:text-white transition-colors">
                  {t(lang, 'navCulture')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('dances')} className="hover:text-[#143628] dark:hover:text-white transition-colors">
                  {t(lang, 'navDances')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('music')} className="hover:text-[#143628] dark:hover:text-white transition-colors">
                  {t(lang, 'navMusic')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('archive')} className="hover:text-[#143628] dark:hover:text-white transition-colors">
                  {t(lang, 'navArchive')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('oral-histories')} className="hover:text-[#143628] dark:hover:text-white transition-colors">
                  {t(lang, 'navStories')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('languages')} className="hover:text-[#143628] dark:hover:text-white transition-colors">
                  {t(lang, 'navLanguages')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('timeline')} className="hover:text-[#143628] dark:hover:text-white transition-colors">
                  {t(lang, 'navTimeline')}
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <h3 className="font-display text-lg font-semibold">
              {tr(lang, 'Preservation & Access', 'ಸಂರಕ್ಷಣೆ ಮತ್ತು ಪ್ರವೇಶ')}
            </h3>
            <ul className="space-y-2 text-stone-600 dark:text-stone-400">
              <li>
                <button
                  onClick={() => onNavigate('home', { hash: 'visitor-guide' })}
                  className="hover:text-[#143628] dark:hover:text-white transition-colors"
                >
                  {t(lang, 'navVisitorGuide')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contribute')} className="hover:text-[#143628] dark:hover:text-white transition-colors">
                  {t(lang, 'navContribute')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('ai-guide')} className="hover:text-[#143628] dark:hover:text-white transition-colors">
                  {t(lang, 'navAiGuide')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-[#143628] dark:hover:text-white transition-colors">
                  {t(lang, 'navAbout')} & {tr(lang, 'Privacy', 'ಗೌಪ್ಯತೆ')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('admin')} className="hover:text-[#9A3412] dark:hover:text-[#D97757] transition-colors">
                  {t(lang, 'navAdmin')}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-stone-500 dark:text-stone-400">
          <p>
            {tr(
              lang,
              'Sources & Acknowledgements: Archaeological Survey of India (ASI) · Karnataka State Gazetteer · Epigraphia Carnatica · Tulu & Beary Sahitya Academies · Local Community Archives.',
              'ಮೂಲಗಳು ಮತ್ತು ಕೃತಜ್ಞತೆಗಳು: ಭಾರತೀಯ ಪುರಾತತ್ವ ಸರ್ವೇಕ್ಷಣಾ ಇಲಾಖೆ (ASI) · ಕರ್ನಾಟಕ ರಾಜ್ಯ ಗೆಜೆಟಿಯರ್ · ಎಪಿಗ್ರಾಫಿಯಾ ಕರ್ನಾಟಿಕಾ · ತುಳು ಮತ್ತು ಬ್ಯಾರಿ ಸಾಹಿತ್ಯ ಅಕಾಡೆಮಿಗಳು · ಸ್ಥಳೀಯ ಸಮುದಾಯ ಸಂಗ್ರಹಗಳು.',
            )}
          </p>
          <p className="whitespace-nowrap shrink-0">
            © {new Date().getFullYear()} {t(lang, 'brandFull')}
          </p>
        </div>
      </div>
    </footer>
  );
};
