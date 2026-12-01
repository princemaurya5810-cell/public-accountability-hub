import type { LangCode, ProblemTagId } from '../types/data';
import { bilingualTerm } from './glossary';

/**
 * Natural Hindi names for all 90 Central Ministries & Departments from DARPG Report No. 51.
 * Rendered with the Bilingual Hard-Word Rule in Hindi mode:
 *   e.g. "डाक विभाग (Department of Posts)"
 */
export const MINISTRIES_HI: Record<string, string> = {
  'department-of-justice': 'न्याय विभाग',
  'department-of-fisheries': 'मत्स्य पालन विभाग',
  'ministry-of-heavy-industries': 'भारी उद्योग मंत्रालय',
  'department-of-health-and-family-welfare': 'स्वास्थ्य और परिवार कल्याण विभाग',
  'department-of-health-research': 'स्वास्थ्य अनुसंधान विभाग',
  'department-of-legal-affairs': 'विधि कार्य विभाग',
  'department-of-agriculture-and-farmers-welfare': 'कृषि और किसान कल्याण विभाग',
  'department-of-animal-husbandry-dairying': 'पशुपालन और डेयरी विभाग',
  'department-of-agriculture-research-and-education': 'कृषि अनुसंधान और शिक्षा विभाग',
  'department-of-consumer-affairs': 'उपभोक्ता मामले विभाग',
  'department-of-commerce': 'वाणिज्य विभाग',
  'department-of-chemicals-and-petrochemicals': 'रसायन और पेट्रोरसायन विभाग',
  'department-of-food-and-public-distribution': 'खाद्य और सार्वजनिक वितरण विभाग',
  'department-of-fertilizers': 'उर्वरक विभाग',
  'department-for-promotion-of-industry-and-internal-trade': 'उद्योग और आंतरिक व्यापार संवर्धन विभाग',
  'department-of-land-resources': 'भूमि संसाधन विभाग',
  'department-of-rural-development': 'ग्रामीण विकास विभाग',
  'department-of-school-education-and-literacy': 'स्कूल शिक्षा और साक्षरता विभाग',
  'department-of-telecommunications': 'दूरसंचार विभाग',
  'niti-aayog': 'नीति आयोग',
  'department-of-public-enterprises': 'लोक उद्यम विभाग',
  'department-of-higher-education': 'उच्च शिक्षा विभाग',
  'department-of-sports': 'खेल विभाग',
  'legislative-department': 'विधायी विभाग',
  'department-of-youth-affairs': 'युवा मामले विभाग',
  'unique-identification-authority-of-india': 'भारतीय विशिष्ट पहचान प्राधिकरण',
  'ministry-of-ayush': 'आयुष मंत्रालय',
  'ministry-of-corporate-affairs': 'कॉर्पोरेट कार्य मंत्रालय',
  'ministry-of-drinking-water-and-sanitation': 'पेयजल और स्वच्छता मंत्रालय',
  'ministry-of-food-processing-industries': 'खाद्य प्रसंस्करण उद्योग मंत्रालय',
  'ministry-of-development-of-north-eastern-region': 'पूर्वोत्तर क्षेत्र विकास मंत्रालय',
  'ministry-of-skill-development-and-entrepreneurship': 'कौशल विकास और उद्यमिता मंत्रालय',
  'ministry-of-housing-and-urban-affairs': 'आवासन और शहरी कार्य मंत्रालय',
  'ministry-of-women-and-child-development': 'महिला और बाल विकास मंत्रालय',
  'ministry-of-tourism': 'पर्यटन मंत्रालय',
  'ministry-of-coal': 'कोयला मंत्रालय',
  'ministry-of-external-affairs': 'विदेश मंत्रालय',
  'ministry-of-electronics-and-information-technology': 'इलेक्ट्रॉनिकी और सूचना प्रौद्योगिकी मंत्रालय',
  'ministry-of-parliamentary-affairs': 'संसदीय कार्य मंत्रालय',
  'ministry-of-water-resources-river-development-and-ganga-rejuvenation': 'जल संसाधन, नदी विकास और गंगा संरक्षण मंत्रालय',
  'ministry-of-micro-small-and-medium-enterprises': 'सूक्ष्म, लघु और मध्यम उद्यम मंत्रालय',
  'ministry-of-civil-aviation': 'नागर विमानन मंत्रालय',
  'ministry-of-cooperation': 'सहकारिता मंत्रालय',
  'ministry-of-environment-forest-and-climate-change': 'पर्यावरण, वन और जलवायु परिवर्तन मंत्रालय',
  'ministry-of-information-and-broadcasting': 'सूचना और प्रसारण मंत्रालय',
  'ministry-of-labour-and-employment': 'श्रम और रोजगार मंत्रालय',
  'ministry-of-panchayati-raj': 'पंचायती राज मंत्रालय',
  'ministry-of-road-transport-and-highways': 'सड़क परिवहन और राजमार्ग मंत्रालय',
  'ministry-of-statistics-and-programme-implementation': 'सांख्यिकी और कार्यक्रम कार्यान्वयन मंत्रालय',
  'ministry-of-power': 'विद्युत मंत्रालय',
  'ministry-of-shipping': 'पत्तन, पोत परिवहन और जलमार्ग मंत्रालय',
  'office-of-the-comptroller-and-auditor-general-of-india': 'भारत के नियंत्रक और महालेखापरीक्षक का कार्यालय',
  'central-board-of-direct-taxes': 'केंद्रीय प्रत्यक्ष कर बोर्ड (आयकर)',
  'central-board-of-indirect-taxes-and-customs': 'केंद्रीय अप्रत्यक्ष कर और सीमा शुल्क बोर्ड',
  'department-of-atomic-energy': 'परमाणु ऊर्जा विभाग',
  'department-of-bio-technology': 'जैव प्रौद्योगिकी विभाग',
  'department-of-ex-servicemen-welfare': 'पूर्व सैनिक कल्याण विभाग',
  'department-of-defence-production': 'रक्षा उत्पादन विभाग',
  'department-of-defence-research-and-development': 'रक्षा अनुसंधान और विकास विभाग',
  'department-of-financial-services-banking-division': 'वित्तीय सेवाएं विभाग (बैंकिंग प्रभाग)',
  'department-of-financial-services-insurance-division': 'वित्तीय सेवाएं विभाग (बीमा प्रभाग)',
  'department-of-financial-services-pension-reforms': 'वित्तीय सेवाएं विभाग (पेंशन सुधार)',
  'department-of-military-affairs': 'सैन्य कार्य विभाग',
  'department-of-empowerment-of-persons-with-disabilities': 'दिव्यांगजन सशक्तिकरण विभाग',
  'department-of-investment-and-public-asset-management': 'निवेश और लोक संपत्ति प्रबंधन विभाग',
  'department-of-economic-affairs-acc-division': 'आर्थिक कार्य विभाग (एसीसी प्रभाग)',
  'department-of-expenditure': 'व्यय विभाग',
  'department-of-personnel-and-training': 'कार्मिक और प्रशिक्षण विभाग',
  'department-of-revenue': 'राजस्व विभाग',
  'department-of-science-and-technology': 'विज्ञान और प्रौद्योगिकी विभाग',
  'department-of-scientific-and-industrial-research': 'वैज्ञानिक और औद्योगिक अनुसंधान विभाग',
  'department-of-pharmaceuticals': 'औषध विभाग',
  'department-of-posts': 'डाक विभाग',
  'department-of-space': 'अंतरिक्ष विभाग',
  'department-of-defence-finance': 'रक्षा वित्त विभाग',
  'department-of-official-language': 'राजभाषा विभाग',
  'department-of-defence': 'रक्षा विभाग',
  'department-of-social-justice-and-empowerment': 'सामाजिक न्याय और अधिकारिता विभाग',
  'staff-selection-commission': 'कर्मचारी चयन आयोग',
  'ministry-of-culture': 'संस्कृति मंत्रालय',
  'ministry-of-earth-sciences': 'पृथ्वी विज्ञान मंत्रालय',
  'ministry-of-home-affairs': 'गृह मंत्रालय',
  'ministry-of-mines': 'खान मंत्रालय',
  'ministry-of-minority-affairs': 'अल्पसंख्यक कार्य मंत्रालय',
  'ministry-of-new-and-renewable-energy': 'नवीन और नवीकरणीय ऊर्जा मंत्रालय',
  'ministry-of-railways': 'रेल मंत्रालय (रेलवे बोर्ड)',
  'ministry-of-steel': 'इस्पात मंत्रालय',
  'ministry-of-petroleum-and-natural-gas': 'पेट्रोलियम और प्राकृतिक गैस मंत्रालय',
  'ministry-of-tribal-affairs': 'जनजातीय कार्य मंत्रालय',
  'ministry-of-textiles': 'वस्त्र मंत्रालय',
};

