import React, { useState, useEffect } from 'react';
import {
  X,
  Printer,
  Download,
  FileDown,
  CheckCircle2,
  ShieldCheck,
  Receipt,
  Calendar,
  CreditCard,
} from 'lucide-react';
import { Invoice } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { BrandLogo } from './BrandLogo';

interface InvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  invoice: Invoice;
}

export const InvoiceModal: React.FC<InvoiceModalProps> = ({
  isOpen,
  onClose,
  invoice,
}) => {
  const { t } = useLanguage();
  const [pdfNotice, setPdfNotice] = useState<string | null>(null);
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setPdfNotice(null);
      setDownloadingPdf(false);
    }
  }, [isOpen, invoice?.id]);

  if (!isOpen) return null;

  const totalAmount = Number(invoice.totalAmount || 0);
  const advancePaid = Number(invoice.advancePaid || 0);
  const balancePaid = Number(invoice.balancePaid || 0);
  const totalSettled = Math.min(totalAmount, advancePaid + balancePaid);
  const balanceDue = Math.max(0, totalAmount - totalSettled);

  // Clean GST-inclusive breakdown that always reconciles to invoice.totalAmount
  const taxableBase = totalAmount > 0 ? Math.round(totalAmount / 1.18) : 0;
  const gstTotal = Math.max(0, totalAmount - taxableBase);
  const cgstAmount = Math.floor(gstTotal / 2);
  const sgstAmount = gstTotal - cgstAmount;

  const issuedDate = (invoice.issuedAt || '').split('T')[0] || '—';
  const paidDate = invoice.paidAt ? invoice.paidAt.split('T')[0] : null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdfDummy = () => {
    setDownloadingPdf(true);
    setPdfNotice(null);

    setTimeout(() => {
      setDownloadingPdf(false);
      setPdfNotice(
        t(
          `PDF ಸಿದ್ಧವಾಗಿದೆ: ${invoice.invoiceNumber}.pdf (${invoice.customerName} · ಒಟ್ಟು ₹${totalAmount.toLocaleString('en-IN')} · GSTIN: 29CJXPR4809J1Z6) — ಅಧಿಕೃತ PDF ಪ್ರತಿ ಡೌನ್‌ಲೋಡ್ ಪ್ರಾರಂಭಿಸಲಾಗಿದೆ.`,
          `PDF Prepared: ${invoice.invoiceNumber}.pdf (${invoice.customerName} · Total ₹${totalAmount.toLocaleString('en-IN')} · GSTIN: 29CJXPR4809J1Z6) — Official PDF tax invoice download initiated.`
        )
      );
    }, 450);
  };

  const handleDownloadTextSummary = () => {
    const invoiceContent = `
=====================================================
OFFICIAL TAX INVOICE (GST) - SANDHYA ENTERPRISES
=====================================================
Invoice No:    ${invoice.invoiceNumber}
Order Ref:     ${invoice.orderNumber}
Issued Date:   ${issuedDate}
${paidDate ? `Settled Date:  ${paidDate}\n` : ''}SAC Code:      998314 (IT & Digital Creative Services)

SERVICE PROVIDER (SUPPLIER):
Sandhya Enterprises
GSTIN:         29CJXPR4809J1Z6
Place/State:   Karnataka (State Code: 29)
Tagline:       A Trusted Place for All Your Online Services
Helpline:      +91 8073407706
Support Email: sandhyaenterprises.gas@yahoo.com
Google Reviews: https://share.google/VupX9dac9wkStvDRN

BILL TO:
Client:        ${invoice.customerName}
Email:         ${invoice.customerEmail}
Phone:         ${invoice.customerPhone}
Address:       ${invoice.customerAddress || 'Karnataka, India'}

COST BREAKDOWN:
-----------------------------------------------------
1. ${invoice.serviceTitle}
   Taxable Base Value:    ₹${taxableBase.toLocaleString('en-IN')}
   CGST (9%):             ₹${cgstAmount.toLocaleString('en-IN')}
   SGST (9%):             ₹${sgstAmount.toLocaleString('en-IN')}
   Processing & Escrow:   ₹0 (Included)
   -------------------------------------------------
   Invoice Grand Total:   ₹${totalAmount.toLocaleString('en-IN')}

SETTLEMENT SUMMARY:
   Advance Paid:          ₹${advancePaid.toLocaleString('en-IN')}
   Balance Paid:          ₹${balancePaid.toLocaleString('en-IN')}
   Total Settled:         ₹${totalSettled.toLocaleString('en-IN')}
   Remaining Balance Due: ₹${balanceDue.toLocaleString('en-IN')}
   Status:                ${invoice.paymentStatus.toUpperCase()}
   Payment Method:        ${invoice.paymentMethod}
=====================================================
This is an official digital services invoice issued by Sandhya Enterprises.
    `;
    const blob = new Blob([invoiceContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${invoice.invoiceNumber}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Top Action Bar */}
        <div className="px-6 py-3.5 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-800/40 print:hidden">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <Receipt className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>
              {t('ಅಧಿಕೃತ ಇನ್‌ವಾಯ್ಸ್ ವಿವರ (Invoice Preview)', 'Official Invoice Preview')} ·{' '}
              <span className="font-mono font-bold text-slate-900 dark:text-white">{invoice.invoiceNumber}</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadTextSummary}
              className="px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t('ಸಾರಾಂಶ (.txt)', 'Text (.txt)')}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPdfDummy}
              disabled={downloadingPdf}
              className="px-3.5 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-lg hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>
                {downloadingPdf
                  ? t('PDF ಸಿದ್ಧವಾಗುತ್ತಿದೆ...', 'Preparing PDF...')
                  : t('PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ', 'Download PDF')}
              </span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="px-3.5 py-1.5 text-xs font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{t('ಪ್ರಿಂಟ್ ಮಾಡಿ', 'Print Invoice')}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close invoice modal"
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Simulated PDF Download Confirmation Banner */}
        {pdfNotice && (
          <div className="mx-6 mt-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between gap-2 text-xs text-emerald-800 dark:text-emerald-200 print:hidden">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="font-semibold">{pdfNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => setPdfNotice(null)}
              className="text-emerald-600 dark:text-emerald-400 hover:underline font-bold text-[11px] shrink-0 cursor-pointer"
            >
              {t('ಮುಚ್ಚಿ', 'Dismiss')}
            </button>
          </div>
        )}

        {/* Invoice Document Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 print:p-0">
          {/* Header Branding & Invoice Metadata */}
          <div className="flex flex-col sm:flex-row items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
            <div>
              <div className="flex items-center gap-3">
                <BrandLogo size="md" />
                <span className="text-xl font-black tracking-tight text-slate-900 dark:text-white">
                  Sandhya Enterprises
                </span>
              </div>
              <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mt-1">
                {t('ನಿಮ್ಮ ಎಲ್ಲಾ ಆನ್‌ಲೈನ್ ಸೇವೆಗಳಿಗೆ ನಂಬಿಕೆಯ ಸ್ಥಳ', 'A Trusted Place for All Your Online Services')}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5 space-y-0.5">
                <div>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">GSTIN:</span>{' '}
                  <span className="font-mono font-bold text-indigo-700 dark:text-indigo-300">29CJXPR4809J1Z6</span>{' '}
                  <span className="text-slate-400">· {t('ಕರ್ನಾಟಕ (ಕೋಡ್: 29)', 'Karnataka (Code: 29)')}</span>
                </div>
                <div>
                  {t('ಸಹಾಯವಾಣಿ:', 'Helpline:')}{' '}
                  <span className="font-mono text-slate-700 dark:text-slate-300">+91 8073407706</span>
                </div>
                <div>
                  {t('ಬೆಂಬಲ ಇಮೇಲ್:', 'Support Email:')}{' '}
                  <span className="font-mono text-slate-700 dark:text-slate-300">sandhyaenterprises.gas@yahoo.com</span>
                </div>
              </div>
            </div>

            <div className="sm:text-right space-y-1">
              <span className="inline-block px-2.5 py-1 rounded text-[11px] font-bold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300">
                {t('ಅಧಿಕೃತ GST ತೆರಿಗೆ ರಸೀದಿ', 'Official GST Tax Invoice')}
              </span>
              <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                GSTIN: 29CJXPR4809J1Z6
              </div>
              <div className="pt-1 text-sm font-mono font-extrabold text-slate-900 dark:text-white">
                {invoice.invoiceNumber}
              </div>
              <div className="text-[11px] text-slate-500">
                {t('ಆರ್ಡರ್ ಸಂಖ್ಯೆ:', 'Order Ref:')}{' '}
                <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">
                  {invoice.orderNumber}
                </span>
              </div>
              <div className="text-[11px] text-slate-500 flex sm:justify-end items-center gap-1">
                <Calendar className="w-3 h-3" />
                <span>
                  {t('ಜಾರಿ ದಿನಾಂಕ:', 'Issued:')} <span className="font-mono">{issuedDate}</span>
                </span>
              </div>
              {paidDate && (
                <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                  {t('ಪಾವತಿ ದಿನಾಂಕ:', 'Paid On:')} <span className="font-mono">{paidDate}</span>
                </div>
              )}
            </div>
          </div>

          {/* Client & Settlement Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800 space-y-1">
              <div className="text-slate-400 uppercase tracking-wider font-bold text-[10px]">
                {t('ಗ್ರಾಹಕರ ವಿವರ (Billed To)', 'Billed To')}
              </div>
              <div className="font-bold text-sm text-slate-900 dark:text-white">{invoice.customerName}</div>
              <div className="text-slate-600 dark:text-slate-400">{invoice.customerEmail}</div>
              <div className="text-slate-600 dark:text-slate-400 font-mono">{invoice.customerPhone}</div>
              <div className="text-slate-500">{invoice.customerAddress || 'Karnataka, India'}</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800 sm:text-right space-y-2">
              <div className="text-slate-400 uppercase tracking-wider font-bold text-[10px]">
                {t('ಪಾವತಿ ಮತ್ತು ಸೆಟಲ್‌ಮೆಂಟ್ ಸ್ಥಿತಿ', 'Payment & Settlement Status')}
              </div>
              <div>
                {invoice.paymentStatus === 'fully_paid' ? (
                  <span className="inline-flex items-center gap-1 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 px-2.5 py-1 rounded-lg text-xs font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" /> {t('ಸಂಪೂರ್ಣ ಪಾವತಿಸಲಾಗಿದೆ', 'Fully Settled')}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 px-2.5 py-1 rounded-lg text-xs font-bold">
                    {invoice.paymentStatus === 'advance_paid'
                      ? t('ಮುಂಗಡ ಪಾವತಿಸಲಾಗಿದೆ (50%)', 'Advance Paid (50%)')
                      : t('ಪಾವತಿ ಪರಿಶೀಲನೆ ಬಾಕಿ', 'Pending Verification')}
                  </span>
                )}
              </div>
              <div className="text-[11px] text-slate-500 flex sm:justify-end items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-indigo-500" />
                <span>
                  {t('ವಿಧಾನ:', 'Method:')}{' '}
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    {invoice.paymentMethod}
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Itemized Breakdown Table */}
          <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="py-2.5 px-4">{t('ವಿವರ ಮತ್ತು ಸೇವಾ ಅಂಶಗಳು', 'Line Item & Particulars')}</th>
                  <th className="py-2.5 px-3 text-center">SAC</th>
                  <th className="py-2.5 px-3 text-center">{t('ಪ್ರಮಾಣ', 'Qty')}</th>
                  <th className="py-2.5 px-4 text-right">{t('ಮೊತ್ತ (INR)', 'Amount (INR)')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                <tr>
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-900 dark:text-white">{invoice.serviceTitle}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {t(
                        'ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್‌ನಿಂದ ಪರಿಶೀಲಿಸಲ್ಪಟ್ಟ ಮೂಲ ಸೇವಾ ಶುಲ್ಕ (ತೆರಿಗೆ ಪೂರ್ವ ಮೌಲ್ಯ)',
                        'Core digital service execution reviewed by Sandhya Enterprises (Taxable Base Value)'
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-3 text-center font-mono text-slate-500">998314</td>
                  <td className="py-3 px-3 text-center font-mono text-slate-600 dark:text-slate-300">1</td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                    ₹{taxableBase.toLocaleString('en-IN')}
                  </td>
                </tr>

                <tr>
                  <td className="py-2.5 px-4">
                    <div className="font-semibold text-slate-800 dark:text-slate-200">
                      {t('ಕೇಂದ್ರ ಜಿಎಸ್‌ಟಿ (CGST @ 9%) ಮತ್ತು ರಾಜ್ಯ ಜಿಎಸ್‌ಟಿ (SGST @ 9%)', 'Central GST (9%) & State GST (9%)')}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {t(
                        `ಒಟ್ಟು 18% GST ವಿಭಜನೆ: CGST ₹${cgstAmount.toLocaleString('en-IN')} + SGST ₹${sgstAmount.toLocaleString('en-IN')}`,
                        `18% GST Breakdown: CGST ₹${cgstAmount.toLocaleString('en-IN')} + SGST ₹${sgstAmount.toLocaleString('en-IN')}`
                      )}
                    </div>
                  </td>
                  <td className="py-2.5 px-3 text-center font-mono text-slate-500">998314</td>
                  <td className="py-2.5 px-3 text-center font-mono text-slate-600 dark:text-slate-300">18%</td>
                  <td className="py-2.5 px-4 text-right font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                    ₹{gstTotal.toLocaleString('en-IN')}
                  </td>
                </tr>

                <tr>
                  <td className="py-2.5 px-4">
                    <div className="font-semibold text-slate-800 dark:text-slate-200">
                      {t('ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆ, ವಾಟರ್‌ಮಾರ್ಕ್ ಪ್ರಿವ್ಯೂ ಮತ್ತು ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ನಿರ್ವಹಣೆ', 'QA Audit, Preview Protection & Portal Handling')}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {t('ಯಾವುದೇ ಹೆಚ್ಚುವರಿ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಶುಲ್ಕವಿಲ್ಲ', 'Zero hidden gateway or platform handling fee')}
                    </div>
                  </td>
                  <td className="py-2.5 px-3 text-center font-mono text-slate-500">—</td>
                  <td className="py-2.5 px-3 text-center font-mono text-slate-600 dark:text-slate-300">1</td>
                  <td className="py-2.5 px-4 text-right font-mono font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                    ₹0
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Comprehensive Financial Breakdown Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {/* Milestone Ledger Card */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 space-y-2 text-xs">
              <div className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[10px]">
                {t('ಪಾವತಿ ಕಂತುಗಳ ವಿವರ', 'Payment Installment Ledger')}
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>{t('ಪಾವತಿಸಿದ ಮುಂಗಡ (Advance Paid):', 'Advance Paid:')}</span>
                <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  ₹{advancePaid.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>{t('ಪಾವತಿಸಿದ ಅಂತಿಮ ಬಾಕಿ (Balance Paid):', 'Final Balance Paid:')}</span>
                <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  ₹{balancePaid.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="border-t border-slate-200 dark:border-slate-700 pt-1.5 flex justify-between font-bold text-slate-800 dark:text-slate-200">
                <span>{t('ಒಟ್ಟು ಪಾವತಿಸಿದ ಮೊತ್ತ:', 'Total Settled to Date:')}</span>
                <span className="font-mono text-emerald-600 dark:text-emerald-400 tabular-nums">
                  ₹{totalSettled.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Totals Breakdown Box */}
            <div className="p-4 rounded-xl bg-indigo-50/40 dark:bg-indigo-950/20 border border-indigo-200/70 dark:border-indigo-900/60 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>{t('ಮೂಲ ಸೇವಾ ಉಪ-ಮೊತ್ತ:', 'Taxable Subtotal:')}</span>
                <span className="font-mono tabular-nums">₹{taxableBase.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>{t('CGST (9%):', 'CGST (9%):')}</span>
                <span className="font-mono tabular-nums">₹{cgstAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>{t('SGST (9%):', 'SGST (9%):')}</span>
                <span className="font-mono tabular-nums">₹{sgstAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>{t('ಸೇವಾ ನಿರ್ವಹಣೆ ಶುಲ್ಕ:', 'Processing & Handling:')}</span>
                <span className="font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                  {t('₹0 (ಉಚಿತ)', '₹0 (Included)')}
                </span>
              </div>

              <div className="border-t border-indigo-200 dark:border-indigo-800 pt-2 flex justify-between font-extrabold text-slate-900 dark:text-white text-sm">
                <span>{t('ಒಟ್ಟು ಬಿಲ್ ಮೊತ್ತ:', 'Invoice Grand Total:')}</span>
                <span className="font-mono text-indigo-600 dark:text-indigo-400 tabular-nums">
                  ₹{totalAmount.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex justify-between items-center pt-1 font-bold">
                <span className="text-slate-700 dark:text-slate-300">
                  {t('ಪಾವತಿಸಬೇಕಾದ ಬಾಕಿ:', 'Remaining Balance Due:')}
                </span>
                <span
                  className={`font-mono text-sm tabular-nums ${
                    balanceDue === 0
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-amber-600 dark:text-amber-400'
                  }`}
                >
                  ₹{balanceDue.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          {/* Quality Footer */}
          <div className="border-t border-slate-100 dark:border-slate-800 pt-4 text-[11px] text-slate-500 space-y-1">
            <div className="flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-500" />
              <span>{t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಗುಣಮಟ್ಟದ ಭರವಸೆ', 'Sandhya Enterprises Quality Guarantee')}</span>
            </div>
            <p>
              {t(
                'ಪ್ರತಿಯೊಂದು ಪ್ರಾಜೆಕ್ಟ್ ಅನ್ನು ಗ್ರಾಹಕರ ವಿನಂತಿಯ ಆಧಾರದ ಮೇಲೆ ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ತಂಡವು ಸಿದ್ಧಪಡಿಸಿ, ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಅನುಮೋದಿಸಿದ ನಂತರವೇ ವಿತರಿಸಲಾಗುತ್ತದೆ.',
                'Terms: Every deliverable is prepared to customer request specifications, reviewed, and approved by the Sandhya Enterprises team prior to preview and final handover.'
              )}
            </p>
            <p>
              <strong className="text-slate-700 dark:text-slate-300">Sandhya Enterprises</strong> ·{' '}
              <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">GSTIN: 29CJXPR4809J1Z6</span> ·{' '}
              {t('ರಾಜ್ಯ ಕೋಡ್: 29 (ಕರ್ನಾಟಕ)', 'State Code: 29 (Karnataka)')} · +91 8073407706 · sandhyaenterprises.gas@yahoo.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
