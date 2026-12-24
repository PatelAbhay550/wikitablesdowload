import type { Metadata } from 'next';
import TableDownloader from '@/components/TableDownloader';

export const metadata: Metadata = {
  title: 'Wiki Table Downloader — Wikipedia tables → CSV / XLSX / JSON',
  description:
    'Paste any Wikipedia URL and download every data table instantly as CSV, Excel (XLSX) or JSON. Free, zero sign-up, no database.',
};

export default function Home() {
  return (
    <main className="page">
      <div className="container">
        <section className="hero">
          <span className="badge">Free · No sign-up · No database</span>
          <h1>
            Wikipedia tables,
            <br />
            downloaded in one click.
          </h1>
          <p className="sub">
            Paste any Wikipedia page URL — we extract every <code>.wikitable</code>, handle messy{' '}
            <code>rowspan</code>/<code>colspan</code> merges, and hand you clean CSV, Excel or JSON
            files right in your browser.
          </p>
        </section>

        <TableDownloader />

        <section className="how" aria-label="How it works">
          <h2>How it works</h2>
          <div className="steps">
            <article className="step">
              <span className="step-num">1</span>
              <h3>Paste a link</h3>
              <p>
                Any <code>*.wikipedia.org/wiki/…</code> URL works, in any language — or just type a
                page title.
              </p>
            </article>
            <article className="step">
              <span className="step-num">2</span>
              <h3>We parse server-side</h3>
              <p>
                The MediaWiki API returns clean HTML; Cheerio expands merged cells into a uniform
                grid.
              </p>
            </article>
            <article className="step">
              <span className="step-num">3</span>
              <h3>Export in your browser</h3>
              <p>
                SheetJS builds the files locally — the server only ever returns JSON text.
              </p>
            </article>
          </div>
        </section>

        <footer className="footer-note">
          Fetches are cached for 1 hour and Wikimedia requests use a descriptive User-Agent · No
          analytics, nothing stored.
        </footer>
      </div>
    </main>
  );
}