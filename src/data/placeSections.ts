import { HeritageCategory, LanguageCode, PlaceSectionKey } from '../types/heritage';

export interface PlaceSectionDef {
  key: Exclude<PlaceSectionKey, 'all'>;
  numberLabel: string;
  titleEn: string;
  titleKn: string;
  shortTitleEn: string;
  shortTitleKn: string;
  subtitleEn: string;
  subtitleKn: string;
  categories: HeritageCategory[];
}

export const PLACE_SECTIONS: PlaceSectionDef[] = [
  {
    key: 'temples',
    numberLabel: '01',
    titleEn: 'Temples & Basadis',
    titleKn: 'ದೇವಾಲಯಗಳು ಮತ್ತು ಬಸದಿಗಳು',
    shortTitleEn: 'Temples & Basadis',
    shortTitleKn: 'ದೇವಾಲಯ ಮತ್ತು ಬಸದಿಗಳು',
    subtitleEn:
      'Ancient Alupa shrines, river-island temples (Polali, Kateel), historic Car Street temples, and Moodbidri’s 18 Jain Basadis.',
    subtitleKn:
      'ಪ್ರಾಚೀನ ಆಳುಪ ಕ್ಷೇತ್ರಗಳು, ನದಿ ದ್ವೀಪ ದೇವಾಲಯಗಳು (ಪೊಳಲಿ, ಕಟೀಲು), ರಥಬೀದಿ ದೇವಸ್ಥಾನಗಳು ಮತ್ತು ಮೂಡುಬಿದಿರೆಯ ಜೈನ ಬಸದಿಗಳು.',
    categories: ['Temple', 'Jain Basadi'],
  },
  {
    key: 'monuments',
    numberLabel: '02',
    titleEn: 'Monuments & Forts',
    titleKn: 'ಸ್ಮಾರಕಗಳು ಮತ್ತು ಕೋಟೆಗಳು',
    shortTitleEn: 'Monuments & Forts',
    shortTitleKn: 'ಸ್ಮಾರಕಗಳು ಮತ್ತು ಕೋಟೆಗಳು',
    subtitleEn:
      'Laterite forts (Sultan Battery, Jamalabad), monolithic Bahubali & Manastambha monuments, royal palaces, heritage churches, mosques, museums, and historic ports.',
    subtitleKn:
      'ಜಂಬಿಟ್ಟಿಗೆ ಕೋಟೆಗಳು (ಸುಲ್ತಾನ್ ಬತ್ತೇರಿ, ಜಮಾಲಾಬಾದ್), ಬಾಹುಬಲಿ ಹಾಗೂ ಮಾನಸ್ತಂಭ ಸ್ಮಾರಕಗಳು, ಅರಮನೆಗಳು, ಚರ್ಚ್‌ಗಳು, ಮಸೀದಿ, ವಸ್ತುಸಂಗ್ರಹಾಲಯ ಮತ್ತು ಬಂದರು.',
    categories: ['Monument', 'Fort', 'Church', 'Mosque', 'Museum', 'Historic Port', 'Cultural Landmark'],
  },
  {
    key: 'natural',
    numberLabel: '03',
    titleEn: 'Natural Sites (Wells, Lakes)',
    titleKn: 'ನೈಸರ್ಗಿಕ ತಾಣಗಳು (ಬಾವಿಗಳು, ಕೆರೆಗಳು)',
    shortTitleEn: 'Natural Sites (Wells, Lakes)',
    shortTitleKn: 'ನೈಸರ್ಗಿಕ ತಾಣಗಳು (ಬಾವಿಗಳು, ಕೆರೆಗಳು)',
    subtitleEn:
      'Perennial hillside spring tanks (Kadri Saptateertha, Karinja Gada Tirtha), laterite stepped wells, and historic freshwater lakes (Kadalakere, Gujjarakere, Pilikula, Anekere).',
    subtitleKn:
      'ನೈಸರ್ಗಿಕ ಬುಗ್ಗೆ ಕೊಳಗಳು (ಕದ್ರಿ ಸಪ್ತತೀರ್ಥ, ಕಾರಿಂಜ ಗದಾತೀರ್ಥ), ಮೆಟ್ಟಿಲು ಬಾವಿಗಳು ಹಾಗೂ ಐತಿಹಾಸಿಕ ಕೆರೆಗಳು (ಕಡಲಕೆರೆ, ಗುಜ್ಜರಕೆರೆ, ಪಿಲಿಕುಳ, ಆನೆಕೆರೆ).',
    categories: ['Well & Tank', 'Lake'],
  },
  {
    key: 'gatherings',
    numberLabel: '04',
    titleEn: 'Cultural Gathering Spots',
    titleKn: 'ಸಾಂಸ್ಕೃತಿಕ ಸಮ್ಮಿಲನ ತಾಣಗಳು',
    shortTitleEn: 'Cultural Gathering Spots',
    shortTitleKn: 'ಸಾಂಸ್ಕೃತಿಕ ಸಮ್ಮಿಲನ ತಾಣಗಳು',
    subtitleEn:
      'Renowned public gathering grounds where fairs, chariot festivals, Kambala races, exhibitions, and coastal celebrations unite Moodbidri and Mangaluru.',
    subtitleKn:
      'ಜಾತ್ರೆಗಳು, ರಥೋತ್ಸವಗಳು, ಕಂಬಳ ಸ್ಪರ್ಧೆ, ಪ್ರದರ್ಶನ ಮೇಳಗಳು ಮತ್ತು ಕರಾವಳಿ ಉತ್ಸವಗಳಿಗೆ ಸಾವಿರಾರು ಜನ ಸೇರುವ ಪ್ರಸಿದ್ಧ ಸಾರ್ವಜನಿಕ ತಾಣಗಳು.',
    categories: ['Fairground & Gathering'],
  },
];

export function getSectionTitle(section: PlaceSectionDef, lang: LanguageCode): string {
  return lang === 'kn' ? section.titleKn : section.titleEn;
}

export function getSectionForCategory(category: HeritageCategory): PlaceSectionDef | undefined {
  return PLACE_SECTIONS.find((sec) => sec.categories.includes(category));
}
