import { useEffect, useState } from 'react';
import { A4BillSheet } from './components/A4BillSheet';
import { A4PreviewPane } from './components/A4PreviewPane';
import { BillEditor } from './components/BillEditor';
import { SavedBillsView } from './components/SavedBillsView';
import { TopNavBar, WorkspaceView } from './components/TopNavBar';
import { createNewBill } from './data/sampleBill';
import { BillData, BrandSettings } from './types/bill';
import { createId, generateNextBillNo } from './utils/formatters';
import {
  loadBrandSettings,
  loadCurrentDraft,
  loadSavedBills,
  saveBrandSettings,
  saveCurrentDraft,
  saveSavedBills,
} from './utils/storage';

export default function App() {
  const [activeView, setActiveView] = useState<WorkspaceView>('builder');
  const [currentBill, setCurrentBill] = useState<BillData>(() =>
    loadCurrentDraft()
  );
  const [savedBills, setSavedBills] = useState<BillData[]>(() =>
    loadSavedBills()
  );
  const [brandDefaults, setBrandDefaults] = useState<BrandSettings>(() =>
    loadBrandSettings()
  );
  const [printTargetBill, setPrintTargetBill] = useState<BillData | null>(null);

  // Auto-save current draft to localStorage
  useEffect(() => {
    saveCurrentDraft(currentBill);
  }, [currentBill]);

  // Persist saved bills list
  useEffect(() => {
    saveSavedBills(savedBills);
  }, [savedBills]);

  const handleSaveCurrentBill = () => {
    const timestamp = new Date().toISOString();
    const record: BillData = {
      ...currentBill,
      updatedAt: timestamp,
      createdAt: currentBill.createdAt || timestamp,
    };

    setCurrentBill(record);
    setSavedBills((prev) => {
      const idx = prev.findIndex((b) => b.id === record.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = record;
        return next;
      }
      return [record, ...prev];
    });
  };

  const handleNewBill = () => {
    const nextNo = generateNextBillNo([currentBill, ...savedBills]);
    const fresh = createNewBill(brandDefaults, nextNo);
    setCurrentBill(fresh);
    setActiveView('builder');
  };

  const handleAutoBillNo = () => {
    const nextNo = generateNextBillNo(savedBills);
    setCurrentBill((prev) => ({
      ...prev,
      billNo: nextNo,
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleSaveDefaultBrand = (brand: BrandSettings) => {
    setBrandDefaults(brand);
    saveBrandSettings(brand);
  };

  const handleEditSavedBill = (bill: BillData) => {
    setCurrentBill(bill);
    setActiveView('builder');
  };

  const handlePrintSavedBill = (bill: BillData) => {
    setPrintTargetBill(bill);
    window.setTimeout(() => {
      window.print();
    }, 80);
  };

  const handleDuplicateSavedBill = (bill: BillData) => {
    const now = new Date().toISOString();
    const copy: BillData = {
      ...bill,
      id: createId(),
      billNo: generateNextBillNo([currentBill, ...savedBills]),
      createdAt: now,
      updatedAt: now,
    };
    setSavedBills((prev) => [copy, ...prev]);
  };

  const handleDeleteSavedBill = (billId: string) => {
    setSavedBills((prev) => prev.filter((b) => b.id !== billId));
  };

  const handleTopBarPrint = () => {
    setPrintTargetBill(null);
    window.setTimeout(() => {
      window.print();
    }, 40);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7F9] text-[#0F172A]">
      <TopNavBar
        activeView={activeView}
        savedCount={savedBills.length}
        onSelectView={setActiveView}
        onNewBill={handleNewBill}
        onPrint={handleTopBarPrint}
      />

      {activeView === 'builder' ? (
        <main className="flex-1 flex flex-col lg:flex-row overflow-hidden print-workspace-reset">
          <BillEditor
            bill={currentBill}
            onChange={setCurrentBill}
            onAutoBillNo={handleAutoBillNo}
            onSaveDefaultBrand={handleSaveDefaultBrand}
          />
          <A4PreviewPane
            bill={currentBill}
            onSaveBill={handleSaveCurrentBill}
          />
        </main>
      ) : (
        <>
          <SavedBillsView
            bills={savedBills}
            currentBillId={currentBill.id}
            onEditBill={handleEditSavedBill}
            onPrintBill={handlePrintSavedBill}
            onDuplicateBill={handleDuplicateSavedBill}
            onDeleteBill={handleDeleteSavedBill}
            onCreateNewBill={handleNewBill}
          />
          {/* Hidden print-only sheet when printing directly from Saved Bills */}
          <div className="hidden print:block print-workspace-reset">
            <A4BillSheet bill={printTargetBill || currentBill} />
          </div>
        </>
      )}
    </div>
  );
}
