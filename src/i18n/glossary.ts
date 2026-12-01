import type { LangCode } from '../types/data';

/**
 * Bilingual Hard-Word Rule:
 * In Hindi mode, pair natural Hindi with the official English term in parentheses
 * so both Hindi-medium citizens and policy researchers understand immediately.
 */
export function bilingualTerm(en: string, hi: string, lang: LangCode): string {
  if (lang === 'en') return en;
  if (!hi || hi === en) return en;
  return `${hi} (${en})`;
}

export interface GlossaryEntry {
  term: string;
  enLabel: string;
  hiLabel: string;
  enDesc: string;
  hiDesc: string;
}

export const GLOSSARY: Record<string, GlossaryEntry> = {
  GRAI: {
    term: 'GRAI',
    enLabel: 'GRAI Score (0–1)',
    hiLabel: 'शिकायत निवारण मूल्यांकन सूचकांक (GRAI Score)',
    enDesc:
      "DARPG's official 0.000–1.000 monthly score measuring resolution speed, citizen feedback, domain performance, and officer commitment.",
    hiDesc:
      'DARPG का आधिकारिक 0.000–1.000 मासिक सूचकांक (GRAI Score), जो मंत्रालयों की गति, नागरिक फीडबैक, विषय दक्षता और अधिकारी सक्रियता को मापता है।',
  },
  ATR: {
    term: 'ATR',
    enLabel: 'Action Taken Report (ATR)',
    hiLabel: 'की गई कार्रवाई रिपोर्ट (Action Taken Report - ATR)',
    enDesc:
      'Official written resolution uploaded by a department explaining what concrete action was taken to close a complaint.',
    hiDesc:
      'विभाग द्वारा अपलोड की गई आधिकारिक लिखित रिपोर्ट (Action Taken Report), जो बताती है कि शिकायत बंद करने के लिए क्या ठोस कार्रवाई की गई।',
  },
  GRO: {
    term: 'GRO',
    enLabel: 'Grievance Redressal Officer (GRO)',
    hiLabel: 'शिकायत निवारण अधिकारी (Grievance Redressal Officer - GRO)',
    enDesc:
      'Designated government officer responsible for examining and resolving citizen grievances inside a ministry or department.',
    hiDesc:
      'मंत्रालय या विभाग का नामित अधिकारी (Grievance Redressal Officer), जो नागरिक शिकायतों की जांच और समाधान के लिए जिम्मेदार होता है।',
  },
  Pendency: {
    term: 'Pendency',
    enLabel: 'Pending Grievances',
    hiLabel: 'लंबित शिकायतें (Pending Grievances)',
    enDesc:
      'Unresolved citizen complaints still waiting for closure at the end of the reporting month (~69% nationally are under 21 days old).',
    hiDesc:
      'माह के अंत तक समाधान की प्रतीक्षा कर रही अनसुलझी शिकायतें (Pending Grievances)। राष्ट्रीय स्तर पर ~69% मामले 21 दिनों से कम पुराने हैं।',
  },
  Appeals: {
    term: 'Appeals',
    enLabel: 'Appeals Redressed',
    hiLabel: 'अपील निस्तारण (Appeals Redressed)',
    enDesc:
      'When a citizen is dissatisfied with a closed grievance, they may file an Appeal for review by a senior appellate officer (30-day target).',
    hiDesc:
      'यदि नागरिक बंद की गई शिकायत के उत्तर से संतुष्ट नहीं है, तो वह वरिष्ठ अपीलीय अधिकारी के पास अपील (Appeal) दायर कर सकता है (30-दिन लक्ष्य)।',
  },
};

export interface GraiDimensionMeta {
  key: 'efficiency' | 'feedback' | 'domain' | 'orgCommitment';
  weightPct: number;
  en: string;
  hi: string;
  enShort: string;
  hiShort: string;
}

export const GRAI_DIMENSIONS: GraiDimensionMeta[] = [
  {
    key: 'efficiency',
    weightPct: 45,
    en: 'Efficiency Dimension',
    hi: 'दक्षता आयाम',
    enShort: 'Efficiency (45%)',
    hiShort: 'दक्षता आयाम (Efficiency · 45%)',
  },
  {
    key: 'feedback',
    weightPct: 30,
    en: 'Feedback Dimension',
    hi: 'नागरिक फीडबैक आयाम',
    enShort: 'Feedback (30%)',
    hiShort: 'फीडबैक आयाम (Feedback · 30%)',
  },
  {
    key: 'domain',
    weightPct: 15,
    en: 'Domain Dimension',
    hi: 'विषय-क्षेत्र आयाम',
    enShort: 'Domain (15%)',
    hiShort: 'विषय-क्षेत्र आयाम (Domain · 15%)',
  },
  {
    key: 'orgCommitment',
    weightPct: 10,
    en: 'Organisational Commitment',
    hi: 'संगठनात्मक प्रतिबद्धता',
    enShort: 'Org. Commitment (10%)',
    hiShort: 'संगठनात्मक प्रतिबद्धता (Org. Commitment · 10%)',
  },
];

