import type { Metadata } from 'next';
import { FiDownloadCloud, FiLink, FiServer } from 'react-icons/fi';
import TableDownloader from '@/components/TableDownloader';

export const metadata: Metadata = {
  title: 'Wikipedia Table Downloader — CSV, XLSX & JSON export',
  description:
    'Paste any Wikipedia URL and download every data table instantly as CSV, Excel (XLSX) or JSON. Free, zero sign-up, no database.',
  alternates: { canonical: '/' },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'Wiki Table Downloader',
      url: 'https://wikitablesdowload.vercel.app',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      description:
        'Free online tool that extracts every table from a Wikipedia page and exports them as CSV, Excel (XLSX) or JSON files without sign-up.',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      featureList: [
        'CSV / XLSX / JSON export',
        'Handles rowspan and colspan merged cells',
        'Supports all Wikipedia languages',
        'No sign-up, no database',
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Is Wiki Table Downloader free?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes — completely free. No sign-up, no downloads required and no database. The server only parses Wikipedia HTML and returns JSON.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which Wikipedia sites are supported?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Any language edition — en.wikipedia.org, fr.wikipedia.org, de.wikipedia.org, hi.wikipedia.org and so on. Paste any *.wikipedia.org/wiki/... URL.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does it handle merged cells?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Tables using rowspan or colspan are expanded into a uniform grid before download, so your CSV, XLSX or JSON rows always line up correctly.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is my data stored anywhere?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Nothing is stored in a database and there is no analytics. Lookups are cached for one hour at the edge to keep the tool fast and friendly to Wikimedia servers.',
          },
        },
      ],
    },
  ],
};

export default function Home() {
  return (
    <main className="page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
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
              <span className="step-icon">
                <FiLink aria-hidden />
              </span>
              <h3>Paste a link</h3>
              <p>
                Any <code>*.wikipedia.org/wiki/…</code> URL works, in any language — or just type a
                page title.
              </p>
            </article>
            <article className="step">
              <span className="step-icon">
                <FiServer aria-hidden />
              </span>
              <h3>We parse server-side</h3>
              <p>
                The MediaWiki API returns clean HTML; Cheerio expands merged cells into a uniform
                grid.
              </p>
            </article>
            <article className="step">
              <span className="step-icon">
                <FiDownloadCloud aria-hidden />
              </span>
              <h3>Export in your browser</h3>
              <p>
                SheetJS builds the files locally — the server only ever returns JSON text.
              </p>
            </article>
          </div>
        </section>

        <section className="faq" aria-label="Frequently asked questions">
          <h2>Frequently asked questions</h2>
          <details>
            <summary>Is Wiki Table Downloader free?</summary>
            <p>
              Yes — completely free. No sign-up, no downloads required and no database. The server
              only parses Wikipedia HTML and returns JSON.
            </p>
          </details>
          <details>
            <summary>Which Wikipedia sites are supported?</summary>
            <p>
              Any language edition — en.wikipedia.org, fr.wikipedia.org, de.wikipedia.org,
              hi.wikipedia.org and so on. Paste any <code>*.wikipedia.org/wiki/…</code> URL.
            </p>
          </details>
          <details>
            <summary>How does it handle merged cells?</summary>
            <p>
              Tables using <code>rowspan</code> or <code>colspan</code> are expanded into a uniform
              grid before download, so your CSV, XLSX or JSON rows always line up correctly.
            </p>
          </details>
          <details>
            <summary>Is my data stored anywhere?</summary>
            <p>
              No. Nothing is stored in a database and there is no analytics. Lookups are cached for
              one hour at the edge to keep the tool fast and friendly to Wikimedia servers.
            </p>
          </details>
        </section>

        <footer className="footer-note">
          Fetches are cached for 1 hour and Wikimedia requests use a descriptive User-Agent · No
          analytics, nothing stored.
        </footer>
      </div>
    </main>
  );
}