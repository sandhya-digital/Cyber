import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  QrCode, 
  Copy, 
  Check, 
  Upload, 
  AlertCircle, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  Building2, 
  ExternalLink,
  MessageCircle,
  X,
  CreditCard
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { Order } from '../../types';
import sandhyaPhonePeQr from '../../assets/images/sandhya_phonepe_qr.png';
import { BrandLogo } from '../../components/common/BrandLogo';

interface PaymentPageProps {
  initialOrderId?: string;
  onNavigateToDashboard?: () => void;
  onOpenOrderModal?: () => void;
}

export const PaymentPage: React.FC<PaymentPageProps> = ({
  initialOrderId,
  onNavigateToDashboard,
}) => {
  const { user } = useAuth();
  const { orders, submitManualUpiPayment } = useData();
  const { t } = useLanguage();

  // Mode: Manual UPI vs Gateway Integration Ready
  const [activeTab, setActiveTab] = useState<'manual_upi' | 'gateway_ready'>('manual_upi');

  // Selected Order
  const [selectedOrderId, setSelectedOrderId] = useState<string>(initialOrderId || '');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Form Fields
  const [customerName, setCustomerName] = useState(user?.name || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '');
  const [orderNumberInput, setOrderNumberInput] = useState('');
  const [paymentType, setPaymentType] = useState<'advance' | 'balance'>('advance');
  const [customAmount, setCustomAmount] = useState<number>(1999);
  const [selectedUpiId, setSelectedUpiId] = useState<'sandhya@ybl' | 'sandhya@ibl'>('sandhya@ybl');
  const [utrNumber, setUtrNumber] = useState('');
  
  // Screenshot Upload State
  const [screenshotData, setScreenshotData] = useState<string | null>(null);
  const [screenshotName, setScreenshotName] = useState<string | null>(null);
  const [screenshotSize, setScreenshotSize] = useState<string | null>(null);

  // UI state
  const [copiedUpi, setCopiedUpi] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<any | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showQrModal, setShowQrModal] = useState(false);

  // Auto-select initial order if available
  useEffect(() => {
    if (orders.length > 0) {
      const match = initialOrderId 
        ? orders.find((o) => o.id === initialOrderId || o.orderNumber === initialOrderId)
        : orders.find((o) => o.status === 'pending_advance' || o.status === 'pending_verification') || orders[0];
      
      if (match) {
        setSelectedOrderId(match.id);
        setSelectedOrder(match);
        setOrderNumberInput(match.orderNumber);
        setCustomerName(match.customerName || user?.name || '');
        setCustomerEmail(match.customerEmail || user?.email || '');
        setCustomerPhone(match.customerPhone || user?.phone || '');
        setPaymentType(match.status === 'pending_balance' ? 'balance' : 'advance');
        setCustomAmount(match.status === 'pending_balance' ? match.remainingAmount : match.advanceAmount);
      }
    }
  }, [orders, initialOrderId, user]);

  const handleOrderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const ordId = e.target.value;
    setSelectedOrderId(ordId);
    const ord = orders.find((o) => o.id === ordId);
    if (ord) {
      setSelectedOrder(ord);
      setOrderNumberInput(ord.orderNumber);
      setCustomerName(ord.customerName || customerName);
      setCustomerEmail(ord.customerEmail || customerEmail);
      setCustomerPhone(ord.customerPhone || customerPhone);
      const isBal = ord.status === 'pending_balance';
      setPaymentType(isBal ? 'balance' : 'advance');
      setCustomAmount(isBal ? ord.remainingAmount : ord.advanceAmount);
    }
  };

  const handleCopyUpi = (upiId: string) => {
    navigator.clipboard.writeText(upiId);
    setCopiedUpi(upiId);
    setTimeout(() => setCopiedUpi(null), 2500);
  };

  const handleScreenshotChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 8 * 1024 * 1024) {
      setErrorMessage(
        t(
          'ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಫೈಲ್ 8 MB ಗಿಂತ ಹೆಚ್ಚಿದೆ. ದಯವಿಟ್ಟು ಚಿಕ್ಕ ಗಾತ್ರದ ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
          'Screenshot file exceeds 8 MB. Please compress or select a smaller image.'
        )
      );
      return;
    }

    setScreenshotName(file.name);
    setScreenshotSize(`${(file.size / (1024 * 1024)).toFixed(2)} MB`);

    const reader = new FileReader();
    reader.onload = (event) => {
      setScreenshotData(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveScreenshot = () => {
    setScreenshotData(null);
    setScreenshotName(null);
    setScreenshotSize(null);
  };

  const handleSubmitPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const cleanUtr = utrNumber.trim();
    if (!cleanUtr) {
      setErrorMessage(
        t('ದಯವಿಟ್ಟು 12-ಅಂಕಿಯ UPI UTR / ವಹಿವಾಟು ID ನಮೂದಿಸಿ.', 'Please enter the 12-digit UPI UTR / Transaction ID.')
      );
      return;
    }

    if (cleanUtr.length < 8) {
      setErrorMessage(
        t(
          'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ ವಹಿವಾಟು ID / UTR ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ (ಸಾಮಾನ್ಯವಾಗಿ 12 ಅಂಕಿಗಳು).',
          'Please enter a valid Transaction ID / UTR Number (typically 12 digits for UPI).'
        )
      );
      return;
    }

    if (!customerName.trim() || !customerPhone.trim()) {
      setErrorMessage(
        t(
          'ಪಾವತಿ ಹೊಂದಾಣಿಕೆಗಾಗಿ ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
          'Please provide your name and phone number for payment matching.'
        )
      );
      return;
    }

    const effectiveOrderId = selectedOrder?.id || selectedOrderId || orderNumberInput.trim() || 'ord-general';

    setIsSubmitting(true);
    try {
      const response = await submitManualUpiPayment({
        orderId: effectiveOrderId,
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim(),
        customerPhone: customerPhone.trim(),
        utrNumber: cleanUtr,
        amount: customAmount,
        paymentType,
        upiIdUsed: selectedUpiId,
        screenshotUrl: screenshotData || undefined,
        screenshotName: screenshotName || undefined,
      });

      setSubmissionSuccess({
        utrNumber: cleanUtr,
        orderNumber: selectedOrder?.orderNumber || orderNumberInput || 'SNV-NEW',
        amount: customAmount,
        customerName,
        payment: response.payment,
      });
    } catch (err: any) {
      setErrorMessage(
        err.message ||
          t(
            'ಪಾವತಿ ವಿವರಗಳನ್ನು ಸಲ್ಲಿಸಲು ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ನೆಟ್‌ವರ್ಕ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
            'Failed to submit payment details. Please check the network and try again.'
          )
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Top Banner */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="flex justify-center mb-3">
          <BrandLogo size="lg" />
        </div>
        <div className="inline-flex items-center gap-2 text-indigo-600 dark:text-cyan-400 text-xs font-bold tracking-wide mb-3">
          <ShieldCheck className="w-4 h-4" />
          <span>{t('ಅಧಿಕೃತ ಮ್ಯಾನುಯಲ್ UPI ಪಾವತಿ ಮತ್ತು ಪರಿಶೀಲನೆ', 'Official Manual UPI Settlement & Escrow Verification')}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {t('ನಿಮ್ಮ ಪ್ರಾಜೆಕ್ಟ್ ಪ್ರಾರಂಭಿಸಲು ಮುಂಗಡ ಪಾವತಿಸಿ', 'Pay Advance to Start Your Project')}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
          {t(
            'ಭಾರತೀಯ ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು, MSMEಗಳು ಮತ್ತು ವೃತ್ತಿಪರರಿಗೆ ವೇಗದ, ನೇರ UPI ಪಾವತಿ. ನಮ್ಮ ಅಧಿಕೃತ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಅಥವಾ ಪರಿಶೀಲಿಸಿದ UPI ID ಕಾಪಿ ಮಾಡಿ. ಕೆಲಸ ಪ್ರಾರಂಭವಾಗುವ ಮೊದಲು ಪ್ರತಿ ಪಾವತಿಯನ್ನು ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಅಡ್ಮಿನ್ ತಂಡವು ಪರಿಶೀಲಿಸುತ್ತದೆ.',
            'Fast, direct UPI payment for Indian startups, MSMEs, and professionals. Scan our official QR code or copy a verified UPI ID. Every payment is reviewed and verified by the Sandhya Enterprises Admin team before work commences.'
          )}
        </p>
      </div>

      {/* Gateway Architecture Switcher */}
      <div className="max-w-xl mx-auto mb-10 flex p-1 rounded-2xl bg-slate-200 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700/60">
        <button
          type="button"
          onClick={() => setActiveTab('manual_upi')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'manual_upi'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <QrCode className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <span>{t('ಮ್ಯಾನುಯಲ್ UPI ವರ್ಗಾವಣೆ (ಸಕ್ರಿಯ)', 'Manual UPI Transfer (Active)')}</span>
          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
            {t('0% ಶುಲ್ಕ', '0% Fee')}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('gateway_ready')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === 'gateway_ready'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <CreditCard className="w-4 h-4 text-slate-500" />
          <span>{t('ಸ್ವಯಂಚಾಲಿತ ಗೇಟ್‌ವೇ', 'Automated Gateway')}</span>
          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
            {t('ಮುಂದೆ ಲಭ್ಯ', 'Pay Later Ready')}
          </span>
        </button>
      </div>

      {/* 4-Step Visual Governance Workflow */}
      <div className="mb-12 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 text-center">
          {t('ಪಾವತಿ ಮತ್ತು ಪ್ರಾಜೆಕ್ಟ್ ಆರಂಭಿಕ ಪ್ರಕ್ರಿಯೆ', 'Payment & Project Initiation Workflow')}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
          
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 relative">
            <div className="w-7 h-7 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-xs mb-3 shadow">
              1
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-xs">
              {t('ಗ್ರಾಹಕರು UPI ಮೂಲಕ ಪಾವತಿಸುತ್ತಾರೆ', 'Customer Pays via UPI')}
            </h4>
            <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
              {t('ಅಧಿಕೃತ PhonePe/HDFC QR ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಅಥವಾ ನೇರವಾಗಿ ', 'Scan official PhonePe/HDFC QR or pay directly to ')}
              <code className="font-mono text-indigo-600 dark:text-indigo-400 font-bold">sandhya@ybl</code>
              {t(' ಗೆ ಪಾವತಿಸಿ.', '.')}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 relative">
            <div className="w-7 h-7 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center text-xs mb-3 shadow">
              2
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-xs">
              {t('UTR ರೆಫರೆನ್ಸ್ ಸಲ್ಲಿಸಿ', 'Submit UTR Reference')}
            </h4>
            <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
              {t(
                '12-ಅಂಕಿಯ ಬ್ಯಾಂಕ್ UTR / ವಹಿವಾಟು ID ಮತ್ತು ಐಚ್ಛಿಕ ಪಾವತಿ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ನಮೂದಿಸಿ. ಸ್ಥಿತಿ: ಪರಿಶೀಲನೆ ಬಾಕಿ.',
                'Enter 12-digit bank UTR / Transaction ID and optional payment screenshot. Status: Pending Verification.'
              )}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 relative">
            <div className="w-7 h-7 rounded-full bg-amber-600 text-white font-bold flex items-center justify-center text-xs mb-3 shadow">
              3
            </div>
            <h4 className="font-bold text-amber-900 dark:text-amber-200 text-xs">
              {t('ಅಡ್ಮಿನ್ ಬ್ಯಾಂಕ್ ಪರಿಶೀಲನೆ', 'Admin Bank Verification')}
            </h4>
            <p className="text-[11px] text-amber-700 dark:text-amber-300 mt-1 leading-relaxed">
              {t(
                'ಅಡ್ಮಿನ್ ಲೈವ್ ಬ್ಯಾಂಕ್ ಖಾತೆಯೊಂದಿಗೆ ವಹಿವಾಟನ್ನು ಪರಿಶೀಲಿಸುತ್ತಾರೆ. ಕೇವಲ ಅಡ್ಮಿನ್ ಮಾತ್ರ ಪಾವತಿಯನ್ನು ದೃಢೀಕರಿಸಬಹುದು.',
                'Admin verifies transaction against live bank ledger. Only Admin can confirm payments.'
              )}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 relative">
            <div className="w-7 h-7 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-xs mb-3 shadow">
              4
            </div>
            <h4 className="font-bold text-emerald-900 dark:text-emerald-200 text-xs">
              {t('ಪಾವತಿ ದೃಢೀಕೃತ · ಕೆಲಸ ಪ್ರಾರಂಭ', 'Payment Confirmed · Work Started')}
            </h4>
            <p className="text-[11px] text-emerald-700 dark:text-emerald-300 mt-1 leading-relaxed">
              {t(
                'ಕೆಲಸ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ, ನಮ್ಮ ತಂಡ ಅಡ್ಮಿನ್ ಪರಿಶೀಲನೆಗಾಗಿ ಆರಂಭಿಕ ಡ್ರಾಫ್ಟ್ ಸಿದ್ಧಪಡಿಸುತ್ತದೆ ಮತ್ತು ನಿಮಗೆ ರಸೀದಿ ಸಿಗುತ್ತದೆ.',
                'Sprint unlocks, our studio prepares your initial draft for Admin QA, and you receive a receipt invoice.'
              )}
            </p>
          </div>

        </div>
      </div>

      {/* Main Payment Container */}
      {activeTab === 'gateway_ready' ? (
        <div className="max-w-2xl mx-auto p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-4 shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-amber-100 dark:bg-amber-950/70 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto">
            <CreditCard className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
            {t('ಸ್ವಯಂಚಾಲಿತ ಪಾವತಿ ಗೇಟ್‌ವೇ ಸಿದ್ಧವಾಗಿದೆ', 'Automated Payment Gateway Integration Ready')}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-lg mx-auto leading-relaxed">
            {t(
              'Razorpay ಮತ್ತು Cashfree ಸ್ವಯಂಚಾಲಿತ ಚೆಕ್‌ಔಟ್ ಬ್ಯಾಕ್‌ಎಂಡ್‌ನಲ್ಲಿ ಸಿದ್ಧವಾಗಿದೆ. ಪ್ರಸ್ತುತ ಹಂತದಲ್ಲಿ, ಗ್ರಾಹಕರಿಗೆ ಯಾವುದೇ ಹೆಚ್ಚುವರಿ ಶುಲ್ಕ ತಪ್ಪಿಸಲು ಎಲ್ಲಾ ಪಾವತಿಗಳನ್ನು ನೇರ ಅಡ್ಮಿನ್ ಬ್ಯಾಂಕ್ ದೃಢೀಕರಣದೊಂದಿಗೆ 0% ಶುಲ್ಕದ ಮ್ಯಾನುಯಲ್ UPI ವ್ಯವಸ್ಥೆಯ ಮೂಲಕ ನಿರ್ವಹಿಸಲಾಗುತ್ತದೆ.',
              'Razorpay and Cashfree automated checkout routes are pre-architected in the backend. For our current launch phase, all client transactions are routed through our 0% fee Manual UPI System with direct Admin bank confirmation to eliminate customer transaction surcharges.'
            )}
          </p>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 max-w-md mx-auto space-y-1 text-left font-mono">
            <div>✓ {t('Razorpay ಸ್ಟ್ಯಾಂಡರ್ಡ್ ವೆಬ್‌ಹುಕ್: ಸಿದ್ಧ', 'Razorpay Standard Webhook: Enabled')}</div>
            <div>✓ {t('Cashfree PG ಪರಿಶೀಲನೆ: ಸಿದ್ಧ', 'Cashfree PG Verification: Architecture Ready')}</div>
            <div>✓ {t('UPI QR ಮತ್ತು ID ಪಾವತಿ: ಸಕ್ರಿಯ (ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ)', 'UPI QR & Intent Fallback: Active (Recommended)')}</div>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab('manual_upi')}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
          >
            <span>{t('ಮ್ಯಾನುಯಲ್ UPI ಪಾವತಿಯೊಂದಿಗೆ ಮುಂದುವರಿಯಿರಿ', 'Proceed with Manual UPI Transfer')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: UPI Details & QR Scanner Card */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* QR Card */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <QrCode className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <span>{t('ಪಾವತಿಸಲು QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ', 'Scan QR Code to Pay')}</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {t('PhonePe, Google Pay, Paytm, BHIM ಮತ್ತು ಎಲ್ಲಾ UPI ಆ್ಯಪ್‌ಗಳಲ್ಲಿ ಸ್ವೀಕರಿಸಲಾಗುತ್ತದೆ', 'Accepted across PhonePe, Google Pay, Paytm, BHIM & all UPI apps')}
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300 uppercase">
                  PhonePe UPI
                </span>
              </div>

              {/* QR Code Container */}
              <div className="relative mx-auto max-w-[280px] p-4 bg-white rounded-2xl border-2 border-indigo-100 dark:border-slate-700 shadow-md group">
                <img
                  src={sandhyaPhonePeQr}
                  alt={t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ PhonePe UPI QR ಕೋಡ್', 'Sandhya Enterprises PhonePe UPI QR Code')}
                  className="w-full h-auto object-contain rounded-xl cursor-pointer hover:scale-[1.02] transition-transform"
                  onClick={() => setShowQrModal(true)}
                />
                <button
                  type="button"
                  onClick={() => setShowQrModal(true)}
                  className="absolute bottom-6 right-6 px-3 py-1.5 rounded-lg bg-slate-900/90 text-white text-[10px] font-semibold flex items-center gap-1 shadow hover:bg-slate-900 transition-all cursor-pointer"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>{t('ದೊಡ್ಡದಾಗಿ ನೋಡಿ', 'Enlarge')}</span>
                </button>
              </div>

              <div className="text-center">
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {t('ಖಾತೆಯ ಹೆಸರು:', 'Account Name:')} <span className="text-indigo-600 dark:text-indigo-400">SHYAM R / Sandhya Enterprises</span>
                </div>
                <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                  {t('ಬ್ಯಾಂಕ್: HDFC Bank · PhonePe Business ಪರಿಶೀಲಿತ', 'Merchant Bank: HDFC Bank · PhonePe Business Verified')}
                </div>
              </div>

              {/* Official UPI IDs */}
              <div className="space-y-2.5 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t('ಅಥವಾ ನೇರವಾಗಿ UPI IDಗಳಿಗೆ ಪಾವತಿಸಿ:', 'Or Pay Directly to UPI IDs:')}
                </div>

                {/* UPI ID 1: sandhya@ybl */}
                <div 
                  onClick={() => setSelectedUpiId('sandhya@ybl')}
                  className={`p-3 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                    selectedUpiId === 'sandhya@ybl'
                      ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 shadow-sm'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 font-bold flex items-center justify-center text-xs">
                      YBL
                    </div>
                    <div>
                      <div className="font-mono font-bold text-sm text-slate-900 dark:text-white">
                        sandhya@ybl
                      </div>
                      <div className="text-[10px] text-slate-400">{t('PhonePe / ಯೆಸ್ ಬ್ಯಾಂಕ್ ಹ್ಯಾಂಡಲ್', 'PhonePe / Yes Bank Handle')}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopyUpi('sandhya@ybl');
                    }}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-900 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                    title={t('UPI ID ಕಾಪಿ ಮಾಡಿ', 'Copy UPI ID')}
                  >
                    {copiedUpi === 'sandhya@ybl' ? (
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* UPI ID 2: sandhya@ibl */}
                <div 
                  onClick={() => setSelectedUpiId('sandhya@ibl')}
                  className={`p-3 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                    selectedUpiId === 'sandhya@ibl'
                      ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 shadow-sm'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-orange-100 dark:bg-orange-950 text-orange-600 dark:text-orange-400 font-bold flex items-center justify-center text-xs">
                      IBL
                    </div>
                    <div>
                      <div className="font-mono font-bold text-sm text-slate-900 dark:text-white">
                        sandhya@ibl
                      </div>
                      <div className="text-[10px] text-slate-400">{t('ICICI ಬ್ಯಾಂಕ್ ಹ್ಯಾಂಡಲ್', 'ICICI Bank Handle')}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopyUpi('sandhya@ibl');
                    }}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-900 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                    title={t('UPI ID ಕಾಪಿ ಮಾಡಿ', 'Copy UPI ID')}
                  >
                    {copiedUpi === 'sandhya@ibl' ? (
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {copiedUpi && (
                  <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-[11px] font-semibold text-center animate-fade-in flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{t('UPI ID ಕಾಪಿ ಮಾಡಲಾಗಿದೆ! ನಿಮ್ಮ UPI ಆ್ಯಪ್ ತೆರೆದು ಪಾವತಿಸಿ.', 'UPI ID copied! Open your UPI app and paste to pay.')}</span>
                  </div>
                )}
              </div>

            </div>

            {/* Crucial Security Rules & Disclaimers Box */}
            <div className="p-5 rounded-3xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 space-y-3 text-xs text-amber-900 dark:text-amber-200">
              <div className="flex items-center gap-2 font-bold text-amber-800 dark:text-amber-300">
                <AlertCircle className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>{t('ಪ್ರಮುಖ ಪಾವತಿ ನಿಯಮಗಳು ಮತ್ತು ಸೂಚನೆಗಳು:', 'Important Payment Disclaimers & Rules:')}</span>
              </div>
              
              <ul className="space-y-2 text-[11px] list-disc list-inside text-amber-800 dark:text-amber-300 leading-relaxed">
                <li>
                  {t(
                    'ಪಾವತಿ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಕೇವಲ ಪೂರಕ ಪುರಾವೆಯಾಗಿದೆ, ಅದು ಸ್ವಯಂಚಾಲಿತ ಪಾವತಿ ದೃಢೀಕರಣವಲ್ಲ.',
                    'Payment screenshot is only supporting proof, not automatic payment confirmation.'
                  )}
                </li>
                <li>
                  {t(
                    'ನಮ್ಮ HDFC ಬ್ಯಾಂಕ್ / PhonePe ವಹಿವಾಟು ಪಟ್ಟಿಯೊಂದಿಗೆ UTR ಪರಿಶೀಲಿಸಿದ ನಂತರ ಕೇವಲ ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಅಡ್ಮಿನ್ ಮಾತ್ರ ಪಾವತಿಯನ್ನು ಅನುಮೋದಿಸಬಹುದು.',
                    'Only Sandhya Enterprises Admin can approve payments after reconciling transaction UTRs against our HDFC Bank / PhonePe merchant statement.'
                  )}
                </li>
                <li>
                  {t(
                    'ಅಡ್ಮಿನ್ ಪಾವತಿ ದೃಢೀಕರಿಸಿದ ತಕ್ಷಣ, ಪ್ರಾಜೆಕ್ಟ್ ಸ್ಥಿತಿ "ಪರಿಶೀಲನೆ ಬಾಕಿ" ಯಿಂದ "ಕೆಲಸ ಪ್ರಾರಂಭವಾಗಿದೆ" ಹಂತಕ್ಕೆ ಬದಲಾಗುತ್ತದೆ.',
                    'Once Admin confirms payment, project status immediately moves from Pending Verification to Work Started.'
                  )}
                </li>
                <li>
                  {t('ತ್ವರಿತ ಆರಂಭಕ್ಕಾಗಿ ನಮ್ಮ ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ: ', 'Need urgent sprint kickoff? Contact our operations desk at ')}
                  <a href="tel:+918073407706" className="font-bold underline">+91 8073407706</a>.
                </li>
              </ul>
            </div>

          </div>

          {/* RIGHT COLUMN: Customer Payment Form */}
          <div className="lg:col-span-7">
            
            {submissionSuccess ? (
              <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800 shadow-sm space-y-6 text-center animate-fade-in">
                <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-inner">
                  <Clock className="w-8 h-8" />
                </div>
                
                <div>
                  <span className="text-xs font-bold text-amber-700 dark:text-amber-300 uppercase tracking-wider">
                    {t('ಸ್ಥಿತಿ: ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ', 'Status: Pending Verification')}
                  </span>
                  <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-3">
                    {t('ಪಾವತಿ ವಿವರಗಳನ್ನು ಸಲ್ಲಿಸಲಾಗಿದೆ!', 'Payment Details Submitted!')}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-md mx-auto leading-relaxed">
                    {t('ಧನ್ಯವಾದಗಳು, ', 'Thank you, ')}
                    <strong>{submissionSuccess.customerName}</strong>.{' '}
                    {t('ಆರ್ಡರ್ ', 'Your payment submission for Order ')}
                    <strong>#{submissionSuccess.orderNumber}</strong>{' '}
                    {t('ಗಾಗಿ ನಿಮ್ಮ ಪಾವತಿ ವಿವರಗಳು ಅಡ್ಮಿನ್ ಪರಿಶೀಲನಾ ವಿಭಾಗಕ್ಕೆ ತಲುಪಿವೆ.', 'has been logged into the Admin Verification Desk.')}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-left max-w-md mx-auto space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500">{t('ವಹಿವಾಟು ID / UTR:', 'Transaction ID / UTR:')}</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">{submissionSuccess.utrNumber}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500">{t('ಸಲ್ಲಿಸಿದ ಮೊತ್ತ:', 'Amount Submitted:')}</span>
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">₹{submissionSuccess.amount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500">{t('ಪರಿಶೀಲನಾ ಹಂತ:', 'Verification Gate:')}</span>
                    <span className="text-amber-700 dark:text-amber-300 font-semibold">{t('ಅಡ್ಮಿನ್ ಬ್ಯಾಂಕ್ ಪರಿಶೀಲನೆ', 'Admin Bank Reconciliation')}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500">{t('ಅಂದಾಜು ಸಮಯ:', 'Estimated SLA:')}</span>
                    <span className="text-slate-700 dark:text-slate-300">{t('15–30 ನಿಮಿಷಗಳಲ್ಲಿ', 'Within 15–30 minutes')}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  {onNavigateToDashboard && (
                    <button
                      type="button"
                      onClick={onNavigateToDashboard}
                      className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow transition-all cursor-pointer"
                    >
                      {t('ಗ್ರಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ನೋಡಿ', 'View in Customer Dashboard')}
                    </button>
                  )}
                  <a
                    href={`https://wa.me/918073407706?text=${encodeURIComponent(
                      `Hi Sandhya Enterprises Admin, I have submitted UPI payment for Order #${submissionSuccess.orderNumber} (UTR: ${submissionSuccess.utrNumber}, Amount: ₹${submissionSuccess.amount}). Please verify to start work.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t('ತ್ವರಿತ WhatsApp ದೃಢೀಕರಣ', 'Instant WhatsApp Confirmation')}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmissionSuccess(null);
                      setUtrNumber('');
                      setScreenshotData(null);
                    }}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs transition-colors cursor-pointer"
                  >
                    {t('ಮತ್ತೊಂದು ಪಾವತಿ ಸಲ್ಲಿಸಿ', 'Submit Another Payment')}
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    <span>{t('ಗ್ರಾಹಕರ ಪಾವತಿ ಸಲ್ಲಿಕೆ ಫಾರ್ಮ್', 'Customer Payment Submission Form')}</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {t(
                      'ನಿಮ್ಮ UPI ಪಾವತಿ ಪೂರ್ಣಗೊಂಡ ನಂತರ ಕೆಳಗಿನ ಫಾರ್ಮ್ ಭರ್ತಿ ಮಾಡಿ. ಕೆಲಸ ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು ಅಡ್ಮಿನ್ ವಹಿವಾಟನ್ನು ದೃಢೀಕರಿಸುತ್ತಾರೆ.',
                      'Fill the form below after completing your UPI transfer. Admin will confirm the transaction before work starts.'
                    )}
                  </p>
                </div>

                {errorMessage && (
                  <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-300 text-xs flex items-start gap-2.5 animate-shake">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <form onSubmit={handleSubmitPayment} className="space-y-4 text-xs">
                  
                  {/* Order Selector / Order ID */}
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      {t('ಪ್ರಾಜೆಕ್ಟ್ ಆರ್ಡರ್ ಆಯ್ಕೆಮಾಡಿ (ಅಥವಾ ಆರ್ಡರ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ)', 'Select Project Order (or Enter Order #)')}
                    </label>
                    {orders.length > 0 ? (
                      <div className="space-y-2">
                        <select
                          value={selectedOrderId}
                          onChange={handleOrderChange}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500"
                        >
                          {orders.map((ord) => (
                            <option key={ord.id} value={ord.id}>
                              #{ord.orderNumber} — {ord.serviceTitle} ({ord.customerName}) — {t('ಸ್ಥಿತಿ:', 'Status:')} {ord.status.replace(/_/g, ' ')}
                            </option>
                          ))}
                        </select>
                      </div>
                    ) : (
                      <input
                        type="text"
                        required
                        placeholder={t('ಉದಾ. SNV-2026-1042', 'e.g. SNV-2026-1042')}
                        value={orderNumberInput}
                        onChange={(e) => setOrderNumberInput(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                      />
                    )}
                  </div>

                  {/* Customer Contact Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        {t('ಗ್ರಾಹಕರ ಹೆಸರು *', 'Customer Name *')}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={t('ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು', 'Your full name')}
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        {t('ಇಮೇಲ್ ವಿಳಾಸ *', 'Email Address *')}
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="name@example.com"
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        {t('ಫೋನ್ ಸಂಖ್ಯೆ *', 'Phone Number *')}
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98XXXXXXXX"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                      />
                    </div>
                  </div>

                  {/* Payment Milestone & Amount */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                    <div>
                      <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        {t('ಪಾವತಿ ಹಂತದ ಪ್ರಕಾರ', 'Milestone Payment Type')}
                      </label>
                      <select
                        value={paymentType}
                        onChange={(e) => {
                          const val = e.target.value as 'advance' | 'balance';
                          setPaymentType(val);
                          if (selectedOrder) {
                            setCustomAmount(val === 'advance' ? selectedOrder.advanceAmount : selectedOrder.remainingAmount);
                          }
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-medium"
                      >
                        <option value="advance">{t('ಮುಂಗಡ ಪಾವತಿ (ಪ್ರಾಜೆಕ್ಟ್ ಪ್ರಾರಂಭಿಸಲು)', 'Advance Payment (To Start Project)')}</option>
                        <option value="balance">{t('ಬಾಕಿ ಮೊತ್ತ (ಅಂತಿಮ ಫೈಲ್ ಬಿಡುಗಡೆಗೆ)', 'Remaining Balance (Final Delivery Release)')}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        {t('ಪಾವತಿಸಿದ ಮೊತ್ತ (₹ INR)', 'Amount Paid (₹ INR)')}
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-slate-400 font-mono">₹</span>
                        <input
                          type="number"
                          required
                          value={customAmount}
                          onChange={(e) => setCustomAmount(Number(e.target.value))}
                          className="w-full pl-7 pr-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono font-bold"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Transaction ID / UTR Number (Crucial Field) */}
                  <div className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/60 space-y-1.5">
                    <label className="block font-bold text-indigo-950 dark:text-indigo-200">
                      {t('ವಹಿವಾಟು ID / UTR ಸಂಖ್ಯೆ *', 'Transaction ID / UTR Number *')}
                    </label>
                    <p className="text-[11px] text-indigo-700 dark:text-indigo-300">
                      {t(
                        'ನಿಮ್ಮ UPI ಆ್ಯಪ್ ಪಾವತಿ ರಸೀದಿಯಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ (ಉದಾ. PhonePe Transaction ID, Google Pay UPI Ref ID, ಅಥವಾ 12-ಅಂಕಿಯ UTR).',
                        'Found in your UPI app payment receipt (e.g. PhonePe Transaction ID, Google Pay UPI Ref ID, or 12-digit UTR).'
                      )}
                    </p>
                    <input
                      type="text"
                      required
                      placeholder={t('ಉದಾ. 431089241852 ಅಥವಾ T2411031942001', 'e.g. 431089241852 or T2411031942001')}
                      value={utrNumber}
                      onChange={(e) => setUtrNumber(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-indigo-300 dark:border-indigo-700 text-slate-900 dark:text-white font-mono font-bold text-sm focus:ring-2 focus:ring-indigo-500"
                    />
                    <div className="text-[10px] text-slate-400 font-mono">
                      {t('ಪಾವತಿಸಿದ UPI ID:', 'Target UPI ID paid to:')}{' '}
                      <span className="font-bold text-indigo-600 dark:text-indigo-400">{selectedUpiId}</span>
                    </div>
                  </div>

                  {/* Optional Payment Screenshot Upload */}
                  <div className="space-y-1.5">
                    <label className="block font-semibold text-slate-700 dark:text-slate-300">
                      {t('ಪಾವತಿ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ (ಐಚ್ಛಿಕ ಪೂರಕ ಪುರಾವೆ)', 'Upload Payment Screenshot (Optional Supporting Proof)')}
                    </label>
                    
                    {screenshotData ? (
                      <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <img
                            src={screenshotData}
                            alt={t('ಪಾವತಿ ಸ್ಕ್ರೀನ್‌ಶಾಟ್', 'Payment screenshot preview')}
                            className="w-12 h-12 object-cover rounded-xl border border-slate-300 dark:border-slate-600"
                          />
                          <div>
                            <div className="font-medium text-slate-900 dark:text-white truncate max-w-xs">
                              {screenshotName}
                            </div>
                            <div className="text-[10px] text-slate-400 font-mono">{screenshotSize}</div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={handleRemoveScreenshot}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                          title={t('ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆದುಹಾಕಿ', 'Remove screenshot')}
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <label className="flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-indigo-500 bg-slate-50/50 dark:bg-slate-800/30 cursor-pointer transition-colors">
                        <Upload className="w-5 h-5 text-slate-400 mb-1" />
                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                          {t('ಪಾವತಿ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ (JPG / PNG)', 'Click to upload payment screenshot (JPG / PNG)')}
                        </span>
                        <span className="text-[10px] text-slate-400 mt-0.5">
                          {t('ಗರಿಷ್ಠ 8 MB · ಅಡ್ಮಿನ್ ಬ್ಯಾಂಕ್ ಪರಿಶೀಲನೆಗೆ ಪೂರಕ ಪುರಾವೆ', 'Max 8 MB · Supporting proof for Admin bank verification')}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleScreenshotChange}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <Clock className="w-4 h-4 animate-spin" />
                          <span>{t('ಅಡ್ಮಿನ್ ಪರಿಶೀಲನೆಗಾಗಿ ವಿವರಗಳನ್ನು ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...', 'Submitting Details for Admin Verification...')}</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{t('ಅಡ್ಮಿನ್ ಪರಿಶೀಲನೆಗಾಗಿ ಪಾವತಿ ವಿವರ ಸಲ್ಲಿಸಿ', 'Submit Payment Details for Admin Verification')}</span>
                        </>
                      )}
                    </button>
                    <p className="text-[11px] text-slate-400 text-center mt-2">
                      {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಕಾರ್ಯಾಚರಣೆ ವಿಭಾಗ · ಸಹಾಯವಾಣಿ: +91 8073407706', 'Sandhya Enterprises Operations Desk · Helpline: +91 8073407706')}
                    </p>
                  </div>

                </form>

              </div>
            )}

          </div>

        </div>
      )}

      {/* Enlarged QR Code Modal */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-fade-in">
          <div className="relative max-w-sm w-full bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <button
              type="button"
              onClick={() => setShowQrModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="text-center">
              <h4 className="font-bold text-base text-slate-900 dark:text-white">
                {t('PhonePe UPI QR ಕೋಡ್', 'PhonePe UPI QR Code')}
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                {t('PhonePe, Google Pay, Paytm ಅಥವಾ BHIM ಮೂಲಕ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ', 'Scan using PhonePe, Google Pay, Paytm, or BHIM')}
              </p>
            </div>
            <div className="bg-white p-3 rounded-2xl border shadow-inner">
              <img
                src={sandhyaPhonePeQr}
                alt={t('ದೊಡ್ಡ QR ಕೋಡ್', 'Enlarged QR Code')}
                className="w-full h-auto object-contain rounded-xl"
              />
            </div>
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => handleCopyUpi('sandhya@ybl')}
                className="py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5 hover:bg-indigo-50 dark:hover:bg-indigo-950 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{t('sandhya@ybl ಕಾಪಿ ಮಾಡಿ', 'Copy sandhya@ybl')}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowQrModal(false)}
                className="py-2 px-4 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 cursor-pointer"
              >
                {t('ಮುಗಿದಿದೆ', 'Done')}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
