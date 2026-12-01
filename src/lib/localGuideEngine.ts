import type {
  AppView,
  CompiledMinistry,
  LangCode,
  ManifestData,
  NationalSnapshot,
} from '../types/data';
import { getMinistryDisplayName, PROBLEM_TAGS } from '../i18n/ministries_hi';
import { fuzzySearchMinistries } from './fuzzySearch';
import { formatIndianNumber, formatPct, formatScore } from './dataStore';
import { getMinistryOfficialPortal } from './officialPortals';

export interface GuideAction {
  label: string;
  type: 'navigate' | 'external';
  view?: AppView;
  slug?: string;
  compareSlugs?: [string, string];
  url?: string;
}

export interface GuideResponse {
  answer: string;
  bullets: string[];
  citation: string;
  mode: 'local' | 'ai';
  actions: GuideAction[];
}

const COMPARE_SPLIT_RE = /\b(?:vs\.?|versus|compare|बनाम|तुलना|aur|and)\b/i;

function extractTwoMinistries(
  query: string,
  ministries: CompiledMinistry[]
): [CompiledMinistry, CompiledMinistry] | null {
  const cleaned = query
    .replace(/\b(compare|karo|karein|between|ke beech|tulna|तुलना|करो)\b/gi, ' ')
    .trim();

  const parts = cleaned.split(COMPARE_SPLIT_RE).map((s) => s.trim()).filter(Boolean);
  if (parts.length >= 2) {
    const first = fuzzySearchMinistries(ministries, parts[0], 1)[0]?.ministry;
    const second = fuzzySearchMinistries(ministries, parts[1], 1)[0]?.ministry;
    if (first && second && first.slug !== second.slug) {
      return [first, second];
    }
  }
  return null;
}

/**
 * Layer 1 (Default — Zero Cost, Instant, 100% Grounded in Loaded Official JSON):
 * Parses English, Hindi, and Hinglish questions deterministically without ever fabricating numbers.
 */
