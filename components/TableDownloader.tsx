'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import * as XLSX from 'xlsx';
import {
  FiAlertTriangle,
  FiArrowRight,
  FiCheck,
  FiCode,
  FiCopy,
  FiFile,
  FiFileText,
  FiLoader,
  FiRefreshCw,
  FiSearch,
} from 'react-icons/fi';

interface TableData {
  index: number;
  caption: string;
  rows: string[][];
}

interface ExtractResponse {
  title: string;
  tables: TableData[];
}

const EXAMPLES = [
  { label: 'Countries by population', url: 'https://en.wikipedia.org/wiki/List_of_countries_by_population' },
  { label: 'FIFA World Cup winners', url: 'https://en.wikipedia.org/wiki/FIFA_World_Cup' },
  { label: 'Highest-grossing films', url: 'https://en.wikipedia.org/wiki/List_of_highest-grossing_films' },
  { label: 'UN member states', url: 'https://en.wikipedia.org/wiki/Member_states_of_the_United_Nations' },
];

const PREVIEW_ROWS = 50;

function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60) || 'table'
  );
}

function normalize(rows: string[][]): string[][] {
  const width = rows.reduce((max, row) => Math.max(max, row.length), 0);
  return rows.map((row) => Array.from({ length: width }, (_, i) => row[i] ?? ''));
}

