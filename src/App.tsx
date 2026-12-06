import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ARCHIVE_PHOTOS,
  FESTIVALS,
  FESTIVAL_SONGS,
  HERITAGE_PLACES,
  LANGUAGES_DATA,
  ORAL_HISTORIES,
  PERFORMING_ARTS,
  TIMELINE_EVENTS,
} from './data/karavaliData';
import { getSectionForCategory } from './data/placeSections';
import {
  localizeArchive,
  localizeArt,
  localizeFestival,
  localizeFestivalSong,
  localizeLanguage,
  localizeOralHistory,
  localizePlace,
  localizeTimeline,
} from './i18n/dataKn';
import {
  AppPage,
  CommunityContribution,
  HeritageCategory,
  HeritagePlace,
  LanguageCode,
  PlaceSectionKey,
  UserProfile,
} from './types/heritage';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CommandSearchModal } from './components/CommandSearchModal';
import { StartingLoginScreen } from './components/StartingLoginScreen';
import { HomePage } from './pages/HomePage';
import { ExplorerPage } from './pages/ExplorerPage';
import { PlaceDetailPage } from './pages/PlaceDetailPage';
import { MapPage } from './pages/MapPage';
import { CulturePage } from './pages/CulturePage';
import { ArtsPage } from './pages/ArtsPage';
import { LanguagesPage } from './pages/LanguagesPage';
import { ArchivePage } from './pages/ArchivePage';
import { OralHistoriesPage } from './pages/OralHistoriesPage';
import { TimelinePage } from './pages/TimelinePage';
import { AIGuidePage } from './pages/AIGuidePage';
import { AccountPage } from './pages/AccountPage';
import { ContributePage } from './pages/ContributePage';
import { AdminPage } from './pages/AdminPage';
import { AboutPage } from './pages/AboutPage';

