import { ImageResponse } from 'next/og';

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
          background: 'linear-gradient(135deg, #0F172A 0%, #070B14 100%)',
          borderRadius: '38px',
          border: '4px solid rgba(6, 182, 212, 0.35)',
          position: 'relative',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            color: '#F8FAFC',
            fontSize: 108,
            fontWeight: 800,
            letterSpacing: '-0.06em',
            lineHeight: 1,
          }}
        >
          <span>K</span>
          <span style={{ color: '#06B6D4', marginLeft: '2px' }}>.</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
