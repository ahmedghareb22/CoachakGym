import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const joinSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email(),
  phone: z.string().trim().min(6).max(40),
  planCode: z.enum(['day-pass', 'basic', 'pro', 'elite']),
  billingCycle: z.enum(['monthly', 'yearly']),
  branchId: z.string().trim().min(2).max(80),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = joinSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: 'Invalid membership submission', issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      membershipRef: `MBR-${Date.now().toString(36).toUpperCase()}`,
      planCode: parsed.data.planCode,
    });
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON request' }, { status: 400 });
  }
}
