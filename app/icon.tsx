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
          backgroundColor: '#f6f4ef',
          borderRadius: 14,
          border: '1px solid #e4e0d7',
          padding: 12,
          gap: 5,
        }}
      >
        {/* header row */}
        <div style={{ display: 'flex', flexDirection: 'row', gap: 5, flex: '0 0 24%' }}>
          <div style={{ flex: 1, backgroundColor: '#24547e', borderRadius: 3 }} />
          <div style={{ flex: 1, backgroundColor: '#24547e', borderRadius: 3 }} />
          <div style={{ flex: 1, backgroundColor: '#24547e', borderRadius: 3 }} />
        </div>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{ display: 'flex', flexDirection: 'row', gap: 5, flex: '1 1 0%' }}
          >
            <div style={{ flex: 1, backgroundColor: 'rgba(36, 84, 126, 0.35)', borderRadius: 3 }} />
            <div style={{ flex: 1, backgroundColor: 'rgba(36, 84, 126, 0.3)', borderRadius: 3 }} />
            <div style={{ flex: 1, backgroundColor: 'rgba(36, 84, 126, 0.35)', borderRadius: 3 }} />
          </div>
        ))}
      </div>
    ),
    { ...size }
  );
}