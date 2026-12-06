import { LanguageCode, PlaceSectionKey } from '../types/heritage';

export interface PlaceOperationalLocale {
  openingHours?: string;
  administration: string;
  dailySchedule: string;
  worshipConduct: string;
  prasadaAndAnnadana?: string;
  visitorFacilities: string;
}

export interface PlaceOperationalRecord {
  en: PlaceOperationalLocale;
  kn: PlaceOperationalLocale;
}

export interface SectionGuideCard {
  labelEn: string;
  labelKn: string;
  summaryEn: string;
  summaryKn: string;
  pointsEn: string[];
  pointsKn: string[];
}

export interface SectionGuideInfo {
  titleEn: string;
  titleKn: string;
  subtitleEn: string;
  subtitleKn: string;
  cards: SectionGuideCard[];
}

export const PLACE_SECTION_GUIDES: Record<Exclude<PlaceSectionKey, 'all'>, SectionGuideInfo> = {
  temples: {
    titleEn: 'Temples & Basadis — Verified Visitor, Administration & Worship Guide',
    titleKn: 'ದೇವಾಲಯಗಳು ಮತ್ತು ಬಸದಿಗಳು — ದರ್ಶನ ಸಮಯ, ಆಡಳಿತ, ಪ್ರಸಾದ ಮತ್ತು ಪೂಜಾ ಮಾಹಿತಿ',
    subtitleEn:
      'Essential, verified facts on darshan hours, administrative governance, daily afternoon Annadana / Prasada, and how worship is conducted across Moodbidri & Mangaluru shrines.',
    subtitleKn:
      'ಮೂಡುಬಿದಿರೆ ಮತ್ತು ಮಂಗಳೂರಿನ ದೇವಾಲಯ ಹಾಗೂ ಬಸದಿಗಳ ದರ್ಶನ ವೇಳೆ, ಆಡಳಿತ ವ್ಯವಸ್ಥೆ, ಮಧ್ಯಾಹ್ನದ ಅನ್ನದಾನ / ಪ್ರಸಾದ ಮತ್ತು ಪೂಜಾ ವಿಧಿವಿಧಾನಗಳ ಸತ್ಯನಿಷ್ಠ ಮಾಹಿತಿ.',
    cards: [
      {
        labelEn: 'Opening & Pooja Timings',
        labelKn: 'ತೆರೆಯುವ ಮತ್ತು ಪೂಜಾ ವೇಳೆ',
        summaryEn: 'Most coastal Hindu temples follow morning and evening darshan shifts around noon Mahapooja.',
        summaryKn: 'ಕರಾವಳಿಯ ಬಹುತೇಕ ದೇವಾಲಯಗಳು ಮಧ್ಯಾಹ್ನ ಮಹಾಪೂಜೆಯ ಸುತ್ತ ಬೆಳಗ್ಗೆ ಮತ್ತು ಸಂಜೆ ದರ್ಶನ ವೇಳಾಪಟ್ಟಿ ಪಾಲಿಸುತ್ತವೆ.',
        pointsEn: [
          'All-day open: Kateel (5:30 AM – 9:30 PM; 10:30 PM Fri) & Bappanadu (5:30 AM – 9:00/9:30 PM).',
          'Split shifts: Kadri (6 AM–1 PM, 4–8:30 PM), Mangaladevi (6 AM–1 PM, 4–8:30 PM), Kudroli (6 AM–2 PM, 4:30–9 PM), Sharavu (6 AM–12:45 PM, 4:30–8:30 PM), Kudupu (6:30 AM–1 PM, 4:45–8 PM), Car Street Venkataramana (6 AM–1 PM, 6–8:30 PM).',
          'Moodbidri Basadis: Saavira Kambada & Guru Basadi generally open daytime (morning–evening), while smaller basadis like Badaga & Kallu Basadi open mainly 6:30 AM – 9:30 AM or on request via the Jain Matha desk.',
        ],
        pointsKn: [
          'ದಿನಪೂರ್ತಿ ತೆರೆದಿರುವವು: ಕಟೀಲು (ಬೆಳಗ್ಗೆ 5:30 – ರಾತ್ರಿ 9:30; ಶುಕ್ರವಾರ 10:30) ಮತ್ತು ಬಪ್ಪನಾಡು (ಬೆಳಗ್ಗೆ 5:30 – ರಾತ್ರಿ 9:00/9:30).',
          'ಎರಡು ಪಾಳಿ: ಕದ್ರಿ, ಮಂಗಳಾದೇವಿ (6–1, 4–8:30), ಕುದ್ರೋಳಿ (6–2, 4:30–9), ಶರವು (6–12:45, 4:30–8:30), ಕುಡುಪು (6:30–1, 4:45–8), ಕಾರ್ ಸ್ಟ್ರೀಟ್ ವೆಂಕಟರಮಣ (6–1, 6–8:30).',
          'ಬಸದಿಗಳು: ಸಾವಿರ ಕಂಬದ ಬಸದಿ ಮತ್ತು ಗುರು ಬಸದಿ ಹಗಲಿನಲ್ಲಿ ತೆರೆದಿರುತ್ತವೆ; ಬಡಗ ಮತ್ತು ಕಲ್ಲು ಬಸದಿಯಂತಹ ಚಿಕ್ಕ ಬಸದಿಗಳು ಬೆಳಗ್ಗೆ 6:30–9:30 ಅಥವಾ ಜೈನ ಮಠದ ಅನುಮತಿಯೊಂದಿಗೆ ತೆರೆಯುತ್ತವೆ.',
        ],
      },
      {
        labelEn: 'Administration & Governance',
        labelKn: 'ಆಡಳಿತ ಮತ್ತು ನಿರ್ವಹಣೆ',
        summaryEn: 'Shrines are governed either by Karnataka’s Endowment (Muzrai) Department, hereditary trusts, community committees, or the Moodbidri Jain Matha.',
        summaryKn: 'ದೇವಾಲಯಗಳು ರಾಜ್ಯ ಮುಜರಾಯಿ ಇಲಾಖೆ, ಅನುವಂಶಿಕ ಧರ್ಮದರ್ಶಿಗಳು, ಸಮುದಾಯ ಸಮಿತಿಗಳು ಅಥವಾ ಮೂಡುಬಿದಿರೆ ಜೈನ ಮಠದ ಆಡಳಿತದಲ್ಲಿವೆ.',
        pointsEn: [
          'Karnataka Endowment (Muzrai) + Trustees/Committees: Kateel, Kadri, Mangaladevi, Polali, Bappanadu, Someshwara (Ullal), Kavoor, Naravi.',
          'Hereditary / Community Trusts: Sharavu (hereditary archaka/trustee), Kudroli (Management Committee under Narayana Guru legacy), Car Street & Moodbidri Venkataramana (GSB Trustees under Sri Kashi Matha Samsthan), Urva Mariyamma (Mogaveera/local committee).',
          'Jain Basadis: All 18 Moodbidri Basadis are administered collectively by Shri Moodabidri Jain Matha headed by Swasthi Sri Charukeerthi Bhattaraka Swamiji.',
        ],
        pointsKn: [
          'ರಾಜ್ಯ ಮುಜರಾಯಿ ಇಲಾಖೆ ಮತ್ತು ಸಮಿತಿ: ಕಟೀಲು, ಕದ್ರಿ, ಮಂಗಳಾದೇವಿ, ಪೊಳಲಿ, ಬಪ್ಪನಾಡು, ಸೋಮೇಶ್ವರ, ಕಾವೂರು, ನಾರಾವಿ.',
          'ಅನುವಂಶಿಕ / ಸಮುದಾಯ ಟ್ರಸ್ಟ್: ಶರವು (ಅನುವಂಶಿಕ ಅರ್ಚಕ ಟ್ರಸ್ಟ್), ಕುದ್ರೋಳಿ (ನಾರಾಯಣ ಗುರು ಪರಂಪರೆಯ ಆಡಳಿತ ಸಮಿತಿ), ವೆಂಕಟರಮಣ ದೇವಸ್ಥಾನಗಳು (ಶ್ರೀ ಕಾಶಿ ಮಠ ಸಂಸ್ಥಾನ ಮತ್ತು GSB ಟ್ರಸ್ಟ್), ಉರ್ವ ಮಾರಿಯಮ್ಮ (ಸ್ಥಳೀಯ ಸಮಿತಿ).',
          'ಜೈನ ಬಸದಿಗಳು: ಮೂಡುಬಿದಿರೆಯ ಎಲ್ಲಾ 18 ಬಸದಿಗಳು ಸ್ವಸ್ತಿ ಶ್ರೀ ಚಾರುಕೀರ್ತಿ ಭಟ್ಟಾರಕ ಸ್ವಾಮೀಜಿಯವರ ಶ್ರೀ ಮೂಡುಬಿದಿರೆ ಜೈನ ಮಠದ ಆಡಳಿತಕ್ಕೆ ಸೇರಿವೆ.',
        ],
      },
      {
        labelEn: 'Prasada & Afternoon Annadana',
        labelKn: 'ಪ್ರಸಾದ ಮತ್ತು ಮಧ್ಯಾಹ್ನದ ಅನ್ನದಾನ',
        summaryEn: 'Truthful distinction between temples serving daily noon meals vs. daily Theertha-Prasada with special-day feasts.',
        summaryKn: 'ಪ್ರತಿದಿನ ಮಧ್ಯಾಹ್ನ ಭೋಜನ ನೀಡುವ ಕ್ಷೇತ್ರಗಳು ಹಾಗೂ ತೀರ್ಥ-ಪ್ರಸಾದ ಮತ್ತು ವಿಶೇಷ ದಿನದ ಅನ್ನಸಂತರ್ಪಣೆ ನೀಡುವ ಕ್ಷೇತ್ರಗಳ ಸ್ಪಷ್ಟ ಮಾಹಿತಿ.',
        pointsEn: [
          'Daily Afternoon Annadana (Free Lunch): Kateel (11:30 AM – 3:00 PM + morning Ganji 7:30–10 AM & dinner 7:30–10 PM), Polali (~12:30 PM Nitya Annadana after Mahapooja), Kudupu (daily afternoon vegetarian Annadana), Bappanadu (daily Theertha-Prasada; large Annadana especially on Fridays & Jatre).',
          'Weekly / Special-Day Annadana & Daily Prasada: Urva Mariyamma (Tuesdays, Fridays & festivals); Kadri, Mangaladevi, Kudroli, Sharavu & Car Street Venkataramana distribute daily Theertha-Prasada (Vibhuti/Kumkum/Payasa on seva) and organize Annadana on festivals or sponsored days.',
          'Moodbidri Jain Matha: Follows Chaturvidha Ahara-Dana offering pure vegetarian Bhojana Prasada served before sunset (confirm timing at the Matha pilgrim office).',
        ],
        pointsKn: [
          'ಪ್ರತಿದಿನ ಮಧ್ಯಾಹ್ನ ಅನ್ನದಾನ: ಕಟೀಲು (ಬೆಳಗ್ಗೆ ಗಂಜಿ 7:30–10, ಮಧ್ಯಾಹ್ನ 11:30–3:00, ರಾತ್ರಿ 7:30–10), ಪೊಳಲಿ (ಮಧ್ಯಾಹ್ನ ~12:30 ನಿತ್ಯ ಅನ್ನದಾನ), ಕುಡುಪು (ಮಧ್ಯಾಹ್ನ ಅನ್ನದಾನ), ಬಪ್ಪನಾಡು (ಪ್ರತಿದಿನ ತೀರ್ಥ-ಪ್ರಸಾದ ಹಾಗೂ ಶುಕ್ರವಾರ/ಜಾತ್ರೆಯಂದು ವಿಶೇಷ ಅನ್ನದಾನ).',
          'ವಿಶೇಷ ದಿನಗಳ ಅನ್ನದಾನ: ಉರ್ವ ಮಾರಿಯಮ್ಮ (ಮಂಗಳವಾರ, ಶುಕ್ರವಾರ ಮತ್ತು ಜಾತ್ರೆ); ಕದ್ರಿ, ಮಂಗಳಾದೇವಿ, ಕುದ್ರೋಳಿ, ಶರವು, ಕಾರ್ ಸ್ಟ್ರೀಟ್ ವೆಂಕಟರಮಣದಲ್ಲಿ ದೈನಂದಿನ ತೀರ್ಥ-ಪ್ರಸಾದ ಹಾಗೂ ಹಬ್ಬ/ಸೇವಾ ದಿನಗಳಲ್ಲಿ ಅನ್ನಸಂತರ್ಪಣೆ.',
          'ಮೂಡುಬಿದಿರೆ ಜೈನ ಮಠ: ಚತುರ್ವಿಧ ಆಹಾರದಾನ ಪರಂಪರೆಯಂತೆ ಸೂರ್ಯಾಸ್ತದ ಮುನ್ನ ಸಸ್ಯಾಹಾರಿ ಭೋಜನ ಪ್ರಸಾದ (ಮಠದ ಕಚೇರಿಯಲ್ಲಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ).',
        ],
      },
      {
        labelEn: 'How Worship Is Conducted',
        labelKn: 'ಪೂಜೆ ಮತ್ತು ಆರಾಧನಾ ವಿಧಾನ',
        summaryEn: 'Traditional Tantric/Agama Hindu rites and Digambara Jain Abhisheka rituals govern daily temple conduct.',
        summaryKn: 'ಸಾಂಪ್ರದಾಯಿಕ ತಂತ್ರಸಾರ/ಆಗಮ ವಿಧಿಗಳು ಮತ್ತು ದಿಗಂಬರ ಜೈನ ಅಭಿಷೇಕ ಕ್ರಮಗಳಲ್ಲಿ ದೈನಂದಿನ ಪೂಜೆ ನಡೆಯುತ್ತದೆ.',
        pointsEn: [
          'Hindu Temples: Daily cycle spans early-morning Usha Pooja / Abhisheka (Panchamrita, Rudrabhisheka, Elaneeru), noon Mahapooja (12:00–1:00 PM), evening Deeparadhane / Pradosha, and Ratri / Ranga Pooja (7:30–8:30 PM). Special offerings include Kudupu Ashlesha Bali (5:00–7:30 PM, 30-day advance booking, dhoti/shawl & fasting) and Kateel Aksharabhyasa & Yakshagana Seva.',
          'Jain Basadis: Priests appointed by the Jain Matha conduct morning Jinabhisheka, Ashtavidha Archana, and evening Mangalarati; inner sanctums are maintained in quiet reverence.',
          'Visitor Dress & Conduct: Remove footwear outside; wear modest attire (some sanctum sevas at Kateel, Kudupu & Car Street require men in dhoti/shawl without upper shirt).',
        ],
        pointsKn: [
          'ದೇವಾಲಯ ಪೂಜಾ ಕ್ರಮ: ಉಷಃಪೂಜೆ, ಪಂಚಾಮೃತ/ರುದ್ರಾಭಿಷೇಕ, ಮಧ್ಯಾಹ್ನ ಮಹಾಪೂಜೆ (12:00–1:00), ಸಂಜೆ ದೀಪಾರಾಧನೆ, ಪ್ರದೋಷ ಮತ್ತು ರಾತ್ರಿ/ರಂಗಪೂಜೆ (7:30–8:30). ಕುಡುಪುವಿನಲ್ಲಿ ಆಶ್ಲೇಷ ಬಲಿ (ಸಂಜೆ 5:00–7:30, 30 ದಿನ ಮುಂಗಡ ಕಾದಿರಿಸುವಿಕೆ) ಹಾಗೂ ಕಟೀಲಿನಲ್ಲಿ ಅಕ್ಷರಾಭ್ಯಾಸ ವಿಶೇಷ ಸೇವೆಗಳು.',
          'ಜೈನ ಬಸದಿ ವಿಧಿ: ಜೈನ ಮಠ ನೇಮಿಸಿದ ಅರ್ಚಕರಿಂದ ಬೆಳಗಿನ ಜಿನಾಭಿಷೇಕ, ಅಷ್ಟವಿಧಾರ್ಚನೆ ಮತ್ತು ಸಂಜೆ ಮಂಗಳಾರತಿ ನೆರವೇರುತ್ತದೆ.',
          'ಶಿಷ್ಟಾಚಾರ: ಹೊರಗೆ ಪಾದರಕ್ಷೆ ಬಿಡಿ; ಸಭ್ಯ ಉಡುಪು ಧರಿಸಿ (ಕಟೀಲು, ಕುಡುಪು, ಕಾರ್ ಸ್ಟ್ರೀಟ್‌ನ ಕೆಲ ಸೇವೆಗಳಿಗೆ ಪುರುಷರು ಶಲ್ಯ-ಧೋತಿ ಧರಿಸಬೇಕು).',
        ],
      },
    ],
  },
  monuments: {
    titleEn: 'Monuments, Forts, Churches, Mosques & Museums — Operational Facts',
    titleKn: 'ಸ್ಮಾರಕಗಳು, ಕೋಟೆಗಳು, ಚರ್ಚ್, ಮಸೀದಿ ಮತ್ತು ವಸ್ತುಸಂಗ್ರಹಾಲಯ — ಪ್ರಮುಖ ಮಾಹಿತಿ',
    subtitleEn:
      'Accurate visiting hours, entry charges, Monday closures, custodianship (ASI, Forest Dept, Diocese, Jamath, Royal Families), and conduct rules.',
    subtitleKn:
      'ಸಂದರ್ಶನ ವೇಳೆ, ಪ್ರವೇಶ ಶುಲ್ಕ, ಸೋಮವಾರ ರಜೆ, ಆಡಳಿತ ಸಂಸ್ಥೆಗಳು (ASI, ಅರಣ್ಯ ಇಲಾಖೆ, ಧರ್ಮಪ್ರಾಂತ್ಯ, ಜಮಾತ್, ಅರಸು ಕುಟುಂಬಗಳು) ಮತ್ತು ನಿಯಮಗಳ ನಿಖರ ವಿವರ.',
    cards: [
      {
        labelEn: 'Opening Hours & Closures',
        labelKn: 'ಸಂದರ್ಶನ ವೇಳೆ ಮತ್ತು ರಜಾ ದಿನಗಳು',
        summaryEn: 'Forts, museums, churches, and royal manors follow distinct schedules and seasonal gates.',
        summaryKn: 'ಕೋಟೆ, ಮ್ಯೂಸಿಯಂ, ಚರ್ಚ್ ಮತ್ತು ಅರಮನೆಗಳಿಗೆ ಪ್ರತ್ಯೇಕ ವೇಳಾಪಟ್ಟಿ ಮತ್ತು ಋತುಮಾನದ ನಿಯಮಗಳಿವೆ.',
        pointsEn: [
          'Museums (Closed Mondays): Srimanthi Bai Govt Museum (Tue–Sun 10 AM – 5:30 PM; ₹20 adult / ₹10–15 child) & Pilikula Guttu Heritage Village (10 AM – 5 PM; closed Mondays).',
          'Forts: Sultan Battery (daily ~6 AM – 7:30 PM, free entry); Jamalabad Fort trek (6 AM – 4/5 PM forest checkpost cutoff, ~₹40–50 entry fee; restricted during heavy June–Sept monsoon).',
          'Monoliths & Churches: Karkala Bahubali (8 AM – 6 PM, free), Venur Bahubali (6 AM – 6:30 PM, free), St Aloysius Chapel visitor hours (9/9:30 AM – 1 PM & 3 – 5:30 PM), Rosario & Milagres open daily respecting Mass hours.',
        ],
        pointsKn: [
          'ವಸ್ತುಸಂಗ್ರಹಾಲಯ (ಸೋಮವಾರ ರಜೆ): ಶ್ರೀಮಂತಿ ಬಾಯಿ ಮ್ಯೂಸಿಯಂ (ಮಂಗಳ–ಭಾನು 10–5:30; ₹20/₹10–15) ಮತ್ತು ಪಿಲಿಕುಳ ಗುತ್ತು ಮನೆ (10–5; ಸೋಮವಾರ ರಜೆ).',
          'ಕೋಟೆಗಳು: ಸುಲ್ತಾನ್ ಬತ್ತೇರಿ (ಬೆಳಗ್ಗೆ 6 – ಸಂಜೆ 7:30, ಉಚಿತ); ಜಮಾಲಾಬಾದ್ ಕೋಟೆ (ಬೆಳಗ್ಗೆ 6 – ಸಂಜೆ 4/5, ₹40–50 ಅರಣ್ಯ ಶುಲ್ಕ; ಜೂನ್–ಸೆಪ್ಟೆಂಬರ್ ಮಳೆಗಾಲದಲ್ಲಿ ನಿರ್ಬಂಧಿತ).',
          'ಚರ್ಚ್ ಮತ್ತು ಏಕಶಿಲೆಗಳು: ಕಾರ್ಕಳ ಬಾಹುಬಲಿ (8–6), ವೇಣೂರು ಬಾಹುಬಲಿ (6–6:30), ಸೇಂಟ್ ಅಲೋಶಿಯಸ್ ಚಾಪೆಲ್ ಸಂದರ್ಶನ (9/9:30–1 ಮತ್ತು 3–5:30).',
        ],
      },
      {
        labelEn: 'Custodianship & Worship / Conduct',
        labelKn: 'ಆಡಳಿತ ಮತ್ತು ಪೂಜೆ / ಸಂರಕ್ಷಣಾ ನಿಯಮ',
        summaryEn: 'Heritage places in this section include active sacred sites as well as ASI/Forest monuments and private royal homes.',
        summaryKn: 'ಈ ವಿಭಾಗದಲ್ಲಿ ಸಕ್ರಿಯ ಪ್ರಾರ್ಥನಾ ಸ್ಥಳಗಳು, ASI/ಅರಣ್ಯ ಸ್ಮಾರಕಗಳು ಮತ್ತು ಖಾಸಗಿ ಅರಸು ನಿವಾಸಗಳು ಸೇರಿವೆ.',
        pointsEn: [
          'Churches & Islamic Shrines: St Aloysius Chapel (Mangalore Jesuit Educational Society), Rosario & Milagres (Diocese of Mangalore; daily Konkani & Sunday English Masses), Zeenath Baksh Masjid (Jamath committee; 5 daily Salah & Friday Jumu’ah), Ullal Sayyid Madani Dargah (Seyyid Madani Committee; daily Ziyarat & Uroos community Niyaz/Annadana).',
          'Palaces & Bridges: Moodbidri Chowta Palace & Mulki Savantha Palace are private heritage dwellings of royal descendants—verify courtesy access locally; Panemangalore Old Bridge (1924) has vehicle load restrictions, open to pedestrians.',
          'Preservation Etiquette: Strictly zero flash photography inside St Aloysius Chapel (1899 mineral frescoes); carry water and sturdy shoes for Jamalabad’s ~1,876 granite steps.',
        ],
        pointsKn: [
          'ಚರ್ಚ್, ಮಸೀದಿ, ದರ್ಗಾ: ಸೇಂಟ್ ಅಲೋಶಿಯಸ್ (ಜೆಸ್ಯೂಟ್ ಸೊಸೈಟಿ), ರೊಸಾರಿಯೊ ಮತ್ತು ಮಿಲಾಗ್ರಿಸ್ (ಮಂಗಳೂರು ಧರ್ಮಪ್ರಾಂತ್ಯ), ಝೀನತ್ ಬಕ್ಷ್ ಮಸೀದಿ (ಜಮಾತ್ ಸಮಿತಿ), ಉಳ್ಳಾಲ ದರ್ಗಾ (ಸಯ್ಯದ್ ಮದನಿ ಸಮಿತಿ; ನಿಯಾಜ್/ಅನ್ನದಾನ ಸೇವೆ).',
          'ಅರಮನೆ ಮತ್ತು ಸೇತುವೆ: ಮೂಡುಬಿದಿರೆ ಚೌಟ ಅರಮನೆ ಮತ್ತು ಮುಲ್ಕಿ ಸಾವಂತ ಅರಮನೆಗಳು ಅರಸು ವಂಶಸ್ಥರ ಖಾಸಗಿ ಪರಂಪರೆ ನಿವಾಸಗಳು; ಪಾಣೆಮಂಗಳೂರು ಹಳೆಯ ಸೇತುವೆ ಮೇಲೆ ಭಾರೀ ವಾಹನಗಳಿಗೆ ನಿರ್ಬಂಧವಿದೆ.',
          'ನಿಯಮ: ಸೇಂಟ್ ಅಲೋಶಿಯಸ್ ಚಾಪೆಲ್ ಒಳಗೆ ಫ್ಲ್ಯಾಶ್ ಛಾಯಾಗ್ರಹಣ ಸಂಪೂರ್ಣ ನಿಷೇಧ; ಜಮಾಲಾಬಾದ್ 1,876 ಮೆಟ್ಟಿಲುಗಳಿಗೆ ಕುಡಿಯುವ ನೀರು ಕೊಂಡೊಯ್ಯಿರಿ.',
        ],
      },
    ],
  },
  natural: {
    titleEn: 'Natural Sites (Wells & Lakes) — Water Heritage, Governance & Etiquette',
    titleKn: 'ನೈಸರ್ಗಿಕ ತಾಣಗಳು (ಬಾವಿಗಳು ಮತ್ತು ಕೆರೆಗಳು) — ಜಲ ಪರಂಪರೆ, ಆಡಳಿತ ಮತ್ತು ನಿಯಮಗಳು',
    subtitleEn:
      'Factual management, ritual role, visiting hours, and ecological conservation rules for Mangaluru & Moodbidri’s sacred tanks and freshwater lakes.',
    subtitleKn:
      'ಮಂಗಳೂರು ಮತ್ತು ಮೂಡುಬಿದಿರೆಯ ಪವಿತ್ರ ಪುಷ್ಕರಣಿಗಳು, ಮೆಟ್ಟಿಲು ಬಾವಿಗಳು ಮತ್ತು ಸಿಹಿನೀರಿನ ಕೆರೆಗಳ ಆಡಳಿತ, ಧಾರ್ಮಿಕ ಪಾತ್ರ ಮತ್ತು ಸಂರಕ್ಷಣಾ ಮಾಹಿತಿ.',
    cards: [
      {
        labelEn: 'Governance & Water Stewardship',
        labelKn: 'ಆಡಳಿತ ಮತ್ತು ಜಲ ಸಂರಕ್ಷಣೆ',
        summaryEn: 'Temple pushkarinis are cared for by temple trusts while urban lakes are maintained by civic and development bodies.',
        summaryKn: 'ದೇವಾಲಯದ ಪುಷ್ಕರಣಿಗಳನ್ನು ದೇವಾಲಯ ಟ್ರಸ್ಟ್‌ಗಳು ಹಾಗೂ ನಗರ ಕೆರೆಗಳನ್ನು ಮಹಾನಗರ ಪಾಲಿಕೆ ಮತ್ತು ಅಭಿವೃದ್ಧಿ ಸಂಸ್ಥೆಗಳು ನಿರ್ವಹಿಸುತ್ತವೆ.',
        pointsEn: [
          'Temple Tanks & Stepped Wells: Kadri Saptateertha, Sharavu Shara-Tirtha, Car Street Pushkarini, Kavoor Kalyani & Karinja Gada Tirtha are managed by their respective temple trusts/Muzrai boards; Moodbidri Basadi wells are maintained under Sri Jain Matha.',
          'Freshwater Lakes: Gujjarakere & Kavoor Lake are conserved by Mangaluru City Corporation (MCC) / Smart City initiatives with walking tracks; Pilikula Lake is run by Pilikula Nisargadhama Society (closed Mondays); Kadalakere & Anekere are community-stewarded heritage basins.',
        ],
        pointsKn: [
          'ಪುಷ್ಕರಣಿ ಮತ್ತು ಬಾವಿಗಳು: ಕದ್ರಿ ಸಪ್ತತೀರ್ಥ, ಶರತೀರ್ಥ, ಕಾರ್ ಸ್ಟ್ರೀಟ್, ಕಾವೂರು ಕಲ್ಯಾಣಿ ಮತ್ತು ಕಾರಿಂಜ ಗದಾತೀರ್ಥಗಳು ಆಯಾ ದೇವಾಲಯ/ಮುಜರಾಯಿ ಆಡಳಿತದಲ್ಲಿವೆ; ಮೂಡುಬಿದಿರೆ ಬಾವಿಗಳು ಜೈನ ಮಠದ ವ್ಯಾಪ್ತಿಯಲ್ಲಿವೆ.',
          'ಸರೋವರಗಳು: ಗುಜ್ಜರಕೆರೆ ಮತ್ತು ಕಾವೂರು ಕೆರೆಗಳು ಮಂಗಳೂರು ಮಹಾನಗರ ಪಾಲಿಕೆ (MCC) ವ್ಯಾಪ್ತಿಯಲ್ಲಿವೆ; ಪಿಲಿಕುಳ ಕೆರೆ ಪಿಲಿಕುಳ ನಿಸರ್ಗಧಾಮ ಸೊಸೈಟಿ (ಸೋಮವಾರ ರಜೆ) ನಿರ್ವಹಣೆಯಲ್ಲಿದೆ.',
        ],
      },
      {
        labelEn: 'Ritual Role, Access & Safety',
        labelKn: 'ಧಾರ್ಮಿಕ ಪಾತ್ರ, ಸಮಯ ಮತ್ತು ಸುರಕ್ಷತೆ',
        summaryEn: 'Sacred tanks support temple rituals without soap or litter, while restored city lakes serve walkers and migratory birds.',
        summaryKn: 'ಪವಿತ್ರ ಕೊಳಗಳು ದೇವಾಲಯದ ಧಾರ್ಮಿಕ ವಿಧಿಗಳಿಗೆ ಮೀಸಲಾಗಿದ್ದರೆ, ನಗರದ ಕೆರೆಗಳು ನಡಿಗೆ ಮತ್ತು ಪಕ್ಷಿ ಸಂರಕ್ಷಣೆಗೆ ಆಧಾರವಾಗಿವೆ.',
        pointsEn: [
          'Ritual Use: Kadri Saptateertha supplies perennial spring water; Sharavu & Car Street tanks host Theppotsava / Okuli rites; Gujjarakere historically hosts Mangaladevi & Jeppu deity Jalaka; Anekere houses the 1545 CE island Padmavathi Jala Basadi (open 9 AM–12:30 PM & afternoon till 5:30 PM).',
          'Access & Safety: City lake tracks (Gujjarakere, Kavoor) are open free during morning and evening walk hours; Pilikula Lake boating operates daytime (9 AM–6 PM, Tue–Sun). Do not enter deep water or use soap/plastic near sacred wells.',
        ],
        pointsKn: [
          'ಧಾರ್ಮಿಕ ಪಾತ್ರ: ಕದ್ರಿ ಸಪ್ತತೀರ್ಥ ನೈಸರ್ಗಿಕ ಬುಗ್ಗೆ ಜಲ; ಶರವು ಮತ್ತು ಕಾರ್ ಸ್ಟ್ರೀಟ್ ಕೊಳಗಳಲ್ಲಿ ತೆಪ್ಪೋತ್ಸವ/ಓಕುಳಿ; ಗುಜ್ಜರಕೆರೆಯಲ್ಲಿ ದೇವರ ಜಳಕ ಪರಂಪರೆ; ಆನೆಕೆರೆಯಲ್ಲಿ 1545ರ ಜಲ ಬಸದಿ.',
          'ಸಮಯ ಮತ್ತು ಎಚ್ಚರಿಕೆ: ನಗರ ಕೆರೆ ನಡಿಗೆ ಪಥಗಳು ಬೆಳಗ್ಗೆ ಮತ್ತು ಸಂಜೆ ಉಚಿತ; ಪಿಲಿಕುಳ ದೋಣಿ ವಿಹಾರ ಹಗಲು 9–6 (ಸೋಮವಾರ ರಜೆ). ಪವಿತ್ರ ಕೊಳಗಳಲ್ಲಿ ಸಾಬೂನು, ಪ್ಲಾಸ್ಟಿಕ್ ಬಳಕೆ ನಿಷೇಧ.',
        ],
      },
    ],
  },
  gatherings: {
    titleEn: 'Cultural Gathering Spots — Public Access, Seasons & Event Operations',
    titleKn: 'ಸಾಂಸ್ಕೃತಿಕ ಸಮ್ಮಿಲನ ತಾಣಗಳು — ಸಾರ್ವಜನಿಕ ಪ್ರವೇಶ, ಋತುಮಾನ ಮತ್ತು ನಿರ್ವಹಣೆ',
    subtitleEn:
      'Verified schedules, municipal/committee administration, ferry & safety details, and how coastal fairs, Kambala races, and chariot festivals operate.',
    subtitleKn:
      'ಸಮಯ, ಪಾಲಿಕೆ/ಸಮಿತಿ ಆಡಳಿತ, ದೋಣಿ ಮತ್ತು ಸುರಕ್ಷತಾ ವಿವರಗಳು ಹಾಗೂ ಜಾತ್ರೆ, ಕಂಬಳ, ರಥೋತ್ಸವಗಳು ಹೇಗೆ ನಡೆಯುತ್ತವೆ ಎಂಬ ಸತ್ಯ ಮಾಹಿತಿ.',
    cards: [
      {
        labelEn: 'Administration & Daily Access',
        labelKn: 'ಆಡಳಿತ ಮತ್ತು ದೈನಂದಿನ ಪ್ರವೇಶ',
        summaryEn: 'Civic maidans, beaches, and festival streets remain free to the public with regulated festival and safety zones.',
        summaryKn: 'ಮೈದಾನಗಳು, ಕಡಲತೀರಗಳು ಮತ್ತು ರಥಬೀದಿಗಳು ಸಾರ್ವಜನಿಕರಿಗೆ ಉಚಿತವಾಗಿದ್ದು, ಸುರಕ್ಷತೆ ಮತ್ತು ಹಬ್ಬದ ನಿಯಮಗಳನ್ನು ಪಾಲಿಸಲಾಗುತ್ತದೆ.',
        pointsEn: [
          'Civic Grounds & Parks: Nehru Maidan (MCC + DKFA/KSCA sports coordination) & Swaraj Maidan Moodbidri are open daily; Kadri Park (MCC/Horticulture) opens ~5 AM–10 AM & 4 PM–8:30 PM (free walking entry; nominal ticket for evening Musical Fountain).',
          'Coastal Fairgrounds: Panambur (6 AM–8 PM) & Tannirbhavi (7 AM–7 PM) have stationed lifeguards; daytime Sultan Battery–Tannirbhavi passenger ferry costs ~₹15/person; Tannirbhavi Tree Park is maintained by Karnataka Forest Dept.',
        ],
        pointsKn: [
          'ಮೈದಾನ ಮತ್ತು ಉದ್ಯಾನ: ನೆಹರೂ ಮೈದಾನ (MCC) ಮತ್ತು ಮೂಡುಬಿದಿರೆ ಸ್ವರಾಜ್ ಮೈದಾನ ಪ್ರತಿದಿನ ತೆರೆದಿರುತ್ತವೆ; ಕದ್ರಿ ಪಾರ್ಕ್ ಬೆಳಗ್ಗೆ 5–10 ಮತ್ತು ಸಂಜೆ 4–8:30 (ಸಂಗೀತ ಕಾರಂಜಿಗೆ ಸಣ್ಣ ಶುಲ್ಕ).',
          'ಕಡಲತೀರಗಳು: ಪಣಂಬೂರು (ಬೆಳಗ್ಗೆ 6 – ರಾತ್ರಿ 8) ಮತ್ತು ತಣ್ಣೀರುಬಾವಿ (7 – 7) ಜೀವರಕ್ಷಕ ಸಿಬ್ಬಂದಿ ನಿಗಾದಲ್ಲಿವೆ; ಸುಲ್ತಾನ್ ಬತ್ತೇರಿ–ತಣ್ಣೀರುಬಾವಿ ದೋಣಿ ಶುಲ್ಕ ~₹15.',
        ],
      },
      {
        labelEn: 'How Major Gatherings Are Conducted',
        labelKn: 'ಪ್ರಮುಖ ಉತ್ಸವಗಳು ನಡೆಯುವ ವಿಧಾನ',
        summaryEn: 'From Kodiyal Teru wooden chariots to Polali Chendu and Miyar Kambala, each ground follows centuries-old civic-ritual order.',
        summaryKn: 'ಕೊಡಿಯಾಲ್ ತೇರು, ಪೊಳಲಿ ಚೆಂಡು ಮತ್ತು ಮಿಯಾರು ಕಂಬಳಗಳಂತಹ ಉತ್ಸವಗಳು ಪಾರಂಪರಿಕ ಸಮಿತಿಗಳ ನೇತೃತ್ವದಲ್ಲಿ ನಡೆಯುತ್ತವೆ.',
        pointsEn: [
          'Festival Streets & Fairgrounds: Car Street hosts Sri Venkataramana Temple’s 6-day Kodiyal Teru & Okuli (Jan–Feb); Polali Jatre fairground hosts a month-long annual festival culminating in 5 days of traditional Polali Chendu (March–April); Miyar Jodukere Kambala hosts scheduled winter day-night buffalo sprints (Dec–Feb).',
          'Coastal & Cultural Fests: Panambur & Kadri Park anchor Karavali Utsava, Kite Festivals & Flower Shows; Vidyagiri & Swaraj Maidan Moodbidri host Nudisiri & Virasat cultural congregations; Sasihithlu hosts coastal fishing village fairs & surfing festivals.',
        ],
        pointsKn: [
          'ಜಾತ್ರೆ ಮತ್ತು ಕಂಬಳ: ಕಾರ್ ಸ್ಟ್ರೀಟ್‌ನಲ್ಲಿ ಜನವರಿ–ಫೆಬ್ರವರಿ ಕೊಡಿಯಾಲ್ ತೇರು ಮತ್ತು ಓಕುಳಿ; ಪೊಳಲಿಯಲ್ಲಿ ಮಾರ್ಚ್–ಏಪ್ರಿಲ್ ಒಂದು ತಿಂಗಳ ಜಾತ್ರೆ ಮತ್ತು ಐದು ದಿನದ ಪೊಳಲಿ ಚೆಂಡು; ಮಿಯಾರಿನಲ್ಲಿ ಡಿಸೆಂಬರ್–ಫೆಬ್ರವರಿ ಲವ-ಕುಶ ಜೋಡುಕರೆ ಕಂಬಳ.',
          'ಕರಾವಳಿ ಉತ್ಸವ: ಪಣಂಬೂರು ಮತ್ತು ಕದ್ರಿ ಪಾರ್ಕ್‌ನಲ್ಲಿ ಕರಾವಳಿ ಉತ್ಸವ, ಗಾಳಿಪಟ ಮತ್ತು ಫಲಪುಷ್ಪ ಪ್ರದರ್ಶನ; ಸ್ವರಾಜ್ ಮೈದಾನದಲ್ಲಿ ನುಡಿಸಿರಿ–ವಿರಾಸತ್; ಸಸಿಹಿತ್ಲುವಿನಲ್ಲಿ ಕಡಲ ಉತ್ಸವ.',
        ],
      },
    ],
  },
};

