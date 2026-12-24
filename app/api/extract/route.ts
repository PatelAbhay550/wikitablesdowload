import { NextRequest, NextResponse } from 'next/server';
import {
  extractTables,
  fetchPageHtml,
  parseWikiUrl,
  type ExtractOptions,
} from '@/lib/extractor';

export const maxDuration = 60;

/**
 * POST /api/extract
 * Body: { url: string, removeCitations?: boolean, expandCells?: boolean }
 * Response: { title: string, tables: { index, caption, rows }[] }
 */
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => null)) as
      | { url?: string; removeCitations?: boolean; expandCells?: boolean }
      | null;

    const url = typeof body?.url === 'string' ? body.url : '';
    if (!url.trim()) {
      return NextResponse.json({ error: 'Paste a Wikipedia page URL or title first.' }, { status: 400 });
    }

    const parsed = parseWikiUrl(url);
    if (!parsed) {
      return NextResponse.json(
        {
          error:
            'That does not look like a Wikipedia page. Try something like https://en.wikipedia.org/wiki/List_of_countries_by_population',
        },
        { status: 400 }
      );
    }

    const options: ExtractOptions = {
      removeCitations: body?.removeCitations !== false,
      expandCells: body?.expandCells !== false,
    };

    const page = await fetchPageHtml(parsed.lang, parsed.title);
    const tables = extractTables(page.html, options);

    if (tables.length === 0) {
      return NextResponse.json(
        {
          error: `No data tables (table.wikitable) found on "${page.title}". Try a page that lists data in tables.`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ title: page.title, tables });
  } catch (err) {
    const status = err instanceof Error && (err as { status?: number }).status === 404 ? 404 : 500;
    const message =
      err instanceof Error && err.message.includes('Wikipedia API responded')
        ? 'Wikipedia is temporarily unavailable — try again in a few seconds.'
        : err instanceof Error
          ? err.message
          : 'Failed to extract tables from that page.';
    return NextResponse.json({ error: message }, { status });
  }
}