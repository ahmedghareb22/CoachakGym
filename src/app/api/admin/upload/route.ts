import { NextRequest, NextResponse } from 'next/server';
import { put } from '@vercel/blob';
import { getAdminSession } from '@/lib/auth';
import { getBlobReadWriteToken } from '@/lib/env';

const MAX_BYTES = 4.5 * 1024 * 1024;
const ALLOWED_MIME = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
  'image/gif',
]);

function isTrustedOrigin(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return true;
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host');
  if (!host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  if (!isTrustedOrigin(req)) {
    return NextResponse.json({ ok: false, error: 'Invalid request origin' }, { status: 403 });
  }

  const token = getBlobReadWriteToken();
  if (!token) {
    return NextResponse.json(
      {
        ok: false,
        error: 'BLOB_READ_WRITE_TOKEN is not configured. Paste an external HTTPS image URL instead.',
      },
      { status: 400 }
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get('file');
    if (!(file instanceof File)) {
      return NextResponse.json({ ok: false, error: 'No image file uploaded.' }, { status: 400 });
    }
    if (!ALLOWED_MIME.has(file.type)) {
      return NextResponse.json(
        { ok: false, error: 'Unsupported file type. Use JPG, PNG, WebP, or AVIF.' },
        { status: 400 }
      );
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { ok: false, error: 'Image file must be 4.5MB or smaller.' },
        { status: 400 }
      );
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-').slice(0, 80);
    const blob = await put(`products/${Date.now()}-${safeName}`, file, {
      access: 'public',
      token,
    });

    return NextResponse.json({ ok: true, url: blob.url });
  } catch (err) {
    console.error('[upload] Vercel Blob upload error:', err);
    return NextResponse.json({ ok: false, error: 'Image upload failed.' }, { status: 500 });
  }
}
