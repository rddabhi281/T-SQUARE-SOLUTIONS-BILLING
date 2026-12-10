import React, { useState } from 'react';
import { AlertCircle, AlertTriangle, Info, Terminal, Trash2, X } from 'lucide-react';
import { ConsoleEntry } from '../types';

interface ConsolePanelProps {
  entries: ConsoleEntry[];
  onClear: () => void;
  onClose: () => void;
}

export const ConsolePanel: React.FC<ConsolePanelProps> = ({ entries, onClear, onClose }) => {
  const [filter, setFilter] = useState<'all' | 'error' | 'warn'>('all');

  const visibleEntries = entries.filter((entry) => {
    if (filter === 'all') return true;
    return entry.level === filter;
  });

  const errorCount = entries.filter((e) => e.level === 'error').length;
  const warnCount = entries.filter((e) => e.level === 'warn').length;

  return (
    <section
      aria-label="Runtime Console"
      className="flex h-48 shrink-0 flex-col border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-2 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
            <Terminal className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            <span>Console</span>
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`whitespace-nowrap shrink-0 rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              All ({entries.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('error')}
              className={`whitespace-nowrap shrink-0 rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                filter === 'error'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Errors ({errorCount})
            </button>
            <button
              type="button"
              onClick={() => setFilter('warn')}
              className={`whitespace-nowrap shrink-0 rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                filter === 'warn'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Warnings ({warnCount})
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClear}
            className="inline-flex whitespace-nowrap shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close console"
            className="rounded-md p-1 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-2 font-mono text-xs">
        {visibleEntries.length === 0 ? (
          <div className="flex h-full items-center justify-center text-slate-500 dark:text-slate-400">
            No console messages recorded for this preview session.
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {visibleEntries.map((entry) => (
              <div
                key={entry.id}
                className={`flex items-start gap-3 py-1.5 ${
                  entry.level === 'error'
                    ? 'text-red-700 dark:text-red-400'
                    : entry.level === 'warn'
                      ? 'text-amber-700 dark:text-amber-400'
                      : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                <span className="shrink-0 text-slate-400 tabular-nums dark:text-slate-500">
                  {entry.timestamp}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 font-medium uppercase">
                  {entry.level === 'error' ? (
                    <>
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Error</span>
                    </>
                  ) : entry.level === 'warn' ? (
                    <>
                      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Warn</span>
                    </>
                  ) : (
                    <>
                      <Info className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Log</span>
                    </>
                  )}
                </span>
                <span className="min-w-0 flex-1 break-words whitespace-pre-wrap">
                  {entry.message}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
