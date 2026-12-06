import React, { useState } from 'react';
import {
  Search,
  Sun,
  Moon,
  Heart,
  User,
  Menu,
  X,
  Globe,
  Type as TypeIcon,
  ChevronDown,
} from 'lucide-react';
import { AppPage, HeritageCategory, LanguageCode, PlaceSectionKey, UserProfile } from '../types/heritage';
import { PLACE_SECTIONS } from '../data/placeSections';
import { t, tr } from '../i18n/translations';

interface NavbarProps {
  currentPage: AppPage;
  activePlaceSection?: PlaceSectionKey;
  activePlaceCategory?: HeritageCategory | 'All';
  lang: LanguageCode;
  theme: 'light' | 'dark';
  textScale: 'normal' | 'large';
  user: UserProfile | null;
  favouritesCount: number;
  onNavigate: (page: AppPage, opts?: { section?: PlaceSectionKey; category?: HeritageCategory; hash?: string }) => void;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onToggleTextScale: () => void;
  onOpenSearch: () => void;
  onOpenLoginScreen?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  activePlaceSection = 'all',
  activePlaceCategory = 'All',
  lang,
  theme,
  textScale,
  user,
  favouritesCount,
  onNavigate,
  onToggleLang,
  onToggleTheme,
  onToggleTextScale,
  onOpenSearch,
  onOpenLoginScreen,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [placesMenuOpen, setPlacesMenuOpen] = useState(false);

  // Core always-visible navigation links (keeps Home, Places, Dances, Music, Map reachable from every page & screen width)
  const primaryLinks: { page: AppPage; label: string }[] = [
    { page: 'home', label: t(lang, 'navHome') },
    { page: 'explorer', label: t(lang, 'navExplore') },
    { page: 'dances', label: t(lang, 'navDances') },
    { page: 'music', label: t(lang, 'navMusic') },
    { page: 'map', label: t(lang, 'navMap') },
  ];

  const allSections: { page: AppPage; label: string; hash?: string }[] = [
    { page: 'home', label: t(lang, 'navHome') },
    { page: 'explorer', label: t(lang, 'navExplore') },
    { page: 'map', label: t(lang, 'navMap') },
    { page: 'culture', label: t(lang, 'navCulture') },
    { page: 'dances', label: t(lang, 'navDances') },
    { page: 'music', label: t(lang, 'navMusic') },
    { page: 'languages', label: t(lang, 'navLanguages') },
    { page: 'archive', label: t(lang, 'navArchive') },
    { page: 'oral-histories', label: t(lang, 'navStories') },
    { page: 'timeline', label: t(lang, 'navTimeline') },
    { page: 'home', label: t(lang, 'navVisitorGuide'), hash: 'visitor-guide' },
    { page: 'ai-guide', label: t(lang, 'navAiGuide') },
    { page: 'contribute', label: t(lang, 'navContribute') },
    { page: 'account', label: t(lang, 'navAccount') },
    { page: 'about', label: t(lang, 'navAbout') },
    { page: 'admin', label: t(lang, 'navAdmin') },
  ];

