import React, { useState, useEffect } from 'react';
import { 
  Package, 
  Clock, 
  CheckCircle2, 
  Download, 
  Upload, 
  CreditCard, 
  FileText, 
  MessageSquare, 
  Plus, 
  AlertCircle, 
  Phone, 
  ShieldCheck,
  Send,
  Sparkles,
  Lock,
  Star,
  User as UserIcon,
  Bell,
  MailCheck
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { Order, Invoice, Payment, Review } from '../../types';
import { api } from '../../services/api';
import { WatermarkOverlay } from '../../components/common/WatermarkOverlay';
import { ProjectTimeline } from '../../components/common/ProjectTimeline';
import { CyberServicesSection } from '../../components/customer/CyberServicesSection';
import { BrandLogo } from '../../components/common/BrandLogo';
import { resolveAssetPath } from '../../utils/assets';
import {
  GOOGLE_REVIEW_LINK,
  GOOGLE_BUSINESS_PROFILE_LINK,
  OFFICIAL_TAGLINE_KN,
  OFFICIAL_TAGLINE_EN,
} from '../../data/googlePostsData';

type CustomerDashboardTab =
  | 'cyber-services'
  | 'orders'
  | 'notifications'
  | 'invoices'
  | 'payments'
  | 'reviews'
  | 'support'
  | 'profile';

interface CustomerDashboardProps {
  onOpenOrderWizard: () => void;
  onOpenPaymentModal: (order: Order, type: 'advance' | 'balance') => void;
  onOpenInvoiceModal: (invoice: Invoice) => void;
  onOpenAuthModal?: (mode?: 'login' | 'register') => void;
  requestedTab?: CustomerDashboardTab | null;
  onRequestedTabHandled?: () => void;
}

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({
  onOpenOrderWizard,
  onOpenPaymentModal,
  onOpenInvoiceModal,
  onOpenAuthModal,
  requestedTab,
  onRequestedTabHandled,
}) => {
  const { user, verifyEmail, updateProfile } = useAuth();
  const { t } = useLanguage();
  const {
    orders,
    invoices,
    tickets,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    uploadOrderFile,
    createTicket,
    sendTicketMessage,
    customerApprovePreview,
    requestRevision,
  } = useData();

  const [activeTab, setActiveTab] = useState<CustomerDashboardTab>('cyber-services');

  useEffect(() => {
    if (requestedTab) {
      setActiveTab(requestedTab);
      onRequestedTabHandled?.();
    }
  }, [requestedTab, onRequestedTabHandled]);
  const [orderHistoryFilter, setOrderHistoryFilter] = useState<'all' | 'cyber' | 'digital'>('all');
  const [profileName, setProfileName] = useState(user?.name || '');
  const [profilePhone, setProfilePhone] = useState(user?.phone || '');
  const [profileCompany, setProfileCompany] = useState(user?.company || '');
  const [notifEmailUpdates, setNotifEmailUpdates] = useState(true);
  const [notifWhatsappUpdates, setNotifWhatsappUpdates] = useState(true);
  const [profileSavedNotice, setProfileSavedNotice] = useState<string | null>(null);
  const [selectedOrderId, setSelectedOrderId] = useState<string>(orders[0]?.id || '');
  const [showRevisionBox, setShowRevisionBox] = useState(false);
  const [revisionFeedback, setRevisionFeedback] = useState('');
  const [submittingRevision, setSubmittingRevision] = useState(false);
  const [approvingPreview, setApprovingPreview] = useState(false);
  const [rightClickWarning, setRightClickWarning] = useState(false);
  const [workflowNotice, setWorkflowNotice] = useState<string | null>(null);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketCategory, setTicketCategory] = useState('Online Assistance');
  const [ticketMessage, setTicketMessage] = useState('');
  const [activeTicketId, setActiveTicketId] = useState<string>(tickets[0]?.id || '');
  const [replyText, setReplyText] = useState('');

  // Database Collections
  const [payments, setPayments] = useState<Payment[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewOrderId, setReviewOrderId] = useState<string>('');
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewHeadline, setReviewHeadline] = useState<string>('');
  const [reviewText, setReviewText] = useState<string>('');
  const [reviewSuccess, setReviewSuccess] = useState<string | null>(null);
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  useEffect(() => {
    setProfileName(user?.name || '');
    setProfilePhone(user?.phone || '');
    setProfileCompany(user?.company || '');
  }, [user]);

  const loadDatabaseEntities = async () => {
    if (!user) return;
    try {
      const [fetchedPayments, fetchedReviews] = await Promise.all([
        api.getPayments({ customerId: user?.id }),
        api.getReviews(),
      ]);
      setPayments(fetchedPayments || []);
      setReviews(fetchedReviews || []);
    } catch (e) {
      console.error('Failed to load database entities', e);
    }
  };

  useEffect(() => {
    if (user) {
      loadDatabaseEntities();
    }
  }, [orders, user]);

  // STRICT AUTHENTICATION GATE: Cyber Services & Customer Data shown ONLY after Customer Login
  if (!user) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg text-center space-y-6">
          <div className="flex justify-center">
            <BrandLogo size="lg" className="shadow-md" />
          </div>

          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ · ಸುರಕ್ಷಿತ ಗ್ರಾಹಕ ಪೋರ್ಟಲ್', 'Sandhya Enterprises · Secure Client Portal')}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t('ಗ್ರಾಹಕರ ಲಾಗಿನ್ ಅಗತ್ಯವಿದೆ', 'Customer Login Required')}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
              {t(
                'ಆನ್‌ಲೈನ್ ಸೈಬರ್ ಸೇವೆಗಳನ್ನು ಪಡೆಯಲು, ಸೇವಾ ವಿನಂತಿಗಳನ್ನು ಸಲ್ಲಿಸಲು, ಅರ್ಜಿಯ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಲು, ಆರ್ಡರ್ ಇತಿಹಾಸವನ್ನು ನೋಡಲು ಮತ್ತು ಗ್ರಾಹಕ ಬೆಂಬಲವನ್ನು ಸಂಪರ್ಕಿಸಲು ದಯವಿಟ್ಟು ಲಾಗಿನ್ ಮಾಡಿ ಅಥವಾ ಹೊಸ ಖಾತೆ ತೆರೆಯಿರಿ.',
                'Sign in or create an account to access Online Cyber Services, submit assistance requests, track application status updates, view order history, and contact customer support.'
              )}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenAuthModal?.('login')}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
            >
              {t('ಗ್ರಾಹಕ ಲಾಗಿನ್', 'Customer Sign In')}
            </button>

            <button
              type="button"
              onClick={() => onOpenAuthModal?.('register')}
              className="w-full sm:w-auto px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs transition-colors cursor-pointer"
            >
              {t('ಹೊಸ ಖಾತೆ ತೆರೆಯಿರಿ', 'Create Account')}
            </button>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
            {t(
              'ಗ್ರಾಹಕರ ಗೌಪ್ಯತೆ ರಕ್ಷಿಸಲಾಗಿದೆ · ಲಾಗಿನ್ ಸಹಾಯಕ್ಕಾಗಿ ಕರೆ ಅಥವಾ WhatsApp ಮಾಡಿ: +91 8073407706',
              'Member privacy protected · Need help logging in? Call or WhatsApp +91 8073407706'
            )}
          </div>
        </div>
      </div>
    );
  }

  const filteredOrders = orders.filter((o) => {
    const isCyber = String(o.serviceId || '').startsWith('cyber-') || o.serviceTitle.startsWith('Online Assistance:');
    if (orderHistoryFilter === 'cyber') return isCyber;
    if (orderHistoryFilter === 'digital') return !isCyber;
    return true;
  });

  const selectedOrder = filteredOrders.find((o) => o.id === selectedOrderId) || filteredOrders[0] || orders[0];
  const activeTicket = tickets.find((t) => t.id === activeTicketId) || tickets[0];
  const unreadNotifsCount = notifications.filter((n) => !n.read).length;

  // Metrics
  const activeOrdersCount = orders.filter((o) => o.status !== 'completed').length;
  const completedOrdersCount = orders.filter((o) => o.status === 'completed').length;
  const pendingBalanceTotal = orders.filter((o) => o.status === 'pending_balance').reduce((sum, o) => sum + o.remainingAmount, 0);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0 && selectedOrder) {
      const file = e.target.files[0];
      uploadOrderFile(selectedOrder.id, {
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        type: file.type || 'application/pdf',
        uploadedBy: 'customer',
      });
    }
  };

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketMessage.trim()) return;
    const created = await createTicket({
      customerId: user?.id || 'user-demo-customer',
      customerName: user?.name || 'Rohan Sharma',
      customerEmail: user?.email || 'rohan.sharma@apextech.in',
      subject: ticketSubject,
      category: ticketCategory,
      priority: 'medium',
      initialMessage: ticketMessage,
    });
    setTicketSubject('');
    setTicketMessage('');
    setActiveTicketId(created.id);
  };

  const handleSendTicketReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || !activeTicket) return;
    await sendTicketMessage(activeTicket.id, replyText, 'customer', user?.name || 'Customer');
    setReplyText('');
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewOrderId || !reviewText.trim()) return;

    try {
      const targetOrder = orders.find((o) => o.id === reviewOrderId);
      await api.createReview({
        orderId: reviewOrderId,
        serviceId: targetOrder?.serviceId,
        rating: reviewRating,
        headline: reviewHeadline || 'High quality delivery by Sandhya Enterprises',
        reviewText: reviewText.trim(),
        customerName: user?.name,
        customerCompany: user?.company,
      });
      setReviewSuccess(
        t(
          'ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ಪರಿಶೀಲಿಸಿದ ವಿಮರ್ಶೆಯನ್ನು ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್‌ನಲ್ಲಿ ಪ್ರಕಟಿಸಲಾಗಿದೆ.',
          'Thank you! Your verified review has been published to Sandhya Enterprises.'
        )
      );
      setReviewText('');
      setReviewHeadline('');
      loadDatabaseEntities();
      setTimeout(() => setReviewSuccess(null), 4000);
    } catch (err: any) {
      setReviewError(
        t(
          'ವಿಮರ್ಶೆ ಸಲ್ಲಿಕೆ ಪೂರ್ಣಗೊಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
          'Review submission could not be completed. Please try again.'
        )
      );
      setTimeout(() => setReviewError(null), 4000);
    }
  };

  const handleApprovePreview = async () => {
    if (!selectedOrder) return;
    setApprovingPreview(true);
    try {
      await customerApprovePreview(selectedOrder.id);
      setWorkflowNotice(
        t(
          'ಪೂರ್ವವೀಕ್ಷಣೆ ಅನುಮೋದಿಸಲಾಗಿದೆ! ಅಂತಿಮ ಫೈಲ್‌ಗಳನ್ನು ಪಡೆಯಲು ದಯವಿಟ್ಟು ಬಾಕಿ ಪಾವತಿಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.',
          'Preview approved! Please complete the final balance payment to unlock master files.'
        )
      );
      setTimeout(() => setWorkflowNotice(null), 5000);
    } catch {
      setWorkflowNotice(
        t('ಪೂರ್ವವೀಕ್ಷಣೆ ಅನುಮೋದನೆ ದಾಖಲಿಸಲು ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.', 'Failed to record preview approval. Please try again.')
      );
    } finally {
      setApprovingPreview(false);
    }
  };

  const handleSubmitRevision = async () => {
    if (!selectedOrder || !revisionFeedback.trim()) return;
    setSubmittingRevision(true);
    try {
      await requestRevision(selectedOrder.id, revisionFeedback.trim());
      setRevisionFeedback('');
      setShowRevisionBox(false);
      setWorkflowNotice(
        t(
          'ತಿದ್ದುಪಡಿ ವಿನಂತಿ ಸಲ್ಲಿಸಲಾಗಿದೆ! ನಿಮ್ಮ ಪೂರ್ವವೀಕ್ಷಣೆ ನವೀಕರಿಸುವ ಮೊದಲು ನಮ್ಮ ತಂಡವು ಅಡ್ಮಿನ್ ಪರಿಶೀಲನೆಗಾಗಿ ಡ್ರಾಫ್ಟ್ ಸಿದ್ಧಪಡಿಸುತ್ತಿದೆ.',
          'Revision request submitted! Our operations team is updating the draft for Admin QA review before your preview is refreshed.'
        )
      );
      setTimeout(() => setWorkflowNotice(null), 6000);
    } catch {
      setWorkflowNotice(
        t('ತಿದ್ದುಪಡಿ ಸಲ್ಲಿಸಲು ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.', 'Failed to submit revision. Please try again.')
      );
    } finally {
      setSubmittingRevision(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Top Banner & Customer Identity */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-start gap-4">
          <BrandLogo size="md" className="hidden sm:inline-flex mt-0.5" />
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">{t('ಗ್ರಾಹಕ ಪೋರ್ಟಲ್', 'Customer Portal')}</span>
              <span aria-hidden="true">·</span>
              <span>{user?.company || t('ವ್ಯಾಪಾರ ಗ್ರಾಹಕರು', 'Commercial Client')}</span>
              <span aria-hidden="true">·</span>
              <span>{t('ಪರಿಶೀಲಿಸಿದ ಖಾತೆ', 'Verified Account')}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t('ಮರಳಿ ಸ್ವಾಗತ, ', 'Welcome back, ')}
              {user?.name || t('ಗ್ರಾಹಕರು', 'Customer')}
            </h1>
            <p className="text-xs text-slate-500">
              {t(
                'ಸಕ್ರಿಯ ಪ್ರಾಜೆಕ್ಟ್ ಹಂತಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ, ಪೂರ್ವವೀಕ್ಷಣೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ಬಾಕಿ ಪಾವತಿ ಪೂರ್ಣಗೊಳಿಸಿ ಮತ್ತು ಇನ್‌ವಾಯ್ಸ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.',
                'Track active milestone sprints, inspect staging deliverables, settle balance payments, and download tax invoices.'
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="https://wa.me/918073407706?text=Hi%20Sandhya%20Enterprises%2C%20I%20am%20checking%20my%20order%20status"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl border border-emerald-500/40 text-emerald-600 dark:text-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30 text-xs font-bold hover:bg-emerald-100 transition-colors flex items-center gap-1.5"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{t('WhatsApp ಬೆಂಬಲ', 'WhatsApp Support')}</span>
          </a>

          <button
            onClick={onOpenOrderWizard}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{t('ಹೊಸ ಸೇವೆ ಆರ್ಡರ್ ಮಾಡಿ', 'Order New Service')}</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>{t('ಸಕ್ರಿಯ ಆರ್ಡರ್‌ಗಳು', 'Active Orders')}</span>
            <Package className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums mt-2">
            {activeOrdersCount}
          </div>
          <div className="text-[11px] text-indigo-600 dark:text-indigo-400 mt-0.5">
            {t('ಪ್ರಗತಿಯಲ್ಲಿರುವ ಕೆಲಸಗಳು', 'Under active execution')}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>{t('ಪೂರ್ಣಗೊಂಡ ಆರ್ಡರ್‌ಗಳು', 'Completed Orders')}</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums mt-2">
            {completedOrdersCount}
          </div>
          <div className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-0.5">
            {t('ಫೈಲ್‌ಗಳು ವಿತರಿಸಲಾಗಿದೆ', 'Deliverables released')}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>{t('ಬಾಕಿ ಮೊತ್ತ', 'Pending Balance')}</span>
            <CreditCard className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400 font-mono tabular-nums mt-2">
            ₹{pendingBalanceTotal.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">
            {t('ಅಂತಿಮ ಫೈಲ್‌ಗಳನ್ನು ಪಡೆಯಲು ಪಾವತಿಸಿ', 'Pay to release master files')}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>{t('ಸಹಾಯವಾಣಿ ಸ್ಥಿತಿ', 'Helpline Status')}</span>
            <Phone className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-sm font-bold text-slate-900 dark:text-white font-mono mt-2">
            +91 8073407706
          </div>
          <div className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-0.5">
            {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಡೆಸ್ಕ್ ಆನ್‌ಲೈನ್', 'Sandhya Enterprises Desk Online')}
          </div>
        </div>

      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto border-b border-slate-200 dark:border-slate-800 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('cyber-services')}
          className={`pb-3 px-3 transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
            activeTab === 'cyber-services'
              ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>{t('ಆನ್‌ಲೈನ್ ಸೈಬರ್ ಸೇವೆಗಳು (11)', 'Online Cyber Services (11)')}</span>
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-3 px-3 transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
            activeTab === 'orders'
              ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>{t(`ಆರ್ಡರ್ ಇತಿಹಾಸ ಮತ್ತು ಟ್ರ್ಯಾಕಿಂಗ್ (${orders.length})`, `Order History & Tracking (${orders.length})`)}</span>
        </button>

        <button
          onClick={() => setActiveTab('notifications')}
          className={`pb-3 px-3 transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
            activeTab === 'notifications'
              ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Bell className="w-4 h-4" />
          <span>
            {t('ಸೂಚನೆಗಳು', 'Notifications')}{' '}
            {unreadNotifsCount > 0 ? t(`(${unreadNotifsCount} ಹೊಸದು)`, `(${unreadNotifsCount} New)`) : `(${notifications.length})`}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('support')}
          className={`pb-3 px-3 transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
            activeTab === 'support'
              ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>{t(`ಗ್ರಾಹಕ ಬೆಂಬಲ (${tickets.length})`, `Customer Support (${tickets.length})`)}</span>
        </button>

        <button
          onClick={() => setActiveTab('invoices')}
          className={`pb-3 px-3 transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
            activeTab === 'invoices'
              ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>{t(`ಇನ್‌ವಾಯ್ಸ್‌ಗಳು (${invoices.length})`, `Invoices (${invoices.length})`)}</span>
        </button>

        <button
          onClick={() => setActiveTab('payments')}
          className={`pb-3 px-3 transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
            activeTab === 'payments'
              ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <CreditCard className="w-4 h-4" />
          <span>{t(`ಪಾವತಿ ಇತಿಹಾಸ (${payments.length})`, `Payment History (${payments.length})`)}</span>
        </button>

        <button
          onClick={() => setActiveTab('reviews')}
          className={`pb-3 px-3 transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
            activeTab === 'reviews'
              ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Star className="w-4 h-4 text-amber-500" />
          <span>{t('ವಿಮರ್ಶೆಗಳು', 'Reviews')}</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`pb-3 px-3 transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
            activeTab === 'profile'
              ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <UserIcon className="w-4 h-4" />
          <span>{t('ಪ್ರೊಫೈಲ್', 'Profile')}</span>
        </button>
      </div>

      {/* TAB 0: ONLINE CYBER SERVICES (LOGIN-GATED) */}
      {activeTab === 'cyber-services' && (
        <CyberServicesSection
          onNavigateToOrders={(orderId) => {
            if (orderId) setSelectedOrderId(orderId);
            setOrderHistoryFilter('all');
            setActiveTab('orders');
          }}
          onNavigateToSupport={() => setActiveTab('support')}
        />
      )}

      {/* TAB: NOTIFICATIONS CENTER */}
      {activeTab === 'notifications' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 text-xs shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {t(`ಅರ್ಜಿ ನವೀಕರಣಗಳು ಮತ್ತು ಸೂಚನೆಗಳು (${notifications.length})`, `Application Updates & Notifications (${notifications.length})`)}
                </h3>
                <p className="text-slate-500">
                  {t('ಸ್ಥಿತಿ ಎಚ್ಚರಿಕೆಗಳು, ಪರಿಶೀಲನಾ ನವೀಕರಣಗಳು ಮತ್ತು ಪೂರ್ಣಗೊಳಿಸುವಿಕೆ ದೃಢೀಕರಣಗಳು.', 'Status alerts, review updates, and completion confirmations.')}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => markAllNotificationsRead()}
              className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold text-slate-700 dark:text-slate-200 cursor-pointer self-start sm:self-auto"
            >
              {t('ಎಲ್ಲವನ್ನೂ ಓದಿದ್ದೇನೆ ಎಂದು ಗುರುತಿಸಿ', 'Mark All Read')}
            </button>
          </div>

          <div className="space-y-3">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-slate-400">
                {t('ಇನ್ನೂ ಯಾವುದೇ ಸೂಚನೆಗಳಿಲ್ಲ.', 'No notifications recorded yet.')}
              </div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  onClick={() => markNotificationRead(n.id)}
                  className={`p-4 rounded-2xl border transition-colors cursor-pointer ${
                    n.read
                      ? 'bg-slate-50/50 dark:bg-slate-800/30 border-slate-200/70 dark:border-slate-800 text-slate-500'
                      : 'bg-indigo-50/50 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800/60 text-slate-900 dark:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold mb-1">
                    <span>{n.title}</span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {new Date(n.createdAt).toLocaleDateString('en-IN')}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed">{n.message}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 1: ORDERS & LIVE MILESTONE TRACKING */}
      {activeTab === 'orders' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Order List Selector (Left) */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t('ಗ್ರಾಹಕರ ಆರ್ಡರ್ ಇತಿಹಾಸ', 'Customer Order History')}
              </h3>
              <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setOrderHistoryFilter('all')}
                  className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                    orderHistoryFilter === 'all'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {t('ಎಲ್ಲಾ', 'All')}
                </button>
                <button
                  type="button"
                  onClick={() => setOrderHistoryFilter('cyber')}
                  className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                    orderHistoryFilter === 'cyber'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {t('ಸೈಬರ್ ಸಹಾಯ', 'Cyber Assistance')}
                </button>
                <button
                  type="button"
                  onClick={() => setOrderHistoryFilter('digital')}
                  className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                    orderHistoryFilter === 'digital'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {t('ಡಿಜಿಟಲ್ ಪ್ರಾಜೆಕ್ಟ್‌ಗಳು', 'Digital Projects')}
                </button>
              </div>
            </div>

            {filteredOrders.map((ord) => (
              <div
                key={ord.id}
                onClick={() => setSelectedOrderId(ord.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  selectedOrder?.id === ord.id
                    ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/30 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    #{ord.orderNumber}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      ord.status === 'completed'
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : ord.status === 'pending_verification'
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300'
                        : ord.status === 'pending_balance'
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        : ord.status === 'in_progress'
                        ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
                        : 'bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {ord.status === 'pending_verification'
                      ? t('ಪಾವತಿ ಪರಿಶೀಲನೆ', 'Payment Verif.')
                      : ord.status === 'pending_advance'
                      ? t('ಪಾವತಿ ಬಾಕಿ', 'Pending Payment')
                      : ord.status === 'in_progress'
                      ? t('ಕೆಲಸ ಪ್ರಾರಂಭವಾಗಿದೆ', 'Work Started')
                      : ord.status === 'preview_ready'
                      ? t('ಪೂರ್ವವೀಕ್ಷಣೆ ಸಿದ್ಧ', 'Preview Ready')
                      : ord.status === 'pending_balance'
                      ? t('ಅನುಮೋದಿತ · ಬಾಕಿ ಪಾವತಿ', 'Approved · Balance Due')
                      : ord.status === 'completed'
                      ? t('ಅಂತಿಮ ವಿತರಣೆ', 'Final Delivery')
                      : ord.status.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                  {ord.serviceTitle}
                </div>

                <div className="mt-3 flex items-center justify-between text-xs font-mono text-slate-500">
                  <span>
                    {ord.totalAmount > 0
                      ? t(`ಒಟ್ಟು: ₹${ord.totalAmount.toLocaleString('en-IN')}`, `Total: ₹${ord.totalAmount.toLocaleString('en-IN')}`)
                      : t('ಸಹಾಯ ವಿನಂತಿ', 'Assistance Request')}
                  </span>
                  <span>{ord.progressPercentage}% {t('ಪ್ರಗತಿ', 'Progress')}</span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div
                    className="bg-indigo-600 h-full rounded-full transition-all duration-300"
                    style={{ width: `${ord.progressPercentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Selected Order Detailed Workspace (Right) */}
          {selectedOrder && (
            <div className="lg:col-span-7 space-y-6">
              
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
                
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div>
                    <div className="text-xs text-slate-400 font-mono">
                      {t('ಆರ್ಡರ್ ಸಂಖ್ಯೆ:', 'Order Reference:')} #{selectedOrder.orderNumber}
                    </div>
                    <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                      {selectedOrder.serviceTitle}
                    </h2>
                  </div>

                  {/* Payment Actions */}
                  <div className="flex items-center gap-2">
                    {selectedOrder.status === 'pending_verification' && (
                      <span className="px-3 py-2 rounded-xl bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 text-xs font-bold flex items-center gap-1.5 border border-amber-300">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{t('ಅಡ್ಮಿನ್ ಬ್ಯಾಂಕ್ ಪರಿಶೀಲನೆ ಬಾಕಿ', 'Pending Admin Bank Verification')}</span>
                      </span>
                    )}

                    {selectedOrder.totalAmount > 0 && !selectedOrder.isAdvancePaid && selectedOrder.status !== 'pending_verification' && (
                      <button
                        onClick={() => onOpenPaymentModal(selectedOrder, 'advance')}
                        className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <CreditCard className="w-3.5 h-3.5" />
                        <span>
                          {t(
                            `UPI ಮೂಲಕ ಮುಂಗಡ ಪಾವತಿಸಿ (₹${selectedOrder.advanceAmount.toLocaleString('en-IN')})`,
                            `Pay Advance via UPI (₹${selectedOrder.advanceAmount.toLocaleString('en-IN')})`
                          )}
                        </span>
                      </button>
                    )}

                    {selectedOrder.totalAmount > 0 && selectedOrder.isAdvancePaid && !selectedOrder.isBalancePaid && selectedOrder.remainingAmount > 0 && (
                      <button
                        onClick={() => onOpenPaymentModal(selectedOrder, 'balance')}
                        className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>
                          {t(
                            `ಬಾಕಿ ಪಾವತಿಸಿ ಫೈಲ್ ಪಡೆಯಿರಿ (₹${selectedOrder.remainingAmount.toLocaleString('en-IN')})`,
                            `Pay Balance & Release Files (₹${selectedOrder.remainingAmount.toLocaleString('en-IN')})`
                          )}
                        </span>
                      </button>
                    )}

                    {selectedOrder.status === 'completed' && (
                      <span className="px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <span>{t('ಸೇವೆ ಪೂರ್ಣಗೊಂಡಿದೆ', 'Service Completed')}</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Operations Admin Latest Status Update Banner */}
                {selectedOrder.notes && (
                  <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/70 space-y-1 text-xs">
                    <div className="font-bold text-indigo-900 dark:text-indigo-200 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      <span>{t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ತಂಡದ ಇತ್ತೀಚಿನ ಮಾಹಿತಿ', 'Latest Update from Sandhya Enterprises Operations')}</span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                      {selectedOrder.notes}
                    </p>
                  </div>
                )}

                {/* Pending Verification Notice Banner */}
                {selectedOrder.status === 'pending_verification' && (
                  <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-2 text-xs text-amber-900 dark:text-amber-200 animate-fade-in">
                    <div className="flex items-center gap-2 font-bold text-amber-800 dark:text-amber-300">
                      <Clock className="w-4 h-4 animate-spin text-amber-600" />
                      <span>
                        {t(
                          `ಪಾವತಿ ಪರಿಶೀಲನೆ ಪ್ರಗತಿಯಲ್ಲಿದೆ (UTR: ${selectedOrder.paymentSubmission?.utrNumber || 'ಸಲ್ಲಿಸಲಾಗಿದೆ'})`,
                          `Payment Verification in Progress (UTR: ${selectedOrder.paymentSubmission?.utrNumber || 'Submitted'})`
                        )}
                      </span>
                    </div>
                    <p className="text-[11px] leading-relaxed">
                      {t(
                        'ನಿಮ್ಮ ಮ್ಯಾನುಯಲ್ UPI ಪಾವತಿ ವಿವರವನ್ನು ನಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯೊಂದಿಗೆ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ. ಅಡ್ಮಿನ್ ಅನುಮೋದಿಸಿದ ತಕ್ಷಣ ಕೆಲಸ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ.',
                        'Your manual UPI payment submission is being cross-verified against our merchant bank account. Once approved by Admin, work will start immediately and the project milestone will move to active build.'
                      )}
                    </p>
                    <div className="flex items-center gap-4 pt-1 text-[11px]">
                      <a
                        href="https://wa.me/918073407706"
                        target="_blank"
                        rel="noreferrer"
                        className="text-emerald-700 dark:text-emerald-400 font-bold hover:underline flex items-center gap-1"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>{t('ಸಹಾಯವಾಣಿ / WhatsApp: +91 8073407706', 'Helpline / WhatsApp: +91 8073407706')}</span>
                      </a>
                    </div>
                  </div>
                )}

                {/* 8-Stage Animated Project Timeline */}
                <ProjectTimeline order={selectedOrder} />

                {/* Milestone Stepper */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    {t('ವಿವರವಾದ ಪ್ರಾಜೆಕ್ಟ್ ಹಂತಗಳು', 'Detailed Sprint Milestones')}
                  </h4>

                  <div className="space-y-3">
                    {selectedOrder.milestones.map((milestone, idx) => (
                      <div
                        key={milestone.id}
                        className={`p-3.5 rounded-xl border flex items-start gap-3 transition-colors ${
                          milestone.status === 'completed'
                            ? 'border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/40 dark:bg-emerald-950/20'
                            : milestone.status === 'active'
                            ? 'border-indigo-600 bg-indigo-50/40 dark:bg-indigo-950/30'
                            : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 opacity-60'
                        }`}
                      >
                        <div className="mt-0.5">
                          {milestone.status === 'completed' ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                          ) : milestone.status === 'active' ? (
                            <Clock className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                          ) : (
                            <div className="w-4 h-4 rounded-full border border-slate-400" />
                          )}
                        </div>

                        <div className="flex-1 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-900 dark:text-white">
                              {idx + 1}. {milestone.title}
                            </span>
                            {milestone.date && (
                              <span className="text-[10px] font-mono text-slate-400">
                                {milestone.date}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                            {milestone.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Workflow Notification Alert */}
                {workflowNotice && (
                  <div className="p-3.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-xs text-indigo-800 dark:text-indigo-200 font-semibold flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <span>{workflowNotice}</span>
                    </div>
                    <button onClick={() => setWorkflowNotice(null)} className="text-slate-400 hover:text-slate-600 text-xs cursor-pointer">
                      ✕
                    </button>
                  </div>
                )}

                {/* SANDHYA ENTERPRISES APPROVAL WORKFLOW SECTION */}
                {/* CASE 1: Admin approved -> Watermarked Preview is unlocked for customer */}
                {selectedOrder.previewUnlockedForCustomer && selectedOrder.status === 'preview_ready' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                          {t('ಹಂತ 5: ವಾಟರ್‌ಮಾರ್ಕ್ ಪ್ರಾಜೆಕ್ಟ್ ಪೂರ್ವವೀಕ್ಷಣೆ (ಅಡ್ಮಿನ್ ಅನುಮೋದಿತ)', 'Step 5: Watermarked Project Preview (Admin Approved)')}
                        </h4>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        {t('ನಿಮ್ಮ ಅನುಮೋದನೆಗೆ ಸಿದ್ಧ', 'Ready for Your Approval')}
                      </span>
                    </div>

                    {/* Preview Notice Banner */}
                    <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-700/80 text-amber-900 dark:text-amber-200 flex items-start gap-2.5 shadow-sm">
                      <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      <div className="text-xs leading-relaxed">
                        <span className="font-bold block">
                          {t('ಸೂಚನೆ: ಪೂರ್ವವೀಕ್ಷಣೆಗಳು ಕೇವಲ ಪರಿಶೀಲನೆ ಮತ್ತು ಅನುಮೋದನೆಗಾಗಿ ಮಾತ್ರ.', 'Notice: Previews are for review and approval only.')}
                        </span>
                        <span>
                          {t(
                            'ಅಂತಿಮ ಬಾಕಿ ಪಾವತಿ ದೃಢೀಕರಣದ ನಂತರವೇ ಹೈ-ರೆಸಲ್ಯೂಶನ್ ಫೈಲ್‌ಗಳು ಮತ್ತು ಸೋರ್ಸ್ ಕೋಡ್ ಬಿಡುಗಡೆಯಾಗುತ್ತವೆ.',
                            'High-resolution production files, master vectors, and source code are released only after final balance payment confirmation.'
                          )}
                        </span>
                      </div>
                    </div>

                    {/* Protected Preview Frame with Watermark */}
                    {(() => {
                      const activeDraft = selectedOrder.aiDrafts && selectedOrder.aiDrafts.length > 0
                        ? selectedOrder.aiDrafts[selectedOrder.aiDrafts.length - 1]
                        : null;

                      return (
                        <div
                          className="relative rounded-3xl border-2 border-slate-300 dark:border-slate-700 bg-slate-900 text-white overflow-hidden shadow-2xl select-none"
                          onContextMenu={(e) => {
                            e.preventDefault();
                            setRightClickWarning(true);
                            setTimeout(() => setRightClickWarning(false), 3000);
                          }}
                          style={{ userSelect: 'none', WebkitUserSelect: 'none' }}
                        >
                          {/* SANDHYA ENTERPRISES PREVIEW Watermark Overlay */}
                          <WatermarkOverlay
                            label={t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಪೂರ್ವವೀಕ್ಷಣೆ', 'Sandhya Enterprises Preview')}
                            subLabel={t('ಗೌಪ್ಯ ಪರಿಶೀಲನಾ ಪ್ರತಿ · ವಾಣಿಜ್ಯ ಬಳಕೆಗಲ್ಲ', 'Confidential Review Copy · Not For Commercial Use')}
                          />

                          {/* Right click warning badge */}
                          {rightClickWarning && (
                            <div className="absolute top-4 right-4 z-40 px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-bold shadow-2xl flex items-center gap-1.5">
                              <Lock className="w-3.5 h-3.5" />
                              <span>{t('ರೈಟ್-ಕ್ಲಿಕ್ ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ. ಸಂರಕ್ಷಿತ ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಪೂರ್ವವೀಕ್ಷಣೆ.', 'Right-click disabled. Protected Sandhya Enterprises Review Preview.')}</span>
                            </div>
                          )}

                          {/* Preview Header Bar */}
                          <div className="px-5 py-3 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between text-xs relative z-30">
                            <div className="flex items-center gap-2">
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
                                {t('ಪರಿಶೀಲನಾ ಮೋಡ್ (480p)', 'Low-Resolution 480p Review Mode')}
                              </span>
                              <span className="text-slate-300 font-mono text-[11px]">
                                {activeDraft?.title || `Draft v${selectedOrder.activeDraftVersion || 1}`}
                              </span>
                            </div>

                            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                              <Lock className="w-3 h-3 text-amber-400" />
                              <span>{t('ಡೌನ್‌ಲೋಡ್ ಬಟನ್ ಮರೆಮಾಡಲಾಗಿದೆ', 'Download Button Hidden (Protected)')}</span>
                            </div>
                          </div>

                          {/* Preview Body */}
                          <div className="p-6 space-y-4 relative z-10">
                            {/* Low-res visual mockup */}
                            {activeDraft?.previewImageUrl && (
                              <div className="relative aspect-[16/9] max-h-60 w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-inner">
                                <img
                                  src={resolveAssetPath(activeDraft.previewImageUrl)}
                                  alt={t('ಡ್ರಾಫ್ಟ್ ಪೂರ್ವವೀಕ್ಷಣೆ', 'Low-res draft preview')}
                                  className="w-full h-full object-cover filter blur-[0.4px] contrast-95"
                                  draggable={false}
                                  onContextMenu={(e) => e.preventDefault()}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent flex items-end p-4">
                                  <div className="w-full flex items-center justify-between text-[11px] text-white">
                                    <span className="bg-slate-950/80 px-2.5 py-1 rounded-lg border border-slate-800 font-mono">
                                      {t('ವಾಟರ್‌ಮಾರ್ಕ್ ಪೂರ್ವವೀಕ್ಷಣೆ · ಆವೃತ್ತಿ', 'Watermarked Staging Canvas · Draft')} v{activeDraft.version}
                                    </span>
                                    <span className="text-cyan-400 font-bold text-[10px] uppercase">
                                      {t('ಅಡ್ಮಿನ್ QA ಪರಿಶೀಲಿತ', 'Admin QA Verified')}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            )}

                            {/* Draft Text & Technical Architecture Breakdown */}
                            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-2">
                              <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                                <span>{t('ಡ್ರಾಫ್ಟ್ ವಿವರಗಳ ಪೂರ್ವವೀಕ್ಷಣೆ', 'Draft Specification Preview')}</span>
                                <span>{t('ಆವೃತ್ತಿ', 'Version')} {activeDraft?.version || 1}</span>
                              </div>
                              <div className="text-xs font-mono text-slate-200 whitespace-pre-wrap leading-relaxed max-h-52 overflow-y-auto pr-2 scrollbar-thin">
                                {activeDraft?.content || t('ಡ್ರಾಫ್ಟ್ ವಿವರಗಳು ಮತ್ತು ವಿನ್ಯಾಸ ರೂಪುರೇಷೆ.', 'Draft specification and architecture blueprint.')}
                              </div>
                            </div>
                          </div>

                          {/* Preview Footer Strip */}
                          <div className="px-5 py-3 bg-slate-950/90 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-400 relative z-30">
                            <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                              <ShieldCheck className="w-4 h-4 text-emerald-400" />
                              <span>{t('ಅಡ್ಮಿನ್ ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆ ಪೂರ್ಣ · ಗ್ರಾಹಕರ ಪರಿಶೀಲನೆಗಾಗಿ ವಾಟರ್‌ಮಾರ್ಕ್ ಮಾಡಲಾಗಿದೆ', 'Admin QA Review Passed · Watermarked for Customer Evaluation')}</span>
                            </div>
                            <div className="text-slate-400 font-mono text-[10px]">
                              {t('ಅಂತಿಮ ಪಾವತಿಯ ನಂತರ ಡೌನ್‌ಲೋಡ್ ಲಭ್ಯವಾಗುತ್ತದೆ', 'Download button unlocked upon final payment')}
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    {/* Customer Action Decision Box: Approve or Request Revision */}
                    <div className="p-5 rounded-3xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/70 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                            {t('ಮುಂದೆ ಏನು ಮಾಡಲು ಬಯಸುತ್ತೀರಿ?', 'What would you like to do next?')}
                          </h4>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {t(
                              'ಅಂತಿಮ ಪಾವತಿಗೆ ಮುಂದುವರಿಯಲು ಈ ಪೂರ್ವವೀಕ್ಷಣೆಯನ್ನು ಅನುಮೋದಿಸಿ, ಅಥವಾ ಬದಲಾವಣೆಗಳು ಬೇಕಾದರೆ ತಿದ್ದುಪಡಿ ವಿನಂತಿಸಿ.',
                              'Approve this preview to move to final balance settlement, or request changes if you need adjustments.'
                            )}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setShowRevisionBox(!showRevisionBox)}
                            className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                          >
                            {showRevisionBox ? t('ತಿದ್ದುಪಡಿ ಬಾಕ್ಸ್ ಮುಚ್ಚಿ', 'Close Revision Box') : t('ತಿದ್ದುಪಡಿ ವಿನಂತಿಸಿ', 'Request Revisions')}
                          </button>

                          <button
                            type="button"
                            onClick={handleApprovePreview}
                            disabled={approvingPreview}
                            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>
                              {approvingPreview
                                ? t('ಅನುಮೋದಿಸಲಾಗುತ್ತಿದೆ...', 'Approving...')
                                : t('ಪೂರ್ವವೀಕ್ಷಣೆ ಅನುಮೋದಿಸಿ ಮತ್ತು ಪಾವತಿಗೆ ಮುಂದುವರಿಯಿರಿ', 'Approve Preview & Proceed to Payment')}
                            </span>
                          </button>
                        </div>
                      </div>

                      {/* Revision Input Box */}
                      {showRevisionBox && (
                        <div className="pt-3 border-t border-indigo-200/60 dark:border-indigo-800/60 space-y-3">
                          <div className="flex items-center justify-between">
                            <label className="block text-xs font-bold text-slate-900 dark:text-white">
                              {t('ಬೇಕಾಗಿರುವ ಬದಲಾವಣೆಗಳು ಅಥವಾ ತಿದ್ದುಪಡಿಗಳನ್ನು ವಿವರಿಸಿ:', 'Describe Changes or Revisions Desired:')}
                            </label>
                            <span className="text-[11px] text-slate-500 font-mono">
                              {t('ಹಂತ 7: ತಿದ್ದುಪಡಿ ವಿಭಾಗ', 'Step 7: Revision Desk')}
                            </span>
                          </div>

                          <textarea
                            rows={3}
                            value={revisionFeedback}
                            onChange={(e) => setRevisionFeedback(e.target.value)}
                            placeholder={t(
                              'ಉದಾ. ದಯವಿಟ್ಟು ಶೀರ್ಷಿಕೆ ಪಠ್ಯವನ್ನು ನವೀಕರಿಸಿ, ಬಣ್ಣಗಳನ್ನು ಬದಲಾಯಿಸಿ ಅಥವಾ ವಿಭಾಗದ ವಿವರವನ್ನು ಸೇರಿಸಿ.',
                              'e.g. Please update the headline text, adjust color accents, or update a section detail.'
                            )}
                            className="w-full px-3.5 py-2.5 text-xs rounded-2xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-slate-400"
                          />

                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px]">
                            <span className="text-slate-500">
                              <strong>{t('ಕಾರ್ಯನಿಯಮ:', 'Workflow Rule:')}</strong>{' '}
                              {t(
                                'ನವೀಕರಿಸಿದ ಡ್ರಾಫ್ಟ್ ನಿಮಗೆ ಕಳುಹಿಸುವ ಮೊದಲು ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆಗಾಗಿ ಕಡ್ಡಾಯವಾಗಿ ಅಡ್ಮಿನ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹೋಗುತ್ತದೆ.',
                                'Revised drafts are sent only to the Admin Dashboard for QA before you receive the updated preview.'
                              )}
                            </span>

                            <button
                              type="button"
                              onClick={handleSubmitRevision}
                              disabled={submittingRevision || !revisionFeedback.trim()}
                              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs cursor-pointer disabled:opacity-50 transition-all flex items-center gap-1.5 self-end sm:self-auto"
                            >
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>
                                {submittingRevision
                                  ? t('ತಿದ್ದುಪಡಿ ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...', 'Submitting Revision...')
                                  : t('ತಿದ್ದುಪಡಿ ವಿನಂತಿ ಸಲ್ಲಿಸಿ', 'Submit Revision to Operations Desk')}
                              </span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* CASE 2: Customer requested revisions -> Updated draft sent to Admin only */}
                {selectedOrder.status === 'revision_requested' && (
                  <div className="p-5 rounded-3xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800/60 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                        <span className="font-bold text-xs text-amber-900 dark:text-amber-200">
                          {t('ಹಂತ 7: ತಿದ್ದುಪಡಿ ಸ್ಟುಡಿಯೋ ಪರಿಶೀಲನೆ ಮತ್ತು ಅಡ್ಮಿನ್ QA ಅಡಿಯಲ್ಲಿದೆ', 'Step 7: Revision Under Studio Review & Admin QA')}
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-200/60 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 font-mono">
                        {t('ಡ್ರಾಫ್ಟ್', 'Draft')} v{selectedOrder.activeDraftVersion || 2} {t('ಬಾಕಿ', 'Pending')}
                      </span>
                    </div>

                    <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
                      {t('ನಿಮ್ಮ ತಿದ್ದುಪಡಿ ಟಿಪ್ಪಣಿಗಳನ್ನು ಸ್ವೀಕರಿಸಲಾಗಿದೆ:', 'Your revision notes:')} <em>"{selectedOrder.lastRevisionRequest}"</em>.{' '}
                      {t(
                        'ನಮ್ಮ ತಂಡವು ನವೀಕರಿಸಿದ ಡ್ರಾಫ್ಟ್ ಸಿದ್ಧಪಡಿಸಿದೆ ಮತ್ತು ಮಾನವ ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆಗಾಗಿ ಕಡ್ಡಾಯವಾಗಿ ಅಡ್ಮಿನ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ.',
                        'Our team has prepared the updated draft deliverable, which is forwarded strictly to the Admin Dashboard for human QA verification.'
                      )}
                    </p>

                    <div className="pt-2 text-[11px] text-amber-700 dark:text-amber-400 font-semibold border-t border-amber-200 dark:border-amber-900/60">
                      {t(
                        'ಅಡ್ಮಿನ್ ಪರಿಷ್ಕೃತ ಡ್ರಾಫ್ಟ್ ಅನ್ನು ಪರಿಶೀಲಿಸಿದ ತಕ್ಷಣ ನಿಮಗೆ ಸೂಚನೆ ಮತ್ತು ಹೊಸ ವಾಟರ್‌ಮಾರ್ಕ್ ಪೂರ್ವವೀಕ್ಷಣೆ ಸಿಗುತ್ತದೆ.',
                        'You will receive a notification and updated watermarked preview immediately after the Admin verifies the revised draft.'
                      )}
                    </div>
                  </div>
                )}

                {/* CASE 3: Initial order / cyber request in progress -> Admin Reviews */}
                {!selectedOrder.previewUnlockedForCustomer && (selectedOrder.status === 'in_progress' || selectedOrder.status === 'draft_ready_for_admin' || selectedOrder.status === 'admin_review' || selectedOrder.status === 'requirements_review') && (
                  <div className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                        <span className="font-bold text-xs text-slate-900 dark:text-white">
                          {t('ಕಾರ್ಯಾಚರಣೆ ಪರಿಶೀಲನೆ ಮತ್ತು ಗುಣಮಟ್ಟ ಭರವಸೆ', 'Operations Review & Quality Assurance')}
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                        {t('ಅಡ್ಮಿನ್ ಪರಿಶೀಲಿಸುತ್ತಿದ್ದಾರೆ', 'Admin Reviewing')}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {t(
                        'ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಕಠಿಣ ಗುಣಮಟ್ಟದ ನಿಯಮದೊಂದಿಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ: ಅಂತಿಮ ವಿತರಣೆಯ ಮೊದಲು ಪ್ರತಿಯೊಂದು ಪ್ರಾಜೆಕ್ಟ್, ವಿನ್ಯಾಸ ಮತ್ತು ಸಹಾಯ ವಿನಂತಿಯನ್ನು ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ತಂಡವು ಪರಿಶೀಲಿಸಿ ಅನುಮೋದಿಸುತ್ತದೆ.',
                        'Sandhya Enterprises operates with strict quality governance: every project, creative layout, and assistance request is reviewed and approved by the Sandhya Enterprises team before final delivery.'
                      )}
                    </p>

                    <div className="pt-2 text-[11px] text-slate-500 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      <span>{t('ಸ್ಥಿತಿ: ಅಡ್ಮಿನ್ ಪರಿಶೀಲನೆಯ ಅಡಿಯಲ್ಲಿದೆ', 'Status: Under Operations Admin Review')}</span>
                      <span className="font-mono text-indigo-600 dark:text-indigo-400">
                        {t('ಪ್ರಗತಿ:', 'Progress:')} {selectedOrder.progressPercentage}%
                      </span>
                    </div>
                  </div>
                )}

                {/* CASE 4: Customer approved preview -> Final balance payment needed */}
                {selectedOrder.status === 'pending_balance' && !selectedOrder.isBalancePaid && (
                  <div className="p-5 rounded-3xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-xs space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-emerald-900 dark:text-emerald-200 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        <span>{t('ಹಂತ 8: ಪೂರ್ವವೀಕ್ಷಣೆ ಅನುಮೋದಿತ · ಅಂತಿಮ ಬಾಕಿ ಪಾವತಿ ಅಗತ್ಯವಿದೆ', 'Step 8: Preview Approved · Final Balance Payment Required')}</span>
                      </div>
                      <p className="text-emerald-700 dark:text-emerald-300 text-xs">
                        {t(
                          `ನೀವು ಡ್ರಾಫ್ಟ್ ಪೂರ್ವವೀಕ್ಷಣೆಯನ್ನು ಅನುಮೋದಿಸಿದ್ದೀರಿ! ವಾಟರ್‌ಮಾರ್ಕ್ ರಹಿತ ಅಂತಿಮ ಫೈಲ್‌ಗಳು ಮತ್ತು ಸೋರ್ಸ್ ಕೋಡ್ ಪಡೆಯಲು ₹${selectedOrder.remainingAmount.toLocaleString('en-IN')} ಬಾಕಿ ಮೊತ್ತವನ್ನು ಪಾವತಿಸಿ.`,
                          `You have approved the draft preview! Settle the final balance payment of ₹${selectedOrder.remainingAmount.toLocaleString('en-IN')} to unlock unwatermarked master production files and source code.`
                        )}
                      </p>
                    </div>

                    <button
                      onClick={() => onOpenPaymentModal(selectedOrder, 'balance')}
                      className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shrink-0 shadow-md transition-all cursor-pointer hover:scale-[1.02]"
                    >
                      {t(
                        `₹${selectedOrder.remainingAmount.toLocaleString('en-IN')} ಪಾವತಿಸಿ ಫೈಲ್ ಅನ್‌ಲಾಕ್ ಮಾಡಿ`,
                        `Pay ₹${selectedOrder.remainingAmount.toLocaleString('en-IN')} & Unlock Files`
                      )}
                    </button>
                  </div>
                )}

                {/* Delivered Files Section */}
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900 dark:text-white">
                      {t('ವಿತರಿಸಲಾದ ಅಂತಿಮ ಫೈಲ್‌ಗಳು', 'Delivered Production Files')}
                    </span>
                    <span className="text-slate-400 text-[11px]">
                      {selectedOrder.deliverables.length} {t('ಲಭ್ಯವಿದೆ', 'Available')}
                    </span>
                  </div>

                  {selectedOrder.deliverables.length === 0 ? (
                    <div className="p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-center text-xs text-slate-500">
                      {t(
                        'ಎಲ್ಲಾ ಹಂತಗಳು ಮತ್ತು ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಂಡ ನಂತರ ಅಂತಿಮ ಫೈಲ್‌ಗಳು ಇಲ್ಲಿ ಲಭ್ಯವಾಗುತ್ತವೆ.',
                        'Deliverables will be staged here once Milestone 3 & QA are complete.'
                      )}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {selectedOrder.deliverables.map((del) => (
                        <div
                          key={del.id}
                          className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs"
                        >
                          <div className="flex items-center gap-2 truncate">
                            <Package className="w-4 h-4 text-indigo-500 shrink-0" />
                            <span className="font-semibold text-slate-900 dark:text-white truncate">
                              {del.name}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">({del.size})</span>
                          </div>

                          {selectedOrder.isBalancePaid ? (
                            <button
                              type="button"
                              onClick={() => {
                                const fileContent = `=====================================================\nSANDHYA ENTERPRISES MASTER PRODUCTION DELIVERABLE\n=====================================================\nPackage: ${del.name}\nSize: ${del.size}\nOrder Number: #${selectedOrder.orderNumber}\nService: ${selectedOrder.serviceTitle}\nClient: ${selectedOrder.customerName}\nLicensed by: Sandhya Enterprises (${OFFICIAL_TAGLINE_EN})\nTimestamp: ${new Date().toISOString()}\n=====================================================\nFull commercial rights and master source files granted.`;
                                const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
                                const url = URL.createObjectURL(blob);
                                const a = document.createElement('a');
                                a.href = url;
                                a.download = del.name.endsWith('.txt') || del.name.endsWith('.zip') ? del.name : `${del.name}.txt`;
                                document.body.appendChild(a);
                                a.click();
                                document.body.removeChild(a);
                                URL.revokeObjectURL(url);
                                setDownloadNotice(t(`${del.name} ಯಶಸ್ವಿಯಾಗಿ ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ`, `Successfully downloaded ${del.name}`));
                                setTimeout(() => setDownloadNotice(null), 3500);
                              }}
                              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>{t('ಡೌನ್‌ಲೋಡ್', 'Download')}</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => onOpenPaymentModal(selectedOrder, 'balance')}
                              className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs flex items-center gap-1 transition-colors cursor-pointer"
                            >
                              <Lock className="w-3 h-3" />
                              <span>{t('ಅನ್‌ಲಾಕ್ ಮಾಡಲು ಬಾಕಿ ಪಾವತಿಸಿ', 'Pay Balance to Unlock')}</span>
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Upload Requirements / Client Attachments */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900 dark:text-white">
                      {t('ನೀವು ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ದಾಖಲೆಗಳು ಮತ್ತು ಫೈಲ್‌ಗಳು', 'Your Uploaded Requirements & Attachments')}
                    </span>
                    <label className="text-indigo-600 dark:text-indigo-400 font-semibold cursor-pointer hover:underline flex items-center gap-1">
                      <Upload className="w-3 h-3" />
                      <span>{t('ಹೆಚ್ಚಿನ ಫೈಲ್‌ಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ', 'Upload More Files')}</span>
                      <input type="file" onChange={handleFileUpload} className="hidden" />
                    </label>
                  </div>

                  {selectedOrder.files.length === 0 ? (
                    <div className="text-[11px] text-slate-400">
                      {t('ಇನ್ನೂ ಯಾವುದೇ ಫೈಲ್‌ಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಲಾಗಿಲ್ಲ.', 'No attachments uploaded yet.')}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {selectedOrder.files.map((f) => (
                        <div
                          key={f.id}
                          className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between"
                        >
                          <span className="truncate font-medium text-slate-800 dark:text-slate-200">{f.name}</span>
                          <span className="text-[10px] text-slate-400 font-mono ml-2 shrink-0">{f.size}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>

            </div>
          )}

        </div>
      )}

      {/* TAB 2: INVOICES */}
      {activeTab === 'invoices' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ನೀಡಿದ ಅಧಿಕೃತ GST ಇನ್‌ವಾಯ್ಸ್‌ಗಳು', 'Official GST Tax Invoices Issued by Sandhya Enterprises')}
              </h3>
              <p className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400 font-semibold mt-0.5">
                GSTIN: 29CJXPR4809J1Z6 · {t('ಕರ್ನಾಟಕ (ಕೋಡ್ 29)', 'Karnataka (State Code 29)')}
              </p>
            </div>
            <span className="text-xs text-slate-400">
              {t(OFFICIAL_TAGLINE_KN, OFFICIAL_TAGLINE_EN)}
            </span>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                  <tr>
                    <th className="py-3 px-4 text-left font-semibold whitespace-nowrap">{t('ಇನ್‌ವಾಯ್ಸ್ ಸಂಖ್ಯೆ', 'Invoice No')}</th>
                    <th className="py-3 px-4 text-left font-semibold whitespace-nowrap">{t('ಸೇವೆಯ ವಿವರ', 'Service Description')}</th>
                    <th className="py-3 px-4 text-right font-semibold whitespace-nowrap">{t('ಒಟ್ಟು ದರ', 'Total Price')}</th>
                    <th className="py-3 px-4 text-right font-semibold whitespace-nowrap">{t('ಮುಂಗಡ ಪಾವತಿ', 'Advance Settled')}</th>
                    <th className="py-3 px-4 text-right font-semibold whitespace-nowrap">{t('ಸ್ಥಿತಿ', 'Status')}</th>
                    <th className="py-3 px-4 text-center font-semibold whitespace-nowrap">{t('ಕ್ರಿಯೆ', 'Action')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="py-3.5 px-4 font-mono font-bold text-slate-900 dark:text-white whitespace-nowrap">
                        {inv.invoiceNumber}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-slate-700 dark:text-slate-300">
                        {inv.serviceTitle}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-semibold tabular-nums text-slate-900 dark:text-white whitespace-nowrap">
                        ₹{inv.totalAmount.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-semibold tabular-nums text-indigo-600 dark:text-indigo-400 whitespace-nowrap">
                        ₹{inv.advancePaid.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                            inv.paymentStatus === 'fully_paid'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                              : inv.paymentStatus === 'advance_paid'
                              ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
                              : 'bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {inv.paymentStatus === 'fully_paid'
                            ? t('ಪೂರ್ಣ ಪಾವತಿಸಲಾಗಿದೆ', 'fully paid')
                            : inv.paymentStatus === 'advance_paid'
                            ? t('ಮುಂಗಡ ಪಾವತಿಸಲಾಗಿದೆ', 'advance paid')
                            : inv.paymentStatus.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center whitespace-nowrap">
                        <button
                          onClick={() => onOpenInvoiceModal(inv)}
                          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs transition-colors cursor-pointer"
                        >
                          {t('ನೋಡಿ ಮತ್ತು ಪ್ರಿಂಟ್ ಮಾಡಿ', 'View & Print')}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* STEP 4 DATABASE: PAYMENTS LEDGER TAB */}
      {activeTab === 'payments' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {t('ಪರಿಶೀಲಿಸಿದ ಪಾವತಿ ವಹಿವಾಟುಗಳ ಪಟ್ಟಿ', 'Verified Payment Transactions Ledger')}
              </h3>
              <p className="text-xs text-slate-500">
                {t('ನೈಜ-ಸಮಯದ ಪಾವತಿ ವಿವರಗಳು ಮತ್ತು ಬ್ಯಾಂಕ್ ರೆಫರೆನ್ಸ್ IDಗಳು', 'Real-time milestone escrow settlements and banking reference IDs')}
              </p>
            </div>
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
              {t('ಪಾವತಿ ರಕ್ಷಣೆ ಸಕ್ರಿಯವಾಗಿದೆ', 'Escrow Protection Active')}
            </span>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                  <tr>
                    <th className="py-3 px-4 text-left font-semibold whitespace-nowrap">{t('ಪಾವತಿ ID', 'Payment ID')}</th>
                    <th className="py-3 px-4 text-left font-semibold whitespace-nowrap">{t('ಆರ್ಡರ್ ID', 'Order ID')}</th>
                    <th className="py-3 px-4 text-left font-semibold whitespace-nowrap">{t('ಪಾವತಿ ಪ್ರಕಾರ', 'Payment Type')}</th>
                    <th className="py-3 px-4 text-right font-semibold whitespace-nowrap">{t('ಮೊತ್ತ (INR)', 'Amount (INR)')}</th>
                    <th className="py-3 px-4 text-left font-semibold whitespace-nowrap">{t('ವಹಿವಾಟು ರೆಫರೆನ್ಸ್', 'Transaction Reference')}</th>
                    <th className="py-3 px-4 text-center font-semibold whitespace-nowrap">{t('ಸ್ಥಿತಿ', 'Status')}</th>
                    <th className="py-3 px-4 text-right font-semibold whitespace-nowrap">{t('ದಿನಾಂಕ', 'Date')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono text-[11px]">
                  {payments.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white whitespace-nowrap">
                        {p.payment_number}
                      </td>
                      <td className="py-3.5 px-4 text-indigo-600 dark:text-indigo-400 whitespace-nowrap">
                        {p.order_id}
                      </td>
                      <td className="py-3.5 px-4 font-sans capitalize font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">
                        {p.payment_type === 'advance' ? t('ಮುಂಗಡ ಪಾವತಿ', '50% Advance Escrow') : t('ಬಾಕಿ ಮೊತ್ತ', 'Remaining Balance')}
                      </td>
                      <td className="py-3.5 px-4 text-right font-bold text-slate-900 dark:text-white whitespace-nowrap">
                        ₹{p.amount.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3.5 px-4 text-slate-500 font-mono truncate max-w-[200px]" title={p.transaction_reference}>
                        {p.transaction_reference}
                      </td>
                      <td className="py-3.5 px-4 text-center whitespace-nowrap">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 uppercase">
                          {p.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right text-slate-500 font-sans whitespace-nowrap">
                        {new Date(p.paid_at).toLocaleDateString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* STEP 4 DATABASE: REVIEWS & SOCIAL PROOF TAB */}
      {activeTab === 'reviews' && (
        <div className="space-y-6">
          
          {/* Official Google Reviews Prompt Banner */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-950 to-slate-900 border border-indigo-800/60 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold uppercase tracking-wider">
                <Star className="w-4 h-4 fill-amber-400" />
                <span>{t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ Google ಬಿಸಿನೆಸ್ ಪ್ರೊಫೈಲ್', 'Sandhya Enterprises Google Business Profile')}</span>
              </div>
              <h4 className="text-base font-bold">
                {t('ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆ ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಬೆಳವಣಿಗೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ.', 'Your feedback helps Sandhya Enterprises grow.')}
              </h4>
              <p className="text-xs text-slate-300">
                {t(
                  'ಇತರ ಗ್ರಾಹಕರು ನಮ್ಮ ಆನ್‌ಲೈನ್ ಸೇವೆಗಳು ಮತ್ತು ಡಿಜಿಟಲ್ ಪರಿಹಾರಗಳನ್ನು ಕಂಡುಕೊಳ್ಳಲು Google ವಿಮರ್ಶೆಗಳಲ್ಲಿ ನಿಮ್ಮ ಅನುಭವವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.',
                  'Share your experience on Google Reviews to help other customers discover our Online Services & Digital Solutions.'
                )}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={GOOGLE_BUSINESS_PROFILE_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors whitespace-nowrap"
              >
                {t('Google ಬಿಸಿನೆಸ್ ಪ್ರೊಫೈಲ್', 'Google Business Profile')}
              </a>
              <a
                href={GOOGLE_REVIEW_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-colors whitespace-nowrap"
              >
                {t('Google ವಿಮರ್ಶೆ ನೀಡಿ', 'Give Google Review')}
              </a>
            </div>
          </div>

          {/* Review Submission Box */}
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span>{t('ಪರಿಶೀಲಿಸಿದ ಸೇವಾ ವಿಮರ್ಶೆ ಸಲ್ಲಿಸಿ', 'Submit Verified Service Review')}</span>
                </h3>
                <p className="text-xs text-slate-500">
                  {t('ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆ ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಬೆಳವಣಿಗೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ.', 'Your feedback helps Sandhya Enterprises grow.')}
                </p>
              </div>
              <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಗುಣಮಟ್ಟ ಭರವಸೆ', 'Sandhya Enterprises Quality Assurance')}
              </span>
            </div>

            {reviewSuccess && (
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-700 dark:text-emerald-300 font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{reviewSuccess}</span>
              </div>
            )}

            {reviewError && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{reviewError}</span>
              </div>
            )}

            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    {t('ನಿಮ್ಮ ಆರ್ಡರ್ ಆಯ್ಕೆಮಾಡಿ', 'Select Your Engagement Order')}
                  </label>
                  <select
                    value={reviewOrderId}
                    onChange={(e) => setReviewOrderId(e.target.value)}
                    required
                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none"
                  >
                    <option value="">{t('-- ಆರ್ಡರ್ ಆಯ್ಕೆಮಾಡಿ --', '-- Choose an Order --')}</option>
                    {orders.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.orderNumber} - {o.serviceTitle} ({o.status})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    {t('ಸ್ಟಾರ್ ರೇಟಿಂಗ್ (1 - 5)', 'Star Rating (1 - 5)')}
                  </label>
                  <div className="flex items-center gap-1.5 pt-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors"
                      >
                        <Star className={`w-5 h-5 ${star <= reviewRating ? 'text-amber-500 fill-amber-500' : 'text-slate-300 dark:text-slate-600'}`} />
                      </button>
                    ))}
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300 ml-2">
                      {t(`5 ರಲ್ಲಿ ${reviewRating} ಸ್ಟಾರ್`, `${reviewRating} of 5 Stars`)}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  {t('ವಿಮರ್ಶೆಯ ಶೀರ್ಷಿಕೆ', 'Review Headline')}
                </label>
                <input
                  type="text"
                  placeholder={t('ಉದಾ. ಅತ್ಯುತ್ತಮ ವೆಬ್‌ಸೈಟ್ ವಿನ್ಯಾಸ ಮತ್ತು ವೇಗದ ಸೇವೆ', 'e.g. Exceptional web build and responsive support')}
                  value={reviewHeadline}
                  onChange={(e) => setReviewHeadline(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  {t('ನಿಮ್ಮ ಅನುಭವ ಮತ್ತು ವಿವರವಾದ ವಿಮರ್ಶೆ', 'Detailed Experience & Review')}
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder={t(
                    'ಸೇವೆಯ ವೇಗ, ನಮ್ಮ ತಂಡದೊಂದಿಗೆ ಸಂವಹನ ಮತ್ತು ಕೆಲಸದ ಗುಣಮಟ್ಟದ ಬಗ್ಗೆ ಬರೆಯಿರಿ...',
                    'Describe the speed of execution, communication with our team, and quality of deliverables...'
                  )}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={!reviewOrderId || !reviewText.trim()}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-xs shadow-md shadow-indigo-500/20 transition-all cursor-pointer flex items-center gap-2"
              >
                <Star className="w-3.5 h-3.5 fill-white" />
                <span>{t('ವಿಮರ್ಶೆ ಪ್ರಕಟಿಸಿ', 'Publish Verified Review')}</span>
              </button>
            </form>
          </div>

          {/* Published Reviews Grid */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              {t(`ವೇದಿಕೆಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿದ ಗ್ರಾಹಕ ವಿಮರ್ಶೆಗಳು (${reviews.length})`, `Verified Client Reviews on Platform (${reviews.length})`)}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reviews.map((rev) => (
                <div key={rev.id} className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className={`w-3.5 h-3.5 ${s <= rev.rating ? 'text-amber-500 fill-amber-500' : 'text-slate-300'}`} />
                      ))}
                    </div>
                    {rev.is_verified_order && (
                      <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                        {t('ಪರಿಶೀಲಿಸಿದ ಆರ್ಡರ್', 'Verified Order')}
                      </span>
                    )}
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-900 dark:text-white">{rev.headline}</h5>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{rev.review_text}</p>
                  </div>
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{rev.customer_name}</span>
                    <span>{new Date(rev.created_at).toLocaleDateString('en-IN')}</span>
                  </div>
                  {rev.admin_response && (
                    <div className="p-3 bg-indigo-50/50 dark:bg-indigo-950/30 rounded-xl border border-indigo-100 dark:border-indigo-900/50 text-[11px] space-y-1">
                      <div className="font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3 text-indigo-600" />
                        <span>{t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಪ್ರತಿಕ್ರಿಯೆ:', 'Sandhya Enterprises Response:')}</span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400">{rev.admin_response}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* TAB 3: CUSTOMER SUPPORT CHAT & TICKETS */}
      {activeTab === 'support' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Support Ticket List / Creator (Left) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* New Ticket Form */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 text-xs">
              <h3 className="font-bold text-slate-900 dark:text-white">
                {t('ಸಹಾಯ ಟಿಕೆಟ್ ತೆರೆಯಿರಿ', 'Open a Support Ticket')}
              </h3>
              <form onSubmit={handleCreateTicket} className="space-y-3">
                <div>
                  <label className="block text-slate-500 mb-1">{t('ವಿಷಯ', 'Subject')}</label>
                  <input
                    type="text"
                    required
                    placeholder={t('ಉದಾ. ಅರ್ಜಿ ಸ್ಥಿತಿ ಅಥವಾ ವಿನ್ಯಾಸದ ಬಗ್ಗೆ ಮಾಹಿತಿ', 'e.g. Preview revision feedback or status inquiry')}
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-500 mb-1">{t('ಸೇವೆಯ ವಿಭಾಗ', 'Service Category')}</label>
                  <select
                    value={ticketCategory}
                    onChange={(e) => setTicketCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  >
                    <option value="Online Assistance">{t('ಆನ್‌ಲೈನ್ ಸಹಾಯ / ಸೈಬರ್ ಸೇವೆಗಳು', 'Online Assistance / Cyber Services')}</option>
                    <option value="Website Development">{t('ವೆಬ್‌ಸೈಟ್ ಅಭಿವೃದ್ಧಿ', 'Website Development')}</option>
                    <option value="UI/UX Design">{t('ಪೋಸ್ಟರ್ ಮತ್ತು ವಿನ್ಯಾಸ', 'Poster & Creative Design')}</option>
                    <option value="Branding">{t('ಲೋಗೋ ಮತ್ತು ಬ್ರ್ಯಾಂಡಿಂಗ್', 'Branding & Logo')}</option>
                    <option value="Billing & Escrow">{t('ಪಾವತಿ ಮತ್ತು ಇನ್‌ವಾಯ್ಸ್', 'Billing & Payments')}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-500 mb-1">{t('ಸಂದೇಶ', 'Message')}</label>
                  <textarea
                    rows={3}
                    required
                    placeholder={t('ನಮ್ಮ ತಂಡಕ್ಕಾಗಿ ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಅಥವಾ ವಿವರಗಳನ್ನು ಬರೆಯಿರಿ...', 'Provide details for our operations leads...')}
                    value={ticketMessage}
                    onChange={(e) => setTicketMessage(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-colors cursor-pointer"
                >
                  {t('ಸಹಾಯ ಟಿಕೆಟ್ ಸಲ್ಲಿಸಿ', 'Create Support Ticket')}
                </button>
              </form>
            </div>

            {/* Active Tickets List */}
            <div className="space-y-2">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                {t('ನಿಮ್ಮ ಸಹಾಯ ಇತಿಹಾಸ', 'Your Support History')}
              </h4>
              {tickets.map((tk) => (
                <div
                  key={tk.id}
                  onClick={() => setActiveTicketId(tk.id)}
                  className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all text-xs ${
                    activeTicket?.id === tk.id
                      ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/30'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-slate-400">{tk.ticketNumber}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {tk.status}
                    </span>
                  </div>
                  <div className="font-bold text-slate-900 dark:text-white mt-1">
                    {tk.subject}
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Ticket Messages Thread (Right) */}
          {activeTicket && (
            <div className="lg:col-span-7">
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-[520px]">
                
                {/* Thread Header */}
                <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-mono text-slate-400">{activeTicket.ticketNumber}</span>
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm mt-0.5">
                      {activeTicket.subject}
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
                      {activeTicket.category}
                    </span>
                  </div>
                </div>

                {/* Messages Box */}
                <div className="flex-1 overflow-y-auto py-4 space-y-3 text-xs">
                  {activeTicket.messages.map((m) => (
                    <div
                      key={m.id}
                      className={`flex flex-col ${
                        m.sender === 'customer' ? 'items-end' : 'items-start'
                      }`}
                    >
                      <div className="text-[10px] text-slate-400 mb-1 font-semibold">
                        {m.senderName}
                      </div>
                      <div
                        className={`max-w-[85%] p-3 rounded-2xl ${
                          m.sender === 'customer'
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {m.text}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Reply Form */}
                <form onSubmit={handleSendTicketReply} className="pt-3 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                  <input
                    type="text"
                    placeholder={t('ಬೆಂಬಲ ತಂಡಕ್ಕೆ ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಟೈಪ್ ಮಾಡಿ...', 'Type your response to support lead...')}
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    className="flex-1 px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!replyText.trim()}
                    className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer disabled:opacity-40"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>

              </div>
            </div>
          )}

        </div>
      )}

      {/* TAB 6: PROFILE & NOTIFICATIONS */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Customer Profile & Verification Card (Left) */}
          <div className="lg:col-span-6 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5 text-xs">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {t('ಗ್ರಾಹಕರ ಪ್ರೊಫೈಲ್ ಮತ್ತು ಖಾತೆ ಭದ್ರತೆ', 'Customer Profile & Account Security')}
                </h3>
                <p className="text-slate-500 mt-0.5">
                  {t('ನಿಮ್ಮ ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಸಂಪರ್ಕ ವಿವರಗಳು ಮತ್ತು ಇಮೇಲ್ ಪರಿಶೀಲನೆ ಸ್ಥಿತಿಯನ್ನು ನಿರ್ವಹಿಸಿ.', 'Manage your Sandhya Enterprises contact details and email verification status.')}
                </p>
              </div>
              {user?.isEmailVerified ? (
                <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
                  <MailCheck className="w-4 h-4" />
                  <span>{t('ಇಮೇಲ್ ಪರಿಶೀಲಿಸಲಾಗಿದೆ', 'Email Verified')}</span>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    verifyEmail();
                    setProfileSavedNotice(t('ಇಮೇಲ್ ಯಶಸ್ವಿಯಾಗಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ!', 'Email verified successfully!'));
                    setTimeout(() => setProfileSavedNotice(null), 3000);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-bold cursor-pointer"
                >
                  {t('ಈಗಲೇ ಇಮೇಲ್ ಪರಿಶೀಲಿಸಿ', 'Verify Email Now')}
                </button>
              )}
            </div>

            {profileSavedNotice && (
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300 font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>{profileSavedNotice}</span>
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateProfile({
                  name: profileName,
                  phone: profilePhone,
                  company: profileCompany,
                });
                setProfileSavedNotice(t('ಪ್ರೊಫೈಲ್ ಬದಲಾವಣೆಗಳನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ!', 'Profile changes saved successfully!'));
                setTimeout(() => setProfileSavedNotice(null), 3000);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ಪೂರ್ಣ ಹೆಸರು', 'Full Name')}
                </label>
                <input
                  type="text"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ಇಮೇಲ್ ವಿಳಾಸ', 'Email Address')}
                </label>
                <input
                  type="email"
                  readOnly
                  value={user?.email || ''}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-slate-500 font-mono"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t('ಫೋನ್ / WhatsApp', 'Phone / WhatsApp')}
                  </label>
                  <input
                    type="tel"
                    value={profilePhone}
                    onChange={(e) => setProfilePhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t('ಕಂಪನಿ / ವ್ಯವಹಾರದ ಹೆಸರು', 'Company / Business Name')}
                  </label>
                  <input
                    type="text"
                    value={profileCompany}
                    onChange={(e) => setProfileCompany(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                <div className="font-bold text-slate-800 dark:text-slate-200">
                  {t('ಸೂಚನೆಗಳ ಆದ್ಯತೆಗಳು', 'Notification Preferences')}
                </div>
                <label className="flex items-center justify-between cursor-pointer p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                  <span>{t('ಅಡ್ಮಿನ್ ಪೂರ್ವವೀಕ್ಷಣೆ ಅನುಮೋದನೆ ಮತ್ತು ರಸೀದಿಗಳ ಇಮೇಲ್ ನವೀಕರಣಗಳು', 'Email updates for Admin preview approval & receipts')}</span>
                  <input
                    type="checkbox"
                    checked={notifEmailUpdates}
                    onChange={(e) => setNotifEmailUpdates(e.target.checked)}
                    className="accent-indigo-600"
                  />
                </label>
                <label className="flex items-center justify-between cursor-pointer p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40">
                  <span>{t('ಅಂತಿಮ ವಿತರಣೆಗಾಗಿ +91 ಮೊಬೈಲ್‌ಗೆ WhatsApp ಎಚ್ಚರಿಕೆಗಳು', 'WhatsApp alerts on +91 mobile for final delivery')}</span>
                  <input
                    type="checkbox"
                    checked={notifWhatsappUpdates}
                    onChange={(e) => setNotifWhatsappUpdates(e.target.checked)}
                    className="accent-indigo-600"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-colors cursor-pointer"
              >
                {t('ಪ್ರೊಫೈಲ್ ಮತ್ತು ಆದ್ಯತೆಗಳನ್ನು ಉಳಿಸಿ', 'Save Profile & Preferences')}
              </button>
            </form>
          </div>

          {/* Notifications Hub (Right) */}
          <div className="lg:col-span-6 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-indigo-500" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {t(`ಸೂಚನೆಗಳ ಕೇಂದ್ರ (${notifications.length})`, `Notifications Center (${notifications.length})`)}
                </h3>
              </div>
              <span className="text-slate-400">{t('ನೈಜ-ಸಮಯದ ನವೀಕರಣಗಳು', 'Real-Time Updates')}</span>
            </div>

            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {notifications.length === 0 ? (
                <div className="p-6 text-center text-slate-400">
                  {t('ಪ್ರಸ್ತುತ ಯಾವುದೇ ಹೊಸ ಸೂಚನೆಗಳಿಲ್ಲ.', 'No new notifications at the moment.')}
                </div>
              ) : (
                notifications.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => markNotificationRead(n.id)}
                    className={`p-4 rounded-2xl border transition-colors cursor-pointer ${
                      n.read
                        ? 'bg-slate-50/50 dark:bg-slate-800/30 border-slate-200/70 dark:border-slate-800 text-slate-500'
                        : 'bg-indigo-50/40 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800/60 text-slate-900 dark:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold mb-1">
                      <span>{n.title}</span>
                      <span className="text-[10px] font-mono text-slate-400">
                        {new Date(n.createdAt).toLocaleDateString('en-IN')}
                      </span>
                    </div>
                    <p className="text-[11px] leading-relaxed">{n.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      )}

      {downloadNotice && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold px-4 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-2.5 animate-in slide-in-from-bottom-3 duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{downloadNotice}</span>
          <button 
            onClick={() => setDownloadNotice(null)}
            className="text-slate-400 hover:text-white ml-2 text-xs cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

    </div>
  );
};
