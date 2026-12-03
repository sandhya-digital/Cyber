import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  FileCheck2,
  Send,
  Search,
  CheckCircle2,
  X,
  Upload,
  Clock,
  ArrowRight,
  Lock,
  FileText,
} from 'lucide-react';
import {
  CYBER_SERVICES_LIST,
  CYBER_SERVICES_LEGAL_NOTE,
  CYBER_SERVICES_LEGAL_NOTE_KN,
  CYBER_WORKFLOW_STEPS,
  CyberServiceItem,
} from '../../data/cyberServicesData';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { BrandLogo } from '../common/BrandLogo';

interface CyberServicesSectionProps {
  onNavigateToOrders: (orderId?: string) => void;
  onNavigateToSupport: () => void;
}

export const CyberServicesSection: React.FC<CyberServicesSectionProps> = ({
  onNavigateToOrders,
  onNavigateToSupport,
}) => {
  const { user } = useAuth();
  const { createOrder, uploadOrderFile } = useData();
  const { lang, t } = useLanguage();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedService, setSelectedService] = useState<CyberServiceItem | null>(null);

  const [applicantName, setApplicantName] = useState(user?.name || '');
  const [applicantPhone, setApplicantPhone] = useState(user?.phone || '');
  const [applicantEmail, setApplicantEmail] = useState(user?.email || '');
  const [requestPurpose, setRequestPurpose] = useState('New Application Assistance');
  const [checkedDocs, setCheckedDocs] = useState<string[]>([]);
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [attachedFile, setAttachedFile] = useState<{ name: string; size: string; type?: string } | null>(null);
  const [legalAck, setLegalAck] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState<{ id: string; orderNumber: string; serviceName: string } | null>(
    null
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setApplicantName(user.name || '');
      setApplicantPhone(user.phone || '');
      setApplicantEmail(user.email || '');
    }
  }, [user]);

  const categories = [
    { id: 'all', label: t(`ಎಲ್ಲಾ ಸೇವೆಗಳು (${CYBER_SERVICES_LIST.length})`, `All Services (${CYBER_SERVICES_LIST.length})`) },
    { id: 'Identity & Citizen', label: t('ಗುರುತು ಮತ್ತು ನಾಗರಿಕ ಸೇವೆಗಳು', 'Identity & Citizen') },
    { id: 'Certificates & Welfare', label: t('ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಯೋಜನೆಗಳು', 'Certificates & Welfare') },
    { id: 'Forms & Digital Docs', label: t('ಫಾರ್ಮ್ ಮತ್ತು ಡಿಜಿಟಲ್ ದಾಖಲೆಗಳು', 'Forms & Digital Docs') },
  ];

  const filteredServices = CYBER_SERVICES_LIST.filter((srv) => {
    const matchesCategory = selectedCategory === 'all' || srv.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q.trim() ||
      srv.name.toLowerCase().includes(q) ||
      srv.nameKn.toLowerCase().includes(q) ||
      srv.description.toLowerCase().includes(q) ||
      srv.descriptionKn.toLowerCase().includes(q) ||
      srv.requiredDocuments.some((d) => d.toLowerCase().includes(q)) ||
      srv.requiredDocumentsKn.some((d) => d.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  const openApplyModal = (service: CyberServiceItem) => {
    setSelectedService(service);
    setApplicantName(user?.name || '');
    setApplicantPhone(user?.phone || '');
    setApplicantEmail(user?.email || '');
    setRequestPurpose('New Application Assistance');
    setCheckedDocs([]);
    setAdditionalNotes('');
    setAttachedFile(null);
    setLegalAck(false);
    setSubmittedOrder(null);
    setErrorMsg(null);
  };

  const toggleDocCheck = (doc: string) => {
    setCheckedDocs((prev) => (prev.includes(doc) ? prev.filter((d) => d !== doc) : [...prev, doc]));
  };

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      setErrorMsg(t('ಫೈಲ್ ಗಾತ್ರ 3 MB ಗಿಂತ ಕಡಿಮೆಯಿರಬೇಕು.', 'Supporting file size must be under 3 MB.'));
      return;
    }
    setErrorMsg(null);
    const sizeText =
      file.size > 1024 * 1024
        ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
        : `${Math.max(1, Math.round(file.size / 1024))} KB`;
    setAttachedFile({
      name: file.name,
      size: sizeText,
      type: file.type || 'application/pdf',
    });
  };

  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService || !user) return;
    if (!legalAck) {
      setErrorMsg(t('ದಯವಿಟ್ಟು ಸಲ್ಲಿಕೆಗೆ ಮುನ್ನ ಕಾನೂನು ಸೂಚನೆಯನ್ನು ಒಪ್ಪಿಕೊಳ್ಳಿ.', 'Please confirm the online assistance disclosure before submitting.'));
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);
    try {
      const readinessSummary =
        checkedDocs.length > 0
          ? checkedDocs.map((d) => `[Ready] ${d}`).join('\n')
          : 'Customer will share documents during verification.';

      const fullRequirements = [
        `[Online Cyber Service Request]`,
        `Service: ${selectedService.name}`,
        `Request Type: ${requestPurpose}`,
        `Applicant Name: ${applicantName}`,
        `Contact Phone: ${applicantPhone}`,
        ``,
        `Document Readiness Checklist:`,
        readinessSummary,
        ``,
        `Additional Instructions / Notes:`,
        additionalNotes.trim() || 'No extra notes provided.',
      ].join('\n');

      const newOrder = await createOrder({
        serviceId: selectedService.id,
        serviceTitle: `Online Assistance: ${selectedService.name}`,
        customerId: user.id,
        customerName: applicantName || user.name,
        customerEmail: applicantEmail || user.email,
        customerPhone: applicantPhone || user.phone || '+91 8073407706',
        requirements: fullRequirements,
        totalAmount: 0,
        advancePercentage: 0,
        files: attachedFile ? [{ name: attachedFile.name, size: attachedFile.size, type: attachedFile.type }] : [],
      });

      if (attachedFile) {
        await uploadOrderFile(newOrder.id, {
          name: attachedFile.name,
          size: attachedFile.size,
          type: attachedFile.type || 'application/pdf',
          uploadedBy: 'customer',
        });
      }

      setSubmittedOrder({
        id: newOrder.id,
        orderNumber: newOrder.orderNumber,
        serviceName: lang === 'kn' ? selectedService.nameKn : selectedService.name,
      });
    } catch {
      setErrorMsg(t('ವಿನಂತಿ ಸಲ್ಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.', 'Unable to submit request right now. Please try again or reach support.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <BrandLogo variant="cyber" size="lg" className="shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                <Lock className="w-3.5 h-3.5" />
                <span>{t('ಸುರಕ್ಷಿತ ಸದಸ್ಯ ಪೋರ್ಟಲ್ · ಆನ್‌ಲೈನ್ ಸೈಬರ್ ಸೇವೆಗಳು', 'Authenticated Member Portal · Online Cyber Services')}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                {t('ಆನ್‌ಲೈನ್ ಸೈಬರ್ ಸೇವೆಗಳು ಮತ್ತು ನಾಗರಿಕ ಸಹಾಯ', 'Online Cyber Services & Citizen Assistance')}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-3xl">
                {t(
                  'ನಿಮ್ಮ ಸುರಕ್ಷಿತ ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಖಾತೆಯಿಂದ ಅಗತ್ಯ ದಾಖಲೆ ಪಟ್ಟಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ಮಾರ್ಗದರ್ಶಿತ ಸೇವಾ ವಿನಂತಿಗಳನ್ನು ಸಲ್ಲಿಸಿ ಮತ್ತು ನಮ್ಮ ತಜ್ಞರ ಸಹಾಯ ಪಡೆಯಿರಿ.',
                  'Submit guided service requests, review required document checklists, and get end-to-end assistance from your secure Sandhya Enterprises account.'
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onNavigateToSupport}
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 transition-colors shrink-0 cursor-pointer"
          >
            {t('ಮಾರ್ಗದರ್ಶನ ಬೇಕೇ? ಬೆಂಬಲ ಸಂಪರ್ಕಿಸಿ', 'Need Guidance? Contact Support')}
          </button>
        </div>

        {/* Mandatory Legal Disclaimer Note */}
        <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/80 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-900 dark:text-amber-200 leading-relaxed space-y-1">
            <span className="font-bold uppercase tracking-wider text-[10px] block text-amber-700 dark:text-amber-400">
              {t('ಪ್ರಮುಖ ಕಾನೂನು ಸೂಚನೆ (Important Legal Note)', 'Important Legal Note')}
            </span>
            {lang === 'kn' && <p className="font-medium">{CYBER_SERVICES_LEGAL_NOTE_KN}</p>}
            <p className={lang === 'kn' ? 'text-[11px] opacity-90' : 'font-medium'}>{CYBER_SERVICES_LEGAL_NOTE}</p>
          </div>
        </div>

        {/* End-to-End Request Workflow */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
            {t('ಆನ್‌ಲೈನ್ ಸಹಾಯ ಸೇವಾ ಪ್ರಕ್ರಿಯೆ', 'Online Assistance Workflow')}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {CYBER_WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className={`p-2.5 rounded-xl border text-[11px] ${
                  item.step === 1
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                    : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="font-mono text-[10px] font-bold text-indigo-600 dark:text-indigo-400 mb-0.5 tabular-nums">
                  {t('ಹಂತ', 'Step')} {item.step}
                </div>
                <div className="font-bold text-slate-900 dark:text-white leading-tight">
                  {lang === 'kn' ? item.titleKn : item.title}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 leading-tight">
                  {lang === 'kn' ? item.detailKn : item.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={t('ಸೇವೆ ಅಥವಾ ದಾಖಲೆ ಹುಡುಕಿ...', 'Search service or document...')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* 11 Online Cyber Services Grid */}
      {filteredServices.length === 0 ? (
        <div className="p-10 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500">
          {t('ಯಾವುದೇ ಸೇವೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ಹುಡುಕಾಟವನ್ನು ತೆರವುಗೊಳಿಸಿ.', 'No matching cyber services found. Try clearing your search filter.')}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredServices.map((service) => {
            const docs = lang === 'kn' ? service.requiredDocumentsKn : service.requiredDocuments;
            return (
              <div
                key={service.id}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-300 dark:hover:border-indigo-700 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-mono font-bold text-slate-400 dark:text-slate-500 tabular-nums">
                        {t('ಸೇವೆ', 'Service')} #{String(service.orderIndex).padStart(2, '0')} ·{' '}
                        {lang === 'kn' ? service.categoryKn : service.category}
                      </div>
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                        {lang === 'kn' ? service.nameKn : service.name}
                      </h3>
                      {lang === 'kn' && (
                        <div className="text-[11px] text-slate-400 font-medium">{service.name}</div>
                      )}
                    </div>
                    <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4" />
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {lang === 'kn' ? service.descriptionKn : service.description}
                  </p>

                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                    <Clock className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                    <span>{lang === 'kn' ? service.estimatedTimelineKn : service.estimatedTimeline}</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 space-y-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                      <FileCheck2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>{t('ಅಗತ್ಯವಿರುವ ದಾಖಲೆಗಳು', 'Required Documents')}</span>
                    </div>
                    <ul className="space-y-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                      {docs.map((doc, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                          <span className="leading-snug">{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex">
                  <button
                    type="button"
                    onClick={() => openApplyModal(service)}
                    className="w-full py-2.5 px-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{t('ಅರ್ಜಿ / ವಿನಂತಿ ಸಲ್ಲಿಸಿ', 'Apply / Request Service')}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span>{lang === 'kn' ? `${CYBER_SERVICES_LEGAL_NOTE_KN} (${CYBER_SERVICES_LEGAL_NOTE})` : CYBER_SERVICES_LEGAL_NOTE}</span>
        <span className="font-mono font-semibold text-slate-700 dark:text-slate-300 shrink-0">
          {t('ಸಹಾಯವಾಣಿ:', 'Helpline:')} +91 8073407706
        </span>
      </div>

      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 w-full max-w-xl rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {t('ಆನ್‌ಲೈನ್ ಸೈಬರ್ ಸಹಾಯ ವಿನಂತಿ', 'Online Cyber Assistance Request')}
                </div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {lang === 'kn' ? selectedService.nameKn : selectedService.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-xs">
              {submittedOrder ? (
                <div className="py-6 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-[11px] font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      {t('ವಿನಂತಿ ಸಂಖ್ಯೆ', 'Request Reference')} #{submittedOrder.orderNumber}
                    </div>
                    <h4 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      {t('ಸೇವಾ ವಿನಂತಿ ಸಲ್ಲಿಸಲಾಗಿದೆ', 'Service Request Submitted')}
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                      {t(
                        `${submittedOrder.serviceName} ಗಾಗಿ ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ತಂಡ ಸ್ವೀಕರಿಸಿದೆ. ಅಡ್ಮಿನ್ ಪರಿಶೀಲಿಸಿದ ನಂತರ ನಿಮಗೆ ಮುಂದಿನ ಮಾಹಿತಿ ನೀಡಲಾಗುತ್ತದೆ.`,
                        `Your request for ${submittedOrder.serviceName} has been received by the Sandhya Enterprises team. An administrator will review your checklist and send status updates.`
                      )}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        const ordId = submittedOrder.id;
                        setSelectedService(null);
                        onNavigateToOrders(ordId);
                      }}
                      className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>{t('ಅರ್ಜಿ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ', 'Track Application Status')}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedService(null)}
                      className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-xs hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      {t('ಸೇವೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ', 'Back to Services')}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitRequest} className="space-y-4">
                  <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                    <p className="text-[11px] text-amber-900 dark:text-amber-200 leading-relaxed">
                      {lang === 'kn' ? `${CYBER_SERVICES_LEGAL_NOTE_KN} (${CYBER_SERVICES_LEGAL_NOTE})` : CYBER_SERVICES_LEGAL_NOTE}
                    </p>
                  </div>

                  {errorMsg && (
                    <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-medium">
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        {t('ಅರ್ಜಿದಾರರ ಪೂರ್ಣ ಹೆಸರು *', 'Applicant Full Name *')}
                      </label>
                      <input
                        type="text"
                        required
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        {t('ಮೊಬೈಲ್ ಸಂಖ್ಯೆ *', 'Mobile Number *')}
                      </label>
                      <input
                        type="tel"
                        required
                        value={applicantPhone}
                        onChange={(e) => setApplicantPhone(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        {t('ಇಮೇಲ್ ವಿಳಾಸ *', 'Email Address *')}
                      </label>
                      <input
                        type="email"
                        required
                        value={applicantEmail}
                        onChange={(e) => setApplicantEmail(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        {t('ವಿನಂತಿಯ ವಿಧ', 'Request Type')}
                      </label>
                      <select
                        value={requestPurpose}
                        onChange={(e) => setRequestPurpose(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                      >
                        <option value="New Application Assistance">{t('ಹೊಸ ಅರ್ಜಿ ಸಹಾಯ', 'New Application Assistance')}</option>
                        <option value="Correction / Update Guidance">{t('ತಿದ್ದುಪಡಿ / ಅಪ್‌ಡೇಟ್ ಮಾರ್ಗದರ್ಶನ', 'Correction / Update Guidance')}</option>
                        <option value="Renewal / Re-issue Support">{t('ನವೀಕರಣ / ಮರುಮುದ್ರಣ ಸಹಾಯ', 'Renewal / Re-issue Support')}</option>
                        <option value="Document Formatting & Portal Upload">{t('ದಾಖಲೆ ಸಿದ್ಧತೆ ಮತ್ತು ಅಪ್‌ಲೋಡ್', 'Document Formatting & Portal Upload')}</option>
                        <option value="Application Status Verification">{t('ಅರ್ಜಿ ಸ್ಥಿತಿ ಪರಿಶೀಲನೆ', 'Application Status Verification')}</option>
                      </select>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2">
                    <div className="font-bold text-slate-800 dark:text-slate-200">
                      {t('ನಿಮ್ಮ ಬಳಿ ಸಿದ್ಧವಿರುವ ದಾಖಲೆಗಳನ್ನು ಗುರುತಿಸಿ:', 'Confirm Documents You Have Ready:')}
                    </div>
                    <div className="space-y-2">
                      {(lang === 'kn' ? selectedService.requiredDocumentsKn : selectedService.requiredDocuments).map((doc, idx) => (
                        <label key={idx} className="flex items-start gap-2.5 cursor-pointer text-slate-700 dark:text-slate-300">
                          <input
                            type="checkbox"
                            checked={checkedDocs.includes(doc)}
                            onChange={() => toggleDocCheck(doc)}
                            className="mt-0.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                          />
                          <span>{doc}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t('ಹೆಚ್ಚುವರಿ ವಿವರಗಳು / ಸೂಚನೆಗಳು', 'Specific Details / Notes for Review Team')}
                    </label>
                    <textarea
                      rows={3}
                      value={additionalNotes}
                      onChange={(e) => setAdditionalNotes(e.target.value)}
                      placeholder={t('ತಿದ್ದುಪಡಿ ವಿವರಗಳು, ರಾಜ್ಯ ಪೋರ್ಟಲ್ ಹೆಸರು ಅಥವಾ ತುರ್ತು ದಿನಾಂಕವನ್ನು ನಮೂದಿಸಿ...', 'Mention required correction details, preferred language, state portal name, or deadline...')}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t('ಪೂರಕ ದಾಖಲೆ ಲಗತ್ತಿಸಿ (ಐಚ್ಛಿಕ, ಗರಿಷ್ಠ 3 MB)', 'Attach Supporting Document / Form (Optional, max 3 MB)')}
                    </label>
                    <label className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 cursor-pointer hover:border-indigo-400">
                      <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300 truncate">
                        <Upload className="w-4 h-4 text-indigo-500 shrink-0" />
                        <span className="truncate">
                          {attachedFile ? `${attachedFile.name} (${attachedFile.size})` : t('PDF, JPG ಅಥವಾ PNG ಆಯ್ಕೆಮಾಡಿ', 'Choose PDF, JPG, or PNG file')}
                        </span>
                      </span>
                      <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 shrink-0 ml-2">
                        {t('ಆಯ್ಕೆಮಾಡಿ', 'Browse')}
                      </span>
                      <input type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={handleFilePick} className="hidden" />
                    </label>
                  </div>

                  <label className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={legalAck}
                      onChange={(e) => setLegalAck(e.target.checked)}
                      className="mt-0.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      {t(
                        'ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಆನ್‌ಲೈನ್ ಸಹಾಯ, ದಾಖಲೆ ತಯಾರಿ ಮತ್ತು ಮಾರ್ಗದರ್ಶನವನ್ನು ಮಾತ್ರ ನೀಡುತ್ತದೆ ಮತ್ತು ಇದು ಯಾವುದೇ ಸರ್ಕಾರಿ ಇಲಾಖೆಯಲ್ಲ ಎಂದು ನಾನು ಅರ್ಥಮಾಡಿಕೊಂಡಿದ್ದೇನೆ.',
                        'I understand that Sandhya Enterprises provides private online assistance, form preparation, and document guidance, and is not a government department.'
                      )}
                    </span>
                  </label>

                  <div className="flex items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelectedService(null)}
                      className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      {t('ರದ್ದುಮಾಡಿ', 'Cancel')}
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      <Send className="w-4 h-4" />
                      <span>{submitting ? t('ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...', 'Submitting Request...') : t('ಸಹಾಯ ವಿನಂತಿ ಸಲ್ಲಿಸಿ', 'Submit Assistance Request')}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
