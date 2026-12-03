import React, { useState, useEffect } from 'react';
import { X, Check, ArrowRight, Calculator, ShieldCheck } from 'lucide-react';
import { api } from '../../services/api';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

interface AIQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOrderCreated: (orderId: string) => void;
}

export const AIQuoteModal: React.FC<AIQuoteModalProps> = ({ isOpen, onClose, onOrderCreated }) => {
  const { createOrder } = useData();
  const { user } = useAuth();
  const { lang, t } = useLanguage();

  const [businessType, setBusinessType] = useState('E-Commerce / Direct-to-Consumer');
  const [servicesRequired, setServicesRequired] = useState<string[]>(['Website Development', 'UI/UX Design']);
  const [timeline, setTimeline] = useState('Standard (2 to 4 weeks)');
  const [budget, setBudget] = useState('₹5,000 - ₹10,000 (Business Website)');
  const [projectDetails, setProjectDetails] = useState('');
  const [loading, setLoading] = useState(false);
  const [quoteResult, setQuoteResult] = useState<any>(null);

  useEffect(() => {
    if (isOpen) {
      setQuoteResult(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const toggleService = (srv: string) => {
    setServicesRequired((prev) =>
      prev.includes(srv) ? prev.filter((s) => s !== srv) : [...prev, srv]
    );
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await api.generateAIQuote({
        businessType,
        servicesRequired,
        timeline,
        budget,
        projectDetails,
        lang,
      });
      setQuoteResult(result);
    } catch {
      setQuoteResult({
        projectTitle: t(`${businessType} ಡಿಜಿಟಲ್ ಪ್ಯಾಕೇಜ್`, `${businessType} Digital Acceleration Package`),
        summary: t(
          'ಸಂಪೂರ್ಣ ವೆಬ್ ಅಪ್ಲಿಕೇಶನ್, ಬ್ರ್ಯಾಂಡಿಂಗ್ ಮತ್ತು ಸುರಕ್ಷಿತ ಮೈಲಿಗಲ್ಲು ಪಾವತಿ ಸೌಲಭ್ಯ.',
          'Complete web application, branding system, and responsive interfaces with milestone escrow payments.'
        ),
        estimatedTotalINR: 34999,
        advanceAmountINR: 17499.5,
        balanceAmountINR: 17499.5,
        turnaroundDays: 14,
        recommendedServices: servicesRequired,
        scopeBreakdown: [
          { phase: t('ವಿನ್ಯಾಸ ಮತ್ತು ವೈರ್‌ಫ್ರೇಮ್', 'Architecture & UX Wireframes'), deliverables: t('ಇಂಟರಾಕ್ಟಿವ್ ಸ್ಕ್ರೀನ್ ವಿನ್ಯಾಸ', 'Interactive screens and user flow'), days: 4 },
          { phase: t('ಫುಲ್-ಸ್ಟ್ಯಾಕ್ ಅಭಿವೃದ್ಧಿ', 'Full-Stack Development'), deliverables: t('ರಿಯಾಕ್ಟ್ ವೆಬ್‌ಸೈಟ್ ಮತ್ತು ಡೇಟಾಬೇಸ್', 'React SPA, Express API, and database wiring'), days: 7 },
          { phase: t('ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆ', 'QA Review & Staging'), deliverables: t('ಗ್ರಾಹಕ ಪ್ರಿವ್ಯೂ ಮತ್ತು ವೇಗ ತಪಾಸಣೆ', 'Client preview staging and performance audit'), days: 2 },
          { phase: t('ಅಂತಿಮ ಬಿಡುಗಡೆ', 'Production Release'), deliverables: t('ಸೋರ್ಸ್ ಕೋಡ್ ಮತ್ತು ಪರವಾನಗಿ ಹಸ್ತಾಂತರ', 'Source repo, domain DNS, and license handover'), days: 1 },
        ],
        techStackRecommendation: ['React 19', 'Tailwind CSS', 'Node.js', 'PostgreSQL / Express'],
      });
    } finally {
      setLoading(false);
    }
  };

  const handleBookQuote = async () => {
    if (!quoteResult) return;
    setLoading(true);
    try {
      const newOrder = await createOrder({
        serviceId: 'one-page-business',
        serviceTitle: quoteResult.projectTitle,
        customerId: user?.id || 'user-demo-customer',
        customerName: user?.name || 'Rohan Sharma',
        customerEmail: user?.email || 'rohan.sharma@apextech.in',
        customerPhone: user?.phone || '+91 8073407706',
        requirements: `Custom Quote Scope:\n${quoteResult.summary}\n\nDeliverables:\n${quoteResult.scopeBreakdown?.map((s: any) => `${s.phase}: ${s.deliverables}`).join('\n')}`,
        totalAmount: quoteResult.estimatedTotalINR,
        advancePercentage: 50,
      });
      onOrderCreated(newOrder.id);
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Calculator className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {t('ತ್ವರಿತ ದರ ಅಂದಾಜು ಕ್ಯಾಲ್ಕುಲೇಟರ್', 'Instant Quote Calculator')}
              </h3>
              <p className="text-[11px] text-slate-500">
                {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ದರ ಮಾರ್ಗಸೂಚಿಯ ಪ್ರಕಾರ ತ್ವರಿತ ಅಂದಾಜು', 'Instant scoping powered by Sandhya Enterprises commercial guidelines')}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 text-xs">
          {!quoteResult ? (
            <form onSubmit={handleGenerate} className="space-y-4">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ನಿಮ್ಮ ವ್ಯಾಪಾರದ ವಿಭಾಗ / ಉದ್ಯಮ', 'Your Business Category / Industry')}
                </label>
                <select
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                >
                  <option value="SaaS & Cloud Software">{t('ಸಾಫ್ಟ್‌ವೇರ್ ಮತ್ತು ಕ್ಲೌಡ್', 'SaaS & Cloud Software')}</option>
                  <option value="E-Commerce / Direct-to-Consumer">{t('ಇ-ಕಾಮರ್ಸ್ / ಅಂಗಡಿ ವ್ಯಾಪಾರ', 'E-Commerce / Direct-to-Consumer')}</option>
                  <option value="Healthcare & Medical Tech">{t('ಆರೋಗ್ಯ ಮತ್ತು ಕ್ಲಿನಿಕ್', 'Healthcare & Medical Tech')}</option>
                  <option value="Financial & Legal Services">{t('ಹಣಕಾಸು ಮತ್ತು ಕಾನೂನು ಸೇವೆಗಳು', 'Financial & Legal Services')}</option>
                  <option value="Real Estate & Architecture">{t('ರಿಯಲ್ ಎಸ್ಟೇಟ್ ಮತ್ತು ನಿರ್ಮಾಣ', 'Real Estate & Architecture')}</option>
                  <option value="Consulting & Agency">{t('ಸಲಹಾ ಮತ್ತು ಸೇವಾ ಸಂಸ್ಥೆ', 'Consulting & Agency')}</option>
                  <option value="Manufacturing & Industrial">{t('ಉತ್ಪಾದನೆ ಮತ್ತು ಕೈಗಾರಿಕೆ', 'Manufacturing & Industrial')}</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ಅಗತ್ಯವಿರುವ ಸೇವೆಗಳು (ಒಂದು ಅಥವಾ ಹೆಚ್ಚನ್ನು ಆರಿಸಿ)', 'Required Capabilities (Select all that apply)')}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'Website Development', kn: 'ವೆಬ್‌ಸೈಟ್ ಅಭಿವೃದ್ಧಿ' },
                    { id: 'UI/UX Design', kn: 'UI/UX ವಿನ್ಯಾಸ' },
                    { id: 'Logo & Branding', kn: 'ಲೋಗೋ ಮತ್ತು ಬ್ರ್ಯಾಂಡಿಂಗ್' },
                    { id: 'SEO & Marketing', kn: 'SEO ಮತ್ತು ಮಾರ್ಕೆಟಿಂಗ್' },
                    { id: 'Creative Copywriting', kn: 'ಕ್ರಿಯೇಟಿವ್ ಬರವಣಿಗೆ' },
                    { id: 'Business Solutions', kn: 'ವ್ಯಾಪಾರ ಪರಿಹಾರಗಳು' },
                  ].map((srv) => (
                    <button
                      type="button"
                      key={srv.id}
                      onClick={() => toggleService(srv.id)}
                      className={`py-2 px-2.5 rounded-lg border text-left flex items-center justify-between transition-colors cursor-pointer ${
                        servicesRequired.includes(srv.id)
                          ? 'border-indigo-600 bg-indigo-50/60 dark:bg-indigo-950/40 font-semibold text-indigo-700 dark:text-indigo-300'
                          : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span>{lang === 'kn' ? srv.kn : srv.id}</span>
                      {servicesRequired.includes(srv.id) && <Check className="w-3.5 h-3.5 text-indigo-600" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t('ವಿತರಣಾ ಸಮಯ', 'Target Delivery Horizon')}
                  </label>
                  <select
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  >
                    <option value="Urgent (1 to 2 weeks)">{t('ತುರ್ತು (1 ರಿಂದ 2 ವಾರಗಳು)', 'Urgent (1 to 2 weeks)')}</option>
                    <option value="Standard (2 to 4 weeks)">{t('ಸಾಮಾನ್ಯ (2 ರಿಂದ 4 ವಾರಗಳು)', 'Standard (2 to 4 weeks)')}</option>
                    <option value="Strategic (4 to 8 weeks)">{t('ವಿಸ್ತೃತ (4 ರಿಂದ 8 ವಾರಗಳು)', 'Strategic (4 to 8 weeks)')}</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t('ಅಂದಾಜು ಬಜೆಟ್ (INR)', 'Target Budget Range (INR)')}
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  >
                    <option value="Under ₹5,000 (Starter Package)">{t('₹5,000 ಒಳಗೆ (ಆರಂಭಿಕ)', 'Under ₹5,000 (Starter Package)')}</option>
                    <option value="₹5,000 - ₹10,000 (Business Website)">{t('₹5,000 - ₹10,000 (ವ್ಯಾಪಾರ ವೆಬ್‌ಸೈಟ್)', '₹5,000 - ₹10,000 (Business Website)')}</option>
                    <option value="₹10,000 - ₹20,000 (Premium Website)">{t('₹10,000 - ₹20,000 (ಪ್ರೀಮಿಯಂ)', '₹10,000 - ₹20,000 (Premium Website)')}</option>
                    <option value="₹20,000+ (Custom Portal / Enterprise)">{t('₹20,000+ (ಕಸ್ಟಮ್ ಪೋರ್ಟಲ್)', '₹20,000+ (Custom Portal / Enterprise)')}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {t('ವಿಶೇಷ ಅವಶ್ಯಕತೆಗಳು (ಐಚ್ಛಿಕ)', 'Specific Objectives & Features (Optional)')}
                </label>
                <textarea
                  rows={3}
                  value={projectDetails}
                  onChange={(e) => setProjectDetails(e.target.value)}
                  placeholder={t(
                    'ಉದಾ: ನಮಗೆ ವಾಟ್ಸಾಪ್ ಸಂಪರ್ಕವಿರುವ ವೇಗದ ವೆಬ್‌ಸೈಟ್ ಮತ್ತು ಲೋಗೋ ಬೇಕಾಗಿದೆ.',
                    'E.g., We need a sleek business website + WhatsApp integration, mobile-first responsiveness, and logo.'
                  )}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <span>{t('ಅಂದಾಜು ಸಿದ್ಧವಾಗುತ್ತಿದೆ...', 'Generating Estimate...')}</span>
                ) : (
                  <>
                    <Calculator className="w-4 h-4" />
                    <span>{t('ತ್ವರಿತ ದರ ಅಂದಾಜು ಪಡೆಯಿರಿ', 'Generate Instant Quote & Milestone Plan')}</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="p-4 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-800/60">
                <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {t('ಕಸ್ಟಮ್ ಪ್ರಾಜೆಕ್ಟ್ ಪ್ರಸ್ತಾವನೆ', 'Custom Scoped Proposal')}
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                  {quoteResult.projectTitle}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                  {quoteResult.summary}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 text-center">
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">{t('ಒಟ್ಟು ದರ', 'Total Price')}</div>
                  <div className="text-lg font-extrabold text-slate-900 dark:text-white font-mono tabular-nums mt-0.5">
                    ₹{quoteResult.estimatedTotalINR.toLocaleString('en-IN')}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-indigo-500 uppercase font-semibold">{t('50% ಮುಂಗಡ', '50% Advance Due')}</div>
                  <div className="text-lg font-extrabold text-indigo-600 dark:text-indigo-400 font-mono tabular-nums mt-0.5">
                    ₹{quoteResult.advanceAmountINR.toLocaleString('en-IN')}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-emerald-500 uppercase font-semibold">{t('ವಿತರಣಾ ಸಮಯ', 'Delivery Time')}</div>
                  <div className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400 font-mono tabular-nums mt-0.5">
                    {quoteResult.turnaroundDays} {t('ದಿನಗಳು', 'Days')}
                  </div>
                </div>
              </div>

              <div>
                <h5 className="font-semibold text-slate-900 dark:text-white mb-2">
                  {t('ಪ್ರಾಜೆಕ್ಟ್ ಹಂತಗಳು', 'Project Execution Phases')}
                </h5>
                <div className="space-y-2">
                  {quoteResult.scopeBreakdown?.map((phase: any, idx: number) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-start justify-between gap-3"
                    >
                      <div>
                        <div className="font-semibold text-slate-900 dark:text-slate-200">
                          {idx + 1}. {phase.phase}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{phase.deliverables}</div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                        {phase.days} {t('ದಿನಗಳು', 'Days')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-slate-500 bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-200/60 dark:border-slate-800">
                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>
                  <strong>{t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಸುರಕ್ಷತೆ:', 'Sandhya Enterprises Escrow:')}</strong>{' '}
                  {t(
                    'ಮುಂಗಡ ಪಾವತಿ ದೃಢಪಟ್ಟ ತಕ್ಷಣ ಕೆಲಸ ಆರಂಭವಾಗುತ್ತದೆ. ಅಂತಿಮ ಪಾವತಿಯ ನಂತರ ಎಲ್ಲಾ ಫೈಲ್‌ಗಳನ್ನು ನೀಡಲಾಗುತ್ತದೆ.',
                    'Advance is held securely. Work commences immediately upon payment. Full source code released upon balance clearance.'
                  )}
                </span>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setQuoteResult(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-xs hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  {t('ಬದಲಾವಣೆ ಮಾಡಿ', 'Adjust Parameters')}
                </button>
                <button
                  type="button"
                  onClick={handleBookQuote}
                  disabled={loading}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <span>{t('50% ಮುಂಗಡದೊಂದಿಗೆ ಆರ್ಡರ್ ಮಾಡಿ', 'Order Now with 50% Advance')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
