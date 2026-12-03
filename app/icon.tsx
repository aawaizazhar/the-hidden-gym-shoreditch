import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';
export const size = {
  width: 48,
  height: 48,
};
export const contentType = 'image/png';

export default function Icon() {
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
          borderRadius: '8px',
          fontFamily: 'Georgia, serif',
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
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: '-0.04em',
              color: '#F3F1EA',
            }}
          >
            H
          </span>
          <span
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: '#E44E12',
              marginLeft: '1px',
              marginTop: '-2px',
            }}
          >
            *
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
