import React, { useState, useEffect } from 'react';
import {
  X,
  Check,
  ArrowRight,
  ShieldCheck,
  Upload,
  Sparkles,
  Lock,
  FileText,
  Image as ImageIcon,
  Link as LinkIcon,
  CheckCircle2,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedService } from '../../data/servicesData';
import { BrandLogo } from '../common/BrandLogo';

interface OrderWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
  onOrderSuccess: (orderId: string, needsAdvancePayment: boolean) => void;
}

export const OrderWizardModal: React.FC<OrderWizardModalProps> = ({
  isOpen,
  onClose,
  initialServiceId,
  onOrderSuccess,
}) => {
  const { services, createOrder } = useData();
  const { user } = useAuth();
  const { lang, t } = useLanguage();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    initialServiceId || services[0]?.id || 'posters'
  );

  const [customerName, setCustomerName] = useState(user?.name || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '');

  useEffect(() => {
    if (user) {
      setCustomerName(user.name || '');
      setCustomerEmail(user.email || '');
      setCustomerPhone(user.phone || '');
    }
  }, [user]);

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setSelectedServiceId(initialServiceId || services[0]?.id || 'posters');
      setAiGenerating(false);
      setAiGenerationProgress(0);
      setCreatedOrderId(null);
    }
  }, [isOpen, initialServiceId]);

  const [brandName, setBrandName] = useState('');
  const [tagline, setTagline] = useState('');
  const [businessType, setBusinessType] = useState('Local Business / Startup');
  const [keyFeatures, setKeyFeatures] = useState<string[]>(['Mobile Responsive', 'WhatsApp Integration', 'Contact Form']);
  const [colorPreference, setColorPreference] = useState('Indigo & Tech Blue');
  const [referenceUrl, setReferenceUrl] = useState('');
  const [customBrief, setCustomBrief] = useState('');

  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; size: string; type: string }[]>([]);
  const [hasLogoUpload, setHasLogoUpload] = useState(false);

  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiGenerationProgress, setAiGenerationProgress] = useState(0);
  const [aiGenerationStep, setAiGenerationStep] = useState('');
  const [createdOrderId, setCreatedOrderId] = useState<string | null>(null);

  if (!isOpen || services.length === 0) return null;

  const rawService = services.find((s) => s.id === selectedServiceId) || services[0];
  const currentService = getLocalizedService(rawService, lang);
  const advanceAmount = Math.round(rawService.basePrice * (rawService.advancePercentage / 100));

  const handleAddFile = (e: React.ChangeEvent<HTMLInputElement>, isLogo: boolean = false) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setUploadedFiles((prev) => [
        ...prev,
        {
          name: isLogo ? `[LOGO] ${file.name}` : file.name,
          size: `${Math.max(0.1, file.size / (1024 * 1024)).toFixed(1)} MB`,
          type: file.type || 'image/png',
        },
      ]);
      if (isLogo) setHasLogoUpload(true);
    }
  };

  const toggleFeature = (feature: string) => {
    setKeyFeatures((prev) =>
      prev.includes(feature) ? prev.filter((f) => f !== feature) : [...prev, feature]
    );
  };

  const handleSynthesizeDraft = async () => {
    setAiGenerating(true);
    setAiGenerationProgress(25);
    setAiGenerationStep(t('1. ನಿಮ್ಮ ಸೇವಾ ವಿನಂತಿ ಮತ್ತು ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...', '1. Capturing your service requirements & uploaded references...'));

    await new Promise((r) => setTimeout(r, 450));
    setAiGenerationProgress(60);
    setAiGenerationStep(t('2. ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ತಂಡಕ್ಕೆ ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ದಾಖಲಿಸಲಾಗುತ್ತಿದೆ...', '2. Logging custom request with the Sandhya Enterprises team...'));

    await new Promise((r) => setTimeout(r, 500));
    setAiGenerationProgress(90);
    setAiGenerationStep(t('3. ಅಡ್ಮಿನ್ ಪರಿಶೀಲನಾ ಪಟ್ಟಿಗೆ ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...', '3. Routing project brief to Sandhya Enterprises Admin QA...'));

    try {
      const compiledRequirements = `Service: ${rawService.title}
Brand Name: ${brandName || 'Sandhya Enterprises Client'}
Tagline: ${tagline || 'ನಿಮ್ಮ ಎಲ್ಲಾ ಆನ್‌ಲೈನ್ ಸೇವೆಗಳಿಗೆ ನಂಬಿಕೆಯ ಸ್ಥಳ'}
Business Type: ${businessType}
Key Inclusions: ${keyFeatures.join(', ')}
Color Palette: ${colorPreference}
Reference URL: ${referenceUrl || 'None specified'}
Specific Brief: ${customBrief || 'Please build per Sandhya Enterprises production standards.'}`;

      const newOrder = await createOrder({
        serviceId: rawService.id,
        serviceTitle: rawService.title,
        customerId: user?.id || 'user-demo-customer',
        customerName: customerName || user?.name || 'Customer',
        customerEmail: customerEmail || user?.email || 'sandhyaenterprises.gas@yahoo.com',
        customerPhone: customerPhone || user?.phone || '+91 8073407706',
        requirements: compiledRequirements,
        totalAmount: rawService.basePrice,
        advancePercentage: rawService.advancePercentage,
        files: uploadedFiles,
        collectedAssets: {
          brandName,
          tagline,
          targetAudience: 'Karnataka & Indian Customers',
          colorPalette: [colorPreference],
          logoUploaded: hasLogoUpload,
          referenceLinks: referenceUrl ? [referenceUrl] : [],
          serviceSpecificAnswers: {
            businessType,
            keyFeatures: keyFeatures.join(', '),
            colorPreference,
          },
        },
      });

      setCreatedOrderId(newOrder.id);
      setAiGenerationProgress(100);
      setAiGenerationStep(t('ಪೂರ್ಣಗೊಂಡಿದೆ: ಪ್ರಾಜೆಕ್ಟ್ ಡ್ರಾಫ್ಟ್ ಅಡ್ಮಿನ್ ಪರಿಶೀಲನೆಗೆ ಸಿದ್ಧವಾಗಿದೆ.', 'Completed: Project draft queued for Sandhya Enterprises QA review.'));
      await new Promise((r) => setTimeout(r, 350));
      setStep(4);
    } finally {
      setAiGenerating(false);
    }
  };

  const handleFinish = (payNow: boolean) => {
    if (createdOrderId) {
      onOrderSuccess(createdOrderId, payNow && advanceAmount > 0);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/60">
          <div className="flex items-center gap-3">
            <BrandLogo size="sm" />
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                {t(`ಪ್ರಾಜೆಕ್ಟ್ ಪ್ರಕ್ರಿಯೆ · ಹಂತ ${step} / 4`, `Project Workflow · Step ${step} of 4`)}
              </span>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                {step === 1 && t('ಹಂತ 1: ಸೇವಾ ಪ್ಯಾಕೇಜ್ ಆಯ್ಕೆಮಾಡಿ', 'Step 1: Select Service Package')}
                {step === 2 && t(`ಹಂತ 2: ${currentService.title} ವಿವರಗಳು`, `Step 2: Project Requirements for ${currentService.title}`)}
                {step === 3 && t('ಹಂತ 3: ಡ್ರಾಫ್ಟ್ ಸಿದ್ಧತೆ ಮತ್ತು ಅಡ್ಮಿನ್ ಪರಿಶೀಲನೆ', 'Step 3: Studio Draft & QA Preparation')}
                {step === 4 && t('ಹಂತ 4: ಪ್ರಾಜೆಕ್ಟ್ ಸಾರಾಂಶ ಮತ್ತು ಮುಂಗಡ ಪಾವತಿ', 'Step 4: Project Summary & Advance Escrow')}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6 text-xs flex-1">
          {step === 1 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="block font-bold text-slate-800 dark:text-slate-200 text-xs">
                  {t('ನಿಮ್ಮ ವ್ಯಾಪಾರಕ್ಕೆ ಸೂಕ್ತವಾದ ಡಿಜಿಟಲ್ ಸೇವೆಯನ್ನು ಆರಿಸಿ', 'Choose an Affordable Digital Solution for Your Business')}
                </label>
                <span className="text-[11px] text-slate-400 font-mono">
                  {user ? t('ಎಲ್ಲಾ ದರಗಳು ₹ ನಲ್ಲಿ', 'All prices in INR (₹)') : t('ಲಾಗಿನ್ ಆದ ನಂತರ ದರ', 'Rates shown after sign-in')}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-72 overflow-y-auto p-1">
                {services.map((raw) => {
                  const srv = getLocalizedService(raw, lang);
                  return (
                    <div
                      key={raw.id}
                      onClick={() => setSelectedServiceId(raw.id)}
                      className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all ${
                        selectedServiceId === raw.id
                          ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 shadow-sm ring-2 ring-indigo-500/20'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-slate-900 dark:text-white text-xs">{srv.title}</span>
                        {selectedServiceId === raw.id && <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-1 line-clamp-2">{srv.shortDescription}</div>
                      <div className="mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between font-mono text-[11px]">
                        <span className="font-extrabold text-slate-900 dark:text-slate-100 tabular-nums">
                          {!user
                            ? t('ಲಾಗಿನ್ ನಂತರ ದರ', 'Login for Rate')
                            : raw.id === 'free-consultation'
                            ? t('ಉಚಿತ (₹0)', 'Free (₹0)')
                            : raw.id === 'custom-advanced' || raw.basePrice === 0
                            ? t('ಕಸ್ಟಮ್ ದರ', 'Custom Quote')
                            : `₹${raw.basePrice.toLocaleString('en-IN')}`}
                        </span>
                        <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
                          {raw.turnaroundDays}{t('ದಿನ', 'd')} {t('ವಿತರಣೆ', 'Delivery')}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <span>{currentService.title} — {t('ಸೇರಿದ ವಿವರಗಳು:', 'Deliverables Included:')}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-600 dark:text-slate-400">
                  {currentService.deliverables.map((del, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div className="p-3.5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="text-xs">
                  <div className="font-bold text-indigo-950 dark:text-indigo-200">
                    {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಪ್ರಾಜೆಕ್ಟ್ ವಿವರ ಸಂಗ್ರಹ', 'Sandhya Enterprises Project Intake')}
                  </div>
                  <p className="text-[11px] text-indigo-800/90 dark:text-indigo-300/90 mt-0.5">
                    {t(
                      `${currentService.title} ಗಾಗಿ ವಿವರಗಳನ್ನು ನೀಡಿ. ನಮ್ಮ ತಂಡವು ಆರಂಭಿಕ ಡ್ರಾಫ್ಟ್ ಸಿದ್ಧಪಡಿಸಿ ಅಡ್ಮಿನ್ ಪರಿಶೀಲನೆಗೆ ಕಳುಹಿಸುತ್ತದೆ.`,
                      `Share details for ${currentService.title}. Our production team prepares the initial draft for Sandhya Enterprises QA review.`
                    )}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t('ನಿಮ್ಮ ಹೆಸರು', 'Your Name')}
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t('ಫೋನ್ / ವಾಟ್ಸಾಪ್', 'Phone / WhatsApp')}
                  </label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t('ಇಮೇಲ್ ವಿಳಾಸ', 'Email Address')}
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/80 space-y-4">
                <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 text-xs">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  <span>{t('ಸೇವಾ ವಿವರಗಳು', 'Service Specifications')}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t('ಬ್ರ್ಯಾಂಡ್ / ವ್ಯಾಪಾರದ ಹೆಸರು', 'Brand / Business Name')}
                    </label>
                    <input
                      type="text"
                      placeholder={t('ಉದಾ: ಕಾವೇರಿ ಡಿಜಿಟಲ್ ಸ್ಟೋರ್', 'e.g. Apex Tech Solutions')}
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t('ಟ್ಯಾಗ್‌ಲೈನ್ / ಘೋಷವಾಕ್ಯ (ಐಚ್ಛಿಕ)', 'Tagline / Slogan (Optional)')}
                    </label>
                    <input
                      type="text"
                      placeholder={t('ಉದಾ: ಉತ್ತಮ ಸೇವೆ, ನಂಬಿಕೆಯ ಹೆಸರು', 'e.g. Empowering Small Businesses')}
                      value={tagline}
                      onChange={(e) => setTagline(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t('ವ್ಯಾಪಾರದ ವಿಧ', 'Business Type / Industry')}
                    </label>
                    <select
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    >
                      <option value="Local Retail & Store">{t('ಸ್ಥಳೀಯ ಅಂಗಡಿ ಮತ್ತು ವ್ಯಾಪಾರ', 'Local Retail & Store')}</option>
                      <option value="Clinic / Healthcare">{t('ಕ್ಲಿನಿಕ್ / ಆರೋಗ್ಯ ಸೇವೆ', 'Clinic / Healthcare')}</option>
                      <option value="Food, Restaurant & Cafe">{t('ಹೋಟೆಲ್ / ರೆಸ್ಟೋರೆಂಟ್ / ಕೆಫೆ', 'Food, Restaurant & Cafe')}</option>
                      <option value="Professional Services & Legal">{t('ವೃತ್ತಿಪರ ಸೇವೆಗಳು', 'Professional Services & Legal')}</option>
                      <option value="IT, SaaS & Software">{t('ಐಟಿ ಮತ್ತು ಸಾಫ್ಟ್‌ವೇರ್', 'IT, SaaS & Software')}</option>
                      <option value="Real Estate & Interior">{t('ರಿಯಲ್ ಎಸ್ಟೇಟ್', 'Real Estate & Interior')}</option>
                      <option value="Personal Portfolio & Creator">{t('ವೈಯಕ್ತಿಕ ಪೋರ್ಟ್‌ಫೋಲಿಯೋ', 'Personal Portfolio & Creator')}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t('ಇಷ್ಟದ ಬಣ್ಣದ ಶೈಲಿ', 'Preferred Color Scheme')}
                    </label>
                    <select
                      value={colorPreference}
                      onChange={(e) => setColorPreference(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    >
                      <option value="Indigo & Tech Blue">{t('ಇಂಡಿಗೋ ಮತ್ತು ನೀಲಿ (ಆಧುನಿಕ)', 'Indigo & Tech Blue (Modern & Trustworthy)')}</option>
                      <option value="Luxury Emerald & Gold">{t('ಪಚ್ಚೆ ಮತ್ತು ಚಿನ್ನದ ಬಣ್ಣ (ಪ್ರೀಮಿಯಂ)', 'Luxury Emerald & Gold (Premium)')}</option>
                      <option value="Crimson & Charcoal">{t('ಕೆಂಪು ಮತ್ತು ಕಪ್ಪು (ಆಕರ್ಷಕ)', 'Crimson & Charcoal (Bold & Energetic)')}</option>
                      <option value="Minimalist Monochrome">{t('ಸರಳ ಬಿಳಿ ಮತ್ತು ಕಪ್ಪು', 'Minimalist Monochrome (Clean & Elegant)')}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    {t('ಅಗತ್ಯವಿರುವ ಮುಖ್ಯ ಸೌಲಭ್ಯಗಳನ್ನು ಆರಿಸಿ', 'Select Key Features Needed')}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'Mobile Responsive', kn: 'ಮೊಬೈಲ್ ಸ್ನೇಹಿ' },
                      { id: 'WhatsApp Integration', kn: 'ವಾಟ್ಸಾಪ್ ಬಟನ್' },
                      { id: 'Contact Form', kn: 'ಸಂಪರ್ಕ ಫಾರ್ಮ್' },
                      { id: 'Google Maps Location', kn: 'ಗೂಗಲ್ ಮ್ಯಾಪ್' },
                      { id: 'Social Media Links', kn: 'ಸೋಷಿಯಲ್ ಮೀಡಿಯಾ' },
                      { id: 'SEO Setup', kn: 'SEO ಸೆಟಪ್' },
                    ].map((feat) => {
                      const isSelected = keyFeatures.includes(feat.id);
                      return (
                        <button
                          key={feat.id}
                          type="button"
                          onClick={() => toggleFeature(feat.id)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer flex items-center gap-1 ${
                            isSelected
                              ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-slate-300'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3" />}
                          <span>{lang === 'kn' ? feat.kn : feat.id}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t('ಮಾದರಿ ವೆಬ್‌ಸೈಟ್ ಲಿಂಕ್ (ಐಚ್ಛಿಕ)', 'Reference Website / Inspiration Link (Optional)')}
                  </label>
                  <div className="relative">
                    <LinkIcon className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="url"
                      placeholder="https://example.com"
                      value={referenceUrl}
                      onChange={(e) => setReferenceUrl(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {t('ವಿಶೇಷ ಸೂಚನೆಗಳು ಮತ್ತು ವಿನ್ಯಾಸದ ಆಶಯಗಳು', 'Specific Requirements & Design Preferences')}
                  </label>
                  <textarea
                    rows={3}
                    placeholder={t('ನಿಮ್ಮ ವ್ಯಾಪಾರದ ವಿವರ, ಕನ್ನಡ/ಇಂಗ್ಲಿಷ್ ಪಠ್ಯ ಅಥವಾ ವಿಶೇಷ ಅಗತ್ಯಗಳನ್ನು ಬರೆಯಿರಿ...', 'Describe any specific ideas, target audience notes, or must-have sections...')}
                    value={customBrief}
                    onChange={(e) => setCustomBrief(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="block font-bold text-slate-800 dark:text-slate-200 text-xs">
                  {t('ಪ್ರಾಜೆಕ್ಟ್ ಫೈಲ್‌ಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ (ಲೋಗೋ, ಫೋಟೋ, ದಾಖಲೆಗಳು)', 'Collect Project Assets (Logo, Images, Documents)')}
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-indigo-400 transition-colors text-center bg-slate-50/50 dark:bg-slate-800/30">
                    <ImageIcon className="w-5 h-5 text-indigo-500 mx-auto mb-1" />
                    <label className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 cursor-pointer block">
                      {t('ಲೋಗೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ (PNG, SVG)', 'Upload Logo (PNG, SVG, JPG)')}
                      <input type="file" accept="image/*" onChange={(e) => handleAddFile(e, true)} className="hidden" />
                    </label>
                  </div>

                  <div className="p-3.5 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700 hover:border-indigo-400 transition-colors text-center bg-slate-50/50 dark:bg-slate-800/30">
                    <Upload className="w-5 h-5 text-indigo-500 mx-auto mb-1" />
                    <label className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 cursor-pointer block">
                      {t('ಚಿತ್ರಗಳು ಅಥವಾ ದಾಖಲೆಗಳನ್ನು ಲಗತ್ತಿಸಿ', 'Attach Images or Documents')}
                      <input type="file" onChange={(e) => handleAddFile(e, false)} className="hidden" />
                    </label>
                  </div>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    {uploadedFiles.map((f, i) => (
                      <div key={i} className="flex items-center justify-between p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px]">
                        <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">{f.name}</span>
                        <span className="text-slate-400 font-mono text-[10px]">{f.size}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 py-4">
              <div className="text-center space-y-2">
                <div className="w-14 h-14 rounded-3xl bg-indigo-600 text-white flex items-center justify-center mx-auto shadow-xl shadow-indigo-600/30">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {t('ವಿನಂತಿ ದಾಖಲೆ ಮತ್ತು ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆ', 'Request Logging & QA Preparation')}
                </h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  {t('ನಿಮ್ಮ ಅಗತ್ಯವನ್ನು ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ತಂಡಕ್ಕೆ ನೇರವಾಗಿ ದಾಖಲಿಸಲಾಗುತ್ತಿದೆ.', 'Forwarding your exact requirements directly to the Sandhya Enterprises team.')}
                </p>
              </div>

              <div className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{aiGenerationStep}</span>
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{aiGenerationProgress}%</span>
                </div>

                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-indigo-500 to-purple-600 h-full rounded-full transition-all duration-300"
                    style={{ width: `${aiGenerationProgress}%` }}
                  />
                </div>
              </div>

              <div className="p-4 rounded-3xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 space-y-2 text-xs text-amber-950 dark:text-amber-200">
                <div className="flex items-center gap-2 font-bold text-amber-800 dark:text-amber-300">
                  <ShieldCheck className="w-4 h-4 text-amber-600" />
                  <span>{t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಕಡ್ಡಾಯ ಗುಣಮಟ್ಟ ನಿಯಮ', 'Mandatory Sandhya Enterprises Quality & Security Protocol')}</span>
                </div>
                <p className="text-[11px] leading-relaxed">
                  {t(
                    'ಪ್ರತಿಯೊಂದು ಪ್ರಾಜೆಕ್ಟ್ ಅನ್ನು ವಿತರಣೆಗೆ ಮುನ್ನ ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಪರಿಶೀಲಿಸಿ ಅನುಮೋದಿಸುತ್ತದೆ. ಮೊದಲ ಡ್ರಾಫ್ಟ್ ಅಡ್ಮಿನ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹೋಗುತ್ತದೆ.',
                    'Every project is reviewed and approved by Sandhya Enterprises before delivery. Your initial draft goes directly to our Admin QA Dashboard before a watermarked preview is released.'
                  )}
                </p>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div className="p-4 rounded-3xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-1 text-emerald-900 dark:text-emerald-200">
                <div className="flex items-center gap-2 font-bold text-emerald-800 dark:text-emerald-300 text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{t('ಆರ್ಡರ್ ದಾಖಲಾಗಿದೆ ಮತ್ತು ಅಡ್ಮಿನ್ ಪರಿಶೀಲನೆಗೆ ಕಳುಹಿಸಲಾಗಿದೆ!', 'First Draft Prepared & Routed to Admin QA!')}</span>
                </div>
                <p className="text-[11px] leading-relaxed">
                  {t(
                    'ನಿಮ್ಮ ಪ್ರಾಜೆಕ್ಟ್ ವಿವರಗಳು ಅಡ್ಮಿನ್ ಪರಿಶೀಲನಾ ಪಟ್ಟಿಯಲ್ಲಿವೆ. ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ತಂಡವು ಶೀಘ್ರದಲ್ಲೇ ಪರಿಶೀಲಿಸುತ್ತದೆ.',
                    'Your project brief and initial draft are now in the Admin Review Queue. The Sandhya Enterprises team is reviewing layout and mobile responsiveness.'
                  )}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-800/60 space-y-2">
                <div className="text-[10px] uppercase font-bold text-indigo-600 dark:text-indigo-400">
                  {t('ಪ್ರಾಜೆಕ್ಟ್ ದೃಢೀಕರಣ', 'Project Confirmation')}
                </div>
                <div className="text-sm font-extrabold text-slate-900 dark:text-white">{currentService.title}</div>
                <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                  {customerName} · {customerPhone} · {customerEmail}
                </div>
              </div>

              {user ? (
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2.5 text-xs">
                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <span>{t('ಒಟ್ಟು ಪ್ರಾಜೆಕ್ಟ್ ದರ', 'Total Project Value')}</span>
                    <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-white">
                      ₹{rawService.basePrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between text-indigo-600 dark:text-indigo-400 font-bold">
                    <span>{t('ಕೆಲಸ ಆರಂಭಿಸಲು 50% ಮುಂಗಡ', '50% Advance Required to Start Work')}</span>
                    <span className="font-mono tabular-nums">₹{advanceAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-slate-500 dark:text-slate-400 text-[11px]">
                    <span>{t('ಉಳಿದ 50% ಬಾಕಿ (ಪ್ರಿವ್ಯೂ ಒಪ್ಪಿಗೆಯ ನಂತರ)', 'Remaining 50% Balance (After preview approval)')}</span>
                    <span className="font-mono tabular-nums">₹{(rawService.basePrice - advanceAmount).toLocaleString('en-IN')}</span>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300">
                  <Lock className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span>
                    {t(
                      'ನಿಮ್ಮ ಗ್ರಾಹಕ ಖಾತೆಗೆ ಲಾಗಿನ್ ಆದ ನಂತರ ಅಧಿಕೃತ ದರ ಮತ್ತು 50% ಮುಂಗಡ ವಿವರಗಳನ್ನು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ನೋಡಬಹುದು.',
                      'Official rate and 50% advance schedule will appear inside your Customer Dashboard once you sign in.'
                    )}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="px-6 py-3.5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/60 flex items-center justify-between">
          {step > 1 && step < 4 && !aiGenerating ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s - 1) as any)}
              className="px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {t('ಹಿಂದಕ್ಕೆ', 'Back')}
            </button>
          ) : (
            <div />
          )}

          {step === 1 && (
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-md"
            >
              <span>{t('ಮುಂದೆ: ಪ್ರಾಜೆಕ್ಟ್ ವಿವರಗಳು', 'Next: Project Details')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          {step === 2 && (
            <button
              type="button"
              onClick={() => {
                setStep(3);
                setTimeout(() => handleSynthesizeDraft(), 180);
              }}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-md"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{t('ಮುಂದೆ: ವಿನಂತಿ ಸಲ್ಲಿಸಿ', 'Next: Submit Request')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          {step === 4 && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleFinish(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                {t('ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹೋಗಿ', 'Go to Dashboard & Pay Later')}
              </button>

              {advanceAmount > 0 && user && (
                <button
                  type="button"
                  onClick={() => handleFinish(true)}
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>{t(`₹${advanceAmount.toLocaleString('en-IN')} UPI ಮುಂಗಡ ಪಾವತಿಸಿ`, `Pay ₹${advanceAmount.toLocaleString('en-IN')} Advance via UPI`)}</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