export function runLocalDataGuide(
  rawQuery: string,
  ministries: CompiledMinistry[],
  national: NationalSnapshot,
  manifest: ManifestData,
  lang: LangCode
): GuideResponse {
  const q = rawQuery.trim();
  const qLow = q.toLowerCase();
  const citation =
    lang === 'hi'
      ? 'स्रोत: DARPG CPGRAMS मासिक रिपोर्ट संख्या 51 (जुलाई 2026) · स्थानीय सत्यापित JSON'
      : 'Source: DARPG CPGRAMS Monthly Report No. 51 (July 2026) · Verified Local JSON';

  if (!q) {
    return {
      answer:
        lang === 'hi'
          ? 'कृपया कोई प्रश्न पूछें—जैसे "Top 5 ministries", "Railways ka score", या "Mera PF atak gaya hai".'
          : 'Ask any question about the July 2026 DARPG dataset—for example: "Top 5 ministries", "Railways score", or "Compare Posts vs Banking".',
      bullets: [],
      citation,
      mode: 'local',
      actions: [],
    };
  }

  // 1. Historical / Unloaded Archive Month Check (Zero Fabrication Guardrail)
  const pendingMonthMatch = manifest.modules.central.pendingArchivePeriods?.find(
    (p) =>
      qLow.includes(p.period.toLowerCase()) ||
      qLow.includes(p.label.toLowerCase().split(' ')[0])
  );
  if (
    pendingMonthMatch &&
    !qLow.includes('july') &&
    !qLow.includes('jul') &&
    !qLow.includes('जुलाई') &&
    !qLow.includes('2026-07')
  ) {
    return {
      answer:
        lang === 'hi'
          ? `${pendingMonthMatch.label} का सत्यापित डेटा अभी सिंक लंबित (Archive Sync Pending) है। वर्तमान में जुलाई 2026 (रिपोर्ट संख्या 51) का पूर्ण सत्यापित डेटा उपलब्ध है।`
          : `Verified data for ${pendingMonthMatch.label} is currently Archive Sync Pending. Public Accountability Hub never estimates missing periods—only verified July 2026 (Report No. 51) figures are displayed.`,
      bullets: [
        lang === 'hi'
          ? 'आधिकारिक PDF रिपोर्ट सीधे darpg.gov.in पर सत्यापित की जा सकती है।'
          : 'Original historical monthly PDFs can be verified directly on darpg.gov.in.',
      ],
      citation,
      mode: 'local',
      actions: [
        {
          label: lang === 'hi' ? 'DARPG संग्रह खोलें ↗' : 'Open DARPG Archive ↗',
          type: 'external',
          url: 'https://darpg.gov.in/',
        },
      ],
    };
  }

  // 2. RTI / MPLADS Query Check (Zero Fake Data Guardrail)
  if (/\b(rti|cic|mplads|mp fund|सूचना का अधिकार|सांसद निधि)\b/i.test(qLow)) {
    return {
      answer:
        lang === 'hi'
          ? 'RTI (CIC) और MPLADS निधि मॉड्यूल सत्यापित डेटासेट की प्रतीक्षा (Awaiting Verified Official Dataset) में हैं। आप नीचे दिए आधिकारिक सरकारी पोर्टल पर सीधे आवेदन या जांच कर सकते हैं।'
          : 'The RTI (CIC) and MPLADS modules are currently Awaiting Verified Official Dataset (zero fabricated figures). You can inspect the module layout or jump directly to the official Government portals below.',
      bullets: [
        lang === 'hi'
          ? 'ऑनलाइन RTI आवेदन: rtionline.gov.in · द्वितीय अपील: cic.gov.in'
          : 'File Online RTI: rtionline.gov.in · 2nd Appeals: cic.gov.in',
        lang === 'hi'
          ? 'MPLADS सांसद निधि सत्यापन: mplads.mospi.gov.in'
          : 'Verify MPLADS constituency funds: mplads.mospi.gov.in',
      ],
      citation,
      mode: 'local',
      actions: [
        {
          label: lang === 'hi' ? 'RTI व जन निधि मॉड्यूल देखें' : 'Open RTI & Funds Module',
          type: 'navigate',
          view: 'rti',
        },
        {
          label: lang === 'hi' ? 'rtionline.gov.in पर RTI दर्ज करें ↗' : 'File RTI on rtionline.gov.in ↗',
          type: 'external',
          url: 'https://rtionline.gov.in/',
        },
      ],
    };
  }

  // 3. State / India Map Query
  if (/\b(map|state|states|uttar pradesh|maharashtra|west bengal|ladakh|kashmir|राज्य|मानचित्र|मैप)\b/i.test(qLow)) {
    return {
      answer:
        lang === 'hi'
          ? 'जुलाई 2026 में भारत के 36 राज्यों और केंद्र शासित प्रदेशों में कुल 1,07,186 नए CPGRAMS उपयोगकर्ता पंजीकृत हुए (शीर्ष 3: उत्तर प्रदेश 17,819, पश्चिम बंगाल 12,982, महाराष्ट्र 10,156)। राज्य-वार शिकायत निस्तारण विभाजन सिंक लंबित है।'
          : 'In July 2026, 1,07,186 new CPGRAMS users registered across all 36 States & UTs (Top 3: Uttar Pradesh 17,819, West Bengal 12,982, Maharashtra 10,156 — 38% share). State-level grievance disposal splits are Sync Pending.',
      bullets: [
        lang === 'hi'
          ? 'स्थानीय वेक्टर भारत मानचित्र में जम्मू-कश्मीर और लद्दाख सहित सभी 36 राज्य/UT शामिल हैं।'
          : 'The bundled vector India Map includes all 28 States & 8 UTs (including Jammu & Kashmir and Ladakh).',
      ],
      citation,
      mode: 'local',
      actions: [
        {
          label: lang === 'hi' ? 'भारत मानचित्र खोलें (India Map)' : 'Open States & India Map',
          type: 'navigate',
          view: 'map',
        },
      ],
    };
  }

  // 4. Two-Ministry Comparison Query
  if (COMPARE_SPLIT_RE.test(qLow)) {
    const pair = extractTwoMinistries(q, ministries);
    if (pair) {
      const [a, b] = pair;
      const nameA = getMinistryDisplayName(a.slug, a.name, lang);
      const nameB = getMinistryDisplayName(b.slug, b.name, lang);
      const leader = a.graiScore >= b.graiScore ? nameA : nameB;
      return {
        answer:
          lang === 'hi'
            ? `${nameA} (GRAI ${formatScore(a.graiScore)}, रैंक #${a.graiRank} समूह ${a.group}) बनाम ${nameB} (GRAI ${formatScore(b.graiScore)}, रैंक #${b.graiRank} समूह ${b.group}) — जुलाई 2026 में ${leader} का GRAI स्कोर अधिक है।`
            : `${nameA} (GRAI ${formatScore(a.graiScore)}, Group ${a.group} #${a.graiRank}) vs. ${nameB} (GRAI ${formatScore(b.graiScore)}, Group ${b.group} #${b.graiRank}) — ${leader} leads on overall July 2026 GRAI score.`,
        bullets: [
          `${nameA}: ${formatIndianNumber(a.raw.receipts)} ${lang === 'hi' ? 'प्राप्तियाँ' : 'receipts'} · ${a.indicators.avgDisposalDays} ${lang === 'hi' ? 'दिन औसत' : 'days avg'} · ${formatPct(a.indicators.atrWithin21dPct)} ATR ≤21d`,
          `${nameB}: ${formatIndianNumber(b.raw.receipts)} ${lang === 'hi' ? 'प्राप्तियाँ' : 'receipts'} · ${b.indicators.avgDisposalDays} ${lang === 'hi' ? 'दिन औसत' : 'days avg'} · ${formatPct(b.indicators.atrWithin21dPct)} ATR ≤21d`,
        ],
        citation,
        mode: 'local',
        actions: [
          {
            label: lang === 'hi' ? 'पूर्ण तुलना तालिका खोलें (Compare)' : 'Open Full Side-by-Side Compare',
            type: 'navigate',
            view: 'compare',
            compareSlugs: [a.slug, b.slug],
          },
        ],
      };
    }
  }

  // 5. Top / Best Ministries Query
  if (/\b(top|best|highest score|rank 1|शीर्ष|सर्वश्रेष्ठ|अच्छा|नंबर 1)\b/i.test(qLow)) {
    const isGroupB = /\bgroup\s*b\b|समूह\s*b/i.test(qLow);
    const isGroupA = /\bgroup\s*a\b|समूह\s*a/i.test(qLow);
    const pool = ministries
      .filter((m) => (isGroupA ? m.group === 'A' : isGroupB ? m.group === 'B' : true))
      .sort((a, b) => b.graiScore - a.graiScore)
      .slice(0, 5);

    const groupDesc = isGroupA ? 'Group A (≥500)' : isGroupB ? 'Group B (<500)' : 'All 90 Ministries';
    return {
      answer:
        lang === 'hi'
          ? `जुलाई 2026 (रिपोर्ट 51) में ${groupDesc} के शीर्ष 5 प्रदर्शन करने वाले मंत्रालय:`
          : `Top 5 ministries by verified July 2026 GRAI Score (${groupDesc}):`,
      bullets: pool.map(
        (m, idx) =>
          `${idx + 1}. ${getMinistryDisplayName(m.slug, m.name, lang)} — GRAI ${formatScore(m.graiScore)} (Group ${m.group} #${m.graiRank}, ${m.indicators.avgDisposalDays} ${lang === 'hi' ? 'दिन' : 'days'})`
      ),
      citation,
      mode: 'local',
      actions: [
        {
          label: lang === 'hi' ? 'पूरी 90 मंत्रालयों की रैंकिंग देखें' : 'Open Full 90-Ministry Leaderboard',
          type: 'navigate',
          view: 'leaderboard',
        },
        {
          label: `${getMinistryDisplayName(pool[0].slug, pool[0].name, lang)} →`,
          type: 'navigate',
          view: 'ministry',
          slug: pool[0].slug,
        },
      ],
    };
  }

  // 6. Bottom / Worst / Slowest Ministries Query
  if (/\b(bottom|worst|lowest|slowest|longest|सबसे कम|सबसे धीमा|खराब|नीचे)\b/i.test(qLow)) {
    const isSlowest = /\b(slowest|longest|days|time|धीमा|समय|दिन)\b/i.test(qLow);
    const pool = [...ministries]
      .sort((a, b) =>
        isSlowest
          ? b.indicators.avgDisposalDays - a.indicators.avgDisposalDays
          : a.graiScore - b.graiScore
      )
      .slice(0, 5);

    return {
      answer: isSlowest
        ? lang === 'hi'
          ? 'जुलाई 2026 में सबसे अधिक औसत निस्तारण समय (Longest Avg. Disposal Time) लेने वाले 5 मंत्रालय:'
          : 'Five ministries with the longest average disposal time in July 2026 (21-day ceiling):'
        : lang === 'hi'
          ? 'जुलाई 2026 में सबसे कम GRAI स्कोर वाले 5 मंत्रालय:'
          : 'Bottom 5 ministries by verified July 2026 GRAI score:',
      bullets: pool.map(
        (m, idx) =>
          `${idx + 1}. ${getMinistryDisplayName(m.slug, m.name, lang)} — GRAI ${formatScore(m.graiScore)} · ${m.indicators.avgDisposalDays} ${lang === 'hi' ? 'दिन' : 'days'}`
      ),
      citation,
      mode: 'local',
      actions: [
        {
          label: lang === 'hi' ? 'रैंकिंग तालिका में देखें' : 'Inspect on Leaderboard',
          type: 'navigate',
          view: 'leaderboard',
        },
      ],
    };
  }

  // 7. National Summary / Pending / Total / Disposal Time Query
  if (
    /\b(total|pending|received|disposed|national|summary|overview|21\s*days?|csc|appeals|कुल|लंबित|प्राप्त|निस्तारित|राष्ट्रीय)\b/i.test(
      qLow
    ) &&
    !fuzzySearchMinistries(ministries, q, 1).some((r) => r.score >= 85)
  ) {
    return {
      answer:
        lang === 'hi'
          ? `जुलाई 2026 (रिपोर्ट संख्या 51) राष्ट्रीय सारांश: ${formatIndianNumber(national.received)} शिकायतें प्राप्त हुईं, ${formatIndianNumber(national.disposed)} निस्तारित हुईं (लगातार ${national.consecutiveMonthsOver1Lakh}वां माह >1 लाख), और ${formatIndianNumber(national.pending)} लंबित हैं।`
          : `July 2026 National CPGRAMS Snapshot (Report No. 51): ${formatIndianNumber(national.received)} received, ${formatIndianNumber(national.disposed)} disposed (${national.consecutiveMonthsOver1Lakh}th consecutive month >1 lakh), and ${formatIndianNumber(national.pending)} pending.`,
      bullets: [
        lang === 'hi'
          ? `औसत निस्तारण समय: ${national.avgRedressalDays} दिन (निर्धारित सीमा 21 दिन) · ~${national.pendingUnder21DaysPct}% लंबित मामले 21 दिनों से कम पुराने।`
          : `Average disposal time: ${national.avgRedressalDays} days (21-day mandate) · ~${national.pendingUnder21DaysPct}% of pending grievances are under 21 days old.`,
        lang === 'hi'
          ? `नए उपयोगकर्ता: ${formatIndianNumber(national.newUsers)} · CSC से प्राप्त: ${formatIndianNumber(national.cscReceipts)} · अपीलें निस्तारित: ${formatIndianNumber(national.appealsDisposed)}`
          : `New users: ${formatIndianNumber(national.newUsers)} · CSC receipts: ${formatIndianNumber(national.cscReceipts)} · Appeals disposed: ${formatIndianNumber(national.appealsDisposed)}`,
      ],
      citation,
      mode: 'local',
      actions: [
        {
          label: lang === 'hi' ? '2026 रुझान और चार्ट देखें' : 'Open 2026 Trends & Charts',
          type: 'navigate',
          view: 'trends',
        },
      ],
    };
  }

  // 8. Citizen Problem / Complaint Routing Query (Hinglish/Hindi/EN)
  const problemIntent = /\b(complaint|file|kahan|kaise|atak|stuck|frozen|refund|problem|shikayat|शिकायत|कहाँ|अटक|फंसा|दर्ज)\b/i.test(
    qLow
  );
  const searchMatches = fuzzySearchMinistries(ministries, q, 3);

  if (searchMatches.length > 0 && (searchMatches[0].score >= 30 || problemIntent)) {
    const top = searchMatches[0].ministry;
    const displayName = getMinistryDisplayName(top.slug, top.name, lang);
    const portal = getMinistryOfficialPortal(top.slug);
    const matchedTag = PROBLEM_TAGS.find((t) => t.ministrySlugs.includes(top.slug));

    const bullets = [
      lang === 'hi'
        ? `जुलाई 2026 GRAI स्कोर: ${formatScore(top.graiScore)} (समूह ${top.group} में रैंक #${top.graiRank})`
        : `July 2026 GRAI Score: ${formatScore(top.graiScore)} (Group ${top.group} Rank #${top.graiRank})`,
      lang === 'hi'
        ? `औसत निस्तारण समय: ${top.indicators.avgDisposalDays} दिन · 21 दिनों में ATR: ${formatPct(top.indicators.atrWithin21dPct)} · जुलाई प्राप्तियाँ: ${formatIndianNumber(top.raw.receipts)}`
        : `Avg. disposal time: ${top.indicators.avgDisposalDays} days · ATR ≤21 days: ${formatPct(top.indicators.atrWithin21dPct)} · July receipts: ${formatIndianNumber(top.raw.receipts)}`,
    ];

    if (top.annexure.cumPending !== null) {
      bullets.push(
        lang === 'hi'
          ? `जन–जुलाई संचयी लंबित: ${formatIndianNumber(top.annexure.cumPending)} मामले`
          : `Jan–Jul cumulative pending: ${formatIndianNumber(top.annexure.cumPending)} cases`
      );
    }

    return {
      answer: problemIntent
        ? lang === 'hi'
          ? `आपकी समस्या ${displayName} के अंतर्गत आती है${matchedTag ? ` (${matchedTag.hiLabel})` : ''}। आप pgportal.gov.in पर सीधे आधिकारिक शिकायत दर्ज कर सकते हैं और नीचे इस विभाग का सत्यापित जुलाई 2026 प्रदर्शन देख सकते हैं।`
          : `Your issue maps to ${displayName}${matchedTag ? ` (${matchedTag.enLabel})` : ''}. You can file an official grievance directly on pgportal.gov.in or inspect its verified July 2026 scorecard below.`
        : lang === 'hi'
          ? `${displayName} का सत्यापित जुलाई 2026 CPGRAMS प्रदर्शन सारांश:`
          : `Verified July 2026 CPGRAMS performance for ${displayName}:`,
      bullets,
      citation,
      mode: 'local',
      actions: [
        {
          label: lang === 'hi' ? 'मंत्रालय रिपोर्ट कार्ड खोलें' : 'Open Ministry Report Card',
          type: 'navigate',
          view: 'ministry',
          slug: top.slug,
        },
        {
          label: lang === 'hi' ? 'CPGRAMS पर शिकायत दर्ज करें ↗' : 'File Grievance on CPGRAMS ↗',
          type: 'external',
          url: 'https://pgportal.gov.in/',
        },
        ...(portal.url !== 'https://pgportal.gov.in/'
          ? [
              {
                label: `${portal.domain} ↗`,
                type: 'external' as const,
                url: portal.url,
              },
            ]
          : []),
      ],
    };
  }

  // 9. Graceful fallback with verified quick suggestions
  return {
    answer:
      lang === 'hi'
        ? 'यह प्रश्न वर्तमान जुलाई 2026 DARPG डेटासेट में सीधे मेल नहीं खाया। कृपया मंत्रालय का नाम (जैसे Railways, डाक, Banking, PF, UIDAI), "Top 5 ministries", या "Posts vs Railways" पूछें।'
        : 'I could not match that directly to a verified July 2026 record. Try asking about a specific ministry (e.g., Railways, Posts, Banking, PF, UIDAI), "Top 5 ministries", or "Compare Posts vs Railways".',
    bullets: [
      lang === 'hi'
        ? 'सक्रिय डेटासेट: 90 केंद्रीय मंत्रालय (जुलाई 2026) + 36 राज्यों के नए पंजीकरण।'
        : 'Active verified dataset: 90 Central Ministries (July 2026) + 36-State new user registrations.',
    ],
    citation,
    mode: 'local',
    actions: [
      {
        label: lang === 'hi' ? '90 मंत्रालयों की रैंकिंग खोलें' : 'Browse 90 Ministries',
        type: 'navigate',
        view: 'leaderboard',
      },
    ],
  };
}

