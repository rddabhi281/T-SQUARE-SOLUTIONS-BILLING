import {
  Copy,
  FilePlus2,
  Pencil,
  Printer,
  Search,
  Trash2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { BillData, PaymentStatus } from '../types/bill';
import {
  calculateBillTotals,
  formatDisplayDate,
  formatINR,
} from '../utils/formatters';

interface SavedBillsViewProps {
  bills: BillData[];
  currentBillId: string;
  onEditBill: (bill: BillData) => void;
  onPrintBill: (bill: BillData) => void;
  onDuplicateBill: (bill: BillData) => void;
  onDeleteBill: (billId: string) => void;
  onCreateNewBill: () => void;
}

type StatusFilter = 'All' | PaymentStatus;

export function SavedBillsView({
  bills,
  currentBillId,
  onEditBill,
  onPrintBill,
  onDuplicateBill,
  onDeleteBill,
  onCreateNewBill,
}: SavedBillsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');

  const filteredBills = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bills
      .filter((b) => {
        if (statusFilter !== 'All' && b.paymentStatus !== statusFilter) {
          return false;
        }
        if (!q) return true;
        return (
          b.billNo.toLowerCase().includes(q) ||
          b.clientName.toLowerCase().includes(q) ||
          b.clientAddress.toLowerCase().includes(q) ||
          b.clientMobile.toLowerCase().includes(q) ||
          b.items.some((item) => item.title.toLowerCase().includes(q))
        );
      })
      .sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      );
  }, [bills, searchQuery, statusFilter]);

  const aggregate = useMemo(() => {
    return bills.reduce(
      (acc, bill) => {
        const totals = calculateBillTotals(bill);
        acc.totalBilled += totals.grandTotal;
        acc.totalDue += totals.balanceDue;
        return acc;
      },
      { totalBilled: 0, totalDue: 0 }
    );
  }, [bills]);

  return (
    <main className="no-print flex-1 bg-[#F4F7F9] min-h-[calc(100vh-4rem)] p-4 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-5">
        {/* Header & Summary Strip */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-[#0F172A]">
              Saved Client Bills
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                {bills.length}
              </span>{' '}
              {bills.length === 1 ? 'bill' : 'bills'} saved locally
              <span className="mx-2 text-slate-300" aria-hidden="true">
                ·
              </span>
              Total Billed:{' '}
              <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                {formatINR(aggregate.totalBilled)}
              </span>
              <span className="mx-2 text-slate-300" aria-hidden="true">
                ·
              </span>
              Pending Due:{' '}
              <span className="font-mono font-semibold text-[#EA6C1F] tabular-nums">
                {formatINR(aggregate.totalDue)}
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={onCreateNewBill}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#EA6C1F] hover:bg-[#D55E14] text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FilePlus2 className="w-4 h-4" aria-hidden="true" />
            <span>Create New Bill</span>
          </button>
        </div>

        {/* Search & Status Filter Bar */}
        <div className="bg-white border border-[#E2E8F0] rounded-lg p-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by client name, bill no, mobile, or work item..."
              aria-label="Search saved bills"
              className="w-full pl-9 pr-3 py-2 rounded-md border border-[#E2E8F0] bg-[#F4F7F9]/50 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#219AB0] focus:ring-2 focus:ring-[#219AB0]/15"
            />
          </div>

          <div
            role="group"
            aria-label="Filter by payment status"
            className="flex items-center gap-1 p-1 bg-[#F4F7F9] border border-[#E2E8F0] rounded-md self-start md:self-auto"
          >
            {(['All', 'Unpaid', 'Partial', 'Paid'] as StatusFilter[]).map(
              (status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    statusFilter === status
                      ? 'bg-white text-[#0F172A] font-semibold shadow-xs border border-[#E2E8F0]'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {status}
                </button>
              )
            )}
          </div>
        </div>

        {/* Bills Table */}
        <div className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden">
          {filteredBills.length === 0 ? (
            <div className="p-10 text-center">
              <p className="font-display text-base font-semibold text-[#0F172A]">
                {bills.length === 0
                  ? 'No saved bills yet'
                  : 'No matching bills found'}
              </p>
              <p className="text-sm text-slate-500 mt-1 mb-4">
                {bills.length === 0
                  ? 'Save a bill from the Bill Builder to access it here anytime.'
                  : 'Try clearing your search term or switching the status filter.'}
              </p>
              {bills.length === 0 ? (
                <button
                  type="button"
                  onClick={onCreateNewBill}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#219AB0] hover:bg-[#1B8396] text-white text-sm font-semibold cursor-pointer"
                >
                  <FilePlus2 className="w-4 h-4" />
                  <span>New Bill</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setStatusFilter('All');
                  }}
                  className="px-4 py-2 rounded-md border border-[#E2E8F0] text-sm font-medium text-[#0F172A] hover:border-[#219AB0] cursor-pointer"
                >
                  Reset Filters
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-[#F4F7F9] border-b border-[#E2E8F0] text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4 whitespace-nowrap">Bill No.</th>
                    <th className="py-3 px-4">Client / Brand</th>
                    <th className="py-3 px-4 whitespace-nowrap">Bill Date</th>
                    <th className="py-3 px-4 text-right whitespace-nowrap">
                      Items
                    </th>
                    <th className="py-3 px-4 text-right whitespace-nowrap">
                      Grand Total
                    </th>
                    <th className="py-3 px-4 text-right whitespace-nowrap">
                      Balance Due
                    </th>
                    <th className="py-3 px-4 whitespace-nowrap">Status</th>
                    <th className="py-3 px-4 text-right whitespace-nowrap">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-sm">
                  {filteredBills.map((bill) => {
                    const totals = calculateBillTotals(bill);
                    const isCurrent = bill.id === currentBillId;
                    const statusClass =
                      bill.paymentStatus === 'Paid'
                        ? 'text-emerald-700'
                        : bill.paymentStatus === 'Partial'
                          ? 'text-[#EA6C1F]'
                          : 'text-red-700';

                    return (
                      <tr
                        key={bill.id}
                        className={`hover:bg-[#F4F7F9]/60 transition-colors ${
                          isCurrent ? 'bg-[#219AB0]/[0.04]' : ''
                        }`}
                      >
                        <td className="py-3 px-4 font-mono text-xs font-semibold text-[#0F172A] tabular-nums whitespace-nowrap">
                          {bill.billNo || '—'}
                          {isCurrent && (
                            <span className="ml-2 font-sans text-[11px] font-medium text-[#219AB0]">
                              · Open
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-medium text-[#0F172A]">
                            {bill.clientName.trim() || 'Unnamed Client'}
                          </div>
                          {(bill.clientAddress || bill.clientMobile) && (
                            <div className="text-xs text-slate-500 mt-0.5">
                              {[bill.clientMobile, bill.clientAddress]
                                .filter(Boolean)
                                .join(' · ')}
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                          {formatDisplayDate(bill.billDate)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                          {totals.itemCount} ({totals.totalQty})
                        </td>
                        <td className="py-3 px-4 text-right font-mono text-xs font-medium text-[#0F172A] tabular-nums whitespace-nowrap">
                          {formatINR(totals.grandTotal)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono text-xs font-bold text-[#0F172A] tabular-nums whitespace-nowrap">
                          {formatINR(totals.balanceDue)}
                        </td>
                        <td
                          className={`py-3 px-4 text-xs font-semibold whitespace-nowrap ${statusClass}`}
                        >
                          {bill.paymentStatus}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center justify-end gap-1">
                            <button
                              type="button"
                              onClick={() => onEditBill(bill)}
                              title="Edit bill"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#E2E8F0] bg-white hover:border-[#219AB0] text-xs font-medium text-[#0F172A] cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5 text-[#219AB0]" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onPrintBill(bill)}
                              title="Print / Save A4 PDF"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#E2E8F0] bg-white hover:border-[#EA6C1F] text-xs font-medium text-[#0F172A] cursor-pointer"
                            >
                              <Printer className="w-3.5 h-3.5 text-[#EA6C1F]" />
                              <span>Print</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onDuplicateBill(bill)}
                              title="Duplicate bill"
                              aria-label={`Duplicate ${bill.billNo}`}
                              className="p-1.5 rounded border border-[#E2E8F0] bg-white hover:border-[#219AB0] text-slate-600 hover:text-[#0F172A] cursor-pointer"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteBill(bill.id)}
                              title="Delete bill"
                              aria-label={`Delete ${bill.billNo}`}
                              className="p-1.5 rounded border border-[#E2E8F0] bg-white hover:border-red-300 hover:bg-red-50 text-slate-600 hover:text-red-600 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