export default function App() {
  const [page, setPage] = useState<AppPage>('home');
  const [selectedPlaceId, setSelectedPlaceId] = useState<string>('saavira-kambada-basadi');
  const [mapFocusPlaceId, setMapFocusPlaceId] = useState<string | null>(null);
  const [explorerCategory, setExplorerCategory] = useState<HeritageCategory | 'All'>('All');
  const [explorerSection, setExplorerSection] = useState<PlaceSectionKey>('all');

  const [lang, setLang] = useState<LanguageCode>('en');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [textScale, setTextScale] = useState<'normal' | 'large'>('normal');
  const [searchOpen, setSearchOpen] = useState(false);

  // Catalog synced from backend
  const [rawPlaces, setRawPlaces] = useState<HeritagePlace[]>(HERITAGE_PLACES);
  const [approvedContributions, setApprovedContributions] = useState<CommunityContribution[]>([]);

  // Auth held in React memory (never localStorage)
  const [user, setUser] = useState<UserProfile | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [guestMode, setGuestMode] = useState(false);
  const [userContributions, setUserContributions] = useState<CommunityContribution[]>([]);

  const [favourites, setFavourites] = useState<string[]>(['saavira-kambada-basadi']);
  const [favouriteFestivals, setFavouriteFestivals] = useState<string[]>(['kambala']);
  const [savedTrails, setSavedTrails] = useState<string[]>(['trail-moodbidri-basadi']);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(['saavira-kambada-basadi']);

  // Localized datasets
  const places = useMemo(() => rawPlaces.map((p) => localizePlace(p, lang)), [rawPlaces, lang]);
  const festivals = useMemo(() => FESTIVALS.map((f) => localizeFestival(f, lang)), [lang]);
  const arts = useMemo(() => PERFORMING_ARTS.map((a) => localizeArt(a, lang)), [lang]);
  const festivalSongs = useMemo(() => FESTIVAL_SONGS.map((s) => localizeFestivalSong(s, lang)), [lang]);
  const languages = useMemo(() => LANGUAGES_DATA.map((l) => localizeLanguage(l, lang)), [lang]);
  const archive = useMemo(() => ARCHIVE_PHOTOS.map((ar) => localizeArchive(ar, lang)), [lang]);
  const oralHistories = useMemo(() => ORAL_HISTORIES.map((o) => localizeOralHistory(o, lang)), [lang]);
  const timeline = useMemo(() => TIMELINE_EVENTS.map((tl) => localizeTimeline(tl, lang)), [lang]);

  // Sync dark mode class and html lang attribute
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Keyboard shortcut Cmd/Ctrl+K for search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Deep link support (?place=...)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const placeParam = params.get('place');
    if (placeParam && rawPlaces.some((p) => p.id === placeParam)) {
      setSelectedPlaceId(placeParam);
      setPage('place-detail');
    }
  }, [rawPlaces]);

  const refreshCatalog = useCallback(async () => {
    try {
      const res = await fetch('/api/catalog');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.places)) setRawPlaces(data.places);
        if (Array.isArray(data.approvedContributions)) {
          setApprovedContributions(data.approvedContributions);
        }
      }
    } catch {
      // Fallback to initial verified static catalog silently
    }
  }, []);

  useEffect(() => {
    refreshCatalog();
  }, [refreshCatalog]);

  const syncPreferencesToServer = useCallback(
    async (patch: Partial<UserProfile>) => {
      if (!authToken) return;
      try {
        const res = await fetch('/api/auth/preferences', {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${authToken}`,
          },
          body: JSON.stringify(patch),
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        }
      } catch {
        // Non-blocking sync
      }
    },
    [authToken],
  );

  const navigate = (
    nextPage: AppPage,
    opts?: { category?: HeritageCategory; section?: PlaceSectionKey; hash?: string },
  ) => {
    if (nextPage === 'explorer') {
      const cat = opts?.category ?? 'All';
      const inferredSection =
        opts?.section ?? (cat !== 'All' ? getSectionForCategory(cat)?.key ?? 'all' : 'all');
      setExplorerCategory(cat);
      setExplorerSection(inferredSection);
    }
    setPage(nextPage);
    if (opts?.hash) {
      window.setTimeout(() => {
        const el = document.getElementById(opts.hash!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openPlaceDetail = (id: string) => {
    setSelectedPlaceId(id);
    setRecentlyViewed((prev) => {
      const next = [id, ...prev.filter((item) => item !== id)].slice(0, 8);
      syncPreferencesToServer({ recentlyViewed: next });
      return next;
    });
    setPage('place-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleFavourite = (id: string) => {
    setFavourites((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      syncPreferencesToServer({ favourites: next });
      return next;
    });
  };

  const toggleFavouriteFestival = (id: string) => {
    setFavouriteFestivals((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      syncPreferencesToServer({ favouriteFestivals: next });
      return next;
    });
  };

  const toggleSavedTrail = (id: string) => {
    setSavedTrails((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      syncPreferencesToServer({ savedTrails: next });
      return next;
    });
  };

  const handleAuthSuccess = (loggedInUser: UserProfile, token: string) => {
    setUser(loggedInUser);
    setAuthToken(token);
    setGuestMode(false);
    setFavourites(loggedInUser.favourites);
    setFavouriteFestivals(loggedInUser.favouriteFestivals);
    setSavedTrails(loggedInUser.savedTrails);
    setRecentlyViewed(loggedInUser.recentlyViewed);
    if (loggedInUser.preferredLanguage === 'en' || loggedInUser.preferredLanguage === 'kn') {
      setLang(loggedInUser.preferredLanguage);
    }
    if (loggedInUser.preferredTheme === 'light' || loggedInUser.preferredTheme === 'dark') {
      setTheme(loggedInUser.preferredTheme);
    }
    fetch('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.contributions) setUserContributions(d.contributions);
      })
      .catch(() => {});
  };

  const handleLogout = () => {
    setUser(null);
    setAuthToken(null);
    setUserContributions([]);
    setGuestMode(false);
    setPage('home');
  };

  const selectedPlace = places.find((p) => p.id === selectedPlaceId) || places[0];

  if (!user && !guestMode) {
    return (
      <StartingLoginScreen
        lang={lang}
        theme={theme}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'kn' : 'en'))}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        onAuthSuccess={handleAuthSuccess}
        onContinueAsGuest={() => setGuestMode(true)}
      />
    );
  }

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#F7F4EE] dark:bg-[#0E1713] text-[#1C1917] dark:text-[#ECE7DC] transition-colors ${
        textScale === 'large' ? 'text-[17px]' : ''
      }`}
    >
      <Navbar
        currentPage={page}
        activePlaceSection={explorerSection}
        activePlaceCategory={explorerCategory}
        lang={lang}
        theme={theme}
        textScale={textScale}
        user={user}
        favouritesCount={favourites.length}
        onNavigate={(p, opts) => navigate(p, opts)}
        onToggleLang={() => {
          const next = lang === 'en' ? 'kn' : 'en';
          setLang(next);
          syncPreferencesToServer({ preferredLanguage: next });
        }}
        onToggleTheme={() => {
          const next = theme === 'light' ? 'dark' : 'light';
          setTheme(next);
          syncPreferencesToServer({ preferredTheme: next });
        }}
        onToggleTextScale={() => setTextScale((prev) => (prev === 'normal' ? 'large' : 'normal'))}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenLoginScreen={() => setGuestMode(false)}
      />

      <main className="flex-1">
        {page === 'home' && (
          <HomePage
            lang={lang}
            places={places}
            festivals={festivals}
            arts={arts}
            festivalSongs={festivalSongs}
            languages={languages}
            archive={archive}
            oralHistories={oralHistories}
            timeline={timeline}
            favourites={favourites}
            onToggleFavourite={toggleFavourite}
            onSelectPlace={openPlaceDetail}
            onNavigate={navigate}
          />
        )}

        {page === 'explorer' && (
          <ExplorerPage
            lang={lang}
            places={places}
            favourites={favourites}
            initialCategory={explorerCategory}
            initialSection={explorerSection}
            onToggleFavourite={toggleFavourite}
            onSelectPlace={openPlaceDetail}
            onNavigate={navigate}
          />
        )}

        {page === 'place-detail' && selectedPlace && (
          <PlaceDetailPage
            lang={lang}
            place={selectedPlace}
            allPlaces={places}
            festivals={festivals}
            isFavourite={favourites.includes(selectedPlace.id)}
            onToggleFavourite={toggleFavourite}
            onBack={(section, category) =>
              navigate('explorer', section || category ? { section, category } : undefined)
            }
            onSelectPlace={openPlaceDetail}
            onOpenMapWithPlace={(id) => {
              setMapFocusPlaceId(id);
              navigate('map');
            }}
            onOpenCulture={() => navigate('culture')}
          />
        )}

        {page === 'map' && (
          <MapPage
            lang={lang}
            places={places}
            focusedPlaceId={mapFocusPlaceId}
            onSelectPlace={openPlaceDetail}
          />
        )}

        {page === 'culture' && (
          <CulturePage
            lang={lang}
            festivals={festivals}
            festivalSongs={festivalSongs}
            places={places}
            favouriteFestivals={favouriteFestivals}
            onToggleFavouriteFestival={toggleFavouriteFestival}
            onSelectPlace={openPlaceDetail}
          />
        )}

        {page === 'dances' && (
          <ArtsPage lang={lang} mode="dances" arts={arts} onNavigate={navigate} />
        )}

        {page === 'music' && (
          <ArtsPage
            lang={lang}
            mode="music"
            arts={arts}
            festivalSongs={festivalSongs}
            onNavigate={navigate}
          />
        )}

        {page === 'languages' && <LanguagesPage lang={lang} languages={languages} />}

        {page === 'archive' && <ArchivePage lang={lang} archive={archive} />}

        {page === 'oral-histories' && (
          <OralHistoriesPage
            lang={lang}
            oralHistories={oralHistories}
            approvedStories={approvedContributions}
            onNavigateContribute={() => navigate('contribute')}
          />
        )}

        {page === 'timeline' && (
          <TimelinePage
            lang={lang}
            timeline={timeline}
            places={places}
            onSelectPlace={openPlaceDetail}
          />
        )}

        {page === 'ai-guide' && (
          <AIGuidePage lang={lang} places={places} onSelectPlace={openPlaceDetail} />
        )}

        {page === 'account' && (
          <AccountPage
            lang={lang}
            theme={theme}
            textScale={textScale}
            user={user}
            authToken={authToken}
            places={places}
            festivals={festivals}
            favourites={favourites}
            favouriteFestivals={favouriteFestivals}
            savedTrails={savedTrails}
            recentlyViewed={recentlyViewed}
            userContributions={userContributions}
            onAuthSuccess={handleAuthSuccess}
            onLogout={handleLogout}
            onSelectPlace={openPlaceDetail}
            onToggleLang={() => setLang((prev) => (prev === 'en' ? 'kn' : 'en'))}
            onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
            onToggleTextScale={() => setTextScale((prev) => (prev === 'normal' ? 'large' : 'normal'))}
            onToggleSavedTrail={toggleSavedTrail}
          />
        )}

        {page === 'contribute' && (
          <ContributePage
            lang={lang}
            user={user}
            onSubmitted={(c) => setUserContributions((prev) => [c, ...prev])}
          />
        )}

        {page === 'admin' && (
          <AdminPage
            lang={lang}
            places={places}
            festivals={festivals}
            archive={archive}
            oralHistories={oralHistories}
            timeline={timeline}
            onRefreshCatalog={refreshCatalog}
          />
        )}

        {page === 'about' && (
          <AboutPage
            lang={lang}
            textScale={textScale}
            onToggleLang={() => setLang((prev) => (prev === 'en' ? 'kn' : 'en'))}
            onToggleTextScale={() => setTextScale((prev) => (prev === 'normal' ? 'large' : 'normal'))}
          />
        )}
      </main>

      <Footer lang={lang} onNavigate={(p, opts) => navigate(p, opts)} />

      <CommandSearchModal
        open={searchOpen}
        lang={lang}
        places={places}
        festivals={festivals}
        arts={arts}
        festivalSongs={festivalSongs}
        archive={archive}
        oralHistories={oralHistories}
        timeline={timeline}
        onClose={() => setSearchOpen(false)}
        onSelectPlace={openPlaceDetail}
        onNavigate={(p) => navigate(p)}
      />
    </div>
  );
}