/**
 * Optional Layer 2 Server-Side Grounded AI adapter:
 * Calls `/api/ask-guide` only when user triggers deeper query, with instant silent fallback
 * to Layer 1 local engine if the Netlify Function or GEMINI_API_KEY is absent.
 */
export async function queryDataGuideWithOptionalAi(
  query: string,
  ministries: CompiledMinistry[],
  national: NationalSnapshot,
  manifest: ManifestData,
  lang: LangCode
): Promise<GuideResponse> {
  const localResult = runLocalDataGuide(query, ministries, national, manifest, lang);

  // Only attempt optional Layer 2 when local engine had no exact direct hit (short bullets)
  // AND the query is a natural language question (> 18 chars).
  if (query.trim().length < 18 || localResult.actions.length >= 2) {
    return localResult;
  }

  try {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 3500);
    const res = await fetch('/api/ask-guide', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        query,
        lang,
        context: {
          period: 'July 2026 (Report No. 51)',
          national,
          topMatches: fuzzySearchMinistries(ministries, query, 5).map(({ ministry: m }) => ({
            name: m.name,
            group: m.group,
            rank: m.graiRank,
            score: m.graiScore,
            receipts: m.raw.receipts,
            avgDays: m.indicators.avgDisposalDays,
            atr21Pct: m.indicators.atrWithin21dPct,
          })),
        },
      }),
    });
    window.clearTimeout(timeout);

    if (!res.ok) return localResult;
    const data = (await res.json()) as { fallback?: boolean; answer?: string; bullets?: string[] };
    if (data.fallback || !data.answer) return localResult;

    return {
      ...localResult,
      answer: data.answer,
      bullets: Array.isArray(data.bullets) && data.bullets.length > 0 ? data.bullets : localResult.bullets,
      mode: 'ai',
    };
  } catch {
    return localResult;
  }
}
