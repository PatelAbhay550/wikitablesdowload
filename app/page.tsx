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
      url: 'https://wikitablesdownload.vercel.app',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      description:
        'Free online tool that extracts every table from a Wikipedia page and exports them as CSV, Excel (XLSX) or JSON files without sign-up.',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      featureList: [
        'CSV / XLSX / JSON export',
        'Handles merged cells',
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
            text: 'Yes — completely free. No sign-up, nothing to install and nothing is stored. Tables are pulled straight from Wikipedia the moment you ask.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which Wikipedia sites are supported?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Any language edition — English, French, German, Hindi and so on. Paste any Wikipedia page link and you are good to go.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does it handle merged cells?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'If one cell spans several rows or columns, it is repeated across all of them before download, so your rows always line up correctly.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is my data stored anywhere?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No — nothing is stored and there is no tracking. Popular pages are kept handy for up to an hour so repeat lookups stay instant.',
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
            Paste any Wikipedia page URL — we pull out every table, fix messy merged cells, and hand
            you clean CSV, Excel or JSON files right in your browser.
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
                Any Wikipedia page works — from any language — or just type a page title. That's it.
              </p>
            </article>
            <article className="step">
              <span className="step-icon">
                <FiServer aria-hidden />
              </span>
              <h3>We tidy it up</h3>
              <p>
                Merged cells are filled in and clutter like citations is removed, so every row lines
                up perfectly.
              </p>
            </article>
            <article className="step">
              <span className="step-icon">
                <FiDownloadCloud aria-hidden />
              </span>
              <h3>Download in one click</h3>
              <p>
                Your files are built right on your device — nothing is uploaded, saved or stored.
                CSV, Excel or JSON, instantly.
              </p>
            </article>
          </div>
        </section>

        <section className="faq" aria-label="Frequently asked questions">
          <h2>Frequently asked questions</h2>
          <details>
            <summary>Is Wiki Table Downloader free?</summary>
            <p>
              Yes — completely free. No sign-up, nothing to install and nothing is stored. Tables
              are pulled straight from Wikipedia the moment you ask.
            </p>
          </details>
          <details>
            <summary>Which Wikipedia sites are supported?</summary>
            <p>
              Any language edition — English, French, German, Hindi and so on. Paste any Wikipedia
              page link and you are good to go.
            </p>
          </details>
          <details>
            <summary>How does it handle merged cells?</summary>
            <p>
              If one cell spans several rows or columns, it is repeated across all of them before
              download, so your rows always line up correctly.
            </p>
          </details>
          <details>
            <summary>Is my data stored anywhere?</summary>
            <p>
              No — nothing is stored and there is no tracking. Popular pages are kept handy for up
              to an hour so repeat lookups stay instant.
            </p>
          </details>
        </section>

        <footer className="footer-note">
          No accounts · No tracking · Nothing stored — popular pages are cached for an hour to keep
          things fast.
        </footer>
      </div>
    </main>
  );
}