import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  Plus,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import {
  BillData,
  BillItem,
  BrandSettings,
  DESIGN_SECTIONS,
  DiscountType,
  DocumentHeading,
  GST_RATES,
  GstRate,
  ORDER_TYPES,
  PaymentStatus,
  UNIT_SUGGESTIONS,
} from '../types/bill';
import {
  calculateBillTotals,
  createId,
  formatINR,
  resolveUpiId,
} from '../utils/formatters';

type EditorTab = 'items' | 'client' | 'totals' | 'brand';

interface BillEditorProps {
  bill: BillData;
  onChange: (updated: BillData) => void;
  onAutoBillNo: () => void;
  onSaveDefaultBrand: (brand: BrandSettings) => void;
}

const inputBase =
  'w-full rounded-md border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 transition-colors duration-150 focus:outline-none focus:border-[#219AB0] focus:ring-2 focus:ring-[#219AB0]/15';

const labelBase = 'block text-xs font-medium text-slate-600 mb-1';

export function BillEditor({
  bill,
  onChange,
  onAutoBillNo,
  onSaveDefaultBrand,
}: BillEditorProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>('items');
  const [brandSavedFlash, setBrandSavedFlash] = useState(false);

  const totals = calculateBillTotals(bill);

  const updateField = <K extends keyof BillData>(key: K, value: BillData[K]) => {
    onChange({
      ...bill,
      [key]: value,
      updatedAt: new Date().toISOString(),
    });
  };

  const updateBrand = <K extends keyof BrandSettings>(
    key: K,
    value: BrandSettings[K]
  ) => {
    onChange({
      ...bill,
      brand: {
        ...bill.brand,
        [key]: value,
      },
      updatedAt: new Date().toISOString(),
    });
  };

  const addCustomRow = () => {
    const newItem: BillItem = {
      id: createId(),
      title: '',
      detailing: '',
      section: 'Custom',
      orderType: 'New',
      qty: 1,
      unit: 'Design',
      rate: 0,
    };
    updateField('items', [...bill.items, newItem]);
  };

  const updateItem = <K extends keyof BillItem>(
    itemId: string,
    key: K,
    value: BillItem[K]
  ) => {
    updateField(
      'items',
      bill.items.map((item) =>
        item.id === itemId ? { ...item, [key]: value } : item
      )
    );
  };

  const moveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= bill.items.length) return;
    const next = [...bill.items];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    updateField('items', next);
  };

  const duplicateItem = (index: number) => {
    const source = bill.items[index];
    if (!source) return;
    const copy: BillItem = { ...source, id: createId() };
    const next = [...bill.items];
    next.splice(index + 1, 0, copy);
    updateField('items', next);
  };

  const deleteItem = (itemId: string) => {
    updateField(
      'items',
      bill.items.filter((item) => item.id !== itemId)
    );
  };

  const handleSaveBrandDefault = () => {
    onSaveDefaultBrand(bill.brand);
    setBrandSavedFlash(true);
    window.setTimeout(() => setBrandSavedFlash(false), 2000);
  };

  const tabs: { id: EditorTab; label: string; count?: number }[] = [
    { id: 'items', label: 'Items', count: bill.items.length },
    { id: 'client', label: 'Client & Bill' },
    { id: 'totals', label: 'Tax & Totals' },
    { id: 'brand', label: 'GPay & Brand' },
  ];

  return (
    <aside className="no-print w-full lg:w-[480px] xl:w-[500px] shrink-0 bg-white border-r border-[#E2E8F0] flex flex-col lg:h-[calc(100vh-4rem)]">
      {/* 4-Tab Bar */}
      <div className="px-4 pt-3 pb-2.5 border-b border-[#E2E8F0] bg-white shrink-0">
        <div
          role="tablist"
          aria-label="Bill editor sections"
          className="grid grid-cols-4 gap-1 p-1 bg-[#F4F7F9] rounded-lg border border-[#E2E8F0]"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`px-2 py-2 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#219AB0] cursor-pointer ${
                  isActive
                    ? 'bg-white text-[#0F172A] font-semibold shadow-xs border border-[#E2E8F0]'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                <span>{tab.label}</span>
                {typeof tab.count === 'number' && (
                  <span className="ml-1 font-mono text-[11px] text-slate-500 tabular-nums">
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Tab Content */}
      <div className="flex-1 overflow-y-auto panel-scroll p-4 space-y-5">
        {activeTab === 'items' && (
          <>
            {/* Add Custom Row */}
            <section>
              <button
                type="button"
                onClick={addCustomRow}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-dashed border-[#219AB0] bg-white hover:bg-[#219AB0]/5 text-[#219AB0] text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#219AB0] cursor-pointer"
              >
                <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Add Custom Row</span>
              </button>
            </section>

            {/* Line Items List */}
            <section className="border-t border-[#E2E8F0] pt-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display text-sm font-semibold text-[#0F172A]">
                  Line Items ({bill.items.length})
                </h2>
                <span className="font-mono text-xs text-slate-600 tabular-nums">
                  Subtotal: <strong className="text-[#0F172A]">{formatINR(totals.subtotal)}</strong>
                </span>
              </div>

              {bill.items.length === 0 ? (
                <div className="rounded-lg border border-dashed border-[#E2E8F0] bg-[#F4F7F9] p-6 text-center">
                  <p className="text-sm font-medium text-[#0F172A]">
                    No line items yet
                  </p>
                  <p className="text-xs text-slate-500 mt-1 mb-3">
                    Click Add Custom Row above to add an item.
                  </p>
                  <button
                    type="button"
                    onClick={addCustomRow}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#EA6C1F] hover:bg-[#D55E14] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add First Item</span>
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-lg bg-white">
                  {bill.items.map((item, idx) => {
                    const lineTotal =
                      Math.max(0, Number(item.qty) || 0) *
                      Math.max(0, Number(item.rate) || 0);
                    return (
                      <div key={item.id} className="p-3.5 space-y-2.5">
                        {/* Row Toolbar */}
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                              #{idx + 1}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono font-semibold text-[#EA6C1F] tabular-nums">
                              {formatINR(lineTotal)}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => moveItem(idx, -1)}
                              disabled={idx === 0}
                              title="Move up"
                              aria-label={`Move item ${idx + 1} up`}
                              className="p-1.5 rounded text-slate-500 hover:text-[#0F172A] hover:bg-[#F4F7F9] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => moveItem(idx, 1)}
                              disabled={idx === bill.items.length - 1}
                              title="Move down"
                              aria-label={`Move item ${idx + 1} down`}
                              className="p-1.5 rounded text-slate-500 hover:text-[#0F172A] hover:bg-[#F4F7F9] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => duplicateItem(idx)}
                              title="Duplicate row"
                              aria-label={`Duplicate item ${idx + 1}`}
                              className="p-1.5 rounded text-slate-500 hover:text-[#219AB0] hover:bg-[#F4F7F9] cursor-pointer"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteItem(item.id)}
                              title="Delete row"
                              aria-label={`Delete item ${idx + 1}`}
                              className="p-1.5 rounded text-slate-500 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Item Title */}
                        <div>
                          <label className={labelBase}>Item / Work Title</label>
                          <input
                            type="text"
                            value={item.title}
                            onChange={(e) =>
                              updateItem(item.id, 'title', e.target.value)
                            }
                            placeholder="e.g., Mortise Packaging Box Design"
                            className={inputBase}
                          />
                        </div>

                        {/* Detailing / Specifications */}
                        <div>
                          <label className={labelBase}>
                            Detailing / Specifications
                          </label>
                          <textarea
                            rows={2}
                            value={item.detailing}
                            onChange={(e) =>
                              updateItem(item.id, 'detailing', e.target.value)
                            }
                            placeholder="Size, finish, die-line, deliverables..."
                            className={`${inputBase} resize-y`}
                          />
                        </div>

                        {/* Section & Order Type */}
                        <div className="grid grid-cols-2 gap-2.5">
                          <div>
                            <label className={labelBase}>Design Section</label>
                            <select
                              value={item.section}
                              onChange={(e) =>
                                updateItem(
                                  item.id,
                                  'section',
                                  e.target.value as BillItem['section']
                                )
                              }
                              className={inputBase}
                            >
                              {DESIGN_SECTIONS.map((sec) => (
                                <option key={sec} value={sec}>
                                  {sec}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className={labelBase}>Order Type</label>
                            <select
                              value={item.orderType}
                              onChange={(e) =>
                                updateItem(
                                  item.id,
                                  'orderType',
                                  e.target.value as BillItem['orderType']
                                )
                              }
                              className={inputBase}
                            >
                              {ORDER_TYPES.map((type) => (
                                <option key={type} value={type}>
                                  {type}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* Qty, Unit, Rate */}
                        <div className="grid grid-cols-3 gap-2.5">
                          <div>
                            <label className={labelBase}>Quantity</label>
                            <input
                              type="number"
                              min={0}
                              step="any"
                              value={item.qty}
                              onChange={(e) =>
                                updateItem(
                                  item.id,
                                  'qty',
                                  Math.max(0, Number(e.target.value) || 0)
                                )
                              }
                              className={`${inputBase} font-mono tabular-nums`}
                            />
                          </div>

                          <div>
                            <label className={labelBase}>Unit</label>
                            <input
                              type="text"
                              list="tss-unit-options"
                              value={item.unit}
                              onChange={(e) =>
                                updateItem(item.id, 'unit', e.target.value)
                              }
                              placeholder="Design"
                              className={inputBase}
                            />
                          </div>

                          <div>
                            <label className={labelBase}>Rate (₹)</label>
                            <input
                              type="number"
                              min={0}
                              step="any"
                              value={item.rate}
                              onChange={(e) =>
                                updateItem(
                                  item.id,
                                  'rate',
                                  Math.max(0, Number(e.target.value) || 0)
                                )
                              }
                              className={`${inputBase} font-mono tabular-nums`}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
              <datalist id="tss-unit-options">
                {UNIT_SUGGESTIONS.map((u) => (
                  <option key={u} value={u} />
                ))}
              </datalist>
            </section>
          </>
        )}

        {activeTab === 'client' && (
          <div className="space-y-4">
            <div>
              <h2 className="font-display text-sm font-semibold text-[#0F172A] mb-3">
                Bill Metadata
              </h2>
              <div className="space-y-3">
                <div>
                  <label className={labelBase}>Document Heading</label>
                  <select
                    value={bill.heading}
                    onChange={(e) =>
                      updateField('heading', e.target.value as DocumentHeading)
                    }
                    className={inputBase}
                  >
                    <option value="BILL / INVOICE">BILL / INVOICE</option>
                    <option value="TAX INVOICE">TAX INVOICE</option>
                    <option value="ESTIMATE / QUOTATION">
                      ESTIMATE / QUOTATION
                    </option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={labelBase}>Bill No.</label>
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        value={bill.billNo}
                        onChange={(e) => updateField('billNo', e.target.value)}
                        placeholder="TSS-2026-001"
                        className={`${inputBase} font-mono tabular-nums`}
                      />
                      <button
                        type="button"
                        onClick={onAutoBillNo}
                        title="Generate next sequential bill number"
                        className="px-2.5 py-2 rounded-md border border-[#E2E8F0] bg-[#F4F7F9] hover:border-[#219AB0] text-xs font-medium text-[#0F172A] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Auto
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className={labelBase}>Payment Status</label>
                    <div className="grid grid-cols-3 gap-1 p-1 bg-[#F4F7F9] rounded-md border border-[#E2E8F0]">
                      {(['Unpaid', 'Partial', 'Paid'] as PaymentStatus[]).map(
                        (st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => updateField('paymentStatus', st)}
                            className={`py-1.5 rounded text-xs font-medium transition-colors cursor-pointer ${
                              bill.paymentStatus === st
                                ? 'bg-white text-[#0F172A] font-semibold shadow-xs border border-[#E2E8F0]'
                                : 'text-slate-600 hover:text-[#0F172A]'
                            }`}
                          >
                            {st}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelBase}>Bill Date</label>
                    <input
                      type="date"
                      value={bill.billDate}
                      onChange={(e) => updateField('billDate', e.target.value)}
                      className={`${inputBase} font-mono tabular-nums`}
                    />
                  </div>
                  <div>
                    <label className={labelBase}>Due Date</label>
                    <input
                      type="date"
                      value={bill.dueDate}
                      onChange={(e) => updateField('dueDate', e.target.value)}
                      className={`${inputBase} font-mono tabular-nums`}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-[#E2E8F0] pt-4">
              <h2 className="font-display text-sm font-semibold text-[#0F172A] mb-3">
                Client Details (Bill To)
              </h2>
              <div className="space-y-3">
                <div>
                  <label className={labelBase}>Client / Brand Name</label>
                  <input
                    type="text"
                    value={bill.clientName}
                    onChange={(e) => updateField('clientName', e.target.value)}
                    placeholder="e.g., FURNIWARE MORTISE"
                    className={inputBase}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelBase}>Client Mobile</label>
                    <input
                      type="text"
                      value={bill.clientMobile}
                      onChange={(e) =>
                        updateField('clientMobile', e.target.value)
                      }
                      placeholder="+91 98250 00000"
                      className={`${inputBase} font-mono tabular-nums`}
                    />
                  </div>
                  <div>
                    <label className={labelBase}>Client GSTIN (Optional)</label>
                    <input
                      type="text"
                      value={bill.clientGstin}
                      onChange={(e) =>
                        updateField('clientGstin', e.target.value.toUpperCase())
                      }
                      placeholder="24ABCDE1234F1Z5"
                      className={`${inputBase} font-mono uppercase`}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelBase}>Client City / Address</label>
                  <textarea
                    rows={2}
                    value={bill.clientAddress}
                    onChange={(e) =>
                      updateField('clientAddress', e.target.value)
                    }
                    placeholder="Industrial area, city, state..."
                    className={`${inputBase} resize-y`}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'totals' && (
          <div className="space-y-4">
            {/* Discount & Tax */}
            <div>
              <h2 className="font-display text-sm font-semibold text-[#0F172A] mb-3">
                Discount & GST
              </h2>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelBase}>Discount Type</label>
                    <div className="grid grid-cols-2 gap-1 p-1 bg-[#F4F7F9] rounded-md border border-[#E2E8F0]">
                      {(
                        [
                          { id: 'flat', label: 'Flat ₹' },
                          { id: 'percent', label: 'Percent %' },
                        ] as { id: DiscountType; label: string }[]
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => updateField('discountType', opt.id)}
                          className={`py-1.5 rounded text-xs font-medium cursor-pointer ${
                            bill.discountType === opt.id
                              ? 'bg-white text-[#0F172A] font-semibold shadow-xs border border-[#E2E8F0]'
                              : 'text-slate-600 hover:text-[#0F172A]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className={labelBase}>
                      Discount ({bill.discountType === 'percent' ? '%' : '₹'})
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={bill.discountType === 'percent' ? 100 : undefined}
                      step="any"
                      value={bill.discountValue}
                      onChange={(e) =>
                        updateField(
                          'discountValue',
                          Math.max(0, Number(e.target.value) || 0)
                        )
                      }
                      className={`${inputBase} font-mono tabular-nums`}
                    />
                  </div>
                </div>

                {/* GST Toggle & Rate */}
                <div className="p-3 rounded-lg border border-[#E2E8F0] bg-[#F4F7F9]/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-sm font-medium text-[#0F172A]">
                        Include GST
                      </span>
                      <p className="text-xs text-slate-500">
                        Apply GST on taxable subtotal
                      </p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={bill.includeGst}
                      onClick={() =>
                        updateField('includeGst', !bill.includeGst)
                      }
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#219AB0] ${
                        bill.includeGst ? 'bg-[#219AB0]' : 'bg-slate-300'
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-150 ${
                          bill.includeGst ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>

                  {bill.includeGst && (
                    <div>
                      <label className={labelBase}>GST Rate</label>
                      <div className="grid grid-cols-4 gap-1.5">
                        {GST_RATES.map((rate: GstRate) => (
                          <button
                            key={rate}
                            type="button"
                            onClick={() => updateField('gstRate', rate)}
                            className={`py-1.5 rounded-md border font-mono text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                              bill.gstRate === rate
                                ? 'border-[#219AB0] bg-[#219AB0] text-white'
                                : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#219AB0]'
                            }`}
                          >
                            {rate}%
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label className={labelBase}>Advance Received (₹)</label>
                  <input
                    type="number"
                    min={0}
                    step="any"
                    value={bill.advanceReceived}
                    onChange={(e) =>
                      updateField(
                        'advanceReceived',
                        Math.max(0, Number(e.target.value) || 0)
                      )
                    }
                    className={`${inputBase} font-mono tabular-nums`}
                  />
                </div>
              </div>
            </div>

            {/* Live Totals Summary */}
            <div className="rounded-lg border border-[#E2E8F0] bg-[#F4F7F9]/70 p-3.5 space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">
                  {formatINR(totals.subtotal)}
                </span>
              </div>
              {totals.discountAmount > 0 && (
                <div className="flex justify-between text-slate-600">
                  <span>Discount</span>
                  <span className="font-mono tabular-nums text-[#219AB0]">
                    -{formatINR(totals.discountAmount)}
                  </span>
                </div>
              )}
              {bill.includeGst && (
                <div className="flex justify-between text-slate-600">
                  <span>GST ({bill.gstRate}%)</span>
                  <span className="font-mono tabular-nums">
                    {formatINR(totals.gstAmount)}
                  </span>
                </div>
              )}
              <div className="flex justify-between font-semibold text-[#0F172A] pt-1 border-t border-[#E2E8F0]">
                <span>Grand Total</span>
                <span className="font-mono tabular-nums">
                  {formatINR(totals.grandTotal)}
                </span>
              </div>
              {totals.advanceReceived > 0 && (
                <div className="flex justify-between text-slate-600">
                  <span>Advance Received</span>
                  <span className="font-mono tabular-nums text-[#219AB0]">
                    -{formatINR(totals.advanceReceived)}
                  </span>
                </div>
              )}
              <div className="flex justify-between font-bold text-sm text-[#EA6C1F] pt-1 border-t border-[#E2E8F0]">
                <span>Balance Due</span>
                <span className="font-mono tabular-nums">
                  {formatINR(totals.balanceDue)}
                </span>
              </div>
            </div>

            {/* Terms & Thank You */}
            <div className="border-t border-[#E2E8F0] pt-4 space-y-3">
              <div>
                <label className={labelBase}>Terms & Conditions</label>
                <textarea
                  rows={7}
                  value={bill.terms}
                  onChange={(e) => updateField('terms', e.target.value)}
                  className={`${inputBase} resize-y text-xs leading-relaxed`}
                />
              </div>

              <div>
                <label className={labelBase}>Thank You Note</label>
                <input
                  type="text"
                  value={bill.thankYouNote}
                  onChange={(e) => updateField('thankYouNote', e.target.value)}
                  className={inputBase}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'brand' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-sm font-semibold text-[#0F172A]">
                Brand & GPay Settings
              </h2>
              <button
                type="button"
                onClick={handleSaveBrandDefault}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#E2E8F0] bg-[#F4F7F9] hover:border-[#219AB0] text-xs font-medium text-[#0F172A] whitespace-nowrap cursor-pointer"
              >
                {brandSavedFlash ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Saved as Default</span>
                  </>
                ) : (
                  <span>Set as Default</span>
                )}
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className={labelBase}>Company Name</label>
                <input
                  type="text"
                  value={bill.brand.companyName}
                  onChange={(e) => updateBrand('companyName', e.target.value)}
                  className={inputBase}
                />
              </div>

              <div>
                <label className={labelBase}>Tagline</label>
                <input
                  type="text"
                  value={bill.brand.tagline}
                  onChange={(e) => updateBrand('tagline', e.target.value)}
                  className={inputBase}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelBase}>Mobile Number</label>
                  <input
                    type="text"
                    value={bill.brand.mobile}
                    onChange={(e) => updateBrand('mobile', e.target.value)}
                    className={`${inputBase} font-mono tabular-nums`}
                  />
                </div>
                <div>
                  <label className={labelBase}>GPay Number</label>
                  <input
                    type="text"
                    value={bill.brand.gpayNumber}
                    onChange={(e) => updateBrand('gpayNumber', e.target.value)}
                    className={`${inputBase} font-mono tabular-nums`}
                  />
                </div>
              </div>

              <div>
                <label className={labelBase}>
                  Custom UPI ID (Optional — overrides GPay number in QR)
                </label>
                <input
                  type="text"
                  value={bill.brand.customUpiId}
                  onChange={(e) => updateBrand('customUpiId', e.target.value)}
                  placeholder="e.g., rddabhi281@oksbi"
                  className={`${inputBase} font-mono`}
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  Active QR UPI ID:{' '}
                  <span className="font-mono text-[#0F172A]">
                    {resolveUpiId(bill.brand)}
                  </span>
                </p>
              </div>

              {/* Show / Hide QR Code Toggle */}
              <div className="flex items-center justify-between p-3 rounded-lg border border-[#E2E8F0] bg-[#F4F7F9]/60">
                <div>
                  <span className="text-sm font-medium text-[#0F172A]">
                    Show Scannable GPay QR Code
                  </span>
                  <p className="text-xs text-slate-500">
                    Include live UPI QR code on the A4 bill sheet
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={bill.brand.showQrCode}
                  onClick={() =>
                    updateBrand('showQrCode', !bill.brand.showQrCode)
                  }
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#219AB0] ${
                    bill.brand.showQrCode ? 'bg-[#219AB0]' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-150 ${
                      bill.brand.showQrCode ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelBase}>Email</label>
                  <input
                    type="email"
                    value={bill.brand.email}
                    onChange={(e) => updateBrand('email', e.target.value)}
                    className={inputBase}
                  />
                </div>
                <div>
                  <label className={labelBase}>Signatory Name</label>
                  <input
                    type="text"
                    value={bill.brand.signatory}
                    onChange={(e) => updateBrand('signatory', e.target.value)}
                    className={inputBase}
                  />
                </div>
              </div>

              <div>
                <label className={labelBase}>City / Address</label>
                <textarea
                  rows={2}
                  value={bill.brand.address}
                  onChange={(e) => updateBrand('address', e.target.value)}
                  className={`${inputBase} resize-y text-xs leading-relaxed`}
                />
              </div>

              <div>
                <label className={labelBase}>Company GSTIN (Optional)</label>
                <input
                  type="text"
                  value={bill.brand.gstin}
                  onChange={(e) =>
                    updateBrand('gstin', e.target.value.toUpperCase())
                  }
                  placeholder="24XXXXX0000X1Z5"
                  className={`${inputBase} font-mono uppercase`}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
