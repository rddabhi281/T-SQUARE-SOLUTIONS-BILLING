export type DocumentHeading =
  | 'BILL / INVOICE'
  | 'TAX INVOICE'
  | 'ESTIMATE / QUOTATION';

export type PaymentStatus = 'Unpaid' | 'Partial' | 'Paid';

export type DesignSection =
  | 'Box Design'
  | 'Hardware Product Shoot'
  | 'Certificate Design'
  | 'Logo & Branding'
  | 'Catalog Design'
  | 'Commercial Print'
  | 'Custom';

export type OrderType = 'New' | 'Resize' | 'Correction' | 'Print Ready';

export type DiscountType = 'flat' | 'percent';

export type GstRate = 5 | 12 | 18 | 28;

export interface BillItem {
  id: string;
  title: string;
  detailing: string;
  section: DesignSection;
  orderType: OrderType;
  qty: number;
  unit: string;
  rate: number;
}

export interface BrandSettings {
  companyName: string;
  tagline: string;
  mobile: string;
  gpayNumber: string;
  customUpiId: string;
  email: string;
  signatory: string;
  address: string;
  gstin: string;
  showQrCode: boolean;
}

export interface BillData {
  id: string;
  heading: DocumentHeading;
  billNo: string;
  billDate: string;
  dueDate: string;
  paymentStatus: PaymentStatus;
  clientName: string;
  clientMobile: string;
  clientGstin: string;
  clientAddress: string;
  items: BillItem[];
  discountType: DiscountType;
  discountValue: number;
  includeGst: boolean;
  gstRate: GstRate;
  advanceReceived: number;
  terms: string;
  thankYouNote: string;
  brand: BrandSettings;
  createdAt: string;
  updatedAt: string;
}

export const DESIGN_SECTIONS: DesignSection[] = [
  'Box Design',
  'Hardware Product Shoot',
  'Certificate Design',
  'Logo & Branding',
  'Catalog Design',
  'Commercial Print',
  'Custom',
];

export const ORDER_TYPES: OrderType[] = [
  'New',
  'Resize',
  'Correction',
  'Print Ready',
];

export const UNIT_SUGGESTIONS: string[] = [
  'Design',
  'Pcs',
  'Page',
  'Box',
  'Set',
  'Job',
  'Sheet',
];

export const GST_RATES: GstRate[] = [5, 12, 18, 28];
