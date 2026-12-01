import { GoogleGenAI } from '@google/genai';

interface AskGuideRequestBody {
  query?: string;
  lang?: 'en' | 'hi';
  context?: {
    period?: string;
    national?: Record<string, unknown>;
    topMatches?: Array<Record<string, unknown>>;
  };
}

/**
 * Optional Layer 2 Server-Side Grounded AI Adapter for Netlify Functions.
 * - Uses ONLY server-side process.env.GEMINI_API_KEY (never exposed to browser).
 * - Strictly grounded in the verified official JSON context supplied in the request.
 * - Automatically returns `{ fallback: true }` when unconfigured or rate-limited so
 *   the frontend silently relies on the zero-cost Layer 1 local verified JSON engine.
 */
export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ fallback: true, error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ fallback: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const body = (await req.json()) as AskGuideRequestBody;
    const query = (body.query || '').trim().slice(0, 400);
    const lang = body.lang === 'hi' ? 'hi' : 'en';

    if (!query) {
      return new Response(JSON.stringify({ fallback: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const systemInstruction =
      'You are the verified data guide for Public Accountability Hub (India CPGRAMS DARPG data). ' +
      'STRICT RULES: Use ONLY numbers present in the provided VERIFIED_JSON_CONTEXT. ' +
      'NEVER invent, estimate, or hallucinate any figures, months, or state grievance splits. ' +
      'If a requested period or dataset is missing, state clearly that it is Awaiting Verified Official Dataset. ' +
      (lang === 'hi'
        ? 'Reply in clear natural Hindi while pairing difficult administrative terms with English in parentheses (e.g., दक्षता आयाम (Efficiency)). '
        : 'Reply in clear, concise institutional English. ') +
      'Return valid JSON with exact keys: { "answer": string, "bullets": string[] }. Keep answer under 2 sentences and max 3 short bullets.';

    const prompt = `VERIFIED_JSON_CONTEXT:\n${JSON.stringify(body.context || {})}\n\nUSER_QUESTION:\n${query}`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
      },
    });

    const rawText = (response.text || '').trim();
    if (!rawText) {
      return new Response(JSON.stringify({ fallback: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const parsed = JSON.parse(rawText) as { answer?: string; bullets?: string[] };
    if (!parsed.answer || typeof parsed.answer !== 'string') {
      return new Response(JSON.stringify({ fallback: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(
      JSON.stringify({
        fallback: false,
        answer: parsed.answer,
        bullets: Array.isArray(parsed.bullets) ? parsed.bullets.slice(0, 4) : [],
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch {
    return new Response(JSON.stringify({ fallback: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
