import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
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
          background: '#0a0a0b',
        }}
      >
        <svg width="120" height="120" viewBox="0 0 24 24" fill="none">
          <path d="M4.5 20V11.5a7.5 7.5 0 0 1 15 0V20" stroke="#ededef" strokeWidth="2" strokeLinecap="round" />
          <path d="M2.5 20h19" stroke="#ededef" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="14.5" r="2.25" fill="#2dd4bf" />
        </svg>
      </div>
    ),
    size,
  );
}
