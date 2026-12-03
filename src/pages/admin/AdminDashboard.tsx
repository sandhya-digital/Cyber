import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Package, 
  Users, 
  CreditCard, 
  Upload, 
  Sparkles, 
  BarChart3, 
  Settings, 
  FileText, 
  MessageSquare, 
  Check, 
  Search, 
  Download, 
  Plus, 
  Save, 
  Send,
  Database,
  Building2,
  MapPin,
  CheckCircle2,
  Clock,
  AlertCircle,
  Receipt,
  Eye,
  RefreshCw,
  Edit3,
  X,
  Lock,
  PackageCheck,
  Mail,
  MailCheck,
  Megaphone,
  Trash2,
  RotateCcw,
  ExternalLink
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { CustomerProfile, Payment } from '../../types';
import { api } from '../../services/api';
import { ProjectTimeline } from '../../components/common/ProjectTimeline';
import { WatermarkOverlay } from '../../components/common/WatermarkOverlay';
import { BrandLogo } from '../../components/common/BrandLogo';
import { HERO_DIGITAL_URL, POSTER_ALL_CYBER_URL, resolveAssetPath } from '../../utils/assets';
import {
  GOOGLE_POST_CATEGORY_LABELS,
  GoogleBusinessPostCategory,
  CYBER_POSTER_ASSETS,
  OFFICIAL_EMAIL,
  OFFICIAL_TAGLINE_EN,
  OFFICIAL_TAGLINE_KN,
} from '../../data/googlePostsData';

