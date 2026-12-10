import { Check, Maximize2, Save, ZoomIn, ZoomOut } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { BillData } from '../types/bill';
import { A4BillSheet } from './A4BillSheet';

interface A4PreviewPaneProps {
  bill: BillData;
  onSaveBill: () => void;
}

// 210mm x 297mm in CSS px at 96dpi (~793.7 x 1122.5)
const A4_PX_WIDTH = 793.7;
const A4_PX_HEIGHT = 1122.52;

export function A4PreviewPane({ bill, onSaveBill }: A4PreviewPaneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fitScale, setFitScale] = useState<number>(0.72);
  const [manualScale, setManualScale] = useState<number | null>(null);
  const [savedFlash, setSavedFlash] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const computeFit = () => {
      const availW = Math.max(320, el.clientWidth - 48);
      const availH = Math.max(400, el.clientHeight - 36);
      const scaleW = availW / A4_PX_WIDTH;
      const scaleH = availH / A4_PX_HEIGHT;
      // Prefer fitting width comfortably while keeping a pleasant readable scale
      const nextFit = Math.min(1, Math.max(0.42, Math.min(scaleW, Math.max(scaleH, scaleW * 0.92))));
      setFitScale(Number(nextFit.toFixed(3)));
    };

    computeFit();
    const observer = new ResizeObserver(computeFit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeScale = manualScale ?? fitScale;

  const handleZoomIn = () => {
    setManualScale(Number(Math.min(1.25, activeScale + 0.1).toFixed(2)));
  };

  const handleZoomOut = () => {
    setManualScale(Number(Math.max(0.4, activeScale - 0.1).toFixed(2)));
  };

  const handleFit = () => {
    setManualScale(null);
  };

  const handleSave = () => {
    onSaveBill();
    setSavedFlash(true);
    window.setTimeout(() => setSavedFlash(false), 2000);
  };

  return (
    <section className="flex-1 flex flex-col bg-[#F4F7F9] lg:h-[calc(100vh-4rem)] overflow-hidden print-workspace-reset">
      {/* Preview Toolbar */}
      <div className="no-print h-12 px-4 lg:px-6 border-b border-[#E2E8F0] bg-white/80 backdrop-blur-xs flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-2 text-xs text-slate-600 whitespace-nowrap">
          <span className="font-display font-semibold text-[#0F172A]">
            Live A4 Preview
          </span>
          <span className="text-slate-300" aria-hidden="true">
            ·
          </span>
          <span className="font-mono tabular-nums text-slate-500">
            210 × 297 mm (1 Page)
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Zoom Controls */}
          <div className="flex items-center bg-[#F4F7F9] border border-[#E2E8F0] rounded-md p-0.5">
            <button
              type="button"
              onClick={handleZoomOut}
              title="Zoom Out"
              aria-label="Zoom out preview"
              className="p-1.5 rounded text-slate-600 hover:text-[#0F172A] hover:bg-white cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 font-mono text-xs font-medium text-[#0F172A] tabular-nums min-w-[46px] text-center">
              {Math.round(activeScale * 100)}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              title="Zoom In"
              aria-label="Zoom in preview"
              className="p-1.5 rounded text-slate-600 hover:text-[#0F172A] hover:bg-white cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleFit}
              title="Fit to Window"
              className={`ml-0.5 px-2 py-1 rounded text-xs font-medium whitespace-nowrap cursor-pointer ${
                manualScale === null
                  ? 'bg-white text-[#219AB0] font-semibold shadow-xs'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              <span className="inline-flex items-center gap-1">
                <Maximize2 className="w-3 h-3" aria-hidden="true" />
                Fit
              </span>
            </button>
          </div>

          {/* Save Bill Button */}
          <button
            type="button"
            onClick={handleSave}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
              savedFlash
                ? 'bg-emerald-600 text-white'
                : 'bg-[#219AB0] hover:bg-[#1B8396] text-white'
            }`}
          >
            {savedFlash ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Saved</span>
              </>
            ) : (
              <>
                <Save className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Save Bill</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Scaled A4 Canvas */}
      <div
        ref={containerRef}
        className="flex-1 overflow-auto panel-scroll p-6 flex justify-center items-start print-workspace-reset"
      >
        <div
          style={{
            width: `${A4_PX_WIDTH * activeScale}px`,
            height: `${A4_PX_HEIGHT * activeScale}px`,
          }}
          className="relative shrink-0 a4-print-scale-reset"
        >
          <div
            style={{
              transform: `scale(${activeScale})`,
              transformOrigin: 'top left',
            }}
            className="w-[210mm] h-[297mm] shadow-[0_12px_36px_-10px_rgba(15,23,42,0.18)] border border-[#E2E8F0] bg-white a4-print-scale-reset"
          >
            <A4BillSheet bill={bill} />
          </div>
        </div>
      </div>
    </section>
  );
}
