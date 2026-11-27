/**
 * Public Accountability Hub — Two-Tier AI Assistant Configuration Hook
 *
 * TIER 1 (Instant Local Engine — Default, Zero API Cost):
 *   Handles direct ministry lookups, rankings, comparisons, speed/pendency queries,
 *   methodology definitions, and direct section navigation instantaneously over
 *   the verified local JSON files in /data/compiled-2026-07.json.
 *
 * TIER 2 (Smart Reasoning Mode — Modular Gemini Proxy Hook):
 *   Triggered ONLY for open-ended multi-factor synthesis or explanatory questions
 *   that go beyond deterministic Tier 1 lookups.
 *
 * SECURITY RULE:
 *   NEVER hardcode a Gemini API key in static browser JavaScript.
 *   To enable live Tier 2 Gemini reasoning on Netlify/Cloudflare:
 *     1. Deploy a lightweight serverless proxy (e.g. Netlify Function at `/api/ask-data-guide`)
 *        using `@google/genai` with `process.env.GEMINI_API_KEY` stored in server secrets.
 *     2. Set `mode: 'proxy'` and `endpoint: '/api/ask-data-guide'` below.
 *     3. Ground the model strictly with the verified July 2026 JSON slices and prohibit
 *        fabricating any statistic not present in DARPG Report No. 51.
 */

window.PAH_AI_CONFIG = {
  mode: 'local-grounded', // 'local-grounded' (default, zero cost) | 'proxy' (optional server-side Gemini endpoint)
  endpoint: '',           // e.g. '/api/ask-data-guide' when serverless Gemini proxy is enabled
  model: 'gemini-4-hydrogen',
  strictGrounding: true,
  sourceCitation: 'DARPG CPGRAMS Monthly Report – July 2026 (Report No. 51)',
  systemRules: [
    'Answer strictly using the verified DARPG CPGRAMS Monthly Report – July 2026 (Report No. 51) JSON provided.',
    'NEVER invent, estimate, or extrapolate any number not present in the provided data.',
    'If a figure is absent or not published in the report, explicitly state "Data not published / N/A".',
    'Maintain strict editorial neutrality (use factual terms like "Highest Pending" or "Longest Average Closing Time").'
  ].join(' '),

  /**
   * Returns true when a query requests multi-factor reasoning or open-ended synthesis
   * that benefits from Tier 2 Reasoning Mode.
   */
  shouldEscalateToTier2(rawQuery) {
    const q = String(rawQuery || '').toLowerCase();
    return /\b(why|explain|analy[sz]e|pattern|patterns|correlat|implication|root cause|summarize|summary of|insight|insights|recommend|compare across|what explains|how does .* affect|trend analysis)\b/.test(q);
  },

  /**
   * Invokes the optional Tier 2 server-side Gemini proxy when configured.
   * Returns `{ answer: string, links?: Array<{label: string, href: string}>, tier: 'reasoning' }`
   * or `null` if proxy mode is disabled / unreachable.
   */
  async queryTier2Reasoning(question, groundingSlice) {
    if (this.mode !== 'proxy' || !this.endpoint) {
      return null;
    }
    const res = await fetch(this.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question,
        model: this.model,
        systemInstruction: this.systemRules,
        citation: this.sourceCitation,
        groundingContext: groundingSlice
      })
    });
    if (!res.ok) {
      throw new Error(`Tier 2 proxy returned HTTP ${res.status}`);
    }
    const payload = await res.json();
    if (!payload || !payload.answer) return null;
    return {
      answer: payload.answer,
      links: Array.isArray(payload.links) ? payload.links : [],
      tier: 'reasoning'
    };
  }
};
