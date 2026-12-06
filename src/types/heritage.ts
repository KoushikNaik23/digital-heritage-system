export type LanguageCode = 'en' | 'kn';

export type DistrictName = 'Moodbidri' | 'Mangaluru';

export type HeritageCategory =
  | 'Jain Basadi'
  | 'Temple'
  | 'Monument'
  | 'Well & Tank'
  | 'Lake'
  | 'Fairground & Gathering'
  | 'Church'
  | 'Mosque'
  | 'Fort'
  | 'Museum'
  | 'Historic Port'
  | 'Cultural Landmark';

export type PlaceSectionKey =
  | 'all'
  | 'temples'
  | 'monuments'
  | 'natural'
  | 'gatherings';

export type HeritagePeriod =
  | 'Ancient & Alupa Era'
  | 'Vijayanagara & Feudatory Era'
  | 'Early Modern & Tipu Era'
  | 'Colonial & 19th–20th Century';

export interface HeritagePlace {
  id: string;
  accessionNumber: string;
  name: string;
  nameKn: string;
  district: DistrictName;
  category: HeritageCategory;
  period: HeritagePeriod;
  heritageType: 'Architectural' | 'Sacred' | 'Maritime & Defense' | 'Institutional';
  established: string;
  summary: string;
  summaryKn: string;
  history: string;
  architecture: string;
  culturalSignificance: string;
  coordinates: { lat: number; lng: number };
  address: string;
  openingHours: string;
  visitorInfo: string;
  entryFee?: string;
  bestTimeToVisit?: string;
  dressCode?: string;
  nearestTransport?: string;
  facilities?: string[];
  administration?: string;
  dailySchedule?: string;
  worshipConduct?: string;
  prasadaAndAnnadana?: string;
  visitorFacilities?: string;
  imageUrl?: string;
  imageCrop?: 'center' | 'left' | 'right' | 'top' | 'bottom';
  hasHistoricalComparison?: boolean;
  oldImageUrl?: string;
  oldPhotoNote?: string;
  timeline: { year: string; event: string }[];
  relatedFestivals: string[];
  nearbyPlaceIds: string[];
  sources: string[];
  layerGroup: 'jain' | 'temples' | 'forts' | 'ports' | 'cultural';
}

export interface FestivalItem {
  id: string;
  name: string;
  nameKn: string;
  communityAndRegion: string;
  seasonalTiming: string;
  monthWindow: 'Jan–Mar' | 'Apr–Jun' | 'Jul–Sep' | 'Oct–Dec' | 'Nov–Mar' | 'Varies (Lunar/Tulu Calendar)';
  culturalMeaning: string;
  historyOrigin: string;
  traditionalActivities: string[];
  relatedPlaceIds: string[];
  relatedFestivalIds: string[];
  imageUrl?: string;
  imageCrop?: 'center' | 'left' | 'right' | 'top' | 'bottom';
  sources: string[];
}

export interface PerformingArtItem {
  id: string;
  artGroup: 'dance' | 'music';
  name: string;
  nameKn: string;
  category: 'Dance-Drama' | 'Ritual Performance' | 'Folk Dance' | 'Oral & Folk Music';
  description: string;
  instruments: string[];
  artistAndCommunity: string;
  relatedFestivals: string[];
  culturalSignificance: string;
  audioDemoPattern: 'yakshagana' | 'paddana' | 'dudi' | 'ambient';
  permissionNote: string;
  imageUrl?: string;
  imageCrop?: 'center' | 'left' | 'right' | 'top' | 'bottom';
}

export interface FestivalSongItem {
  id: string;
  title: string;
  titleKn: string;
  festivalId: string;
  festivalName: string;
  language: string;
  instruments: string[];
  occasions: string;
  culturalContext: string;
  lyricalTheme: string;
  audioDemoPattern: 'yakshagana' | 'paddana' | 'dudi' | 'ambient';
  permissionNote: string;
  sources: string[];
}

export interface LanguageItem {
  id: string;
  name: string;
  nativeName: string;
  regionAndBackground: string;
  writingSystem: string;
  literatureAndOralTraditions: string;
  greetings: { phrase: string; transliteration: string; meaning: string }[];
  commonPhrases: { phrase: string; transliteration: string; meaning: string }[];
  relatedStories: string[];
}

export interface ArchivePhotoItem {
  id: string;
  accessionCode: string;
  title: string;
  placeName: string;
  yearLabel: string;
  category: 'Architecture' | 'Ports & Trade' | 'Streets & Markets' | 'Everyday Life' | 'Documents & Postcards';
  source: string;
  photographer: string;
  license: string;
  description: string;
  imageUrl?: string;
  isIllustrativePlate: boolean;
  authenticityNotice: string;
}

export interface OralHistoryItem {
  id: string;
  title: string;
  speakerName: string;
  speakerRole: string;
  location: string;
  recordedYear: string;
  theme: 'Fishing & Coast' | 'Agriculture & Estates' | 'Old Markets' | 'Traditional Homes' | 'Documented Folklore';
  permissionStatus: string;
  summary: string;
  transcriptEn: string;
  transcriptKn: string;
  durationLabel: string;
}

export interface TimelineEventItem {
  id: string;
  yearLabel: string;
  sortOrder: number;
  period: HeritagePeriod;
  category: 'Architecture' | 'Maritime & Trade' | 'Maritime & Defense' | 'Culture & Literature' | 'Polity';
  title: string;
  description: string;
  relatedPlaceId?: string;
  source: string;
}

export interface CulturalTrail {
  id: string;
  name: string;
  district: DistrictName | 'Cross-District';
  durationEstimate: string;
  distanceKm: number;
  description: string;
  placeIds: string[];
  color: string;
}

export interface CommunityContribution {
  id: string;
  type:
    | 'Historical Photograph'
    | 'Old Document'
    | 'Oral History'
    | 'Local Story'
    | 'Festival Information'
    | 'Heritage Place Information'
    | 'Traditional Song'
    | 'Cultural Video';
  title: string;
  placeName: string;
  category: string;
  yearOrDate: string;
  sourceCitation: string;
  description: string;
  contributorName: string;
  contributorEmail?: string;
  copyrightConfirmed: boolean;
  attachmentName?: string;
  attachmentPreviewData?: string;
  status: 'pending' | 'approved' | 'rejected';
  reviewNote?: string;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'visitor' | 'contributor' | 'admin';
  favourites: string[];
  favouriteFestivals: string[];
  savedTrails: string[];
  recentlyViewed: string[];
  preferredLanguage: LanguageCode;
  preferredTheme: 'light' | 'dark';
}

export interface GuideMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  citedPlaceIds?: string[];
  citedSources?: string[];
  uncertaintyNote?: string;
  suggestedTrail?: string;
  timestamp: string;
}

export type AppPage =
  | 'home'
  | 'explorer'
  | 'place-detail'
  | 'map'
  | 'culture'
  | 'dances'
  | 'music'
  | 'languages'
  | 'archive'
  | 'oral-histories'
  | 'timeline'
  | 'ai-guide'
  | 'account'
  | 'contribute'
  | 'admin'
  | 'about';
