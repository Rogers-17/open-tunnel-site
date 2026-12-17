import { ImageResponse } from 'next/og';
import { site } from '@/lib/site';

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#0a0a0b',
          backgroundImage:
            'radial-gradient(ellipse 60% 70% at 25% 30%, rgba(45,212,191,0.18), transparent), radial-gradient(ellipse 50% 60% at 80% 40%, rgba(129,140,248,0.14), transparent)',
          color: '#ededef',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 34, fontWeight: 600 }}>
          <svg width="52" height="52" viewBox="0 0 24 24" fill="none">
            <path d="M4.5 20V11.5a7.5 7.5 0 0 1 15 0V20" stroke="#ededef" strokeWidth="2" strokeLinecap="round" />
            <path d="M2.5 20h19" stroke="#ededef" strokeWidth="2" strokeLinecap="round" />
            <circle cx="12" cy="14.5" r="2.25" fill="#2dd4bf" />
          </svg>
          {site.name}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1.05 }}>
            {site.tagline}
          </div>
          <div style={{ fontSize: 32, color: '#8b8b94', maxWidth: 900, lineHeight: 1.4 }}>
            Share your dev server at a public HTTPS URL. Open source and self-hostable.
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 20,
            fontFamily: 'monospace',
            color: '#2dd4bf',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: 12,
            padding: '16px 24px',
            alignSelf: 'flex-start',
            background: '#111113',
          }}
        >
          {`$ ${site.command}`}
        </div>
      </div>
    ),
    size,
  );
}