export interface GraiIndicatorMeta {
  id: number;
  dimension: 'efficiency' | 'feedback' | 'domain' | 'orgCommitment';
  indicatorKey:
    | 'atrWithin21dPct'
    | 'appealsRedressed30dPct'
    | 'corruptionRedressalPct'
    | 'avgDisposalDays'
    | 'groPendencyOver100Pct'
    | 'appealsFiledPct'
    | 'feedbackResolvedPct'
    | 'urgentResolutionPct'
    | 'othersCategoryPct'
    | 'grievancesPerGro'
    | 'activeGrosPct';
  scoreKey:
    | 'atrWithin21d'
    | 'appealsRedressed30d'
    | 'corruptionRedressal'
    | 'avgDisposalTime'
    | 'groPendencyOver100'
    | 'appealsFiled'
    | 'feedbackResolved'
    | 'urgentResolution'
    | 'categorisationAdequacy'
    | 'grievancesPerGroNorm'
    | 'activeGros';
  polarity: 'Positive' | 'Negative';
  weight: string;
  unit: '%' | 'days' | 'ratio';
  en: string;
  hi: string;
  formulaEn: string;
  formulaHi: string;
}

export const GRAI_INDICATORS: GraiIndicatorMeta[] = [
  {
    id: 1,
    dimension: 'efficiency',
    indicatorKey: 'atrWithin21dPct',
    scoreKey: 'atrWithin21d',
    polarity: 'Positive',
    weight: '11.25%',
    unit: '%',
    en: '% Resolved with ATR within 21 Days',
    hi: '21 दिनों में ATR सहित निस्तारण दर',
    formulaEn: '(Resolved w/ ATR ≤21d ÷ (BF + Receipts)) × 100',
    formulaHi: '(21 दिनों में ATR सहित निस्तारित ÷ (पिछला शेष + नई प्राप्तियाँ)) × 100',
  },
  {
    id: 2,
    dimension: 'efficiency',
    indicatorKey: 'appealsRedressed30dPct',
    scoreKey: 'appealsRedressed30d',
    polarity: 'Positive',
    weight: '9.00%',
    unit: '%',
    en: '% Appeals Redressed within 30 Days',
    hi: '30 दिनों में अपील निस्तारण दर',
    formulaEn: '(Appeals Resolved ≤30d ÷ (Appeals BF + Receipts)) × 100',
    formulaHi: '(30 दिनों में निस्तारित अपीलें ÷ कुल अपीलें) × 100',
  },
  {
    id: 3,
    dimension: 'efficiency',
    indicatorKey: 'corruptionRedressalPct',
    scoreKey: 'corruptionRedressal',
    polarity: 'Positive',
    weight: '4.50%',
    unit: '%',
    en: '% Resolution of Corruption Complaints',
    hi: 'भ्रष्टाचार शिकायत निस्तारण दर',
    formulaEn: '(Corruption Resolved ÷ (BF + Receipts)) × 100',
    formulaHi: '(निस्तारित भ्रष्टाचार शिकायतें ÷ कुल भ्रष्टाचार शिकायतें) × 100',
  },
  {
    id: 4,
    dimension: 'efficiency',
    indicatorKey: 'avgDisposalDays',
    scoreKey: 'avgDisposalTime',
    polarity: 'Negative',
    weight: '11.25%',
    unit: 'days',
    en: 'Avg. Disposal Time (Days)',
    hi: 'औसत निस्तारण समय',
    formulaEn: '1 − (Avg. Days ÷ 21) [0 if > 21 days]',
    formulaHi: '1 − (औसत दिन ÷ 21) [21 दिनों से अधिक होने पर 0 अंक]',
  },
  {
    id: 5,
    dimension: 'efficiency',
    indicatorKey: 'groPendencyOver100Pct',
    scoreKey: 'groPendencyOver100',
    polarity: 'Negative',
    weight: '9.00%',
    unit: '%',
    en: '% GROs with >100 Pending (>21 Days)',
    hi: '21+ दिनों से >100 लंबित मामलों वाले GRO (%)',
    formulaEn: '100 − ((Overloaded GROs ÷ Mapped GROs) × 100)',
    formulaHi: '100 − ((अधिक लंबित वाले GRO ÷ कुल नामित GRO) × 100)',
  },
  {
    id: 6,
    dimension: 'feedback',
    indicatorKey: 'appealsFiledPct',
    scoreKey: 'appealsFiled',
    polarity: 'Negative',
    weight: '16.50%',
    unit: '%',
    en: '% Appeals Filed Against Closures',
    hi: 'बंद शिकायतों पर दायर अपील प्रतिशत',
    formulaEn: '100 − ((Appeals Filed ÷ Resolved Post-Dedup) × 100)',
    formulaHi: '100 − ((दायर अपीलें ÷ निस्तारित शिकायतें) × 100)',
  },
  {
    id: 7,
    dimension: 'feedback',
    indicatorKey: 'feedbackResolvedPct',
    scoreKey: 'feedbackResolved',
    polarity: 'Positive',
    weight: '13.50%',
    unit: '%',
    en: '% Resolution Reported via Online Feedback',
    hi: 'ऑनलाइन फीडबैक में संतुष्टि दर',
    formulaEn: '(Positive Online Feedback ÷ Total Online Feedback) × 100',
    formulaHi: '(सकारात्मक ऑनलाइन फीडबैक ÷ कुल ऑनलाइन फीडबैक) × 100',
  },
  {
    id: 8,
    dimension: 'domain',
    indicatorKey: 'urgentResolutionPct',
    scoreKey: 'urgentResolution',
    polarity: 'Positive',
    weight: '9.00%',
    unit: '%',
    en: '% Resolution of Urgent Complaints',
    hi: 'अत्यावश्यक शिकायतों का निस्तारण दर',
    formulaEn: '(Urgent Resolved ÷ (Urgent BF + Receipts)) × 100',
    formulaHi: '(निस्तारित अत्यावश्यक शिकायतें ÷ कुल अत्यावश्यक शिकायतें) × 100',
  },
  {
    id: 9,
    dimension: 'domain',
    indicatorKey: 'othersCategoryPct',
    scoreKey: 'categorisationAdequacy',
    polarity: 'Negative',
    weight: '6.00%',
    unit: '%',
    en: '% Grievances Filed in "Others" Category',
    hi: '"अन्य (Others)" श्रेणी में दर्ज शिकायतें',
    formulaEn: '100 − ((Others Category ÷ Receipts) × 100)',
    formulaHi: '100 − (("अन्य" श्रेणी की शिकायतें ÷ कुल प्राप्तियाँ) × 100)',
  },
  {
    id: 10,
    dimension: 'orgCommitment',
    indicatorKey: 'grievancesPerGro',
    scoreKey: 'grievancesPerGroNorm',
    polarity: 'Negative',
    weight: '3.00%',
    unit: 'ratio',
    en: 'Grievances Received per Mapped GRO',
    hi: 'प्रति नामित GRO शिकायत अनुपात',
    formulaEn: 'Min–Max Normalized (Min 0.48, Max 151.88)',
    formulaHi: 'मिन-मैक्स मानकीकृत (न्यूनतम 0.48, अधिकतम 151.88)',
  },
  {
    id: 11,
    dimension: 'orgCommitment',
    indicatorKey: 'activeGrosPct',
    scoreKey: 'activeGros',
    polarity: 'Positive',
    weight: '7.00%',
    unit: '%',
    en: '% Active GROs (>5 Monthly Logins)',
    hi: 'सक्रिय GRO प्रतिशत (>5 लॉगिन)',
    formulaEn: '(Active GROs ÷ Mapped GROs) × 100',
    formulaHi: '(सक्रिय GRO ÷ कुल नामित GRO) × 100',
  },
];