export function getMinistryDisplayName(slug: string, enName: string, lang: LangCode): string {
  const hi = MINISTRIES_HI[slug];
  return bilingualTerm(enName, hi || enName, lang);
}

/**
 * Hinglish + Hindi + English everyday keywords for fuzzy search and problem routing.
 */
export const MINISTRY_SEARCH_KEYWORDS: Record<string, string[]> = {
  'department-of-financial-services-banking-division': [
    'bank', 'banking', 'upi', 'atm', 'loan', 'sbi', 'hdfc', 'icici', 'fraud', 'nbfc', 'account', 'dfs', 'बैंक', 'बैंकिंग', 'यूपीआई', 'ऋण', 'खाता',
  ],
  'department-of-financial-services-insurance-division': ['insurance', 'lic', 'claim', 'bima', 'बीमा'],
  'department-of-financial-services-pension-reforms': ['pension', 'nps', 'atal pension', 'pfrda', 'पेंशन'],
  'ministry-of-labour-and-employment': ['pf', 'epfo', 'epf', 'salary', 'wage', 'gratuity', 'labour', 'labor', 'rojgar', 'naukri', 'पीएफ', 'वेतन', 'श्रम', 'रोजगार'],
  'ministry-of-railways': ['train', 'rail', 'railway', 'railways', 'irctc', 'ticket', 'station', 'ट्रेन', 'रेल', 'रेलवे'],
  'department-of-posts': ['post', 'posts', 'daak', 'dak', 'ippb', 'parcel', 'speed post', 'post office', 'डाक', 'पोस्ट'],
  'unique-identification-authority-of-india': ['aadhaar', 'aadhar', 'uidai', 'biometric', 'kyc', 'आधार'],
  'central-board-of-direct-taxes': ['income tax', 'itr', 'tax', 'tds', 'pan', 'cbdt', 'refund', 'आयकर', 'टैक्स'],
  'central-board-of-indirect-taxes-and-customs': ['gst', 'customs', 'cbic', 'जीएसटी', 'सीमा शुल्क'],
  'ministry-of-housing-and-urban-affairs': ['housing', 'pmay', 'awas', 'urban', 'rera', 'subsidy', 'आवास', 'घर'],
  'department-of-telecommunications': ['telecom', 'mobile', 'sim', 'network', 'bsnl', 'fiber', 'ftth', 'dot', 'दूरसंचार', 'मोबाइल'],
  'ministry-of-civil-aviation': ['flight', 'airline', 'dgca', 'airport', 'ticket refund', 'फ्लाइट', 'विमान'],
  'department-of-food-and-public-distribution': ['ration', 'pds', 'food', 'khadya', 'राशन', 'खाद्य'],
  'ministry-of-petroleum-and-natural-gas': ['lpg', 'gas', 'cylinder', 'petrol', 'diesel', 'उज्ज्वला', 'गैस', 'पेट्रोल'],
  'ministry-of-home-affairs': ['home', 'police', 'cybercrime', 'mha', 'गृह', 'पुलिस'],
  'ministry-of-road-transport-and-highways': ['road', 'highway', 'nhai', 'fastag', 'toll', 'parivahan', 'सड़क', 'परिवहन'],
  'department-of-health-and-family-welfare': ['health', 'hospital', 'cghs', 'ayushman', 'swasthya', 'स्वास्थ्य', 'अस्पताल'],
  'department-of-ex-servicemen-welfare': ['army', 'ex servicemen', 'orop', 'echs', 'defence pension', 'पूर्व सैनिक'],
  'ministry-of-drinking-water-and-sanitation': ['water', 'jal jeevan', 'swachh bharat', 'toilet', 'पानी', 'स्वच्छ भारत'],
  'ministry-of-external-affairs': ['passport', 'visa', 'embassy', 'mea', 'पासपोर्ट', 'विदेश'],
  'staff-selection-commission': ['ssc', 'exam', 'recruitment', 'bharti', 'चयन आयोग', 'भर्ती'],
};

