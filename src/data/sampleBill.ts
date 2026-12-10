import { BillData, BrandSettings } from '../types/bill';
import { addDaysISO, createId, getTodayISO } from '../utils/formatters';

export const DEFAULT_BRAND_SETTINGS: BrandSettings = {
  companyName: 'T SQUARE SOLUTIONS',
  tagline: '',
  mobile: '7405882700',
  gpayNumber: '7405882700',
  customUpiId: 'rddabhi281@oksbi',
  email: 'rahuldabhi2023@gmail.com',
  signatory: 'Rahul Dabhi',
  address:
    'Krishna Apartment, Patanjali Schools, near, Sardar Nagar Main Rd, Alka Society, Mavdi, Rajkot, Gujarat 360004',
  gstin: '',
  showQrCode: true,
};

export const DEFAULT_TERMS = [
  '1. 50% advance payment is compulsory.',
  '2. Balance payment before final delivery.',
  '3. Extra revisions will be charged separately.',
  '4. Approved designs cannot be modified without additional charges.',
  '5. Printing and other additional costs are extra.',
  '6. Advance payment is non-refundable after work commencement.',
  '7. Please verify all content before final approval.',
].join('\n');

export const DEFAULT_THANK_YOU = 'Thank you for choosing T Square Solutions';

export function createNewBill(
  brand: BrandSettings,
  billNo: string
): BillData {
  const today = getTodayISO();
  return {
    id: createId(),
    heading: 'BILL / INVOICE',
    billNo,
    billDate: today,
    dueDate: addDaysISO(today, 7),
    paymentStatus: 'Unpaid',
    clientName: '',
    clientMobile: '',
    clientGstin: '',
    clientAddress: '',
    items: [
      {
        id: createId(),
        title: '',
        detailing: '',
        section: 'Custom',
        orderType: 'New',
        qty: 1,
        unit: 'Design',
        rate: 0,
      },
    ],
    discountType: 'flat',
    discountValue: 0,
    includeGst: false,
    gstRate: 18,
    advanceReceived: 0,
    terms: DEFAULT_TERMS,
    thankYouNote: DEFAULT_THANK_YOU,
    brand: { ...DEFAULT_BRAND_SETTINGS, ...brand },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}
