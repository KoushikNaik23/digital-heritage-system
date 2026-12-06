import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  LocateFixed,
  Navigation,
  Search,
  ZoomIn,
  ZoomOut,
  Route,
  Layers,
  X,
  ArrowUpRight,
  Footprints,
  Car,
  AlertCircle,
} from 'lucide-react';
import { CULTURAL_TRAILS } from '../data/karavaliData';
import { HeritagePlace, LanguageCode } from '../types/heritage';
import { CATEGORY_KN, DISTRICT_KN, tr } from '../i18n/translations';

interface MapPageProps {
  lang: LanguageCode;
  places: HeritagePlace[];
  focusedPlaceId?: string | null;
  onSelectPlace: (id: string) => void;
}

function distanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export const MapPage: React.FC<MapPageProps> = ({
  lang,
  places,
  focusedPlaceId,
  onSelectPlace,
}) => {
  const mapElRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [radiusKm, setRadiusKm] = useState<number>(40);
  const [origin, setOrigin] = useState<{ lat: number; lng: number; label: string; labelKn: string }>({
    lat: 12.95,
    lng: 74.91,
    label: 'Karavali Midpoint (Mangaluru – Moodbidri)',
    labelKn: 'ಕರಾವಳಿ ಮಧ್ಯಬಿಂದು (ಮಂಗಳೂರು – ಮೂಡುಬಿದಿರೆ)',
  });
  const [locationMessageKey, setLocationMessageKey] = useState<'default' | 'requesting' | 'active' | 'denied' | 'unsupported'>('default');
  const [activeLayers, setActiveLayers] = useState<Record<string, boolean>>({
    jain: true,
    temples: true,
    forts: true,
    ports: true,
    cultural: true,
  });
  const [activeTrailId, setActiveTrailId] = useState<string>('none');
  const [selectedPlace, setSelectedPlace] = useState<HeritagePlace | null>(() =>
    focusedPlaceId ? places.find((p) => p.id === focusedPlaceId) || null : places[0] || null,
  );
  const [travelMode, setTravelMode] = useState<'walking' | 'driving'>('driving');

  const visiblePlaces = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return places.filter((p) => {
      if (!activeLayers[p.layerGroup]) return false;
      const dist = distanceKm(origin.lat, origin.lng, p.coordinates.lat, p.coordinates.lng);
      if (dist > radiusKm) return false;
      if (q) {
        const hay = `${p.name} ${p.nameKn} ${p.district} ${p.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [places, activeLayers, origin, radiusKm, searchQuery]);

  // Keep selectedPlace synced with current language
  const currentSelected = selectedPlace
    ? places.find((p) => p.id === selectedPlace.id) || selectedPlace
    : null;

  useEffect(() => {
    if (!mapElRef.current || mapRef.current) return;
    const map = L.map(mapElRef.current, {
      center: [12.95, 74.91],
      zoom: 11,
      zoomControl: false,
    });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);
    const lg = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerGroupRef.current = lg;

    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const lg = layerGroupRef.current;
    if (!map || !lg) return;
    lg.clearLayers();

    L.circle([origin.lat, origin.lng], {
      radius: radiusKm * 1000,
      color: '#143628',
      weight: 1.5,
      dashArray: '4 4',
      fillColor: '#143628',
      fillOpacity: 0.05,
    }).addTo(lg);

    L.circleMarker([origin.lat, origin.lng], {
      radius: 6,
      color: '#1E3A8A',
      fillColor: '#3B82F6',
      fillOpacity: 0.9,
      weight: 2,
    })
      .addTo(lg)
      .bindPopup(lang === 'kn' ? origin.labelKn : origin.label);

    const trail = CULTURAL_TRAILS.find((trItem) => trItem.id === activeTrailId);
    if (trail) {
      const coords = trail.placeIds
        .map((id) => places.find((p) => p.id === id))
        .filter((p): p is HeritagePlace => Boolean(p))
        .map((p) => [p.coordinates.lat, p.coordinates.lng] as [number, number]);
      if (coords.length >= 2) {
        L.polyline(coords, {
          color: trail.color,
          weight: 3.5,
          opacity: 0.85,
          dashArray: '6 4',
        }).addTo(lg);
      }
    }

    const colorMap: Record<HeritagePlace['layerGroup'], string> = {
      jain: '#9A3412',
      temples: '#B45309',
      forts: '#1C1917',
      ports: '#1E3A8A',
      cultural: '#143628',
    };

    visiblePlaces.forEach((place) => {
      const isSelected = currentSelected?.id === place.id;
      const marker = L.circleMarker([place.coordinates.lat, place.coordinates.lng], {
        radius: isSelected ? 10 : 8,
        color: '#FFFFFF',
        weight: 2,
        fillColor: colorMap[place.layerGroup] || '#143628',
        fillOpacity: 0.95,
      }).addTo(lg);

      const popupEl = document.createElement('div');
      popupEl.style.minWidth = '170px';
      const metaEl = document.createElement('div');
      metaEl.style.fontSize = '11px';
      metaEl.style.color = '#78716c';
      metaEl.textContent = `${lang === 'kn' ? DISTRICT_KN[place.district] : place.district} · ${lang === 'kn' ? CATEGORY_KN[place.category] : place.category}`;
      const titleEl = document.createElement('div');
      titleEl.style.fontWeight = '600';
      titleEl.style.fontSize = '14px';
      titleEl.style.margin = '2px 0';
      titleEl.textContent = place.name;
      const dateEl = document.createElement('div');
      dateEl.style.fontSize = '11px';
      dateEl.style.marginTop = '4px';
      dateEl.textContent = place.established.split('(')[0];
      popupEl.append(metaEl, titleEl, dateEl);
      marker.bindPopup(popupEl);
      marker.on('click', () => {
        setSelectedPlace(place);
      });
    });
  }, [visiblePlaces, origin, radiusKm, activeTrailId, places, currentSelected, lang]);

  useEffect(() => {
    if (!focusedPlaceId || !mapRef.current) return;
    const target = places.find((p) => p.id === focusedPlaceId);
    if (target) {
      setSelectedPlace(target);
      mapRef.current.setView([target.coordinates.lat, target.coordinates.lng], 14, {
        animate: true,
      });
    }
  }, [focusedPlaceId, places]);

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationMessageKey('unsupported');
      return;
    }
    setLocationMessageKey('requesting');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nextOrigin = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          label: 'Your Current Location',
          labelKn: 'ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಸ್ಥಳ',
        };
        setOrigin(nextOrigin);
        setLocationMessageKey('active');
        mapRef.current?.setView([nextOrigin.lat, nextOrigin.lng], 12);
      },
      () => {
        setLocationMessageKey('denied');
      },
      { timeout: 8000 },
    );
  };

  const locationMessage = {
    default: tr(
      lang,
      'Click "Use Current Location" to calculate distances from your position, or browse from the Karavali centre.',
      'ನಿಮ್ಮ ಸ್ಥಳದಿಂದ ದೂರವನ್ನು ಲೆಕ್ಕಹಾಕಲು "ಪ್ರಸ್ತುತ ಸ್ಥಳ ಬಳಸಿ" ಕ್ಲಿಕ್ ಮಾಡಿ ಅಥವಾ ಕರಾವಳಿ ಕೇಂದ್ರದಿಂದ ವೀಕ್ಷಿಸಿ.',
    ),
    requesting: tr(lang, 'Requesting location permission...', 'ಸ್ಥಳದ ಅನುಮತಿ ಕೇಳಲಾಗುತ್ತಿದೆ...'),
    active: tr(
      lang,
      `Location active (${origin.lat.toFixed(3)}, ${origin.lng.toFixed(3)}). Showing sites within ${radiusKm} km.`,
      `ಸ್ಥಳ ಸಕ್ರಿಯವಾಗಿದೆ (${origin.lat.toFixed(3)}, ${origin.lng.toFixed(3)}). ${radiusKm} ಕಿ.ಮೀ ಒಳಗಿನ ತಾಣಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ.`,
    ),
    denied: tr(
      lang,
      'Location permission denied or unavailable. Continuing with Mangaluru–Moodbidri midpoint.',
      'ಸ್ಥಳದ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ ಅಥವಾ ಲಭ್ಯವಿಲ್ಲ. ಮಂಗಳೂರು–ಮೂಡುಬಿದಿರೆ ಮಧ್ಯಬಿಂದುವನ್ನು ಬಳಸಲಾಗುತ್ತಿದೆ.',
    ),
    unsupported: tr(lang, 'Geolocation is not supported by this browser.', 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಜಿಯೋಲೊಕೇಶನ್ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ.'),
  }[locationMessageKey];

  const layerLabels: { key: HeritagePlace['layerGroup']; label: string; dotColor: string }[] = [
    { key: 'jain', label: tr(lang, 'Jain Basadis & Pillars', 'ಜೈನ ಬಸದಿ ಮತ್ತು ಸ್ತಂಭಗಳು'), dotColor: 'bg-[#9A3412]' },
    { key: 'temples', label: tr(lang, 'Temples & Sacred Wells', 'ದೇವಾಲಯ ಮತ್ತು ಪವಿತ್ರ ಕೊಳಗಳು'), dotColor: 'bg-[#B45309]' },
    { key: 'forts', label: tr(lang, 'Forts & Monuments', 'ಕೋಟೆ ಮತ್ತು ಸ್ಮಾರಕಗಳು'), dotColor: 'bg-[#1C1917]' },
    { key: 'ports', label: tr(lang, 'Ports & Coast', 'ಬಂದರು ಮತ್ತು ಕಡಲತೀರ'), dotColor: 'bg-[#1E3A8A]' },
    { key: 'cultural', label: tr(lang, 'Lakes, Fairs & Culture', 'ಕೆರೆ, ಜಾತ್ರೆ ಮತ್ತು ಸಂಸ್ಕೃತಿ'), dotColor: 'bg-[#143628]' },
  ];

  const selectedDist = currentSelected
    ? distanceKm(origin.lat, origin.lng, currentSelected.coordinates.lat, currentSelected.coordinates.lng)
    : null;

  const estimatedMinutes =
    selectedDist !== null
      ? travelMode === 'walking'
        ? Math.round((selectedDist / 4.5) * 60)
        : Math.round((selectedDist / 32) * 60)
      : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 dark:border-[#24382F] pb-5">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium">
            {tr(lang, 'Interactive Geographic Archive', 'ಸಂವಾದಾತ್ಮಕ ಭೌಗೋಳಿಕ ಸಂಗ್ರಹ')}
          </p>
          <h1 className="font-display text-4xl font-semibold mt-1">
            {tr(lang, 'Historical Map of Moodbidri & Mangaluru', 'ಮೂಡುಬಿದಿರೆ ಮತ್ತು ಮಂಗಳೂರಿನ ಐತಿಹಾಸಿಕ ನಕ್ಷೆ')}
          </h1>
        </div>
        <button
          onClick={handleUseCurrentLocation}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#143628] hover:bg-[#1B4332] text-white text-xs font-medium shrink-0"
        >
          <LocateFixed className="w-4 h-4" />
          <span>{tr(lang, 'Use Current Location', 'ಪ್ರಸ್ತುತ ಸ್ಥಳ ಬಳಸಿ')}</span>
        </button>
      </div>

      <div className="px-4 py-2.5 rounded-lg bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] text-xs text-stone-600 dark:text-stone-300 flex flex-wrap items-center justify-between gap-3">
        <span>{locationMessage}</span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              setOrigin({
                lat: 13.0691,
                lng: 74.9942,
                label: 'Moodbidri Centre (30 km Surround)',
                labelKn: 'ಮೂಡುಬಿದಿರೆ ಕೇಂದ್ರ (30 ಕಿ.ಮೀ ಸುತ್ತಳತೆ)',
              });
              setRadiusKm(30);
              mapRef.current?.setView([13.0691, 74.9942], 11);
            }}
            className="underline hover:text-[#143628] dark:hover:text-white"
          >
            {tr(lang, 'Moodbidri (30 km)', 'ಮೂಡುಬಿದಿರೆ (30 ಕಿ.ಮೀ)')}
          </button>
          <span>·</span>
          <button
            onClick={() => {
              setOrigin({
                lat: 12.8732,
                lng: 74.8458,
                label: 'Mangaluru Centre (30 km Surround)',
                labelKn: 'ಮಂಗಳೂರು ಕೇಂದ್ರ (30 ಕಿ.ಮೀ ಸುತ್ತಳತೆ)',
              });
              setRadiusKm(30);
              mapRef.current?.setView([12.8732, 74.8458], 11);
            }}
            className="underline hover:text-[#143628] dark:hover:text-white"
          >
            {tr(lang, 'Mangaluru (30 km)', 'ಮಂಗಳೂರು (30 ಕಿ.ಮೀ)')}
          </button>
          <span>·</span>
          <button
            onClick={() => {
              setOrigin({
                lat: 12.95,
                lng: 74.91,
                label: 'Karavali Midpoint (Mangaluru – Moodbidri)',
                labelKn: 'ಕರಾವಳಿ ಮಧ್ಯಬಿಂದು (ಮಂಗಳೂರು – ಮೂಡುಬಿದಿರೆ)',
              });
              setRadiusKm(40);
              mapRef.current?.setView([12.95, 74.91], 10);
            }}
            className="underline hover:text-[#143628] dark:hover:text-white"
          >
            {tr(lang, 'Full Belt', 'ಸಂಪೂರ್ಣ ವಲಯ')}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F]">
        <div className="lg:col-span-4 relative">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={tr(lang, 'Filter map markers by place or category...', 'ಸ್ಥಳ ಅಥವಾ ವರ್ಗದ ಮೂಲಕ ನಕ್ಷೆ ಹುಡುಕಿ...')}
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-xs outline-none"
          />
        </div>

        <div className="lg:col-span-4 flex items-center gap-3">
          <span className="text-xs text-stone-500 dark:text-stone-400 whitespace-nowrap">
            {tr(lang, 'Radius', 'ವ್ಯಾಪ್ತಿ')}: <strong className="tabular-nums text-[#1C1917] dark:text-white">{radiusKm} {tr(lang, 'km', 'ಕಿ.ಮೀ')}</strong>
          </span>
          <input
            type="range"
            min={5}
            max={50}
            step={5}
            value={radiusKm}
            onChange={(e) => setRadiusKm(Number(e.target.value))}
            aria-label="Search radius in kilometres"
            className="w-full accent-[#143628]"
          />
        </div>

        <div className="lg:col-span-4 flex items-center gap-2">
          <Route className="w-4 h-4 text-[#9A3412] shrink-0" />
          <select
            value={activeTrailId}
            onChange={(e) => {
              setActiveTrailId(e.target.value);
              const trItem = CULTURAL_TRAILS.find((item) => item.id === e.target.value);
              if (trItem && trItem.placeIds[0]) {
                const first = places.find((p) => p.id === trItem.placeIds[0]);
                if (first) {
                  mapRef.current?.setView([first.coordinates.lat, first.coordinates.lng], 13);
                }
              }
            }}
            className="w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] bg-white dark:bg-[#0E1713] text-xs"
          >
            <option value="none">{tr(lang, 'No Cultural Route Overlay', 'ಯಾವುದೇ ಮಾರ್ಗ ರೇಖೆ ಇಲ್ಲ')}</option>
            {CULTURAL_TRAILS.map((trItem) => (
              <option key={trItem.id} value={trItem.id}>
                {trItem.name} ({trItem.distanceKm} km)
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-12 flex flex-wrap items-center gap-3 pt-2 border-t border-stone-200/70 dark:border-[#24382F]">
          <span className="inline-flex items-center gap-1.5 text-xs text-stone-500 dark:text-stone-400">
            <Layers className="w-3.5 h-3.5" />
            <span>{tr(lang, 'Layers:', 'ಪದರಗಳು:')}</span>
          </span>
          {layerLabels.map((l) => (
            <button
              key={l.key}
              onClick={() =>
                setActiveLayers((prev) => ({ ...prev, [l.key]: !prev[l.key] }))
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs transition-colors ${
                activeLayers[l.key]
                  ? 'bg-white dark:bg-[#1D2F27] border-stone-400 dark:border-[#416353] font-medium'
                  : 'border-stone-200 dark:border-[#24382F] opacity-55'
              }`}
            >
              <span className={`w-2.5 h-2.5 rounded-full ${l.dotColor}`} />
              <span>{l.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 relative rounded-xl overflow-hidden border border-stone-200 dark:border-[#24382F] min-h-[460px]">
          <div ref={mapElRef} className="w-full h-[520px] z-10" />

          <div className="absolute top-3 right-3 z-20 flex flex-col gap-1.5">
            <button
              onClick={() => mapRef.current?.zoomIn()}
              aria-label="Zoom in"
              className="p-2 rounded-lg bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-300 dark:border-[#2A4237] shadow-sm hover:bg-white"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => mapRef.current?.zoomOut()}
              aria-label="Zoom out"
              className="p-2 rounded-lg bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-300 dark:border-[#2A4237] shadow-sm hover:bg-white"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
          </div>

          {visiblePlaces.length === 0 && (
            <div className="absolute inset-x-4 bottom-4 z-20 p-4 rounded-xl bg-[#FBF9F5]/95 dark:bg-[#14211B]/95 border border-stone-300 dark:border-[#2A4237] flex items-center gap-3 shadow-lg">
              <AlertCircle className="w-5 h-5 text-[#9A3412] shrink-0" />
              <div className="text-xs">
                <p className="font-semibold">
                  {tr(lang, `No nearby heritage places within ${radiusKm} km.`, `${radiusKm} ಕಿ.ಮೀ ಒಳಗೆ ಯಾವುದೇ ತಾಣಗಳು ಕಂಡುಬಂದಿಲ್ಲ.`)}
                </p>
                <p className="text-stone-500 dark:text-stone-400">
                  {tr(lang, 'Increase the search radius or re-enable map layers above.', 'ವ್ಯಾಪ್ತಿಯನ್ನು ಹೆಚ್ಚಿಸಿ ಅಥವಾ ಮೇಲಿನ ಪದರಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ.')}
                </p>
              </div>
            </div>
          )}
        </div>

        <aside className="lg:col-span-4 flex flex-col gap-4">
          {currentSelected ? (
            <div className="p-5 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs text-[#9A3412] dark:text-[#D97757] font-medium">
                    {lang === 'kn' ? DISTRICT_KN[currentSelected.district] : currentSelected.district} ·{' '}
                    {lang === 'kn' ? CATEGORY_KN[currentSelected.category] : currentSelected.category}
                  </p>
                  <h2 className="font-display text-2xl font-semibold mt-0.5">
                    {currentSelected.name}
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedPlace(null)}
                  className="p-1 rounded hover:bg-stone-100 dark:hover:bg-[#1D2F27]"
                  aria-label="Close detail panel"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                {currentSelected.summary}
              </p>

              <div className="p-3.5 rounded-lg bg-[#F7F4EE] dark:bg-[#0E1713] border border-stone-200 dark:border-[#24382F] space-y-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setTravelMode('driving')}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded text-xs font-medium ${
                      travelMode === 'driving'
                        ? 'bg-[#143628] text-white'
                        : 'text-stone-600 dark:text-stone-300'
                    }`}
                  >
                    <Car className="w-3.5 h-3.5" />
                    <span>{tr(lang, 'Driving', 'ವಾಹನ')}</span>
                  </button>
                  <button
                    onClick={() => setTravelMode('walking')}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded text-xs font-medium ${
                      travelMode === 'walking'
                        ? 'bg-[#143628] text-white'
                        : 'text-stone-600 dark:text-stone-300'
                    }`}
                  >
                    <Footprints className="w-3.5 h-3.5" />
                    <span>{tr(lang, 'Walking', 'ನಡಿಗೆ')}</span>
                  </button>
                </div>
                {selectedDist !== null && (
                  <p className="text-xs text-stone-600 dark:text-stone-300 tabular-nums">
                    {tr(lang, 'Approx.', 'ಸುಮಾರು')} <strong>{selectedDist.toFixed(1)} {tr(lang, 'km', 'ಕಿ.ಮೀ')}</strong> · ~{estimatedMinutes} {tr(lang, 'min', 'ನಿಮಿಷ')}
                  </p>
                )}
                <a
                  href={`https://www.openstreetmap.org/directions?engine=fossgis_osrm_${travelMode === 'walking' ? 'foot' : 'car'}&route=${origin.lat}%2C${origin.lng}%3B${currentSelected.coordinates.lat}%2C${currentSelected.coordinates.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[#9A3412] hover:bg-[#7C2D12] text-white text-xs font-medium"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>{tr(lang, 'Open Route Directions', 'ಮಾರ್ಗ ನಿರ್ದೇಶನ ತೆರೆಯಿರಿ')}</span>
                </a>
              </div>

              <button
                onClick={() => onSelectPlace(currentSelected.id)}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-stone-300 dark:border-[#2A4237] hover:bg-stone-100 dark:hover:bg-[#1D2F27] text-xs font-semibold"
              >
                <span>{tr(lang, 'Open Full Heritage Page', 'ಸಂಪೂರ್ಣ ತಾಣದ ಪುಟ ತೆರೆಯಿರಿ')}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : null}

          <div className="p-5 rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] flex-1 overflow-y-auto max-h-[300px] space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              {tr(lang, 'Nearby Places', 'ಸಮೀಪದ ತಾಣಗಳು')} ({visiblePlaces.length})
            </h3>
            <div className="divide-y divide-stone-200/70 dark:divide-[#24382F]">
              {visiblePlaces.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setSelectedPlace(p);
                    mapRef.current?.setView([p.coordinates.lat, p.coordinates.lng], 14);
                  }}
                  className="w-full py-2.5 text-left flex items-center justify-between gap-2 hover:text-[#143628] dark:hover:text-white"
                >
                  <div>
                    <p className="text-xs font-semibold">{p.name}</p>
                    <p className="text-[11px] text-stone-500 dark:text-stone-400">
                      {lang === 'kn' ? DISTRICT_KN[p.district] : p.district} ·{' '}
                      {lang === 'kn' ? CATEGORY_KN[p.category] : p.category}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono-tabular text-stone-500">
                    {distanceKm(origin.lat, origin.lng, p.coordinates.lat, p.coordinates.lng).toFixed(1)} {tr(lang, 'km', 'ಕಿ.ಮೀ')}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
