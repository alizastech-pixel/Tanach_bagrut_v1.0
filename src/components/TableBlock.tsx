import type { StudyTable } from '../types/study';

interface TableBlockProps {
  table: StudyTable;
}

export function TableBlock({ table }: TableBlockProps) {
  return (
    <div className="my-6">
      <div className="mb-2.5">
        <h4 className="font-serif-he text-lg font-bold text-[var(--ink)]">
          {table.title}
        </h4>
        {table.subtitle && (
          <p className="text-xs text-[var(--ink-muted)] mt-0.5">{table.subtitle}</p>
        )}
      </div>

      <div className="overflow-x-auto rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)]">
        <table className="w-full text-sm text-right border-collapse">
          <thead>
            <tr className="bg-[var(--surface-subtle)] border-b border-[var(--border-hairline)]">
              {table.headers.map((header, idx) => (
                <th
                  key={idx}
                  className="py-3 px-4 font-semibold text-[var(--ink)] whitespace-nowrap"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-hairline)]">
            {table.rows.map((row, rowIdx) => (
              <tr
                key={rowIdx}
                className="hover:bg-[var(--canvas)] transition-colors"
              >
                {row.map((cell, cellIdx) => (
                  <td
                    key={cellIdx}
                    className={`py-3.5 px-4 leading-relaxed align-top ${
                      cellIdx === 0
                        ? 'font-semibold text-[var(--ink)] min-w-[140px]'
                        : 'text-[var(--ink-muted)] min-w-[160px]'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
