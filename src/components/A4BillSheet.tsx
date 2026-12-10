import { BillData } from '../types/bill';
import {
  buildUpiUri,
  calculateBillTotals,
  formatDisplayDate,
  formatINR,
  LOGO_PATH,
  numberToIndianWords,
  resolveUpiId,
} from '../utils/formatters';
import { UpiQrCode } from './UpiQrCode';

interface A4BillSheetProps {
  bill: BillData;
}

export function A4BillSheet({ bill }: A4BillSheetProps) {
  const totals = calculateBillTotals(bill);
  const upiUri = buildUpiUri(bill.brand, totals.balanceDue, bill.billNo);
  const activeUpiId = resolveUpiId(bill.brand);

  // Dynamically tighten vertical spacing as item count increases so everything fits cleanly on 1 A4 page
  const itemCount = bill.items.length;
  const density: 'normal' | 'compact' | 'ultra' =
    itemCount >= 11 ? 'ultra' : itemCount >= 7 ? 'compact' : 'normal';

  const rowPadClass =
    density === 'ultra'
      ? 'py-1.5 px-2.5'
      : density === 'compact'
        ? 'py-2 px-3'
        : 'py-2.5 px-3';

  const detailTextClass =
    density === 'ultra'
      ? 'text-[10px] leading-snug'
      : density === 'compact'
        ? 'text-[10.5px] leading-snug'
        : 'text-[11px] leading-relaxed';

  const statusColorClass =
    bill.paymentStatus === 'Paid'
      ? 'text-emerald-700'
      : bill.paymentStatus === 'Partial'
        ? 'text-[#EA6C1F]'
        : 'text-red-700';

  const amountWordsTarget =
    totals.balanceDue > 0 ? totals.balanceDue : totals.grandTotal;

  return (
    <div className="a4-sheet w-[210mm] h-[297mm] bg-white text-[#0F172A] flex flex-col justify-between overflow-hidden select-text">
      {/* Top Dual-Color Brand Accent Bar: 38% Orange, 62% Teal */}
      <div className="w-full h-[6px] flex shrink-0">
        <div className="w-[38%] h-full bg-[#EA6C1F]" />
        <div className="w-[62%] h-full bg-[#219AB0]" />
      </div>

      {/* Main Sheet Body */}
      <div className="flex-1 px-[14mm] pt-[10mm] pb-[8mm] flex flex-col justify-between overflow-hidden">
        {/* Top Content Block */}
        <div>
          {/* Header */}
          <div className="flex items-start justify-between gap-6 pb-4 border-b border-[#E2E8F0]">
            {/* Left: Logo + Company Details */}
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="w-[54px] h-[54px] rounded-lg border border-[#E2E8F0] bg-white p-1 flex items-center justify-center shrink-0 overflow-hidden">
                <img
                  src={LOGO_PATH}
                  alt={`${bill.brand.companyName} Logo`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <h1 className="font-display text-[20px] font-extrabold tracking-tight text-[#0F172A] leading-tight">
                  {bill.brand.companyName || 'T SQUARE SOLUTIONS'}
                </h1>
                {bill.brand.tagline && (
                  <p className="text-[11.5px] font-semibold text-[#EA6C1F] mt-0.5">
                    {bill.brand.tagline}
                  </p>
                )}
                <div className="mt-1.5 text-[10.5px] text-slate-600 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span>
                      Mob / GPay:{' '}
                      <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                        {bill.brand.mobile || '7405882700'}
                      </span>
                    </span>
                    {bill.brand.email && (
                      <>
                        <span className="text-slate-300" aria-hidden="true">
                          |
                        </span>
                        <span>{bill.brand.email}</span>
                      </>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    {bill.brand.address && <span>{bill.brand.address}</span>}
                    {bill.brand.gstin && (
                      <>
                        {bill.brand.address && (
                          <span className="text-slate-300" aria-hidden="true">
                            |
                          </span>
                        )}
                        <span>
                          GSTIN:{' '}
                          <span className="font-mono text-[#0F172A]">
                            {bill.brand.gstin}
                          </span>
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Document Title & Bill Metadata */}
            <div className="text-right shrink-0">
              <div className="font-display text-[17px] font-extrabold tracking-wide text-[#0F172A] leading-tight">
                {bill.heading}
              </div>
              <div className="mt-2 space-y-1 text-[11px] text-slate-600">
                <div className="flex items-center justify-end gap-2">
                  <span className="text-slate-500">Bill No:</span>
                  <span className="font-mono font-bold text-[#0F172A] tabular-nums">
                    {bill.billNo || '—'}
                  </span>
                </div>
                <div className="flex items-center justify-end gap-2">
                  <span className="text-slate-500">Bill Date:</span>
                  <span className="font-mono font-medium text-[#0F172A] tabular-nums">
                    {formatDisplayDate(bill.billDate)}
                  </span>
                </div>
                <div className="flex items-center justify-end gap-2">
                  <span className="text-slate-500">Due Date:</span>
                  <span className="font-mono font-medium text-[#0F172A] tabular-nums">
                    {formatDisplayDate(bill.dueDate)}
                  </span>
                </div>
                <div className="flex items-center justify-end gap-2">
                  <span className="text-slate-500">Status:</span>
                  <span
                    className={`font-semibold ${statusColorClass}`}
                  >
                    {bill.paymentStatus}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bill To Strip */}
          <div className="mt-3.5 rounded-lg border border-[#E2E8F0] bg-[#F4F7F9]/60 px-4 py-3 flex items-center justify-between gap-6">
            <div className="min-w-0 flex-1">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[#EA6C1F]">
                Billed To
              </div>
              <div className="font-display text-[15px] font-bold text-[#0F172A] mt-0.5 truncate">
                {bill.clientName.trim() || '—'}
              </div>
              <div className="mt-0.5 text-[11px] text-slate-600 flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                {bill.clientMobile && (
                  <span>
                    Mob:{' '}
                    <span className="font-mono text-[#0F172A] tabular-nums">
                      {bill.clientMobile}
                    </span>
                  </span>
                )}
                {bill.clientAddress && (
                  <>
                    {bill.clientMobile && (
                      <span className="text-slate-300" aria-hidden="true">
                        ·
                      </span>
                    )}
                    <span>{bill.clientAddress}</span>
                  </>
                )}
                {bill.clientGstin && (
                  <>
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span>
                      GSTIN:{' '}
                      <span className="font-mono text-[#0F172A]">
                        {bill.clientGstin}
                      </span>
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Compact Summary Box */}
            <div className="shrink-0 bg-white border border-[#E2E8F0] rounded-md px-3.5 py-2 text-right min-w-[165px]">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[#219AB0]">
                {totals.balanceDue > 0 ? 'Balance Payable' : 'Total Amount'}
              </div>
              <div className="font-mono text-[17px] font-bold text-[#0F172A] tabular-nums leading-tight mt-0.5">
                {formatINR(
                  totals.balanceDue > 0 ? totals.balanceDue : totals.grandTotal
                )}
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5 font-mono tabular-nums">
                {totals.itemCount} {totals.itemCount === 1 ? 'Item' : 'Items'} ·{' '}
                {totals.totalQty} Qty
              </div>
            </div>
          </div>

          {/* Line Items Table */}
          <div className="mt-4 border border-[#E2E8F0] rounded-lg overflow-hidden">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[#0F172A] text-white text-[10px] font-semibold uppercase tracking-wider">
                  <th className="py-2.5 px-2.5 w-8 text-center font-mono">#</th>
                  <th className="py-2.5 px-3">Item & Detailing</th>
                  <th className="py-2.5 px-2.5 w-[86px]">Order Type</th>
                  <th className="py-2.5 px-2.5 w-[74px] text-right">Qty</th>
                  <th className="py-2.5 px-2.5 w-[84px] text-right">Rate ₹</th>
                  <th className="py-2.5 px-3 w-[94px] text-right">Amount ₹</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {bill.items.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-6 px-4 text-center text-xs text-slate-400"
                    >
                      No line items added to this bill.
                    </td>
                  </tr>
                ) : (
                  bill.items.map((item, index) => {
                    const qty = Math.max(0, Number(item.qty) || 0);
                    const rate = Math.max(0, Number(item.rate) || 0);
                    const amount = qty * rate;
                    return (
                      <tr
                        key={item.id}
                        className={index % 2 === 1 ? 'bg-[#F4F7F9]/35' : 'bg-white'}
                      >
                        <td
                          className={`${rowPadClass} text-center align-top font-mono text-[11px] text-slate-500 tabular-nums`}
                        >
                          {index + 1}
                        </td>
                        <td className={`${rowPadClass} align-top`}>
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-display text-[12px] font-semibold text-[#0F172A]">
                              {item.title.trim() || 'Untitled Work Item'}
                            </span>
                            <span className="text-[10px] font-medium text-[#219AB0] whitespace-nowrap shrink-0">
                              {item.section}
                            </span>
                          </div>
                          {item.detailing.trim() && (
                            <p
                              className={`${detailTextClass} text-slate-600 mt-0.5`}
                            >
                              {item.detailing}
                            </p>
                          )}
                        </td>
                        <td
                          className={`${rowPadClass} align-top text-[11px] font-medium text-slate-700 whitespace-nowrap`}
                        >
                          {item.orderType}
                        </td>
                        <td
                          className={`${rowPadClass} align-top text-right font-mono text-[11.5px] text-[#0F172A] tabular-nums whitespace-nowrap`}
                        >
                          {qty}{' '}
                          <span className="font-sans text-[10px] text-slate-500">
                            {item.unit || ''}
                          </span>
                        </td>
                        <td
                          className={`${rowPadClass} align-top text-right font-mono text-[11.5px] text-slate-700 tabular-nums whitespace-nowrap`}
                        >
                          {formatINR(rate)}
                        </td>
                        <td
                          className={`${rowPadClass} align-top text-right font-mono text-[12px] font-semibold text-[#0F172A] tabular-nums whitespace-nowrap`}
                        >
                          {formatINR(amount)}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom Block: Payment QR + Totals + Footer */}
        <div className="mt-4 pt-2">
          <div className="grid grid-cols-12 gap-4 items-stretch">
            {/* Bottom Left: Google Pay / UPI Card + Amount in Words + Terms */}
            <div className="col-span-7 flex flex-col justify-between gap-2.5">
              {/* GPay / UPI Payment Card */}
              <div className="rounded-lg border border-[#E2E8F0] bg-[#F4F7F9]/50 p-3 flex items-center gap-3.5">
                {bill.brand.showQrCode && (
                  <UpiQrCode uri={upiUri} size={82} />
                )}
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[#219AB0]">
                    Google Pay / UPI Payment
                  </div>
                  <div className="text-[12px] font-semibold text-[#0F172A]">
                    GPay No:{' '}
                    <span className="font-mono font-bold tabular-nums">
                      {bill.brand.gpayNumber || '7405882700'}
                    </span>
                  </div>
                  <div className="text-[10.5px] text-slate-600">
                    UPI ID:{' '}
                    <span className="font-mono font-medium text-[#0F172A]">
                      {activeUpiId}
                    </span>
                  </div>
                  <div className="pt-1 border-t border-[#E2E8F0] text-[10.5px] text-slate-600 leading-snug">
                    <span className="font-medium text-[#0F172A]">
                      Amount in Words:{' '}
                    </span>
                    {numberToIndianWords(amountWordsTarget)}
                  </div>
                </div>
              </div>

              {/* Terms & Notes */}
              {(bill.terms.trim() || bill.thankYouNote.trim()) && (
                <div className="text-[9.5px] text-slate-600 leading-[1.38] space-y-1">
                  {bill.terms.trim() && (
                    <div>
                      <div className="font-semibold text-[10px] text-[#0F172A] mb-0.5">
                        Terms & Conditions
                      </div>
                      <p className="whitespace-pre-line">{bill.terms}</p>
                    </div>
                  )}
                  {bill.thankYouNote.trim() && (
                    <p className="font-semibold text-[10px] text-[#219AB0] pt-0.5">
                      {bill.thankYouNote}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Bottom Right: Totals Card */}
            <div className="col-span-5 flex flex-col justify-end">
              <div className="rounded-lg border border-[#E2E8F0] overflow-hidden bg-white">
                <div className="p-3 space-y-1.5 text-[11.5px]">
                  <div className="flex items-center justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span className="font-mono font-medium text-[#0F172A] tabular-nums">
                      {formatINR(totals.subtotal)}
                    </span>
                  </div>

                  {totals.discountAmount > 0 && (
                    <div className="flex items-center justify-between text-slate-600">
                      <span>
                        Discount
                        {bill.discountType === 'percent'
                          ? ` (${bill.discountValue}%)`
                          : ''}
                      </span>
                      <span className="font-mono font-medium text-[#219AB0] tabular-nums">
                        -{formatINR(totals.discountAmount)}
                      </span>
                    </div>
                  )}

                  {bill.includeGst && (
                    <div className="flex items-center justify-between text-slate-600">
                      <span>GST ({bill.gstRate}%)</span>
                      <span className="font-mono font-medium text-[#0F172A] tabular-nums">
                        {formatINR(totals.gstAmount)}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-1.5 border-t border-[#E2E8F0] font-semibold text-[#0F172A]">
                    <span>Grand Total</span>
                    <span className="font-mono tabular-nums">
                      {formatINR(totals.grandTotal)}
                    </span>
                  </div>

                  {totals.advanceReceived > 0 && (
                    <div className="flex items-center justify-between text-slate-600">
                      <span>Advance Received</span>
                      <span className="font-mono font-medium text-[#219AB0] tabular-nums">
                        -{formatINR(totals.advanceReceived)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Dark Slate Footer Bar Highlighting Balance Due in Orange */}
                <div className="bg-[#0F172A] px-3.5 py-2.5 flex items-center justify-between">
                  <span className="font-display text-[12px] font-semibold text-white tracking-wide">
                    Balance Due
                  </span>
                  <span className="font-mono text-[16px] font-bold text-[#EA6C1F] tabular-nums">
                    {formatINR(totals.balanceDue)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Signature & Bottom Contact Footer */}
          <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-end justify-between gap-6">
            <div className="text-[10px] text-slate-500">
              <span className="font-semibold text-[#0F172A]">
                {bill.brand.companyName || 'T SQUARE SOLUTIONS'}
              </span>
              <span className="mx-1.5" aria-hidden="true">
                ·
              </span>
              <span className="font-mono tabular-nums">
                Mob: {bill.brand.mobile || '7405882700'}
              </span>
              {bill.brand.email && (
                <>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{bill.brand.email}</span>
                </>
              )}
            </div>

            <div className="text-right shrink-0">
              <div className="w-48 border-b border-slate-300 mb-1 ml-auto" />
              <div className="text-[10.5px] font-semibold text-[#0F172A]">
                For, {bill.brand.companyName || 'T SQUARE SOLUTIONS'} (
                {bill.brand.signatory || 'Rahul Dabhi'})
              </div>
              <div className="text-[9.5px] text-slate-500">
                Authorized Signatory
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
