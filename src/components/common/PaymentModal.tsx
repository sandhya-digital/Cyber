import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  ShieldCheck,
  QrCode,
  Copy,
  Check,
  Upload,
  AlertCircle,
  Clock,
  MessageCircle,
  CreditCard,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { Order } from '../../types';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import sandhyaPhonePeQr from '../../assets/images/sandhya_phonepe_qr.png';
import { BrandLogo } from './BrandLogo';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order;
  type: 'advance' | 'balance';
  onSuccess: (paymentMethod: string) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  order,
  type,
  onSuccess,
}) => {
  const { submitManualUpiPayment, payAdvance, payBalance } = useData();
  const { t } = useLanguage();

  const [paymentMode, setPaymentMode] = useState<'manual_upi' | 'pay_later'>('manual_upi');
  const [selectedUpiId, setSelectedUpiId] = useState<'sandhya@ybl' | 'sandhya@ibl'>('sandhya@ybl');
  const [customerName, setCustomerName] = useState(order.customerName || '');
  const [customerEmail, setCustomerEmail] = useState(order.customerEmail || '');
  const [customerPhone, setCustomerPhone] = useState(order.customerPhone || '');
  const [utrNumber, setUtrNumber] = useState('');

  const [screenshotData, setScreenshotData] = useState<string | null>(null);
  const [screenshotName, setScreenshotName] = useState<string | null>(null);

  const [copiedUpi, setCopiedUpi] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<any | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showEnlargedQr, setShowEnlargedQr] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setCustomerName(order.customerName || '');
      setCustomerEmail(order.customerEmail || '');
      setCustomerPhone(order.customerPhone || '');
      setUtrNumber('');
      setScreenshotData(null);
      setScreenshotName(null);
      setCompleted(false);
      setSubmissionSuccess(null);
      setErrorMessage(null);
      setShowEnlargedQr(false);
    }
  }, [isOpen, order.id]);

  if (!isOpen) return null;

  const amount = type === 'advance' ? order.advanceAmount : order.remainingAmount;

  const handleCopyUpi = (upiId: string) => {
    navigator.clipboard.writeText(upiId);
    setCopiedUpi(upiId);
    setTimeout(() => setCopiedUpi(null), 2000);
  };

  const handleScreenshotChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 8 * 1024 * 1024) {
      setErrorMessage(t('ಸ್ಕ್ರೀನ್‌ಶಾಟ್ 8 MB ಗಿಂತ ಕಡಿಮೆಯಿರಬೇಕು.', 'Screenshot file exceeds 8 MB. Please select a smaller image.'));
      return;
    }

    setScreenshotName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      setScreenshotData(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveScreenshot = () => {
    setScreenshotData(null);
    setScreenshotName(null);
  };

  const handleSubmitManualUpi = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const cleanUtr = utrNumber.trim();
    if (!cleanUtr) {
      setErrorMessage(t('ದಯವಿಟ್ಟು 12-ಅಂಕಿಯ UPI UTR / ವಹಿವಾಟು ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.', 'Please enter the 12-digit UPI UTR / Transaction ID.'));
      return;
    }

    if (cleanUtr.length < 8) {
      setErrorMessage(
        t('ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ UTR ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ (ಕನಿಷ್ಠ 8 ಅಕ್ಷರಗಳು).', 'Please enter a valid Transaction ID / UTR Number (minimum 8 characters).')
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitManualUpiPayment({
        orderId: order.id,
        customerName: customerName.trim() || order.customerName,
        customerEmail: customerEmail.trim() || order.customerEmail,
        customerPhone: customerPhone.trim() || order.customerPhone,
        utrNumber: cleanUtr,
        amount,
        paymentType: type,
        upiIdUsed: selectedUpiId,
        screenshotUrl: screenshotData || undefined,
        screenshotName: screenshotName || undefined,
      });

      setSubmissionSuccess({
        utrNumber: cleanUtr,
        payment: res.payment,
        order: res.order,
      });
      setCompleted(true);
    } catch (err: any) {
      setErrorMessage(err.message || t('ಪಾವತಿ ವಿವರ ಸಲ್ಲಿಕೆ ವಿಫಲವಾಗಿದೆ.', 'Failed to submit payment details. Please try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  const handlePayLaterDirect = async () => {
    setSubmitting(true);
    try {
      if (type === 'advance') {
        await payAdvance(order.id, 'Pay Later Integration Ready');
      } else {
        await payBalance(order.id, 'Pay Later Integration Ready');
      }
      onSuccess('Pay Later Integration Ready');
      onClose();
    } catch (err: any) {
      setErrorMessage(err.message || t('ಪಾವತಿ ದೃಢೀಕರಣ ವಿಫಲವಾಗಿದೆ.', 'Pay later confirmation failed'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-slate-900 w-full max-w-xl rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-slate-900/70">
          <div className="flex items-center gap-3">
            <BrandLogo size="sm" />
            <div>
              <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider font-bold text-indigo-600 dark:text-indigo-400">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>
                  {type === 'advance'
                    ? t('ಹಂತ 1: ಮುಂಗಡ ಪಾವತಿ (Advance Escrow)', 'Milestone 1: Advance Escrow Payment')
                    : t('ಹಂತ 2: ಅಂತಿಮ ಬಾಕಿ ಪಾವತಿ', 'Milestone 2: Final Balance Settlement')}
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                {type === 'advance' ? t('ಮುಂಗಡ ಪಾವತಿ', 'Pay Advance') : t('ಬಾಕಿ ಪಾವತಿ', 'Pay Balance')} · {t('ಆರ್ಡರ್', 'Order')} #{order.orderNumber}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={submitting}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 overflow-y-auto text-xs">
          {completed && submissionSuccess ? (
            <div className="py-6 text-center space-y-5 animate-fade-in">
              <div className="w-16 h-16 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto shadow-inner">
                <Clock className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs font-bold text-amber-700 dark:text-amber-300 uppercase tracking-wider">
                  {t('ಪಾವತಿ ಸ್ಥಿತಿ: ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ', 'Payment Status: Pending Verification')}
                </span>
                <h4 className="text-xl font-extrabold text-slate-900 dark:text-white mt-3">
                  {t('ಪಾವತಿ ವಿವರಗಳನ್ನು ಸಲ್ಲಿಸಲಾಗಿದೆ!', 'Payment Details Submitted!')}
                </h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 leading-relaxed">
                  {t(
                    `ನಿಮ್ಮ UPI ವಹಿವಾಟು (UTR: ${submissionSuccess.utrNumber}) ₹${amount.toLocaleString('en-IN')} ಅಡ್ಮಿನ್ ಪರಿಶೀಲನಾ ಪಟ್ಟಿಗೆ ಕಳುಹಿಸಲಾಗಿದೆ.`,
                    `Your UPI transaction (UTR: ${submissionSuccess.utrNumber}) for ₹${amount.toLocaleString('en-IN')} has been sent to the Admin Verification Queue.`
                  )}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 max-w-sm mx-auto text-left space-y-2 text-[11px]">
                <div className="font-bold text-slate-700 dark:text-slate-300">{t('ಅನುಮೋದನೆ ಪ್ರಕ್ರಿಯೆ:', 'Approval Workflow:')}</div>
                <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{t('ಗ್ರಾಹಕರು ಪಾವತಿ ವಿವರ ಸಲ್ಲಿಸಿದ್ದಾರೆ', 'Customer submitted payment details')}</span>
                </div>
                <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-300 font-bold">
                  <Clock className="w-3.5 h-3.5 text-amber-500 animate-spin" />
                  <span>{t('ಅಡ್ಮಿನ್ ಪಾವತಿ ಪರಿಶೀಲಿಸುತ್ತಿದ್ದಾರೆ', 'Admin manually verifies payment')}</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-400">
                  <ArrowRight className="w-3.5 h-3.5" />
                  <span>{t('ಪಾವತಿ ದೃಢೀಕರಣ → ಕೆಲಸ ಆರಂಭ', 'Payment Confirmed → Work Started')}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
                <a
                  href={`https://wa.me/918073407706?text=${encodeURIComponent(
                    `Hi Sandhya Enterprises Admin, I have submitted UPI payment for Order #${order.orderNumber} (UTR: ${submissionSuccess.utrNumber}, Amount: ₹${amount}). Please verify.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t('ವಾಟ್ಸಾಪ್ ತ್ವರಿತ ಪರಿಶೀಲನೆ', 'WhatsApp Fast Verification')}</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs transition-colors cursor-pointer"
                >
                  {t('ಮುಚ್ಚಿ ಮತ್ತು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ನೋಡಿ', 'Close & View Dashboard')}
                </button>
              </div>
            </div>
          ) : (
            <>
              {errorMessage && (
                <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 font-medium flex items-center justify-between">
                  <span>{errorMessage}</span>
                  <button
                    onClick={() => setErrorMessage(null)}
                    className="text-rose-500 hover:text-rose-700 dark:hover:text-rose-200 text-xs font-bold ml-2 cursor-pointer"
                  >
                    {t('ಮುಚ್ಚಿ', 'Dismiss')}
                  </button>
                </div>
              )}

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-2">
                <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
                  <span>{t('ಸೇವಾ ಪ್ಯಾಕೇಜ್', 'Service Package')}</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-200">{order.serviceTitle}</span>
                </div>
                <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
                  <span>{t('ಒಟ್ಟು ಪ್ರಾಜೆಕ್ಟ್ ಮೌಲ್ಯ', 'Total Project Value')}</span>
                  <span className="font-mono tabular-nums">₹{order.totalAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block">
                      {type === 'advance'
                        ? t('ಮುಂಗಡ ಪಾವತಿ (ಕೆಲಸ ಆರಂಭಿಸಲು)', 'Advance Payment (To Start Project)')
                        : t('ಉಳಿದ ಬಾಕಿ ಪಾವತಿ', 'Remaining Balance Settlement')}
                    </span>
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">
                      {type === 'advance'
                        ? t('ನೇರ ಅಡ್ಮಿನ್ ಪರಿಶೀಲನೆ · 0% ಹೆಚ್ಚುವರಿ ಶುಲ್ಕ', 'Direct Admin Verification · 0% Gateway Fees')
                        : t('ಅಂತಿಮ ಫೈಲ್‌ಗಳು ಮತ್ತು ಪರವಾನಗಿಯನ್ನು ಅನ್‌ಲಾಕ್ ಮಾಡುತ್ತದೆ', 'Unlocks final files & licenses')}
                    </span>
                  </div>
                  <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400 font-mono tabular-nums">
                    ₹{amount.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setPaymentMode('manual_upi')}
                  className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    paymentMode === 'manual_upi'
                      ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span>{t('ಮ್ಯಾನ್ಯುವಲ್ UPI / QR (ಸಕ್ರಿಯ)', 'Manual UPI / QR (Active)')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMode('pay_later')}
                  className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    paymentMode === 'pay_later'
                      ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>{t('ಆನ್‌ಲೈನ್ ಗೇಟ್‌ವೇ (ನಂತರ ಪಾವತಿಸಿ)', 'Online Gateway (Pay Later)')}</span>
                </button>
              </div>

              {paymentMode === 'manual_upi' ? (
                <form onSubmit={handleSubmitManualUpi} className="space-y-4">
                  <div className="p-4 rounded-2xl border border-indigo-200 dark:border-indigo-800/60 bg-indigo-50/30 dark:bg-indigo-950/20 space-y-3">
                    <div className="flex items-start gap-4">
                      <div
                        className="relative shrink-0 w-24 h-24 p-1.5 bg-white rounded-xl border border-slate-200 shadow-sm group cursor-pointer"
                        onClick={() => setShowEnlargedQr(true)}
                      >
                        <img src={sandhyaPhonePeQr} alt="PhonePe UPI QR" className="w-full h-full object-contain rounded-lg" />
                        <div className="absolute inset-0 bg-slate-900/20 rounded-xl opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-[10px] text-white font-bold">
                          {t('ದೊಡ್ಡದಾಗಿ ನೋಡಿ', 'Zoom')}
                        </div>
                      </div>

                      <div className="space-y-1.5 flex-1">
                        <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                          <QrCode className="w-3.5 h-3.5 text-indigo-600" />
                          <span>{t('ಯಾವುದೇ UPI ಆ್ಯಪ್‌ನಿಂದ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಪಾವತಿಸಿ', 'Scan & Pay with Any UPI App')}</span>
                        </div>
                        <p className="text-[11px] text-slate-500">
                          {t('ಖಾತೆ:', 'Account:')} <strong>SHYAM R (PhonePe / HDFC)</strong>
                        </p>
                        <div className="text-[10px] text-slate-400">
                          {t('QR ಚಿತ್ರವನ್ನು ದೊಡ್ಡದಾಗಿ ನೋಡಲು ಅದರ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ.', 'Click QR thumbnail to enlarge for full scanner view.')}
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-indigo-100 dark:border-indigo-900/60 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {(['sandhya@ybl', 'sandhya@ibl'] as const).map((upi) => (
                        <div
                          key={upi}
                          onClick={() => setSelectedUpiId(upi)}
                          className={`p-2 rounded-xl border flex items-center justify-between cursor-pointer ${
                            selectedUpiId === upi
                              ? 'border-indigo-600 bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 font-bold'
                              : 'border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          <span className="font-mono text-xs">{upi}</span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCopyUpi(upi);
                            }}
                            className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-500 cursor-pointer"
                          >
                            {copiedUpi === upi ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                          {t('ಗ್ರಾಹಕರ ಹೆಸರು *', 'Customer Name *')}
                        </label>
                        <input
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                          {t('ಫೋನ್ ಸಂಖ್ಯೆ *', 'Phone Number *')}
                        </label>
                        <input
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-900 dark:text-white mb-1">
                        {t('ವಹಿವಾಟು ಸಂಖ್ಯೆ / UTR ನಂಬರ್ *', 'Transaction ID / UTR Number *')}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. 431089241852"
                        value={utrNumber}
                        onChange={(e) => setUtrNumber(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-indigo-300 dark:border-indigo-700 text-slate-900 dark:text-white font-mono font-bold text-sm focus:ring-2 focus:ring-indigo-500"
                      />
                      <span className="text-[10px] text-slate-400 mt-0.5 block">
                        {t('PhonePe / GPay / Paytm ಯಶಸ್ವಿ ಪರದೆಯಿಂದ 12-ಅಂಕಿಯ UTR ಪಡೆಯಿರಿ.', 'Obtain from your payment success screen in PhonePe / GPay / Paytm.')}
                      </span>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        {t('ಪಾವತಿ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ (ಐಚ್ಛಿಕ)', 'Payment Screenshot (Optional Supporting Proof)')}
                      </label>
                      {screenshotData ? (
                        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <img src={screenshotData} alt="Proof" className="w-8 h-8 rounded-lg object-cover" />
                            <span className="truncate max-w-[200px] font-mono text-[11px] text-slate-800 dark:text-slate-200">
                              {screenshotName}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={handleRemoveScreenshot}
                            className="text-slate-400 hover:text-rose-600 text-xs font-bold cursor-pointer"
                          >
                            {t('ತೆಗೆದುಹಾಕಿ', 'Remove')}
                          </button>
                        </div>
                      ) : (
                        <label className="flex items-center justify-center p-3 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 hover:border-indigo-500 bg-slate-50/40 dark:bg-slate-800/20 cursor-pointer transition-colors text-[11px] text-slate-500 gap-2">
                          <Upload className="w-4 h-4 text-slate-400" />
                          <span>{t('ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಲಗತ್ತಿಸಿ (ಗರಿಷ್ಠ 8 MB)', 'Attach screenshot proof (Max 8 MB)')}</span>
                          <input type="file" accept="image/*" onChange={handleScreenshotChange} className="hidden" />
                        </label>
                      )}
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 text-[10px] text-amber-800 dark:text-amber-300 space-y-1">
                    <div className="font-bold flex items-center gap-1 text-amber-900 dark:text-amber-200">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                      <span>{t('ಪ್ರಮುಖ ಸೂಚನೆ:', 'Important Notice:')}</span>
                    </div>
                    <p>• {t('ಬ್ಯಾಂಕ್ ದಾಖಲೆಗಳೊಂದಿಗೆ ಪರಿಶೀಲಿಸಿದ ನಂತರವೇ ಅಡ್ಮಿನ್ ಪಾವತಿಯನ್ನು ಅನುಮೋದಿಸುತ್ತಾರೆ.', 'Admin approves payment after verifying against bank records.')}</p>
                    <p>• {t('ಪ್ರಕ್ರಿಯೆ: ಪಾವತಿ ಬಾಕಿ → ಪಾವತಿ ಪರಿಶೀಲನೆ → ಕೆಲಸ ಆರಂಭ → ಪ್ರಿವ್ಯೂ → ಅನುಮೋದನೆ → ಅಂತಿಮ ವಿತರಣೆ.', 'Workflow: Pending Payment → Payment Verified → Work Started → Preview → Approved → Final Delivery.')}</p>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <Clock className="w-4 h-4 animate-spin" />
                        <span>{t('ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...', 'Submitting Details for Admin Verification...')}</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{t('ಪರಿಶೀಲನೆಗಾಗಿ ಪಾವತಿ ವಿವರ ಸಲ್ಲಿಸಿ', 'Submit Payment Details for Admin Verification')}</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="space-y-4 pt-1">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                    <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-indigo-600" />
                      <span>{t('ಭವಿಷ್ಯದ ಪೇಮೆಂಟ್ ಗೇಟ್‌ವೇ ಸಿದ್ಧತೆ', 'Pay Later Integration Ready')}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      {t(
                        'ಮೈಲಿಗಲ್ಲು ಪಾವತಿಯನ್ನು ನಂತರ ಪೂರ್ಣಗೊಳಿಸಲು ಈ ಆಯ್ಕೆಯು ವಿನಂತಿಯನ್ನು ದಾಖಲಿಸುತ್ತದೆ. ಅಡ್ಮಿನ್ ಅನುಮೋದನೆಯ ನಂತರ ಪಾವತಿ ವಿವರ ಲಭ್ಯವಿರುತ್ತದೆ.',
                        'Records milestone confirmation under Online Gateway (Pay Later) billing mode supported by Sandhya Enterprises.'
                      )}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handlePayLaterDirect}
                    disabled={submitting}
                    className="w-full py-3.5 px-4 rounded-2xl bg-slate-900 hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white font-bold text-xs shadow transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{t('ಮೈಲಿಗಲ್ಲು ಪಾವತಿ ದೃಢೀಕರಿಸಿ', 'Confirm Milestone Payment')}</span>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {showEnlargedQr && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-4">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl max-w-xs w-full text-center space-y-3 border border-slate-200 dark:border-slate-800">
            <h4 className="font-bold text-slate-900 dark:text-white">PhonePe UPI QR</h4>
            <div className="bg-white p-2 rounded-xl border">
              <img src={sandhyaPhonePeQr} alt="QR" className="w-full h-auto" />
            </div>
            <button
              onClick={() => setShowEnlargedQr(false)}
              className="w-full py-2 bg-indigo-600 text-white rounded-xl font-bold text-xs cursor-pointer"
            >
              {t('ಮುಚ್ಚಿ', 'Close')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