  const go = (page: AppPage, opts?: { section?: PlaceSectionKey; category?: HeritageCategory; hash?: string }) => {
    onNavigate(page, opts);
    setDrawerOpen(false);
    setPlacesMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FBF9F5]/95 dark:bg-[#0E1713]/95 backdrop-blur-md border-b border-stone-200 dark:border-[#24382F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
          <button
            onClick={() => go('home')}
            className="text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#9A3412]"
          >
            <span className="block font-display text-base sm:text-lg lg:text-xl font-bold tracking-tight leading-tight text-[#143628] dark:text-[#ECE7DC]">
              {t(lang, 'brandName')}
            </span>
            <span className="block text-[10px] sm:text-[11px] font-medium tracking-wide text-[#9A3412] dark:text-[#D97757] leading-tight">
              {t(lang, 'brandLocation')}
            </span>
          </button>

          {/* Visible across tablet, laptop, and desktop (>= 768px) so Places & Home never disappear when viewing Dances/Music */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-4 lg:gap-6 text-xs lg:text-sm font-medium text-stone-700 dark:text-stone-300"
          >
            {primaryLinks.map((item) => {
              const active =
                currentPage === item.page ||
                (item.page === 'explorer' && currentPage === 'place-detail');
              if (item.page === 'explorer') {
                return (
                  <div
                    key={item.page}
                    className="relative flex items-center"
                    onMouseLeave={() => setPlacesMenuOpen(false)}
                  >
                    <button
                      onClick={() => go('explorer', { section: 'all' })}
                      className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                        active
                          ? 'border-[#9A3412] text-[#143628] dark:border-[#D97757] dark:text-white font-semibold'
                          : 'border-transparent hover:text-[#143628] dark:hover:text-white hover:border-stone-300 dark:hover:border-stone-600'
                      }`}
                    >
                      {item.label}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPlacesMenuOpen((prev) => !prev)}
                      onMouseEnter={() => setPlacesMenuOpen(true)}
                      aria-label={tr(lang, 'Browse Places sub-categories', 'ಸ್ಥಳಗಳ ಉಪ-ವಿಭಾಗಗಳನ್ನು ನೋಡಿ')}
                      aria-expanded={placesMenuOpen}
                      className="ml-0.5 p-1 rounded hover:bg-stone-200/70 dark:hover:bg-[#192821] text-stone-600 dark:text-stone-300"
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>

                    {placesMenuOpen && (
                      <div className="absolute left-0 top-full pt-1.5 z-50 w-72">
                        <div className="rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] shadow-xl p-2 space-y-1">
                          <button
                            onClick={() => go('explorer', { section: 'all' })}
                            className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                              currentPage === 'explorer' && activePlaceSection === 'all'
                                ? 'bg-[#143628] text-white dark:bg-[#2D6A4F]'
                                : 'hover:bg-stone-100 dark:hover:bg-[#1D2F27]'
                            }`}
                          >
                            {tr(lang, 'All Places (4 Sub-Categories)', 'ಎಲ್ಲಾ ಸ್ಥಳಗಳು (4 ಉಪ-ವಿಭಾಗಗಳು)')}
                          </button>
                          <div className="border-t border-stone-200/70 dark:border-[#24382F] my-1" />
                          {PLACE_SECTIONS.map((sec) => {
                            const subActive =
                              currentPage === 'explorer' &&
                              activePlaceSection === sec.key &&
                              activePlaceCategory === 'All';
                            return (
                              <div key={sec.key} className="space-y-1">
                                <button
                                  onClick={() => go('explorer', { section: sec.key })}
                                  className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors flex items-center justify-between gap-2 ${
                                    subActive
                                      ? 'bg-[#143628] text-white dark:bg-[#2D6A4F] font-semibold'
                                      : 'hover:bg-stone-100 dark:hover:bg-[#1D2F27]'
                                  }`}
                                >
                                  <span>{lang === 'kn' ? sec.titleKn : sec.titleEn}</span>
                                  <span className="font-mono-tabular text-[10px] opacity-65">
                                    {sec.numberLabel}
                                  </span>
                                </button>
                                {sec.key === 'temples' && (
                                  <div className="pl-3 space-y-0.5 border-l border-stone-200 dark:border-[#24382F] ml-3">
                                    <button
                                      onClick={() =>
                                        go('explorer', { section: 'temples', category: 'Temple' })
                                      }
                                      className={`w-full text-left px-2.5 py-1.5 rounded-md text-[11px] transition-colors ${
                                        currentPage === 'explorer' &&
                                        activePlaceSection === 'temples' &&
                                        activePlaceCategory === 'Temple'
                                          ? 'bg-[#9A3412] text-white font-semibold'
                                          : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-[#1D2F27]'
                                      }`}
                                    >
                                      {tr(lang, 'Section 1 · Temples Only', 'ವಿಭಾಗ 1 · ದೇವಾಲಯಗಳು ಮಾತ್ರ')}
                                    </button>
                                    <button
                                      onClick={() =>
                                        go('explorer', { section: 'temples', category: 'Jain Basadi' })
                                      }
                                      className={`w-full text-left px-2.5 py-1.5 rounded-md text-[11px] transition-colors ${
                                        currentPage === 'explorer' &&
                                        activePlaceSection === 'temples' &&
                                        activePlaceCategory === 'Jain Basadi'
                                          ? 'bg-[#9A3412] text-white font-semibold'
                                          : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-[#1D2F27]'
                                      }`}
                                    >
                                      {tr(lang, 'Section 2 · Basadis Only', 'ವಿಭಾಗ 2 · ಬಸದಿಗಳು ಮಾತ್ರ')}
                                    </button>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <button
                  key={item.page}
                  onClick={() => go(item.page)}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    active
                      ? 'border-[#9A3412] text-[#143628] dark:border-[#D97757] dark:text-white font-semibold'
                      : 'border-transparent hover:text-[#143628] dark:hover:text-white hover:border-stone-300 dark:hover:border-stone-600'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              onClick={() => setDrawerOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 text-stone-700 dark:text-stone-300 hover:text-[#143628] dark:hover:text-white transition-colors"
              aria-expanded={drawerOpen}
            >
              <span>{t(lang, 'navMore')}</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={() => go('ai-guide')}
              className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium rounded-lg bg-[#143628] hover:bg-[#1B4332] dark:bg-[#2D6A4F] dark:hover:bg-[#40916C] text-white transition-colors whitespace-nowrap shrink-0"
            >
              {t(lang, 'navAiGuide')}
            </button>
            <button
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={tr(lang, 'Toggle navigation and preferences', 'ನ್ಯಾವಿಗೇಷನ್ ಮತ್ತು ಆದ್ಯತೆಗಳನ್ನು ತೆರೆಯಿರಿ')}
              aria-expanded={drawerOpen}
              className="p-2 sm:p-2.5 rounded-lg border border-stone-200 dark:border-[#263D33] text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-[#192821] transition-colors shrink-0"
            >
              {drawerOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Quick-Navigation Strip (< 768px): keeps Places, Home, Dances, Music, Map reachable at 1 tap */}
        <div className="flex md:hidden border-t border-stone-200/70 dark:border-[#24382F] bg-[#F7F4EE]/95 dark:bg-[#121E18]/95">
          <div className="w-full px-4 h-9 flex items-center gap-4 overflow-x-auto no-scrollbar text-xs font-medium text-stone-700 dark:text-stone-300">
            {primaryLinks.map((item) => {
              const active =
                currentPage === item.page ||
                (item.page === 'explorer' && currentPage === 'place-detail');
              return (
                <button
                  key={item.page}
                  onClick={() => go(item.page)}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    active
                      ? 'border-[#9A3412] text-[#143628] dark:border-[#D97757] dark:text-white font-semibold'
                      : 'border-transparent'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              onClick={() => go('culture')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                currentPage === 'culture'
                  ? 'border-[#9A3412] text-[#143628] dark:border-[#D97757] dark:text-white font-semibold'
                  : 'border-transparent'
              }`}
            >
              {t(lang, 'navCulture')}
            </button>
            <button
              onClick={() => go('home', { hash: 'visitor-guide' })}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent"
            >
              {t(lang, 'navVisitorGuide')}
            </button>
          </div>
        </div>

        {/* Desktop & Tablet Sub-bar Operational Utility Strip */}
        <div className="hidden md:block border-t border-stone-200/70 dark:border-[#24382F] bg-[#F7F4EE]/90 dark:bg-[#121E18]/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-4 text-xs text-stone-600 dark:text-stone-300">
            <div className="flex items-center gap-3.5 overflow-x-auto no-scrollbar">
              <button
                onClick={() => go('culture')}
                className={`whitespace-nowrap shrink-0 hover:text-[#143628] dark:hover:text-white ${currentPage === 'culture' ? 'font-semibold text-[#9A3412] dark:text-[#D97757]' : ''}`}
              >
                {t(lang, 'navCulture')}
              </button>
              <span aria-hidden="true" className="text-stone-300 dark:text-stone-700">·</span>
              <button
                onClick={() => go('languages')}
                className={`whitespace-nowrap shrink-0 hover:text-[#143628] dark:hover:text-white ${currentPage === 'languages' ? 'font-semibold text-[#9A3412] dark:text-[#D97757]' : ''}`}
              >
                {t(lang, 'navLanguages')}
              </button>
              <span aria-hidden="true" className="text-stone-300 dark:text-stone-700">·</span>
              <button
                onClick={() => go('archive')}
                className={`whitespace-nowrap shrink-0 hover:text-[#143628] dark:hover:text-white ${currentPage === 'archive' ? 'font-semibold text-[#9A3412] dark:text-[#D97757]' : ''}`}
              >
                {t(lang, 'navArchive')}
              </button>
              <span aria-hidden="true" className="text-stone-300 dark:text-stone-700">·</span>
              <button
                onClick={() => go('oral-histories')}
                className={`whitespace-nowrap shrink-0 hover:text-[#143628] dark:hover:text-white ${currentPage === 'oral-histories' ? 'font-semibold text-[#9A3412] dark:text-[#D97757]' : ''}`}
              >
                {t(lang, 'navStories')}
              </button>
              <span aria-hidden="true" className="text-stone-300 dark:text-stone-700">·</span>
              <button
                onClick={() => go('timeline')}
                className={`whitespace-nowrap shrink-0 hover:text-[#143628] dark:hover:text-white ${currentPage === 'timeline' ? 'font-semibold text-[#9A3412] dark:text-[#D97757]' : ''}`}
              >
                {t(lang, 'navTimeline')}
              </button>
              <span aria-hidden="true" className="text-stone-300 dark:text-stone-700">·</span>
              <button
                onClick={() => go('home', { hash: 'visitor-guide' })}
                className="whitespace-nowrap shrink-0 hover:text-[#143628] dark:hover:text-white"
              >
                {t(lang, 'navVisitorGuide')}
              </button>
              <span aria-hidden="true" className="text-stone-300 dark:text-stone-700">·</span>
              <button
                onClick={() => go('contribute')}
                className={`whitespace-nowrap shrink-0 hover:text-[#143628] dark:hover:text-white ${currentPage === 'contribute' ? 'font-semibold text-[#9A3412] dark:text-[#D97757]' : ''}`}
              >
                {t(lang, 'navContribute')}
              </button>
              <span aria-hidden="true" className="text-stone-300 dark:text-stone-700">·</span>
              <button
                onClick={() => go('about')}
                className={`whitespace-nowrap shrink-0 hover:text-[#143628] dark:hover:text-white ${currentPage === 'about' ? 'font-semibold text-[#9A3412] dark:text-[#D97757]' : ''}`}
              >
                {t(lang, 'navAbout')}
              </button>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={onOpenSearch}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-stone-300/80 dark:border-[#2A4237] hover:bg-white dark:hover:bg-[#192821] whitespace-nowrap shrink-0"
              >
                <Search className="w-3.5 h-3.5" />
                <span>{tr(lang, 'Search', 'ಹುಡುಕಿ')}</span>
              </button>
              <button
                onClick={onToggleLang}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-stone-300/80 dark:border-[#2A4237] hover:bg-white dark:hover:bg-[#192821] whitespace-nowrap shrink-0 font-medium"
                aria-label="Switch English or Kannada"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'EN / ಕನ್ನಡ' : 'ಕನ್ನಡ / EN'}</span>
              </button>
              <button
                onClick={onToggleTheme}
                className="inline-flex items-center gap-1 px-2 py-1 rounded border border-stone-300/80 dark:border-[#2A4237] hover:bg-white dark:hover:bg-[#192821] whitespace-nowrap shrink-0"
                aria-label="Toggle Light or Dark mode"
              >
                {theme === 'light' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                <span>{theme === 'light' ? t(lang, 'darkMode') : t(lang, 'lightMode')}</span>
              </button>
              <button
                onClick={() => go('account')}
                className="inline-flex items-center gap-1.5 hover:text-[#143628] dark:hover:text-white whitespace-nowrap shrink-0"
              >
                <Heart className="w-3.5 h-3.5 text-[#9A3412] dark:text-[#D97757]" />
                <span className="tabular-nums">{favouritesCount}</span>
              </button>
              <button
                onClick={() => (!user && onOpenLoginScreen ? onOpenLoginScreen() : go('account'))}
                className="inline-flex items-center gap-1.5 hover:text-[#143628] dark:hover:text-white whitespace-nowrap shrink-0"
              >
                <User className="w-3.5 h-3.5" />
                <span className="max-w-[110px] truncate">{user ? user.name : t(lang, 'signIn')}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Unified Slide-Down Museum Directory & Mobile Menu */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="bg-[#FBF9F5] dark:bg-[#14211B] border-b border-stone-200 dark:border-[#24382F] max-w-4xl mx-auto mt-4 rounded-xl shadow-xl p-6 max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-stone-200 dark:border-[#24382F]">
              <div>
                <h2 className="font-display text-2xl font-semibold">
                  {t(lang, 'brandFull')}
                </h2>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  {tr(lang, 'Portal Directory & Accessibility', 'ವಿಭಾಗಗಳು ಮತ್ತು ಪ್ರವೇಶ್ಯತೆ')}
                </p>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-[#1D2F27]"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 py-4 border-b border-stone-200 dark:border-[#24382F]">
              <button
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenSearch();
                }}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border border-stone-200 dark:border-[#2A4237] text-xs font-medium hover:bg-stone-100 dark:hover:bg-[#1D2F27]"
              >
                <Search className="w-4 h-4" />
                <span>{tr(lang, 'Search', 'ಹುಡುಕಿ')}</span>
              </button>
              <button
                onClick={onToggleLang}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border border-stone-200 dark:border-[#2A4237] text-xs font-medium hover:bg-stone-100 dark:hover:bg-[#1D2F27]"
              >
                <Globe className="w-4 h-4" />
                <span>{lang === 'en' ? 'ಕನ್ನಡ' : 'English'}</span>
              </button>
              <button
                onClick={onToggleTheme}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border border-stone-200 dark:border-[#2A4237] text-xs font-medium hover:bg-stone-100 dark:hover:bg-[#1D2F27]"
              >
                {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                <span>{theme === 'light' ? t(lang, 'darkMode') : t(lang, 'lightMode')}</span>
              </button>
              <button
                onClick={onToggleTextScale}
                className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border border-stone-200 dark:border-[#2A4237] text-xs font-medium hover:bg-stone-100 dark:hover:bg-[#1D2F27]"
              >
                <TypeIcon className="w-4 h-4" />
                <span>
                  {tr(lang, 'Text', 'ಅಕ್ಷರ')}: {textScale === 'normal' ? tr(lang, 'Standard', 'ಸಾಮಾನ್ಯ') : tr(lang, 'Large', 'ದೊಡ್ಡದು')}
                </span>
              </button>
            </div>

            <div className="pt-4 pb-3 border-b border-stone-200 dark:border-[#24382F] space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                {tr(lang, 'Places by Sub-Category', 'ಉಪ-ವಿಭಾಗಗಳ ಪ್ರಕಾರ ಸ್ಥಳಗಳು')}
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => go('explorer', { section: 'all' })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    currentPage === 'explorer' && activePlaceSection === 'all'
                      ? 'bg-[#143628] text-white border-[#143628] dark:bg-[#2D6A4F] dark:border-[#2D6A4F]'
                      : 'border-stone-200 dark:border-[#2A4237] hover:bg-stone-100 dark:hover:bg-[#1D2F27]'
                  }`}
                >
                  {tr(lang, 'All Places', 'ಎಲ್ಲಾ ಸ್ಥಳಗಳು')}
                </button>
                {PLACE_SECTIONS.map((sec) => (
                  <button
                    key={sec.key}
                    onClick={() => go('explorer', { section: sec.key })}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      currentPage === 'explorer' && activePlaceSection === sec.key && activePlaceCategory === 'All'
                        ? 'bg-[#143628] text-white border-[#143628] dark:bg-[#2D6A4F] dark:border-[#2D6A4F]'
                        : 'border-stone-200 dark:border-[#2A4237] hover:bg-stone-100 dark:hover:bg-[#1D2F27]'
                    }`}
                  >
                    {lang === 'kn' ? sec.titleKn : sec.titleEn}
                  </button>
                ))}
                <button
                  onClick={() => go('explorer', { section: 'temples', category: 'Temple' })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    currentPage === 'explorer' && activePlaceSection === 'temples' && activePlaceCategory === 'Temple'
                      ? 'bg-[#9A3412] text-white border-[#9A3412]'
                      : 'border-stone-200 dark:border-[#2A4237] hover:bg-stone-100 dark:hover:bg-[#1D2F27]'
                  }`}
                >
                  {tr(lang, 'Temples Only', 'ದೇವಾಲಯಗಳು ಮಾತ್ರ')}
                </button>
                <button
                  onClick={() => go('explorer', { section: 'temples', category: 'Jain Basadi' })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    currentPage === 'explorer' && activePlaceSection === 'temples' && activePlaceCategory === 'Jain Basadi'
                      ? 'bg-[#9A3412] text-white border-[#9A3412]'
                      : 'border-stone-200 dark:border-[#2A4237] hover:bg-stone-100 dark:hover:bg-[#1D2F27]'
                  }`}
                >
                  {tr(lang, 'Basadis Only', 'ಬಸದಿಗಳು ಮಾತ್ರ')}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-4">
              {allSections.map((sec) => {
                const active = !sec.hash && currentPage === sec.page;
                return (
                  <button
                    key={`${sec.page}-${sec.hash || 'main'}`}
                    onClick={() => go(sec.page, sec.hash ? { hash: sec.hash } : undefined)}
                    className={`text-left px-3.5 py-2.5 rounded-lg text-sm transition-colors ${
                      active
                        ? 'bg-[#143628] text-white dark:bg-[#2D6A4F]'
                        : 'hover:bg-stone-100 dark:hover:bg-[#1D2F27] text-stone-800 dark:text-stone-200'
                    }`}
                  >
                    {sec.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