export interface ProblemTagConfig {
  id: ProblemTagId;
  enLabel: string;
  hiLabel: string;
  enDesc: string;
  hiDesc: string;
  ministrySlugs: string[];
}

export const PROBLEM_TAGS: ProblemTagConfig[] = [
  {
    id: 'bank-upi',
    enLabel: 'Bank / UPI',
    hiLabel: 'बैंक / UPI (Banking)',
    enDesc: 'Failed UPI/ATM transactions, frozen bank accounts, loan closure delays & NBFC complaints.',
    hiDesc: 'असफल UPI/ATM लेनदेन, बैंक खाता फ्रीज, होम लोन देरी और NBFC शिकायतें।',
    ministrySlugs: ['department-of-financial-services-banking-division', 'department-of-financial-services-insurance-division'],
  },
  {
    id: 'pf-salary',
    enLabel: 'PF / Salary',
    hiLabel: 'PF / वेतन (EPFO & Labour)',
    enDesc: 'EPFO Provident Fund claims, KYC locks, pension delays, and withheld salary/gratuity disputes.',
    hiDesc: 'EPFO भविष्य निधि दावे, KYC समस्याएं, वेतन और ग्रेच्युटी विवाद।',
    ministrySlugs: ['ministry-of-labour-and-employment'],
  },
  {
    id: 'train-railway',
    enLabel: 'Train / Railway',
    hiLabel: 'ट्रेन / रेलवे (Railways)',
    enDesc: 'Train stoppages, ticket refunds, cleanliness, station amenities & railway employee pensions.',
    hiDesc: 'ट्रेन ठहराव, टिकट रिफंड, स्टेशन सुविधाएं और रेलवे पेंशन शिकायतें।',
    ministrySlugs: ['ministry-of-railways'],
  },
  {
    id: 'post-ippb',
    enLabel: 'Post / IPPB',
    hiLabel: 'डाक / IPPB (Posts)',
    enDesc: 'India Post Payments Bank account freezes, postal savings schemes, and parcel delivery.',
    hiDesc: 'इंडिया पोस्ट पेमेंट्स बैंक (IPPB) खाता फ्रीज, डाक बचत योजना और पार्सल।',
    ministrySlugs: ['department-of-posts'],
  },
  {
    id: 'aadhaar',
    enLabel: 'Aadhaar',
    hiLabel: 'आधार (UIDAI)',
    enDesc: 'Aadhaar demographic/biometric update rejections, enrolment delays & authentication issues.',
    hiDesc: 'आधार अपडेट अस्वीकृति, नामांकन देरी और बायोमेट्रिक सत्यापन समस्याएं।',
    ministrySlugs: ['unique-identification-authority-of-india'],
  },
  {
    id: 'income-tax',
    enLabel: 'Income Tax',
    hiLabel: 'आयकर (Income Tax / CBDT)',
    enDesc: 'ITR processing delays, income tax refunds, TDS credit mismatches, and PAN corrections.',
    hiDesc: 'ITR प्रोसेसिंग देरी, आयकर रिफंड, TDS क्रेडिट त्रुटियां और PAN सुधार।',
    ministrySlugs: ['central-board-of-direct-taxes', 'central-board-of-indirect-taxes-and-customs'],
  },
  {
    id: 'housing-pmay',
    enLabel: 'Housing / PMAY',
    hiLabel: 'आवास / PMAY (Housing)',
    enDesc: 'PMAY (Urban) subsidy delays, municipal jurisdiction handoffs & housing project delays.',
    hiDesc: 'प्रधानमंत्री आवास योजना (PMAY) सब्सिडी देरी और शहरी आवास शिकायतें।',
    ministrySlugs: ['ministry-of-housing-and-urban-affairs', 'department-of-rural-development'],
  },
  {
    id: 'pension',
    enLabel: 'Pension',
    hiLabel: 'पेंशन (Pension Reforms)',
    enDesc: 'NPS, Atal Pension Yojana, ex-servicemen pension, and central civil pension grievances.',
    hiDesc: 'NPS, अटल पेंशन योजना, पूर्व सैनिक और केंद्रीय पेंशन संबंधी शिकायतें।',
    ministrySlugs: ['department-of-financial-services-pension-reforms', 'department-of-ex-servicemen-welfare', 'department-of-personnel-and-training'],
  },
  {
    id: 'telecom',
    enLabel: 'Telecom',
    hiLabel: 'दूरसंचार (Telecom / DoT)',
    enDesc: 'Damaged fibre/landline cables, BSNL FTTH outages, mobile signal & SIM issues.',
    hiDesc: 'क्षतिग्रस्त फाइबर/लैंडलाइन केबल, FTTH आउटेज और मोबाइल नेटवर्क शिकायतें।',
    ministrySlugs: ['department-of-telecommunications'],
  },
];

