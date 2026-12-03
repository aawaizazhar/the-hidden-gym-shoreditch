import { NextRequest, NextResponse } from 'next/server';
import { ThinkingLevel, Type } from '@google/genai';
import {
  INTEREST_OPTIONS,
  MEMBERSHIP_PLANS,
  TIMETABLE_SESSIONS,
  TRAINING_GOALS,
  type ClassSession,
} from '@/data/scheduleCatalog';
import { getGeminiClient } from '@/lib/gemini';

interface PlannerRequestPayload {
  prompt?: unknown;
}

interface RawRecommendation {
  sessionId?: string;
  reason?: string;
}

interface RawGeminiPlan {
  headline?: string;
  rationale?: string;
  recommendations?: RawRecommendation[];
  recommendedGoal?: string;
  recommendedInterest?: string;
  strengthFloorNote?: string;
}

export interface PlannedSessionItem {
  session: ClassSession;
  reason: string;
}

export interface TimetablePlanResult {
  headline: string;
  rationale: string;
  recommendations: PlannedSessionItem[];
  recommendedGoal: string;
  recommendedInterest: string;
  strengthFloorNote: string;
}

function sanitizeNoEmDash(text: string): string {
  return text.replace(/—/g, ', ').replace(/\s+,/g, ',');
}

