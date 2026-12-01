import type { CompiledMinistry } from '../types/data';
import { MINISTRIES_HI, MINISTRY_SEARCH_KEYWORDS } from '../i18n/ministries_hi';

function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Lightweight bounded Levenshtein distance for typo tolerance (e.g. "railwy", "bankng").
 */
function levenshtein(a: string, b: string, maxDist = 2): number {
  if (Math.abs(a.length - b.length) > maxDist) return maxDist + 1;
  const dp: number[] = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    let rowMin = dp[0];
    for (let j = 1; j <= b.length; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
      if (dp[j] < rowMin) rowMin = dp[j];
    }
    if (rowMin > maxDist) return maxDist + 1;
  }
  return dp[b.length];
}

export interface SearchMatch {
  ministry: CompiledMinistry;
  score: number;
  matchedKeyword?: string;
}

/**
 * Instant fuzzy search across all 90 Central Ministries supporting:
 * - Official English name & shortCode
 * - Natural Hindi name (MINISTRIES_HI)
 * - Hinglish & everyday citizen keywords (PF, UPI, Daak, Rail, Aadhaar, etc.)
 * - Minor spelling typos
 */
export function fuzzySearchMinistries(
  ministries: CompiledMinistry[],
  rawQuery: string,
  limit = 90
): SearchMatch[] {
  const query = normalizeText(rawQuery);
  if (!query) {
    return ministries.slice(0, limit).map((ministry) => ({ ministry, score: 1 }));
  }

  const tokens = query.split(' ').filter((t) => t.length > 0);
  const results: SearchMatch[] = [];

  for (const m of ministries) {
    const enNorm = normalizeText(m.name);
    const hiNorm = normalizeText(MINISTRIES_HI[m.slug] || '');
    const codeNorm = normalizeText(m.shortCode);
    const keywords = MINISTRY_SEARCH_KEYWORDS[m.slug] || [];
    const keywordsNorm = keywords.map(normalizeText);

    let score = 0;
    let matchedKeyword: string | undefined;

    if (enNorm === query || hiNorm === query || codeNorm === query) {
      score += 120;
    } else if (enNorm.includes(query) || hiNorm.includes(query)) {
      score += 85;
    } else if (codeNorm.includes(query)) {
      score += 75;
    }

    for (let idx = 0; idx < keywordsNorm.length; idx++) {
      const kw = keywordsNorm[idx];
      if (kw === query) {
        score += 105;
        matchedKeyword = keywords[idx];
        break;
      } else if (kw.includes(query) || query.includes(kw)) {
        score += 65;
        matchedKeyword = keywords[idx];
      }
    }

    const haystackWords = `${enNorm} ${hiNorm} ${codeNorm} ${keywordsNorm.join(' ')}`.split(' ');
    let matchedTokenCount = 0;

    for (const tok of tokens) {
      let tokHit = false;
      for (const word of haystackWords) {
        if (!word) continue;
        if (word === tok) {
          score += 24;
          tokHit = true;
          break;
        }
        if (word.startsWith(tok) && tok.length >= 2) {
          score += 18;
          tokHit = true;
          break;
        }
        if (word.includes(tok) && tok.length >= 3) {
          score += 12;
          tokHit = true;
          break;
        }
        if (tok.length >= 4 && word.length >= 4 && levenshtein(tok, word, 1) <= 1) {
          score += 10;
          tokHit = true;
          break;
        }
      }
      if (tokHit) matchedTokenCount += 1;
    }

    if (tokens.length > 1 && matchedTokenCount === tokens.length) {
      score += 35;
    }

    if (score >= 12) {
      results.push({ ministry: m, score, matchedKeyword });
    }
  }

  results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return b.ministry.graiScore - a.ministry.graiScore;
  });

  return results.slice(0, limit);
}
