import type { LangCode } from '../types/data';

export interface OfficialPortalLink {
  id: string;
  url: string;
  domain: string;
  titleEn: string;
  titleHi: string;
  noteEn: string;
  noteHi: string;
  category: 'grievance' | 'rti' | 'reports' | 'funds';
}

export const DIRECT_ACTION_PORTALS: OfficialPortalLink[] = [
  {
    id: 'cpgrams',
    url: 'https://pgportal.gov.in/',
    domain: 'pgportal.gov.in',
    titleEn: 'File Public Grievance (CPGRAMS)',
    titleHi: 'ऑनलाइन जन शिकायत दर्ज करें (CPGRAMS)',
    noteEn: 'File or track an official complaint with any Central Ministry on pgportal.gov.in',
    noteHi: 'pgportal.gov.in पर किसी भी केंद्रीय मंत्रालय के विरुद्ध आधिकारिक शिकायत दर्ज या ट्रैक करें',
    category: 'grievance',
  },
  {
    id: 'rti-online',
    url: 'https://rtionline.gov.in/',
    domain: 'rtionline.gov.in',
    titleEn: 'File Online RTI Application',
    titleHi: 'ऑनलाइन RTI आवेदन दर्ज करें (RTI Online)',
    noteEn: 'Submit a Central Govt. Right to Information request or First Appeal on rtionline.gov.in',
    noteHi: 'rtionline.gov.in पर केंद्रीय सूचना का अधिकार (RTI) आवेदन या प्रथम अपील दाखिल करें',
    category: 'rti',
  },
  {
    id: 'cic',
    url: 'https://cic.gov.in/',
    domain: 'cic.gov.in',
    titleEn: 'Track RTI Appeals & Decisions (CIC)',
    titleHi: 'RTI द्वितीय अपील व निर्णय देखें (CIC)',
    noteEn: 'Check Central Information Commission 2nd appeals, decisions & annual reports on cic.gov.in',
    noteHi: 'cic.gov.in पर केंद्रीय सूचना आयोग (CIC) की द्वितीय अपील, आदेश और वार्षिक रिपोर्ट देखें',
    category: 'rti',
  },
  {
    id: 'darpg',
    url: 'https://darpg.gov.in/',
    domain: 'darpg.gov.in',
    titleEn: 'Official DARPG Monthly Reports Archive',
    titleHi: 'आधिकारिक DARPG मासिक रिपोर्ट संग्रह',
    noteEn: 'Download original CPGRAMS Monthly PDF Reports (including Report No. 51) directly from darpg.gov.in',
    noteHi: 'darpg.gov.in से मूल CPGRAMS मासिक PDF रिपोर्ट (रिपोर्ट संख्या 51 सहित) सीधे डाउनलोड करें',
    category: 'reports',
  },
  {
    id: 'mplads',
    url: 'https://mplads.mospi.gov.in/',
    domain: 'mplads.mospi.gov.in',
    titleEn: 'Track MPLADS Public Funds (MoSPI)',
    titleHi: 'MPLADS सांसद निधि ट्रैक करें (MoSPI)',
    noteEn: 'Verify official MP Local Area Development Scheme releases, works & expenditure on mplads.mospi.gov.in',
    noteHi: 'mplads.mospi.gov.in पर सांसद क्षेत्रीय विकास निधि आवंटन, कार्य और व्यय सत्यापित करें',
    category: 'funds',
  },
];

/**
 * Verified official Government of India ministry/department websites (.gov.in / .nic.in).
 * Fallback is https://pgportal.gov.in/ if a specific department is not individually mapped.
 */
