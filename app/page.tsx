import type { Metadata } from 'next';
import { FiArrowRight, FiDownloadCloud, FiLink, FiServer, FiTable } from 'react-icons/fi';
import TableDownloader from '@/components/TableDownloader';

export const metadata: Metadata = {
  title: 'Wikipedia Table Downloader — CSV, Excel & JSON export',
  description:
    'Paste any Wikipedia page URL and download every table as clean CSV, Excel (XLSX) or JSON. Free, no sign-up, works in your browser.',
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
        'CSV, Excel and JSON export',
        'Merged cells handled automatically',
        'Every Wikipedia language supported',
        'No sign-up, nothing to install',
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
      <header className="site-header">
        <a className="wordmark" href="#tool">
          <FiTable aria-hidden />
          Wiki Table Downloader
        </a>
        <div className="header-right">
          <nav className="nav-links" aria-label="Primary">
            <a className="nav-link" href="#how">
              How it works
            </a>
            <a className="nav-link" href="#faq">
              FAQ
            </a>
          </nav>
          <a className="btn btn-sm" href="#tool">
            Open tool
          </a>
        </div>
      </header>

      <div className="container">
        <section className="hero">
          <div className="hero-copy">
            <h1>Wikipedia tables, clean and ready to download.</h1>
            <p className="sub">
              Paste any Wikipedia page URL — every table comes out tidy, and you can take it as CSV,
              Excel or JSON. No sign-up, nothing to install.
            </p>
            <div className="hero-ctas">
              <a className="btn btn-primary" href="#tool">
                Extract tables
                <FiArrowRight aria-hidden />
              </a>
            </div>
            <p className="hero-meta">Free · No sign-up · Works in your browser</p>
          </div>
          <TableDownloader />
        </section>

        <section className="how" id="how" aria-label="How it works">
          <p className="section-kicker">How it works</p>
          <h2>Three steps, one click.</h2>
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

        <section className="faq" id="faq" aria-label="Frequently asked questions">
          <p className="section-kicker">FAQ</p>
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
          <span className="brand">Wiki Table Downloader</span>
          <span className="footer-meta">Tables pulled straight from Wikipedia · Nothing stored</span>
        </footer>
      </div>
    </main>
  );
}