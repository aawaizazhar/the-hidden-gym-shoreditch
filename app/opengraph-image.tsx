import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';
export const alt =
  'The Hidden Gym · Copperfield Mews, 14 Redchurch Street, London E2';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#F3F1EA',
          color: '#16150F',
          padding: '56px 64px',
          border: '1px solid rgba(22, 21, 15, 0.18)',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(22, 21, 15, 0.22)',
            paddingBottom: '20px',
            fontSize: 20,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: '#6E6A5E',
            fontFamily: 'monospace',
          }}
        >
          <span>Copperfield Mews · 14 Redchurch St · London E2</span>
          <span style={{ color: '#E44E12' }}>51.5245° N, 0.0751° W</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: 82,
              lineHeight: 1.04,
              letterSpacing: '-0.02em',
              fontWeight: 400,
            }}
          >
            <span>Hidden by name,</span>
            <div style={{ display: 'flex', alignItems: 'baseline' }}>
              <span>never by nature</span>
              <span style={{ color: '#E44E12' }}>.</span>
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 28,
              lineHeight: 1.4,
              color: '#6E6A5E',
              maxWidth: '900px',
              fontFamily: 'sans-serif',
            }}
          >
            Independent strength floor, 18 weekly classes (70+ a month), martial arts, and in-house therapies three minutes from Shoreditch High Street.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(22, 21, 15, 0.22)',
            paddingTop: '24px',
            fontSize: 20,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            fontFamily: 'monospace',
          }}
        >
          <span>The Hidden Gym* · No contracts · No joining fees</span>
          <span
            style={{
              backgroundColor: '#16150F',
              color: '#F3F1EA',
              padding: '10px 20px',
            }}
          >
            First Day Free
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
