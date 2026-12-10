import { Printer } from 'lucide-react';
import { LOGO_PATH } from '../utils/formatters';

export type WorkspaceView = 'builder' | 'saved';

interface TopNavBarProps {
  activeView: WorkspaceView;
  savedCount: number;
  onSelectView: (view: WorkspaceView) => void;
  onNewBill: () => void;
  onPrint: () => void;
}

export function TopNavBar({
  activeView,
  savedCount,
  onSelectView,
  onNewBill,
  onPrint,
}: TopNavBarProps) {
  return (
    <header className="no-print sticky top-0 z-30 h-16 bg-white border-b border-[#E2E8F0] px-4 lg:px-6 flex items-center justify-between gap-4 lg:gap-8">
      {/* Zone 1: Brand Title */}
      <button
        type="button"
        onClick={() => onSelectView('builder')}
        className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#219AB0] rounded-md py-1"
      >
        <div className="w-9 h-9 rounded-md border border-[#E2E8F0] bg-white overflow-hidden flex items-center justify-center shrink-0">
          <img
            src={LOGO_PATH}
            alt="T Square Solutions Logo"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain"
          />
        </div>
        <span className="font-display text-base lg:text-[17px] font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0">
          T SQUARE SOLUTIONS
        </span>
      </button>

      {/* Zone 2: Single-line navigation links */}
      <nav
        aria-label="Primary navigation"
        className="flex items-center gap-4 lg:gap-7 overflow-x-auto"
      >
        <button
          type="button"
          onClick={() => onSelectView('builder')}
          className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#219AB0] rounded-sm ${
            activeView === 'builder'
              ? 'text-[#0F172A] font-semibold'
              : 'text-slate-600 hover:text-[#0F172A]'
          }`}
        >
          Bill Builder
          {activeView === 'builder' && (
            <span
              aria-hidden="true"
              className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#219AB0]"
            />
          )}
        </button>

        <button
          type="button"
          onClick={() => onSelectView('saved')}
          className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#219AB0] rounded-sm ${
            activeView === 'saved'
              ? 'text-[#0F172A] font-semibold'
              : 'text-slate-600 hover:text-[#0F172A]'
          }`}
        >
          Saved Bills
          <span className="ml-1.5 font-mono text-xs text-slate-500 tabular-nums">
            ({savedCount})
          </span>
          {activeView === 'saved' && (
            <span
              aria-hidden="true"
              className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#219AB0]"
            />
          )}
        </button>

        <button
          type="button"
          onClick={onNewBill}
          className="py-2 text-sm font-medium text-slate-600 hover:text-[#219AB0] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#219AB0] rounded-sm"
        >
          New Bill
        </button>
      </nav>

      {/* Zone 3: Single Primary Action */}
      <div className="shrink-0">
        <button
          type="button"
          onClick={onPrint}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#EA6C1F] hover:bg-[#D55E14] active:translate-y-px text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#EA6C1F] cursor-pointer"
        >
          <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Print / Save A4 PDF</span>
        </button>
      </div>
    </header>
  );
}
