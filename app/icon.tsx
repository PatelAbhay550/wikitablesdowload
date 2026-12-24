import { ImageResponse } from 'next/og';

export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#0f766e',
          borderRadius: 14,
          padding: 10,
          gap: 4,
        }}
      >
        {/* header row */}
        <div style={{ display: 'flex', flexDirection: 'row', gap: 4, flex: '0 0 26%' }}>
          <div style={{ flex: 1, backgroundColor: '#ffffff', borderRadius: 3, opacity: 0.95 }} />
          <div style={{ flex: 1, backgroundColor: '#ffffff', borderRadius: 3, opacity: 0.95 }} />
          <div style={{ flex: 1, backgroundColor: '#ffffff', borderRadius: 3, opacity: 0.95 }} />
        </div>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{ display: 'flex', flexDirection: 'row', gap: 4, flex: '1 1 0%' }}
          >
            <div style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.55)', borderRadius: 3 }} />
            <div style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.55)', borderRadius: 3 }} />
            <div style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.55)', borderRadius: 3 }} />
          </div>
        ))}
      </div>
    ),
    { ...size }
  );
}