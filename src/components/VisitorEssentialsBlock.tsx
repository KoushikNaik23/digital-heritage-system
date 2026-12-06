import React from 'react';
import {
  Bus,
  Clock,
  ShieldCheck,
  PhoneCall,
  Languages as LanguagesIcon,
  Map as MapIcon,
  Compass,
} from 'lucide-react';
import { AppPage, LanguageCode } from '../types/heritage';
import { tr } from '../i18n/translations';

interface VisitorEssentialsBlockProps {
  lang: LanguageCode;
  compact?: boolean;
  onNavigate?: (page: AppPage) => void;
}

export const VisitorEssentialsBlock: React.FC<VisitorEssentialsBlockProps> = ({
  lang,
  compact = false,
  onNavigate,
}) => {
  const cards = [
    {
      icon: Bus,
      kickerEn: 'Travel & Distance',
      kickerKn: 'ಪ್ರಯಾಣ ಮತ್ತು ದೂರ',
      titleEn: 'Reaching Moodbidri & Mangaluru',
      titleKn: 'ಮೂಡುಬಿದಿರೆ ಮತ್ತು ಮಂಗಳೂರು ಸಂಪರ್ಕ',
      itemsEn: [
        'Mangaluru Central ↔ Moodbidri: ~35 km (55–75 mins via NH-169) with frequent express & KSRTC buses from State Bank and Jyothi Circle.',
        'Rail & Air: Mangaluru Central (MAQ) & Junction (MAJN) railheads; Mangaluru Airport (IXE, Bajpe) is ~12 km from Mangaluru and ~26 km from Moodbidri.',
        'Estuary Ferry: Daytime passenger boat connects Sultan Battery to Tannirbhavi coastal promenade.',
      ],
      itemsKn: [
        'ಮಂಗಳೂರು ↔ ಮೂಡುಬಿದಿರೆ: ಸುಮಾರು 35 ಕಿ.ಮೀ (NH-169 ಮೂಲಕ 55–75 ನಿಮಿಷ); ಸ್ಟೇಟ್ ಬ್ಯಾಂಕ್ ಮತ್ತು ಜ್ಯೋತಿ ವೃತ್ತದಿಂದ ನಿರಂತರ ಬಸ್ ಸೌಲಭ್ಯ.',
        'ರೈಲು ಮತ್ತು ವಿಮಾನ: ಮಂಗಳೂರು ಸೆಂಟ್ರಲ್ (MAQ) ಮತ್ತು ಜಂಕ್ಷನ್ (MAJN); ಬಜಪೆ ವಿಮಾನ ನಿಲ್ದಾಣ ಮಂಗಳೂರಿನಿಂದ 12 ಕಿ.ಮೀ, ಮೂಡುಬಿದಿರೆಯಿಂದ 26 ಕಿ.ಮೀ.',
        'ದೋಣಿ ಸಂಪರ್ಕ: ಸುಲ್ತಾನ್ ಬತ್ತೇರಿಯಿಂದ ತಣ್ಣೀರುಬಾವಿ ಕಡಲತೀರಕ್ಕೆ ಹಗಲಿನಲ್ಲಿ ಪ್ರಯಾಣಿಕ ದೋಣಿ ಸೇವೆ ಲಭ್ಯ.',
      ],
    },
    {
      icon: Clock,
      kickerEn: 'Timings, Entry & Season',
      kickerKn: 'ಸಮಯ, ಪ್ರವೇಶ ಮತ್ತು ಋತುಮಾನ',
      titleEn: 'Best Time, Hours & Entry Info',
      titleKn: 'ಭೇಟಿಗೆ ಉತ್ತಮ ಸಮಯ ಮತ್ತು ಪ್ರವೇಶ ಶುಲ್ಕ',
      itemsEn: [
        'Best Season: October–February offers cool coastal evenings, Dasara, Laksha Deepotsava, Kambala races & major temple car fairs.',
        'Typical Hours: Temples & Basadis generally open 6:00 AM – 12:30 PM & 5:00 PM – 8:30 PM; forts & museums 9:30 AM – 5:30 PM (Srimanthi Bai Museum closed Mondays).',
        'Entry Fee: Temples, basadis, wells, lakes, churches & fairgrounds have free public entry; confirm special darshan or museum tickets locally.',
      ],
      itemsKn: [
        'ಉತ್ತಮ ಋತು: ಅಕ್ಟೋಬರ್–ಫೆಬ್ರವರಿ (ಮಂಗಳೂರು ದಸರಾ, ಲಕ್ಷ ದೀಪೋತ್ಸವ, ಕಂಬಳ ಮತ್ತು ರಥೋತ್ಸವ ಜಾತ್ರೆಗಳ ಸಮಯ).',
        'ಸಾಮಾನ್ಯ ವೇಳೆ: ದೇವಾಲಯ ಮತ್ತು ಬಸದಿಗಳು ಬೆಳಗ್ಗೆ 6:00–12:30 ಮತ್ತು ಸಂಜೆ 5:00–8:30; ವಸ್ತುಸಂಗ್ರಹಾಲಯ 9:30–5:30 (ಸೋಮವಾರ ರಜೆ).',
        'ಪ್ರವೇಶ ಶುಲ್ಕ: ದೇವಾಲಯ, ಬಸದಿ, ಬಾವಿ, ಕೆರೆ ಮತ್ತು ಜಾತ್ರಾ ತಾಣಗಳಿಗೆ ಉಚಿತ ಪ್ರವೇಶ; ವಸ್ತುಸಂಗ್ರಹಾಲಯಗಳಿಗೆ ಸಣ್ಣ ಪ್ರವೇಶ ಶುಲ್ಕ ಇರಬಹುದು.',
      ],
    },
    {
      icon: ShieldCheck,
      kickerEn: 'Etiquette & Preservation',
      kickerKn: 'ಶಿಷ್ಟಾಚಾರ ಮತ್ತು ಸಂರಕ್ಷಣೆ',
      titleEn: 'Dress Code, Rules & Facilities',
      titleKn: 'ವಸ್ತ್ರಸಂಹಿತೆ, ನಿಯಮಗಳು ಮತ್ತು ಸೌಲಭ್ಯಗಳು',
      itemsEn: [
        'Footwear & Attire: Remove footwear outside temple, Jain basadi & mosque courtyards; modest clothing (covered shoulders & knees) is expected.',
        'Photography: Always avoid flash photography inside St Aloysius Chapel (1899 mineral frescoes) and respect sanctum signage.',
        'Clean Water & Grounds: Carry reusable water bottles; keep sacred stepped wells, temple pushkarinis, and lakes plastic-free.',
      ],
      itemsKn: [
        'ಪಾದರಕ್ಷೆ ಮತ್ತು ಉಡುಪು: ದೇವಾಲಯ, ಬಸದಿ ಮತ್ತು ಮಸೀದಿಗಳ ಹೊರಗೆ ಪಾದರಕ್ಷೆ ಬಿಡಬೇಕು; ಸಾಂಪ್ರದಾಯಿಕ ಸಭ್ಯ ಉಡುಪು ಧರಿಸಿ.',
        'ಛಾಯಾಗ್ರಹಣ: ಸೇಂಟ್ ಅಲೋಶಿಯಸ್ ಚಾಪೆಲ್ ಭಿತ್ತಿಚಿತ್ರಗಳು ಮತ್ತು ಗರ್ಭಗುಡಿ ಒಳಗೆ ಫ್ಲ್ಯಾಶ್ ಛಾಯಾಗ್ರಹಣ ನಿಷೇಧಿತ.',
        'ಸ್ವಚ್ಛತೆ: ಪವಿತ್ರ ಬಾವಿಗಳು, ಪುಷ್ಕರಣಿಗಳು ಮತ್ತು ಕೆರೆಗಳ ಸುತ್ತ ಪ್ಲಾಸ್ಟಿಕ್ ಬಳಸಬೇಡಿ; ಕುಡಿಯುವ ನೀರು ಜೊತೆಗಿಟ್ಟುಕೊಳ್ಳಿ.',
      ],
    },
    {
      icon: PhoneCall,
      kickerEn: 'People, Languages & Help',
      kickerKn: 'ಭಾಷೆ ಮತ್ತು ತುರ್ತು ಸಹಾಯವಾಣಿ',
      titleEn: 'Local Languages & Civic Helplines',
      titleKn: 'ಸ್ಥಳೀಯ ಭಾಷೆಗಳು ಮತ್ತು ತುರ್ತು ಸಂಖ್ಯೆಗಳು',
      itemsEn: [
        'Spoken Languages: Kannada, Tulu, Konkani, Beary, English & Hindi are widely understood across towns, buses, and heritage sites.',
        'Public Helplines (India): Emergency / Police 112 · Ambulance 108 · Fire 101 · Karnataka Tourism Helpline 1800-425-4747.',
        'Verification Note: Confirm seasonal festival dates, boat timings, and temple pooja schedules locally before starting early-morning trips.',
      ],
      itemsKn: [
        'ಭಾಷೆಗಳು: ಕನ್ನಡ, ತುಳು, ಕೊಂಕಣಿ, ಬ್ಯಾರಿ, ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಹಿಂದಿ ಭಾಷೆಗಳನ್ನು ಸ್ಥಳೀಯವಾಗಿ ವ್ಯಾಪಕವಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ.',
        'ತುರ್ತು ಸಹಾಯವಾಣಿ: ಪೊಲೀಸ್ / ತುರ್ತು 112 · ಆಂಬ್ಯುಲೆನ್ಸ್ 108 · ಅಗ್ನಿಶಾಮಕ 101 · ಕರ್ನಾಟಕ ಪ್ರವಾಸೋದ್ಯಮ 1800-425-4747.',
        'ಸೂಚನೆ: ಹಬ್ಬದ ದಿನಾಂಕಗಳು, ದೋಣಿ ಸೇವೆ ಮತ್ತು ದೇವಾಲಯದ ಪೂಜಾ ಸಮಯಗಳನ್ನು ಪ್ರಯಾಣಕ್ಕೂ ಮುನ್ನ ಸ್ಥಳೀಯವಾಗಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
      ],
    },
  ];

  return (
    <section
      id="visitor-guide"
      className="rounded-xl bg-[#FBF9F5] dark:bg-[#14211B] border border-stone-200 dark:border-[#24382F] p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 dark:border-[#24382F] pb-4">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-widest text-[#9A3412] dark:text-[#D97757] font-medium flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5" />
            <span>
              {tr(
                lang,
                'Essential Visitor & Community Guide',
                'ಸಂದರ್ಶಕರು ಮತ್ತು ಸಾರ್ವಜನಿಕರಿಗೆ ಅಗತ್ಯ ಮಾಹಿತಿ',
              )}
            </span>
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#ECE7DC]">
            {tr(
              lang,
              'Practical Travel, Timings, Etiquette & Helplines',
              'ಪ್ರಯಾಣ, ದರ್ಶನ ಸಮಯ, ವಸ್ತ್ರಸಂಹಿತೆ ಮತ್ತು ಸಹಾಯವಾಣಿ ಮಾಹಿತಿ',
            )}
          </h2>
          {!compact && (
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 max-w-3xl">
              {tr(
                lang,
                'Everything visitors, students, families, and devotees need before visiting Moodbidri and Mangaluru’s heritage places, temples, lakes, wells, and festival grounds.',
                'ಮೂಡುಬಿದಿರೆ ಮತ್ತು ಮಂಗಳೂರಿನ ಐತಿಹಾಸಿಕ ಸ್ಥಳಗಳು, ದೇವಾಲಯಗಳು, ಕೆರೆಗಳು, ಬಾವಿಗಳು ಮತ್ತು ಜಾತ್ರಾ ತಾಣಗಳಿಗೆ ಭೇಟಿ ನೀಡುವ ಮುನ್ನ ತಿಳಿಯಬೇಕಾದ ಪ್ರಮುಖ ಮಾಹಿತಿಗಳು.',
              )}
            </p>
          )}
        </div>

        {onNavigate && (
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => onNavigate('map')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] text-xs font-medium hover:bg-stone-100 dark:hover:bg-[#1D2F27] whitespace-nowrap"
            >
              <MapIcon className="w-3.5 h-3.5 text-[#9A3412] dark:text-[#D97757]" />
              <span>{tr(lang, 'Route Map', 'ಮಾರ್ಗ ನಕ್ಷೆ')}</span>
            </button>
            <button
              onClick={() => onNavigate('languages')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-stone-300 dark:border-[#2A4237] text-xs font-medium hover:bg-stone-100 dark:hover:bg-[#1D2F27] whitespace-nowrap"
            >
              <LanguagesIcon className="w-3.5 h-3.5 text-[#143628] dark:text-[#7CC49E]" />
              <span>{tr(lang, 'Local Phrases', 'ಸ್ಥಳೀಯ ಭಾಷೆಗಳು')}</span>
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map((card) => {
          const Icon = card.icon;
          const items = lang === 'kn' ? card.itemsKn : card.itemsEn;
          return (
            <div
              key={card.titleEn}
              className="p-5 rounded-xl bg-[#F7F4EE] dark:bg-[#0E1713] border border-stone-200/80 dark:border-[#24382F] space-y-3"
            >
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#9A3412] dark:text-[#D97757] font-medium">
                <Icon className="w-4 h-4 shrink-0" />
                <span>{lang === 'kn' ? card.kickerKn : card.kickerEn}</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-[#1C1917] dark:text-[#ECE7DC]">
                {lang === 'kn' ? card.titleKn : card.titleEn}
              </h3>
              <ul className="space-y-2 text-xs text-stone-600 dark:text-stone-300 leading-relaxed list-disc pl-4">
                {items.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
};
