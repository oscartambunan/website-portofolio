import { NextRequest, NextResponse } from 'next/server';

const COUNTRY_NAMES: Record<string, string> = {
  ID: 'Indonesia',
  SG: 'Singapore',
  MY: 'Malaysia',
  US: 'United States',
  JP: 'Japan',
  AU: 'Australia',
  GB: 'United Kingdom',
  DE: 'Germany',
  NL: 'Netherlands',
  HK: 'Hong Kong',
  KR: 'South Korea',
  TW: 'Taiwan',
  TH: 'Thailand',
  VN: 'Vietnam',
  PH: 'Philippines',
  IN: 'India',
};

function formatLocation(countryCode: string | null, city: string | null): string {
  if (!countryCode || countryCode === 'XX' || countryCode === 'T1') {
    return 'Local Network';
  }
  const country = COUNTRY_NAMES[countryCode.toUpperCase()] ?? countryCode.toUpperCase();
  return city ? `${city}, ${country}` : country;
}

export async function GET(req: NextRequest) {
  const headers = req.headers;

  const cfRay = headers.get('cf-ray');
  const id = cfRay
    ? cfRay.split('-')[0].toUpperCase()
    : crypto.randomUUID().slice(0, 12).toUpperCase();

  const forwarded = headers.get('x-forwarded-for');
  const rawIp =
    headers.get('cf-connecting-ip') ||
    (forwarded ? forwarded.split(',')[0].trim() : null) ||
    headers.get('x-real-ip') ||
    '127.0.0.1';

  const ip = rawIp === '::1' || rawIp === '::ffff:127.0.0.1' ? '127.0.0.1' : rawIp;

  const countryCode = headers.get('cf-ipcountry');
  const city = headers.get('cf-ipcity');
  const location = formatLocation(countryCode, city);

  return NextResponse.json(
    { id, ip, location },
    {
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    }
  );
}
