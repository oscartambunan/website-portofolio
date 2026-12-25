import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

let cachedImages: string[] | null = null;
let lastCacheTime = 0;
const CACHE_TTL_MS = 60 * 1000; // 1 minute in-memory cache

export async function GET() {
  const now = Date.now();
  if (!cachedImages || now - lastCacheTime > CACHE_TTL_MS) {
    const imageCameraDir = path.join(process.cwd(), 'public', 'images', 'photography');
    try {
      const files = await fs.promises.readdir(imageCameraDir);
      cachedImages = files.filter((file) => /\.(jpg|jpeg|png|gif|webp)$/i.test(file));
      lastCacheTime = now;
    } catch (error) {
      console.error('Error reading gallery directory:', error);
      return NextResponse.json({ images: [] }, { status: 500 });
    }
  }

  // Work on a copy of cachedImages
  const cameraImages = [...cachedImages];

  // Find "Kota Tua Gambir"
  const firstImageIndex = cameraImages.findIndex(
    (file) => file.toLowerCase().includes('kota') || file.toLowerCase().includes('gambir')
  );

  let firstImage = null;
  if (firstImageIndex !== -1) {
    firstImage = cameraImages.splice(firstImageIndex, 1)[0];
  }

  // Fisher-Yates shuffle O(n)
  for (let i = cameraImages.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cameraImages[i], cameraImages[j]] = [cameraImages[j], cameraImages[i]];
  }

  // Put "Kota Tua Gambir" back at the beginning
  if (firstImage) {
    cameraImages.unshift(firstImage);
  }

  return NextResponse.json(
    { images: cameraImages },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      },
    }
  );
}