export const AdminDashboard: React.FC = () => {
  const { t } = useLanguage();
  const { systemEmails, dispatchEmail } = useAuth();
  const { 
    orders, 
    services, 
    invoices, 
    tickets, 
    deliverOrder, 
    updateServicePrice, 
    addCustomService, 
    sendTicketMessage,
    refreshData,
    adminApproveDraft,
    generateDraft,
    adminVerifyPaymentApprove,
    adminVerifyPaymentReject,
    adminRejectDraft,
    editOrderDetails,
    releaseFinalFiles,
    sendOrderUpdate,
    googlePosts,
    addGooglePost,
    deleteGooglePost,
    resetGooglePosts,
  } = useData();

  type AdminTab = 'orders' | 'posts' | 'customers' | 'services' | 'payments' | 'tickets' | 'emails' | 'reports' | 'analytics' | 'settings';
  const [activeTab, setActiveTab] = useState<AdminTab>('orders');

  // Google Business Promotion Posts Composer State
  const [newPostCategory, setNewPostCategory] = useState<GoogleBusinessPostCategory>('latest_updates');
  const [newPostImage, setNewPostImage] = useState<string>(CYBER_POSTER_ASSETS[0].image);
  const [newPostTitleEn, setNewPostTitleEn] = useState('');
  const [newPostTitleKn, setNewPostTitleKn] = useState('');
  const [newPostDescEn, setNewPostDescEn] = useState('');
  const [newPostDescKn, setNewPostDescKn] = useState('');
  const [newPostDate, setNewPostDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [newPostBtnLabelEn, setNewPostBtnLabelEn] = useState('Apply Now');
  const [newPostBtnLabelKn, setNewPostBtnLabelKn] = useState('ಈಗಲೇ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ');
  const [newPostBtnLink, setNewPostBtnLink] = useState('tab:applications');
  
  // Deliverable Upload State
  const [selectedOrderId, setSelectedOrderId] = useState<string>(orders[0]?.id || '');
  const [deliverableName, setDeliverableName] = useState('');
  const [deliverableSize, setDeliverableSize] = useState('32.4 MB');

  // Draft Approval & QA State
  const [adminApprovalNotes, setAdminApprovalNotes] = useState('');
  const [approvingDraft, setApprovingDraft] = useState(false);
  const [rejectingDraft, setRejectingDraft] = useState(false);
  const [regeneratingDraft, setRegeneratingDraft] = useState(false);
  const [showDraftCode, setShowDraftCode] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [previewWithWatermark, setPreviewWithWatermark] = useState(true);
  const [showRejectDraftModal, setShowRejectDraftModal] = useState(false);
  const [draftRejectReason, setDraftRejectReason] = useState('');

  // Project Details Editor State
  const [showEditProjectModal, setShowEditProjectModal] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editBudget, setEditBudget] = useState(0);
  const [editReqs, setEditReqs] = useState('');
  const [savingProjectDetails, setSavingProjectDetails] = useState(false);

  // Final Release & Cyber Status Update State
  const [releasingFiles, setReleasingFiles] = useState(false);
  const [statusUpdateNote, setStatusUpdateNote] = useState('');
  const [sendingStatusUpdate, setSendingStatusUpdate] = useState(false);

  // Manual UPI Verification State
  const [viewScreenshotUrl, setViewScreenshotUrl] = useState<string | null>(null);
  const [verifyingPaymentId, setVerifyingPaymentId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState<string>('');
  const [showRejectModalFor, setShowRejectModalFor] = useState<string | null>(null);

  // Customer Management State
  const [customersList, setCustomersList] = useState<CustomerProfile[]>([]);
  const [customerSearch, setCustomerSearch] = useState('');
  const [customerStateFilter, setCustomerStateFilter] = useState('all');
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerProfile | null>(null);

  // Payments State
  const [paymentsList, setPaymentsList] = useState<Payment[]>([]);
  const [paymentFilterType, setPaymentFilterType] = useState<'all' | 'advance' | 'balance'>('all');
  const [paymentSearch, setPaymentSearch] = useState('');

  // Support Ticket Assistant state
  const [selectedTicketId, setSelectedTicketId] = useState<string>(tickets[0]?.id || '');
  const [suggestingReply, setSuggestingReply] = useState(false);
  const [aiDraft, setAiDraft] = useState('');
  const [ticketReplyText, setTicketReplyText] = useState('');

  // Service Edit state
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState<number>(0);
  const [editAdvance, setEditAdvance] = useState<number>(50);

  // New Service state
  const [showNewServiceModal, setShowNewServiceModal] = useState(false);
  const [newSrvTitle, setNewSrvTitle] = useState('');
  const [newSrvCategory, setNewSrvCategory] = useState<'development' | 'design' | 'ai' | 'marketing' | 'document' | 'consulting'>('development');
  const [newSrvPrice, setNewSrvPrice] = useState(19999);
  const [newSrvDays, setNewSrvDays] = useState(7);
  const [newSrvDesc, setNewSrvDesc] = useState('');

  // SEO & Website Settings state
  const [siteTitle, setSiteTitle] = useState(`Sandhya Enterprises – Online Services & Digital Solutions`);
  const [metaDesc, setMetaDesc] = useState('Sandhya Enterprises — ನಿಮ್ಮ ಎಲ್ಲಾ ಆನ್‌ಲೈನ್ ಸೇವೆಗಳಿಗೆ ನಂಬಿಕೆಯ ಸ್ಥಳ. PAN Card Assistance, Aadhaar Services, Certificate & Scholarship Applications, Website Design, Logo Design, Poster & Banner Design, and Google Business Profile Setup.');
  const [keywords, setKeywords] = useState('Sandhya Enterprises, Online Services, Digital Solutions, PAN Card Assistance, Website Design, Logo Design, Poster Design, Google Business Profile Setup');
  const [helplineNumber, setHelplineNumber] = useState('+91 8073407706');
  const [whatsappNumber, setWhatsappNumber] = useState('+91 8073407706');
  const [supportEmail, setSupportEmail] = useState(OFFICIAL_EMAIL);
  const [upiVpa, setUpiVpa] = useState('sandhya@ybl');
  const [defaultAdvancePct, setDefaultAdvancePct] = useState(50);
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Email Management state
  const [emailFilterType, setEmailFilterType] = useState<'all' | 'verification' | 'password_reset' | 'order_update' | 'invoice'>('all');
  const [composeEmailTo, setComposeEmailTo] = useState('');
  const [composeEmailSubject, setComposeEmailSubject] = useState('');
  const [composeEmailType, setComposeEmailType] = useState<'order_update' | 'invoice' | 'verification'>('order_update');
  const [composeEmailBody, setComposeEmailBody] = useState('');

  // Initial load for customers & payments
  useEffect(() => {
    loadCustomersAndPayments();
  }, []);

  const loadCustomersAndPayments = async () => {
    try {
      const [custData, payData] = await Promise.all([
        api.getCustomers().catch(() => []),
        api.getPayments().catch(() => []),
      ]);
      if (Array.isArray(custData)) setCustomersList(custData);
      if (Array.isArray(payData)) setPaymentsList(payData);
    } catch (e) {
      console.warn('Could not load administrative sub-ledgers', e);
    }
  };

  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    await refreshData();
    await loadCustomersAndPayments();
    setTimeout(() => setIsRefreshing(false), 600);
  };

  const handleCreateGooglePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitleEn.trim() || !newPostDescEn.trim()) return;
    addGooglePost({
      category: newPostCategory,
      image: newPostImage.trim() || CYBER_POSTER_ASSETS[0].image,
      title: newPostTitleEn.trim(),
      titleKn: newPostTitleKn.trim() || newPostTitleEn.trim(),
      description: newPostDescEn.trim(),
      descriptionKn: newPostDescKn.trim() || newPostDescEn.trim(),
      date: newPostDate || new Date().toISOString().split('T')[0],
      buttonLabel: newPostBtnLabelEn.trim() || 'Apply Now',
      buttonLabelKn: newPostBtnLabelKn.trim() || newPostBtnLabelEn.trim() || 'ಈಗಲೇ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
      buttonLink: newPostBtnLink.trim() || 'tab:applications',
    });
    setNewPostTitleEn('');
    setNewPostTitleKn('');
    setNewPostDescEn('');
    setNewPostDescKn('');
    setToastMessage(t('ಹೊಸ ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಪೋಸ್ಟ್ ಪ್ರಕಟಿಸಲಾಗಿದೆ!', 'New Google Business promotion post published to Home page!'));
    setTimeout(() => setToastMessage(null), 4000);
  };

  const selectedOrder = orders.find((o) => o.id === selectedOrderId) || orders[0];
  const selectedTicket = tickets.find((t) => t.id === selectedTicketId) || tickets[0];

  const handleUploadDeliverable = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder || !deliverableName.trim()) return;

    await deliverOrder(selectedOrder.id, [
      ...selectedOrder.deliverables,
      {
        id: `del-${Date.now()}`,
        name: deliverableName,
        size: deliverableSize || '25.0 MB',
        uploadedAt: new Date().toISOString().split('T')[0],
        uploadedBy: 'admin',
        url: '#',
        type: 'application/zip',
      },
    ]);

    setDeliverableName('');
    setToastMessage(
      t(
        `ಆರ್ಡರ್ #${selectedOrder.orderNumber} ಗೆ ಡೆಲಿವರಬಲ್ ಸ್ಟೇಜ್ ಮಾಡಲಾಗಿದೆ! ಬಾಕಿ ಪಾವತಿ ಹಂತಕ್ಕೆ ನವೀಕರಿಸಲಾಗಿದೆ.`,
        `Deliverable successfully staged for Order #${selectedOrder.orderNumber}! Status moved to Pending Balance.`
      )
    );
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleAdminApproveDraft = async () => {
    if (!selectedOrder) return;
    setApprovingDraft(true);
    try {
      await adminApproveDraft(selectedOrder.id, adminApprovalNotes || 'Approved by Admin for customer review');
      setToastMessage(
        t(
          `ಡ್ರಾಫ್ಟ್ ಅನುಮೋದಿಸಲಾಗಿದೆ! ವಾಟರ್‌ಮಾರ್ಕ್ ಪೂರ್ವವೀಕ್ಷಣೆ ${selectedOrder.customerName} ಅವರಿಗೆ ಲಭ್ಯವಾಗಿದೆ.`,
          `Draft approved! Watermarked preview is now securely visible to ${selectedOrder.customerName}.`
        )
      );
      setAdminApprovalNotes('');
    } catch (e: any) {
      setToastMessage(e?.message || t('ಡ್ರಾಫ್ಟ್ ಅನುಮೋದಿಸಲು ವಿಫಲವಾಗಿದೆ', 'Failed to approve draft'));
    } finally {
      setApprovingDraft(false);
      setTimeout(() => setToastMessage(null), 4000);
    }
  };

  const handleRegenerateAIDraft = async () => {
    if (!selectedOrder) return;
    setRegeneratingDraft(true);
    try {
      await generateDraft(selectedOrder.id, selectedOrder.lastRevisionRequest || adminApprovalNotes || undefined);
      setToastMessage(
        t(
          `ಆರ್ಡರ್ #${selectedOrder.orderNumber} ಗೆ ಹೊಸ ಸ್ಟುಡಿಯೋ ಡ್ರಾಫ್ಟ್ ಸಿದ್ಧವಾಗಿದೆ! ಆಡಳಿತ ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ.`,
          `New Studio Draft prepared for Order #${selectedOrder.orderNumber}! Retained in Admin QA.`
        )
      );
    } catch (e: any) {
      setToastMessage(e?.message || t('ಪ್ರಾಜೆಕ್ಟ್ ಡ್ರಾಫ್ಟ್ ಸಿದ್ಧಪಡಿಸಲು ವಿಫಲವಾಗಿದೆ', 'Failed to prepare project draft'));
    } finally {
      setRegeneratingDraft(false);
      setTimeout(() => setToastMessage(null), 4000);
    }
  };

  const handleRejectDraft = async () => {
    if (!selectedOrder) return;
    setRejectingDraft(true);
    try {
      await adminRejectDraft(selectedOrder.id, draftRejectReason || 'QA revisions required before customer preview.');
      setShowRejectDraftModal(false);
      setDraftRejectReason('');
      setToastMessage(
        t(
          'ಡ್ರಾಫ್ಟ್ ತಿರಸ್ಕರಿಸಲಾಗಿದೆ. ಗುಣಮಟ್ಟದ ಟಿಪ್ಪಣಿಗಳ ಪ್ರಕಾರ ಪರಿಷ್ಕೃತ ಡ್ರಾಫ್ಟ್ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ.',
          'Draft rejected. Operations studio is preparing revisions per QA notes.'
        )
      );
    } catch (e: any) {
      setToastMessage(e?.message || t('ಡ್ರಾಫ್ಟ್ ತಿರಸ್ಕರಿಸಲು ವಿಫಲವಾಗಿದೆ', 'Failed to reject draft'));
    } finally {
      setRejectingDraft(false);
      setTimeout(() => setToastMessage(null), 4000);
    }
  };

  const handleSaveProjectDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder) return;
    setSavingProjectDetails(true);
    try {
      await editOrderDetails(selectedOrder.id, {
        serviceTitle: editTitle || selectedOrder.serviceTitle,
        totalAmount: editBudget || selectedOrder.totalAmount,
        requirements: editReqs || selectedOrder.requirements,
      });
      setShowEditProjectModal(false);
      setToastMessage(`Project parameters updated for #${selectedOrder.orderNumber}`);
    } catch (e: any) {
      setToastMessage(e?.message || 'Failed to update project details');
    } finally {
      setSavingProjectDetails(false);
      setTimeout(() => setToastMessage(null), 4000);
    }
  };

  const handleReleaseFinalFiles = async () => {
    if (!selectedOrder) return;
    setReleasingFiles(true);
    try {
      await releaseFinalFiles(selectedOrder.id);
      setToastMessage(`Final production deliverables & commercial licenses released for Order #${selectedOrder.orderNumber}! Customer can now download master files.`);
    } catch (e: any) {
      setToastMessage(e?.message || 'Failed to release final files');
    } finally {
      setReleasingFiles(false);
      setTimeout(() => setToastMessage(null), 4000);
    }
  };

  const handleSendOrderUpdate = async (markCompleted = false) => {
    if (!selectedOrder) return;
    setSendingStatusUpdate(true);
    try {
      const msg =
        statusUpdateNote.trim() ||
        (markCompleted
          ? `Your request #${selectedOrder.orderNumber} (${selectedOrder.serviceTitle}) has been completed by Sandhya Enterprises.`
          : `Sandhya Enterprises team has reviewed #${selectedOrder.orderNumber} and posted a progress update.`);
      await sendOrderUpdate(selectedOrder.id, msg, markCompleted);
      setStatusUpdateNote('');
      setToastMessage(
        markCompleted
          ? `Order #${selectedOrder.orderNumber} marked Service Completed and customer notified!`
          : `Customer status update sent for #${selectedOrder.orderNumber}!`
      );
    } catch (e: any) {
      setToastMessage(e?.message || 'Failed to update order status');
    } finally {
      setSendingStatusUpdate(false);
      setTimeout(() => setToastMessage(null), 4000);
    }
  };

  const handleApprovePayment = async (paymentId: string) => {
    setVerifyingPaymentId(paymentId);
    try {
      await adminVerifyPaymentApprove(paymentId, 'Verified against merchant bank statement by Admin');
      await refreshData();
      await loadCustomersAndPayments();
      setToastMessage('Payment successfully confirmed! Order status moved to Work Started.');
    } catch (e: any) {
      setToastMessage(e?.message || 'Failed to approve payment');
    } finally {
      setVerifyingPaymentId(null);
      setTimeout(() => setToastMessage(null), 4000);
    }
  };

  const handleRejectPayment = async (paymentId: string) => {
    setVerifyingPaymentId(paymentId);
    try {
      await adminVerifyPaymentReject(paymentId, rejectReason || 'Transaction reference not found in merchant bank records');
      await refreshData();
      await loadCustomersAndPayments();
      setShowRejectModalFor(null);
      setRejectReason('');
      setToastMessage('Payment marked as rejected. Customer notified to resubmit valid UTR.');
    } catch (e: any) {
      setToastMessage(e?.message || 'Failed to reject payment');
    } finally {
      setVerifyingPaymentId(null);
      setTimeout(() => setToastMessage(null), 4000);
    }
  };

  const handleFetchAiTicketSuggestion = async () => {
    if (!selectedTicket) return;
    setSuggestingReply(true);
    try {
      const lastCustMsg = [...selectedTicket.messages].reverse().find((m) => m.sender === 'customer')?.text || selectedTicket.subject;
      const res = await api.getAITicketReply({
        ticketSubject: selectedTicket.subject,
        customerMessage: lastCustMsg,
        orderStatus: 'in_progress',
      });
      setAiDraft(res.suggestedReply);
      setTicketReplyText(res.suggestedReply);
    } catch {
      const fallback = `Dear ${selectedTicket.customerName}, thank you for contacting Sandhya Enterprises Operations. Your project milestones are progressing on schedule. Our delivery team is verifying final staging assets today. You may also connect with our direct helpline at ${helplineNumber}.`;
      setAiDraft(fallback);
      setTicketReplyText(fallback);
    } finally {
      setSuggestingReply(false);
    }
  };

  const handleSendAdminTicketReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketReplyText.trim() || !selectedTicket) return;
    await sendTicketMessage(selectedTicket.id, ticketReplyText, 'admin', 'Sandhya Enterprises Operations Lead');
    setTicketReplyText('');
    setAiDraft('');
  };

  const handleSaveServicePrice = async (serviceId: string) => {
    await updateServicePrice(serviceId, editPrice, editAdvance);
    setEditingServiceId(null);
  };

  const handleCreateNewService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSrvTitle.trim()) return;
    await addCustomService({
      title: newSrvTitle,
      category: newSrvCategory,
      basePrice: Number(newSrvPrice),
      advancePercentage: 50,
      turnaroundDays: Number(newSrvDays),
      shortDescription: newSrvDesc || 'Custom enterprise digital solution.',
      description: newSrvDesc || 'Enterprise digital solution crafted by Sandhya Enterprises.',
      features: ['Dedicated Project Lead', 'Indian Payment Escrow', 'Milestone Checkpoints'],
      deliverables: ['Production Master Package', 'Commercial Copyright Ownership'],
    });
    setNewSrvTitle('');
    setNewSrvDesc('');
    setShowNewServiceModal(false);
  };

  const handleExportBackup = async () => {
    const backup = await api.getBackup();
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sandhya_enterprises_backup_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleExportPaymentsCSV = () => {
    const headers = ['Payment ID', 'Order ID', 'Amount INR', 'Type', 'Method', 'Transaction Ref (UPI RRN)', 'Status', 'Date'];
    const rows = paymentsList.map(p => [
      p.payment_number,
      p.order_id,
      p.amount,
      p.payment_type,
      p.payment_method,
      `"${p.transaction_reference}"`,
      p.status,
      p.paid_at
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `sandhya_enterprises_payments_ledger_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportGSTReportCSV = () => {
    const headers = ['Supplier GSTIN', 'Invoice Number', 'Order Number', 'Client Name', 'Taxable Value INR', '18% GST (INR)', 'Total Amount (INR)', 'Status', 'Issued Date'];
    const rows = invoices.map(inv => [
      '29CJXPR4809J1Z6',
      inv.invoiceNumber,
      inv.orderNumber,
      `"${inv.customerName}"`,
      Math.round(inv.totalAmount / 1.18),
      inv.taxGst,
      inv.totalAmount,
      inv.paymentStatus,
      inv.issuedAt.split('T')[0]
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `sandhya_enterprises_gst_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filtered Customers
  const filteredCustomers = customersList.filter(c => {
    const matchesSearch = c.company_name.toLowerCase().includes(customerSearch.toLowerCase()) ||
      c.city.toLowerCase().includes(customerSearch.toLowerCase()) ||
      (c.gstin && c.gstin.toLowerCase().includes(customerSearch.toLowerCase()));
    const matchesState = customerStateFilter === 'all' || c.state === customerStateFilter;
    return matchesSearch && matchesState;
  });

  // Filtered Payments
  const filteredPayments = paymentsList.filter(p => {
    const matchesType = paymentFilterType === 'all' || p.payment_type === paymentFilterType;
    const matchesSearch = p.payment_number.toLowerCase().includes(paymentSearch.toLowerCase()) ||
      p.transaction_reference.toLowerCase().includes(paymentSearch.toLowerCase()) ||
      p.order_id.toLowerCase().includes(paymentSearch.toLowerCase());
    return matchesType && matchesSearch;
  });

  // Financial Calculations for Reports
  const totalInvoicedAmount = invoices.reduce((s, i) => s + i.totalAmount, 0);
  const totalGSTCollected = invoices.reduce((s, i) => s + i.taxGst, 0);
  const totalAdvanceSettled = invoices.reduce((s, i) => s + i.advancePaid, 0);
  const totalBalanceSettled = invoices.reduce((s, i) => s + i.balancePaid, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-slate-900 border border-slate-800 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex items-start gap-4 relative z-10">
          <BrandLogo size="md" className="hidden sm:inline-flex mt-0.5" />
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-amber-400 font-semibold">
              <Shield className="w-4 h-4" />
              <span>{t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಕಾರ್ಯಾಚರಣೆ ಕನ್ಸೋಲ್', 'Sandhya Enterprises Operations Console')}</span>
              <span aria-hidden="true">·</span>
              <span>{t('ಆಡಳಿತ ನಿಯಂತ್ರಣ', 'Master Administrative Authority')}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಆಡಳಿತ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್', 'Sandhya Enterprises Admin Dashboard')}
            </h1>
            <p className="text-xs text-slate-400">
              {t(
                'ಗ್ರಾಹಕರ ಪೂರ್ವವೀಕ್ಷಣೆಗೂ ಮುನ್ನ ಪ್ರಾಜೆಕ್ಟ್ ಡ್ರಾಫ್ಟ್ ಪರಿಶೀಲಿಸಿ, UPI ಪಾವತಿ ದೃಢೀಕರಿಸಿ, ಅಂತಿಮ ಫೈಲ್ ಬಿಡುಗಡೆ ಮಾಡಿ ಮತ್ತು ಗ್ರಾಹಕರ ವಿನಂತಿಗಳನ್ನು ನಿರ್ವಹಿಸಿ.',
                'Review project drafts before client previews, verify manual UPI payments, release final files, manage customer emails, and monitor service metrics.'
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0 relative z-10">
          <button
            onClick={handleManualRefresh}
            className="p-2.5 rounded-xl border border-slate-700 hover:bg-slate-800 text-slate-300 transition-colors cursor-pointer"
            title={t('ಎಲ್ಲಾ ಡೇಟಾ ರಿಫ್ರೆಶ್ ಮಾಡಿ', 'Refresh All Database Ledgers')}
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-indigo-400' : ''}`} />
          </button>

          <button
            onClick={handleExportBackup}
            className="px-4 py-2.5 rounded-xl border border-slate-700 hover:bg-slate-800 text-xs font-semibold text-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Database className="w-3.5 h-3.5 text-indigo-400" />
            <span>{t('ಡೇಟಾಬೇಸ್ JSON ರಫ್ತು', 'Export Database JSON')}</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs (All 9 Modules) */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold overflow-x-auto pb-1 scrollbar-none">
        
        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-3 px-3 transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'orders'
              ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>{t(`ಆರ್ಡರ್‌ಗಳು ಮತ್ತು ಡೆಲಿವರಿ (${orders.length})`, `Orders & Deliverables (${orders.length})`)}</span>
        </button>

        <button
          onClick={() => setActiveTab('posts')}
          className={`pb-3 px-3 transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'posts'
              ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Megaphone className="w-4 h-4" />
          <span>{t(`ಗೂಗಲ್ ಪೋಸ್ಟ್‌ಗಳು (${googlePosts.length})`, `Google Posts (${googlePosts.length})`)}</span>
        </button>

        <button
          onClick={() => setActiveTab('customers')}
          className={`pb-3 px-3 transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'customers'
              ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>{t(`ಗ್ರಾಹಕರ ನಿರ್ವಹಣೆ (${customersList.length})`, `Manage Customers (${customersList.length})`)}</span>
        </button>

        <button
          onClick={() => setActiveTab('services')}
          className={`pb-3 px-3 transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'services'
              ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>{t(`ಸೇವೆಗಳು ಮತ್ತು ದರಗಳು (${services.length})`, `Services & Pricing (${services.length})`)}</span>
        </button>

        <button
          onClick={() => setActiveTab('payments')}
          className={`pb-3 px-3 transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'payments'
              ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <CreditCard className="w-4 h-4" />
          <span>{t(`ಪಾವತಿ ಖಾತೆ (${paymentsList.length})`, `Payments Ledger (${paymentsList.length})`)}</span>
        </button>

        <button
          onClick={() => setActiveTab('tickets')}
          className={`pb-3 px-3 transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'tickets'
              ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>{t(`ಗ್ರಾಹಕ ಬೆಂಬಲ (${tickets.length})`, `Customer Support Chat (${tickets.length})`)}</span>
        </button>

        <button
          onClick={() => setActiveTab('emails')}
          className={`pb-3 px-3 transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'emails'
              ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Mail className="w-4 h-4" />
          <span>{t(`ಇಮೇಲ್ ನಿರ್ವಹಣೆ (${systemEmails.length})`, `Email Management (${systemEmails.length})`)}</span>
        </button>

        <button
          onClick={() => setActiveTab('reports')}
          className={`pb-3 px-3 transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'reports'
              ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Receipt className="w-4 h-4" />
          <span>{t('ಹಣಕಾಸು ಮತ್ತು GST ವರದಿ', 'Financial & GST Reports')}</span>
        </button>

        <button
          onClick={() => setActiveTab('analytics')}
          className={`pb-3 px-3 transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'analytics'
              ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>{t('ವ್ಯಾಪಾರ ವಿಶ್ಲೇಷಣೆ', 'Business Analytics')}</span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`pb-3 px-3 transition-colors border-b-2 cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'settings'
              ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>{t('ವೆಬ್‌ಸೈಟ್ ಮತ್ತು SEO ಸೆಟ್ಟಿಂಗ್‌ಗಳು', 'Website & SEO Settings')}</span>
        </button>
      </div>

      {/* =========================================================================
          TAB 1: ORDERS & DELIVERABLE UPLOADS
      ========================================================================= */}
      {activeTab === 'orders' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Order List Table (Left) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t(`ಸಕ್ರಿಯ ಗ್ರಾಹಕ ಆರ್ಡರ್‌ಗಳು (${orders.length})`, `Active Client Orders Queue (${orders.length})`)}
              </h3>
              <span className="text-[11px] text-slate-400 font-mono">
                {t('ನಿರ್ವಹಿಸಲು ಆರ್ಡರ್ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ', 'Click an order to manage deliverables')}
              </span>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-xs min-w-[540px]">
                  <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                    <tr>
                      <th className="py-3 px-4 text-left font-semibold">{t('ಆರ್ಡರ್', 'Order')}</th>
                      <th className="py-3 px-4 text-left font-semibold">{t('ಗ್ರಾಹಕ', 'Client')}</th>
                      <th className="py-3 px-4 text-right font-semibold">{t('ಒಟ್ಟು ಮೊತ್ತ', 'Total INR')}</th>
                      <th className="py-3 px-4 text-right font-semibold">{t('ಸ್ಥಿತಿ', 'Status')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {orders.map((ord) => (
                      <tr
                        key={ord.id}
                        onClick={() => setSelectedOrderId(ord.id)}
                        className={`cursor-pointer transition-colors ${
                          selectedOrder?.id === ord.id
                            ? 'bg-indigo-50/50 dark:bg-indigo-950/40'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                        }`}
                      >
                        <td className="py-3 px-4 font-mono font-bold text-slate-900 dark:text-white">
                          #{ord.orderNumber}
                          <div className="text-[11px] font-normal text-slate-500">{ord.serviceTitle}</div>
                        </td>
                        <td className="py-3 px-4 text-slate-700 dark:text-slate-300">
                          {ord.customerName}
                          <div className="text-[10px] text-slate-400">{ord.customerPhone}</div>
                        </td>
                        <td className="py-3 px-4 text-right font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
                          ₹{ord.totalAmount.toLocaleString('en-IN')}
                          <div className="text-[10px] text-slate-400">{t('ಮುಂಗಡ', 'Adv')}: ₹{ord.advanceAmount.toLocaleString('en-IN')}</div>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                              ord.status === 'completed'
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                : ord.status === 'pending_balance'
                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                                : ord.status === 'pending_verification'
                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300'
                                : ord.status === 'draft_ready_for_admin'
                                ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300'
                                : ord.status === 'admin_review'
                                ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300'
                                : ord.status === 'preview_ready'
                                ? 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300'
                                : ord.status === 'revision_requested'
                                ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                                : ord.status === 'in_progress'
                                ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
                                : 'bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
                            }`}
                          >
                            {ord.status === 'pending_verification'
                              ? t('ಪಾವತಿ ಪರಿಶೀಲನೆ', 'Payment Verif.')
                              : ord.status === 'draft_ready_for_admin'
                              ? t('QA ಪರಿಶೀಲನೆ ಬಾಕಿ', 'Admin QA Req')
                              : ord.status === 'preview_ready'
                              ? t('ಪೂರ್ವವೀಕ್ಷಣೆ ಕಳುಹಿಸಲಾಗಿದೆ', 'Preview Sent')
                              : ord.status === 'revision_requested'
                              ? t('ತಿದ್ದುಪಡಿ ವಿನಂತಿ', 'Revision Req')
                              : ord.status === 'completed'
                              ? t('ಸೇವೆ ಪೂರ್ಣಗೊಂಡಿದೆ', 'Completed')
                              : ord.status.replace(/_/g, ' ')}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Deliverable Uploader & Milestone Modifier (Right) */}
          {selectedOrder && (
            <div className="lg:col-span-5 space-y-6">

              {/* 8-Stage Project Workflow Timeline */}
              <ProjectTimeline order={selectedOrder} />

              {/* ==============================================================
                  ONLINE ASSISTANCE & CUSTOMER STATUS UPDATE DESK
                  Workflow: Admin Receives Request -> Admin Reviews -> Customer Gets Update -> Service Completed
              ============================================================== */}
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {t('ಗ್ರಾಹಕ ಮಾಹಿತಿ ಮತ್ತು ಸೇವಾ ಪೂರ್ಣಗೊಳಿಸುವಿಕೆ', 'Customer Update & Service Completion')}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {t(
                        'ಪೋರ್ಟಲ್ ಮಾರ್ಗದರ್ಶನ, ದಾಖಲೆ ಪರಿಶೀಲನೆ ಸ್ಥಿತಿ ಕಳುಹಿಸಿ ಅಥವಾ ಆನ್‌ಲೈನ್ ಸೇವೆ ಪೂರ್ಣಗೊಂಡಿದೆ ಎಂದು ಗುರುತಿಸಿ.',
                        'Send portal guidance, document review status, or mark Online Cyber / Digital requests as completed.'
                      )}
                    </p>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    {t('ಕಾರ್ಯಾಚರಣೆ ವಿಭಾಗ', 'Operations Desk')}
                  </span>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t('ಗ್ರಾಹಕರಿಗೆ ಮಾಹಿತಿ / ಮಾರ್ಗದರ್ಶನ ಟಿಪ್ಪಣಿ', 'Update / Guidance Note for Customer')}
                  </label>
                  <textarea
                    rows={2}
                    value={statusUpdateNote}
                    onChange={(e) => setStatusUpdateNote(e.target.value)}
                    placeholder={t('ಉದಾ: ದಾಖಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗಿದೆ. ಮುಂದಿನ ಹಂತದ ಮಾಹಿತಿಯನ್ನು ನಮೂದಿಸಿ.', 'e.g. Documents verified. Next processing update and acknowledgement details.')}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={sendingStatusUpdate}
                    onClick={() => handleSendOrderUpdate(false)}
                    className="py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{sendingStatusUpdate ? t('ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...', 'Sending...') : t('ಗ್ರಾಹಕರಿಗೆ ಮಾಹಿತಿ ಕಳುಹಿಸಿ', 'Send Update to Customer')}</span>
                  </button>

                  <button
                    type="button"
                    disabled={sendingStatusUpdate || selectedOrder.status === 'completed'}
                    onClick={() => handleSendOrderUpdate(true)}
                    className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 dark:disabled:bg-slate-800 disabled:text-slate-400 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>
                      {selectedOrder.status === 'completed'
                        ? t('ಸೇವೆ ಪೂರ್ಣಗೊಂಡಿದೆ', 'Service Completed')
                        : t('ಪೂರ್ಣಗೊಂಡಿದೆ ಎಂದು ಗುರುತಿಸಿ', 'Mark Service Completed')}
                    </span>
                  </button>
                </div>
              </div>
              
              {/* ==============================================================
                  MANUAL UPI PAYMENT VERIFICATION DESK (IF PENDING)
                  Workflow: Customer submits payment -> Admin manually verifies -> Payment Confirmed -> Work Started
              ============================================================== */}
              {selectedOrder.status === 'pending_verification' && (
                <div className="p-6 rounded-3xl bg-amber-50/80 dark:bg-amber-950/40 border-2 border-amber-300 dark:border-amber-700 shadow-sm space-y-4 text-xs">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300 flex items-center justify-center font-bold">
                        <Clock className="w-4 h-4 animate-spin" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-amber-950 dark:text-amber-100">
                          {t('UPI ಪಾವತಿ ಆಡಳಿತ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ', 'UPI Payment Awaiting Admin Verification')}
                        </h3>
                        <p className="text-[11px] text-amber-700 dark:text-amber-300 mt-0.5">
                          {t('ಗ್ರಾಹಕರು ಬ್ಯಾಂಕ್ UTR ಸಲ್ಲಿಸಿದ್ದಾರೆ. ಕೆಲಸ ಪ್ರಾರಂಭಿಸಲು ಆಡಳಿತಗಾರರು ದೃಢೀಕರಿಸಬೇಕು.', 'Customer submitted bank UTR. Only Admin can confirm payment to commence work.')}
                        </p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-200 dark:bg-amber-900 text-amber-900 dark:text-amber-200">
                      {t('ಪರಿಶೀಲನೆ ಬಾಕಿ', 'Pending Verification')}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-800/80 space-y-2">
                    <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                      <span className="text-slate-500">{t('ವಹಿವಾಟು ID / UTR:', 'Transaction ID / UTR:')}</span>
                      <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                        {selectedOrder.paymentSubmission?.utrNumber || 'Submitted'}
                      </span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                      <span className="text-slate-500">{t('ದೃಢೀಕರಿಸಬೇಕಾದ ಮೊತ್ತ:', 'Amount to Confirm:')}</span>
                      <span className="font-mono font-bold text-slate-900 dark:text-white">
                        ₹{(selectedOrder.paymentSubmission?.amount || selectedOrder.advanceAmount).toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                      <span className="text-slate-500">{t('ಗ್ರಾಹಕ ಸಂಪರ್ಕ:', 'Customer Contact:')}</span>
                      <span className="text-slate-700 dark:text-slate-300">
                        {selectedOrder.customerName} ({selectedOrder.customerPhone})
                      </span>
                    </div>
                    {selectedOrder.paymentSubmission?.screenshotUrl && (
                      <div className="flex justify-between py-1 items-center">
                        <span className="text-slate-500">{t('ಪಾವತಿ ಸ್ಕ್ರೀನ್‌ಶಾಟ್:', 'Payment Screenshot:')}</span>
                        <button
                          type="button"
                          onClick={() => setViewScreenshotUrl(selectedOrder.paymentSubmission!.screenshotUrl!)}
                          className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>{t('ಪುರಾವೆ ವೀಕ್ಷಿಸಿ', 'View Uploaded Proof')}</span>
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      disabled={verifyingPaymentId !== null}
                      onClick={() => {
                        const pid = selectedOrder.paymentSubmission?.id || paymentsList.find(p => p.order_id === selectedOrder.id)?.id || 'pay-latest';
                        handleApprovePayment(pid);
                      }}
                      className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{verifyingPaymentId ? t('ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...', 'Verifying...') : t('ದೃಢೀಕರಿಸಿ ಮತ್ತು ಕೆಲಸ ಪ್ರಾರಂಭಿಸಿ', 'Verify & Start Work')}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const pid = selectedOrder.paymentSubmission?.id || paymentsList.find(p => p.order_id === selectedOrder.id)?.id || 'pay-latest';
                        setShowRejectModalFor(pid);
                      }}
                      className="py-2.5 px-3 rounded-xl bg-rose-100 hover:bg-rose-200 dark:bg-rose-950 dark:hover:bg-rose-900 text-rose-700 dark:text-rose-300 font-bold text-xs border border-rose-200 dark:border-rose-800 transition-colors cursor-pointer"
                    >
                      {t('UTR ತಿರಸ್ಕರಿಸಿ', 'Reject UTR')}
                    </button>
                  </div>
                </div>
              )}
              
              {/* ==============================================================
                  STUDIO DRAFT REVIEW & QUALITY GOVERNANCE DESK
                  Rule: Draft is sent ONLY to Admin Dashboard for review.
                  After Admin approval, watermarked preview is unlocked for customer.
              ============================================================== */}
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5 text-xs">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
                      <Shield className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
                          {t('ಪ್ರಾಜೆಕ್ಟ್ ಡ್ರಾಫ್ಟ್ ಪರಿಶೀಲನೆ ಮತ್ತು ಗುಣಮಟ್ಟ ನಿಯಂತ್ರಣ', 'Project Draft Review & Quality Governance')}
                        </h3>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                          {t('ಕಡ್ಡಾಯ QA ಗೇಟ್', 'Mandatory QA Gate')}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {t(
                          'ಕಟ್ಟುನಿಟ್ಟಾದ ನಿಯಮ: ಗ್ರಾಹಕರ ಪೂರ್ವವೀಕ್ಷಣೆ ಬಿಡುಗಡೆಗೆ ಮುನ್ನ ಪ್ರತಿ ಡ್ರಾಫ್ಟ್ ಅನ್ನು ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಆಡಳಿತ ತಂಡವು ಪರಿಶೀಲಿಸುತ್ತದೆ.',
                          'Strict Policy: Every project draft undergoes Sandhya Enterprises Admin QA review before customer preview release.'
                        )}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Governance Flow Banner */}
                <div className="p-3 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200/60 dark:border-indigo-800/40 text-[11px] space-y-1.5">
                  <div className="flex items-center justify-between font-semibold text-indigo-900 dark:text-indigo-200 gap-2 flex-wrap">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                      {t('ಡ್ರಾಫ್ಟ್ ಆವೃತ್ತಿ', 'Draft Pipeline')}: v{selectedOrder.activeDraftVersion || (selectedOrder.aiDrafts?.length || 1)}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      selectedOrder.previewUnlockedForCustomer
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300'
                    }`}>
                      {selectedOrder.previewUnlockedForCustomer
                        ? t('ಗ್ರಾಹಕರಿಗೆ ವಾಟರ್‌ಮಾರ್ಕ್ ಪೂರ್ವವೀಕ್ಷಣೆ ಸಕ್ರಿಯ', 'Watermarked Preview Active for Client')
                        : t('ಆಡಳಿತಕ್ಕೆ ಮಾತ್ರ ಲಭ್ಯ', 'Locked from Client (Admin Only)')}
                    </span>
                  </div>
                  <p className="text-indigo-700 dark:text-indigo-300 text-[10px]">
                    {selectedOrder.previewUnlockedForCustomer 
                      ? t('ಗ್ರಾಹಕರು ಈಗ ವಾಟರ್‌ಮಾರ್ಕ್ ಪೂರ್ವವೀಕ್ಷಣೆಯನ್ನು ಪರಿಶೀಲಿಸಿ ಅನುಮೋದನೆ ಅಥವಾ ತಿದ್ದುಪಡಿ ಕೋರಬಹುದು.', 'The client can currently review the watermarked 480p preview and submit approval or revision requests.')
                      : t('ಈ ಆರಂಭಿಕ ಡ್ರಾಫ್ಟ್ ಆಡಳಿತ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಮಾತ್ರ ಕಾಣಿಸುತ್ತದೆ. ನೀವು ಅನುಮೋದಿಸುವವರೆಗೆ ಗ್ರಾಹಕರಿಗೆ ಕಾಣಿಸುವುದಿಲ್ಲ.', 'This initial draft is exclusively visible in the Admin Dashboard. The client cannot see this work until you approve it.')}
                  </p>
                </div>

                {/* Revision Alert if Customer Requested Changes */}
                {selectedOrder.lastRevisionRequest && (
                  <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 space-y-1 text-[11px]">
                    <div className="flex items-center gap-1.5 font-bold text-rose-800 dark:text-rose-300">
                      <AlertCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                      <span>{t('ಗ್ರಾಹಕರು ಕೇಳಿದ ತಿದ್ದುಪಡಿಗಳು:', 'Customer Requested Revisions:')}</span>
                    </div>
                    <p className="text-rose-700 dark:text-rose-200 italic font-sans bg-white/70 dark:bg-slate-900/70 p-2 rounded-xl border border-rose-200/60 dark:border-rose-900/60">
                      "{selectedOrder.lastRevisionRequest}"
                    </p>
                    <p className="text-[10px] text-rose-600 dark:text-rose-400 mt-1">
                      {t('ಗ್ರಾಹಕರಿಗೆ ಕಳುಹಿಸುವ ಮೊದಲು ಈ ತಿದ್ದುಪಡಿಗಳನ್ನು ಕೆಳಗೆ ಪರಿಶೀಲಿಸಿ.', 'Updated draft incorporates this feedback. Review below before releasing preview to client.')}
                    </p>
                  </div>
                )}

                {/* Draft details */}
                {(() => {
                  const currentDraft = selectedOrder.aiDrafts && selectedOrder.aiDrafts.length > 0
                    ? selectedOrder.aiDrafts[selectedOrder.aiDrafts.length - 1]
                    : null;

                  if (!currentDraft) {
                    return (
                      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-center space-y-3">
                        <Shield className="w-8 h-8 text-slate-400 mx-auto" />
                        <div>
                          <p className="font-semibold text-slate-700 dark:text-slate-300">{t('ಇನ್ನೂ ಯಾವುದೇ ಡ್ರಾಫ್ಟ್ ಸಿದ್ಧವಾಗಿಲ್ಲ', 'No Draft Generated Yet')}</p>
                          <p className="text-[11px] text-slate-400 mt-0.5">{t('ಗ್ರಾಹಕರ ಅವಶ್ಯಕತೆಗಳ ಆಧಾರದ ಮೇಲೆ ಮೊದಲ ಪ್ರಾಜೆಕ್ಟ್ ಡ್ರಾಫ್ಟ್ ಸಿದ್ಧಪಡಿಸಿ.', 'Prepare initial project draft based on customer brief requirements.')}</p>
                        </div>
                        <button
                          type="button"
                          onClick={handleRegenerateAIDraft}
                          disabled={regeneratingDraft}
                          className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow transition-all flex items-center justify-center gap-1.5 mx-auto cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>{regeneratingDraft ? t('ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...', 'Preparing Draft...') : t('ಮೊದಲ ಡ್ರಾಫ್ಟ್ ಸಿದ್ಧಪಡಿಸಿ', 'Prepare First Draft')}</span>
                        </button>
                      </div>
                    );
                  }

                  return (
                    <div className="space-y-3">
                      <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-2">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                            {currentDraft.title} (v{currentDraft.version})
                          </span>
                          <span className="text-slate-400 font-mono text-[10px]">
                            {new Date(currentDraft.generatedAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                          {currentDraft.summary}
                        </p>

                        {/* Low-res thumbnail & Watermark Notice preview */}
                        {currentDraft.previewImageUrl && (
                          <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-900/10 dark:bg-slate-950 max-h-48 flex items-center justify-center">
                            <img
                              src={resolveAssetPath(currentDraft.previewImageUrl)}
                              alt="Draft Preview"
                              className="w-full h-40 object-cover filter blur-[0.4px] contrast-95"
                            />
                            <div className="absolute inset-0 bg-slate-950/30 flex items-center justify-center pointer-events-none">
                              <span className="px-3 py-1 rounded bg-slate-950/70 border border-white/20 text-white font-mono text-[10px] font-bold tracking-widest uppercase">
                                {t('ವಾಟರ್‌ಮಾರ್ಕ್ ರಕ್ಷಿತ', 'Watermark Protected')}
                              </span>
                            </div>
                          </div>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100 dark:border-slate-800">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setPreviewWithWatermark(true);
                                setShowPreviewModal(true);
                              }}
                              className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold hover:bg-indigo-100 text-[11px] flex items-center gap-1 cursor-pointer border border-indigo-200 dark:border-indigo-800"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>{t('ಪೂರ್ವವೀಕ್ಷಣೆ ವಿಂಡೋ', 'Interactive Preview Modal')}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setEditTitle(selectedOrder.serviceTitle);
                                setEditBudget(selectedOrder.totalAmount);
                                setEditReqs(selectedOrder.requirements);
                                setShowEditProjectModal(true);
                              }}
                              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-200 text-[11px] flex items-center gap-1 cursor-pointer"
                            >
                              <Edit3 className="w-3 h-3" />
                              <span>{t('ವಿವರ ತಿದ್ದುಪಡಿ', 'Edit Parameters')}</span>
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => setShowDraftCode(!showDraftCode)}
                            className="text-[11px] font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 flex items-center gap-1 cursor-pointer"
                          >
                            <span>{showDraftCode ? t('ವಿನ್ಯಾಸ ಮರೆಮಾಡಿ', 'Hide Blueprint') : t('ವಿನ್ಯಾಸ ಪರಿಶೀಲಿಸಿ', 'Inspect Architecture')}</span>
                          </button>
                        </div>

                        {showDraftCode && (
                          <div className="mt-2 p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-[10px] max-h-56 overflow-y-auto leading-relaxed border border-slate-800">
                            <pre className="whitespace-pre-wrap">{currentDraft.content}</pre>
                          </div>
                        )}
                      </div>

                      {/* Admin Quality Approval Form */}
                      <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                        <div>
                          <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                            {t('ಆಡಳಿತ QA ಟಿಪ್ಪಣಿಗಳು', 'Admin QA Notes / Feedback')}
                          </label>
                          <input
                            type="text"
                            placeholder={t('ಉದಾ: ವಿನ್ಯಾಸ ಮತ್ತು ಬಣ್ಣಗಳು ಪರಿಶೀಲಿಸಲಾಗಿದೆ. ಗ್ರಾಹಕರ ಪೂರ್ವವೀಕ್ಷಣೆಗೆ ಸಿದ್ಧ.', 'e.g. Verified typography, responsive layout, brand colors. Ready for customer review.')}
                            value={adminApprovalNotes}
                            onChange={(e) => setAdminApprovalNotes(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                          <button
                            type="button"
                            onClick={handleAdminApproveDraft}
                            disabled={approvingDraft || (selectedOrder.previewUnlockedForCustomer && currentDraft.adminStatus === 'approved')}
                            className={`py-2.5 px-3 rounded-xl font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                              selectedOrder.previewUnlockedForCustomer && currentDraft.adminStatus === 'approved'
                                ? 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500 cursor-not-allowed'
                                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>
                              {approvingDraft 
                                ? t('ಅನುಮೋದಿಸಲಾಗುತ್ತಿದೆ...', 'Approving...') 
                                : selectedOrder.previewUnlockedForCustomer && currentDraft.adminStatus === 'approved'
                                ? t('ಪೂರ್ವವೀಕ್ಷಣೆ ಸಕ್ರಿಯ', 'Preview Active') 
                                : t('ಅನುಮೋದಿಸಿ ಮತ್ತು ಕಳುಹಿಸಿ', 'Approve & Send Preview')}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setShowRejectDraftModal(true)}
                            className="py-2.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-900 text-rose-700 dark:text-rose-300 font-bold text-xs border border-rose-200 dark:border-rose-800 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{t('ಡ್ರಾಫ್ಟ್ ತಿರಸ್ಕರಿಸಿ', 'Reject Draft')}</span>
                          </button>

                          <button
                            type="button"
                            onClick={handleRegenerateAIDraft}
                            disabled={regeneratingDraft}
                            className="py-2.5 px-3 rounded-xl bg-purple-100 hover:bg-purple-200 dark:bg-purple-950/70 dark:hover:bg-purple-900 text-purple-700 dark:text-purple-300 font-bold text-xs border border-purple-200 dark:border-purple-800 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <RefreshCw className={`w-3.5 h-3.5 ${regeneratingDraft ? 'animate-spin' : ''}`} />
                            <span>{regeneratingDraft ? t('ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...', 'Preparing...') : t('ಮರುಸಿದ್ಧಪಡಿಸಿ', 'Prepare Revised Draft')}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* ==============================================================
                  FINAL DELIVERY & PRODUCTION RELEASE DESK
                  Requirements: Customer approves preview -> Payment verified -> Admin clicks "Release Final Files" -> Customer downloads
              ============================================================== */}
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                      <PackageCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {t('ಅಂತಿಮ ಫೈಲ್ ಬಿಡುಗಡೆ ಗೇಟ್', 'Final Delivery Release Gate')}
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {t('ವಾಟರ್‌ಮಾರ್ಕ್ ರಹಿತ ಉತ್ಪಾದನಾ ಫೈಲ್‌ಗಳು ಮತ್ತು ಪರವಾನಗಿಗಳನ್ನು ಬಿಡುಗಡೆ ಮಾಡಿ.', 'Release unwatermarked production files and commercial copyright licenses.')}
                      </p>
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                    selectedOrder.finalFilesReleased || selectedOrder.status === 'completed'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}>
                    {selectedOrder.finalFilesReleased || selectedOrder.status === 'completed' ? t('ಬಿಡುಗಡೆಯಾಗಿದೆ', 'Delivered') : t('ಗೇಟ್ ಬಾಕಿ', 'Pending Gate')}
                  </span>
                </div>

                {/* Readiness Checks */}
                <div className="grid grid-cols-2 gap-2 text-[11px] p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-1.5">
                    {selectedOrder.status === 'pending_balance' || selectedOrder.status === 'completed' || selectedOrder.aiDrafts?.some(d => d.customerApproved) ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : (
                      <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                    <span className={selectedOrder.status === 'pending_balance' || selectedOrder.status === 'completed' ? 'font-bold text-slate-800 dark:text-slate-200' : 'text-slate-500'}>
                      1. {t('ಪೂರ್ವವೀಕ್ಷಣೆ ಅನುಮೋದಿತ', 'Preview Approved')}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {selectedOrder.isBalancePaid || selectedOrder.status === 'completed' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    ) : (
                      <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                    <span className={selectedOrder.isBalancePaid || selectedOrder.status === 'completed' ? 'font-bold text-slate-800 dark:text-slate-200' : 'text-slate-500'}>
                      2. {t('ಪಾವತಿ ದೃಢೀಕೃತ', 'Payment Verified')}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={releasingFiles || selectedOrder.finalFilesReleased || selectedOrder.status === 'completed'}
                  onClick={handleReleaseFinalFiles}
                  className={`w-full py-3 px-4 rounded-2xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    selectedOrder.finalFilesReleased || selectedOrder.status === 'completed'
                      ? 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500 cursor-not-allowed'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20 hover:scale-[1.01]'
                  }`}
                >
                  <PackageCheck className="w-4 h-4" />
                  <span>
                    {releasingFiles 
                      ? t('ಫೈಲ್‌ಗಳನ್ನು ಬಿಡುಗಡೆ ಮಾಡಲಾಗುತ್ತಿದೆ...', 'Releasing Production Master Files...') 
                      : selectedOrder.finalFilesReleased || selectedOrder.status === 'completed'
                      ? t('ಅಂತಿಮ ಫೈಲ್‌ಗಳು ಗ್ರಾಹಕರಿಗೆ ಲಭ್ಯವಿವೆ', 'Production Files Released to Customer')
                      : t('ಅಂತಿಮ ಫೈಲ್‌ಗಳನ್ನು ಬಿಡುಗಡೆ ಮಾಡಿ', 'Release Final Files (Customer Can Download)')}
                  </span>
                </button>
              </div>

              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5 text-xs">
                
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>{t('ಆರ್ಡರ್', 'Order')} #{selectedOrder.orderNumber}</span>
                    <span className="text-indigo-600 dark:text-indigo-400 font-bold">{selectedOrder.progressPercentage}% {t('ಪೂರ್ಣ', 'Complete')}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1">
                    {t('ಡೆಲಿವರಬಲ್ ಅಪ್‌ಲೋಡ್ ಮತ್ತು ಬಿಡುಗಡೆ', 'Deliverable Upload & Release')}
                  </h3>
                  <p className="text-slate-500 mt-1">
                    {t(
                      `${selectedOrder.customerName} ಅವರಿಗಾಗಿ ಪೂರ್ಣಗೊಂಡ ಫೈಲ್‌ಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ. ಇದು ಸ್ಥಿತಿಯನ್ನು ಬಾಕಿ ಪಾವತಿಗೆ ನವೀಕರಿಸುತ್ತದೆ.`,
                      `Upload completed master packages for ${selectedOrder.customerName}. This automatically updates status to Pending Balance so the client can settle the remaining payment to unlock files.`
                    )}
                  </p>
                </div>

                {/* Brief & Requirements */}
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 space-y-1">
                  <span className="font-semibold text-slate-700 dark:text-slate-300 block">{t('ಗ್ರಾಹಕರ ವಿವರಣೆ:', 'Customer Brief Requirements:')}</span>
                  <p className="text-slate-600 dark:text-slate-400 italic text-[11px]">{selectedOrder.requirements}</p>
                </div>

                {/* Form to stage deliverable */}
                <form onSubmit={handleUploadDeliverable} className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t('ಡೆಲಿವರಬಲ್ ಪ್ಯಾಕೇಜ್ ಹೆಸರು', 'Deliverable Package Title')}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Master_Production_Package_v1.zip"
                      value={deliverableName}
                      onChange={(e) => setDeliverableName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t('ಫೈಲ್ ಗಾತ್ರ', 'Package Size Note')}
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 48.5 MB"
                      value={deliverableSize}
                      onChange={(e) => setDeliverableSize(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{t('ಡೆಲಿವರಬಲ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ತಿಳಿಸಿ', 'Upload Deliverables & Notify Client')}</span>
                  </button>
                </form>

                {/* Staged Deliverables List */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  <div className="font-semibold text-slate-700 dark:text-slate-300">
                    {t(`ಪ್ರಸ್ತುತ ಸ್ಟೇಜ್ ಮಾಡಿದ ಫೈಲ್‌ಗಳು (${selectedOrder.deliverables.length})`, `Currently Staged Deliverables (${selectedOrder.deliverables.length})`)}
                  </div>
                  {selectedOrder.deliverables.length === 0 ? (
                    <p className="text-slate-400 italic text-[11px]">{t('ಇನ್ನೂ ಯಾವುದೇ ಫೈಲ್‌ಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಲಾಗಿಲ್ಲ.', 'No deliverables staged yet. Fill the form above.')}</p>
                  ) : (
                    selectedOrder.deliverables.map((del) => (
                      <div
                        key={del.id}
                        className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-between"
                      >
                        <span className="font-medium truncate text-slate-800 dark:text-slate-200">{del.name}</span>
                        <span className="text-slate-400 font-mono ml-2 shrink-0">{del.size}</span>
                      </div>
                    ))
                  )}
                </div>

              </div>

            </div>
          )}

        </div>
      )}

      {/* =========================================================================
          TAB: GOOGLE BUSINESS PROMOTION POSTS MANAGER
      ========================================================================= */}
      {activeTab === 'posts' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Publish New Google Business Post Form */}
          <form
            onSubmit={handleCreateGooglePost}
            className="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Megaphone className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <span>{t('ಹೊಸ ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಪೋಸ್ಟ್ ಸೇರಿಸಿ', 'Publish Google Business Post')}</span>
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {t('ಮುಖಪುಟದ Google ಪ್ರಚಾರ ವಿಭಾಗದಲ್ಲಿ ತಕ್ಷಣ ಕಾಣಿಸುತ್ತದೆ.', 'Publishes directly to the Home Page Google Business Updates section.')}
                </p>
              </div>
              <button
                type="button"
                onClick={resetGooglePosts}
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1 cursor-pointer"
                title={t('ಡೀಫಾಲ್ಟ್ ಪೋಸ್ಟ್‌ಗಳನ್ನು ಮರುಸ್ಥಾಪಿಸಿ', 'Reset default posts')}
              >
                <RotateCcw className="w-3 h-3" />
                <span>{t('ರೀಸೆಟ್', 'Reset')}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ವಿಭಾಗ', 'Post Category')}
                </label>
                <select
                  value={newPostCategory}
                  onChange={(e) => setNewPostCategory(e.target.value as GoogleBusinessPostCategory)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                >
                  {(Object.keys(GOOGLE_POST_CATEGORY_LABELS) as GoogleBusinessPostCategory[]).map((cat) => (
                    <option key={cat} value={cat}>
                      {t(GOOGLE_POST_CATEGORY_LABELS[cat].kn, GOOGLE_POST_CATEGORY_LABELS[cat].en)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ದಿನಾಂಕ', 'Post Date')}
                </label>
                <input
                  type="date"
                  required
                  value={newPostDate}
                  onChange={(e) => setNewPostDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t('ಪೋಸ್ಟ್ ಚಿತ್ರದ URL ಅಥವಾ ಪೋಸ್ಟರ್ ಆಯ್ಕೆಮಾಡಿ', 'Post Image Path / URL')}
              </label>
              <input
                type="text"
                required
                value={newPostImage}
                onChange={(e) => setNewPostImage(e.target.value)}
                placeholder={POSTER_ALL_CYBER_URL}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono text-[11px]"
              />
              <div className="flex flex-wrap gap-1.5 mt-2">
                {CYBER_POSTER_ASSETS.map((poster) => (
                  <button
                    key={poster.id}
                    type="button"
                    onClick={() => setNewPostImage(poster.image)}
                    className={`px-2 py-1 rounded-md border text-[10px] font-medium cursor-pointer ${
                      newPostImage === poster.image
                        ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {poster.title}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setNewPostImage(HERO_DIGITAL_URL)}
                  className={`px-2 py-1 rounded-md border text-[10px] font-medium cursor-pointer ${
                    newPostImage === HERO_DIGITAL_URL
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Digital Solutions Banner
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ಶೀರ್ಷಿಕೆ (English)', 'Post Title (English)')}
                </label>
                <input
                  type="text"
                  required
                  value={newPostTitleEn}
                  onChange={(e) => setNewPostTitleEn(e.target.value)}
                  placeholder="e.g. Scholarship Applications Open"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ಶೀರ್ಷಿಕೆ (ಕನ್ನಡ - ಐಚ್ಛಿಕ)', 'Post Title (Kannada - Optional)')}
                </label>
                <input
                  type="text"
                  value={newPostTitleKn}
                  onChange={(e) => setNewPostTitleKn(e.target.value)}
                  placeholder="ಉದಾ: ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿಗಳು ಆರಂಭ"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t('ವಿವರಣೆ (English)', 'Description (English)')}
              </label>
              <textarea
                rows={2}
                required
                value={newPostDescEn}
                onChange={(e) => setNewPostDescEn(e.target.value)}
                placeholder="Write a clear update, customer notice, or offer description..."
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t('ವಿವರಣೆ (ಕನ್ನಡ - ಐಚ್ಛಿಕ)', 'Description (Kannada - Optional)')}
              </label>
              <textarea
                rows={2}
                value={newPostDescKn}
                onChange={(e) => setNewPostDescKn(e.target.value)}
                placeholder="ಕನ್ನಡದಲ್ಲಿ ಪೋಸ್ಟ್ ವಿವರಣೆ..."
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ಬಟನ್ ಹೆಸರು (English)', 'Button Label (EN)')}
                </label>
                <input
                  type="text"
                  value={newPostBtnLabelEn}
                  onChange={(e) => setNewPostBtnLabelEn(e.target.value)}
                  placeholder="Apply Now"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ಬಟನ್ ಲಿಂಕ್', 'Button Link')}
                </label>
                <input
                  type="text"
                  value={newPostBtnLink}
                  onChange={(e) => setNewPostBtnLink(e.target.value)}
                  placeholder="tab:applications or https://..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono text-[11px]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{t('ಪೋಸ್ಟ್ ಪ್ರಕಟಿಸಿ', 'Publish Google Business Post')}</span>
            </button>
          </form>

          {/* Active Published Posts List */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {t(`ಪ್ರಕಟಿತ ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಪೋಸ್ಟ್‌ಗಳು (${googlePosts.length})`, `Published Google Business Posts (${googlePosts.length})`)}
              </h3>
              <span className="text-[11px] text-slate-500">
                {t('ಮುಖಪುಟದಲ್ಲಿ ಲೈವ್ ಆಗಿ ಕಾಣಿಸುತ್ತದೆ', 'Live on Public Home Page')}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {googlePosts.map((post) => (
                <div
                  key={post.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm flex flex-col"
                >
                  <div className="h-36 bg-slate-100 dark:bg-slate-800 overflow-hidden relative">
                    <img
                      src={resolveAssetPath(post.image)}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/95 dark:bg-slate-900/95 text-indigo-700 dark:text-indigo-300 shadow-sm">
                      {t(
                        GOOGLE_POST_CATEGORY_LABELS[post.category].kn,
                        GOOGLE_POST_CATEGORY_LABELS[post.category].en
                      )}
                    </span>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3 text-xs">
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-mono text-slate-400">{post.date}</div>
                      <h4 className="font-bold text-slate-900 dark:text-white line-clamp-2">
                        {t(post.titleKn, post.title)}
                      </h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 line-clamp-2">
                        {t(post.descriptionKn, post.description)}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 truncate">
                        <ExternalLink className="w-3 h-3 shrink-0" />
                        <span className="truncate">{t(post.buttonLabelKn, post.buttonLabel)} ({post.buttonLink})</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => deleteGooglePost(post.id)}
                        className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors cursor-pointer shrink-0"
                        title={t('ಪೋಸ್ಟ್ ಅಳಿಸಿ', 'Delete Post')}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 2: MANAGE CUSTOMERS
      ========================================================================= */}
      {activeTab === 'customers' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {t('ಗ್ರಾಹಕರು ಮತ್ತು ಉದ್ಯಮಗಳ ಪಟ್ಟಿ', 'Customer & Enterprise Business Directory')}
              </h3>
              <p className="text-xs text-slate-500">
                {t(
                  'ಡಿಜಿಟಲ್ ಸೇವೆಗಳನ್ನು ಆರ್ಡರ್ ಮಾಡಿದ ನೋಂದಾಯಿತ ಗ್ರಾಹಕರು ಹಾಗೂ ವಹಿವಾಟು ವಿವರಗಳು.',
                  'Registered clients ordering digital services across India, with verified GSTIN and spend records.'
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Search */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder={t('ಕಂಪನಿ ಅಥವಾ GSTIN ಹುಡುಕಿ...', 'Search by company, GSTIN...')}
                  value={customerSearch}
                  onChange={(e) => setCustomerSearch(e.target.value)}
                  className="pl-8 pr-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>

              {/* State Filter */}
              <select
                value={customerStateFilter}
                onChange={(e) => setCustomerStateFilter(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
              >
                <option value="all">{t('ಎಲ್ಲಾ ರಾಜ್ಯಗಳು', 'All States')}</option>
                <option value="Karnataka">Karnataka</option>
                <option value="Maharashtra">Maharashtra</option>
                <option value="Delhi">Delhi</option>
                <option value="West Bengal">West Bengal</option>
                <option value="Rajasthan">Rajasthan</option>
              </select>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-xs min-w-[680px]">
                <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                  <tr>
                    <th className="py-3 px-4 text-left font-semibold">{t('ಕಂಪನಿ / ಗ್ರಾಹಕ', 'Company / Business')}</th>
                    <th className="py-3 px-4 text-left font-semibold">GSTIN</th>
                    <th className="py-3 px-4 text-left font-semibold">{t('ಸ್ಥಳ', 'Location')}</th>
                    <th className="py-3 px-4 text-right font-semibold">{t('ಆರ್ಡರ್‌ಗಳು', 'Orders Count')}</th>
                    <th className="py-3 px-4 text-right font-semibold">{t('ಒಟ್ಟು ವೆಚ್ಚ (INR)', 'Total Spent (INR)')}</th>
                    <th className="py-3 px-4 text-center font-semibold">{t('ಸ್ಥಿತಿ', 'Status')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredCustomers.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-6 text-center text-slate-400">
                        {t('ಹೊಂದಿಕೆಯಾಗುವ ಗ್ರಾಹಕರ ಖಾತೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ.', 'No matching customer accounts found.')}
                      </td>
                    </tr>
                  ) : (
                    filteredCustomers.map((cust) => (
                      <tr key={cust.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                          <div className="flex items-center gap-2">
                            <Building2 className="w-4 h-4 text-indigo-500 shrink-0" />
                            <div>
                              <div>{cust.company_name}</div>
                              <div className="text-[11px] font-normal text-slate-400">ID: {cust.id}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 font-mono text-slate-700 dark:text-slate-300">
                          {cust.gstin ? (
                            <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                              {cust.gstin}
                            </span>
                          ) : (
                            <span className="text-slate-400 italic">{t('ನೋಂದಾಯಿತವಲ್ಲ', 'Unregistered')}</span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                            <span>{cust.city}, {cust.state}</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono font-bold text-slate-900 dark:text-white">
                          {cust.orders_count} {t('ಆರ್ಡರ್‌ಗಳು', 'Orders')}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                          ₹{cust.total_spent.toLocaleString('en-IN')}
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                            {t('ದೃಢೀಕೃತ', 'Verified')}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 3: SERVICES & PRICING MANAGEMENT
      ========================================================================= */}
      {activeTab === 'services' && (
        <div className="space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {t('ಲೈವ್ ಸೇವೆಗಳು ಮತ್ತು ದರ ಪಟ್ಟಿ', 'Live Services & Commercial Pricing Matrix')}
              </h3>
              <p className="text-xs text-slate-500">
                {t('ಮೂಲ ಬೆಲೆಗಳು, ಮುಂಗಡ ಶೇಕಡಾವಾರು ಮತ್ತು ವಿತರಣಾ ಸಮಯವನ್ನು ತಕ್ಷಣವೇ ನವೀಕರಿಸಿ.', 'Update base prices, escrow advance percentages, and delivery SLAs in real time.')}
              </p>
            </div>

            <button
              onClick={() => setShowNewServiceModal(true)}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>{t('ಹೊಸ ಸೇವೆ ಸೇರಿಸಿ', 'Add New Service')}</span>
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-xs min-w-[660px]">
                <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                  <tr>
                    <th className="py-3 px-4 text-left font-semibold">{t('ಸೇವೆಯ ಹೆಸರು', 'Service Name')}</th>
                    <th className="py-3 px-4 text-left font-semibold">{t('ವಿಭಾಗ', 'Category')}</th>
                    <th className="py-3 px-4 text-right font-semibold">{t('ಸಮಯ', 'Turnaround')}</th>
                    <th className="py-3 px-4 text-right font-semibold">{t('ಮೂಲ ಬೆಲೆ (INR)', 'Base Price (INR)')}</th>
                    <th className="py-3 px-4 text-right font-semibold">{t('ಮುಂಗಡ %', 'Advance %')}</th>
                    <th className="py-3 px-4 text-center font-semibold">{t('ಕ್ರಿಯೆ', 'Action')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {services.map((srv) => (
                    <tr key={srv.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                        {srv.title}
                      </td>
                      <td className="py-3.5 px-4 uppercase text-[10px] font-mono text-slate-500">
                        {srv.category}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-600 dark:text-slate-300">
                        {srv.turnaroundDays} {t('ದಿನಗಳು', 'Days')}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums font-bold text-slate-900 dark:text-white">
                        {editingServiceId === srv.id ? (
                          <input
                            type="number"
                            value={editPrice}
                            onChange={(e) => setEditPrice(Number(e.target.value))}
                            className="w-24 px-2 py-1 text-right rounded border border-indigo-500 bg-white dark:bg-slate-800 text-xs"
                          />
                        ) : (
                          `₹${srv.basePrice.toLocaleString('en-IN')}`
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                        {editingServiceId === srv.id ? (
                          <input
                            type="number"
                            value={editAdvance}
                            onChange={(e) => setEditAdvance(Number(e.target.value))}
                            className="w-16 px-2 py-1 text-right rounded border border-indigo-500 bg-white dark:bg-slate-800 text-xs"
                          />
                        ) : (
                          `${srv.advancePercentage}%`
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        {editingServiceId === srv.id ? (
                          <button
                            onClick={() => handleSaveServicePrice(srv.id)}
                            className="px-3 py-1 rounded-lg bg-emerald-600 text-white font-bold text-[11px] hover:bg-emerald-700 cursor-pointer"
                          >
                            {t('ಉಳಿಸಿ', 'Save')}
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              setEditingServiceId(srv.id);
                              setEditPrice(srv.basePrice);
                              setEditAdvance(srv.advancePercentage);
                            }}
                            className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-[11px] cursor-pointer"
                          >
                            {t('ತಿದ್ದುಪಡಿ', 'Edit')}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Add Service Modal */}
          {showNewServiceModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-150">
              <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 space-y-4 text-xs">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">{t('ಪಟ್ಟಿಗೆ ಹೊಸ ಸೇವೆ ಸೇರಿಸಿ', 'Add New Service to Catalog')}</h4>
                  <button onClick={() => setShowNewServiceModal(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                    ✕
                  </button>
                </div>
                <form onSubmit={handleCreateNewService} className="space-y-3">
                  <div>
                    <label className="block text-slate-500 mb-1">{t('ಸೇವೆಯ ಹೆಸರು *', 'Service Title *')}</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Custom Business Web Portal"
                      value={newSrvTitle}
                      onChange={(e) => setNewSrvTitle(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-500 mb-1">{t('ವಿಭಾಗ', 'Category')}</label>
                      <select
                        value={newSrvCategory}
                        onChange={(e) => setNewSrvCategory(e.target.value as any)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                      >
                        <option value="development">{t('ವೆಬ್ ಸೊಲ್ಯೂಷನ್ಸ್', 'Web Solutions')}</option>
                        <option value="design">{t('ಕ್ರಿಯೇಟಿವ್ ವಿನ್ಯಾಸ', 'Creative Design')}</option>
                        <option value="ai">{t('ವ್ಯಾಪಾರ ಪರಿಹಾರಗಳು', 'Business Solutions')}</option>
                        <option value="marketing">{t('ಸೋಷಿಯಲ್ ಮತ್ತು ಡಿಜಿಟಲ್ ಮಾರ್ಕೆಟಿಂಗ್', 'Social & Digital Marketing')}</option>
                        <option value="document">{t('ಡಿಜಿಟಲ್ ದಾಖಲೆ ಸೇವೆಗಳು', 'Digital Document Services')}</option>
                        <option value="consulting">{t('ಸಲಹೆ ಮತ್ತು ನೆರವು', 'Consulting & Assistance')}</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-500 mb-1">{t('ಮೂಲ ಬೆಲೆ (INR)', 'Base Price (INR)')}</label>
                      <input
                        type="number"
                        value={newSrvPrice}
                        onChange={(e) => setNewSrvPrice(Number(e.target.value))}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-500 mb-1">{t('ವಿತರಣಾ ಸಮಯ (ದಿನಗಳು)', 'Delivery Time (Days)')}</label>
                    <input
                      type="number"
                      value={newSrvDays}
                      onChange={(e) => setNewSrvDays(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-500 mb-1">{t('ಸಂಕ್ಷಿಪ್ತ ವಿವರಣೆ', 'Short Description')}</label>
                    <textarea
                      rows={2}
                      value={newSrvDesc}
                      onChange={(e) => setNewSrvDesc(e.target.value)}
                      placeholder={t('ಸೇವೆಯ ಸಂಕ್ಷಿಪ್ತ ವಿವರ...', 'Brief summary of value proposition...')}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs cursor-pointer"
                  >
                    {t('ಸಾರ್ವಜನಿಕ ಪಟ್ಟಿಗೆ ಸೇವೆ ಸೇರಿಸಿ', 'Add Service to Public Directory')}
                  </button>
                </form>
              </div>
            </div>
          )}

        </div>
      )}

      {/* =========================================================================
          TAB 4: MANAGE PAYMENTS & ESCROW LEDGER
      ========================================================================= */}
      {activeTab === 'payments' && (
        <div className="space-y-6">
          
          {/* Summary Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">{t('ಒಟ್ಟು ವಹಿವಾಟು (GMV)', 'Total Platform GMV')}</span>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums">
                ₹{totalInvoicedAmount.toLocaleString('en-IN')}
              </div>
              <span className="text-[10px] text-emerald-600 font-semibold">{t('ಎಲ್ಲಾ ಡಿಜಿಟಲ್ ಆರ್ಡರ್‌ಗಳಿಂದ', 'Across all digital orders')}</span>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">{t('ಮುಂಗಡ ಎಸ್ಕ್ರೋ ಪಾವತಿ', 'Advance Escrow Held')}</span>
              <div className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 font-mono tabular-nums">
                ₹{totalAdvanceSettled.toLocaleString('en-IN')}
              </div>
              <span className="text-[10px] text-slate-400">{t('ಕೆಲಸ ಆರಂಭಕ್ಕೂ ಮುನ್ನ', 'Locked before start')}</span>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">{t('ಪಾವತಿಸಿದ ಬಾಕಿ ಮೊತ್ತ', 'Settled Balance Funds')}</span>
              <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono tabular-nums">
                ₹{totalBalanceSettled.toLocaleString('en-IN')}
              </div>
              <span className="text-[10px] text-emerald-600 font-semibold">{t('ಪೂರ್ಣ ಬಿಡುಗಡೆ ಪೂರ್ಣಗೊಂಡಿದೆ', 'Full releases completed')}</span>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">{t('ಬಾಕಿ ಪಾವತಿ ನಿರೀಕ್ಷೆ', 'Pending Balance Pipeline')}</span>
              <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400 font-mono tabular-nums">
                ₹{orders.filter(o => o.status === 'pending_balance').reduce((s, o) => s + o.remainingAmount, 0).toLocaleString('en-IN')}
              </div>
              <span className="text-[10px] text-amber-600 font-semibold">{t('ಪಾವತಿ ನಂತರ ಫೈಲ್ ಬಿಡುಗಡೆ', 'Files held in escrow')}</span>
            </div>
          </div>

          {/* ==============================================================
              PENDING MANUAL UPI VERIFICATION QUEUE
              Rule: Only Admin can approve payment after verifying against bank records.
          ============================================================== */}
          {(() => {
            const pendingList = paymentsList.filter(
              (p) => p.status === 'pending_verification' || p.status === 'pending'
            );

            if (pendingList.length === 0) return null;

            return (
              <div className="p-6 rounded-3xl bg-amber-50/70 dark:bg-amber-950/30 border-2 border-amber-300 dark:border-amber-800 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300 flex items-center justify-center font-bold">
                      <Clock className="w-4 h-4 animate-spin" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-amber-950 dark:text-amber-100 flex items-center gap-2 flex-wrap">
                        <span>{t(`ಹಸ್ತಚಾಲಿತ UPI ಪರಿಶೀಲನೆ ಸರತಿ (${pendingList.length})`, `Manual UPI Verification Queue (${pendingList.length})`)}</span>
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-200 dark:bg-amber-900 text-amber-900 dark:text-amber-200 uppercase">
                          {t('ಕ್ರಮ ಅಗತ್ಯವಿದೆ', 'Action Required')}
                        </span>
                      </h3>
                      <p className="text-xs text-amber-700 dark:text-amber-300 mt-0.5">
                        {t(
                          'ಕೆಲಸ ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು ಗ್ರಾಹಕರ UTR ಸಂಖ್ಯೆಯನ್ನು ನಿಮ್ಮ ಬ್ಯಾಂಕ್ / PhonePe ವಹಿವಾಟಿನೊಂದಿಗೆ ಪರಿಶೀಲಿಸಿ.',
                          'Verify customer transaction UTRs against your HDFC Bank / PhonePe merchant statement before confirming and starting work.'
                        )}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pendingList.map((p) => {
                    const linkedOrd = orders.find((o) => o.id === p.order_id);
                    return (
                      <div
                        key={p.id}
                        className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-800/80 shadow-sm space-y-3 text-xs"
                      >
                        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                          <span className="font-mono font-bold text-slate-900 dark:text-white">
                            {p.payment_number}
                          </span>
                          <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400 text-sm">
                            ₹{p.amount.toLocaleString('en-IN')}
                          </span>
                        </div>

                        <div className="space-y-1.5 text-[11px]">
                          <div className="flex justify-between">
                            <span className="text-slate-500">{t('ಗ್ರಾಹಕ:', 'Client:')}</span>
                            <span className="font-semibold text-slate-800 dark:text-slate-200">
                              {p.customer_name || linkedOrd?.customerName || 'Client'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">{t('ಸಂಪರ್ಕ:', 'Contact:')}</span>
                            <span className="font-mono text-slate-700 dark:text-slate-300">
                              {p.customer_phone || linkedOrd?.customerPhone || 'N/A'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">{t('ಆರ್ಡರ್:', 'Order:')}</span>
                            <span className="font-mono text-indigo-600 dark:text-indigo-400">
                              #{linkedOrd?.orderNumber || p.order_id}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">{t('ವಹಿವಾಟು ID / UTR:', 'Transaction ID / UTR:')}</span>
                            <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 select-all">
                              {p.utr_number || p.transaction_reference}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">{t('ವಿಧಾನ:', 'Method:')}</span>
                            <span className="text-slate-700 dark:text-slate-300">{p.gateway}</span>
                          </div>
                          {p.screenshot_url && (
                            <div className="flex justify-between items-center pt-1 border-t border-slate-100 dark:border-slate-800">
                              <span className="text-slate-500">{t('ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಪುರಾವೆ:', 'Screenshot Proof:')}</span>
                              <button
                                type="button"
                                onClick={() => setViewScreenshotUrl(p.screenshot_url!)}
                                className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>{t('ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ವೀಕ್ಷಿಸಿ', 'Inspect Screenshot')}</span>
                              </button>
                            </div>
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-100 dark:border-slate-800">
                          <button
                            type="button"
                            disabled={verifyingPaymentId === p.id}
                            onClick={() => handleApprovePayment(p.id)}
                            className="py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-1 cursor-pointer disabled:opacity-50"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>{verifyingPaymentId === p.id ? t('ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...', 'Verifying...') : t('ದೃಢೀಕರಿಸಿ ಮತ್ತು ಆರಂಭಿಸಿ', 'Verify & Start Work')}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setShowRejectModalFor(p.id)}
                            className="py-2 px-3 rounded-xl bg-rose-100 hover:bg-rose-200 dark:bg-rose-950 dark:hover:bg-rose-900 text-rose-700 dark:text-rose-300 font-bold text-xs transition-colors cursor-pointer"
                          >
                            {t('ತಿರಸ್ಕರಿಸಿ', 'Reject')}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {t('ಲೈವ್ ಪಾವತಿ ಖಾತೆ', 'Live Milestone Payments Ledger')}
              </h3>
              <p className="text-xs text-slate-500">
                {t('ಪರಿಶೀಲಿಸಿದ UPI ಉಲ್ಲೇಖಗಳು, ಮುಂಗಡ ಮತ್ತು ಬಾಕಿ ಪಾವತಿ ವಿವರಗಳು.', 'Audited UPI references, escrow captures, and balance clearances.')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder={t('ಪಾವತಿ ಅಥವಾ UPI ಹುಡುಕಿ...', 'Search payment or UPI...')}
                  value={paymentSearch}
                  onChange={(e) => setPaymentSearch(e.target.value)}
                  className="pl-8 pr-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <select
                value={paymentFilterType}
                onChange={(e) => setPaymentFilterType(e.target.value as any)}
                className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
              >
                <option value="all">{t('ಎಲ್ಲಾ ಪಾವತಿ ವಿಧಗಳು', 'All Payment Types')}</option>
                <option value="advance">{t('ಮುಂಗಡ ಎಸ್ಕ್ರೋ (50%)', 'Advance Escrow (50%)')}</option>
                <option value="balance">{t('ಬಾಕಿ ಪಾವತಿ', 'Balance Settlement')}</option>
              </select>

              <button
                onClick={handleExportPaymentsCSV}
                className="px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-bold text-xs flex items-center gap-1.5 cursor-pointer hover:bg-indigo-100 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t('CSV ರಫ್ತು', 'Export CSV')}</span>
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-xs min-w-[700px]">
                <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                  <tr>
                    <th className="py-3 px-4 text-left font-semibold">{t('ವಹಿವಾಟು ID', 'Transaction ID')}</th>
                    <th className="py-3 px-4 text-left font-semibold">{t('ಆರ್ಡರ್', 'Order')}</th>
                    <th className="py-3 px-4 text-left font-semibold">{t('ಪಾವತಿ ವಿಧ', 'Payment Type')}</th>
                    <th className="py-3 px-4 text-left font-semibold">{t('ಗೇಟ್‌ವೇ ಮತ್ತು UTR ಉಲ್ಲೇಖ', 'Gateway & Reference (UPI RRN)')}</th>
                    <th className="py-3 px-4 text-right font-semibold">{t('ಮೊತ್ತ (INR)', 'Amount (INR)')}</th>
                    <th className="py-3 px-4 text-center font-semibold">{t('ಸ್ಥಿತಿ', 'Status')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredPayments.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-6 text-center text-slate-400">
                        {t('ಖಾತೆಯಲ್ಲಿ ಯಾವುದೇ ಪಾವತಿಗಳು ಕಂಡುಬಂದಿಲ್ಲ.', 'No matching payments found in ledger.')}
                      </td>
                    </tr>
                  ) : (
                    filteredPayments.map((pay) => (
                      <tr key={pay.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                        <td className="py-3.5 px-4 font-mono font-bold text-slate-900 dark:text-white">
                          {pay.payment_number}
                          <div className="text-[10px] text-slate-400">{pay.paid_at.split('T')[0]}</div>
                        </td>
                        <td className="py-3.5 px-4 font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                          {pay.order_id}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                            pay.payment_type === 'advance'
                              ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
                              : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          }`}>
                            {pay.payment_type === 'advance' ? t('50% ಮುಂಗಡ', '50% Advance Escrow') : t('ಬಾಕಿ ಪಾವತಿ', 'Balance Settlement')}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-mono text-slate-700 dark:text-slate-300">
                          <div>{pay.gateway}</div>
                          <div className="text-[10px] text-slate-400">Ref: {pay.transaction_reference}</div>
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono font-bold tabular-nums text-slate-900 dark:text-white">
                          ₹{pay.amount.toLocaleString('en-IN')}
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          {pay.status === 'pending_verification' || pay.status === 'pending' ? (
                            <div className="flex items-center justify-center gap-1.5">
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                                {t('ಪರಿಶೀಲನೆ ಬಾಕಿ', 'Pending Verif.')}
                              </span>
                              <button
                                type="button"
                                disabled={verifyingPaymentId === pay.id}
                                onClick={() => handleApprovePayment(pay.id)}
                                className="px-2 py-0.5 bg-emerald-600 text-white rounded text-[10px] font-bold hover:bg-emerald-700 cursor-pointer disabled:opacity-50"
                              >
                                {t('ದೃಢೀಕರಿಸಿ', 'Verify')}
                              </button>
                            </div>
                          ) : pay.status === 'failed' ? (
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                              {t('ತಿರಸ್ಕೃತ', 'Rejected')}
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                              {pay.status}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* =========================================================================
          TAB 5: CUSTOMER SUPPORT CHAT & OPERATIONS REPLIES
      ========================================================================= */}
      {activeTab === 'tickets' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Ticket queue (Left) */}
          <div className="lg:col-span-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {t(`ಗ್ರಾಹಕ ಬೆಂಬಲ ವಿಭಾಗ (${tickets.length})`, `Customer Support Desk (${tickets.length})`)}
            </h3>
            {tickets.map((tkt) => (
              <div
                key={tkt.id}
                onClick={() => {
                  setSelectedTicketId(tkt.id);
                  setAiDraft('');
                  setTicketReplyText('');
                }}
                className={`p-4 rounded-2xl border text-xs cursor-pointer transition-all ${
                  selectedTicket?.id === tkt.id
                    ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between text-slate-400 font-mono">
                  <span>{tkt.ticketNumber}</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-semibold">{tkt.priority}</span>
                </div>
                <div className="font-bold text-slate-900 dark:text-white mt-1 text-sm">{tkt.subject}</div>
                <div className="text-[11px] text-slate-500 mt-1">{t('ಗ್ರಾಹಕ:', 'Client:')} {tkt.customerName} ({tkt.customerEmail})</div>
              </div>
            ))}
          </div>

          {/* Operations Resolution Desk (Right) */}
          {selectedTicket && (
            <div className="lg:col-span-7">
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs">
                
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 gap-2 flex-wrap">
                  <div>
                    <span className="font-mono text-slate-400">{selectedTicket.ticketNumber}</span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                      {selectedTicket.subject}
                    </h3>
                  </div>

                  {/* Operations Suggest Button */}
                  <button
                    onClick={handleFetchAiTicketSuggestion}
                    disabled={suggestingReply}
                    className="px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold hover:bg-indigo-100 transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{suggestingReply ? t('ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...', 'Preparing Reply...') : t('ಉತ್ತರ ಸಿದ್ಧಪಡಿಸಿ', 'Draft Support Reply')}</span>
                  </button>
                </div>

                {/* Conversation Preview */}
                <div className="max-h-60 overflow-y-auto space-y-2.5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700">
                  {selectedTicket.messages.map((m) => (
                    <div key={m.id} className="space-y-0.5">
                      <div className="text-[10px] text-slate-400 font-semibold">{m.senderName} ({m.sender}):</div>
                      <div className="text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200/60 dark:border-slate-800">
                        {m.text}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Reply Suggestion Alert */}
                {aiDraft && (
                  <div className="p-3.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 space-y-1 animate-in fade-in">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{t('ಸೂಚಿಸಲಾದ ಕಾರ್ಯಾಚರಣೆ ಉತ್ತರ', 'Suggested Operations Response')}</span>
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 italic text-[11px]">{aiDraft}</p>
                  </div>
                )}

                {/* Response Input */}
                <form onSubmit={handleSendAdminTicketReply} className="space-y-2 pt-2">
                  <textarea
                    rows={3}
                    placeholder={t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಅಧಿಕೃತ ಉತ್ತರವನ್ನು ಟೈಪ್ ಮಾಡಿ...', 'Type official Sandhya Enterprises administrative reply...')}
                    value={ticketReplyText}
                    onChange={(e) => setTicketReplyText(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={!ticketReplyText.trim()}
                      className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{t('ಅಧಿಕೃತ ಉತ್ತರ ಕಳುಹಿಸಿ', 'Send Official Reply')}</span>
                    </button>
                  </div>
                </form>

              </div>
            </div>
          )}

        </div>
      )}

      {/* =========================================================================
          TAB 5B: EMAIL MANAGEMENT & SIMULATED SYSTEM DISPATCH LOG
      ========================================================================= */}
      {activeTab === 'emails' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Outbox / System Dispatch Log (Left) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {t(`ಹೊರಹೋಗುವ ಸಿಸ್ಟಮ್ ಮತ್ತು ಗ್ರಾಹಕ ಇಮೇಲ್‌ಗಳು (${systemEmails.length})`, `Outbound System & Customer Emails (${systemEmails.length})`)}
                </h3>
                <p className="text-xs text-slate-500">
                  {t('ಖಾತೆ ಪರಿಶೀಲನೆ ಕೋಡ್‌ಗಳು, ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸುವಿಕೆ, ಆರ್ಡರ್ ಮಾಹಿತಿ ಮತ್ತು ಪ್ರಕಟಣೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.', 'Audit account verification codes, password reset tokens, order updates, and manual admin notices.')}
                </p>
              </div>
              <select
                value={emailFilterType}
                onChange={(e) => setEmailFilterType(e.target.value as any)}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
              >
                <option value="all">{t('ಎಲ್ಲಾ ಇಮೇಲ್‌ಗಳು', 'All Dispatches')}</option>
                <option value="verification">{t('ಇಮೇಲ್ ಪರಿಶೀಲನೆ', 'Email Verification')}</option>
                <option value="password_reset">{t('ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸುವಿಕೆ', 'Password Reset')}</option>
                <option value="order_update">{t('ಆರ್ಡರ್ ಮತ್ತು ಪೂರ್ವವೀಕ್ಷಣೆ ಮಾಹಿತಿ', 'Order & Preview Updates')}</option>
                <option value="invoice">{t('ಇನ್‌ವಾಯ್ಸ್‌ಗಳು', 'Invoices')}</option>
              </select>
            </div>

            <div className="space-y-3">
              {systemEmails
                .filter((em) => emailFilterType === 'all' || em.type === emailFilterType)
                .map((em) => (
                  <div
                    key={em.id}
                    className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <MailCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span className="font-bold text-slate-900 dark:text-white truncate">{em.subject}</span>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-cyan-300 shrink-0">
                        {em.type.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span>{t('ಗೆ:', 'To:')} <strong className="font-mono text-slate-800 dark:text-slate-200">{em.to}</strong></span>
                      <span className="font-mono">{new Date(em.sentAt).toLocaleString('en-IN')}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                      {em.body}
                    </p>
                    {em.code && (
                      <div className="text-[11px] font-mono text-indigo-600 dark:text-cyan-400">
                        {t('OTP / ಪರಿಶೀಲನೆ ಕೋಡ್:', 'OTP / Verification Code:')} <strong className="select-all">{em.code}</strong>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>

          {/* Compose Customer Email (Right) */}
          <div className="lg:col-span-5">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!composeEmailTo.trim() || !composeEmailSubject.trim() || !composeEmailBody.trim()) return;
                dispatchEmail({
                  to: composeEmailTo.trim(),
                  subject: composeEmailSubject.trim(),
                  body: composeEmailBody.trim(),
                  type: composeEmailType,
                });
                setComposeEmailTo('');
                setComposeEmailSubject('');
                setComposeEmailBody('');
                setToastMessage(t('ಅಧಿಕೃತ ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಇಮೇಲ್ ಕಳುಹಿಸಲಾಗಿದೆ.', 'Official Sandhya Enterprises email logged and dispatched.'));
                setTimeout(() => setToastMessage(null), 3500);
              }}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs"
            >
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Send className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                  <span>{t('ಗ್ರಾಹಕರಿಗೆ ಇಮೇಲ್ ಕಳುಹಿಸಿ', 'Compose Customer Email')}</span>
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ವತಿಯಿಂದ ಪ್ರಾಜೆಕ್ಟ್ ಪೂರ್ವವೀಕ್ಷಣೆ, UPI ಪಾವತಿ ಅಥವಾ ವಿತರಣಾ ಮಾಹಿತಿ ಕಳುಹಿಸಿ.', 'Send project preview notices, UPI payment reminders, or delivery confirmations from Sandhya Enterprises.')}
                </p>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ಸ್ವೀಕರಿಸುವವರ ಇಮೇಲ್ *', 'Recipient Email *')}
                </label>
                <input
                  type="email"
                  required
                  placeholder="client@business.in"
                  value={composeEmailTo}
                  onChange={(e) => setComposeEmailTo(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ವಿಭಾಗ', 'Category')}
                </label>
                <select
                  value={composeEmailType}
                  onChange={(e) => setComposeEmailType(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                >
                  <option value="order_update">{t('ಆರ್ಡರ್ ಮತ್ತು ಪೂರ್ವವೀಕ್ಷಣೆ ಮಾಹಿತಿ', 'Order & Preview Update')}</option>
                  <option value="invoice">{t('ಪಾವತಿ ಮತ್ತು ಇನ್‌ವಾಯ್ಸ್ ಸೂಚನೆ', 'Payment & Invoice Notice')}</option>
                  <option value="verification">{t('ಖಾತೆ ಪರಿಶೀಲನೆ', 'Account Verification')}</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ಇಮೇಲ್ ವಿಷಯ *', 'Email Subject *')}
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Your Watermarked Preview is Ready – Sandhya Enterprises"
                  value={composeEmailSubject}
                  onChange={(e) => setComposeEmailSubject(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ಸಂದೇಶ *', 'Message Body *')}
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder={t('ಅಧಿಕೃತ ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಸಂದೇಶವನ್ನು ಬರೆಯಿರಿ...', 'Write official Sandhya Enterprises message...')}
                  value={composeEmailBody}
                  onChange={(e) => setComposeEmailBody(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{t('ಅಧಿಕೃತ ಇಮೇಲ್ ಕಳುಹಿಸಿ', 'Send Official Email')}</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 6: FINANCIAL & GST REPORTS
      ========================================================================= */}
      {activeTab === 'reports' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {t('ಶಾಸನಬದ್ಧ GST ಮತ್ತು ಹಣಕಾಸು ಇನ್‌ವಾಯ್ಸ್ ಲೆಕ್ಕಪರಿಶೋಧನೆ', 'Statutory GST & Financial Invoicing Audit')}
                </h3>
                <span className="px-2.5 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 font-mono text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                  GSTIN: 29CJXPR4809J1Z6
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {t(
                  'ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ (GSTIN: 29CJXPR4809J1Z6 · ಕರ್ನಾಟಕ) ಅಡಿಯಲ್ಲಿ 18% ಸರಕು ಮತ್ತು ಸೇವಾ ತೆರಿಗೆ (GST) ಲೆಕ್ಕಪತ್ರ ವಿವರ.',
                  '18% Goods & Services Tax (GST) accounting breakdown under legal entity Sandhya Enterprises (GSTIN: 29CJXPR4809J1Z6 · Karnataka).'
                )}
              </p>
            </div>

            <button
              onClick={handleExportGSTReportCSV}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t('GST ಆಡಿಟ್ CSV ರಫ್ತು', 'Export GST Audit CSV')}</span>
            </button>
          </div>

          {/* Tax Breakdown Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
              <span className="text-xs font-semibold text-slate-500">{t('ಒಟ್ಟು ತೆರಿಗೆಗೆ ಒಳಪಡುವ ವಹಿವಾಟು', 'Gross Taxable Turnover')}</span>
              <div className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums">
                ₹{Math.round(totalInvoicedAmount / 1.18).toLocaleString('en-IN')}
              </div>
              <p className="text-[11px] text-slate-400">{t('18% GST ಹೊರತುಪಡಿಸಿ ನಿವ್ವಳ ಸೇವಾ ಆದಾಯ.', 'Net service revenue excluding 18% GST component.')}</p>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
              <span className="text-xs font-semibold text-slate-500">{t('ಸಂಗ್ರಹಿಸಿದ ಒಟ್ಟು GST (18%)', 'Total GST Collected (18%)')}</span>
              <div className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 font-mono tabular-nums">
                ₹{totalGSTCollected.toLocaleString('en-IN')}
              </div>
              <p className="text-[11px] text-slate-400">{t('CGST (9%) + SGST (9%) ಅಥವಾ ಅಂತರ-ರಾಜ್ಯ IGST (18%).', 'CGST (9%) + SGST (9%) or IGST (18%) for inter-state supply.')}</p>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
              <span className="text-xs font-semibold text-slate-500">{t('ಒಟ್ಟು ಬಿಲ್ ಮಾಡಿದ ಮೊತ್ತ', 'Total Invoiced B2B Gross')}</span>
              <div className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono tabular-nums">
                ₹{totalInvoicedAmount.toLocaleString('en-IN')}
              </div>
              <p className="text-[11px] text-slate-400">{t('ತೆರಿಗೆ ಇನ್‌ವಾಯ್ಸ್ ಅನುಸರಣೆಯೊಂದಿಗೆ ಒಟ್ಟು ವಾಣಿಜ್ಯ ಮೌಲ್ಯ.', 'Total commercial invoice value with tax invoice compliance.')}</p>
            </div>
          </div>

          {/* Invoice Table */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-xs min-w-[700px]">
                <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                  <tr>
                    <th className="py-3 px-4 text-left font-semibold">{t('ಇನ್‌ವಾಯ್ಸ್ ಸಂಖ್ಯೆ', 'Invoice Number')}</th>
                    <th className="py-3 px-4 text-left font-semibold">{t('ಆರ್ಡರ್', 'Order')}</th>
                    <th className="py-3 px-4 text-left font-semibold">{t('ಗ್ರಾಹಕರ ಹೆಸರು', 'Client Name')}</th>
                    <th className="py-3 px-4 text-right font-semibold">{t('ತೆರಿಗೆ ಮೊತ್ತ (INR)', 'Taxable (INR)')}</th>
                    <th className="py-3 px-4 text-right font-semibold">{t('18% GST (INR)', '18% GST (INR)')}</th>
                    <th className="py-3 px-4 text-right font-semibold">{t('ಒಟ್ಟು ಇನ್‌ವಾಯ್ಸ್', 'Total Invoice')}</th>
                    <th className="py-3 px-4 text-center font-semibold">{t('ಪಾವತಿ ಸ್ಥಿತಿ', 'Payment Status')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="py-3.5 px-4 font-mono font-bold text-slate-900 dark:text-white">
                        {inv.invoiceNumber}
                        <div className="text-[10px] text-slate-400">{inv.issuedAt.split('T')[0]}</div>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                        #{inv.orderNumber}
                      </td>
                      <td className="py-3.5 px-4 text-slate-700 dark:text-slate-300">
                        {inv.customerName}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-600 dark:text-slate-300">
                        ₹{Math.round(inv.totalAmount / 1.18).toLocaleString('en-IN')}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-indigo-600 dark:text-indigo-400 font-semibold">
                        ₹{inv.taxGst.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-bold tabular-nums text-slate-900 dark:text-white">
                        ₹{inv.totalAmount.toLocaleString('en-IN')}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          inv.paymentStatus === 'fully_paid'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        }`}>
                          {inv.paymentStatus.replace('_', ' ')}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 7: BUSINESS ANALYTICS & REVENUE
      ========================================================================= */}
      {activeTab === 'analytics' && (
        <div className="space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="text-xs text-slate-500 font-semibold">{t('ಒಟ್ಟು ಪಾವತಿಸಿದ ಎಸ್ಕ್ರೋ', 'Total Escrow Settled')}</div>
              <div className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums mt-1">
                ₹{invoices.reduce((s, i) => s + i.advancePaid + i.balancePaid, 0).toLocaleString('en-IN')}
              </div>
              <div className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1">{t('ಕಳೆದ ತಿಂಗಳಿಗಿಂತ +24.5%', '+24.5% vs last month')}</div>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="text-xs text-slate-500 font-semibold">{t('ಸಕ್ರಿಯ ಆರ್ಡರ್‌ಗಳ ಸಂಖ್ಯೆ', 'Live Order Volume')}</div>
              <div className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 font-mono tabular-nums mt-1">
                {orders.length} {t('ಪ್ರಾಜೆಕ್ಟ್‌ಗಳು', 'Projects')}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">{t('ಕರ್ನಾಟಕ ಮತ್ತು ಭಾರತದಾದ್ಯಂತ', 'Across 8 Indian States')}</div>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="text-xs text-slate-500 font-semibold">{t('ಬಾಕಿ ಪಾವತಿ ಮೊತ್ತ', 'Pending Balance Pipeline')}</div>
              <div className="text-3xl font-extrabold text-amber-600 dark:text-amber-400 font-mono tabular-nums mt-1">
                ₹{orders.filter((o) => o.status === 'pending_balance').reduce((s, o) => s + o.remainingAmount, 0).toLocaleString('en-IN')}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">{t('ಗ್ರಾಹಕರ ಬಿಡುಗಡೆಗೆ ಕಾಯುತ್ತಿದೆ', 'Awaiting client release')}</div>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="text-xs text-slate-500 font-semibold">{t('ವ್ಯಾಪಾರ ಹಂತ', 'Business Stage')}</div>
              <div className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 font-sans mt-1">
                {t('ಬೆಳೆಯುತ್ತಿರುವ ಸೇವಾ ಸಂಸ್ಥೆ', 'Growing Enterprise')}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">{t('ಕರ್ನಾಟಕ ಮತ್ತು ಭಾರತದಾದ್ಯಂತ ಸೇವೆ', 'Serving Businesses Across India')}</div>
            </div>
          </div>

          {/* Geographical & Category Spread */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                {t('ಸೇವಾ ವಿಭಾಗದ ಪ್ರಕಾರ ಆದಾಯ', 'Revenue by Service Category')}
              </h4>
              <div className="space-y-3 text-xs">
                {[
                  { name: t('ವೆಬ್ ಸೊಲ್ಯೂಷನ್ಸ್', 'Web Solutions'), pct: 42, color: 'bg-indigo-600' },
                  { name: t('ಕ್ರಿಯೇಟಿವ್ ಮತ್ತು ಪೋಸ್ಟರ್ ವಿನ್ಯಾಸ', 'Creative & UI Design'), pct: 28, color: 'bg-purple-600' },
                  { name: t('ಬ್ರ್ಯಾಂಡಿಂಗ್ ಮತ್ತು ಲೋಗೋ ವಿನ್ಯಾಸ', 'Branding & Logo Design'), pct: 16, color: 'bg-cyan-500' },
                  { name: t('ಆನ್‌ಲೈನ್ ನೆರವು ಮತ್ತು ದಾಖಲೆ ಸೇವೆ', 'Online Assistance & Docs'), pct: 14, color: 'bg-emerald-500' },
                ].map((item, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between font-semibold">
                      <span className="text-slate-700 dark:text-slate-300">{item.name}</span>
                      <span className="font-mono text-slate-500">{item.pct}%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className={`${item.color} h-full rounded-full`} style={{ width: `${item.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                {t('ಪ್ರಮುಖ ಗ್ರಾಹಕ ಪ್ರದೇಶಗಳು', 'Top Client Regions Across India')}
              </h4>
              <div className="space-y-3 text-xs">
                {[
                  { region: t('ಬೆಂಗಳೂರು ಮತ್ತು ಮೈಸೂರು (ಕರ್ನಾಟಕ)', 'Bengaluru & Mysuru (Karnataka)'), share: t('38% ಆರ್ಡರ್ ಪಾಲು', '38% Order Share') },
                  { region: t('ಹುಬ್ಬಳ್ಳಿ ಮತ್ತು ಧಾರವಾಡ (ಕರ್ನಾಟಕ)', 'Hubballi & Dharwad (Karnataka)'), share: t('32% ಆರ್ಡರ್ ಪಾಲು', '32% Order Share') },
                  { region: t('ದೆಹಲಿ NCR', 'Delhi NCR (Delhi, Gurugram, Noida)'), share: t('18% ಆರ್ಡರ್ ಪಾಲು', '18% Order Share') },
                  { region: t('ಹೈದರಾಬಾದ್ (ತೆಲಂಗಾಣ)', 'Hyderabad (Telangana)'), share: t('12% ಆರ್ಡರ್ ಪಾಲು', '12% Order Share') },
                ].map((r, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-between">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{r.region}</span>
                    <span className="font-mono text-indigo-600 dark:text-indigo-400">{r.share}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      )}

      {/* =========================================================================
          TAB 8: WEBSITE & SEO SETTINGS
      ========================================================================= */}
      {activeTab === 'settings' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Platform Identity & Website Settings (Left) */}
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5 text-xs">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {t('ವೆಬ್‌ಸೈಟ್ ವ್ಯಾಪಾರ ಮತ್ತು ನಿರ್ವಾಹಕ ಪ್ರೊಫೈಲ್', 'Website Business & Operator Profile')}
              </h3>
              <p className="text-slate-500">
                {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಅಧಿಕೃತ ಸಂಸ್ಥೆಯ ವಿವರಗಳು ಮತ್ತು ಗ್ರಾಹಕ ಸಂಪರ್ಕ ಮಾರ್ಗಗಳು.', 'Official entity configurations for Sandhya Enterprises and client communication channels.')}
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t('ಅಧಿಕೃತ ವ್ಯಾಪಾರದ ಹೆಸರು', 'Official Business Name')}
                  </label>
                  <input
                    type="text"
                    readOnly
                    value="Sandhya Enterprises"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t('Google ವ್ಯಾಪಾರ ಗುರುತು', 'Google Business Identity')}
                  </label>
                  <input
                    type="text"
                    readOnly
                    value="Sandhya Enterprises"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ಬ್ರ್ಯಾಂಡ್ ಘೋಷವಾಕ್ಯ', 'Brand Tagline')}
                </label>
                <input
                  type="text"
                  value={`${OFFICIAL_TAGLINE_KN} · ${OFFICIAL_TAGLINE_EN}`}
                  readOnly
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t('ಸಹಾಯವಾಣಿ (+91 ಭಾರತ)', 'Help Line (+91 India)')}
                  </label>
                  <input
                    type="text"
                    value={helplineNumber}
                    onChange={(e) => setHelplineNumber(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t('WhatsApp ಬೆಂಬಲ ಸಂಖ್ಯೆ', 'WhatsApp Support Number')}
                  </label>
                  <input
                    type="text"
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t('ಬೆಂಬಲ ಇಮೇಲ್', 'Support Email')}
                  </label>
                  <input
                    type="email"
                    value={supportEmail}
                    onChange={(e) => setSupportEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t('UPI VPA ವಿಳಾಸ', 'UPI VPA Address')}
                  </label>
                  <input
                    type="text"
                    value={upiVpa}
                    onChange={(e) => setUpiVpa(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ಡೀಫಾಲ್ಟ್ ಮುಂಗಡ ಪಾವತಿ ಶೇಕಡಾವಾರು', 'Default Advance Escrow Percentage')}
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    min={10}
                    max={100}
                    value={defaultAdvancePct}
                    onChange={(e) => setDefaultAdvancePct(Number(e.target.value))}
                    className="w-24 px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                  />
                  <span className="text-slate-500">
                    {t('% ಕೆಲಸ ಆರಂಭಕ್ಕೂ ಮುನ್ನ ಮುಂಗಡ ಪಾವತಿ ಅಗತ್ಯವಿದೆ.', '% advance escrow required from customer before work begins.')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* SEO & Meta Tag Management (Right) */}
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5 text-xs">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {t('ಸರ್ಚ್ ಎಂಜಿನ್ ಆಪ್ಟಿಮೈಸೇಶನ್ (SEO)', 'Search Engine Optimization (SEO)')}
              </h3>
              <p className="text-slate-500">
                {t('ಪ್ರಾಥಮಿಕ ಇಂಡೆಕ್ಸಿಂಗ್ ನಿಯತಾಂಕಗಳು, ಸೋಶಿಯಲ್ ಕಾರ್ಡ್‌ಗಳು ಮತ್ತು Google SERP ವಿವರಗಳನ್ನು ಹೊಂದಿಸಿ.', 'Configure primary indexing parameters, social cards, and Google SERP snippets.')}
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ಜಾಗತಿಕ ಮೆಟಾ ಶೀರ್ಷಿಕೆ', 'Global Meta Title')}
                </label>
                <input
                  type="text"
                  value={siteTitle}
                  onChange={(e) => setSiteTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ಮೆಟಾ ವಿವರಣೆ (Google ಸ್ನಿಪ್ಪೆಟ್)', 'Meta Description (Google Snippet)')}
                </label>
                <textarea
                  rows={3}
                  value={metaDesc}
                  onChange={(e) => setMetaDesc(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ಮೆಟಾ ಕೀವರ್ಡ್‌ಗಳು', 'Meta Keywords')}
                </label>
                <input
                  type="text"
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              {/* SERP Preview Box */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{t('Google SERP ಪೂರ್ವವೀಕ್ಷಣೆ:', 'Google SERP Snippet Preview:')}</span>
                <div className="text-indigo-600 dark:text-indigo-400 font-medium text-sm hover:underline cursor-pointer truncate">
                  {siteTitle}
                </div>
                <div className="text-emerald-700 dark:text-emerald-400 text-[10px] font-mono">
                  https://sandhyaenterprises.in
                </div>
                <p className="text-slate-600 dark:text-slate-400 line-clamp-2 text-[11px]">
                  {metaDesc}
                </p>
              </div>

              {settingsSaved && (
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>{t('ವೆಬ್‌ಸೈಟ್ ಮತ್ತು SEO ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ.', 'Platform website and SEO settings successfully committed.')}</span>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setSettingsSaved(true);
                  setTimeout(() => setSettingsSaved(false), 2500);
                }}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-all"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{t('ಎಲ್ಲಾ ವೆಬ್‌ಸೈಟ್ ಮತ್ತು SEO ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಉಳಿಸಿ', 'Save All Website & SEO Configurations')}</span>
              </button>
            </div>
          </div>

        </div>
      )}

      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold px-4 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-2.5 animate-in slide-in-from-bottom-3 duration-200">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
          <button 
            onClick={() => setToastMessage(null)}
            className="text-slate-400 hover:text-white ml-2 text-xs cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Screenshot Preview Modal */}
      {viewScreenshotUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-fade-in">
          <div className="relative max-w-lg w-full bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                {t('ಗ್ರಾಹಕರ ಪಾವತಿ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಪುರಾವೆ', 'Customer Payment Screenshot Proof')}
              </h4>
              <button
                type="button"
                onClick={() => setViewScreenshotUrl(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white text-base font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="max-h-[70vh] overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-black flex items-center justify-center">
              <img
                src={viewScreenshotUrl}
                alt="Payment proof screenshot"
                className="max-h-[65vh] w-auto object-contain rounded-lg"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setViewScreenshotUrl(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs cursor-pointer"
              >
                {t('ಪೂರ್ವವೀಕ್ಷಣೆ ಮುಚ್ಚಿ', 'Close Preview')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reject UTR Modal */}
      {showRejectModalFor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-fade-in">
          <div className="relative max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600" />
                <span>{t('ಪಾವತಿ ಸಲ್ಲಿಕೆ ತಿರಸ್ಕರಿಸಿ', 'Reject Payment Submission')}</span>
              </h4>
              <button
                type="button"
                onClick={() => setShowRejectModalFor(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p className="text-slate-600 dark:text-slate-400">
              {t('ತಿರಸ್ಕರಿಸಲು ಕಾರಣವನ್ನು ನೀಡಿ. ಮಾನ್ಯವಾದ UTR ಅನ್ನು ಮರುಸಲ್ಲಿಸಲು ಗ್ರಾಹಕರಿಗೆ ತಕ್ಷಣವೇ ಸೂಚನೆ ಕಳುಹಿಸಲಾಗುವುದು.', 'Provide a reason for rejection. This notification will be sent immediately to the client to prompt re-submission of a valid UTR.')}
            </p>
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t('ತಿರಸ್ಕರಿಸುವ ಕಾರಣ / ಬ್ಯಾಂಕ್ ಮಾಹಿತಿ', 'Rejection Reason / Bank Finding')}
              </label>
              <textarea
                rows={3}
                required
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder={t('ಉದಾ: ಬ್ಯಾಂಕ್ ಖಾತೆಯಲ್ಲಿ UTR ಕಂಡುಬಂದಿಲ್ಲ. ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ ಮರುಸಲ್ಲಿಸಿ.', 'e.g. UTR reference not found in HDFC Bank merchant account statement. Please verify and resubmit.')}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowRejectModalFor(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold cursor-pointer"
              >
                {t('ರದ್ದುಮಾಡಿ', 'Cancel')}
              </button>
              <button
                type="button"
                onClick={() => handleRejectPayment(showRejectModalFor)}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold cursor-pointer"
              >
                {t('ತಿರಸ್ಕಾರ ದೃಢೀಕರಿಸಿ', 'Confirm Rejection')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==============================================================
          WORKFLOW MODAL 1: INTERACTIVE DRAFT PREVIEW MODAL
          Allows Admin to inspect the draft both with watermark (customer mode)
          and clean (admin mode), and approve/reject directly.
      ============================================================== */}
      {showPreviewModal && selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4 animate-fade-in">
          <div className="relative max-w-3xl w-full bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4 max-h-[90vh] flex flex-col">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
                <div>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                    {t('ಪ್ರಾಜೆಕ್ಟ್ ಡ್ರಾಫ್ಟ್ ಪೂರ್ವವೀಕ್ಷಣೆ', 'Interactive Project Draft Preview')} · #{selectedOrder.orderNumber}
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    {t('ಡ್ರಾಫ್ಟ್', 'Draft')} v{selectedOrder.activeDraftVersion || (selectedOrder.aiDrafts?.length || 1)} · {selectedOrder.serviceTitle}
                  </p>
                </div>
              </div>

              {/* Watermark Toggle */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPreviewWithWatermark(!previewWithWatermark)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    previewWithWatermark
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300 dark:border-amber-700'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>{previewWithWatermark ? t('ವಾಟರ್‌ಮಾರ್ಕ್: ಆನ್ (ಗ್ರಾಹಕ ನೋಟ)', 'Watermark: ON (Customer View)') : t('ವಾಟರ್‌ಮಾರ್ಕ್: ಆಫ್ (ಶುದ್ಧ ನೋಟ)', 'Watermark: OFF (Clean)')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowPreviewModal(false)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-white p-1 rounded-lg cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Preview Canvas */}
            <div className="flex-1 overflow-y-auto space-y-4 pr-1">
              {(() => {
                const currentDraft = selectedOrder.aiDrafts && selectedOrder.aiDrafts.length > 0
                  ? selectedOrder.aiDrafts[selectedOrder.aiDrafts.length - 1]
                  : null;

                if (!currentDraft) {
                  return (
                    <div className="p-8 text-center text-slate-400">
                      {t('ಇನ್ನೂ ಯಾವುದೇ ಡ್ರಾಫ್ಟ್ ಸಿದ್ಧವಾಗಿಲ್ಲ. ಮೊದಲು "ಮೊದಲ ಡ್ರಾಫ್ಟ್ ಸಿದ್ಧಪಡಿಸಿ" ಕ್ಲಿಕ್ ಮಾಡಿ.', 'No draft prepared yet. Click "Prepare First Draft" first.')}
                    </div>
                  );
                }

                return (
                  <div className="relative rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 bg-slate-950 text-white shadow-xl select-none">
                    {previewWithWatermark && (
                      <WatermarkOverlay label="Sandhya Enterprises Preview" subLabel="Confidential Review Copy · Admin QA Gate" />
                    )}

                    {/* Preview Top Banner */}
                    <div className="px-5 py-3 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between text-xs relative z-30">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                          {previewWithWatermark ? t('ಗ್ರಾಹಕ 480p ವಾಟರ್‌ಮಾರ್ಕ್', 'Customer 480p Watermarked Mode') : t('ಆಡಳಿತ ಶುದ್ಧ ನೋಟ', 'Admin Master Unwatermarked View')}
                        </span>
                        <span className="text-slate-300 font-mono text-[11px]">
                          {currentDraft.title}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {new Date(currentDraft.generatedAt).toLocaleTimeString()}
                      </span>
                    </div>

                    {/* Visual Mockup */}
                    {currentDraft.previewImageUrl && (
                      <div className="relative aspect-[16/9] max-h-72 w-full overflow-hidden bg-slate-900 flex items-center justify-center">
                        <img
                          src={resolveAssetPath(currentDraft.previewImageUrl)}
                          alt="Draft preview mockup"
                          className={`w-full h-full object-cover ${previewWithWatermark ? 'filter blur-[0.4px] contrast-95' : ''}`}
                        />
                      </div>
                    )}

                    {/* Draft Architecture Specs */}
                    <div className="p-5 space-y-3 relative z-10 bg-slate-950/90">
                      <div className="text-xs font-bold text-slate-300 flex items-center justify-between">
                        <span>{t('ವಿನ್ಯಾಸ ಮತ್ತು ಘಟಕಗಳ ವಿವರ', 'Architectural Blueprint & Component Layout')}</span>
                        <span className="text-[10px] font-mono text-cyan-400">Draft v{currentDraft.version}</span>
                      </div>
                      <div className="text-xs font-mono text-slate-200 whitespace-pre-wrap leading-relaxed max-h-64 overflow-y-auto pr-2 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                        {currentDraft.content}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Modal Footer with Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
              <span className="text-slate-500">
                {t('ಸ್ಥಿತಿ:', 'Status:')} {selectedOrder.previewUnlockedForCustomer ? t('ಗ್ರಾಹಕರಿಗೆ ಪೂರ್ವವೀಕ್ಷಣೆ ಕಳುಹಿಸಲಾಗಿದೆ', 'Preview already released to client') : t('ಡ್ರಾಫ್ಟ್ ಆಡಳಿತ ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ', 'Draft locked in Admin Dashboard')}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowPreviewModal(false);
                    setShowRejectDraftModal(true);
                  }}
                  className="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:hover:bg-rose-900 dark:text-rose-300 font-bold border border-rose-200 dark:border-rose-800 cursor-pointer"
                >
                  {t('ಡ್ರಾಫ್ಟ್ ತಿರಸ್ಕರಿಸಿ', 'Reject Draft')}
                </button>

                <button
                  type="button"
                  onClick={async () => {
                    await handleAdminApproveDraft();
                    setShowPreviewModal(false);
                  }}
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md cursor-pointer flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{t('ಅನುಮೋದಿಸಿ ಮತ್ತು ವಾಟರ್‌ಮಾರ್ಕ್ ಪೂರ್ವವೀಕ್ಷಣೆ ಕಳುಹಿಸಿ', 'Approve & Release Watermarked Preview')}</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ==============================================================
          WORKFLOW MODAL 2: REJECT DRAFT & PREPARE REVISION
          Allows Admin to specify rejection directives for studio revision
      ============================================================== */}
      {showRejectDraftModal && selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4 animate-fade-in">
          <div className="relative max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600" />
                <span>{t('ಡ್ರಾಫ್ಟ್ ತಿರಸ್ಕರಿಸಿ ಮತ್ತು ತಿದ್ದುಪಡಿ ಕೋರಿ', 'Reject Draft & Request Revision')}</span>
              </h4>
              <button
                type="button"
                onClick={() => setShowRejectDraftModal(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              {t(
                `ಡ್ರಾಫ್ಟ್ v${selectedOrder.activeDraftVersion || 1} ಅನ್ನು ತಿರಸ್ಕರಿಸಲಾಗುತ್ತದೆ. ಪರಿಷ್ಕೃತ ಆವೃತ್ತಿಯನ್ನು ಸಿದ್ಧಪಡಿಸಲು ಅಗತ್ಯವಿರುವ ಬದಲಾವಣೆಗಳನ್ನು ವಿವರಿಸಿ.`,
                `Draft v${selectedOrder.activeDraftVersion || 1} will be marked as rejected. Describe the specific adjustments, styling fixes, or content changes needed to prepare a revised version.`
              )}
            </p>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {t('ಆಡಳಿತ QA ತಿದ್ದುಪಡಿ ಸೂಚನೆಗಳು:', 'Admin QA Rejection Directives:')}
              </label>
              <textarea
                rows={4}
                required
                value={draftRejectReason}
                onChange={(e) => setDraftRejectReason(e.target.value)}
                placeholder={t('ಉದಾ: ಹೆಡರ್ ಬಣ್ಣವನ್ನು ಬದಲಾಯಿಸಿ, WhatsApp ಬಟನ್ ಸೇರಿಸಿ, ಮೊಬೈಲ್ ವಿನ್ಯಾಸ ಸರಿಪಡಿಸಿ.', 'e.g. Header styling needs higher contrast, WhatsApp CTA missing in hero, add mobile bottom sticky navigation bar.')}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowRejectDraftModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold cursor-pointer"
              >
                {t('ರದ್ದುಮಾಡಿ', 'Cancel')}
              </button>
              <button
                type="button"
                disabled={rejectingDraft || !draftRejectReason.trim()}
                onClick={handleRejectDraft}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold disabled:opacity-50 flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${rejectingDraft ? 'animate-spin' : ''}`} />
                <span>{rejectingDraft ? t('ಪರಿಷ್ಕೃತ ಡ್ರಾಫ್ಟ್ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ...', 'Preparing Revision...') : t('ತಿರಸ್ಕರಿಸಿ ಮತ್ತು ಪರಿಷ್ಕೃತ ಡ್ರಾಫ್ಟ್ ಸಿದ್ಧಪಡಿಸಿ', 'Reject & Prepare Revision Draft')}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==============================================================
          WORKFLOW MODAL 3: EDIT PROJECT DETAILS
          Allows Admin to edit project parameters (title, budget, requirements)
      ============================================================== */}
      {showEditProjectModal && selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4 animate-fade-in">
          <form onSubmit={handleSaveProjectDetails} className="relative max-w-lg w-full bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-indigo-600" />
                <span>{t('ಪ್ರಾಜೆಕ್ಟ್ ವಿವರಗಳನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡಿ', 'Edit Project Details')} · #{selectedOrder.orderNumber}</span>
              </h4>
              <button
                type="button"
                onClick={() => setShowEditProjectModal(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ಸೇವೆಯ ಹೆಸರು', 'Service Title')}
                </label>
                <input
                  type="text"
                  required
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ಒಟ್ಟು ಪ್ರಾಜೆಕ್ಟ್ ಬಜೆಟ್ (INR)', 'Total Project Budget (INR)')}
                </label>
                <input
                  type="number"
                  required
                  value={editBudget}
                  onChange={(e) => setEditBudget(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ಪ್ರಾಜೆಕ್ಟ್ ವಿವರಣೆ ಮತ್ತು ಅವಶ್ಯಕತೆಗಳು', 'Project Brief & Specifications')}
                </label>
                <textarea
                  rows={4}
                  required
                  value={editReqs}
                  onChange={(e) => setEditReqs(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setShowEditProjectModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold cursor-pointer"
              >
                {t('ರದ್ದುಮಾಡಿ', 'Cancel')}
              </button>
              <button
                type="submit"
                disabled={savingProjectDetails}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold disabled:opacity-50 flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{savingProjectDetails ? t('ಉಳಿಸಲಾಗುತ್ತಿದೆ...', 'Saving...') : t('ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ', 'Save Changes')}</span>
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
};