/**
 * Full Hindi translations for Chapter 5 Recurring Citizen Friction Categories (2022–2025).
 */
export const FRICTION_CATEGORIES_HI: Record<
  number,
  { plainTitle: string; category: string; summary: string; citizenFeedback: string }
> = {
  1: {
    plainTitle: 'PMAY (शहरी) सब्सिडी में देरी और अधिकार-क्षेत्र का टालमटोल (Jurisdiction Handoffs)',
    category: 'MoHUA के अंतर्गत योजनाएं, कार्यक्रम और अन्य प्रभाग (Schemes & Programs)',
    summary:
      'स्थानीय बजट या कागजी प्रक्रिया के कारण सत्यापित PMAY (शहरी) आवेदनों की सब्सिडी व किस्त अटक जाती है। कई शिकायतें राज्य या नगर निकाय से संपर्क करने को कहकर बंद कर दी जाती हैं।',
    citizenFeedback:
      'नागरिकों का कहना है कि शिकायतें बिना आगे भेजे औपचारिक उत्तर ("हमारे क्षेत्राधिकार में नहीं") देकर बंद कर दी जाती हैं।',
  },
  2: {
    plainTitle: 'IPPB खाता फ्रीज और KYC / आधार-पैन लॉक (Account Freezes)',
    category: 'वित्तीय योजना संबंधी (Financial Scheme Related)',
    summary:
      'साइबर अपराध पोर्टल की रिपोर्ट पर केवल विवादित राशि के बजाय पूरा इंडिया पोस्ट पेमेंट्स बैंक (IPPB) खाता फ्रीज हो जाता है। आधार/पैन मिलान न होने पर स्थानीय शाखाएं खाता अनलॉक नहीं कर पातीं।',
    citizenFeedback:
      'शिकायत को "निस्तारित (Disposed)" दिखाए जाने के बाद भी खाता फ्रीज रहता है और पैसा नहीं निकल पाता।',
  },
  3: {
    plainTitle: 'अप्राप्त फ्लाइट रिफंड और एयरलाइन-पोर्टल आरोप-प्रत्यारोप (Flight Refunds)',
    category: 'एयरलाइंस संबंधी (Airlines Related)',
    summary:
      'एयरलाइन द्वारा उड़ान रद्द या विलंबित करने पर भी रिफंड खाते में नहीं आता। ऑनलाइन ट्रैवल पोर्टल से बुक टिकटों में एयरलाइन और पोर्टल एक-दूसरे पर जिम्मेदारी डालते हैं।',
    citizenFeedback:
      'यात्री को पैसा मिलने की पुष्टि किए बिना शिकायत बंद कर दी जाती है और DGCA मुआवजे का स्वतंत्र सत्यापन नहीं होता।',
  },
  4: {
    plainTitle: 'निजी क्षेत्र का बकाया वेतन, ग्रेच्युटी और PF विवाद (F&F Dues & PF)',
    category: 'भर्ती व रोजगार संबंधी (Recruitment)',
    summary:
      'निजी नियोक्ताओं द्वारा रोके गए अंतिम भुगतान (Full & Final), वेतन, ग्रेच्युटी या रिलीविंग लेटर और असहयोगी नियोक्ताओं के कारण फंसे PF अंशदान से जुड़े मामले।',
    citizenFeedback:
      'कार्रवाई रिपोर्ट (ATR) में अक्सर केवल नियोक्ता को ईमेल भेजने का उल्लेख होता है, ठोस समाधान नहीं मिलता।',
  },
  5: {
    plainTitle: 'रेपो रेट कटौती का लाभ न मिलना और होम लोन क्लोजर देरी (Housing Loan)',
    category: 'आवास ऋण संबंधी (Housing Loan Related)',
    summary:
      'उधारकर्ताओं की शिकायत है कि RBI रेपो रेट कटौती या MCLR से EBLR बदलाव का लाभ बिना शिकायत किए नहीं मिलता, तथा लोन बंद करते समय शाखाएं दस्तावेज़ जांच में देरी करती हैं।',
    citizenFeedback:
      'अपील के बाद भी वही तैयार टेम्पलेट उत्तर दोहराया जाता है और ब्याज अंतर के स्पष्ट प्रश्नों का उत्तर नहीं मिलता।',
  },
  6: {
    plainTitle: 'क्रेडिट कोऑपरेटिव सोसायटी की परिपक्व जमा राशि का भुगतान न होना (NBFC)',
    category: 'गैर-बैंकिंग वित्त कंपनी संबंधी (NBFC Related)',
    summary:
      'जमा अवधि पूरी होने के बाद भी क्रेडिट कोऑपरेटिव सोसायटियों द्वारा भुगतान न करना और एजेंटों द्वारा पुनर्निवेश का दबाव डालना।',
    citizenFeedback:
      'कागज पर दावे की स्वीकृति और वास्तव में जमाकर्ता को परिपक्व राशि मिलने के बीच बड़ा अंतर बना रहता है।',
  },
  7: {
    plainTitle: 'क्षतिग्रस्त केबल/फाइबर और लंबी FTTH सेवा बाधा (Landline & Fibre Outages)',
    category: 'लैंडलाइन संबंधी (Landline Related)',
    summary:
      'निर्माण कार्य या केबल चोरी से क्षतिग्रस्त ऑप्टिकल फाइबर और वितरण केबल के कारण लैंडलाइन व ब्रॉडबैंड लंबे समय तक बंद रहते हैं; सामग्री की कमी से बहाली अटकती है।',
    citizenFeedback:
      'अस्थायी ओवरहेड फाइबर बार-बार टूटने और स्पेयर केबल की कमी से पूरे क्षेत्र में सेवा बाधित रहती है।',
  },
  8: {
    plainTitle: 'ट्रेन ठहराव, विस्तार और हॉल्ट-एजेंट की लंबित मांगें (Train Stoppages)',
    category: 'ट्रेनों की शुरुआत / विस्तार / ठहराव संबंधी (Train Stoppage)',
    summary:
      'नए ट्रेन ठहराव या मार्ग विस्तार की मांगें हॉल्ट एजेंट की अनुपस्थिति, प्लेटफॉर्म लंबाई सीमा और रेलवे बोर्ड स्वीकृति के कारण पूरी नहीं हो पातीं।',
    citizenFeedback:
      'शिकायतें आमतौर पर "भविष्य के परीक्षण हेतु नोट किया गया" लिखकर बंद कर दी जाती हैं।',
  },
  9: {
    plainTitle: 'राशन कार्ड में सदस्य जोड़ने व हटाने में देरी (Public Distribution System)',
    category: 'सार्वजनिक वितरण प्रणाली संबंधी (PDS Related)',
    summary:
      'दस्तावेज़ बार-बार जमा करने के बाद भी राशन कार्ड में परिवार के सदस्यों के नाम जुड़ने या हटने में लंबी देरी होती है। केंद्र अक्सर मामला राज्य को भेजकर बंद कर देता है।',
    citizenFeedback:
      'पात्र सदस्यों के नाम लंबे समय तक स्थानीय कार्यालय सत्यापन में लंबित बने रहते हैं।',
  },
  10: {
    plainTitle: 'शौचालय स्वीकृति और जियो-टैगिंग के बाद भुगतान में देरी (Swachh Bharat Rural)',
    category: 'स्वच्छ भारत मिशन (ग्रामीण) संबंधी (Swachh Bharat Rural)',
    summary:
      'घरेलू शौचालय आवेदन ब्लॉक व जिला स्तर पर सत्यापन में अटके रहते हैं, या निर्माण व जियो-टैगिंग के बाद भी वित्तीय सहायता एक वर्ष से अधिक समय तक लंबित रहती है।',
    citizenFeedback:
      'जब स्थिति "प्रक्रियाधीन (Under Process)" होते हुए भी शिकायत निस्तारित दिखा दी जाती है, तो नागरिक असंतुष्ट होते हैं।',
  },
};

