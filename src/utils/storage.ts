import { createNewBill, DEFAULT_BRAND_SETTINGS } from '../data/sampleBill';
import { BillData, BrandSettings } from '../types/bill';
import { generateNextBillNo } from './formatters';

const DRAFT_KEY = 'tss_current_draft_v2';
const SAVED_BILLS_KEY = 'tss_saved_bills_v2';
const BRAND_SETTINGS_KEY = 'tss_brand_settings_v2';

function safeParse<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function loadBrandSettings(): BrandSettings {
  const parsed = safeParse<Partial<BrandSettings>>(
    localStorage.getItem(BRAND_SETTINGS_KEY)
  );
  const merged = {
    ...DEFAULT_BRAND_SETTINGS,
    ...(parsed || {}),
  };
  if (merged.tagline === 'Creative Design, Box Packaging & Commercial Print') {
    merged.tagline = '';
  }
  return merged;
}

export function saveBrandSettings(brand: BrandSettings): void {
  try {
    localStorage.setItem(BRAND_SETTINGS_KEY, JSON.stringify(brand));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadCurrentDraft(): BillData {
  const brand = loadBrandSettings();
  const parsed = safeParse<BillData>(localStorage.getItem(DRAFT_KEY));
  if (parsed && parsed.id && Array.isArray(parsed.items)) {
    const mergedBrand = {
      ...DEFAULT_BRAND_SETTINGS,
      ...(parsed.brand || {}),
    };
    if (
      mergedBrand.tagline ===
      'Creative Design, Box Packaging & Commercial Print'
    ) {
      mergedBrand.tagline = '';
    }
    return {
      ...createNewBill(brand, parsed.billNo || 'TSS-2026-001'),
      ...parsed,
      brand: mergedBrand,
    };
  }
  const saved = loadSavedBills();
  const initialNo = generateNextBillNo(saved);
  const blankBill = createNewBill(brand, initialNo);
  saveCurrentDraft(blankBill);
  return blankBill;
}

export function saveCurrentDraft(bill: BillData): void {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(bill));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadSavedBills(): BillData[] {
  const parsed = safeParse<BillData[]>(localStorage.getItem(SAVED_BILLS_KEY));
  if (Array.isArray(parsed)) {
    return parsed.map((bill) => ({
      ...bill,
      brand: {
        ...DEFAULT_BRAND_SETTINGS,
        ...(bill.brand || {}),
      },
    }));
  }
  return [];
}

export function saveSavedBills(bills: BillData[]): void {
  try {
    localStorage.setItem(SAVED_BILLS_KEY, JSON.stringify(bills));
  } catch {
    // Ignore storage quota errors
  }
}
