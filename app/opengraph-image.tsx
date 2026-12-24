import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Wiki Table Downloader — turn any Wikipedia page into CSV, XLSX or JSON';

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
          backgroundColor: '#f6f4ef',
          padding: 72,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              fontFamily: 'Georgia, serif',
              fontSize: 26,
              fontWeight: 600,
              color: '#23262b',
            }}
          >
            Wiki Table Downloader
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 920 }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontFamily: 'Georgia, serif',
              fontSize: 64,
              fontWeight: 600,
              color: '#23262b',
              lineHeight: 1.1,
            }}
          >
            <div>Wikipedia tables,</div>
            <div>clean and ready to download.</div>
          </div>
          <div style={{ fontSize: 28, color: '#666b73', fontWeight: 400 }}>
            Paste any Wikipedia page URL — export every table as CSV, Excel or JSON.
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 12 }}>
            {['CSV', 'XLSX', 'JSON'].map((f) => (
              <span
                key={f}
                style={{
                  border: '1.5px solid #d3cec2',
                  color: '#23262b',
                  fontSize: 24,
                  fontWeight: 500,
                  borderRadius: 10,
                  padding: '8px 22px',
                }}
              >
                {f}
              </span>
            ))}
          </div>
          <div style={{ fontSize: 20, color: '#9ba0a7', fontFamily: 'monospace' }}>
            wikitablesdownload.vercel.app
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}