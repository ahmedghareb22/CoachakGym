import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email(),
  phone: z.string().trim().min(6).max(40),
  topic: z.string().trim().min(2).max(80),
  message: z.string().trim().min(5).max(2000),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: 'Invalid contact payload', issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      referenceId: `MSG-${Date.now().toString(36).toUpperCase()}`,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON request' }, { status: 400 });
  }
}
