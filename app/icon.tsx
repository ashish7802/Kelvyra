import { ImageResponse } from 'next/og';

// 192x192 PNG (exact multiple of 48x48) — optimal for Google Search favicon crawler
export const size = {
  width: 192,
  height: 192,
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
          background: 'linear-gradient(135deg, #0F172A 0%, #070B14 100%)',
          borderRadius: '44px',
          border: '6px solid rgba(6, 182, 212, 0.4)',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            color: '#F8FAFC',
            fontSize: 120,
            fontWeight: 800,
            letterSpacing: '-0.06em',
            lineHeight: 1,
          }}
        >
          <span>K</span>
          <span style={{ color: '#10B981', marginLeft: '2px' }}>.</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
