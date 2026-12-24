import { load } from 'cheerio';
import type { CheerioAPI } from 'cheerio';
import type { Element } from 'domhandler';

export interface ExtractedTable {
  index: number;
  caption: string;
  rows: string[][];
}

export interface ExtractOptions {
  /** Strip footnote superscripts like [1] (default true) */
  removeCitations?: boolean;
  /** Expand rowspan/colspan merged cells into repeated values (default true) */
  expandCells?: boolean;
  /** Hard caps to keep responses fast and abuse-proof */
  maxRows?: number;
  maxTables?: number;
}

export const USER_AGENT =
  process.env.WIKI_USER_AGENT ??
  'WikiTableDownloader/1.0 (https://github.com/PatelAbhay550/wikitablesdownload; contact via GitHub issues)';

/**
 * Accepts a full wikipedia.org URL ("https://fr.wikipedia.org/wiki/Paris")
 * or a bare page title (defaults to English Wikipedia).
 */
export function parseWikiUrl(raw: string): { lang: string; title: string } | null {
  const input = raw.trim();
  if (!input) return null;

  try {
    if (/^https?:\/\//i.test(input)) {
      const url = new URL(input);
      const host = url.hostname.toLowerCase();
      if (!host.endsWith('wikipedia.org')) return null;

      const lang = host.split('.')[0];
      const match = url.pathname.match(/^\/wiki\/(.+)$/);
      if (!match) return null;

      const title = decodeURIComponent(match[1]).replace(/_/g, ' ');
      return title ? { lang, title } : null;
    }

    return { lang: 'en', title: input };
  } catch {
    return null;
  }
}

/**
 * Fetch the rendered HTML of a page through the MediaWiki Parse API.
 * A descriptive User-Agent is required by Wikimedia's usage policy.
 * `next.revalidate` keeps popular pages cached for an hour — no database needed.
 */
export async function fetchPageHtml(
  lang: string,
  title: string
): Promise<{ title: string; html: string }> {
  const apiUrl = new URL(`https://${lang}.wikipedia.org/w/api.php`);
  apiUrl.searchParams.set('action', 'parse');
  apiUrl.searchParams.set('page', title);
  apiUrl.searchParams.set('prop', 'text');
  apiUrl.searchParams.set('format', 'json');
  apiUrl.searchParams.set('formatversion', '2');
  apiUrl.searchParams.set('redirects', '1');
  apiUrl.searchParams.set('origin', '*');

  const res = await fetch(apiUrl.toString(), {
    headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`Wikipedia API responded with HTTP ${res.status}`);
  }

  const data = (await res.json()) as {
    error?: { info?: string };
    parse?: { title?: string; text?: string | { '*': string } };
  };

  if (data?.error) {
    const error = new Error(data.error.info ?? 'Wikipedia could not find that page.');
    (error as { status?: number }).status = 404;
    throw error;
  }

  // formatversion=2 returns text as a plain string; formatversion=1 as { "*": html }
  const html =
    typeof data?.parse?.text === 'string' ? data.parse.text : data?.parse?.text?.['*'];
  if (!html) throw new Error('No page content was returned by Wikipedia.');

  return { title: data?.parse?.title ?? title, html };
}

/**
 * Parse every .wikitable on the page into clean 2D arrays of strings,
 * expanding rowspan/colspan merged cells into repeated values.
 */
export function extractTables(html: string, opts: ExtractOptions = {}): ExtractedTable[] {
  const { removeCitations = true, expandCells = true, maxRows = 2000, maxTables = 25 } = opts;
  const $ = load(html);
  const tables: ExtractedTable[] = [];

  $('table.wikitable').each((idx, table) => {
    if (tables.length >= maxTables) return;

    // Hidden sort keys, edit links and style tags are never useful in a download
    $(table).find('span.sortkey, .mw-editsection, style').remove();
    if (removeCitations) {
      $(table).find('sup.reference, .reference').remove();
    }

    const caption =
      $(table).find('caption').first().text().replace(/\s+/g, ' ').trim() ||
      $(table)
        .prevAll('h2, h3, h4')
        .first()
        .text()
        .replace(/\[edit\]/i, '')
        .replace(/\s+/g, ' ')
        .trim() ||
      `Table ${idx + 1}`;

    // Top-level rows only — rows inside nested tables would corrupt the grid
    const $tbody = $(table).children('tbody');
    const rows = ($tbody.length ? $tbody.children('tr') : $(table).children('tr')).toArray();
    if (rows.length === 0) return;

    const grid: string[][] = [];

    rows.forEach((tr, rIdx) => {
      if (rIdx >= maxRows) return;
      if (!grid[rIdx]) grid[rIdx] = [];

      // This row was already fully claimed by a rowspan from a row above — skip it
      if (grid[rIdx].length > 0 && grid[rIdx].every((cell) => cell !== undefined)) return;

      let cIdx = 0;

      $(tr)
        .children('th, td')
        .each((_, cell) => {
          // Jump over columns already occupied by a previous rowspan
          while (grid[rIdx][cIdx] !== undefined) cIdx++;

          const text = cleanCellText($, cell);
          const rowspan = expandCells ? clampSpan($(cell).attr('rowspan'), maxRows) : 1;
          const colspan = expandCells ? clampSpan($(cell).attr('colspan'), maxRows) : 1;

          for (let r = 0; r < rowspan && rIdx + r < maxRows; r++) {
            if (!grid[rIdx + r]) grid[rIdx + r] = [];
            for (let c = 0; c < colspan; c++) {
              grid[rIdx + r][cIdx + c] = text;
            }
          }
          cIdx += colspan;
        });
    });

    const width = grid.reduce((max, row) => Math.max(max, row.length), 0);
    const tableRows = grid
      .map((row) => Array.from({ length: width }, (_, i) => row[i] ?? ''))
      .filter((row) => row.some((cell) => cell !== ''));

    if (tableRows.length > 0) {
      tables.push({ index: idx + 1, caption, rows: tableRows });
    }
  });

  return tables;
}

function clampSpan(value: string | undefined, max: number): number {
  const n = parseInt(value ?? '1', 10);
  return Number.isFinite(n) && n > 1 ? Math.min(n, max) : 1;
}

function cleanCellText($: CheerioAPI, cell: Element): string {
  const clone = $(cell).clone();
  // Drop nested tables, edit links and hidden sort keys; turn <br> into a space
  clone.find('table, .mw-editsection, span.sortkey').remove();
  clone.find('br').replaceWith(' ');
  return clone.text().replace(/\s+/g, ' ').trim();
}