/**
 * Full Hindi translations for Chapter 11 Verified Resolution Case Studies.
 */
export const SUCCESS_STORIES_HI: Record<
  number,
  { title: string; turnaround: string; summary: string }
> = {
  0: {
    title: 'असफल UPI-आधारित ATM नकद निकासी 2 दिनों में वापस (₹4,000)',
    turnaround: '2 दिन (2 Days)',
    summary:
      'बिजली कटौती के दौरान ATM से नकद न निकलने पर भी ₹4,000 कट गए थे। हेल्पलाइन के बाद भी रिफंड लंबित रहा, लेकिन CPGRAMS पर शिकायत दर्ज करने के 2 दिनों के भीतर राशि वापस मिल गई।',
  },
  1: {
    title: 'वर्षों से लंबित TDS आयकर रिफंड (AY 2010–12) का निस्तारण (₹66,120)',
    turnaround: 'बहु-वर्षीय लंबन के बाद समाधान',
    summary:
      'कर निर्धारण वर्ष 2010–11 और 2011–12 के कम TDS क्रेडिट की CPGRAMS समीक्षा के बाद विभाग ने AY 2010–11 में कोई मांग न होने की पुष्टि की और AY 2011–12 का ₹66,140 रिफंड जारी किया।',
  },
  2: {
    title: '2018 से लंबित दिवंगत कर्मचारी का वेतन बकाया जारी (₹96,964)',
    turnaround: '8 वर्ष की देरी के बाद समाधान',
    summary:
      'एक शोकाकुल परिवार के दिवंगत पिता का वेतन बकाया 2018 से अटका था। CPGRAMS जांच के बाद उत्तर रेलवे ने बिल स्वीकृत कर ₹96,964 की राशि जारी की।',
  },
  3: {
    title: 'व्यक्तिगत ऋण खाता 2 दिनों में समय पर बंद (अंतिम EMI ₹6,081)',
    turnaround: '2 दिन (2 Days)',
    summary:
      'गृह राज्य से बाहर तैनात उधारकर्ता को केवल ₹6,081 शेष होने पर भी ईमेल से लोन बंद करने का उत्तर नहीं मिला। CPGRAMS शिकायत के 2 दिनों में बैंक ने खाता बंद कर दिया।',
  },
};
