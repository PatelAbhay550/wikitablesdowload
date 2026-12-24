import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Wiki Table Downloader — turn any Wikipedia table into CSV, XLSX or JSON';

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
          background: 'linear-gradient(135deg, #0f766e 0%, #10312c 100%)',
          padding: 64,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              background: 'rgba(255,255,255,0.12)',
              border: '1px solid rgba(255,255,255,0.25)',
              borderRadius: 999,
              padding: '8px 18px',
              fontSize: 22,
              color: '#f0fdfa',
              fontWeight: 600,
            }}
          >
            Free · No sign-up · No database
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: 72,
              fontWeight: 800,
              color: '#ffffff',
              lineHeight: 1.08,
              letterSpacing: -1.5,
            }}
          >
            <div>Wikipedia tables,</div>
            <div>downloaded in one click.</div>
          </div>
          <div style={{ fontSize: 30, color: '#b8e5da', fontWeight: 500 }}>
            Paste any Wikipedia URL - export clean CSV, XLSX or JSON files.
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 12 }}>
            {['CSV', 'XLSX', 'JSON'].map((f) => (
              <span
                key={f}
                style={{
                  border: '1.5px solid rgba(255,255,255,0.35)',
                  color: '#f0fdfa',
                  fontSize: 24,
                  fontWeight: 700,
                  borderRadius: 12,
                  padding: '8px 20px',
                }}
              >
                {f}
              </span>
            ))}
          </div>
          <div style={{ fontSize: 24, color: 'rgba(255,255,255,0.85)', fontWeight: 600 }}>
            wikitablesdownload.vercel.app
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}