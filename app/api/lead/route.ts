import { NextRequest, NextResponse } from 'next/server';

interface LeadPayload {
  name?: unknown;
  email?: unknown;
  goal?: unknown;
  interest?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: LeadPayload;
  try {
    body = (await request.json()) as LeadPayload;
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: 'Invalid request payload. Please check your details and try again.',
      },
      { status: 400 }
    );
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const goal = typeof body.goal === 'string' ? body.goal.trim() : '';
  const interest = typeof body.interest === 'string' ? body.interest.trim() : '';

  const fieldErrors: Record<string, string> = {};

  if (name.length < 2) {
    fieldErrors.name = 'Please enter your first name (at least 2 characters).';
  } else if (name.length > 80) {
    fieldErrors.name = 'First name must be 80 characters or fewer.';
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    fieldErrors.email = 'Please enter a valid email address.';
  }

  if (!goal) {
    fieldErrors.goal = 'Please select what you are coming in for.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Please check the highlighted fields before submitting.',
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const passCode = `SE1-${randomSuffix}`;
  const validDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
  const validUntil = validDate.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return NextResponse.json(
    {
      ok: true,
      passCode,
      validUntil,
      lead: {
        name,
        email,
        goal,
        interest: interest || 'First visit: Free Day Pass',
      },
      message: `Your free day pass (${passCode}) is reserved for ${name}. Show this code at Lion Court reception within 14 days.`,
    },
    { status: 201 }
  );
}