function triggerDownload(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function downloadTable(
  rows: string[][],
  filename: string,
  format: 'csv' | 'xlsx' | 'json',
  firstRowHeader: boolean
) {
  const grid = normalize(rows);

  if (format === 'json') {
    let json: Record<string, string>[];
    if (firstRowHeader && grid.length > 1) {
      const [header, ...body] = grid;
      const keys = header.map((h, i) => h.trim() || `col_${i}`);
      json = body.map((row) => Object.fromEntries(keys.map((key, i) => [key, row[i] ?? ''])));
    } else {
      const width = grid[0]?.length ?? 0;
      json = grid.map((row) =>
        Object.fromEntries(Array.from({ length: width }, (_, i) => [`col_${i}`, row[i] ?? '']))
      );
    }
    const blob = new Blob([JSON.stringify(json, null, 2)], { type: 'application/json;charset=utf-8' });
    triggerDownload(blob, `${filename}.json`);
    return;
  }

  const worksheet = XLSX.utils.aoa_to_sheet(grid);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
  XLSX.writeFile(workbook, `${filename}.${format}`, { bookType: format });
}

async function copyTsv(rows: string[][]) {
  const text = normalize(rows)
    .map((row) => row.join('\t'))
    .join('\n');
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
}

export default function TableDownloader() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<ExtractResponse | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [opts, setOpts] = useState({ removeCitations: true, expandCells: true, firstRowHeader: true });

  async function extract(url: string) {
    const hadResult = result !== null;
    setError('');
    if (hadResult) setRefreshing(true);
    else setLoading(true);

    try {
      const res = await fetch('/api/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url,
          removeCitations: opts.removeCitations,
          expandCells: opts.expandCells,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!input.trim() || loading) return;
    void extract(input.trim());
  }

  // The cleaning toggles are applied server-side, so re-extract when they change
  useEffect(() => {
    if (input.trim()) void extract(input.trim());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opts.removeCitations, opts.expandCells]);

  const tableCount = result?.tables.length ?? 0;

  return (
    <div className="tool" id="tool">
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste a Wikipedia page URL"
          aria-label="Wikipedia page URL"
          disabled={loading}
        />
        <button type="submit" className="btn btn-primary" disabled={loading || !input.trim()}>
          {loading ? (
            <>
              <FiLoader className="icon-spin" aria-hidden /> Extracting…
            </>
          ) : (
            <>
              <FiSearch aria-hidden /> Extract tables
            </>
          )}
        </button>
      </form>

      <div className="examples">
        <span className="examples-label">Try:</span>
        {EXAMPLES.map((ex) => (
          <button
            key={ex.url}
            type="button"
            className="chip"
            onClick={() => {
              setInput(ex.url);
              void extract(ex.url);
            }}
          >
            {ex.label}
          </button>
        ))}
      </div>

      <div className="options">
        <span className="options-label">Cleanup options</span>
        <Toggle
          checked={opts.removeCitations}
          onChange={(v) => setOpts((o) => ({ ...o, removeCitations: v }))}
          label="Remove citations [1]"
        />
        <Toggle
          checked={opts.expandCells}
          onChange={(v) => setOpts((o) => ({ ...o, expandCells: v }))}
          label="Fill in merged cells"
        />
        <Toggle
          checked={opts.firstRowHeader}
          onChange={(v) => setOpts((o) => ({ ...o, firstRowHeader: v }))}
          label="First row as column names"
        />
      </div>

      {refreshing && (
        <p className="refreshing">
          <FiRefreshCw className="icon-spin" aria-hidden /> Refreshing tables…
        </p>
      )}

      {error && (
        <div className="error-banner" role="alert">
          <FiAlertTriangle aria-hidden />
          <span>{error}</span>
        </div>
      )}

      {loading && (
        <div className="loading-card" aria-busy="true">
          <FiLoader className="icon-spin" aria-hidden />
          <p>Fetching tables from Wikipedia…</p>
        </div>
      )}

      {result && !loading && (
        <div className="results">
          <div className="results-head">
            <h2>{result.title}</h2>
            <span className="count-meta">
              {tableCount} table{tableCount === 1 ? '' : 's'}
            </span>
          </div>

          {result.tables.map((table) => {
            const filename = `${slugify(result.title)}-${slugify(table.caption)}`.slice(0, 100);
            const start = opts.firstRowHeader && table.rows.length ? 1 : 0;
            const header = start === 1 ? table.rows[0] : null;
            const body = table.rows.slice(start, start + PREVIEW_ROWS);
            const cols = table.rows.reduce((max, row) => Math.max(max, row.length), 0);
            const sticky = cols > 4;
            const copyKey = `tsv-${table.index}`;

            return (
              <section className="table-card" key={table.index}>
                <div className="table-head">
                  <div>
                    <h3 className="table-title">
                      <span className="table-no">Table {table.index + 1}</span>
                      {table.caption}
                    </h3>
                    <p className="table-meta">
                      {table.rows.length} rows · {cols} columns
                    </p>
                  </div>
                  <div className="actions">
                    <button
                      className="btn btn-sm"
                      onClick={() => downloadTable(table.rows, filename, 'csv', opts.firstRowHeader)}
                    >
                      <FiFileText aria-hidden /> CSV
                    </button>
                    <button
                      className="btn btn-sm"
                      onClick={() => downloadTable(table.rows, filename, 'xlsx', opts.firstRowHeader)}
                    >
                      <FiFile aria-hidden /> XLSX
                    </button>
                    <button
                      className="btn btn-sm"
                      onClick={() => downloadTable(table.rows, filename, 'json', opts.firstRowHeader)}
                    >
                      <FiCode aria-hidden /> JSON
                    </button>
                    <button
                      className={`btn btn-sm${copied === copyKey ? ' copied' : ''}`}
                      onClick={async () => {
                        await copyTsv(table.rows);
                        setCopied(copyKey);
                        setTimeout(() => setCopied(null), 1600);
                      }}
                    >
                      {copied === copyKey ? (
                        <>
                          <FiCheck aria-hidden /> Copied
                        </>
                      ) : (
                        <>
                          <FiCopy aria-hidden /> Copy TSV
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <PreviewTable header={header} body={body} sticky={sticky} />

                {table.rows.length > body.length + (header ? 1 : 0) && (
                  <p className="truncate-note">
                    Showing the first {body.length} of {table.rows.length - (header ? 1 : 0)} body
                    rows — the download contains all of them.
                  </p>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <label className="toggle">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="track">
        <span className="knob" />
      </span>
      <span className="toggle-label">{label}</span>
    </label>
  );
}

function PreviewTable({
  header,
  body,
  sticky,
}: {
  header: string[] | null;
  body: string[][];
  sticky: boolean;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState(false);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const check = () => {
      const overflow = el.scrollWidth - el.clientWidth > 4;
      setCanScroll(overflow);
      setAtEnd(!overflow || el.scrollLeft >= el.scrollWidth - el.clientWidth - 12);
    };
    check();
    el.addEventListener('scroll', check, { passive: true });
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', check);
      ro.disconnect();
    };
  }, [body]);

  return (
    <div
      className={`table-scroll-wrap${sticky ? ' sticky-first' : ''}${canScroll ? ' can-scroll' : ''}${atEnd ? ' at-end' : ''}`}
    >
      <div className="table-scroll" ref={scrollRef} tabIndex={0} aria-label="Table preview">
        <table>
          {header && (
            <thead>
              <tr>
                <th className="row-num" aria-hidden />
                {header.map((cell, i) => (
                  <th
                    key={i}
                    scope="col"
                    className={sticky && i === 0 ? 'sticky-col' : undefined}
                    title={cell}
                  >
                    {cell || '—'}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {body.map((row, r) => (
              <tr key={r}>
                <td className="row-num" aria-hidden>
                  {r + 1}
                </td>
                {row.map((cell, i) => (
                  <td
                    key={i}
                    className={sticky && i === 0 ? 'sticky-col' : undefined}
                    title={cell}
                  >
                    {cell || '—'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {canScroll && !atEnd && (
        <button
          type="button"
          className="scroll-hint"
          onClick={() => scrollRef.current?.scrollTo({ left: scrollRef.current.scrollWidth, behavior: 'smooth' })}
        >
          More columns
          <FiArrowRight aria-hidden />
        </button>
      )}
    </div>
  );
}