export async function POST(request: NextRequest) {
  let body: PlannerRequestPayload;
  try {
    body = (await request.json()) as PlannerRequestPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';

  if (prompt.length < 6) {
    return NextResponse.json(
      {
        ok: false,
        error:
          'Tell us a little more about your goals or availability (at least 6 characters).',
      },
      { status: 400 }
    );
  }

  if (prompt.length > 500) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Please keep your request under 500 characters.',
      },
      { status: 400 }
    );
  }

  let ai;
  try {
    ai = getGeminiClient();
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : 'Gemini API key is unavailable on the server.';
    return NextResponse.json({ ok: false, error: message }, { status: 503 });
  }

  const systemInstruction = `You are the head coaching desk at The Hidden Gym in London E2 (Copperfield Mews, 14 Redchurch Street, three minutes from Shoreditch High Street).
Your job is to recommend a realistic weekly training mix (2 to 4 sessions) drawn STRICTLY from the provided TIMETABLE_SESSIONS JSON based on the visitor's request.

Rules:
1. Only choose sessionId values that exist verbatim in TIMETABLE_SESSIONS. Never invent classes, coaches, or times.
2. Respect any days, time-of-day constraints (morning 07:00, lunchtime 12:30, evening 17:45-20:45, weekend), experience level, or physical niggles mentioned by the visitor.
3. For beginners in karate or kickboxing, prefer "All levels" or "Beginners welcome" sessions (avoid "6+ months exp" sparring unless they explicitly ask for sparring).
4. Write in The Hidden Gym's calm, straight-talking London voice: practical, grounded, zero corporate fitness buzzwords, zero hype.
5. NEVER use em-dashes in any field. Use periods, commas, or colons instead.
6. Set recommendedGoal to the single exact matching string from TRAINING_GOALS.
7. Set recommendedInterest to the single exact matching string from INTEREST_OPTIONS that fits the classes chosen (for example, Gym + Classes (£35/mo) if no martial arts are included, Full: Single Martial Art (£60/mo) if one martial art is included, Full: All Martial Arts (£75/mo) if both karate and kickboxing are included, or Flexi Pass: 10 visits (£40) for once-a-week visitors).`;

  const groundedContext = JSON.stringify({
    visitorRequest: prompt,
    TIMETABLE_SESSIONS,
    MEMBERSHIP_PLANS: MEMBERSHIP_PLANS.map((p) => ({
      name: p.name,
      priceGbpPerMonth: p.price,
      interestValue: p.interestValue,
    })),
    TRAINING_GOALS,
    INTEREST_OPTIONS,
  });

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      headline: {
        type: Type.STRING,
        description:
          'Short 5 to 9 word title summarizing this personalized weekly plan.',
      },
      rationale: {
        type: Type.STRING,
        description:
          'Two to three calm, practical sentences explaining how the selected sessions fit the visitor schedule and goals.',
      },
      recommendations: {
        type: Type.ARRAY,
        description: 'Between 2 and 4 recommended timetable sessions.',
        items: {
          type: Type.OBJECT,
          properties: {
            sessionId: {
              type: Type.STRING,
              description: 'Exact id from TIMETABLE_SESSIONS (e.g. "mon-0700").',
            },
            reason: {
              type: Type.STRING,
              description:
                'One concise sentence explaining why this specific session fits.',
            },
          },
          required: ['sessionId', 'reason'],
        },
      },
      recommendedGoal: {
        type: Type.STRING,
        description: 'Exact matching value from TRAINING_GOALS.',
      },
      recommendedInterest: {
        type: Type.STRING,
        description: 'Exact matching value from INTEREST_OPTIONS.',
      },
      strengthFloorNote: {
        type: Type.STRING,
        description:
          'One short practical note about open strength floor hours or in-house therapies if helpful.',
      },
    },
    required: [
      'headline',
      'rationale',
      'recommendations',
      'recommendedGoal',
      'recommendedInterest',
      'strengthFloorNote',
    ],
  };

  const getErrorStatus = (err: unknown): number => {
    if (
      typeof err === 'object' &&
      err !== null &&
      'status' in err &&
      typeof (err as { status?: unknown }).status === 'number'
    ) {
      return (err as { status: number }).status;
    }
    return 500;
  };

  const isTransientCapacityError = (err: unknown): boolean => {
    const status = getErrorStatus(err);
    const msg = err instanceof Error ? err.message : String(err);
    return (
      status === 503 ||
      msg.includes('UNAVAILABLE') ||
      msg.includes('high demand')
    );
  };

  const invokeModel = async (model: string) => {
    return ai.models.generateContent({
      model,
      contents: groundedContext,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema,
      },
    });
  };

  try {
    let response;
    try {
      response = await invokeModel('gemini-4-hydrogen');
    } catch (firstErr) {
      if (!isTransientCapacityError(firstErr)) {
        throw firstErr;
      }
      await new Promise((resolve) => setTimeout(resolve, 750));
      try {
        response = await invokeModel('gemini-4-hydrogen');
      } catch (secondErr) {
        if (!isTransientCapacityError(secondErr)) {
          throw secondErr;
        }
        response = await invokeModel('gemini-3.1-flash-lite');
      }
    }

    const rawText = (response.text ?? '').trim();
    if (!rawText) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'The planner returned an empty response. Please try phrasing your request again.',
        },
        { status: 502 }
      );
    }

    const cleanedJson = rawText
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();

    let parsed: RawGeminiPlan;
    try {
      parsed = JSON.parse(cleanedJson) as RawGeminiPlan;
    } catch (parseErr) {
      console.error('[timetable-plan] JSON parse error:', parseErr, rawText);
      return NextResponse.json(
        {
          ok: false,
          error:
            'The planner returned an unexpected format. Please try again.',
        },
        { status: 502 }
      );
    }

    const sessionById = new Map(TIMETABLE_SESSIONS.map((s) => [s.id, s]));
    const seenIds = new Set<string>();
    const verifiedRecommendations: PlannedSessionItem[] = [];

    for (const rec of parsed.recommendations ?? []) {
      const id = typeof rec.sessionId === 'string' ? rec.sessionId.trim() : '';
      const session = sessionById.get(id);
      if (session && !seenIds.has(id)) {
        seenIds.add(id);
        verifiedRecommendations.push({
          session,
          reason: sanitizeNoEmDash(
            typeof rec.reason === 'string' && rec.reason.trim()
              ? rec.reason.trim()
              : 'Fits your availability and training focus.'
          ),
        });
      }
      if (verifiedRecommendations.length >= 4) break;
    }

    if (verifiedRecommendations.length === 0) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'No matching classes were found for those constraints. Try widening your available days or times.',
        },
        { status: 422 }
      );
    }

    const validGoal = TRAINING_GOALS.includes(parsed.recommendedGoal ?? '')
      ? (parsed.recommendedGoal as string)
      : TRAINING_GOALS[1];

    const validInterest = INTEREST_OPTIONS.includes(
      parsed.recommendedInterest ?? ''
    )
      ? (parsed.recommendedInterest as string)
      : INTEREST_OPTIONS[0];

    const plan: TimetablePlanResult = {
      headline: sanitizeNoEmDash(
        parsed.headline?.trim() || 'Your weekly mix at Copperfield Mews'
      ),
      rationale: sanitizeNoEmDash(
        parsed.rationale?.trim() ||
          'A balanced mix selected from our coached timetable to match your week.'
      ),
      recommendations: verifiedRecommendations,
      recommendedGoal: validGoal,
      recommendedInterest: validInterest,
      strengthFloorNote: sanitizeNoEmDash(
        parsed.strengthFloorNote?.trim() ||
          'Open strength floor is available across all staffed hours seven days a week.'
      ),
    };

    return NextResponse.json({ ok: true, plan }, { status: 200 });
  } catch (err) {
    console.error('[timetable-plan] Gemini API error:', err);
    const rawMsg = err instanceof Error ? err.message : String(err);
    const errStatus = getErrorStatus(err);

    if (
      rawMsg.includes('API_KEY_INVALID') ||
      rawMsg.includes('PERMISSION_DENIED') ||
      errStatus === 403
    ) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'Gemini API authorization failed. Please check your GEMINI_API_KEY in Settings > Secrets.',
        },
        { status: 403 }
      );
    }

    if (rawMsg.includes('RESOURCE_EXHAUSTED') || errStatus === 429) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'Planner quota reached for the moment. Please wait a moment and try again.',
        },
        { status: 429 }
      );
    }

    if (isTransientCapacityError(err)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'The timetable planner is temporarily busy due to high demand. Please wait a few seconds and try again.',
        },
        { status: 503 }
      );
    }

    if (rawMsg.includes('NOT_FOUND') || errStatus === 404) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'The configured planner model is currently unavailable. Please try again later.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: false,
        error:
          'Unable to build your timetable plan right now. Please try again in a moment.',
      },
      { status: errStatus >= 400 && errStatus < 600 ? errStatus : 500 }
    );
  }
}