export const MINISTRY_OFFICIAL_PORTALS: Record<string, string> = {
  'ministry-of-railways': 'https://indianrailways.gov.in/',
  'department-of-posts': 'https://www.indiapost.gov.in/',
  'department-of-financial-services-banking-division': 'https://financialservices.gov.in/',
  'department-of-financial-services-insurance-division': 'https://financialservices.gov.in/',
  'department-of-financial-services-pension-reforms': 'https://financialservices.gov.in/',
  'ministry-of-labour-and-employment': 'https://labour.gov.in/',
  'unique-identification-authority-of-india': 'https://uidai.gov.in/',
  'central-board-of-direct-taxes': 'https://www.incometax.gov.in/',
  'central-board-of-indirect-taxes-and-customs': 'https://www.cbic.gov.in/',
  'ministry-of-housing-and-urban-affairs': 'https://mohua.gov.in/',
  'department-of-telecommunications': 'https://dot.gov.in/',
  'ministry-of-civil-aviation': 'https://www.civilaviation.gov.in/',
  'ministry-of-home-affairs': 'https://www.mha.gov.in/',
  'ministry-of-external-affairs': 'https://www.mea.gov.in/',
  'ministry-of-road-transport-and-highways': 'https://morth.nic.in/',
  'department-of-health-and-family-welfare': 'https://mohfw.gov.in/',
  'department-of-food-and-public-distribution': 'https://dfpd.gov.in/',
  'ministry-of-petroleum-and-natural-gas': 'https://mopng.gov.in/',
  'ministry-of-drinking-water-and-sanitation': 'https://jalshakti-ddws.gov.in/',
  'department-of-agriculture-and-farmers-welfare': 'https://agriwelfare.gov.in/',
  'department-of-rural-development': 'https://rural.nic.in/',
  'department-of-consumer-affairs': 'https://consumeraffairs.nic.in/',
  'department-of-school-education-and-literacy': 'https://dsel.education.gov.in/',
  'department-of-higher-education': 'https://www.education.gov.in/',
  'ministry-of-corporate-affairs': 'https://www.mca.gov.in/',
  'ministry-of-electronics-and-information-technology': 'https://www.meity.gov.in/',
  'ministry-of-power': 'https://powermin.gov.in/',
  'ministry-of-micro-small-and-medium-enterprises': 'https://msme.gov.in/',
  'department-of-personnel-and-training': 'https://dopt.gov.in/',
  'department-of-justice': 'https://doj.gov.in/',
  'department-of-revenue': 'https://dor.gov.in/',
  'department-of-expenditure': 'https://doe.gov.in/',
  'department-of-ex-servicemen-welfare': 'https://www.desw.gov.in/',
  'department-of-defence': 'https://mod.gov.in/',
  'staff-selection-commission': 'https://ssc.gov.in/',
  'niti-aayog': 'https://www.niti.gov.in/',
  'ministry-of-women-and-child-development': 'https://wcd.gov.in/',
  'ministry-of-environment-forest-and-climate-change': 'https://moef.gov.in/',
  'ministry-of-information-and-broadcasting': 'https://mib.gov.in/',
  'ministry-of-statistics-and-programme-implementation': 'https://www.mospi.gov.in/',
  'department-of-space': 'https://www.isro.gov.in/',
  'department-of-atomic-energy': 'https://dae.gov.in/',
  'office-of-the-comptroller-and-auditor-general-of-india': 'https://cag.gov.in/',
};

export function getMinistryOfficialPortal(slug: string): { url: string; domain: string } {
  const url = MINISTRY_OFFICIAL_PORTALS[slug] || 'https://pgportal.gov.in/';
  try {
    const host = new URL(url).hostname.replace(/^www\./, '');
    return { url, domain: host };
  } catch {
    return { url: 'https://pgportal.gov.in/', domain: 'pgportal.gov.in' };
  }
}

export function getOfficialSourceCitation(periodLabel: string, reportNumber: number | null | undefined, lang: LangCode): string {
  const rep = reportNumber ? `Report No. ${reportNumber}` : 'Monthly Report';
  const repHi = reportNumber ? `रिपोर्ट संख्या ${reportNumber}` : 'मासिक रिपोर्ट';
  if (lang === 'hi') {
    return `स्रोत: DARPG CPGRAMS मासिक रिपोर्ट – ${periodLabel} (${repHi}) · सत्यापन: https://darpg.gov.in/ · पब्लिक अकाउंटेबिलिटी हब`;
  }
  return `Source: DARPG CPGRAMS Monthly Report – ${periodLabel} (${rep}) · Official Portal: https://darpg.gov.in/ · Public Accountability Hub`;
}