export const PLACE_OPERATIONS_DATA: Record<string, PlaceOperationalRecord> = {
  'saavira-kambada-basadi': {
    en: {
      openingHours: '9:00 AM – 8:00 PM daily (morning rituals start earlier; verify sanctum intervals locally)',
      administration: 'Administered by Shri Moodabidri Jain Matha (Bhattaraka Matha) headed by Swasthi Sri Charukeerthi Pandithacharyavarya Swamiji; monument protected under ASI heritage norms.',
      dailySchedule: 'Morning Jinabhisheka & Ashtavidha Pooja (c. 7:00 AM – 9:30 AM), daytime public darshan through carved mandapas, evening Mangalarati (c. 6:30 PM – 7:30 PM).',
      worshipConduct: 'Digambara Jain priests appointed by the Jain Matha perform daily Abhisheka to the 8-ft bronze Chandraprabha idol, offer Ashtadravya, and light camphor/oil lamps; major prayers on Mahavir Jayanti, Das Lakshan & Laksha Deepotsava.',
      prasadaAndAnnadana: 'Sacred Gandhodaka / Tirtha is offered after rituals. Pure vegetarian Bhojana Prasada (Ahara-Dana, served before sunset) is arranged at the nearby Moodbidri Jain Matha Dharmashala—confirm availability at the Matha pilgrim office.',
      visitorFacilities: 'Free entry; shoe-keeping shelf outside gateway, Jain Matha guest house/dharmashala nearby, town parking along Basadi Road.',
    },
    kn: {
      openingHours: 'ಪ್ರತಿದಿನ ಬೆಳಗ್ಗೆ 9:00 – ರಾತ್ರಿ 8:00 (ಬೆಳಗಿನ ಅಭಿಷೇಕ ಬೇಗನೆ ಆರಂಭವಾಗುತ್ತದೆ; ಸ್ಥಳೀಯವಾಗಿ ಖಚಿತಪಡಿಸಿ)',
      administration: 'ಸ್ವಸ್ತಿ ಶ್ರೀ ಚಾರುಕೀರ್ತಿ ಭಟ್ಟಾರಕ ಪಟ್ಟಾಚಾರ್ಯವರ್ಯ ಸ್ವಾಮೀಜಿಯವರ ಶ್ರೀ ಮೂಡುಬಿದಿರೆ ಜೈನ ಮಠದಿಂದ ಆಡಳಿತ; ಭಾರತೀಯ ಪುರಾತತ್ವ ಇಲಾಖೆ (ASI) ಸಂರಕ್ಷಿತ ಸ್ಮಾರಕ.',
      dailySchedule: 'ಬೆಳಗ್ಗೆ ಜಿನಾಭಿಷೇಕ ಮತ್ತು ಅಷ್ಟವಿಧ ಪೂಜೆ (ಸು. 7:00–9:30), ಹಗಲಿನಲ್ಲಿ ಸಾರ್ವಜನಿಕ ಮಂಟಪ ದರ್ಶನ, ಸಂಜೆ ಮಂಗಳಾರತಿ (ಸು. 6:30–7:30).',
      worshipConduct: 'ಜೈನ ಮಠ ನೇಮಿಸಿದ ಅರ್ಚಕರು 8 ಅಡಿ ಕಂಚಿನ ಚಂದ್ರಪ್ರಭ ಸ್ವಾಮಿ ಮೂರ್ತಿಗೆ ನಿತ್ಯ ಅಭಿಷೇಕ, ಅಷ್ಟದ್ರವ್ಯ ಅರ್ಪಣೆ ಮತ್ತು ಮಂಗಳಾರತಿ ನೆರವೇರಿಸುತ್ತಾರೆ; ದಶಲಕ್ಷಣ ಪರ್ವ ಮತ್ತು ಲಕ್ಷ ದೀಪೋತ್ಸವದಂದು ವಿಶೇಷ ಪೂಜೆ.',
      prasadaAndAnnadana: 'ಪೂಜೆಯ ನಂತರ ಗಂಧೋದಕ ಪ್ರಸಾದ. ಸಮೀಪದ ಜೈನ ಮಠದ ಧರ್ಮಶಾಲೆಯಲ್ಲಿ ಸೂರ್ಯಾಸ್ತದ ಮುನ್ನ ಸಸ್ಯಾಹಾರಿ ಭೋಜನ ಪ್ರಸಾದ (ಆಹಾರ ದಾನ) ವ್ಯವಸ್ಥೆಯಿದ್ದು, ಮಠದ ಕಚೇರಿಯಲ್ಲಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ; ಹೊರಗೆ ಪಾದರಕ್ಷೆ ನಿಲ್ದಾಣ, ಸಮೀಪದಲ್ಲಿ ಜೈನ ಮಠದ ಧರ್ಮಶಾಲೆ ಮತ್ತು ವಾಹನ ನಿಲುಗಡೆ ಸೌಲಭ್ಯ.',
    },
  },
  'guru-basadi': {
    en: {
      openingHours: 'Daytime hours (approx. 7:00 AM – 6:00 PM; manuscript viewing requires prior Jain Matha permission)',
      administration: 'Directly managed and conserved by Shri Moodabidri Jain Matha (Bhattaraka Matha), custodian of the medieval Dhavala texts.',
      dailySchedule: 'Morning Abhisheka and Pooja to Tirthankara Parshvanatha (c. 7:00 AM – 9:30 AM), daytime courtyard access, evening Aarati.',
      worshipConduct: 'Conducted in traditional Digambara Jain ritual order before the 3.5-metre black stone Parshvanatha idol; special veneration and Shastra Pooja held for the palm-leaf Dhavala manuscripts on Shruta Panchami.',
      prasadaAndAnnadana: 'Gandhodaka/Tirtha given after puja; pilgrim meals (before sunset) available via the adjacent Moodbidri Jain Matha Bhojana Shala upon confirmation.',
      visitorFacilities: 'Free shrine entry; manuscript vault protected from flash light and touch; walking distance to Jain Matha office & dharmashala.',
    },
    kn: {
      openingHours: 'ಹಗಲಿನ ವೇಳೆ (ಸು. ಬೆಳಗ್ಗೆ 7:00 – ಸಂಜೆ 6:00; ತಾಳೆಗರಿ ಗ್ರಂಥ ದರ್ಶನಕ್ಕೆ ಜೈನ ಮಠದ ಅನುಮತಿ ಅಗತ್ಯ)',
      administration: 'ಪವಿತ್ರ ಧವಳ ಗ್ರಂಥಗಳ ಸಂರಕ್ಷಕರಾದ ಶ್ರೀ ಮೂಡುಬಿದಿರೆ ಜೈನ ಮಠದ ನೇರ ಆಡಳಿತ.',
      dailySchedule: 'ಬೆಳಗ್ಗೆ ಪಾರ್ಶ್ವನಾಥ ತೀರ್ಥಂಕರರಿಗೆ ಅಭಿಷೇಕ ಮತ್ತು ಪೂಜೆ (ಸು. 7:00–9:30), ಹಗಲು ಪ್ರಾಂಗಣ ದರ್ಶನ, ಸಂಜೆ ಆರತಿ.',
      worshipConduct: 'ಸುಮಾರು 3.5 ಮೀಟರ್ ಎತ್ತರದ ಕಪ್ಪು ಶಿಲೆಯ ಪಾರ್ಶ್ವನಾಥ ಸ್ವಾಮಿಗೆ ಸಾಂಪ್ರದಾಯಿಕ ದಿಗಂಬರ ಜೈನ ವಿಧಿಯಲ್ಲಿ ನಿತ್ಯ ಪೂಜೆ; ಶ್ರುತ ಪಂಚಮಿಯಂದು ತಾಳೆಗರಿ ಶಾಸ್ತ್ರ ಪೂಜೆ.',
      prasadaAndAnnadana: 'ಪೂಜೆಯ ನಂತರ ಗಂಧೋದಕ ಪ್ರಸಾದ; ಯಾತ್ರಿಕರಿಗೆ ಸೂರ್ಯಾಸ್ತದ ಮುನ್ನ ಮಠದ ಭೋಜನಶಾಲೆಯಲ್ಲಿ ಭೋಜನ ವ್ಯವಸ್ಥೆ ಲಭ್ಯ (ಕಚೇರಿಯಲ್ಲಿ ವಿಚಾರಿಸಿ).',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ; ಗ್ರಂಥ ಭಂಡಾರಕ್ಕೆ ಕಟ್ಟುನಿಟ್ಟಿನ ಸಂರಕ್ಷಣಾ ನಿಯಮ; ಸಮೀಪದಲ್ಲೇ ಜೈನ ಮಠ ಕಚೇರಿ ಮತ್ತು ಧರ್ಮಶಾಲೆ.',
    },
  },
  'badaga-basadi': {
    en: {
      openingHours: 'Morning rituals approx. 6:30 AM – 9:30 AM (confirm daytime caretaker opening at Moodbidri Jain Matha)',
      administration: 'Maintained under the collective administration of Shri Moodabidri Jain Matha and local Jain Pet shrine caretakers.',
      dailySchedule: 'Early-morning sanctum cleaning, Chandranatha Swamy Abhisheka and Nitya Pooja (6:30 AM – 9:00 AM); inner sanctum often closes mid-day.',
      worshipConduct: 'Quiet morning Digambara Jain worship performed by designated priests before the white marble idol of Tirthankara Chandranatha.',
      prasadaAndAnnadana: 'Sacred Gandhodaka distributed during morning worship; pilgrim meals are served centrally at the Moodbidri Jain Matha complex.',
      visitorFacilities: 'Free entry; calm shaded courtyard; best visited between 7:00 AM and 9:00 AM alongside Guru Basadi.',
    },
    kn: {
      openingHours: 'ಬೆಳಗಿನ ಪೂಜಾ ವೇಳೆ ಸು. 6:30 – 9:30 (ಹಗಲು ದರ್ಶನಕ್ಕೆ ಜೈನ ಮಠದಲ್ಲಿ ವಿಚಾರಿಸಿ)',
      administration: 'ಶ್ರೀ ಮೂಡುಬಿದಿರೆ ಜೈನ ಮಠ ಮತ್ತು ಸ್ಥಳೀಯ ಜೈನ ಪೇಟೆ ಪಾರುಪತ್ತೇಗಾರರ ನಿರ್ವಹಣೆ.',
      dailySchedule: 'ಮುಂಜಾನೆ 6:30 – 9:00 ಚಂದ್ರಪ್ರಭ ಸ್ವಾಮಿ ಅಭಿಷೇಕ ಮತ್ತು ನಿತ್ಯ ಪೂಜೆ; ನಂತರ ಮಧ್ಯಾಹ್ನ ಗರ್ಭಗುಡಿ ಮುಚ್ಚಿರುತ್ತದೆ.',
      worshipConduct: 'ಬಿಳಿ ಅಮೃತಶಿಲೆಯ ಚಂದ್ರಪ್ರಭ ತೀರ್ಥಂಕರರಿಗೆ ನಿಗದಿತ ಅರ್ಚಕರಿಂದ ಶಾಂತ ದಿಗಂಬರ ಜೈನ ಪೂಜೆ.',
      prasadaAndAnnadana: 'ಬೆಳಗಿನ ಪೂಜೆಯ ನಂತರ ಗಂಧೋದಕ ಪ್ರಸಾದ; ಯಾತ್ರಿಕರ ಭೋಜನ ವ್ಯವಸ್ಥೆ ಮೂಡುಬಿದಿರೆ ಜೈನ ಮಠದಲ್ಲಿದೆ.',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ; ಶಾಂತ ಪ್ರಾಂಗಣ; ಬೆಳಗ್ಗೆ 7:00–9:00 ರೊಳಗೆ ಭೇಟಿ ನೀಡುವುದು ಉತ್ತಮ.',
    },
  },
  'mangaladevi-temple': {
    en: {
      openingHours: '6:00 AM – 1:00 PM (main darshan 6:00–9:30 AM & 11:00 AM–1:00 PM) and 4:00 PM – 8:30 PM (until 9:00 PM on Fridays)',
      administration: 'Administered under the Karnataka Hindu Religious Institutions & Charitable Endowments (Muzrai) Department framework alongside an Executive Committee.',
      dailySchedule: 'Morning Pooja (6:00 AM), Uchchaika / Noon Mahapooja (c. 1:00 PM), Evening Deeparadhane & Night Pooja (c. 8:30 PM; 9:00 PM Fridays). Note: Karpura Arathi is paused 9 AM–1 PM & 6–8:30 PM.',
      worshipConduct: 'Traditional Shakta–Karavali Tantric worship of Goddess Mangaladevi (Sri Shakti). Popular sevas include Kumkumarchana, Ashtottara, Panchamritabhisheka, Swayamvara Parvathi Pooja (evening), and Navaratri Durga Homa & Chandika Yaga.',
      prasadaAndAnnadana: 'Daily Theertha, Kumkuma & flower prasada are given after poojas; special offerings like Halupayasa & Thrimadhura Neivedya are obtained via seva receipts. Annadana is supported through temple counter donations and served widely during Navaratri & festival days (confirm daily lunch at office).',
      visitorFacilities: 'Footwear counter outside main gate, seva ticket & inquiry office (0824-2415476), drinking water, street parking.',
    },
    kn: {
      openingHours: 'ಬೆಳಗ್ಗೆ 6:00 – ಮಧ್ಯಾಹ್ನ 1:00 ಮತ್ತು ಸಂಜೆ 4:00 – ರಾತ್ರಿ 8:30 (ಶುಕ್ರವಾರ ರಾತ್ರಿ 9:00 ರವರೆಗೆ)',
      administration: 'ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಧಾರ್ಮಿಕ ದತ್ತಿ (ಮುಜರಾಯಿ) ಇಲಾಖೆ ನಿಯಮಾವಳಿ ಹಾಗೂ ಆಡಳಿತ ಸಮಿತಿಯಿಂದ ನಿರ್ವಹಣೆ.',
      dailySchedule: 'ಪ್ರಾತಃಕಾಲ ಪೂಜೆ (6:00), ಉಚ್ಚಯ/ಮಹಾಪೂಜೆ (ಸು. 1:00), ಸಂಜೆ ದೀಪಾರಾಧನೆ ಮತ್ತು ರಾತ್ರಿ ಪೂಜೆ (8:30; ಶುಕ್ರವಾರ 9:00).',
      worshipConduct: 'ಸಾಂಪ್ರದಾಯಿಕ ಶಾಕ್ತ–ಕರಾವಳಿ ತಂತ್ರ ವಿಧಾನದಲ್ಲಿ ಮಂಗಳಾದೇವಿ ಪೂಜೆ; ಕುಂಕುಮಾರ್ಚನೆ, ಅಷ್ಟೋತ್ತರ, ಪಂಚಾಮೃತಾಭಿಷೇಕ, ಸ್ವಯಂವರ ಪಾರ್ವತಿ ಪೂಜೆ, ದುರ್ಗಾ ಹೋಮ ಮತ್ತು ನವರಾತ್ರಿ ಚಂಡಿಕಾ ಯಾಗ ವಿಶೇಷ ಸೇವೆಗಳು.',
      prasadaAndAnnadana: 'ದೈನಂದಿನ ಪೂಜೆಯ ಬಳಿಕ ತೀರ್ಥ, ಕುಂಕುಮ ಪ್ರಸಾದ; ಸೇವಾ ರಸೀದಿ ಮೂಲಕ ಹಾಲುಪಾಯಸ ಮತ್ತು ತ್ರಿಮಧುರ ನೈವೇದ್ಯ ಲಭ್ಯ. ನವರಾತ್ರಿ ಹಾಗೂ ವಿಶೇಷ ದಿನಗಳಲ್ಲಿ ಅನ್ನದಾನ (ದೈನಂದಿನ ಭೋಜನಕ್ಕೆ ಕಚೇರಿಯಲ್ಲಿ ವಿಚಾರಿಸಿ).',
      visitorFacilities: 'ಪಾದರಕ್ಷೆ ಕೌಂಟರ್, ಸೇವಾ ಕಚೇರಿ (0824-2415476), ಕುಡಿಯುವ ನೀರು ಮತ್ತು ಹೊರ ಆವರಣದಲ್ಲಿ ವಾಹನ ನಿಲುಗಡೆ.',
    },
  },
  'kadri-manjunatha-temple': {
    en: {
      openingHours: '5:30 / 6:00 AM – 1:00 PM and 4:00 PM – 8:00 / 8:30 PM daily',
      administration: 'Managed by the Karnataka Hindu Religious Institutions & Charitable Endowments (Muzrai) Department alongside an appointed Executive Officer & Committee.',
      dailySchedule: 'Rudrabhisheka slots (7:30 AM, 11:30 AM, 7:30 PM), Panchamrita Abhisheka (10:30 AM), Noon Mahapooja (12:00 PM), Halu Payasa offering (12:00 PM; book before 10:30 AM), Evening Karthika / Huvina Pooja (7:30 PM).',
      worshipConduct: 'Shaiva–Nath Siddha coastal worship led by Tantri-guided priests. Devotees offer Rudrabhisheka, Panchamrita, Mruthyunjaya & Navagraha Homas, and bathe or sprinkle sacred water from the Kashi Bhageerathi Saptateertha springs behind the shrine.',
      prasadaAndAnnadana: 'Daily Vibhuti, Theertha & Kumkum prasada after poojas; pre-booked Halu Payasa (sweet milk payasa) distributed at noon. Community Santharpane / Annadana takes place on major festivals (Shivaratri, Makara Sankranti) and sponsored Shata Rudrabhisheka days—check temple office for regular noon meals.',
      visitorFacilities: 'Seva booking counter, shoe stand, sacred Saptateertha bathing tanks behind temple, nearby Jogimutt & parking plaza.',
    },
    kn: {
      openingHours: 'ಬೆಳಗ್ಗೆ 5:30/6:00 – ಮಧ್ಯಾಹ್ನ 1:00 ಮತ್ತು ಸಂಜೆ 4:00 – ರಾತ್ರಿ 8:00/8:30',
      administration: 'ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಮುಜರಾಯಿ ಇಲಾಖೆ ಮತ್ತು ನೇಮಕಗೊಂಡ ಕಾರ್ಯನಿರ್ವಹಣಾಧಿಕಾರಿ ಹಾಗೂ ಆಡಳಿತ ಸಮಿತಿ.',
      dailySchedule: 'ರುದ್ರಾಭಿಷೇಕ (7:30, 11:30, ರಾತ್ರಿ 7:30), ಪಂಚಾಮೃತ ಅಭಿಷೇಕ (10:30), ಮಧ್ಯಾಹ್ನ ಮಹಾಪೂಜೆ ಮತ್ತು ಹಾಲು ಪಾಯಸ (12:00), ಸಂಜೆ ಹೂವಿನ/ಕಾರ್ತಿಕ ಪೂಜೆ (7:30).',
      worshipConduct: 'ಶೈವ ಮತ್ತು ನಾಥ ಸಿದ್ಧ ಪರಂಪರೆಯ ಪೂಜೆ; ರುದ್ರಾಭಿಷೇಕ, ಮೃತ್ಯುಂಜಯ ಹೋಮ, ನವಗ್ರಹ ಶಾಂತಿ ಹಾಗೂ ದೇವಸ್ಥಾನದ ಹಿಂಭಾಗದ ಸಪ್ತತೀರ್ಥ ಬುಗ್ಗೆ ಕೊಳಗಳ ತೀರ್ಥಸ್ನಾನ.',
      prasadaAndAnnadana: 'ದೈನಂದಿನ ವಿಭೂತಿ, ತೀರ್ಥ-ಪ್ರಸಾದ ಹಾಗೂ ಮುಂಗಡ ಸೇವೆಯ ಹಾಲು ಪಾಯಸ ವಿತರಣೆ; ಮಹಾ ಶಿವರಾತ್ರಿ, ಸಂಕ್ರಾಂತಿ ಮತ್ತು ಪ್ರಾಯೋಜಿತ ದಿನಗಳಲ್ಲಿ ಅನ್ನಸಂತರ್ಪಣೆ (ದೈನಂದಿನ ಭೋಜನದ ವೇಳೆಗೆ ಕಚೇರಿಯಲ್ಲಿ ವಿಚಾರಿಸಿ).',
      visitorFacilities: 'ಸೇವಾ ಕೌಂಟರ್, ಪಾದರಕ್ಷೆ ನಿಲ್ದಾಣ, ಸಪ್ತತೀರ್ಥ ಕೊಳಗಳು, ವಾಹನ ನಿಲುಗಡೆ ಮತ್ತು ಸಮೀಪದ ಜೋಗಿಮಠ.',
    },
  },
  'st-aloysius-chapel': {
    en: {
      openingHours: 'Visitor viewing: 9:00 / 9:30 AM – 1:00 PM & 3:00 PM – 5:30 PM; daily morning Masses earlier',
      administration: 'Administered by the Mangalore Jesuit Educational Society (St Aloysius Institutions) headed by the Rector.',
      dailySchedule: 'Weekday Masses (Mon–Sat): 6:45 AM & 8:15 AM; Sunday Masses: 6:30 AM & 8:00 AM; heritage mural viewing open to all faiths during daytime visitor windows.',
      worshipConduct: 'Roman Catholic Eucharistic liturgy and quiet contemplation under Br. Antonio Moscheni’s 1899–1900 ceiling frescoes; visitors enter silently during non-Mass hours.',
      prasadaAndAnnadana: 'Not applicable (Christian Jesuit Chapel; no temple-style prasada or daily public dining).',
      visitorFacilities: 'Visitor desk, modest entry guidelines, strict zero-flash policy to protect frescoes, adjacent college museum & Tagore Park.',
    },
    kn: {
      openingHours: 'ಸಾರ್ವಜನಿಕ ವೀಕ್ಷಣೆ: ಬೆಳಗ್ಗೆ 9:00/9:30 – ಮಧ್ಯಾಹ್ನ 1:00 ಮತ್ತು 3:00 – ಸಂಜೆ 5:30',
      administration: 'ಮಂಗಳೂರು ಜೆಸ್ಯೂಟ್ ಎಜುಕೇಷನಲ್ ಸೊಸೈಟಿ (ಸೇಂಟ್ ಅಲೋಶಿಯಸ್ ಸಂಸ್ಥೆಗಳ ರೆಕ್ಟರ್) ಆಡಳಿತ.',
      dailySchedule: 'ವಾರದ ದಿನಗಳ ಪೂಜೆ (Mass): ಬೆಳಗ್ಗೆ 6:45 ಮತ್ತು 8:15; ಭಾನುವಾರ: 6:30 ಮತ್ತು 8:00. ಹಗಲು ವೇಳೆಯಲ್ಲಿ ಎಲ್ಲಾ ಪ್ರವಾಸಿಗರಿಗೆ ಮುಕ್ತ ವೀಕ್ಷಣೆ.',
      worshipConduct: 'ಕ್ಯಾಥೊಲಿಕ್ ಪ್ರಾರ್ಥನಾ ವಿಧಿ (Mass) ಮತ್ತು ಶಾಂತ ಧ್ಯಾನ; ಪ್ರವಾಸಿ ವೇಳೆಯಲ್ಲಿ ಬ್ರದರ್ ಮೊಸ್ಕೆನಿಯವರ 1899–1900ರ ಭಿತ್ತಿಚಿತ್ರ ವೀಕ್ಷಣೆ.',
      visitorFacilities: 'ಮಾಹಿತಿ ಕೇಂದ್ರ, ಶಾಂತಿ ಮತ್ತು ಫ್ಲ್ಯಾಶ್ ಛಾಯಾಗ್ರಹಣ ನಿಷೇಧ ನಿಯಮ, ಸಮೀಪದ ಮ್ಯೂಸಿಯಂ ಮತ್ತು ಟ್ಯಾಗೋರ್ ಉದ್ಯಾನ.',
    },
  },
  'sultan-battery': {
    en: {
      openingHours: 'Daily 6:00 AM – 7:30 PM (best visited sunrise to sunset)',
      administration: 'Protected archaeological monument under Archaeological Survey of India (ASI) / Karnataka State heritage & Mangaluru civic tourism maintenance.',
      dailySchedule: 'Open-air stone watchtower accessible continuously during daylight; nearby Boloor–Tannirbhavi passenger ferry runs daytime hours.',
      worshipConduct: 'Historical defense monument (not an active worship site); preserves 1784 CE Tipu Sultan coastal cannon ramparts and underground magazine chamber.',
      visitorFacilities: 'Free monument entry; adjacent boat jetty (~₹15 ferry to Tannirbhavi Beach), waterfront seating, sunset promenade, street parking.',
    },
    kn: {
      openingHours: 'ಪ್ರತಿದಿನ ಬೆಳಗ್ಗೆ 6:00 – ಸಂಜೆ 7:30 (ಸೂರ್ಯೋದಯದಿಂದ ಸೂರ್ಯಾಸ್ತದವರೆಗೆ ಉತ್ತಮ)',
      administration: 'ಭಾರತೀಯ ಪುರಾತತ್ವ ಇಲಾಖೆ (ASI) / ಪ್ರವಾಸೋದ್ಯಮ ಮತ್ತು ಸ್ಥಳೀಯ ನಾಗರಿಕ ಆಡಳಿತ ನಿರ್ವಹಣೆ.',
      dailySchedule: 'ಹಗಲಿನ ವೇಳೆ ಮುಕ್ತ ಪ್ರವೇಶ; ಪಕ್ಕದ ಬೋಳೂರು ಜೆಟ್ಟಿಯಿಂದ ತಣ್ಣೀರುಬಾವಿಗೆ ಹಗಲು ದೋಣಿ ಸೇವೆ.',
      worshipConduct: 'ಐತಿಹಾಸಿಕ ಸೈನಿಕ ಕಾವಲು ಗೋಪುರ (ಧಾರ್ಮಿಕ ಪೂಜಾ ಸ್ಥಳವಲ್ಲ); 1784ರ ಜಂಬಿಟ್ಟಿಗೆ ಫಿರಂಗಿ ತಡೆಗೋಡೆ ಮತ್ತು ಭೂಗತ ಸಂಗ್ರಹಣಾ ಕೊಠಡಿ ವೀಕ್ಷಣೆ.',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ; ತಣ್ಣೀರುಬಾವಿಗೆ ದೋಣಿ ಜೆಟ್ಟಿ (~₹15 ಶುಲ್ಕ), ನದಿ ತೀರದ ನಡಿಗೆ ಪಥ ಮತ್ತು ವಾಹನ ನಿಲುಗಡೆ.',
    },
  },
  'rosario-cathedral': {
    en: {
      openingHours: 'Open daily approx. 6:00 AM – 7:00 PM; quiet entry outside liturgical Mass times',
      administration: 'Mother cathedral of the Roman Catholic Diocese of Mangalore, administered by Diocesan Clergy and Cathedral Parish Priest.',
      dailySchedule: 'Weekday Masses (Mon–Fri): 6:30 AM & 5:30 PM (Konkani); Saturdays: 6:30 AM & 5:00 PM (Konkani); Sunday multi-liturgy schedule starting early morning (~6:00 AM–8:30 AM & evening).',
      worshipConduct: 'Catholic Holy Mass in Konkani and English, Eucharistic adoration, Rosary devotions, and solemn celebrations for Monti Fest (Sept 8) & Our Lady of the Rosary Feast.',
      prasadaAndAnnadana: 'Community hospitality and sweets/novem shares occur on special parish feasts such as Monti Fest (no daily temple-style annadana).',
      visitorFacilities: 'Cathedral courtyard parking, parish office, heritage dome view overlooking Bunder quarter.',
    },
    kn: {
      openingHours: 'ಪ್ರತಿದಿನ ಬೆಳಗ್ಗೆ ~6:00 – ಸಂಜೆ 7:00 (ಪ್ರಾರ್ಥನಾ ಸಮಯವನ್ನು ಗೌರವಿಸಿ)',
      administration: 'ಮಂಗಳೂರು ರೋಮನ್ ಕ್ಯಾಥೊಲಿಕ್ ಧರ್ಮಪ್ರಾಂತ್ಯ (ಬಂದರು ಮಾತೃ ಕೆಥೆಡ್ರಲ್ ಧರ್ಮಗುರುಗಳ ಆಡಳಿತ).',
      dailySchedule: 'ಸೋಮ–ಶುಕ್ರ ಪೂಜೆ: ಬೆಳಗ್ಗೆ 6:30 ಮತ್ತು ಸಂಜೆ 5:30 (ಕೊಂಕಣಿ); ಶನಿವಾರ: 6:30 ಮತ್ತು ಸಂಜೆ 5:00; ಭಾನುವಾರ ಬೆಳಗ್ಗೆ ಮತ್ತು ಸಂಜೆ ವಿಶೇಷ ಪೂಜೆಗಳು.',
      worshipConduct: 'ಕೊಂಕಣಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಪವಿತ್ರ ಬಲಿಪೂಜೆ (Mass), ಜಪಮಾಲೆ ಪ್ರಾರ್ಥನೆ ಹಾಗೂ ಮೊಂತಿ ಫೆಸ್ಟ್ (ಸೆ. 8) ಮತ್ತು ರೊಸಾರಿಯೊ ಹಬ್ಬದ ವಿಶೇಷ ಆರಾಧನೆ.',
      visitorFacilities: 'ಪ್ರಾಂಗಣದಲ್ಲಿ ವಾಹನ ನಿಲುಗಡೆ, ಪ್ಯಾರಿಷ್ ಕಚೇರಿ ಮತ್ತು ಬಂದರು ಪಾರಂಪರಿಕ ಪ್ರದೇಶಕ್ಕೆ ಸಮೀಪದಲ್ಲಿದೆ.',
    },
  },
  'zeenath-baksh-masjid': {
    en: {
      openingHours: 'Daily Fajr (~5:00 AM) to Isha (~9:00 PM); respectful cultural visitors welcome outside mandatory Jamath prayer hours',
      administration: 'Administered by the Central Zeenath Baksh Jumma Masjid Managing Jamath Committee under Karnataka State Waqf oversight.',
      dailySchedule: 'Five daily congregational Salah prayers (Fajr, Dhuhr, Asr, Maghrib, Isha) and large Friday Jumu’ah afternoon congregation.',
      worshipConduct: 'Traditional Sunni Islamic five-time prayers, Qur’an recitation, and Friday sermon (Khutbah) conducted inside the historic carved teakwood prayer hall; visitors observe modest attire and remove shoes.',
      prasadaAndAnnadana: 'Functions as a congregational mosque rather than a daily dining shrine; Ramadan Iftar meals and periodic community charity drives are organized by the Jamath.',
      visitorFacilities: 'Wudu (ablution) courtyard tank, shoe rack, Bunder heritage bazaar steps away.',
    },
    kn: {
      openingHours: 'ಪ್ರತಿದಿನ ಫಜರ್ (~5:00 AM) ನಿಂದ ಇಶಾ (~9:00 PM) ವರೆಗೆ (ನಮಾಜ್ ಹೊರತುಪಡಿಸಿ ಇತರ ವೇಳೆಯಲ್ಲಿ ಭೇಟಿ ಸೂಕ್ತ)',
      administration: 'ಕೇಂದ್ರ ಝೀನತ್ ಬಕ್ಷ್ ಜುಮ್ಮಾ ಮಸೀದಿ ಆಡಳಿತ ಜಮಾತ್ ಸಮಿತಿ (ವಕ್ಫ್ ಮಂಡಳಿ ವ್ಯಾಪ್ತಿ).',
      dailySchedule: 'ದೈನಂದಿನ ಐದು ಹೊತ್ತಿನ ನಮಾಜ್ (ಫಜರ್, ಜುಹರ್, ಅಸರ್, ಮಗ್ರಿಬ್, ಇಶಾ) ಮತ್ತು ಶುಕ್ರವಾರ ಮಧ್ಯಾಹ್ನ ಜುಮ್ಮಾ ಪ್ರಾರ್ಥನೆ.',
      worshipConduct: 'ಕೆತ್ತನೆಯ ತೇಗದ ಮರದ ಪ್ರಾರ್ಥನಾ ಸಭಾಂಗಣದಲ್ಲಿ ಐದು ಹೊತ್ತಿನ ನಮಾಜ್, ಕುರಾನ್ ಪಠಣ ಮತ್ತು ಶುಕ್ರವಾರದ ಖುತ್ಬಾ ಪ್ರವಚನ; ಪ್ರವೇಶಕ್ಕೂ ಮುನ್ನ ಪಾದರಕ್ಷೆ ಬಿಟ್ಟು ಸಭ್ಯ ಉಡುಪು ಧರಿಸಬೇಕು.',
      prasadaAndAnnadana: 'ಸಾಮೂಹಿಕ ಪ್ರಾರ್ಥನಾ ಮಸೀದಿ; ರಂಜಾನ್ ಇಫ್ತಾರ್ ಮತ್ತು ಹಬ್ಬಗಳಂದು ಜಮಾತ್ ವತಿಯಿಂದ ಅನ್ನದಾನ/ದಾನ ಕಾರ್ಯಕ್ರಮಗಳು ನಡೆಯುತ್ತವೆ.',
      visitorFacilities: 'ವಝು (ಶುದ್ಧೀಕರಣ) ಕೊಳ, ಪಾದರಕ್ಷೆ ನಿಲ್ದಾಣ ಮತ್ತು ಬಂದರು ವಾಣಿಜ್ಯ ಪ್ರದೇಶ.',
    },
  },
  'old-bunder-port': {
    en: {
      openingHours: 'Public waterfront lanes & Ansari Road quays open 6:00 AM – 7:00 PM; active cargo wharf berths restricted to port pass holders',
      administration: 'Port operations overseen by Karnataka Maritime Board / Old Mangalore Port Directorate & Harbour Customs.',
      dailySchedule: 'Morning fish & coastal dhow cargo unloading (6:00 AM – 10:30 AM), daytime wholesale spice & tile godown trade.',
      worshipConduct: 'Active historic maritime port (non-religious commercial wharf); wooden pattemar/mechanized sailing vessels still load timber, groceries, and tiles for Lakshadweep & coastal ports.',
      visitorFacilities: 'Public street viewpoints along Bunder Quay; nearby Bunder bazaar, Rosario Cathedral & Zeenath Baksh Masjid.',
    },
    kn: {
      openingHours: 'ಸಾರ್ವಜನಿಕ ಬಂದರು ರಸ್ತೆಗಳು ಬೆಳಗ್ಗೆ 6:00 – ಸಂಜೆ 7:00 (ಸರಕು ಡಾಕ್ ಒಳಭಾಗಕ್ಕೆ ಪರವಾನಗಿ ಅಗತ್ಯ)',
      administration: 'ಕರ್ನಾಟಕ ಮ್ಯಾರಿಟೈಮ್ ಬೋರ್ಡ್ / ಹಳೆಯ ಮಂಗಳೂರು ಬಂದರು ನಿರ್ದೇಶನಾಲಯ ಮತ್ತು ಕಸ್ಟಮ್ಸ್ ಆಡಳಿತ.',
      dailySchedule: 'ಮುಂಜಾನೆ 6:00 – 10:30 ಮೀನು ಮತ್ತು ಹಡಗು ಸರಕು ಇಳಿಸುವ ಚಟುವಟಿಕೆ; ಹಗಲಿನಲ್ಲಿ ಮಸಾಲೆ ಹಾಗೂ ಹಂಚು ಗೋದಾಮು ವಹಿವಾಟು.',
      worshipConduct: 'ಜೀವಂತ ಕಡಲ ವಾಣಿಜ್ಯ ಬಂದರು (ಪೂಜಾ ತಾಣವಲ್ಲ); ಲಕ್ಷದ್ವೀಪ ಮತ್ತು ಕರಾವಳಿ ತೀರಗಳಿಗೆ ಸಾಗುವ ಮರದ ಸರಕು ನೌಕೆಗಳನ್ನು ವೀಕ್ಷಿಸಬಹುದು.',
      visitorFacilities: 'ಸಾರ್ವಜನಿಕ ರಸ್ತೆ ವೀಕ್ಷಣಾ ತಾಣಗಳು; ಸಮೀಪದಲ್ಲೇ ರೊಸಾರಿಯೊ ಕೆಥೆಡ್ರಲ್ ಮತ್ತು ಝೀನತ್ ಬಕ್ಷ್ ಮಸೀದಿ.',
    },
  },
  'kudroli-temple': {
    en: {
      openingHours: '6:00 AM – 2:00 PM and 4:30 PM – 9:00 PM daily (afternoon break 2:00–4:30 PM)',
      administration: 'Managed by the Shree Gokarnanatheshwara Kshetra Management & Development Committee following Sri Narayana Guru’s 1912 founding constitution.',
      dailySchedule: 'Morning Poojas: 11:30 AM (Narayana Guru Pooja), 11:55 AM (Ganapathi), 12:15 PM (Gokarnanatha Mahapooja); Evening Poojas: 7:00 PM (Narayana Guru), 7:55 PM (Ganapathi), 8:15 PM (Gokarnanatha).',
      worshipConduct: 'Inclusive Vedic–Shaiva worship open to all communities without caste distinction; features shrines for Lord Gokarnanatha, Narayana Guru, Ganapathi, Annapoorneshwari, Bhairava, and Navagraha. Grand Sharada idols consecrated during Mangaluru Dasara.',
      prasadaAndAnnadana: 'Standard pooja prasada is distributed daily; grand Anna Santharpana (community meals) are held during Mangaluru Dasara, Maha Shivaratri, and sponsored Annadana days—check temple counter for daily meal timings.',
      visitorFacilities: 'Large paved courtyard, seva booking office, shoe stand, marriage/cultural halls, wheelchair-friendly ramp access, parking.',
    },
    kn: {
      openingHours: 'ಬೆಳಗ್ಗೆ 6:00 – ಮಧ್ಯಾಹ್ನ 2:00 ಮತ್ತು ಸಂಜೆ 4:30 – ರಾತ್ರಿ 9:00 (ಮಧ್ಯಾಹ್ನ 2:00–4:30 ವಿರಾಮ)',
      administration: 'ಶ್ರೀ ನಾರಾಯಣ ಗುರುಗಳ 1912ರ ಪರಂಪರೆಯಂತೆ ಶ್ರೀ ಗೋಕರ್ಣನಾಥೇಶ್ವರ ಕ್ಷೇತ್ರ ಆಡಳಿತ ಮತ್ತು ಅಭಿವೃದ್ಧಿ ಸಮಿತಿ.',
      dailySchedule: 'ಬೆಳಗ್ಗೆ 11:30 ನಾರಾಯಣ ಗುರು ಪೂಜೆ, 11:55 ಗಣಪತಿ ಪೂಜೆ, 12:15 ಗೋಕರ್ಣನಾಥ ಮಹಾಪೂಜೆ; ಸಂಜೆ 7:00, 7:55 ಮತ್ತು 8:15 ಕ್ಕೆ ರಾತ್ರಿ ಪೂಜೆಗಳು.',
      worshipConduct: 'ಜಾತಿ-ಮತ ಭೇದವಿಲ್ಲದೆ ಎಲ್ಲರಿಗೂ ಮುಕ್ತವಾದ ಶೈವ ಮತ್ತು ನಾರಾಯಣ ಗುರು ಆರಾಧನೆ; ಮಂಗಳೂರು ದಸರಾದಲ್ಲಿ ಶಾರದಾ ಮಾತೆಯ ಭವ್ಯ ಪ್ರತಿಷ್ಠಾಪನೆ ಮತ್ತು ಶೋಭಾಯಾತ್ರೆ.',
      prasadaAndAnnadana: 'ದೈನಂದಿನ ಪೂಜಾ ಪ್ರಸಾದ ವಿತರಣೆ; ಮಂಗಳೂರು ದಸರಾ, ಶಿವರಾತ್ರಿ ಮತ್ತು ಪ್ರಾಯೋಜಿತ ದಿನಗಳಲ್ಲಿ ಬೃಹತ್ ಅನ್ನಸಂತರ್ಪಣೆ ನಡೆಯುತ್ತದೆ (ದೈನಂದಿನ ಭೋಜನಕ್ಕೆ ಕಚೇರಿಯಲ್ಲಿ ವಿಚಾರಿಸಿ).',
      visitorFacilities: 'ವಿಶಾಲ ಪ್ರಾಂಗಣ, ಸೇವಾ ಕೌಂಟರ್, ಪಾದರಕ್ಷೆ ನಿಲ್ದಾಣ, ಗಾಲಿಕುರ್ಚಿ ಪ್ರವೇಶ, ಸಭಾಂಗಣಗಳು ಮತ್ತು ವಾಹನ ನಿಲುಗಡೆ.',
    },
  },
  'srimanthi-bai-museum': {
    en: {
      openingHours: 'Tuesday to Sunday: 10:00 AM – 5:30 PM (Closed on Mondays & Government holidays)',
      administration: 'Administered by the Department of Archaeology, Museums and Heritage, Government of Karnataka.',
      dailySchedule: 'Continuous museum gallery access 10:00 AM – 5:30 PM (Tue–Sun). Entry fee: approx. ₹20 adults, ₹10–15 children.',
      worshipConduct: 'Public educational museum (non-worship); showcases Alupa/Hoysala sculptures, carved wooden Bhoota figures, old coins, palm-leaf manuscripts & colonial artefacts.',
      visitorFacilities: 'Ticket counter, landscaped garden hill, gallery labels in Kannada & English, parking on Bejai Museum Road.',
    },
    kn: {
      openingHours: 'ಮಂಗಳವಾರದಿಂದ ಭಾನುವಾರ ಬೆಳಗ್ಗೆ 10:00 – ಸಂಜೆ 5:30 (ಸೋಮವಾರ ಮತ್ತು ಸರ್ಕಾರಿ ರಜಾದಿನಗಳಲ್ಲಿ ಬಂದ್)',
      administration: 'ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಪುರಾತತ್ವ, ಸಂಗ್ರಹಾಲಯಗಳು ಮತ್ತು ಪರಂಪರೆ ಇಲಾಖೆ ಆಡಳಿತ.',
      dailySchedule: 'ಪ್ರತಿದಿನ (ಸೋಮವಾರ ಹೊರತುಪಡಿಸಿ) ಬೆಳಗ್ಗೆ 10:00 – ಸಂಜೆ 5:30; ಪ್ರವೇಶ ಶುಲ್ಕ ಸು. ₹20 ವಯಸ್ಕರಿಗೆ, ₹10–15 ಮಕ್ಕಳಿಗೆ.',
      worshipConduct: 'ಸಾರ್ವಜನಿಕ ಐತಿಹಾಸಿಕ ಸಂಗ್ರಹಾಲಯ; ಆಳುಪ–ಹೊಯ್ಸಳ ಶಿಲ್ಪಗಳು, ಭೂತದ ಮರದ ಪ್ರತಿಮೆಗಳು, ಹಳೆಯ ನಾಣ್ಯಗಳು ಮತ್ತು ತಾಳೆಗರಿ ಹಸ್ತಪ್ರತಿಗಳ ಪ್ರದರ್ಶನ.',
      visitorFacilities: 'ಟಿಕೆಟ್ ಕೌಂಟರ್, ಉದ್ಯಾನವನ, ಕನ್ನಡ–ಇಂಗ್ಲಿಷ್ ಮಾಹಿತಿ ಫಲಕಗಳು ಮತ್ತು ವಾಹನ ನಿಲುಗಡೆ.',
    },
  },
  'milagres-church': {
    en: {
      openingHours: 'Open daily approx. 6:00 AM – 6:00 PM',
      administration: 'Administered by the Roman Catholic Diocese of Mangalore through the Milagres Parish Priest, Assistant Priests, and Parish Pastoral Council.',
      dailySchedule: 'Weekday Masses: 6:00 AM, 7:00 AM & 6:00 PM (mostly Konkani); Saturday evening Mass ~4:00/5:00 PM; Sunday Masses: 7:00 AM (Konkani), 8:15 AM (English), 9:30 AM (Children/Liturgy), 5:00 PM (Konkani).',
      worshipConduct: 'Roman Catholic Eucharistic liturgy, Our Lady of Miracles novenas, and annual parish feast traditions rooted since 1680 CE.',
      prasadaAndAnnadana: 'Annual parish feast hospitality and Monti Fest community sharing (no daily temple-style annadana).',
      visitorFacilities: 'Central Hampankatta parish compound, parking inside gate, adjacent school & civic square.',
    },
    kn: {
      openingHours: 'ಪ್ರತಿದಿನ ಬೆಳಗ್ಗೆ ~6:00 – ಸಂಜೆ 6:00',
      administration: 'ಮಂಗಳೂರು ಕ್ಯಾಥೊಲಿಕ್ ಧರ್ಮಪ್ರಾಂತ್ಯ (ಮಿಲಾಗ್ರಿಸ್ ಪ್ಯಾರಿಷ್ ಧರ್ಮಗುರುಗಳು ಮತ್ತು ಪ್ಯಾರಿಷ್ ಸಮಿತಿ).',
      dailySchedule: 'ವಾರದ ದಿನಗಳ ಪೂಜೆ: 6:00 AM, 7:00 AM, 6:00 PM (ಕೊಂಕಣಿ); ಭಾನುವಾರ: 7:00 AM (ಕೊಂಕಣಿ), 8:15 AM (ಇಂಗ್ಲಿಷ್), 9:30 AM, 5:00 PM (ಕೊಂಕಣಿ).',
      worshipConduct: 'ರೋಮನ್ ಕ್ಯಾಥೊಲಿಕ್ ಪವಿತ್ರ ಬಲಿಪೂಜೆ, ಪವಾಡ ಮಾತೆಯ ನೊವೆನಾ ಮತ್ತು 1680ರಿಂದ ನಡೆದುಬಂದ ಪ್ಯಾರಿಷ್ ಪ್ರಾರ್ಥನಾ ಪರಂಪರೆ.',
      visitorFacilities: 'ಹಂಪನಕಟ್ಟೆ ಕೇಂದ್ರ ಸ್ಥಳ, ಪ್ರಾಂಗಣದೊಳಗೆ ವಾಹನ ನಿಲುಗಡೆ.',
    },
  },
  'ullal-abbakka-heritage': {
    en: {
      openingHours: 'Open public coastal precinct accessible 24 hours (best visited 6:30 AM – 6:30 PM)',
      administration: 'Maintained under Ullal City Municipal Council & Karnataka Tourism heritage commemoration frameworks.',
      dailySchedule: 'Daytime coastal viewpoints and Veer Rani Abbakka Utsava seasonal commemorations.',
      worshipConduct: 'Civic & maritime historical precinct celebrating 16th-century Queen Abbakka Chowta; adjacent Someshwara Temple maintains active Shaiva worship.',
      visitorFacilities: 'Coastal access roads, Someshwara beach cliff viewpoints, nearby Ullal Bus Stand (1.5 km).',
    },
    kn: {
      openingHours: 'ಸಾರ್ವಜನಿಕ ಕರಾವಳಿ ಪ್ರದೇಶ ದಿನಪೂರ್ತಿ ತೆರೆದಿರುತ್ತದೆ (ಬೆಳಗ್ಗೆ 6:30 – ಸಂಜೆ 6:30 ಉತ್ತಮ)',
      administration: 'ಉಳ್ಳಾಲ ನಗರಸಭೆ ಮತ್ತು ಕರ್ನಾಟಕ ಪ್ರವಾಸೋದ್ಯಮ ಪರಂಪರೆ ಸ್ಮಾರಕ ನಿರ್ವಹಣೆ.',
      dailySchedule: 'ಹಗಲು ಕರಾವಳಿ ವೀಕ್ಷಣೆ ಮತ್ತು ವಾರ್ಷಿಕ ವೀರ ರಾಣಿ ಅಬ್ಬಕ್ಕ ಉತ್ಸವ ಕಾರ್ಯಕ್ರಮಗಳು.',
      worshipConduct: '16ನೇ ಶತಮಾನದ ರಾಣಿ ಅಬ್ಬಕ್ಕ ಚೌಟರ ಐತಿಹಾಸಿಕ ಪರಂಪರೆ ಪ್ರದೇಶ; ಪಕ್ಕದ ಸೋಮೇಶ್ವರ ದೇವಸ್ಥಾನದಲ್ಲಿ ನಿತ್ಯ ಶೈವ ಪೂಜೆ ನಡೆಯುತ್ತದೆ.',
      visitorFacilities: 'ಕರಾವಳಿ ರಸ್ತೆ ಸಂಪರ್ಕ, ಸಮೀಪದ ಸೋಮೇಶ್ವರ ಕಡಲತೀರ ಮತ್ತು ಉಳ್ಳಾಲ ಬಸ್ ನಿಲ್ದಾಣ.',
    },
  },
  'chowta-palace-moodbidri': {
    en: {
      openingHours: 'Daytime courtesy access approx. 9:00 AM – 5:30 PM (parts remain inhabited private residence; verify local entry)',
      administration: 'Privately owned, preserved, and administered by the descendants of the Chauta Royal Family of Moodbidri.',
      dailySchedule: 'Outer facade visible anytime; inner carved wooden Chavadi hall viewing subject to royal family custodian permission.',
      worshipConduct: 'Historic royal dwelling & traditional court hall housing hereditary household shrines; preserves famous Navanari Kunjara & Pancha Nari Turaga timber pillar carvings.',
      visitorFacilities: 'Located in residential Moodbidri town lanes, walking distance from Saavira Kambada Basadi.',
    },
    kn: {
      openingHours: 'ಹಗಲಿನ ವೇಳೆ ಸು. 9:00 – 5:30 (ಖಾಸಗಿ ಅರಸು ನಿವಾಸವಾಗಿದ್ದು ಒಳಾಂಗಣ ವೀಕ್ಷಣೆಗೆ ಅನುಮತಿ ಅಗತ್ಯ)',
      administration: 'ಮೂಡುಬಿದಿರೆಯ ಚೌಟ ಅರಸು ಕುಟುಂಬದ ವಂಶಸ್ಥರ ಖಾಸಗಿ ಒಡೆತನ ಮತ್ತು ನಿರ್ವಹಣೆ.',
      dailySchedule: 'ಹೊರ ಆವರಣ ವೀಕ್ಷಣೆ ಸಾಧ್ಯ; ಒಳಗಿನ ಕೆತ್ತನೆ ಮರದ ಚಾವಡಿ ದರ್ಶನಕ್ಕೆ ಕುಟುಂಬದ ಅನುಮತಿ ಬೇಕಾಗುತ್ತದೆ.',
      worshipConduct: 'ಐತಿಹಾಸಿಕ ಅರಸು ನಿವಾಸ ಮತ್ತು ಮನೆತನದ ದೈವ/ದೇವರ ಸಾಂಪ್ರದಾಯಿಕ ಪೂಜಾ ಮಂಟಪ; ನವನಾರಿ ಕುಂಜರ ಮತ್ತು ಪಂಚನಾರಿ ತುರಗ ಮರದ ಕಂಬಗಳಿಗೆ ಪ್ರಸಿದ್ಧ.',
      visitorFacilities: 'ಸಾವಿರ ಕಂಬದ ಬಸದಿಯಿಂದ ಕಾಲ್ನಡಿಗೆ ದೂರದಲ್ಲಿದೆ.',
    },
  },
  'venkataramana-temple-moodbidri': {
    en: {
      openingHours: 'Morning ~6:00 AM – 1:00 PM & Evening ~6:00 PM – 8:30/9:00 PM (verify daily intervals locally)',
      administration: 'Administered by a local Board of Trustees / Managing Committee of the Moodbidri–Alangar Gowda Saraswat Brahmin (GSB) community following Sri Kashi Matha Samsthan traditions.',
      dailySchedule: 'Morning Panchamrita/Nitya Pooja, Noon Mahapooja (~12:30 PM), Evening Deeparadhane & Ratri Pooja (~8:30 PM).',
      worshipConduct: 'Madhva–Vaishnavite Vedic worship of Lord Venkataramana and adjacent Sri Gowri Temple; annual Rathotsava chariot procession and Bhajans.',
      prasadaAndAnnadana: 'Daily Tirtha-Prasada distributed after noon & evening poojas; community Santharpane / Annadana organized on festivals, Ekadashi & sponsored one-day sevas.',
      visitorFacilities: 'Footwear stand at entrance, bazaar parking along Moodbidri Car Street, adjacent Gowri Temple courtyard.',
    },
    kn: {
      openingHours: 'ಬೆಳಗ್ಗೆ ಸು. 6:00 – ಮಧ್ಯಾಹ್ನ 1:00 ಮತ್ತು ಸಂಜೆ 6:00 – ರಾತ್ರಿ 8:30/9:00',
      administration: 'ಶ್ರೀ ಕಾಶಿ ಮಠ ಸಂಸ್ಥಾನ ಪರಂಪರೆಯ ಮೂಡುಬಿದಿರೆ–ಅಲಂಗಾರು GSB ಸಮುದಾಯದ ಟ್ರಸ್ಟಿಗಳ ಆಡಳಿತ ಮಂಡಳಿ.',
      dailySchedule: 'ಬೆಳಗಿನ ನಿತ್ಯ ಪೂಜೆ, ಮಧ್ಯಾಹ್ನ ಮಹಾಪೂಜೆ (ಸು. 12:30), ಸಂಜೆ ದೀಪಾರಾಧನೆ ಮತ್ತು ರಾತ್ರಿ ಪೂಜೆ (ಸು. 8:30).',
      worshipConduct: 'ಮಾಧ್ವ–ವೈಷ್ಣವ ವಿಧಿಯಲ್ಲಿ ಶ್ರೀ ವೆಂಕಟರಮಣ ಮತ್ತು ಪಕ್ಕದ ಗೌರಿ ದೇವರ ಆರಾಧನೆ; ವಾರ್ಷಿಕ ರಥೋತ್ಸವ ಮತ್ತು ಭಜನೆಗಳು.',
      prasadaAndAnnadana: 'ದೈನಂದಿನ ಪೂಜೆಯ ನಂತರ ತೀರ್ಥ-ಪ್ರಸಾದ; ಹಬ್ಬಗಳು, ಏಕಾದಶಿ ಮತ್ತು ಪ್ರಾಯೋಜಿತ ಸೇವಾ ದಿನಗಳಲ್ಲಿ ಅನ್ನಸಂತರ್ಪಣೆ.',
      visitorFacilities: 'ಪಾದರಕ್ಷೆ ನಿಲ್ದಾಣ, ರಥಬೀದಿಯಲ್ಲಿ ವಾಹನ ನಿಲುಗಡೆ ಸೌಲಭ್ಯ.',
    },
  },
  'kadalakere-kambala-moodbidri': {
    en: {
      openingHours: 'Lakeside trail open daily 6:00 AM – 6:30 PM; Kambala race nights run during scheduled winter weekends',
      administration: 'Conserved under Moodbidri Town Municipality & local Koti-Chennaya Jodukere Kambala Samiti committees.',
      dailySchedule: 'Year-round morning/evening lakeside walking; 24-hour buffalo racing & folk fair during the annual winter Moodbidri Kambala weekend.',
      worshipConduct: 'Agrarian water basin paired with traditional Kambala ceremonial blessings—processions arrive from Guttu manors accompanied by Kombu & Dholu folk music.',
      visitorFacilities: 'Free public access; lakeside walkway, spectator embankments during Kambala season, parking along Kadalakere Road.',
    },
    kn: {
      openingHours: 'ಕೆರೆ ನಡಿಗೆ ಪಥ ಪ್ರತಿದಿನ ಬೆಳಗ್ಗೆ 6:00 – ಸಂಜೆ 6:30; ಚಳಿಗಾಲದ ನಿಗದಿತ ದಿನಾಂಕಗಳಲ್ಲಿ ಹಗಲು-ರಾತ್ರಿ ಕಂಬಳ ಸ್ಪರ್ಧೆ',
      administration: 'ಮೂಡುಬಿದಿರೆ ಪುರಸಭೆ ಮತ್ತು ಸ್ಥಳೀಯ ಕೋಟಿ–ಚೆನ್ನಯ ಜೋಡುಕರೆ ಕಂಬಳ ಸಮಿತಿ.',
      dailySchedule: 'ವರ್ಷಪೂರ್ತಿ ಬೆಳಗ್ಗೆ ಮತ್ತು ಸಂಜೆ ನಡಿಗೆ; ಚಳಿಗಾಲದ ವಾರ್ಷಿಕ ಕಂಬಳದಂದು 24 ಗಂಟೆಗಳ ಕೋಣಗಳ ಓಟ ಮತ್ತು ಜಾತ್ರೆ.',
      worshipConduct: 'ಕೃಷಿ ಜಲಸಂಗ್ರಹ ಕೆರೆ ಮತ್ತು ಪಾರಂಪರಿಕ ಕಂಬಳ ಆಚರಣೆ; ಗುತ್ತು ಮನೆಗಳಿಂದ ಕೊಂಬು–ಡೋಲು ವಾದ್ಯದೊಂದಿಗೆ ಕೋಣಗಳ ಮೆರವಣಿಗೆ.',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ; ಕೆರೆ ನಡಿಗೆ ಪಥ, ಕಂಬಳ ಪ್ರೇಕ್ಷಕರ ಗ್ಯಾಲರಿ ಮತ್ತು ವಾಹನ ನಿಲುಗಡೆ.',
    },
  },
  'sharavu-mahaganapathi-temple': {
    en: {
      openingHours: '6:00 AM – 12:30 / 12:45 PM and 4:30 PM – 8:30 PM daily',
      administration: 'Hereditary administration and archaka trusteeship descending from the Kekunnaya family, currently led by Managing Trustee & Hereditary Archaka S. Raghavendra Shastry (official portal: sharavu.org).',
      dailySchedule: 'Morning Mahaganapathi Abhisheka & Pooja, Noon Mahapooja (~12:15 PM), Afternoon closure (12:45–4:30 PM), Evening Deeparadhane & Ratri Pooja (7:30–8:30 PM).',
      worshipConduct: 'Vedic Ganapathi Tantric worship; famed for Ganahoma, Appa / Panchakajjaya sevas, Sankashti Chaturthi, Ganesh Chaturthi & annual Car Festival.',
      prasadaAndAnnadana: 'Daily Panchakajjaya, Vibhuti & Kumkuma prasada distributed after poojas. Structured daily noon Annadana is limited—special Annadana feasts are arranged during major festivals and Sankashti/Rathotsava days (confirm at temple office: 0824-2440328).',
      visitorFacilities: 'Shoe counter, seva booking counter & online portal (sharavu.org), adjacent Shara-Tirtha stepped tank, Hampankatta transit hub.',
    },
    kn: {
      openingHours: 'ಬೆಳಗ್ಗೆ 6:00 – ಮಧ್ಯಾಹ್ನ 12:30/12:45 ಮತ್ತು ಸಂಜೆ 4:30 – ರಾತ್ರಿ 8:30',
      administration: 'ಅನುವಂಶಿಕ ಅರ್ಚಕ ಮತ್ತು ಧರ್ಮದರ್ಶಿ ಪರಂಪರೆಯ ಆಡಳಿತ (ಮ್ಯಾನೇಜಿಂಗ್ ಟ್ರಸ್ಟಿ ಶ್ರೀ ಎಸ್. ರಾಘವೇಂದ್ರ ಶಾಸ್ತ್ರಿ; sharavu.org).',
      dailySchedule: 'ಬೆಳಗ್ಗೆ ಮಹಾಗಣಪತಿ ಅಭಿಷೇಕ ಮತ್ತು ಪೂಜೆ, ಮಧ್ಯಾಹ್ನ ಮಹಾಪೂಜೆ (ಸು. 12:15), ಮಧ್ಯಾಹ್ನ ವಿರಾಮ (12:45–4:30), ಸಂಜೆ ದೀಪಾರಾಧನೆ ಮತ್ತು ರಾತ್ರಿ ಪೂಜೆ.',
      worshipConduct: 'ವೈದಿಕ ಗಣಪತಿ ತಂತ್ರ ಪೂಜಾ ವಿಧಿ; ಗಣಹೋಮ, ಅಪ್ಪ–ಪಂಚಕಜ್ಜಾಯ ಸೇವೆ, ಸಂಕಷ್ಟಹರ ಚತುರ್ಥಿ ಮತ್ತು ವಾರ್ಷಿಕ ರಥೋತ್ಸವ ಪ್ರಮುಖ ಆಚರಣೆಗಳು.',
      prasadaAndAnnadana: 'ನಿತ್ಯ ಪಂಚಕಜ್ಜಾಯ, ವಿಭೂತಿ ಮತ್ತು ಕುಂಕುಮ ಪ್ರಸಾದ ವಿತರಣೆ; ಪ್ರತಿದಿನ ಮಧ್ಯಾಹ್ನ ನಿಯಮಿತ ಅನ್ನದಾನ ಸೀಮಿತವಾಗಿದ್ದು ಹಬ್ಬ ಮತ್ತು ರಥೋತ್ಸವದಂದು ವಿಶೇಷ ಅನ್ನದಾನ ನಡೆಯುತ್ತದೆ (ಕಚೇರಿ: 0824-2440328).',
      visitorFacilities: 'ಪಾದರಕ್ಷೆ ನಿಲ್ದಾಣ, ಸೇವಾ ಕೌಂಟರ್, ಪಕ್ಕದ ಶರತೀರ್ಥ ಕೊಳ ಮತ್ತು ಹಂಪನಕಟ್ಟೆ ಬಸ್ ಸಂಪರ್ಕ.',
    },
  },
  'someshwara-temple-ullal': {
    en: {
      openingHours: '6:00 AM – 1:00 PM and 5:00 PM – 8:00 PM daily (open overnight during Maha Shivaratri & annual Jatre)',
      administration: 'Governed under the Karnataka Hindu Religious Institutions & Charitable Endowments (Muzrai) Department.',
      dailySchedule: 'Morning Shiva Pooja & Rudrabhisheka, Noon Mahapooja (~12:00 PM), Afternoon closure (1:00–5:00 PM), Evening Pooja (5:00–8:00 PM).',
      worshipConduct: 'Ancient coastal Shaiva worship atop Rudra Shila headland; also revered as a Rudrapada Kshetra where ancestral rites (Pitrakarya) are performed with prior priest coordination.',
      prasadaAndAnnadana: 'Daily Theertha-Prasada distributed after morning and noon poojas; Annadana/Santharpane takes place during annual Jatre and Shivaratri festivals (no large-scale daily free lunch structure).',
      visitorFacilities: 'Hilltop stone courtyard, shoe rack, coastal scenic parapet overlooking Someshwara beach rocks.',
    },
    kn: {
      openingHours: 'ಬೆಳಗ್ಗೆ 6:00 – ಮಧ್ಯಾಹ್ನ 1:00 ಮತ್ತು ಸಂಜೆ 5:00 – ರಾತ್ರಿ 8:00 (ಶಿವರಾತ್ರಿ ಮತ್ತು ಜಾತ್ರೆಯಂದು ರಾತ್ರಿಪೂರ್ತಿ ತೆರೆದಿರುತ್ತದೆ)',
      administration: 'ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಧಾರ್ಮಿಕ ದತ್ತಿ (ಮುಜರಾಯಿ) ಇಲಾಖೆ ಆಡಳಿತ.',
      dailySchedule: 'ಬೆಳಗ್ಗೆ ರುದ್ರಾಭಿಷೇಕ ಮತ್ತು ಪೂಜೆ, ಮಧ್ಯಾಹ್ನ ಮಹಾಪೂಜೆ (ಸು. 12:00), ಮಧ್ಯಾಹ್ನ ವಿರಾಮ (1:00–5:00), ಸಂಜೆ ಪೂಜೆ (5:00–8:00).',
      worshipConduct: 'ರುದ್ರ ಶಿಲಾ ಬಂಡೆಯ ಮೇಲಿನ ಪ್ರಾಚೀನ ಶಿವ ಆರಾಧನೆ; ಪಿತೃಕಾರ್ಯ/ತಿಲಹೋಮ ಸೇವೆಗಳಿಗೆ ರುದ್ರಪಾದ ಕ್ಷೇತ್ರವಾಗಿ ಪ್ರಸಿದ್ಧ.',
      prasadaAndAnnadana: 'ದೈನಂದಿನ ಪೂಜೆಯ ಬಳಿಕ ತೀರ್ಥ-ಪ್ರಸಾದ; ವಾರ್ಷಿಕ ಜಾತ್ರೆ ಮತ್ತು ಮಹಾಶಿವರಾತ್ರಿಯಂದು ಅನ್ನಸಂತರ್ಪಣೆ.',
      visitorFacilities: 'ಪಾದರಕ್ಷೆ ನಿಲ್ದಾಣ, ಸಮುದ್ರ ವೀಕ್ಷಣಾ ಕಟ್ಟೆ ಮತ್ತು ಉಳ್ಳಾಲದಿಂದ ಸುಲಭ ವಾಹನ ಸಂಪರ್ಕ.',
    },
  },
  'pilikula-guttu-house': {
    en: {
      openingHours: 'Heritage Village / Guttu House: 10:00 AM – 5:00 PM (Closed on Mondays)',
      administration: 'Managed by the Pilikula Nisargadhama Society (PNGS) under the Dakshina Kannada District Administration.',
      dailySchedule: 'Continuous museum & artisan workshop access Tuesday–Sunday 10:00 AM – 5:00 PM; entry ticketing via individual or combo Pilikula pass (~₹120 adult / ₹60 child combo across park attractions).',
      worshipConduct: 'Cultural preservation living museum (non-worship); demonstrates traditional Tulunadu Guttu household architecture, pottery, weaving, oil-pressing & paddy culture.',
      visitorFacilities: 'Ticketing plaza, restrooms, shaded paths, parking, adjacent Pilikula Lake boating & Biological Park.',
    },
    kn: {
      openingHours: 'ಪರಂಪರೆ ಗ್ರಾಮ ಮತ್ತು ಗುತ್ತು ಮನೆ: ಬೆಳಗ್ಗೆ 10:00 – ಸಂಜೆ 5:00 (ಸೋಮವಾರ ರಜೆ)',
      administration: 'ದಕ್ಷಿಣ ಕನ್ನಡ ಜಿಲ್ಲಾಡಳಿತದ ಪಿಲಿಕುಳ ನಿಸರ್ಗಧಾಮ ಸೊಸೈಟಿ (PNGS) ನಿರ್ವಹಣೆ.',
      dailySchedule: 'ಮಂಗಳವಾರ–ಭಾನುವಾರ ಬೆಳಗ್ಗೆ 10:00 – ಸಂಜೆ 5:00; ಪಿಲಿಕುಳ ಪ್ರತ್ಯೇಕ ಅಥವಾ ಕಾಂಬೋ ಟಿಕೆಟ್ (~₹120 ವಯಸ್ಕರು / ₹60 ಮಕ್ಕಳು).',
      worshipConduct: 'ಜೀವಂತ ಸಾಂಸ್ಕೃತಿಕ ವಸ್ತುಸಂಗ್ರಹಾಲಯ; ತುಳುನಾಡಿನ ಗುತ್ತು ಮನೆ ಜೀವನಶೈಲಿ, ಕುಂಬಾರಿಕೆ, ನೇಯ್ಗೆ ಮತ್ತು ಗಾಣದ ಎಣ್ಣೆ ತಯಾರಿಕೆ ಪ್ರದರ್ಶನ.',
      visitorFacilities: 'ಟಿಕೆಟ್ ಕೌಂಟರ್, ಶೌಚಾಲಯ, ವಾಹನ ನಿಲುಗಡೆ, ಸಮೀಪದ ಕೆರೆ ದೋಣಿ ವಿಹಾರ ಮತ್ತು ಉದ್ಯಾನ.',
    },
  },
  'tagore-park-lighthouse-hill': {
    en: {
      openingHours: 'Park lawns open daily approx. 6:00 AM – 8:00 PM (historic masonry lighthouse tower interior closed to general climbing)',
      administration: 'Civic grounds maintained by Mangaluru City Corporation (MCC); historic beacon heritage recognized in maritime & civic records.',
      dailySchedule: 'Morning walkers & evening civic park visitors; adjacent District Court & St Aloysius Chapel ridge active daytime.',
      worshipConduct: 'Civic memorial park & 19th-century maritime beacon station ("Bawta Gudde"); not a religious shrine.',
      visitorFacilities: 'Free park entry, paved walkways, shaded benches, immediate proximity to St Aloysius Chapel.',
    },
    kn: {
      openingHours: 'ಉದ್ಯಾನವನ ಪ್ರತಿದಿನ ಬೆಳಗ್ಗೆ 6:00 – ರಾತ್ರಿ 8:00 (ಹಳೆಯ ದೀಪಸ್ತಂಭ ಗೋಪುರ ಒಳಪ್ರವೇಶ ನಿರ್ಬಂಧಿತ)',
      administration: 'ಮಂಗಳೂರು ಮಹಾನಗರ ಪಾಲಿಕೆ (MCC) ಉದ್ಯಾನ ನಿರ್ವಹಣೆ.',
      dailySchedule: 'ಬೆಳಗ್ಗೆ ಮತ್ತು ಸಂಜೆ ಸಾರ್ವಜನಿಕ ನಡಿಗೆ ಹಾಗೂ ವಿರಾಮಕ್ಕಾಗಿ ತೆರೆದಿರುತ್ತದೆ.',
      worshipConduct: '19ನೇ ಶತಮಾನದ ಕಡಲ ಸಂಕೇತ ದೀಪಸ್ತಂಭ ಸ್ಮಾರಕ ಮತ್ತು ನಾಗರಿಕ ಉದ್ಯಾನ.',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ, ನಡಿಗೆ ಪಥ, ಆಸನ ವ್ಯವಸ್ಥೆ ಮತ್ತು ಸೇಂಟ್ ಅಲೋಶಿಯಸ್ ಚಾಪೆಲ್ ಪಕ್ಕದಲ್ಲಿದೆ.',
    },
  },
  'polali-rajarajeshwari-temple': {
    en: {
      openingHours: 'Morning ~8:30 AM – 12:30 PM (rituals begin ~5:30 AM) & Evening ~5:00 PM – 8:30 PM daily',
      administration: 'Administered under the Karnataka Muzrai / Endowment framework and Sri Rajarajeshwari Devasthana Trust (official portal: rajarajeshwari.in).',
      dailySchedule: 'Morning Pooja (~8:30 AM), Noon Mahapooja (~12:30 PM), Evening & Ratri Pooja (~8:30 PM), special Gayatri Pooja on Tuesdays, Thursdays & Sundays evening.',
      worshipConduct: 'Ancient Shakta worship before the rare 9–10 ft consecrated clay idol of Goddess Rajarajeshwari; month-long annual Jatre (March–April) culminates in five days of Polali Chendu.',
      prasadaAndAnnadana: 'Nitya Annadana (daily free afternoon meal/prasada) is served to devotees around noon (~12:30 PM onwards) following the Mahapooja; contributions accepted at office & rajarajeshwari.in.',
      visitorFacilities: 'Large Annadana dining hall, seva booking counter, footwear stand, spacious fairground parking, Phalguni river bridge access.',
    },
    kn: {
      openingHours: 'ಬೆಳಗ್ಗೆ ~8:30 – ಮಧ್ಯಾಹ್ನ 12:30 (ಪೂಜಾ ವಿಧಿ 5:30 ಕ್ಕೆ ಆರಂಭ) ಮತ್ತು ಸಂಜೆ ~5:00 – ರಾತ್ರಿ 8:30',
      administration: 'ಕರ್ನಾಟಕ ಮುಜರಾಯಿ ನಿಯಮಾವಳಿ ಹಾಗೂ ಶ್ರೀ ರಾಜರಾಜೇಶ್ವರಿ ದೇವಸ್ಥಾನ ಟ್ರಸ್ಟ್ (rajarajeshwari.in).',
      dailySchedule: 'ಬೆಳಗ್ಗೆ ಪೂಜೆ (~8:30), ಮಧ್ಯಾಹ್ನ ಮಹಾಪೂಜೆ (~12:30), ರಾತ್ರಿ ಪೂಜೆ (~8:30); ಮಂಗಳವಾರ, ಗುರುವಾರ ಮತ್ತು ಭಾನುವಾರ ಸಂಜೆ ಗಾಯತ್ರಿ ಪೂಜೆ.',
      worshipConduct: '9–10 ಅಡಿ ಎತ್ತರದ ಪ್ರಾಚೀನ ಮೃಣ್ಮಯ (ಮಣ್ಣಿನ) ವಿಗ್ರಹಕ್ಕೆ ಶಾಕ್ತ ಪೂಜೆ; ಮಾರ್ಚ್–ಏಪ್ರಿಲ್‌ನಲ್ಲಿ ಒಂದು ತಿಂಗಳ ಮಹಾ ಜಾತ್ರೆ ಮತ್ತು ಪೊಳಲಿ ಚೆಂಡು.',
      prasadaAndAnnadana: 'ಮಧ್ಯಾಹ್ನ ಮಹಾಪೂಜೆಯ ನಂತರ ಪ್ರತಿದಿನ (~12:30 ರಿಂದ) ನಿತ್ಯ ಅನ್ನದಾನ ಮತ್ತು ಪ್ರಸಾದ ಸೇವೆ ಲಭ್ಯವಿದೆ.',
      visitorFacilities: 'ವಿಶಾಲ ಅನ್ನದಾನ ಭೋಜನ ಶಾಲೆ, ಸೇವಾ ಕೌಂಟರ್, ಪಾದರಕ್ಷೆ ನಿಲ್ದಾಣ ಮತ್ತು ಜಾತ್ರಾ ಬಯಲು ಪಾರ್ಕಿಂಗ್.',
    },
  },
  'kateel-durgaparameshwari-temple': {
    en: {
      openingHours: '5:30 AM – 9:30 PM continuously (open until 10:30 PM on Fridays; inner abhishekas begin 3:00 AM)',
      administration: 'Regulated under the Karnataka Hindu Religious Institutions & Charitable Endowments (Muzrai) Department alongside Hereditary Asranna Trusteeship & Executive Officer (kateeldevi.in).',
      dailySchedule: '3:00 AM Abhishekas & Ushahkala Pooja, 5:30 AM public darshan opens, 12:00 PM Noon Mahapooja, 7:00 PM Pradosha Pooja, 8:00 PM Rangapooja, 9:30 PM close (10:30 PM Fridays).',
      worshipConduct: 'Vedic–Tantric Devi worship on Nandini river islet; renowned for Kumkumarchane, Sahasranamarchane, Panchamrutha/Elaneeru Abhisheka, Aksharabhyasa for children, Rangapooja, and six touring Yakshagana Melas.',
      prasadaAndAnnadana: 'World-renowned daily free Annadana serving thousands: Morning Ganji (7:30 AM – 10:00 AM), Afternoon Lunch (11:30 AM – 3:00 PM), Night Dinner (7:30 PM – 10:00 PM). Daily Theertha & Kumkuma prasada provided.',
      visitorFacilities: 'Massive Annadana dining complex, multi-counter seva booking, shoe stand, Goshala, guest lodges, free riverfront parking & bus bay.',
    },
    kn: {
      openingHours: 'ಬೆಳಗ್ಗೆ 5:30 – ರಾತ್ರಿ 9:30 ನಿರಂತರ ದರ್ಶನ (ಶುಕ್ರವಾರ ರಾತ್ರಿ 10:30 ವರೆಗೆ; ಬೆಳಗ್ಗೆ 3:00 ಕ್ಕೆ ವಿಶೇಷ ಅಭಿಷೇಕ ಆರಂಭ)',
      administration: 'ಕರ್ನಾಟಕ ಮುಜರಾಯಿ ಇಲಾಖೆ ನಿಯಮಾವಳಿ ಹಾಗೂ ಅನುವಂಶಿಕ ಅಸ್ರಣ್ಣ ಧರ್ಮದರ್ಶಿ ಮಂಡಳಿ ಮತ್ತು ಕಾರ್ಯನಿರ್ವಹಣಾಧಿಕಾರಿ (kateeldevi.in).',
      dailySchedule: '3:00 AM ಉಷಃಕಾಲ/ಪಂಚಾಮೃತ/ಎಳನೀರು ಅಭಿಷೇಕ, 5:30 AM ಸಾರ್ವಜನಿಕ ದರ್ಶನ, 12:00 PM ಮಹಾಪೂಜೆ, 7:00 PM ಪ್ರದೋಷ ಪೂಜೆ, 8:00 PM ರಂಗಪೂಜೆ.',
      worshipConduct: 'ನಂದಿನಿ ನದಿ ದ್ವೀಪದಲ್ಲಿ ತಂತ್ರಸಾರ ದುರ್ಗಾ ಆರಾಧನೆ; ಕುಂಕುಮಾರ್ಚನೆ, ಅಕ್ಷರಾಭ್ಯಾಸ, ರಂಗಪೂಜೆ ಮತ್ತು ಆರು ಪ್ರಸಿದ್ಧ ಯಕ್ಷಗಾನ ಮೇಳಗಳ ಸೇವೆ.',
      prasadaAndAnnadana: 'ಪ್ರತಿದಿನ ಸಾವಿರಾರು ಭಕ್ತರಿಗೆ ಉಚಿತ ಅನ್ನದಾನ: ಬೆಳಗ್ಗೆ ಗಂಜಿ (7:30–10:00), ಮಧ್ಯಾಹ್ನ ಊಟ (11:30–3:00), ರಾತ್ರಿ ಭೋಜನ (7:30–10:00) ಹಾಗೂ ನಿತ್ಯ ಪ್ರಸಾದ.',
      visitorFacilities: 'ಬೃಹತ್ ಅನ್ನದಾನ ಸಭಾಂಗಣ, ಸೇವಾ ಕೌಂಟರ್‌ಗಳು, ಪಾದರಕ್ಷೆ ನಿಲ್ದಾಣ, ಗೋಶಾಲೆ, ವಸತಿ ಗೃಹಗಳು ಮತ್ತು ಬಸ್/ಕಾರು ಪಾರ್ಕಿಂಗ್.',
    },
  },
  'urva-mariyamma-temple': {
    en: {
      openingHours: '6:30 AM – 2:00 PM and 4:00 PM – 8:30 / 9:00 PM daily',
      administration: 'Administered by the Shree Urva Mariyamma Temple Managing Committee & Trustees deeply rooted in the local Boloor–Mogaveera community (Office: 0824-2456662).',
      dailySchedule: 'Morning Devi Pooja, Noon Mahapooja (~12:30 PM), Afternoon break (2:00–4:00 PM), Evening Deeparadhane & Ratri Pooja.',
      worshipConduct: 'Traditional coastal Shakta & folk-goddess worship; draws huge crowds on Tuesdays, Fridays, Navaratri, and the famous annual Urva Maari Pooja fair in early March.',
      prasadaAndAnnadana: 'Daily Theertha-Prasada after poojas; Annadana Prasada is regularly served on Tuesdays, Fridays, and major festivals, with grand Maha Annasantarpane during annual Maari Pooja.',
      visitorFacilities: 'Paved fair plaza, seva office (0824-2456662 / 9481186662), shoe stand, Boloor bazaar parking.',
    },
    kn: {
      openingHours: 'ಬೆಳಗ್ಗೆ 6:30 – ಮಧ್ಯಾಹ್ನ 2:00 ಮತ್ತು ಸಂಜೆ 4:00 – ರಾತ್ರಿ 8:30/9:00',
      administration: 'ಬೋಳೂರು–ಮೊಗವೀರ ಸಮುದಾಯದ ಸ್ಥಳೀಯ ಶ್ರೀ ಉರ್ವ ಮಾರಿಯಮ್ಮ ದೇವಸ್ಥಾನ ಆಡಳಿತ ಸಮಿತಿ (ಕಚೇರಿ: 0824-2456662).',
      dailySchedule: 'ಬೆಳಗಿನ ದೇವಿ ಪೂಜೆ, ಮಧ್ಯಾಹ್ನ ಮಹಾಪೂಜೆ (~12:30), ಮಧ್ಯಾಹ್ನ 2–4 ವಿರಾಮ, ಸಂಜೆ ದೀಪಾರಾಧನೆ ಮತ್ತು ರಾತ್ರಿ ಪೂಜೆ.',
      worshipConduct: 'ಕರಾವಳಿಯ ಸಾಂಪ್ರದಾಯಿಕ ಮಾರಿಯಮ್ಮ ಆರಾಧನೆ; ಮಂಗಳವಾರ, ಶುಕ್ರವಾರ, ನವರಾತ್ರಿ ಮತ್ತು ಮಾರ್ಚ್‌ನಲ್ಲಿ ವಾರ್ಷಿಕ ಉರ್ವ ಮಾರಿ ಪೂಜೆ ಜಾತ್ರೆ.',
      prasadaAndAnnadana: 'ದೈನಂದಿನ ತೀರ್ಥ-ಪ್ರಸಾದ; ಮಂಗಳವಾರ, ಶುಕ್ರವಾರ ಮತ್ತು ಜಾತ್ರಾ ದಿನಗಳಲ್ಲಿ ಅನ್ನದಾನ ಪ್ರಸಾದ ಸೇವೆ ಲಭ್ಯ.',
      visitorFacilities: 'ವಿಶಾಲ ಜಾತ್ರಾ ಪ್ರಾಂಗಣ, ಸೇವಾ ಕಚೇರಿ, ಪಾದರಕ್ಷೆ ನಿಲ್ದಾಣ ಮತ್ತು ವಾಹನ ನಿಲುಗಡೆ.',
    },
  },
  'hampankatta-town-hall-monument': {
    en: {
      openingHours: 'Outer Clock Tower square accessible 24 hours; Town Hall auditorium open during scheduled civic/cultural programmes',
      administration: 'Kudmul Ranga Rao Town Hall is owned and operated by Mangaluru City Corporation (MCC; bookings via mccportal.in).',
      dailySchedule: 'Daytime municipal office coordination (0824-2220313); evening Yakshagana, Tulu theatre & literary shows as scheduled.',
      worshipConduct: 'Civic monument and performing arts auditorium (non-religious); hub of Mangaluru’s multilingual drama and cultural assemblies since 1965.',
      visitorFacilities: 'Auditorium seating, parking zone beside Nehru Maidan, immediate proximity to Hampankatta bus stand.',
    },
    kn: {
      openingHours: 'ಹೊರಗಿನ ಗಡಿಯಾರ ಗೋಪುರ ಚೌಕ ದಿನಪೂರ್ತಿ ಮುಕ್ತ; ಪುರಭವನ ಒಳಾಂಗಣ ಕಾರ್ಯಕ್ರಮಗಳ ವೇಳೆ ತೆರೆದಿರುತ್ತದೆ',
      administration: 'ಕುದ್ಮುಲ್ ರಂಗರಾವ್ ಪುರಭವನ — ಮಂಗಳೂರು ಮಹಾನಗರ ಪಾಲಿಕೆ (MCC; ಬುಕಿಂಗ್: mccportal.in) ಆಡಳಿತ.',
      dailySchedule: 'ನಗರಪಾಲಿಕೆ ವೇಳಾಪಟ್ಟಿಯಂತೆ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು, ಯಕ್ಷಗಾನ ಮತ್ತು ತುಳು ನಾಟಕ ಪ್ರದರ್ಶನಗಳು.',
      worshipConduct: '1965ರಿಂದ ನಗರದ ಪ್ರಮುಖ ನಾಗರಿಕ ಸ್ಮಾರಕ ಮತ್ತು ರಂಗಭೂಮಿ ಸಭಾಂಗಣ.',
      visitorFacilities: 'ಪ್ರೇಕ್ಷಕರ ಆಸನ ವ್ಯವಸ್ಥೆ, ನೆಹರೂ ಮೈದಾನ ಪಕ್ಕದ ಪಾರ್ಕಿಂಗ್ ಮತ್ತು ಹಂಪನಕಟ್ಟೆ ಬಸ್ ಸಂಪರ್ಕ.',
    },
  },
  'moodbidri-manastambha-monuments': {
    en: {
      openingHours: 'Exterior granite columns viewable throughout daylight hours (6:30 AM – 7:00 PM)',
      administration: 'Protected heritage monuments within the precincts overseen by Shri Moodabidri Jain Matha and ASI conservation norms.',
      dailySchedule: 'Always visible along the open temple forecourts of Saavira Kambada Basadi & Jain Pet.',
      worshipConduct: 'Sacred Jain emblem pillars (*Manastambha* — pillars encouraging humility before entering the sanctum) and memorial *Nishidhi* stones venerated during Laksha Deepotsava.',
      visitorFacilities: 'Free access, open paved courtyards, adjacent to Saavira Kambada Basadi facilities.',
    },
    kn: {
      openingHours: 'ಹಗಲಿನ ವೇಳೆ ಬೆಳಗ್ಗೆ 6:30 – ಸಂಜೆ 7:00 ರವರೆಗೆ ಬಸದಿ ಪ್ರಾಂಗಣಗಳಲ್ಲಿ ಮುಕ್ತ ವೀಕ್ಷಣೆ',
      administration: 'ಶ್ರೀ ಮೂಡುಬಿದಿರೆ ಜೈನ ಮಠ ಮತ್ತು ASI ಸ್ಮಾರಕ ಸಂರಕ್ಷಣಾ ವ್ಯಾಪ್ತಿ.',
      dailySchedule: 'ಬಸದಿ ರಸ್ತೆ ಮತ್ತು ಪ್ರಾಂಗಣದಲ್ಲಿ ದಿನಪೂರ್ತಿ ವೀಕ್ಷಿಸಬಹುದು.',
      worshipConduct: 'ಅಹಂಕಾರ ತ್ಯಜಿಸಿ ಜಿನಾಲಯ ಪ್ರವೇಶಿಸುವ ಪ್ರತೀಕವಾದ ಮಾನಸ್ತಂಭಗಳು ಹಾಗೂ ನಿಷಿಧಿ ಸ್ಮಾರಕ ಶಿಲೆಗಳು; ಲಕ್ಷ ದೀಪೋತ್ಸವದಲ್ಲಿ ದೀಪಾಲಂಕಾರ.',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ; ಸಾವಿರ ಕಂಬದ ಬಸದಿಯ ಪಕ್ಕದಲ್ಲೇ ಇದೆ.',
    },
  },
  'kadri-saptateertha-wells': {
    en: {
      openingHours: 'Daily 6:00 AM – 1:00 PM and 4:00 PM – 8:00 PM (aligned with Kadri Temple precinct access)',
      administration: 'Maintained under Kadri Sri Manjunatha Temple (Karnataka Muzrai Dept) & temple tank preservation committee.',
      dailySchedule: 'Perennial spring spouts flow continuously; ceremonial temple bathing & Teerthotsava rites follow the temple calendar.',
      worshipConduct: 'Sacred hillside spring tanks led by Kashi Bhageerathi Teertha; devotees sprinkle holy water before temple darshan—soap, detergents, and washing are strictly prohibited.',
      visitorFacilities: 'Stepped stone access, shaded hill walkway behind Kadri Temple, drinking water points near main temple.',
    },
    kn: {
      openingHours: 'ಪ್ರತಿದಿನ ಬೆಳಗ್ಗೆ 6:00 – 1:00 ಮತ್ತು ಸಂಜೆ 4:00 – 8:00 (ಕದ್ರಿ ದೇವಸ್ಥಾನದ ವೇಳೆಗೆ ಅನುಗುಣವಾಗಿ)',
      administration: 'ಕದ್ರಿ ಶ್ರೀ ಮಂಜುನಾಥ ದೇವಸ್ಥಾನ (ಮುಜರಾಯಿ ಇಲಾಖೆ) ಆಡಳಿತ.',
      dailySchedule: 'ವರ್ಷಪೂರ್ತಿ ನೈಸರ್ಗಿಕ ಬುಗ್ಗೆ ನೀರು ಹರಿಯುತ್ತದೆ; ದೇವಾಲಯದ ವೇಳೆಯಲ್ಲಿ ತೀರ್ಥ ದರ್ಶನ.',
      worshipConduct: 'ಕಾಶಿ ಭಾಗೀರಥಿ ಸೇರಿದಂತೆ ಏಳು ಪವಿತ್ರ ಬುಗ್ಗೆ ಕೊಳಗಳು; ಭಕ್ತರು ತೀರ್ಥ ಪ್ರೋಕ್ಷಣೆ ಮಾಡುತ್ತಾರೆ (ಸಾಬೂನು, ಪ್ಲಾಸ್ಟಿಕ್ ಬಳಕೆ ಸಂಪೂರ್ಣ ನಿಷೇಧ).',
      visitorFacilities: 'ಕಲ್ಲಿನ ಮೆಟ್ಟಿಲುಗಳು, ಕದ್ರಿ ದೇವಸ್ಥಾನದ ಹಿಂಭಾಗದ ಪ್ರಾಂಗಣ.',
    },
  },
  'sharavu-shara-tirtha-tank': {
    en: {
      openingHours: 'Viewable daily 6:00 AM – 12:45 PM & 4:30 PM – 8:30 PM alongside Sharavu Temple hours',
      administration: 'Maintained by the Sharavu Sri Mahaganapathi Temple hereditary trust administration.',
      dailySchedule: 'Temple tank perimeter open during temple darshan hours; hosts ritual Theppotsava float festivities.',
      worshipConduct: 'Sacred urban temple Pushkarini (*Shara-tirtha*) historically supplying ritual ablutions and hosting float festivals; keep water edge clean.',
      visitorFacilities: 'Adjacent to Sharavu Temple office, shoe stand & Hampankatta transit hub.',
    },
    kn: {
      openingHours: 'ದೇವಸ್ಥಾನದ ದರ್ಶನ ವೇಳೆ (ಬೆಳಗ್ಗೆ 6:00 – 12:45 ಮತ್ತು ಸಂಜೆ 4:30 – 8:30)',
      administration: 'ಶರವು ಶ್ರೀ ಮಹಾಗಣಪತಿ ದೇವಸ್ಥಾನದ ಅನುವಂಶಿಕ ಟ್ರಸ್ಟ್ ಆಡಳಿತ.',
      dailySchedule: 'ದೇವಸ್ಥಾನದ ದರ್ಶನ ವೇಳೆಯಲ್ಲಿ ವೀಕ್ಷಣೆಗೆ ಲಭ್ಯ; ತೆಪ್ಪೋತ್ಸವದಂದು ವಿಶೇಷ ದೀಪಾಲಂಕಾರ.',
      worshipConduct: 'ಪವಿತ್ರ ಶರತೀರ್ಥ ಪುಷ್ಕರಣಿ ಕೊಳ; ದೇವಾಲಯದ ಅಭಿಷೇಕ ಮತ್ತು ತೆಪ್ಪೋತ್ಸವಕ್ಕೆ ಬಳಕೆಯಾಗುತ್ತದೆ.',
      visitorFacilities: 'ಶರವು ದೇವಸ್ಥಾನ ಕಚೇರಿ ಮತ್ತು ಹಂಪನಕಟ್ಟೆ ಬಸ್ ನಿಲ್ದಾಣದ ಪಕ್ಕದಲ್ಲಿದೆ.',
    },
  },
  'moodbidri-basadi-stepped-wells': {
    en: {
      openingHours: 'Visible during daylight hours (approx. 6:30 AM – 6:30 PM)',
      administration: 'Stewarded by Shri Moodabidri Jain Matha and local Jain Pet neighbourhood caretakers.',
      dailySchedule: 'Daytime heritage viewing along Jain Pet & Basadi lanes.',
      worshipConduct: 'Traditional laterite stepped Pushkarinis supplying pure water for daily Jinabhisheka and temple gardens.',
      visitorFacilities: 'Walking-distance heritage cluster between Guru Basadi and Saavira Kambada Basadi; no entry fee.',
    },
    kn: {
      openingHours: 'ಹಗಲಿನ ವೇಳೆ (ಬೆಳಗ್ಗೆ 6:30 – ಸಂಜೆ 6:30)',
      administration: 'ಶ್ರೀ ಮೂಡುಬಿದಿರೆ ಜೈನ ಮಠ ಮತ್ತು ಜೈನ ಪೇಟೆ ಸ್ಥಳೀಯ ನಿರ್ವಹಣೆ.',
      dailySchedule: 'ಜೈನ ಪೇಟೆ ಮತ್ತು ಬಸದಿ ರಸ್ತೆಗಳಲ್ಲಿ ಹಗಲಿನಲ್ಲಿ ವೀಕ್ಷಿಸಬಹುದು.',
      worshipConduct: 'ಬಸದಿಗಳ ದೈನಂದಿನ ಅಭಿಷೇಕ ಮತ್ತು ಉದ್ಯಾನಕ್ಕೆ ಶುದ್ಧ ನೀರು ಒದಗಿಸುವ ಜಂಬಿಟ್ಟಿಗೆ ಮೆಟ್ಟಿಲು ಬಾವಿಗಳು.',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ; ಗುರು ಬಸದಿ ಮತ್ತು ಸಾವಿರ ಕಂಬದ ಬಸದಿಯ ಮಧ್ಯೆ ಕಾಲ್ನಡಿಗೆ ದೂರದಲ್ಲಿದೆ.',
    },
  },
  'gujjarakere-lake': {
    en: {
      openingHours: 'Lakeside walking track open daily morning & evening (approx. 5:30 AM – 9:30 AM & 4:00 PM – 8:00 PM)',
      administration: 'Managed and rejuvenated by Mangaluru City Corporation (MCC) & Mangaluru Smart City initiatives.',
      dailySchedule: 'Daily morning/evening jogging and wetland birdwatching; seasonal civic cleanups and water aerator upkeep.',
      worshipConduct: 'Historic ~1,800-year-old freshwater basin linked in Nath heritage and traditional Mangaladevi / Jeppu deity *Jalaka* (ritual bath) processions; now a protected urban walking lake.',
      visitorFacilities: 'Free public entry, paved perimeter jogging path, fencing, seating benches, lighting near Mangaladevi Temple.',
    },
    kn: {
      openingHours: 'ಬೆಳಗ್ಗೆ ಮತ್ತು ಸಂಜೆ ವಾಕಿಂಗ್ ಪಥ (ಸು. 5:30–9:30 AM ಮತ್ತು 4:00–8:00 PM)',
      administration: 'ಮಂಗಳೂರು ಮಹಾನಗರ ಪಾಲಿಕೆ (MCC) ಮತ್ತು ಸ್ಮಾರ್ಟ್ ಸಿಟಿ ಯೋಜನೆ ನಿರ್ವಹಣೆ.',
      dailySchedule: 'ದೈನಂದಿನ ಬೆಳಗಿನ ಮತ್ತು ಸಂಜೆಯ ನಡಿಗೆ; ಮಳೆನೀರು ಸಂಗ್ರಹ ಮತ್ತು ಅಂತರ್ಜಲ ಮರುಪೂರಣ.',
      worshipConduct: 'ಸುಮಾರು 1,800 ವರ್ಷಗಳ ಇತಿಹಾಸದ ಕೆರೆ; ನಾಥ ಪರಂಪರೆ ಮತ್ತು ಮಂಗಳಾದೇವಿ/ಜೆಪ್ಪು ದೇವರ ಜಳಕ ಉತ್ಸವದೊಂದಿಗೆ ಬೆಸೆದುಕೊಂಡಿದೆ.',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ, ಕಲ್ಲಿನ ನಡಿಗೆ ಪಥ, ಆಸನಗಳು ಮತ್ತು ದೀಪದ ವ್ಯವಸ್ಥೆ.',
    },
  },
  'pilikula-vamanjoor-lake': {
    en: {
      openingHours: 'Lake Garden & Boating: 9:00 AM – 6:00 PM (Tuesday to Sunday; closed on Mondays)',
      administration: 'Operated by Pilikula Nisargadhama Society (PNGS) under Dakshina Kannada District Administration.',
      dailySchedule: 'Daytime boating & lakeside park hours (Tue–Sun 9:00 AM – 6:00 PM); nominal park ticket (~₹15 children) plus separate boating charges.',
      worshipConduct: 'Protected freshwater catchment & recreational eco-lake (non-religious); hosts student nature walks and lakeside cultural festivals.',
      visitorFacilities: 'Boating jetty, shaded walking trails, parking, food kiosks, restrooms, adjacent Guttu Heritage Village.',
    },
    kn: {
      openingHours: 'ಕೆರೆ ಉದ್ಯಾನ ಮತ್ತು ದೋಣಿ ವಿಹಾರ: ಬೆಳಗ್ಗೆ 9:00 – ಸಂಜೆ 6:00 (ಮಂಗಳ–ಭಾನು; ಸೋಮವಾರ ರಜೆ)',
      administration: 'ದಕ್ಷಿಣ ಕನ್ನಡ ಜಿಲ್ಲಾಡಳಿತದ ಪಿಲಿಕುಳ ನಿಸರ್ಗಧಾಮ ಸೊಸೈಟಿ (PNGS).',
      dailySchedule: 'ಬೆಳಗ್ಗೆ 9:00 – ಸಂಜೆ 6:00 ದೋಣಿ ವಿಹಾರ ಮತ್ತು ಉದ್ಯಾನ ವೀಕ್ಷಣೆ; ಸಣ್ಣ ಪ್ರವೇಶ/ಬೋಟಿಂಗ್ ಶುಲ್ಕ.',
      worshipConduct: 'ಸಂರಕ್ಷಿತ ನೈಸರ್ಗಿಕ ಕೆರೆ ಮತ್ತು ಪರಿಸರ ಪ್ರವಾಸೋದ್ಯಮ ಕೇಂದ್ರ.',
      visitorFacilities: 'ಬೋಟಿಂಗ್ ಜೆಟ್ಟಿ, ನೆರಳಿನ ನಡಿಗೆ ಪಥ, ವಾಹನ ನಿಲುಗಡೆ, ಶೌಚಾಲಯ ಮತ್ತು ಪಿಲಿಕುಳ ಗುತ್ತು ಗ್ರಾಮದ ಪಕ್ಕದಲ್ಲಿದೆ.',
    },
  },
  'car-street-rathabeedi-mangaluru': {
    en: {
      openingHours: 'Open public heritage street 24 hours; bazaar shops ~9:00 AM – 9:00 PM',
      administration: 'Civic street maintained by Mangaluru City Corporation (MCC); chariot festivals coordinated by Sri Venkataramana Temple Trustees.',
      dailySchedule: 'Active traditional merchant & flower bazaar by day; grand evening chariot processions during Kodiyal Teru (Jan–Feb), Navaratri & Deepotsava.',
      worshipConduct: 'Ceremonial Rathabeedi ("Chariot Street") where thousands pull the towering wooden Brahma Ratha of Sri Venkataramana Temple and celebrate traditional *Okuli* colour-water festivities.',
      visitorFacilities: 'Open street access, temple parking bays nearby, historic sweet/flower stalls, steps from Old Bunder & Kudroli.',
    },
    kn: {
      openingHours: 'ಸಾರ್ವಜನಿಕ ರಥಬೀದಿ ದಿನಪೂರ್ತಿ ಮುಕ್ತ; ಮಾರುಕಟ್ಟೆ ಅಂಗಡಿಗಳು ಬೆಳಗ್ಗೆ 9:00 – ರಾತ್ರಿ 9:00',
      administration: 'ಮಂಗಳೂರು ಮಹಾನಗರ ಪಾಲಿಕೆ ರಸ್ತೆ ನಿರ್ವಹಣೆ; ರಥೋತ್ಸವಗಳು ಶ್ರೀ ವೆಂಕಟರಮಣ ದೇವಸ್ಥಾನ ಟ್ರಸ್ಟಿಗಳ ನೇತೃತ್ವದಲ್ಲಿ ನಡೆಯುತ್ತವೆ.',
      dailySchedule: 'ಹಗಲಿನಲ್ಲಿ ಸಾಂಪ್ರದಾಯಿಕ ಹೂವು–ವ್ಯಾಪಾರ ಬೀದಿ; ಜನವರಿ–ಫೆಬ್ರವರಿ ಕೊಡಿಯಾಲ್ ತೇರು ಮತ್ತು ನವರಾತ್ರಿಯಲ್ಲಿ ಭವ್ಯ ರಥೋತ್ಸವ.',
      worshipConduct: 'ಲಕ್ಷಾಂತರ ಭಕ್ತರು ಸೇರಿ ಬೃಹತ್ ಮರದ ಬ್ರಹ್ಮರಥ ಎಳೆಯುವ ಮತ್ತು ಓಕುಳಿ ಆಚರಿಸುವ ಪವಿತ್ರ ರಥಬೀದಿ.',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ, ಹತ್ತಿರದ ವಾಹನ ನಿಲುಗಡೆ ಮತ್ತು ದೇವಾಲಯದ ಸೌಲಭ್ಯಗಳು.',
    },
  },
  'nehru-maidan-gathering-ground': {
    en: {
      openingHours: 'Open daily early morning (~5:30 AM) until late evening (~9:00 PM); sports turf slots require booking',
      administration: 'Owned & operated by Mangaluru City Corporation (MCC), coordinating sports events with DKFA (football) and KSCA Mangalore Zone (cricket).',
      dailySchedule: 'Morning/evening fitness & coaching, regional football/cricket tournaments (Independence Day Cup), seasonal book fairs & Republic/Independence parades.',
      worshipConduct: 'Non-religious civic & sporting ground; historic site of Mangaluru public assemblies, astro-turf football matches, and exhibitions.',
      visitorFacilities: 'Free public perimeter access, upgraded astro-turf football pitch, adjacent Town Hall restrooms & Hampankatta transit hub.',
    },
    kn: {
      openingHours: 'ಪ್ರತಿದಿನ ಮುಂಜಾನೆ 5:30 – ರಾತ್ರಿ 9:00 (ಕ್ರೀಡಾ ಟರ್ಫ್ ಬುಕಿಂಗ್‌ಗೆ ಪಾಲಿಕೆ/ಸಂಘದ ಅನುಮತಿ ಅಗತ್ಯ)',
      administration: 'ಮಂಗಳೂರು ಮಹಾನಗರ ಪಾಲಿಕೆ (MCC), DKFA ಫುಟ್ಬಾಲ್ ಮತ್ತು KSCA ಕ್ರಿಕೆಟ್ ಸಂಘಗಳ ಸಮನ್ವಯ.',
      dailySchedule: 'ಬೆಳಗ್ಗೆ–ಸಂಜೆ ಕ್ರೀಡಾಭ್ಯಾಸ, ಸ್ವಾತಂತ್ರ್ಯ ದಿನಾಚರಣೆ ಕಪ್ ಪಂದ್ಯಾವಳಿ, ಪುಸ್ತಕ ಮೇಳ ಮತ್ತು ನಾಗರಿಕ ಪಥಸಂಚಲನ.',
      worshipConduct: 'ಸಾರ್ವಜನಿಕ ಕ್ರೀಡೆ, ಸಾಂಸ್ಕೃತಿಕ ಪ್ರದರ್ಶನ ಮತ್ತು ಸಮ್ಮೇಳನ ಮೈದಾನ.',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ, ಆಸ್ಟ್ರೋ-ಟರ್ಫ್ ಫುಟ್ಬಾಲ್ ಮೈದಾನ, ಪಕ್ಕದ ಪುರಭವನ ಮತ್ತು ಹಂಪನಕಟ್ಟೆ ಬಸ್ ಸಂಪರ್ಕ.',
    },
  },
  'panambur-beach-fairground': {
    en: {
      openingHours: 'Daily sunrise to evening (~6:00 AM – 8:00 PM); lifeguard patrol observed during daylight',
      administration: 'Managed under Dakshina Kannada District Coastal Tourism & Beach Development Committee with stationed lifeguards.',
      dailySchedule: 'Daily sunset promenade; hosts International Kite Festival, Karavali Utsava beach fair & sand art shows in winter (Dec–Feb).',
      worshipConduct: 'Coastal public beach & fairground (non-religious); hosts community cultural stages and maritime heritage shows.',
      visitorFacilities: 'Free beach entry (nominal vehicle parking), lifeguards, washrooms, food stalls, camel/boat rides, NH-66 highway bus stop.',
    },
    kn: {
      openingHours: 'ಪ್ರತಿದಿನ ಬೆಳಗ್ಗೆ 6:00 – ರಾತ್ರಿ 8:00 (ಹಗಲು ಜೀವರಕ್ಷಕ ಸಿಬ್ಬಂದಿ ನಿಗಾ)',
      administration: 'ದಕ್ಷಿಣ ಕನ್ನಡ ಜಿಲ್ಲಾ ಕರಾವಳಿ ಪ್ರವಾಸೋದ್ಯಮ ಮತ್ತು ಬೀಚ್ ಅಭಿವೃದ್ಧಿ ಸಮಿತಿ.',
      dailySchedule: 'ದೈನಂದಿನ ಸೂರ್ಯಾಸ್ತ ವೀಕ್ಷಣೆ; ಚಳಿಗಾಲದಲ್ಲಿ ಅಂತಾರಾಷ್ಟ್ರೀಯ ಗಾಳಿಪಟ ಉತ್ಸವ, ಕರಾವಳಿ ಉತ್ಸವ ಬೀಚ್ ಮೇಳ ಮತ್ತು ಮರಳು ಶಿಲ್ಪ ಪ್ರದರ್ಶನ.',
      worshipConduct: 'ಸಾರ್ವಜನಿಕ ಕಡಲತೀರ ಮತ್ತು ಕರಾವಳಿ ಉತ್ಸವ ವೇದಿಕೆ.',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ (ಪಾರ್ಕಿಂಗ್ ಶುಲ್ಕ ಮಾತ್ರ), ಜೀವರಕ್ಷಕರು, ಶೌಚಾಲಯ, ಆಹಾರ ಮಳಿಗೆ ಮತ್ತು NH-66 ಬಸ್ ಸಂಪರ್ಕ.',
    },
  },
  'swaraj-maidan-moodbidri': {
    en: {
      openingHours: 'Open daily as a public ground (approx. 5:30 AM – 9:00 PM)',
      administration: 'Administered by Moodbidri Town Municipal Council; frequently co-hosted with Alva’s Education Foundation & civic committees for major events.',
      dailySchedule: 'Morning/evening public fitness & local sports; hosts massive district cultural conventions, Alva’s cultural/sports fests & agricultural exhibitions.',
      worshipConduct: 'Civic & cultural gathering ground (non-religious); unites Moodbidri town schools, Yakshagana troupes, and public fairs.',
      visitorFacilities: 'Free public access, spectator galleries, central Moodbidri town bus proximity.',
    },
    kn: {
      openingHours: 'ಪ್ರತಿದಿನ ಬೆಳಗ್ಗೆ 5:30 – ರಾತ್ರಿ 9:00 ಸಾರ್ವಜನಿಕರಿಗೆ ಮುಕ್ತ',
      administration: 'ಮೂಡುಬಿದಿರೆ ಪುರಸಭೆ ಆಡಳಿತ (ಪ್ರಮುಖ ಉತ್ಸವಗಳಲ್ಲಿ ಆಳ್ವಾಸ್ ಪ್ರತಿಷ್ಠಾನ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಸಮಿತಿಗಳ ಸಹಭಾಗಿತ್ವ).',
      dailySchedule: 'ಬೆಳಗ್ಗೆ–ಸಂಜೆ ಕ್ರೀಡೆ ಮತ್ತು ನಡಿಗೆ; ದೊಡ್ಡ ಸಾಂಸ್ಕೃತಿಕ ಮೇಳ, ಕೃಷಿ ಪ್ರದರ್ಶನ, ಯಕ್ಷಗಾನ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಉತ್ಸವಗಳು.',
      worshipConduct: 'ನಾಗರಿಕ ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ಸಮ್ಮಿಲನ ಮೈದಾನ.',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ, ಪ್ರೇಕ್ಷಕರ ಗ್ಯಾಲರಿ ಮತ್ತು ಮೂಡುಬಿದಿರೆ ಬಸ್ ನಿಲ್ದಾಣದ ಸಮೀಪದಲ್ಲಿದೆ.',
    },
  },
  'kadri-park-gathering-ground': {
    en: {
      openingHours: '5:00 AM – 10:00 AM (morning walk) and 4:00 PM – 8:30 PM (evening & musical fountain)',
      administration: 'Maintained jointly by the Department of Horticulture and Mangaluru City Corporation (MCC).',
      dailySchedule: 'Daily morning/evening park walks; evening Musical Fountain show; annual winter Horticultural Flower Show & Karavali Utsava stage.',
      worshipConduct: 'Public botanical park & district exhibition fairground (non-religious); free walking entry (nominal ticket for musical fountain / special shows).',
      visitorFacilities: 'Jogging tracks, children’s play park, restrooms, musical fountain amphitheatre, parking beside Kadri Hills Road.',
    },
    kn: {
      openingHours: 'ಬೆಳಗ್ಗೆ 5:00 – 10:00 (ನಡಿಗೆ) ಮತ್ತು ಸಂಜೆ 4:00 – 8:30 (ಸಂಗೀತ ಕಾರಂಜಿ ಮತ್ತು ಉದ್ಯಾನ)',
      administration: 'ತೋಟಗಾರಿಕೆ ಇಲಾಖೆ ಮತ್ತು ಮಂಗಳೂರು ಮಹಾನಗರ ಪಾಲಿಕೆ (MCC) ನಿರ್ವಹಣೆ.',
      dailySchedule: 'ದೈನಂದಿನ ನಡಿಗೆ, ಸಂಜೆ ಸಂಗೀತ ಕಾರಂಜಿ; ಚಳಿಗಾಲದಲ್ಲಿ ವಾರ್ಷಿಕ ಫಲಪುಷ್ಪ ಪ್ರದರ್ಶನ ಮತ್ತು ಕರಾವಳಿ ಉತ್ಸವ ವೇದಿಕೆ.',
      worshipConduct: 'ಸಾರ್ವಜನಿಕ ಸಸ್ಯೋದ್ಯಾನ ಮತ್ತು ಪ್ರದರ್ಶನ ಮೇಳ ತಾಣ (ನಡಿಗೆಗೆ ಉಚಿತ; ಸಂಗೀತ ಕಾರಂಜಿಗೆ ಸಣ್ಣ ಶುಲ್ಕ).',
      visitorFacilities: 'ಜಾಗಿಂಗ್ ಪಥ, ಮಕ್ಕಳ ಆಟದ ಉದ್ಯಾನ, ಶೌಚಾಲಯ, ರಂಗಮಂದಿರ ಮತ್ತು ವಾಹನ ನಿಲುಗಡೆ.',
    },
  },
  'venkataramana-temple-carstreet-mangaluru': {
    en: {
      openingHours: '6:00 AM – 1:00 PM and 6:00 PM – 8:30 PM daily (Night Pooja extends to 9:30 PM on Ekadashi days)',
      administration: 'Managed by a Board of Trustees from the Gowda Saraswat Brahmin (GSB) community under the spiritual authority of Sri Kashi Matha Samsthan.',
      dailySchedule: 'Morning Aarti (~7:00 AM), Noon Mahapooja (12:30 PM), Afternoon closure (1:00–6:00 PM), Ratri Pooja (8:30 PM; 9:30 PM Ekadashi).',
      worshipConduct: 'Madhva Vaishnavite rituals dedicated to Lord Veera Venkatesha alongside Sri Lakshmi, Ganapati, Pranadevaru (Hanuman), Garuda & Naga Devaru; hosts the 6-day Kodiyal Teru chariot fair.',
      prasadaAndAnnadana: 'Daily Mahaprasada / Tirtha-Prasada distributed after afternoon poojas; special community Annadana feasts are organized on major Utsavas, Ekadashi & sponsored sevas (office: 0824-2423453 / 2423455).',
      visitorFacilities: 'Footwear stand, seva office (0824-2423453), traditional wooden chariot pavilion, nearby Car Street Pushkarini.',
    },
    kn: {
      openingHours: 'ಬೆಳಗ್ಗೆ 6:00 – ಮಧ್ಯಾಹ್ನ 1:00 ಮತ್ತು ಸಂಜೆ 6:00 – ರಾತ್ರಿ 8:30 (ಏಕಾದಶಿಯಂದು ರಾತ್ರಿ 9:30 ರವರೆಗೆ)',
      administration: 'ಶ್ರೀ ಕಾಶಿ ಮಠ ಸಂಸ್ಥಾನದ ಆಧ್ಯಾತ್ಮಿಕ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ಗೌಡ ಸಾರಸ್ವತ ಬ್ರಾಹ್ಮಣ (GSB) ಸಮುದಾಯದ ಟ್ರಸ್ಟಿಗಳ ಆಡಳಿತ ಮಂಡಳಿ.',
      dailySchedule: 'ಬೆಳಗ್ಗೆ ಆರತಿ (~7:00), ಮಧ್ಯಾಹ್ನ ಮಹಾಪೂಜೆ (12:30), ಮಧ್ಯಾಹ್ನ 1–6 ವಿರಾಮ, ರಾತ್ರಿ ಪೂಜೆ (8:30; ಏಕಾದಶಿ 9:30).',
      worshipConduct: 'ಶ್ರೀ ವೀರ ವೆಂಕಟೇಶ, ಲಕ್ಷ್ಮಿ, ಗಣಪತಿ, ಪ್ರಾಣದೇವರು, ಗರುಡ ಮತ್ತು ನಾಗದೇವರ ಮಾಧ್ವ ವೈಷ್ಣವ ಪೂಜೆ; ಆರು ದಿನಗಳ ಕೊಡಿಯಾಲ್ ತೇರು ಮತ್ತು ಓಕುಳಿ ಮಹೋತ್ಸವ.',
      prasadaAndAnnadana: 'ಮಧ್ಯಾಹ್ನ ಪೂಜೆಯ ನಂತರ ನಿತ್ಯ ತೀರ್ಥ-ಮಹಾಪ್ರಸಾದ ವಿತರಣೆ; ಪ್ರಮುಖ ಉತ್ಸವ, ಏಕಾದಶಿ ಮತ್ತು ಪ್ರಾಯೋಜಿತ ಸೇವಾ ದಿನಗಳಲ್ಲಿ ವಿಶೇಷ ಅನ್ನದಾನ (ಕಚೇರಿ: 0824-2423453).',
      visitorFacilities: 'ಪಾದರಕ್ಷೆ ನಿಲ್ದಾಣ, ದೇವಸ್ಥಾನ ಕಚೇರಿ, ಮರದ ರಥ ಮಂಟಪ ಮತ್ತು ಸಮೀಪದ ಪುಷ್ಕರಣಿ ಕೊಳ.',
    },
  },
  'kudupu-anantha-padmanabha-temple': {
    en: {
      openingHours: '6:30 AM – 1:00 PM and 4:45 / 5:00 PM – 8:00 PM daily (closed 1:00–4:45 PM)',
      administration: 'Administered by Kudupu Sri Ananthapadmanabha Temple Trust & Office (0824-2262587 / 8088322157; kuduputemple.com).',
      dailySchedule: 'Morning Darshan & Abhishekas (6:30 AM – 1:00 PM), Ashlesha Bali Seva (evening 5:00 PM – 7:30 PM except Ekadashi & annual festival dates).',
      worshipConduct: 'Renowned Nagakshetra (serpent worship centre). Ashlesha Bali (~₹1,000, requires 30-day advance booking) requires men in traditional Dhoti & Shawl and fasting before ritual; annual Kudupu Shashti & Nagamandala draw lakhs.',
      prasadaAndAnnadana: 'Traditional vegetarian Annadana / afternoon lunch & prasada organized for visiting devotees and ritual participants, supported by Shashwatha Annadana endowments.',
      visitorFacilities: 'Seva & Annadana dining hall, NH-169 roadside bus stop, footwear counter, Naga Bana forest grove, parking.',
    },
    kn: {
      openingHours: 'ಬೆಳಗ್ಗೆ 6:30 – ಮಧ್ಯಾಹ್ನ 1:00 ಮತ್ತು ಸಂಜೆ 4:45/5:00 – ರಾತ್ರಿ 8:00 (ಮಧ್ಯಾಹ್ನ 1:00–4:45 ವಿರಾಮ)',
      administration: 'ಕುಡುಪು ಶ್ರೀ ಅನಂತ ಪದ್ಮನಾಭ ದೇವಸ್ಥಾನ ಟ್ರಸ್ಟ್ ಮತ್ತು ಕಚೇರಿ (0824-2262587 / kuduputemple.com).',
      dailySchedule: 'ಬೆಳಗ್ಗೆ 6:30 – 1:00 ನಿತ್ಯ ದರ್ಶನ ಮತ್ತು ಅಭಿಷೇಕ; ಸಂಜೆ 5:00 – 7:30 ಆಶ್ಲೇಷ ಬಲಿ ಸೇವೆ (ಏಕಾದಶಿ ಮತ್ತು ವಾರ್ಷಿಕ ಜಾತ್ರೆ ಹೊರತುಪಡಿಸಿ).',
      worshipConduct: 'ಪ್ರಸಿದ್ಧ ನಾಗಾರಾಧನಾ ಕ್ಷೇತ್ರ; ಆಶ್ಲೇಷ ಬಲಿ ಸೇವೆಗೆ 30 ದಿನ ಮುಂಗಡ ಕಾದಿರಿಸುವಿಕೆ ಅಗತ್ಯವಿದ್ದು, ಪುರುಷರು ಧೋತಿ–ಶಲ್ಯ ಧರಿಸಿ ಉಪವಾಸ ಪಾಲಿಸಬೇಕು. ಕುಡುಪು ಷಷ್ಠಿ ಮತ್ತು ನಾಗಮಂಡಲ ವಿಶೇಷ.',
      prasadaAndAnnadana: 'ದೇವಸ್ಥಾನದಿಂದ ಭಕ್ತರಿಗೆ ಮತ್ತು ಸೇವಾಕರ್ತರಿಗೆ ಮಧ್ಯಾಹ್ನ ಸಾತ್ವಿಕ ಅನ್ನದಾನ ಭೋಜನ ಮತ್ತು ಪ್ರಸಾದ ವ್ಯವಸ್ಥೆ (ಶಾಶ್ವತ ಅನ್ನದಾನ ನಿಧಿ ಸೇವೆ ಲಭ್ಯ).',
      visitorFacilities: 'ಅನ್ನದಾನ ಭೋಜನ ಶಾಲೆ, NH-169 ಬಸ್ ನಿಲ್ದಾಣ, ಪಾದರಕ್ಷೆ ಕೌಂಟರ್, ನಾಗಬನ ಮತ್ತು ವಾಹನ ನಿಲುಗಡೆ.',
    },
  },
  'bappanadu-durgaparameshwari-temple': {
    en: {
      openingHours: '5:30 / 6:00 AM – 2:00 PM & 4:00 PM – 9:00 / 9:30 PM (extended until 10:00 PM on Fridays)',
      administration: 'Governed under the Karnataka Hindu Religious Institutions & Charitable Endowments (Muzrai) Department with an Executive Officer & local committee.',
      dailySchedule: 'Usha Pooja & Morning Abhisheka through Noon Mahapooja (till ~2:00 PM), Evening Pooja & Deeparadhane (4:00 PM – 9:00/9:30 PM; Friday extended till 10 PM).',
      worshipConduct: 'Devi worship centered on a sacred Linga form; famous for the giant ceremonial *Bappanadu Dholu* drum, Yakshagana patronage, and inclusive Jatre honors extended to Bappa Beary’s descendants.',
      prasadaAndAnnadana: 'Daily Theertha-Prasada distributed to all devotees; Annadana community meals are prominently served on auspicious Fridays, Navaratri & annual Brahmarathotsava.',
      visitorFacilities: 'Shambhavi riverfront precinct, shoe stand, seva counter, Mulki NH-66 highway access & festival parking.',
    },
    kn: {
      openingHours: 'ಬೆಳಗ್ಗೆ 5:30/6:00 – ಮಧ್ಯಾಹ್ನ 2:00 ಮತ್ತು ಸಂಜೆ 4:00 – ರಾತ್ರಿ 9:00/9:30 (ಶುಕ್ರವಾರ ರಾತ್ರಿ 10:00 ರವರೆಗೆ)',
      administration: 'ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಧಾರ್ಮಿಕ ದತ್ತಿ (ಮುಜರಾಯಿ) ಇಲಾಖೆ, ಕಾರ್ಯನಿರ್ವಹಣಾಧಿಕಾರಿ ಮತ್ತು ಆಡಳಿತ ಸಮಿತಿ.',
      dailySchedule: 'ಉಷಃಪೂಜೆಯಿಂದ ಮಧ್ಯಾಹ್ನ ಮಹಾಪೂಜೆ (~2:00), ಸಂಜೆ 4:00 – ರಾತ್ರಿ 9:00/9:30 ಪೂಜೆ (ಶುಕ್ರವಾರ ರಾತ್ರಿ 10 ರವರೆಗೆ).',
      worshipConduct: 'ಲಿಂಗರೂಪಿ ದುರ್ಗಾಪರಮೇಶ್ವರಿ ಆರಾಧನೆ; ಬೃಹತ್ ಬಪ್ಪನಾಡು ಡೋಲು ವಾದ್ಯ, ಯಕ್ಷಗಾನ ಸೇವೆ ಮತ್ತು ಬಪ್ಪ ಬ್ಯಾರಿ ಕುಟುಂಬಕ್ಕೆ ಜಾತ್ರೆಯ ಗೌರವ ಪ್ರಸಾದ ಪರಂಪರೆ.',
      prasadaAndAnnadana: 'ನಿತ್ಯ ತೀರ್ಥ-ಪ್ರಸಾದ ವಿತರಣೆ; ಪ್ರತಿ ಶುಕ್ರವಾರ, ನವರಾತ್ರಿ ಮತ್ತು ಬ್ರಹ್ಮರಥೋತ್ಸವದಂದು ವಿಶೇಷ ಅನ್ನದಾನ ಸೇವೆ.',
      visitorFacilities: 'ಪಾದರಕ್ಷೆ ನಿಲ್ದಾಣ, ಸೇವಾ ಕೌಂಟರ್, ಶಾಂಭವಿ ನದಿ ತೀರ ಮತ್ತು NH-66 ಮುಲ್ಕಿ ರಸ್ತೆ ಸಂಪರ್ಕ.',
    },
  },
  'kallu-leppada-basadi-moodbidri': {
    en: {
      openingHours: 'Main morning worship approx. 6:30 AM – 9:30 AM (confirm daytime caretaker opening via Moodbidri Jain Matha)',
      administration: 'Administered collectively under Shri Moodabidri Jain Matha (Bhattaraka Matha) and Jain Pet shrine trustees.',
      dailySchedule: 'Early-morning Abhisheka & Pooja to Bhagawan Sheetalanatha (Kallu Basadi) and adjoining shrines (~6:30–9:30 AM); locked mid-day for preservation.',
      worshipConduct: 'Traditional Digambara Jain daily Abhisheka & Aarati conducted by Matha-appointed archakas; showcases stone joinery and lime-stucco relief art.',
      prasadaAndAnnadana: 'Gandhodaka/Tirtha given after morning worship; pilgrim meals available at Moodbidri Jain Matha Bhojana Shala.',
      visitorFacilities: 'Free entry; best visited early morning (7:00–9:00 AM) on a walking loop from Guru Basadi.',
    },
    kn: {
      openingHours: 'ಬೆಳಗಿನ ಪೂಜೆ ಸು. 6:30 – 9:30 (ಹಗಲು ದರ್ಶನಕ್ಕೆ ಮೂಡುಬಿದಿರೆ ಜೈನ ಮಠದಲ್ಲಿ ವಿಚಾರಿಸಿ)',
      administration: 'ಶ್ರೀ ಮೂಡುಬಿದಿರೆ ಜೈನ ಮಠ ಮತ್ತು ಜೈನ ಪೇಟೆ ಬಸದಿ ಪಾರುಪತ್ತೇಗಾರರು.',
      dailySchedule: 'ಮುಂಜಾನೆ 6:30 – 9:30 ಶೀತಲನಾಥ ಸ್ವಾಮಿ ಅಭಿಷೇಕ ಮತ್ತು ನಿತ್ಯ ಪೂಜೆ; ನಂತರ ಸಂರಕ್ಷಣಾ ದೃಷ್ಟಿಯಿಂದ ಮುಚ್ಚಿರುತ್ತದೆ.',
      worshipConduct: 'ದಿಗಂಬರ ಜೈನ ನಿತ್ಯ ಅಭಿಷೇಕ ಮತ್ತು ಆರತಿ; ಕಲ್ಲಿನ ಮತ್ತು ಸುಣ್ಣದ ಗಾರೆಯ (ಲೆಪ್ಪ) ಶಿಲ್ಪಕಲೆ.',
      prasadaAndAnnadana: 'ಬೆಳಗಿನ ಪೂಜೆಯ ಬಳಿಕ ಗಂಧೋದಕ ಪ್ರಸಾದ; ಭೋಜನ ವ್ಯವಸ್ಥೆಗೆ ಜೈನ ಮಠದ ಧರ್ಮಶಾಲೆ ಸಂಪರ್ಕಿಸಿ.',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ; ಗುರು ಬಸದಿಯಿಂದ ಕಾಲ್ನಡಿಗೆಯಲ್ಲಿ ಬೆಳಗ್ಗೆ 7:00–9:00 ಕ್ಕೆ ಭೇಟಿ ನೀಡುವುದು ಉತ್ತಮ.',
    },
  },
  'mangalore-central-station-heritage': {
    en: {
      openingHours: 'Open 24 hours daily as an active railway terminus',
      administration: 'Owned and operated by Indian Railways (Southern Railway — Palakkad Division).',
      dailySchedule: '24/7 rail departures & arrivals; forecourt heritage facade best photographed morning/evening.',
      worshipConduct: 'Public historic railway monument (non-religious); operating continuously since 1907 CE.',
      visitorFacilities: 'Free exterior forecourt access, retiring rooms, cloakroom, pre-paid auto/taxi stand, 400 m from Hampankatta bus stand.',
    },
    kn: {
      openingHours: 'ದಿನದ 24 ಗಂಟೆಯೂ ತೆರೆದಿರುವ ಸಕ್ರಿಯ ರೈಲು ನಿಲ್ದಾಣ',
      administration: 'ಭಾರತೀಯ ರೈಲ್ವೆ (ದಕ್ಷಿಣ ರೈಲ್ವೆ — ಪಾಲಕ್ಕಾಡ್ ವಿಭಾಗ) ಆಡಳಿತ.',
      dailySchedule: '24/7 ರೈಲು ಸಂಚಾರ; ಮುಂಭಾಗದ 1907ರ ಕಟ್ಟಡ ವೀಕ್ಷಣೆಗೆ ಬೆಳಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ಸೂಕ್ತ.',
      worshipConduct: 'ಐತಿಹಾಸಿಕ ಸಾರ್ವಜನಿಕ ರೈಲ್ವೆ ಸ್ಮಾರಕ.',
      visitorFacilities: 'ಉಚಿತ ಹೊರ ಆವರಣ ಪ್ರವೇಶ, ವಿಶ್ರಾಂತಿ ಕೊಠಡಿ, ಆಟೋ/ಟ್ಯಾಕ್ಸಿ ನಿಲ್ದಾಣ ಮತ್ತು ಹಂಪನಕಟ್ಟೆ ಬಸ್ ಸಂಪರ್ಕ.',
    },
  },
  'ullal-sayyid-madani-dargah': {
    en: {
      openingHours: 'Open daily approx. 9:00 AM – 6:00 PM for Ziyarat (extended hours during prayer times & Friday gatherings)',
      administration: 'Managed by the Seyyid Madani Dargah Committee / Ullal Juma Masjid Management overseeing charitable schools, clinics & Uroos.',
      dailySchedule: 'Daily Ziyarat visitation, five daily mosque prayers, special Thursday/Friday night prayers, and the grand quinquennial (5-year) Ullal Uroos.',
      worshipConduct: 'Inclusive Sufi shrine revered by pilgrims of all faiths; visitors cover heads, dress modestly, remove shoes, and observe peaceful Ziyarat prayers.',
      prasadaAndAnnadana: 'The Dargah Committee runs active community welfare & feeding programs—regular Niyaz / charity meal distributions on Fridays and holy nights, scaling to lakhs of free meals during the 5-yearly Uroos.',
      visitorFacilities: 'Shoe deposit, ablution facilities, guest pilgrim block, Ullal bus access (500 m).',
    },
    kn: {
      openingHours: 'ಪ್ರತಿದಿನ ಬೆಳಗ್ಗೆ ~9:00 – ಸಂಜೆ 6:00 ಜಿಯಾರತ್ ದರ್ಶನ (ಪ್ರಾರ್ಥನಾ ವೇಳೆ ಮತ್ತು ಶುಕ್ರವಾರ ವಿಸ್ತರಿತ ಸಮಯ)',
      administration: 'ಸಯ್ಯದ್ ಮದನಿ ದರ್ಗಾ ಸಮಿತಿ / ಉಳ್ಳಾಲ ಜುಮ್ಮಾ ಮಸೀದಿ ಆಡಳಿತ ಮಂಡಳಿ.',
      dailySchedule: 'ದೈನಂದಿನ ಜಿಯಾರತ್, ಐದು ಹೊತ್ತಿನ ನಮಾಜ್, ಗುರುವಾರ/ಶುಕ್ರವಾರ ವಿಶೇಷ ಪ್ರಾರ್ಥನೆ ಮತ್ತು ಐದು ವರ್ಷಕ್ಕೊಮ್ಮೆ ಉಳ್ಳಾಲ ಉರೂಸ್.',
      worshipConduct: 'ಎಲ್ಲಾ ಧರ್ಮಗಳ ಭಕ್ತರೂ ಭೇಟಿ ನೀಡುವ ಸೂಫಿ ಕ್ಷೇತ್ರ; ಪಾದರಕ್ಷೆ ಬಿಟ್ಟು, ತಲೆಗೆ ವಸ್ತ್ರ ಧರಿಸಿ ಶಾಂತವಾಗಿ ಜಿಯಾರತ್ ನಡೆಸಲಾಗುತ್ತದೆ.',
      prasadaAndAnnadana: 'ಸಮಿತಿಯಿಂದ ಸಮಾಜ ಕಲ್ಯಾಣ ಮತ್ತು ಶುಕ್ರವಾರ/ವಿಶೇಷ ರಾತ್ರಿಗಳಲ್ಲಿ ನಿಯಾಜ್ ಅನ್ನದಾನ; 5 ವರ್ಷಕ್ಕೊಮ್ಮೆ ನಡೆಯುವ ಉರೂಸ್‌ನಲ್ಲಿ ಲಕ್ಷಾಂತರ ಜನರಿಗೆ ಮಹಾ ಅನ್ನದಾನ.',
      visitorFacilities: 'ಪಾದರಕ್ಷೆ ನಿಲ್ದಾಣ, ವಝು ಸೌಲಭ್ಯ, ಯಾತ್ರಿಕರ ವಸತಿ ಮತ್ತು ಉಳ್ಳಾಲ ಬಸ್ ಸಂಪರ್ಕ.',
    },
  },
  'alvas-vidyagiri-cultural-complex': {
    en: {
      openingHours: 'Campus grounds accessible daytime (~8:00 AM – 6:00 PM); cultural festival stages open late evenings during Nudisiri/Virasat',
      administration: 'Established and administered by Alva’s Education Foundation (Moodbidri) led by Dr. M. Mohan Alva.',
      dailySchedule: 'Educational campus daytime access (register at security gate); multi-day literary & classical/folk arts programmes during winter festival seasons.',
      worshipConduct: 'Educational & cultural landmark (non-worship); hosts Kannada literary conventions (Nudisiri) and national classical/folk performances (Virasat).',
      visitorFacilities: 'Free festival entry during public cultural programmes, outdoor sculpture park, NH-169 Vidyagiri bus stop.',
    },
    kn: {
      openingHours: 'ಹಗಲು ~8:00 AM – 6:00 PM (ನುಡಿಸಿರಿ/ವಿರಾಸತ್ ಉತ್ಸವಗಳ ವೇಳೆ ರಾತ್ರಿವರೆಗೂ ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳು)',
      administration: 'ಡಾ. ಎಂ. ಮೋಹನ್ ಆಳ್ವರ ನೇತೃತ್ವದ ಆಳ್ವಾಸ್ ಶಿಕ್ಷಣ ಪ್ರತಿಷ್ಠಾನ (ಮೂಡುಬಿದಿರೆ).',
      dailySchedule: 'ಹಗಲಿನಲ್ಲಿ ಭದ್ರತಾ ಗೇಟ್ ನೋಂದಣಿಯೊಂದಿಗೆ ಆವರಣ ವೀಕ್ಷಣೆ; ಚಳಿಗಾಲದ ಉತ್ಸವಗಳಲ್ಲಿ ಬಹುದಿನದ ಸಾಹಿತ್ಯ–ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮ.',
      worshipConduct: 'ಶಿಕ್ಷಣ, ಸಾಹಿತ್ಯ ಮತ್ತು ಜಾನಪದ–ಶಾಸ್ತ್ರೀಯ ಕಲಾ ಆವರಣ.',
      visitorFacilities: 'ಸಾರ್ವಜನಿಕ ಉತ್ಸವಗಳಿಗೆ ಉಚಿತ ಪ್ರವೇಶ, ಶಿಲ್ಪಕಲಾ ಉದ್ಯಾನ ಮತ್ತು NH-169 ಬಸ್ ನಿಲ್ದಾಣ.',
    },
  },
  'venkataramana-carstreet-pushkarini': {
    en: {
      openingHours: 'Viewable daily during Car Street Venkataramana Temple hours (6:00 AM – 1:00 PM & 6:00 PM – 8:30 PM)',
      administration: 'Maintained under the Sri Venkataramana Temple (Car Street) GSB Board of Trustees.',
      dailySchedule: 'Perimeter viewable daily; hosts ceremonial *Okuli* and festival water immersions during Kodiyal Teru.',
      worshipConduct: 'Historic urban stepped temple tank (*Pushkarini*) serving temple rituals and groundwater recharge; keep steps clean and plastic-free.',
      visitorFacilities: 'Free viewing beside Car Street temple lane; nearest bus hub Hampankatta (1.2 km).',
    },
    kn: {
      openingHours: 'ಕಾರ್ ಸ್ಟ್ರೀಟ್ ವೆಂಕಟರಮಣ ದೇವಸ್ಥಾನದ ವೇಳೆಯಲ್ಲಿ (ಬೆಳಗ್ಗೆ 6–1 ಮತ್ತು ಸಂಜೆ 6–8:30)',
      administration: 'ಶ್ರೀ ವೆಂಕಟರಮಣ ದೇವಸ್ಥಾನ (ಕಾರ್ ಸ್ಟ್ರೀಟ್) ಟ್ರಸ್ಟಿ ಮಂಡಳಿ ನಿರ್ವಹಣೆ.',
      dailySchedule: 'ಪ್ರತಿದಿನ ದಂಡೆಯಿಂದ ವೀಕ್ಷಿಸಬಹುದು; ಕೊಡಿಯಾಲ್ ತೇರು ಮತ್ತು ಓಕುಳಿ ಸಮಯದಲ್ಲಿ ವಿಶೇಷ ಆಚರಣೆ.',
      worshipConduct: 'ದೇವಾಲಯದ ಧಾರ್ಮಿಕ ಸ್ನಾನ ಮತ್ತು ಅಂತರ್ಜಲ ಸಂರಕ್ಷಣೆಗೆ ಮೀಸಲಾದ ಐತಿಹಾಸಿಕ ಮೆಟ್ಟಿಲು ಪುಷ್ಕರಣಿ.',
      visitorFacilities: 'ಉಚಿತ ವೀಕ್ಷಣೆ; ಕಾರ್ ಸ್ಟ್ರೀಟ್ ರಥಬೀದಿ ಪಕ್ಕದಲ್ಲಿದೆ.',
    },
  },
  'kavoor-mahalingeshwara-temple-tank': {
    en: {
      openingHours: 'Temple & Kalyani tank perimeter open daily morning (~6:00 AM – 12:30 PM) & evening (~5:00 PM – 8:00 PM)',
      administration: 'Kavoor Sri Mahalingeshwara Temple functions under the Karnataka Muzrai (Endowments) Department and local managing committee.',
      dailySchedule: 'Daily Shiva Pooja, Abhisheka & Noon Mahapooja; special rituals on Pradosha, Sankramana, Maha Shivaratri & Kavoor Jatre.',
      worshipConduct: '600+ year-old Shaiva shrine & laterite stepped *Kalyani*; devotees offer prayers for dosha remedies and circumambulate the sacred spring tank.',
      prasadaAndAnnadana: 'Traditional Theertha-Prasada distributed following daily afternoon pooja; festival Annadana during Maha Shivaratri & Kavoor Jatre.',
      visitorFacilities: 'Free entry, red-laterite stepped tank, adjacent Kavoor Lake walking park, Kavoor Junction bus stop (400 m).',
    },
    kn: {
      openingHours: 'ದೇವಸ್ಥಾನ ಮತ್ತು ಕಲ್ಯಾಣಿ ಬೆಳಗ್ಗೆ ~6:00–12:30 ಮತ್ತು ಸಂಜೆ ~5:00–8:00',
      administration: 'ಕರ್ನಾಟಕ ಮುಜರಾಯಿ ಇಲಾಖೆ ಮತ್ತು ಕಾವೂರು ಮಹಾಲಿಂಗೇಶ್ವರ ದೇವಸ್ಥಾನ ಆಡಳಿತ ಸಮಿತಿ.',
      dailySchedule: 'ನಿತ್ಯ ಶಿವಪೂಜೆ, ಅಭಿಷೇಕ, ಮಧ್ಯಾಹ್ನ ಮಹಾಪೂಜೆ; ಪ್ರದೋಷ, ಸಂಕ್ರಮಣ, ಶಿವರಾತ್ರಿ ಮತ್ತು ಕಾವೂರು ಜಾತ್ರೆಯಂದು ವಿಶೇಷ ಪೂಜೆ.',
      worshipConduct: '600ಕ್ಕೂ ಹೆಚ್ಚು ವರ್ಷದ ಪ್ರಾಚೀನ ಶಿವ ಕ್ಷೇತ್ರ ಮತ್ತು ಕೆಂಪು ಜಂಬಿಟ್ಟಿಗೆ ಕಲ್ಯಾಣಿ; ದೋಷ ನಿವಾರಣಾ ಪೂಜೆ ಮತ್ತು ಪ್ರದಕ್ಷಿಣೆ.',
      prasadaAndAnnadana: 'ಮಧ್ಯಾಹ್ನ ಪೂಜೆಯ ನಂತರ ತೀರ್ಥ-ಪ್ರಸಾದ ವಿತರಣೆ; ಶಿವರಾತ್ರಿ ಮತ್ತು ಕಾವೂರು ಜಾತ್ರೆಯಂದು ಅನ್ನದಾನ.',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ, ಜಂಬಿಟ್ಟಿಗೆ ಮೆಟ್ಟಿಲು ಕಲ್ಯಾಣಿ, ಪಕ್ಕದ ಕಾವೂರು ಕೆರೆ ಪಾರ್ಕ್ ಮತ್ತು ಬಸ್ ಸಂಪರ್ಕ.',
    },
  },
  'kavoor-kere-heritage-lake': {
    en: {
      openingHours: 'Open daily 6:00 AM – 8:30 AM and 4:30 PM – 6:30 PM (morning & evening walking hours)',
      administration: 'Maintained under Mangaluru City Corporation (MCC) urban lake conservation initiatives.',
      dailySchedule: 'Morning and evening public walking, birdwatching, and community green stewardship.',
      worshipConduct: 'Ecological urban freshwater wetland (non-religious); no swimming, fishing, or plastic litter allowed.',
      visitorFacilities: 'Free public entry, stone-pitched walking trail, benches, 300 m from Kavoor Junction.',
    },
    kn: {
      openingHours: 'ಪ್ರತಿದಿನ ಬೆಳಗ್ಗೆ 6:00 – 8:30 ಮತ್ತು ಸಂಜೆ 4:30 – 6:30',
      administration: 'ಮಂಗಳೂರು ಮಹಾನಗರ ಪಾಲಿಕೆ (MCC) ನಗರ ಕೆರೆ ಸಂರಕ್ಷಣಾ ನಿರ್ವಹಣೆ.',
      dailySchedule: 'ಬೆಳಗ್ಗೆ ಮತ್ತು ಸಂಜೆ ಸಾರ್ವಜನಿಕ ನಡಿಗೆ ಹಾಗೂ ಪಕ್ಷಿ ವೀಕ್ಷಣೆ.',
      worshipConduct: 'ಸಿಹಿನೀರಿನ ಪರಿಸರ ಸಂರಕ್ಷಣಾ ಕೆರೆ (ಪ್ಲಾಸ್ಟಿಕ್ ಮತ್ತು ಈಜು ನಿಷೇಧ).',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ, ನಡಿಗೆ ಪಥ, ಆಸನಗಳು ಮತ್ತು ಕಾವೂರು ಜಂಕ್ಷನ್ ಬಸ್ ನಿಲ್ದಾಣ.',
    },
  },
  'tannirbhavi-beach-promenade': {
    en: {
      openingHours: 'Beach: 7:00 AM – 7:00 PM daily; Sultan Battery passenger ferry operates during daytime hours',
      administration: 'Beach maintained under Dakshina Kannada coastal tourism with stationed lifeguards; adjacent Tree Park managed by Karnataka Forest Department; ferry run locally (~₹15/person).',
      dailySchedule: 'Daytime coastal visits & sunset gatherings (4:00–6:30 PM); ferry crossing from Sultan Battery takes ~5 minutes.',
      worshipConduct: 'Coastal recreation & heritage sandspit (non-religious); obey red-flag surf advisories and lifeguard whistles.',
      visitorFacilities: 'Free beach access (nominal parking/Tree Park entry fee), lifeguards, wooden boardwalk, ferry jetty (~₹15).',
    },
    kn: {
      openingHours: 'ಪ್ರತಿದಿನ ಬೆಳಗ್ಗೆ 7:00 – ಸಂಜೆ 7:00 (ಸುಲ್ತಾನ್ ಬತ್ತೇರಿ ದೋಣಿ ಸೇವೆ ಹಗಲಿನಲ್ಲಿ ಲಭ್ಯ)',
      administration: 'ಜಿಲ್ಲಾ ಪ್ರವಾಸೋದ್ಯಮ ಮತ್ತು ಜೀವರಕ್ಷಕ ತಂಡ; ಪಕ್ಕದ ವೃಕ್ಷ ಉದ್ಯಾನ ಕರ್ನಾಟಕ ಅರಣ್ಯ ಇಲಾಖೆ ವ್ಯಾಪ್ತಿಯಲ್ಲಿದೆ; ದೋಣಿ ಶುಲ್ಕ ~₹15.',
      dailySchedule: 'ಹಗಲು ಪ್ರವಾಸ ಮತ್ತು ಸಂಜೆ ಸೂರ್ಯಾಸ್ತ ವೀಕ್ಷಣೆ (4:00–6:30 PM).',
      worshipConduct: 'ಕರಾವಳಿ ಸಾರ್ವಜನಿಕ ತಾಣ; ಸಮುದ್ರದ ಅಲೆಗಳ ಬಗ್ಗೆ ಜೀವರಕ್ಷಕರ ಸೂಚನೆ ಪಾಲಿಸಬೇಕು.',
      visitorFacilities: 'ಉಚಿತ ಬೀಚ್ ಪ್ರವೇಶ, ದೋಣಿ ಜೆಟ್ಟಿ (~₹15), ಮರದ ನಡಿಗೆ ಪಥ ಮತ್ತು ವೃಕ್ಷ ಉದ್ಯಾನ.',
    },
  },
  'polali-jatre-fairground': {
    en: {
      openingHours: 'Open daily; major Jatre bazaar & Polali Chendu crowds assemble March–April',
      administration: 'Coordinated by the Sri Rajarajeshwari Devasthana Trust & local Bantwal Panchayat festival committees.',
      dailySchedule: 'Quiet river-valley ground most of the year; bustling month-long religious & rural craft fair culminating in 5 days of Chendu matches.',
      worshipConduct: 'Sacred temple fairground hosting the historic *Polali Chendu* ritual leather-ball match between neighbouring villages as devotion to Goddess Rajarajeshwari.',
      visitorFacilities: 'Free fairground access, adjacent Polali Temple Annadana dining hall, seasonal bus stops & parking.',
    },
    kn: {
      openingHours: 'ಪ್ರತಿದಿನ ಮುಕ್ತ; ಮಾರ್ಚ್–ಏಪ್ರಿಲ್ ಜಾತ್ರೆ ಮತ್ತು ಪೊಳಲಿ ಚೆಂಡು ವೇಳೆ ಮಹಾ ಜನಸಂದಣಿ',
      administration: 'ಪೊಳಲಿ ಶ್ರೀ ರಾಜರಾಜೇಶ್ವರಿ ದೇವಸ್ಥಾನ ಟ್ರಸ್ಟ್ ಮತ್ತು ಸ್ಥಳೀಯ ಜಾತ್ರಾ ಸಮಿತಿ.',
      dailySchedule: 'ಮಾರ್ಚ್–ಏಪ್ರಿಲ್‌ನಲ್ಲಿ ಒಂದು ತಿಂಗಳ ಜಾತ್ರೆ ಮತ್ತು ಕೊನೆಯ ಐದು ದಿನಗಳ ಪೊಳಲಿ ಚೆಂಡು ಕ್ರೀಡೆ.',
      worshipConduct: 'ದೇವಿಯ ಆರಾಧನೆಯ ಭಾಗವಾಗಿ ಸುತ್ತಮುತ್ತಲ ಗ್ರಾಮಗಳ ನಡುವೆ ನಡೆಯುವ ಪವಿತ್ರ ಪೊಳಲಿ ಚೆಂಡು ಉತ್ಸವ.',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ, ಪಕ್ಕದ ದೇವಸ್ಥಾನದಲ್ಲಿ ನಿತ್ಯ ಅನ್ನದಾನ ಮತ್ತು ತಾತ್ಕಾಲಿಕ ಜಾತ್ರಾ ಮಳಿಗೆಗಳು.',
    },
  },
  'karkala-bahubali-chaturmukha-basadi': {
    en: {
      openingHours: 'Daily 8:00 AM – 6:00 PM (some seasons up to 8:00 PM; best climbed before midday heat)',
      administration: 'Managed under Jain Math Karkala (Bhattaraka Pattacharyavarya) and Mahamastakabhisheka Samithi alongside ASI monument protection.',
      dailySchedule: 'Daily morning & afternoon darshan and basic Archana; 12-yearly Mahamastakabhisheka anointing ceremony & periodic Pada Pooja.',
      worshipConduct: 'Digambara Jain veneration atop Gommata Betta (climb ~150–500 granite steps); priests perform daily morning worship and festive Abhishekams.',
      prasadaAndAnnadana: 'Sacred Gandhodaka / Tirtha after puja; pilgrim meals arranged during Mahamastakabhisheka and via Karkala Jain Matha hospitality desk.',
      visitorFacilities: 'Free ASI monument entry, shoe rack at hill base, drinking water, steps handrail, frequent Moodbidri–Karkala buses.',
    },
    kn: {
      openingHours: 'ಪ್ರತಿದಿನ ಬೆಳಗ್ಗೆ 8:00 – ಸಂಜೆ 6:00 (ಬಿಸಿಲಿನ ಮುನ್ನ ಬೆಳಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ಏರುವುದು ಉತ್ತಮ)',
      administration: 'ಕಾರ್ಕಳ ಜೈನ ಮಠ, ಬಾಹುಬಲಿ ಮಹಾಮಸ್ತಕಾಭಿಷೇಕ ಸಮಿತಿ ಮತ್ತು ASI ಸ್ಮಾರಕ ಸಂರಕ್ಷಣೆ.',
      dailySchedule: 'ಪ್ರತಿದಿನ ಬೆಳಗ್ಗೆ ಮತ್ತು ಮಧ್ಯಾಹ್ನ ದರ್ಶನ ಹಾಗೂ ಪೂಜೆ; ಪ್ರತಿ 12 ವರ್ಷಕ್ಕೊಮ್ಮೆ ಮಹಾಮಸ್ತಕಾಭಿಷೇಕ.',
      worshipConduct: 'ಗೊಮ್ಮಟ ಬೆಟ್ಟದ ಮೆಟ್ಟಿಲುಗಳನ್ನು ಏರಿ 42 ಅಡಿ ಏಕಶಿಲಾ ಬಾಹುಬಲಿ ದರ್ಶನ; ಪಾದಪೂಜೆ ಮತ್ತು ನಿತ್ಯ ಅಭಿಷೇಕ.',
      prasadaAndAnnadana: 'ಪೂಜೆಯ ನಂತರ ಗಂಧೋದಕ ಪ್ರಸಾದ; ಉತ್ಸವಗಳಲ್ಲಿ ಅನ್ನದಾನ ವ್ಯವಸ್ಥೆ (ಕಾರ್ಕಳ ಜೈನ ಮಠದಲ್ಲಿ ವಿಚಾರಿಸಿ).',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ, ಬೆಟ್ಟದ ಬುಡದಲ್ಲಿ ಪಾದರಕ್ಷೆ ನಿಲ್ದಾಣ, ಕುಡಿಯುವ ನೀರು ಮತ್ತು ಕಾರ್ಕಳ ಬಸ್ ಸಂಪರ್ಕ.',
    },
  },
  'venur-bahubali-phulguni-heritage': {
    en: {
      openingHours: 'Daily 6:00 AM – 6:30 PM',
      administration: 'Administered by Shri Digambara Jain Teertha Kshethra Samithi, Venur, working alongside the traditional Ajila royal family descendants.',
      dailySchedule: 'Daily morning Abhisheka & Archana, daytime darshan along Phalguni bank; annual Pada Pooja on Phalguna Shuddha Poornima (15th day).',
      worshipConduct: 'Digambara Jain reverence before the 35-ft 1604 CE monolith; periodic Mahamastakabhisheka & annual Pada Pooja rituals.',
      prasadaAndAnnadana: 'Sacred Tirtha/Gandhodaka after daily rituals; community meals arranged during annual festivals and Mahamastakabhisheka.',
      visitorFacilities: 'Free entry, riverside open courtyard, Venur bus stand 400 m away.',
    },
    kn: {
      openingHours: 'ಪ್ರತಿದಿನ ಬೆಳಗ್ಗೆ 6:00 – ಸಂಜೆ 6:30',
      administration: 'ಶ್ರೀ ದಿಗಂಬರ ಜೈನ ತೀರ್ಥ ಕ್ಷೇತ್ರ ಸಮಿತಿ, ವೇಣೂರು ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಅಜಿಲ ಅರಸು ಕುಟುಂಬದ ಪೋಷಣೆ.',
      dailySchedule: 'ಪ್ರತಿದಿನ ಬೆಳಗಿನ ಅಭಿಷೇಕ–ಪೂಜೆ ಮತ್ತು ಹಗಲು ದರ್ಶನ; ಫಾಲ್ಗುಣ ಶುದ್ಧ ಪೂರ್ಣಿಮೆಯಂದು ವಾರ್ಷಿಕ ಪಾದಪೂಜೆ.',
      worshipConduct: '1604ರ 35 ಅಡಿ ಬಾಹುಬಲಿ ಏಕಶಿಲಾ ಮೂರ್ತಿಗೆ ದಿಗಂಬರ ಜೈನ ಪೂಜೆ ಮತ್ತು ಪಾದಪೂಜೆ.',
      prasadaAndAnnadana: 'ನಿತ್ಯ ಪೂಜೆಯ ನಂತರ ತೀರ್ಥ ಪ್ರಸಾದ; ವಾರ್ಷಿಕ ಉತ್ಸವ ಮತ್ತು ಮಹಾಮಸ್ತಕಾಭಿಷೇಕದಂದು ಅನ್ನದಾನ.',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ, ಫಲ್ಗುಣಿ ನದಿ ತೀರ ಪ್ರಾಂಗಣ ಮತ್ತು ವೇಣೂರು ಬಸ್ ನಿಲ್ದಾಣ.',
    },
  },
  'jamalabad-fort-belthangady': {
    en: {
      openingHours: 'Daily 6:00 AM – 5:00/6:00 PM trek window (typically closed June–September peak monsoon due to slippery rock steps)',
      administration: 'Protected monument under Archaeological Survey of India (ASI) / State Archaeology; entry trek regulated by Karnataka Forest Department.',
      dailySchedule: 'Checkpost opens ~6:00 AM (entry ~₹40–50/person); ~1.5 hr climb up ~1,876 rock-cut steps; all hikers must descend before sunset cutoff.',
      worshipConduct: '1794 CE Tipu Sultan hill fortress (non-religious trek); preserves cannon ramparts, summit granary ruins & rainwater cisterns.',
      visitorFacilities: 'Forest checkpost & parking at Killur base (~₹40–50 entry), rock-cut steps with minimal railing; carry 2+ litres water (no shops on summit).',
    },
    kn: {
      openingHours: 'ಪ್ರತಿದಿನ ಬೆಳಗ್ಗೆ 6:00 – ಸಂಜೆ 5:00/6:00 ಚಾರಣ ಸಮಯ (ಜೂನ್–ಸೆಪ್ಟೆಂಬರ್ ಮಳೆಗಾಲದಲ್ಲಿ ನಿರ್ಬಂಧಿತ)',
      administration: 'ಭಾರತೀಯ ಪುರಾತತ್ವ ಇಲಾಖೆ (ASI) ಸ್ಮಾರಕ ಮತ್ತು ಕರ್ನಾಟಕ ಅರಣ್ಯ ಇಲಾಖೆ ಪ್ರವೇಶ ನಿಯಂತ್ರಣ.',
      dailySchedule: 'ಬೆಳಗ್ಗೆ 6:00 ಕ್ಕೆ ಚೆಕ್‌ಪೋಸ್ಟ್ ಆರಂಭ (ಪ್ರವೇಶ ~₹40–50); 1,876 ಕಲ್ಲಿನ ಮೆಟ್ಟಿಲು ಏರಲು ಸು. 1.5 ಗಂಟೆ; ಸಂಜೆಯೊಳಗೆ ಇಳಿಯಬೇಕು.',
      worshipConduct: '1794ರ ಟಿಪ್ಪು ಸುಲ್ತಾನ್ ಗಿರಿಕೋಟೆ ಚಾರಣ ತಾಣ (ಧಾರ್ಮಿಕ ಪೂಜಾ ತಾಣವಲ್ಲ).',
      visitorFacilities: 'ಕಿಲ್ಲೂರು ಬುಡದಲ್ಲಿ ಅರಣ್ಯ ತಪಾಸಣಾ ಗೇಟ್ ಮತ್ತು ಪಾರ್ಕಿಂಗ್; ಬೆಟ್ಟದ ಮೇಲೆ ಅಂಗಡಿಗಳಿಲ್ಲದ್ದರಿಂದ ಸಾಕಷ್ಟು ಕುಡಿಯುವ ನೀರು ಕೊಂಡೊಯ್ಯಿರಿ.',
    },
  },
  'anekere-basadi-lake-karkala': {
    en: {
      openingHours: 'Lake bank open 6:30 AM – 6:30 PM; Island Padmavathi Jala Basadi open approx. 9:00 AM – 12:30 PM & late afternoon till 5:30 PM (afternoon lunch break)',
      administration: 'Administered under Karkala Jain Temple Trusts & Karkala Jain Matha administration; lake basin maintained locally.',
      dailySchedule: 'Morning Nitya Pooja (~9:00 AM – 12:30 PM), afternoon closure (~1:00–3:30 PM), late-afternoon darshan till 5:30 PM.',
      worshipConduct: 'Unique 1545 CE island Chaturmukha Basadi housing Tirthankaras Parshvanatha, Adinatha, Mahavira & Goddess Padmavati (special Friday prayers).',
      prasadaAndAnnadana: 'Tirtha/Gandhodaka after daily worship; no regular daily kitchen on the island—confirm pilgrim dining at Karkala Jain Matha.',
      visitorFacilities: 'Free entry, stone causeway bridge to island shrine, lakeside bund trail 1 km from Karkala bus stand.',
    },
    kn: {
      openingHours: 'ಕೆರೆ ತೀರ 6:30 AM – 6:30 PM; ದ್ವೀಪ ಜಲ ಬಸದಿ ಬೆಳಗ್ಗೆ 9:00 – 12:30 ಮತ್ತು ಸಂಜೆ 5:30 ರವರೆಗೆ (ಮಧ್ಯಾಹ್ನ ವಿರಾಮ)',
      administration: 'ಕಾರ್ಕಳ ಜೈನ ಮಠ ಮತ್ತು ಸ್ಥಳೀಯ ಜೈನ ದೇವಸ್ಥಾನ ಟ್ರಸ್ಟ್.',
      dailySchedule: 'ಬೆಳಗ್ಗೆ 9:00 – 12:30 ನಿತ್ಯ ಪೂಜೆ, ಮಧ್ಯಾಹ್ನ ವಿರಾಮ, ಸಂಜೆ 5:30 ರವರೆಗೆ ದರ್ಶನ.',
      worshipConduct: '1545ರ ಕೆರೆ ಮಧ್ಯದ ಚತುರ್ಮುಖ ಪದ್ಮಾವತಿ ಜಲ ಬಸದಿಯಲ್ಲಿ ತೀರ್ಥಂಕರರ ಮತ್ತು ಪದ್ಮಾವತಿ ದೇವಿಯ ಪೂಜೆ (ಶುಕ್ರವಾರ ವಿಶೇಷ).',
      prasadaAndAnnadana: 'ಪೂಜೆಯ ನಂತರ ತೀರ್ಥ ಪ್ರಸಾದ; ದ್ವೀಪದಲ್ಲಿ ಭೋಜನ ಶಾಲೆಯಿಲ್ಲ (ಕಾರ್ಕಳ ಜೈನ ಮಠದಲ್ಲಿ ವಿಚಾರಿಸಿ).',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ, ದ್ವೀಪಕ್ಕೆ ಕಲ್ಲಿನ ಸೇತುವೆ ದಾರಿ ಮತ್ತು ಕಾರ್ಕಳ ಬಸ್ ನಿಲ್ದಾಣದಿಂದ 1 ಕಿ.ಮೀ.',
    },
  },
  'naravi-suryanarayana-temple': {
    en: {
      openingHours: 'Mon–Sat: 6:00 AM – 12:00 PM & 5:00 PM – 8:30 PM; Sundays (Surya day): 5:30 AM – 1:00 PM & 5:00 PM – 8:30 PM',
      administration: 'Managed by a hereditary/local administrative committee under the supervision of the Karnataka Muzrai / Endowments Department.',
      dailySchedule: 'Milk Abhishekam (6:15 AM), Morning Mahamangalarathi (8:00 AM); Sundays feature special Abhishekams & Mahamangalarathi around 9:00 AM; Evening Pooja (5:00–8:30 PM).',
      worshipConduct: 'Rare coastal Surya (Sun God) Vedic worship; Sunday mornings and Ratha Saptami (Jan–Feb) draw large pilgrim gatherings.',
      prasadaAndAnnadana: 'Theertha and customary temple Prasada distributed after morning rituals (especially plentiful on Sundays); sponsor-arranged Annadana meals can be coordinated in advance with the temple office.',
      visitorFacilities: 'Free entry, riverside forest stream setting, shoe counter, Naravi bus stand 300 m away.',
    },
    kn: {
      openingHours: 'ಸೋಮ–ಶನಿ: ಬೆಳಗ್ಗೆ 6:00–12:00 ಮತ್ತು ಸಂಜೆ 5:00–8:30; ಭಾನುವಾರ: ಬೆಳಗ್ಗೆ 5:30–1:00 ಮತ್ತು ಸಂಜೆ 5:00–8:30',
      administration: 'ಕರ್ನಾಟಕ ಮುಜರಾಯಿ ಇಲಾಖೆ ವ್ಯಾಪ್ತಿಯ ಅನುವಂಶಿಕ ಮತ್ತು ಸ್ಥಳೀಯ ಆಡಳಿತ ಸಮಿತಿ.',
      dailySchedule: 'ಬೆಳಗ್ಗೆ 6:15 ಕ್ಷೀರಾಭಿಷೇಕ, 8:00 ಮಹಾಮಂಗಳಾರತಿ; ಭಾನುವಾರ 9:00ಕ್ಕೆ ವಿಶೇಷ ಅಭಿಷೇಕ ಮತ್ತು ಮಹಾಮಂಗಳಾರತಿ.',
      worshipConduct: 'ಪಶ್ಚಿಮ ಘಟ್ಟದ ತಪ್ಪಲಿನ ಅಪರೂಪದ ಸೂರ್ಯ ದೇವರ ಆರಾಧನೆ; ಭಾನುವಾರ ಮತ್ತು ರಥಸಪ್ತಮಿಯಂದು ವಿಶೇಷ ಪೂಜೆ.',
      prasadaAndAnnadana: 'ಬೆಳಗಿನ ಪೂಜೆಯ ನಂತರ (ವಿಶೇಷವಾಗಿ ಭಾನುವಾರ) ತೀರ್ಥ-ಪ್ರಸಾದ ವಿತರಣೆ; ಪ್ರಾಯೋಜಿತ ಅನ್ನದಾನಕ್ಕೆ ಕಚೇರಿಯಲ್ಲಿ ಮುಂಚಿತವಾಗಿ ಸಂಪರ್ಕಿಸಿ.',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ, ಪಾದರಕ್ಷೆ ನಿಲ್ದಾಣ ಮತ್ತು ನಾರಾವಿ ಬಸ್ ನಿಲ್ದಾಣದಿಂದ 300 ಮೀ.',
    },
  },
  'miyar-kambala-ramasamudra-fairground': {
    en: {
      openingHours: 'Open public ground daily; annual Lava-Kusha Jodukere Kambala spans a 24-hour winter weekend (Dec–Feb)',
      administration: 'Organized by the Miyar Lava-Kusha Jodukere Kambala Samiti alongside local Karkala municipal/village authorities.',
      dailySchedule: 'Quiet roadside agrarian lake basin most of the year; full day-and-night buffalo races, bazaar & folk drumming on annual Kambala weekend.',
      worshipConduct: 'Traditional Tulunadu agrarian ritual sport; buffalo pairs receive blessings at host Guttu shrines before competing along twin slush tracks.',
      visitorFacilities: 'Free public spectator access along embankments, NH-169 roadside bus stop (Miyar Cross).',
    },
    kn: {
      openingHours: 'ಪ್ರತಿದಿನ ಸಾರ್ವಜನಿಕರಿಗೆ ಮುಕ್ತ; ಡಿಸೆಂಬರ್–ಫೆಬ್ರವರಿ ಚಳಿಗಾಲದಲ್ಲಿ ವಾರ್ಷಿಕ 24 ಗಂಟೆಗಳ ಕಂಬಳ ಸ್ಪರ್ಧೆ',
      administration: 'ಮಿಯಾರು ಲವ-ಕುಶ ಜೋಡುಕರೆ ಕಂಬಳ ಸಮಿತಿ ಮತ್ತು ಸ್ಥಳೀಯ ಪಂಚಾಯತ್/ಪುರಸಭೆ ಸಹಕಾರ.',
      dailySchedule: 'ಚಳಿಗಾಲದ ನಿಗದಿತ ವಾರಾಂತ್ಯದಲ್ಲಿ ಹಗಲು-ರಾತ್ರಿ ಕಂಬಳ ಕೋಣಗಳ ಓಟ ಮತ್ತು ಜಾತ್ರೆ.',
      worshipConduct: 'ಕೃಷಿ ಪರಂಪರೆಯ ಪವಿತ್ರ ಕಂಬಳ ಆಚರಣೆ ಮತ್ತು ಕೊಂಬು–ಡೋಲು ಜಾನಪದ ವಾದ್ಯ ಸಂಭ್ರಮ.',
      visitorFacilities: 'ಉಚಿತ ವೀಕ್ಷಣೆ, ಪ್ರೇಕ್ಷಕರ ಕಟ್ಟೆ ಮತ್ತು NH-169 ಮಿಯಾರು ಕ್ರಾಸ್ ಬಸ್ ನಿಲ್ದಾಣ.',
    },
  },
  'surathkal-lighthouse-sadashiva-temple': {
    en: {
      openingHours: 'Temple: 6:00 AM – 2:00 PM & 4:30 PM – 9:00 PM daily; adjacent Lighthouse deck: 4:00 PM – 5:30 PM',
      administration: 'Sadashiva Mahaganapathi Temple is managed by local temple trustees; the 1972 coastal lighthouse is operated by the Directorate General of Lighthouses & Lightships (Govt of India).',
      dailySchedule: 'Morning Shiva & Ganapathi poojas till 2:00 PM, afternoon closure (2:00–4:30 PM), evening darshan 4:30–9:00 PM; lighthouse visits 4:00–5:30 PM (~₹20–30 ticket).',
      worshipConduct: 'Coastal Shaiva & Ganapathi daily worship atop rocky sea promontory; large crowds gather during Maha Shivaratri.',
      prasadaAndAnnadana: 'Daily Theertha-Prasada distributed after poojas; special community feasts organized during Maha Shivaratri & festival days.',
      visitorFacilities: 'Free temple entry (nominal lighthouse ticket), shoe stand, rocky NITK beach promenade & Surathkal station (2 km).',
    },
    kn: {
      openingHours: 'ದೇವಸ್ಥಾನ: ಬೆಳಗ್ಗೆ 6:00–2:00 ಮತ್ತು ಸಂಜೆ 4:30–9:00; ಪಕ್ಕದ ದೀಪಸ್ತಂಭ ವೀಕ್ಷಣೆ: ಸಂಜೆ 4:00–5:30',
      administration: 'ಸ್ಥಳೀಯ ಸದಾಶಿವ ಮಹಾಗಣಪತಿ ದೇವಸ್ಥಾನ ಟ್ರಸ್ಟ್ ಸಮಿತಿ; ದೀಪಸ್ತಂಭ ಭಾರತ ಸರ್ಕಾರದ ದೀಪಸ್ತಂಭ ನಿರ್ದೇಶನಾಲಯದ ಆಡಳಿತ.',
      dailySchedule: 'ಬೆಳಗ್ಗೆ 6–2 ಮತ್ತು ಸಂಜೆ 4:30–9 ದರ್ಶನ; ಸಂಜೆ 4:00–5:30 ದೀಪಸ್ತಂಭ ಪ್ರವೇಶ (~₹20–30 ಟಿಕೆಟ್).',
      worshipConduct: 'ಸಮುದ್ರ ತೀರದ ಬಂಡೆಯ ಮೇಲೆ ಸದಾಶಿವ ಮತ್ತು ಮಹಾಗಣಪತಿ ಪೂಜೆ; ಮಹಾ ಶಿವರಾತ್ರಿಯಂದು ವಿಶೇಷ ಜಾತ್ರೆ.',
      prasadaAndAnnadana: 'ದೈನಂದಿನ ಪೂಜೆಯ ನಂತರ ತೀರ್ಥ-ಪ್ರಸಾದ; ಶಿವರಾತ್ರಿ ಮತ್ತು ಉತ್ಸವದಂದು ವಿಶೇಷ ಅನ್ನದಾನ.',
      visitorFacilities: 'ದೇವಸ್ಥಾನಕ್ಕೆ ಉಚಿತ ಪ್ರವೇಶ, ದೀಪಸ್ತಂಭ ಟಿಕೆಟ್ ಕೌಂಟರ್, ಸುರತ್ಕಲ್ ಕಡಲತೀರ ಮತ್ತು ರೈಲು ನಿಲ್ದಾಣ.',
    },
  },
  'karinjeshwara-hilltop-temple-tank': {
    en: {
      openingHours: 'Shiva Temple (hilltop): 9:00 AM – 12:00 PM & 6:00 PM – 7:00 PM; Parvati Temple (mid-hill): 9:30 AM – 12:30 PM & 7:00 PM – 7:30 PM',
      administration: 'Managed under the Karnataka Hindu Religious Institutions & Charitable Endowments (Muzrai) Department alongside local temple committees.',
      dailySchedule: 'Morning climb & Darshan (9:00 AM onward), Summit Shiva Mahapooja (12:00 PM), Mid-hill Parvati Mahapooja (12:30 PM), Evening Aarati (6:00–7:30 PM).',
      worshipConduct: 'Twin-level Shiva–Parvati hilltop worship reached via ~355 granite steps; famous for perennial Gada Tirtha rock tanks and the tradition of offering cooked rice prasadam to wild hill monkeys.',
      prasadaAndAnnadana: 'Regular temple Prasada distributed after noon poojas (alongside traditional monkey feeding ritual); large Annadana gatherings held on Maha Shivaratri & Karinja Jatre.',
      visitorFacilities: 'Free entry, ~355 granite hill steps, perennial rock water tanks, parking & tea stalls near hill base (Vagga Cross 3.5 km).',
    },
    kn: {
      openingHours: 'ಶಿವ ದೇವಾಲಯ (ಬೆಟ್ಟದ ತುದಿ): 9:00–12:00 ಮತ್ತು ಸಂಜೆ 6:00–7:00; ಪಾರ್ವತಿ ದೇವಾಲಯ (ಮಧ್ಯ): 9:30–12:30 ಮತ್ತು ಸಂಜೆ 7:00–7:30',
      administration: 'ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಧಾರ್ಮಿಕ ದತ್ತಿ (ಮುಜರಾಯಿ) ಇಲಾಖೆ ಮತ್ತು ಸ್ಥಳೀಯ ಆಡಳಿತ ಸಮಿತಿ.',
      dailySchedule: 'ಬೆಳಗ್ಗೆ 9:00 ರಿಂದ ದರ್ಶನ, 12:00 PM ಶಿವ ಮಹಾಪೂಜೆ, 12:30 PM ಪಾರ್ವತಿ ಮಹಾಪೂಜೆ, ಸಂಜೆ 6:00–7:30 ಆರತಿ.',
      worshipConduct: 'ಸುಮಾರು 355 ಗ್ರಾನೈಟ್ ಮೆಟ್ಟಿಲುಗಳನ್ನು ಏರಿ ಶಿವ–ಪಾರ್ವತಿ ದರ್ಶನ; ಗದಾತೀರ್ಥ ಬಂಡೆ ಕೊಳಗಳು ಮತ್ತು ಬೆಟ್ಟದ ಕೋತಿಗಳಿಗೆ ಅನ್ನ ಪ್ರಸಾದ ನೀಡುವ ವಿಶಿಷ್ಟ ಪರಂಪರೆ.',
      prasadaAndAnnadana: 'ಮಧ್ಯಾಹ್ನ ಮಹಾಪೂಜೆಯ ನಂತರ ದೈನಂದಿನ ಪ್ರಸಾದ ವಿತರಣೆ; ಮಹಾಶಿವರಾತ್ರಿ ಮತ್ತು ಕಾರಿಂಜ ಜಾತ್ರೆಯಲ್ಲಿ ವಿಶೇಷ ಅನ್ನದಾನ.',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ, 355 ಕಲ್ಲಿನ ಮೆಟ್ಟಿಲುಗಳು, ಪವಿತ್ರ ತೀರ್ಥ ಕೊಳಗಳು ಮತ್ತು ಬೆಟ್ಟದ ಕೆಳಗೆ ಪಾರ್ಕಿಂಗ್.',
    },
  },
  'panemangalore-old-bridge-bantwal': {
    en: {
      openingHours: 'Open daily as a historic pedestrian & light-traffic Netravati river crossing (6:00 AM – 9:00 PM ideal for walking)',
      administration: 'Maintained under Dakshina Kannada Public Works Department (PWD) & Bantwal traffic police structural safety guidelines.',
      dailySchedule: 'Accessible continuously by foot/light traffic; heavy vehicles restricted due to 1924 steel truss structural preservation.',
      worshipConduct: 'Historic 1924 riveted steel engineering landmark (non-religious) overlooking Netravati river ghats.',
      visitorFacilities: 'Free access, pedestrian deck viewpoints, nearby BC Road / Panemangalore bus hub (600 m).',
    },
    kn: {
      openingHours: 'ಪಾದಚಾರಿಗಳು ಮತ್ತು ಲಘು ವಾಹನಗಳಿಗೆ ದಿನಪೂರ್ತಿ ಮುಕ್ತ (ನಡಿಗೆ ಮತ್ತು ವೀಕ್ಷಣೆಗೆ ಬೆಳಗ್ಗೆ 6:00 – ರಾತ್ರಿ 9:00 ಉತ್ತಮ)',
      administration: 'ದಕ್ಷಿಣ ಕನ್ನಡ ಲೋಕೋಪಯೋಗಿ ಇಲಾಖೆ (PWD) ಮತ್ತು ಬಂಟ್ವಾಳ ಸಂಚಾರ ಪೊಲೀಸ್ ರಕ್ಷಣಾ ನಿಯಮಗಳು.',
      dailySchedule: '1924ರ ಕಬ್ಬಿಣದ ಸೇತುವೆ ಸಂರಕ್ಷಣೆಗಾಗಿ ಭಾರೀ ವಾಹನ ಸಂಚಾರ ನಿರ್ಬಂಧಿಸಲಾಗಿದ್ದು, ಪಾದಚಾರಿಗಳಿಗೆ ಮುಕ್ತವಾಗಿದೆ.',
      worshipConduct: '1924ರ ಬ್ರಿಟಿಷ್ ಕಾಲದ ಐತಿಹಾಸಿಕ ಎಂಜಿನಿಯರಿಂಗ್ ಸೇತುವೆ (ಪೂಜಾ ಸ್ಥಳವಲ್ಲ).',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ, ನೇತ್ರಾವತಿ ನದಿ ವೀಕ್ಷಣೆ ಮತ್ತು ಬಿ.ಸಿ. ರೋಡ್ ಬಸ್ ನಿಲ್ದಾಣದ ಸಮೀಪದಲ್ಲಿದೆ.',
    },
  },
  'vitla-palace-panchalingeshwara': {
    en: {
      openingHours: 'Panchalingeshwara Temple: 6:00 AM – 1:00 PM & 5:00 PM – 8:00 PM daily; palace courtyard exterior viewable respectfully',
      administration: 'Temple administered by a hereditary/local committee functioning under the guidance of Dr. D. Veerendra Hegde (Dharmadhikari of Dharmasthala); palace held by Domba Heggade lineage.',
      dailySchedule: 'Morning Panchalingeshwara Pooja till 1:00 PM, afternoon break (1:00–5:00 PM), evening worship 5:00–8:00 PM.',
      worshipConduct: 'Rare *Gaja Prushta* (elephant-back apsidal) Shaiva worship of five Lingas symbolizing the Panchabhootas; grand annual Vitla Jatre (Jan–Feb) with palace ceremonial links.',
      prasadaAndAnnadana: 'Daily Theertha-Prasada distributed after poojas; Annadana meals served generously during the annual Vitla Jatre & special festival days.',
      visitorFacilities: 'Free temple entry, spacious stone courtyard, shoe stand, Vitla KSRTC bus stand 400 m away.',
    },
    kn: {
      openingHours: 'ಪಂಚಲಿಂಗೇಶ್ವರ ದೇವಸ್ಥಾನ: ಬೆಳಗ್ಗೆ 6:00–1:00 ಮತ್ತು ಸಂಜೆ 5:00–8:00 (ಅರಮನೆ ಹೊರ ಆವರಣ ಗೌರವಯುತವಾಗಿ ವೀಕ್ಷಿಸಬಹುದು)',
      administration: 'ಧರ್ಮಸ್ಥಳ ಧರ್ಮಾಧಿಕಾರಿ ಡಾ. ಡಿ. ವೀರೇಂದ್ರ ಹೆಗ್ಗಡೆಯವರ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ಸ್ಥಳೀಯ ಟ್ರಸ್ಟ್ ಸಮಿತಿ ಮತ್ತು ದೊಂಬ ಹೆಗ್ಗಡೆ ಅರಮನೆ ಪರಂಪರೆ.',
      dailySchedule: 'ಬೆಳಗ್ಗೆ 6:00–1:00 ನಿತ್ಯ ಪೂಜೆ, ಮಧ್ಯಾಹ್ನ ವಿರಾಮ, ಸಂಜೆ 5:00–8:00 ಆರಾಧನೆ.',
      worshipConduct: 'ಪಂಚಭೂತಗಳ ಸಂಕೇತವಾದ ಐದು ಲಿಂಗಗಳಿಗೆ ಅಪರೂಪದ ಗಜಪೃಷ್ಠ ಶೈಲಿ ದೇವಾಲಯದಲ್ಲಿ ಶೈವ ಪೂಜೆ; ಜನವರಿ–ಫೆಬ್ರವರಿ ವಿಟ್ಲ ಜಾತ್ರೆ.',
      prasadaAndAnnadana: 'ನಿತ್ಯ ತೀರ್ಥ-ಪ್ರಸಾದ ವಿತರಣೆ; ವಾರ್ಷಿಕ ವಿಟ್ಲ ಜಾತ್ರೆ ಮತ್ತು ವಿಶೇಷ ಹಬ್ಬಗಳಲ್ಲಿ ಅನ್ನದಾನ.',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ, ಪಾದರಕ್ಷೆ ನಿಲ್ದಾಣ ಮತ್ತು ವಿಟ್ಲ KSRTC ಬಸ್ ನಿಲ್ದಾಣದಿಂದ 400 ಮೀ.',
    },
  },
  'mulki-savantha-palace-heritage': {
    en: {
      openingHours: 'Private heritage residence (no fixed commercial museum hours; exterior premises viewed respectfully during daylight 8 AM – 5 PM)',
      administration: 'Privately owned and maintained by the descendants of the Savantha Arasu Jain royal family of Mulki.',
      dailySchedule: 'Exterior courtyard viewable quietly; traditional royal ceremonies occur during Mulki Kambala & Bappanadu Jatre.',
      worshipConduct: 'Ancestral Jain royal residence sustaining historic household shrines and traditional patronage of Mulki Kambala & regional Daiva customs.',
      visitorFacilities: 'Free exterior visit along Palace Lane, 600 m from Bappanadu Temple & 500 m from Mulki Bus Stand.',
    },
    kn: {
      openingHours: 'ಖಾಸಗಿ ಅರಸು ನಿವಾಸ (ನಿಗದಿತ ವಾಣಿಜ್ಯ ವೇಳಾಪಟ್ಟಿಯಿಲ್ಲ; ಹಗಲಿನಲ್ಲಿ ಹೊರ ಆವರಣವನ್ನು ಗೌರವದಿಂದ ವೀಕ್ಷಿಸಬಹುದು)',
      administration: 'ಮುಲ್ಕಿ ಸೀಮೆಯ ಸಾವಂತ ಅರಸು ಜೈನ ರಾಜವಂಶದ ವಂಶಸ್ಥರ ಖಾಸಗಿ ಆಡಳಿತ.',
      dailySchedule: 'ಹಗಲಿನಲ್ಲಿ ಹೊರ ನೋಟ ಸಾಧ್ಯ; ಮುಲ್ಕಿ ಕಂಬಳ ಮತ್ತು ಬಪ್ಪನಾಡು ಜಾತ್ರೆಯಂದು ವಿಶೇಷ ಸಾಂಪ್ರದಾಯಿಕ ವಿಧಿಗಳು.',
      worshipConduct: 'ಸಾವಂತ ಅರಸು ಕುಟುಂಬದ ಐತಿಹಾಸಿಕ ನಿವಾಸ ಮತ್ತು ಕುಲದೇವರ ಆರಾಧನೆ.',
      visitorFacilities: 'ಬಪ್ಪನಾಡು ದೇವಸ್ಥಾನದಿಂದ 600 ಮೀ ಮತ್ತು ಮುಲ್ಕಿ ಬಸ್ ನಿಲ್ದಾಣದಿಂದ 500 ಮೀ.',
    },
  },
  'sasihithlu-pavanje-estuary-fairground': {
    en: {
      openingHours: 'Open daily from sunrise to sunset (~6:00 AM – 6:45 PM)',
      administration: 'Shoreline maintained under local Gram Panchayat / coastal tourism frameworks; Sri Bhagavathi Shrine managed by local Mogaveera community elders.',
      dailySchedule: 'Peaceful river-sea confluence walk daily; seasonal coastal surfing festivals & Bhagavathi temple village fairs.',
      worshipConduct: 'Coastal estuary fishing & fairground shore beside Sri Bhagavathi Temple where Mogaveera mariners offer traditional *Samudra Pooja* (sea prayers).',
      visitorFacilities: 'Free coastal entry, natural sandspit viewpoints, parking along Sasihithlu Beach Road (3.5 km from Haleangady NH-66).',
    },
    kn: {
      openingHours: 'ಪ್ರತಿದಿನ ಸೂರ್ಯೋದಯದಿಂದ ಸೂರ್ಯಾಸ್ತದವರೆಗೆ (~ಬೆಳಗ್ಗೆ 6:00 – ಸಂಜೆ 6:45)',
      administration: 'ಸ್ಥಳೀಯ ಗ್ರಾಮ ಪಂಚಾಯತ್ / ಕರಾವಳಿ ಪ್ರವಾಸೋದ್ಯಮ ಮತ್ತು ಶ್ರೀ ಭಗವತಿ ಮಂದಿರದ ಮೊಗವೀರ ಸಮುದಾಯದ ಹಿರಿಯರು.',
      dailySchedule: 'ದೈನಂದಿನ ನದಿ–ಸಮುದ್ರ ಸಂಗಮ ವೀಕ್ಷಣೆ; ಋತುಮಾನದ ಕರಾವಳಿ ಸರ್ಫಿಂಗ್ ಮತ್ತು ಭಗವತಿ ದೇವಾಲಯದ ಜಾತ್ರೆ.',
      worshipConduct: 'ಮೊಗವೀರ ಮೀನುಗಾರರ ಸಮುದ್ರ ಪೂಜೆ, ಭಗವತಿ ಆರಾಧನೆ ಮತ್ತು ಕರಾವಳಿ ಉತ್ಸವ ತಾಣ.',
      visitorFacilities: 'ಉಚಿತ ಪ್ರವೇಶ, ವಾಹನ ನಿಲುಗಡೆ ಮತ್ತು ಹಳೆಯಂಗಡಿ NH-66 ನಿಂದ 3.5 ಕಿ.ಮೀ.',
    },
  },
};

export function getPlaceOperationalLocale(
  id: string,
  lang: LanguageCode,
): PlaceOperationalLocale | undefined {
  const rec = PLACE_OPERATIONS_DATA[id];
  if (!rec) return undefined;
  return lang === 'kn' ? rec.kn : rec.en;
}
