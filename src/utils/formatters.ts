import { BillData, BrandSettings } from '../types/bill';

export const LOGO_PATH =
  '/assets/aistudio/458932128_920739490081412_7975264466602138392_n_afcb9152.jpg';

export function formatINR(amount: number, showDecimals = false): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const formatted = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(Math.round(showDecimals ? safe * 100 : safe) / (showDecimals ? 100 : 1));
  return `₹${formatted}`;
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return '—';
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate;
  return `${match[3]}/${match[2]}/${match[1]}`;
}

export interface BillTotals {
  subtotal: number;
  discountAmount: number;
  taxableAmount: number;
  gstAmount: number;
  grandTotal: number;
  advanceReceived: number;
  balanceDue: number;
  totalQty: number;
  itemCount: number;
}

export function calculateBillTotals(bill: BillData): BillTotals {
  const subtotal = bill.items.reduce((sum, item) => {
    const q = Math.max(0, Number(item.qty) || 0);
    const r = Math.max(0, Number(item.rate) || 0);
    return sum + q * r;
  }, 0);

  const rawDiscount = Math.max(0, Number(bill.discountValue) || 0);
  const discountAmount =
    bill.discountType === 'percent'
      ? Math.min(subtotal, Math.round((subtotal * Math.min(rawDiscount, 100)) / 100))
      : Math.min(subtotal, rawDiscount);

  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const gstAmount = bill.includeGst
    ? Math.round((taxableAmount * bill.gstRate) / 100)
    : 0;
  const grandTotal = Math.round(taxableAmount + gstAmount);
  const advanceReceived = Math.max(0, Math.min(grandTotal, Number(bill.advanceReceived) || 0));
  const balanceDue = Math.max(0, grandTotal - advanceReceived);

  const totalQty = bill.items.reduce(
    (sum, item) => sum + Math.max(0, Number(item.qty) || 0),
    0
  );

  return {
    subtotal,
    discountAmount,
    taxableAmount,
    gstAmount,
    grandTotal,
    advanceReceived,
    balanceDue,
    totalQty,
    itemCount: bill.items.length,
  };
}

const ONES = [
  '',
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
  'Eleven',
  'Twelve',
  'Thirteen',
  'Fourteen',
  'Fifteen',
  'Sixteen',
  'Seventeen',
  'Eighteen',
  'Nineteen',
];

const TENS = [
  '',
  '',
  'Twenty',
  'Thirty',
  'Forty',
  'Fifty',
  'Sixty',
  'Seventy',
  'Eighty',
  'Ninety',
];

function twoDigitsToWords(n: number): string {
  if (n === 0) return '';
  if (n < 20) return ONES[n];
  const ten = Math.floor(n / 10);
  const one = n % 10;
  return one ? `${TENS[ten]} ${ONES[one]}` : TENS[ten];
}

function threeDigitsToWords(n: number): string {
  if (n === 0) return '';
  const hundred = Math.floor(n / 100);
  const rest = n % 100;
  const parts: string[] = [];
  if (hundred > 0) parts.push(`${ONES[hundred]} Hundred`);
  if (rest > 0) parts.push(twoDigitsToWords(rest));
  return parts.join(' ');
}

export function numberToIndianWords(amount: number): string {
  const safe = Math.max(0, Math.round(Number.isFinite(amount) ? amount : 0));
  if (safe === 0) return 'Rupees Zero Only';

  const crore = Math.floor(safe / 10000000);
  const lakh = Math.floor((safe % 10000000) / 100000);
  const thousand = Math.floor((safe % 100000) / 1000);
  const remainder = safe % 1000;

  const segments: string[] = [];
  if (crore > 0) segments.push(`${threeDigitsToWords(crore)} Crore`);
  if (lakh > 0) segments.push(`${twoDigitsToWords(lakh)} Lakh`);
  if (thousand > 0) segments.push(`${twoDigitsToWords(thousand)} Thousand`);
  if (remainder > 0) segments.push(threeDigitsToWords(remainder));

  return `Rupees ${segments.join(' ')} Only`;
}

export function resolveUpiId(brand: BrandSettings): string {
  const custom = brand.customUpiId.trim();
  if (custom) return custom;
  const digits = brand.gpayNumber.replace(/\D/g, '');
  return digits ? `${digits}@oksbi` : 'rddabhi281@oksbi';
}

export function buildUpiUri(
  brand: BrandSettings,
  amount: number,
  billNo: string
): string {
  const pa = resolveUpiId(brand);
  const pn = brand.companyName.trim() || 'T Square Solutions';
  const tn = `Bill ${billNo.trim() || 'Invoice'}`;
  const params = new URLSearchParams({
    pa,
    pn,
    cu: 'INR',
    tn,
  });
  if (amount > 0) {
    params.set('am', amount.toFixed(2));
  }
  return `upi://pay?${params.toString()}`;
}

export function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysISO(isoDate: string, days: number): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  const base = match
    ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
    : new Date();
  base.setDate(base.getDate() + days);
  const y = base.getFullYear();
  const m = String(base.getMonth() + 1).padStart(2, '0');
  const d = String(base.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function generateNextBillNo(existingBills: BillData[]): string {
  const year = new Date().getFullYear();
  let maxSeq = 0;
  for (const bill of existingBills) {
    const m = /(\d+)$/.exec(bill.billNo.trim());
    if (m) {
      const n = parseInt(m[1], 10);
      if (Number.isFinite(n) && n > maxSeq) maxSeq = n;
    }
  }
  const next = String(maxSeq + 1).padStart(3, '0');
  return `TSS-${year}-${next}`;
}
