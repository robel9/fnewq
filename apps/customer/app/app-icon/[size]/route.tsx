import { ImageResponse } from 'next/og';

/** The Join Debo logo (the same as icon.svg) as a PNG for the install manifest and iPhone. */
const D = 'M10 7h6.5C22 7 25 10.6 25 16s-3 9-8.5 9H10zm4 3.6v10.8h2.4c3.1 0 4.4-2.3 4.4-5.4s-1.3-5.4-4.4-5.4z';

export async function GET(req: Request, { params }: { params: Promise<{ size: string }> }) {
  const n = Number((await params).size);
  const size = n === 180 || n === 192 || n === 512 ? n : 192;
  // Maskable icons fill the square: the system cuts its own shape, so the letter keeps a safe margin.
  const maskable = new URL(req.url).searchParams.has('maskable');
  const mark = maskable ? Math.round(size * 0.6) : size;
  return new ImageResponse(
    (
      <div style={{ width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center', background: maskable ? '#7a3412' : 'transparent' }}>
        <svg width={mark} height={mark} viewBox="0 0 32 32">
          {!maskable && <rect width="32" height="32" rx="7" fill="#7a3412" />}
          <path d={D} fill="#fff" />
        </svg>
      </div>
    ),
    { width: size, height: size, headers: { 'Cache-Control': 'public, max-age=86400' } },
  );
}
