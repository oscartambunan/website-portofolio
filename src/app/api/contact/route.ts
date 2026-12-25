import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// In-memory module cache for resolved environment variables
const envCache = new Map<string, string>();
let envLoaded = false;

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getEnv(key: string, defaultValue = ''): string {
  if (process.env[key]) return process.env[key]!;
  if (envCache.has(key)) return envCache.get(key)!;
  if (envLoaded) return defaultValue;

  // Statically scoped directory search at runtime (avoids tracing outside project root)
  const candidateDirs = [
    process.cwd(),
    '/www/wwwroot/oscartambunan_portofolio_web',
    '/www/wwwroot/oscartambunan_portofolio_web/.next/standalone',
  ];
  const candidateFiles = ['.env.local', '.env.production', '.env'];

  for (const dir of candidateDirs) {
    for (const filename of candidateFiles) {
      try {
        const filePath = path.join(/* turbopackIgnore: true */ dir, filename);
        if (fs.existsSync(filePath)) {
          const fileContent = fs.readFileSync(filePath, 'utf-8');
          const lines = fileContent.split('\n');
          for (const line of lines) {
            const trimmed = line.trim();
            if (trimmed && !trimmed.startsWith('#')) {
              const eqIdx = trimmed.indexOf('=');
              if (eqIdx !== -1) {
                const k = trimmed.substring(0, eqIdx).trim();
                const v = trimmed.substring(eqIdx + 1).trim().replace(/^['"]|['"]$/g, '');
                envCache.set(k, v);
              }
            }
          }
          if (envCache.has(key)) {
            return envCache.get(key)!;
          }
        }
      } catch {
        // Continue search
      }
    }
  }

  envLoaded = true;
  return envCache.get(key) ?? defaultValue;
}

// Bounded-memory IP rate limiter: max 5 requests per 10 minutes per IP
// Capped at 2000 entries to prevent memory exhaustion
interface RateLimitEntry {
  count: number;
  resetTime: number;
}
const rateLimitMap = new Map<string, RateLimitEntry>();
const MAX_RATE_LIMIT_ENTRIES = 2000;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();

  // Periodic pruning if map exceeds threshold
  if (rateLimitMap.size > MAX_RATE_LIMIT_ENTRIES) {
    for (const [key, entry] of rateLimitMap.entries()) {
      if (entry.resetTime < now) {
        rateLimitMap.delete(key);
      }
    }
  }

  const existing = rateLimitMap.get(ip);
  if (!existing || existing.resetTime < now) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (existing.count >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }

  existing.count += 1;
  return true;
}

export async function POST(request: Request) {
  try {
    // Rate Limiting by Client IP (prioritize Cloudflare header to prevent spoofing)
    const clientIp =
      request.headers.get('cf-connecting-ip')?.trim() ||
      request.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
      'anonymous';

    if (!checkRateLimit(clientIp)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Terlalu banyak permintaan kontak. Silakan coba lagi dalam beberapa menit.',
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { name, email, subject, message } = body;

    // 1. Validation & length bounds
    if (!name || typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 100) {
      return NextResponse.json(
        { success: false, error: 'Nama wajib diisi (2–100 karakter).' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || typeof email !== 'string' || email.trim().length > 150 || !emailRegex.test(email.trim())) {
      return NextResponse.json(
        { success: false, error: 'Format email tidak valid (maksimal 150 karakter).' },
        { status: 400 }
      );
    }

    if (subject !== undefined && subject !== null && (typeof subject !== 'string' || subject.trim().length > 150)) {
      return NextResponse.json(
        { success: false, error: 'Subjek maksimal 150 karakter.' },
        { status: 400 }
      );
    }

    if (!message || typeof message !== 'string' || message.trim().length < 5 || message.trim().length > 5000) {
      return NextResponse.json(
        { success: false, error: 'Pesan wajib diisi (5–5000 karakter).' },
        { status: 400 }
      );
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = (typeof subject === 'string' && subject.trim()) || 'Tidak ada subjek';
    const cleanMessage = message.trim();

    const safeName = escapeHtml(cleanName);
    const safeEmail = escapeHtml(cleanEmail);
    const safeSubject = escapeHtml(cleanSubject);
    const safeMessage = escapeHtml(cleanMessage);

    const apiKey = getEnv('RESEND_API_KEY');
    if (!apiKey) {
      console.log('--- [Pesan Kontak Baru Diterima (Disimpan di Server)] ---');
      console.log(`Waktu: ${new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })}`);
      console.log(`Pengirim: ${cleanName} <${cleanEmail}>`);
      console.log(`Subjek: ${cleanSubject}`);
      console.log(`Pesan:\n${cleanMessage}`);
      console.log('--------------------------------------------------------');

      return NextResponse.json({
        success: true,
        message: 'Pesan berhasil diterima dan dicatat di server.',
      });
    }

    // 2. Kirim pesan asli menggunakan Resend API via Fetch (Native, Zero Dependency)
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: ['oss.tam1137@gmail.com'],
        reply_to: cleanEmail,
        subject: `[Portfolio Inquiry] ${cleanSubject}`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
            <div style="border-bottom: 2px solid #3b82f6; padding-bottom: 12px; margin-bottom: 20px;">
              <h2 style="color: #0f172a; margin: 0; font-size: 20px;">Pesan Baru dari Formulir Kontak</h2>
              <p style="color: #64748b; font-size: 13px; margin: 4px 0 0 0;">Website Portofolio oscartambunan.dev</p>
            </div>
            
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-size: 14px; width: 100px;"><strong>Pengirim:</strong></td>
                <td style="padding: 8px 0; color: #1e293b; font-size: 14px;">${safeName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-size: 14px;"><strong>Email:</strong></td>
                <td style="padding: 8px 0; color: #1e293b; font-size: 14px;"><a href="mailto:${safeEmail}" style="color: #3b82f6; text-decoration: none;">${safeEmail}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-size: 14px;"><strong>Subjek:</strong></td>
                <td style="padding: 8px 0; color: #1e293b; font-size: 14px;">${safeSubject}</td>
              </tr>
            </table>

            <div style="background-color: #f8fafc; border-left: 4px solid #3b82f6; padding: 16px; border-radius: 4px; margin-bottom: 24px;">
              <h4 style="margin: 0 0 8px 0; color: #334155; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Isi Pesan:</h4>
              <p style="margin: 0; color: #1e293b; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${safeMessage}</p>
            </div>

            <div style="text-align: center; border-top: 1px solid #f1f5f9; padding-top: 16px;">
              <p style="color: #94a3b8; font-size: 12px; margin: 0;">Dikirim secara otomatis dari infrastruktur portofolio Oscar Tambunan.</p>
            </div>
          </div>
        `,
      }),
    });

    const resendData = await resendResponse.json();

    if (!resendResponse.ok) {
      console.error('Gagal mengirim via Resend API:', resendData);
      return NextResponse.json(
        {
          success: false,
          error: resendData.message || 'Gagal mengirim email melalui penyedia layanan.',
        },
        { status: resendResponse.status }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Pesan Anda berhasil dikirim ke email Oscar.',
      id: resendData.id,
    });
  } catch (error) {
    console.error('Kesalahan server di /api/contact:', error);
    return NextResponse.json(
      { success: false, error: 'Terjadi kesalahan sistem internal. Silakan coba lagi nanti.' },
      { status: 500 }
    );
  }
}
