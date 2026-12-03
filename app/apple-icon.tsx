import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';
export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#16150F',
          color: '#F3F1EA',
          padding: '14px',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid rgba(243, 241, 234, 0.22)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'center',
              lineHeight: 1,
            }}
          >
            <span
              style={{
                fontSize: 96,
                fontWeight: 700,
                letterSpacing: '-0.04em',
                color: '#F3F1EA',
              }}
            >
              H
            </span>
            <span
              style={{
                fontSize: 64,
                fontWeight: 700,
                color: '#E44E12',
                marginLeft: '4px',
                marginTop: '-6px',
              }}
            >
              *
            </span>
          </div>
          <span
            style={{
              marginTop: '8px',
              fontSize: 14,
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: 'rgba(243, 241, 234, 0.68)',
              fontFamily: 'monospace',
            }}
          >
            London E2
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