export const STATE_NAMES_HI: Record<string, string> = {
  'andaman-and-nicobar-islands': 'अंडमान और निकोबार द्वीप समूह',
  'andhra-pradesh': 'आंध्र प्रदेश',
  'arunachal-pradesh': 'अरुणाचल प्रदेश',
  assam: 'असम',
  bihar: 'बिहार',
  chandigarh: 'चंडीगढ़',
  chhattisgarh: 'छत्तीसगढ़',
  'dadra-and-nagar-haveli-and-daman-and-diu': 'दादरा और नगर हवेली तथा दमन और दीव',
  delhi: 'दिल्ली',
  goa: 'गोवा',
  gujarat: 'गुजरात',
  haryana: 'हरियाणा',
  'himachal-pradesh': 'हिमाचल प्रदेश',
  'jammu-and-kashmir': 'जम्मू और कश्मीर',
  jharkhand: 'झारखंड',
  karnataka: 'कर्नाटक',
  kerala: 'केरल',
  ladakh: 'लद्दाख',
  lakshadweep: 'लक्षद्वीप',
  'madhya-pradesh': 'मध्य प्रदेश',
  maharashtra: 'महाराष्ट्र',
  manipur: 'मणिपुर',
  meghalaya: 'मेघालय',
  mizoram: 'मिजोरम',
  nagaland: 'नागालैंड',
  odisha: 'ओडिशा',
  puducherry: 'पुडुचेरी',
  punjab: 'पंजाब',
  rajasthan: 'राजस्थान',
  sikkim: 'सिक्किम',
  'tamil-nadu': 'तमिलनाडु',
  telangana: 'तेलंगाना',
  tripura: 'त्रिपुरा',
  'uttar-pradesh': 'उत्तर प्रदेश',
  uttarakhand: 'उत्तराखंड',
  'west-bengal': 'पश्चिम बंगाल',
};

export function getStateDisplayName(slug: string, enName: string, lang: LangCode): string {
  const hi = STATE_NAMES_HI[slug];
  return bilingualTerm(enName, hi || enName, lang);
}
