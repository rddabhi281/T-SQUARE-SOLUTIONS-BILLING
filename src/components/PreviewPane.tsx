import React from 'react';
import { Maximize2, Minimize2, Monitor, RefreshCw, Smartphone, Tablet } from 'lucide-react';
import { ViewportMode } from '../types';

interface PreviewPaneProps {
  srcDoc: string;
  siteTitle: string;
  viewport: ViewportMode;
  onViewportChange: (viewport: ViewportMode) => void;
  refreshKey: number;
  onRefresh: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

const VIEWPORT_DIMENSIONS: Record<ViewportMode, { widthClass: string; label: string }> = {
  desktop: { widthClass: 'w-full h-full', label: '100% Desktop' },
  tablet: { widthClass: 'w-[768px] max-w-full h-full', label: '768px Tablet' },
  mobile: { widthClass: 'w-[390px] max-w-full h-[760px] max-h-full', label: '390px Mobile' },
};

export const PreviewPane: React.FC<PreviewPaneProps> = ({
  srcDoc,
  siteTitle,
  viewport,
  onViewportChange,
  refreshKey,
  onRefresh,
  isFullscreen,
  onToggleFullscreen,
}) => {
  const frameSpec = VIEWPORT_DIMENSIONS[viewport];

  return (
    <section
      aria-label="Website Live Preview"
      className="flex h-full min-h-0 flex-col bg-slate-100 dark:bg-slate-950"
    >
      {/* Preview Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex min-w-0 items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
          <span className="truncate font-medium text-slate-900 dark:text-slate-100 max-w-[200px]">
            {siteTitle || 'Untitled Website'}
          </span>
          <span aria-hidden="true">·</span>
          <span className="whitespace-nowrap shrink-0 tabular-nums">{frameSpec.label}</span>
        </div>

        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800"
            role="group"
            aria-label="Preview viewport size"
          >
            <button
              type="button"
              onClick={() => onViewportChange('desktop')}
              title="Desktop viewport"
              aria-pressed={viewport === 'desktop'}
              className={`inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 ${
                viewport === 'desktop'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => onViewportChange('tablet')}
              title="Tablet viewport (768px)"
              aria-pressed={viewport === 'tablet'}
              className={`inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 ${
                viewport === 'tablet'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              <Tablet className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Tablet</span>
            </button>
            <button
              type="button"
              onClick={() => onViewportChange('mobile')}
              title="Mobile viewport (390px)"
              aria-pressed={viewport === 'mobile'}
              className={`inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 ${
                viewport === 'mobile'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Mobile</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            title="Reload preview"
            className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Reload</span>
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            title={isFullscreen ? 'Exit fullscreen preview' : 'Expand fullscreen preview'}
            className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Exit</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden md:inline">Expand</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Live Preview Stage */}
      <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto p-3 sm:p-4">
        <div
          className={`${frameSpec.widthClass} overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xs transition-[width] duration-200 dark:border-slate-800`}
        >
          <iframe
            key={refreshKey}
            title={siteTitle || 'Website Preview'}
            srcDoc={srcDoc}
            sandbox="allow-scripts allow-forms allow-modals"
            className="h-full w-full border-0 bg-white"
          />
        </div>
      </div>
    </section>
  );
};
