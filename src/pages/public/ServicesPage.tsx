import React, { useState } from 'react';
import {
  Check,
  ArrowRight,
  Clock,
  ShieldCheck,
  Search,
  X,
  Lock,
  CreditCard,
  FileText,
  GraduationCap,
  Globe,
  Briefcase,
  PenTool,
  Palette,
  MapPin,
  LayoutGrid,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedService } from '../../data/servicesData';
import { Service } from '../../types';

interface ServicesPageProps {
  onOpenOrderModal: (serviceId?: string) => void;
  onOpenAuthModal: (mode?: 'login' | 'register') => void;
  onApplyForService?: (serviceName?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onOpenOrderModal,
  onOpenAuthModal,
  onApplyForService,
}) => {
  const { services } = useData();
  const { user } = useAuth();
  const { lang, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDetailService, setSelectedDetailService] = useState<Service | null>(null);

  const handleApply = (serviceName: string) => {
    if (onApplyForService) {
      onApplyForService(serviceName);
    } else {
      onOpenOrderModal();
    }
  };

  const onlineServices = [
    {
      id: 'PAN Card Assistance',
      title: t('ಪ್ಯಾನ್ ಕಾರ್ಡ್ ಸಹಾಯ (PAN Card Assistance)', 'PAN Card Assistance'),
      desc: t(
        'ಹೊಸ ಪ್ಯಾನ್ ಕಾರ್ಡ್ ಅರ್ಜಿ, ಹೆಸರು/ಜನ್ಮದಿನಾಂಕ ತಿದ್ದುಪಡಿ, e-PAN ಡೌನ್‌ಲೋಡ್ ಮತ್ತು ದಾಖಲೆ ಪರಿಶೀಲನೆ.',
        'Assistance with new PAN card application, name/DOB corrections, reprint & document checking.'
      ),
      docs: t('ಆಧಾರ್ ಕಾರ್ಡ್, ಫೋಟೋ ಮತ್ತು ಸಹಿ', 'Aadhaar Card, Photograph & Signature'),
      icon: CreditCard,
    },
    {
      id: 'Aadhaar Related Services',
      title: t('ಆಧಾರ್ ಸಂಬಂಧಿತ ಸೇವೆಗಳು (Aadhaar Related Services)', 'Aadhaar Related Services'),
      desc: t(
        'ವಿಳಾಸ ನವೀಕರಣ ಅರ್ಜಿ ಮಾರ್ಗದರ್ಶನ, PVC ಆಧಾರ್ ಕಾರ್ಡ್ ವಿನಂತಿ ಮತ್ತು ದಾಖಲೆ ಜೋಡಣೆ ಸಹಾಯ.',
        'Guidance for address update requests, PVC Aadhaar order assistance, and document formatting.'
      ),
      docs: t('ಆಧಾರ್ ಸಂಖ್ಯೆ, ವಿಳಾಸ ದಾಖಲೆ', 'Aadhaar Details & Address Proof'),
      icon: ShieldCheck,
    },
    {
      id: 'Government Forms',
      title: t('ಸರ್ಕಾರಿ ಫಾರ್ಮ್ ಸೇವೆಗಳು (Government Forms)', 'Government Forms'),
      desc: t(
        'ರಾಜ್ಯ ಮತ್ತು ಕೇಂದ್ರ ಸರ್ಕಾರದ ವಿವಿಧ ಸಾರ್ವಜನಿಕ ಯೋಜನೆಗಳ ಅರ್ಜಿ ಫಾರ್ಮ್‌ಗಳ ನಿಖರ ಭರ್ತಿ ಸಹಾಯ.',
        'Accurate form filling support for public welfare schemes, registrations & official declarations.'
      ),
      docs: t('ಗುರುತಿನ ಚೀಟಿ ಮತ್ತು ಅರ್ಜಿ ವಿವರಗಳು', 'ID Proof & Applicant Details'),
      icon: FileText,
    },
    {
      id: 'Certificate Applications',
      title: t('ಪ್ರಮಾಣಪತ್ರ ಅರ್ಜಿಗಳು (Certificate Applications)', 'Certificate Applications'),
      desc: t(
        'ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ, ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ, ವಾಸಸ್ಥಳ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಇತರೆ ದಾಖಲೆ ಅರ್ಜಿಗಳು.',
        'Assistance for caste, income, residence/domicile, and other official certificate requests.'
      ),
      docs: t('ರೇಷನ್ ಕಾರ್ಡ್, ಆಧಾರ್ ಮತ್ತು ಸ್ವಯಂ ಘೋಷಣೆ', 'Ration Card, Aadhaar & Supporting Docs'),
      icon: Check,
    },
    {
      id: 'Scholarship Applications',
      title: t('ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿಗಳು (Scholarship Applications)', 'Scholarship Applications'),
      desc: t(
        'ಶಾಲೆ ಮತ್ತು ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗಳಿಗಾಗಿ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿ ಸಲ್ಲಿಕೆ, ಬ್ಯಾಂಕ್/ಆಧಾರ್ ಜೋಡಣೆ ಪರಿಶೀಲನೆ.',
        'Complete online filing assistance for student scholarships along with document resizing.'
      ),
      docs: t('ಅಂಕಪಟ್ಟಿ, ಆಧಾರ್, ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ, ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', 'Marks Card, Aadhaar, Income Cert & Passbook'),
      icon: GraduationCap,
    },
    {
      id: 'Online Applications',
      title: t('ಆನ್‌ಲೈನ್ ಅರ್ಜಿಗಳು (Online Applications)', 'Online Applications'),
      desc: t(
        'ಪರೀಕ್ಷಾ ಅರ್ಜಿಗಳು, ಕಾಲೇಜು ಪ್ರವೇಶ, ಪಾಸ್‌ಪೋರ್ಟ್ ಅರ್ಜಿ ಮತ್ತು ಇತರೆ ಆನ್‌ಲೈನ್ ನೋಂದಣಿ ಸಹಾಯ.',
        'Entrance exams, college admissions, passport registration, and online portal form filling.'
      ),
      docs: t('ಫೋಟೋ, ಸಹಿ ಮತ್ತು ಶೈಕ್ಷಣಿಕ ದಾಖಲೆಗಳು', 'Photo, Signature & Academic Certificates'),
      icon: Globe,
    },
    {
      id: 'Document Services',
      title: t('ದಾಖಲೆ ಸೇವೆಗಳು (Document Services)', 'Document Services'),
      desc: t(
        'ರೆಸ್ಯೂಮ್/ಬಯೋಡೇಟಾ ರಚನೆ, PDF ಮರ್ಜ್ ಮತ್ತು ಗಾತ್ರ ಕಡಿತ, ಸ್ಕ್ಯಾನ್ ಮತ್ತು ಪ್ರಿಂಟ್-ಸಿದ್ಧ ದಾಖಲೆ ತಯಾರಿ.',
        'Resume preparation, PDF resizing/merging, form typing, and print-ready document formatting.'
      ),
      docs: t('ನಿಮ್ಮ ಕಚ್ಚಾ ವಿವರಗಳು ಅಥವಾ ದಾಖಲೆಗಳು', 'Raw Files or Typed Information'),
      icon: Briefcase,
    },
  ];

  const digitalServices = [
    {
      id: 'Website Design',
      title: t('ವೆಬ್‌ಸೈಟ್ ವಿನ್ಯಾಸ (Website Design)', 'Website Design'),
      desc: t(
        'ನಿಮ್ಮ ವ್ಯಾಪಾರ, ಅಂಗಡಿ ಅಥವಾ ಸಂಸ್ಥೆಗೆ ವೇಗವಾದ, ಮೊಬೈಲ್-ಸ್ನೇಹಿ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ವಿನ್ಯಾಸ.',
        'Responsive corporate, local business, and service websites built to represent your company.'
      ),
      icon: Globe,
    },
    {
      id: 'Logo Design',
      title: t('ಲೋಗೋ ವಿನ್ಯಾಸ (Logo Design)', 'Logo Design'),
      desc: t(
        'ನಿಮ್ಮ ಬ್ರ್ಯಾಂಡ್‌ಗೆ ಸ್ಪಷ್ಟ ಗುರುತು ನೀಡುವ ವೃತ್ತಿಪರ ಲೋಗೋ ಮತ್ತು ಬಣ್ಣ ವಿನ್ಯಾಸ.',
        'Clean, high-resolution custom logos and brand marks ready for digital and print use.'
      ),
      icon: PenTool,
    },
    {
      id: 'Poster & Banner Design',
      title: t('ಪೋಸ್ಟರ್ ಮತ್ತು ಬ್ಯಾನರ್ ವಿನ್ಯಾಸ (Poster & Banner Design)', 'Poster & Banner Design'),
      desc: t(
        'ಸೋಷಿಯಲ್ ಮೀಡಿಯಾ, ವಾಟ್ಸಾಪ್ ಸ್ಟೇಟಸ್, ಹಬ್ಬದ ಶುಭಾಶಯ ಮತ್ತು ಅಂಗಡಿ ಪ್ರಚಾರಕ್ಕಾಗಿ ಪೋಸ್ಟರ್ ವಿನ್ಯಾಸ.',
        'Promotional posters, WhatsApp banners, festive announcements, and print flyers.'
      ),
      icon: Palette,
    },
    {
      id: 'Google Business Profile Setup',
      title: t('ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಪ್ರೊಫೈಲ್ ಸೆಟಪ್ (Google Business Profile Setup)', 'Google Business Profile Setup'),
      desc: t(
        'ಗೂಗಲ್ ಮ್ಯಾಪ್ ಮತ್ತು ಸರ್ಚ್‌ನಲ್ಲಿ ನಿಮ್ಮ ವ್ಯಾಪಾರದ ವಿಳಾಸ, ಫೋನ್ ಸಂಖ್ಯೆ ಮತ್ತು ಪೋಸ್ಟ್‌ಗಳನ್ನು ಸೆಟಪ್ ಮಾಡಲು ಸಹಾಯ.',
        'Complete setup and structuring of your business profile, contact links, and service updates on Google.'
      ),
      icon: MapPin,
    },
    {
      id: 'Digital Support Services',
      title: t('ಡಿಜಿಟಲ್ ಬೆಂಬಲ ಸೇವೆಗಳು (Digital Support Services)', 'Digital Support Services'),
      desc: t(
        'ಡಿಜಿಟಲ್ ವಿಸಿಟಿಂಗ್ ಕಾರ್ಡ್, ಮೆನು ಕಾರ್ಡ್, ವಿಡಿಯೋ ಸ್ಕ್ರಿಪ್ಟ್ ಮತ್ತು ಆನ್‌ಲೈನ್ ವ್ಯಾಪಾರ ಬೆಂಬಲ.',
        'Digital business cards, product catalogs, content formatting, and ongoing digital guidance.'
      ),
      icon: LayoutGrid,
    },
  ];

  const categories = [
    { id: 'all', label: t(`ಎಲ್ಲಾ ಪ್ಯಾಕೇಜ್‌ಗಳು (${services.length})`, `All Packages (${services.length})`) },
    { id: 'development', label: t('ವೆಬ್ ಪರಿಹಾರಗಳು', 'Web Solutions') },
    { id: 'design', label: t('ಕ್ರಿಯೇಟಿವ್ ವಿನ್ಯಾಸ', 'Creative Design') },
    { id: 'marketing', label: t('ಕಂಟೆಂಟ್ ಮತ್ತು ವಿಡಿಯೋ', 'Content & Video') },
    { id: 'document', label: t('ದಾಖಲೆ ಮತ್ತು ರೆಸ್ಯೂಮ್', 'Documents & Resumes') },
    { id: 'ai', label: t('ವ್ಯಾಪಾರ ಪರಿಹಾರಗಳು', 'Business Solutions') },
    { id: 'consulting', label: t('ಸಮಾಲೋಚನೆ', 'Consultation') },
  ];

  const getCategoryDisplayLabel = (cat: string) => {
    const map: Record<string, string> = {
      development: t('ವೆಬ್ ಪರಿಹಾರಗಳು', 'Web Solutions'),
      design: t('ಕ್ರಿಯೇಟಿವ್ ವಿನ್ಯಾಸ', 'Creative Design'),
      marketing: t('ಕಂಟೆಂಟ್ ಮತ್ತು ವಿಡಿಯೋ', 'Content & Video'),
      document: t('ದಾಖಲೆ ಸೇವೆಗಳು', 'Documents'),
      ai: t('ವ್ಯಾಪಾರ ಪರಿಹಾರಗಳು', 'Business Solutions'),
      consulting: t('ಸಮಾಲೋಚನೆ', 'Consultation'),
    };
    return map[cat] || cat;
  };

  const localizedServices = services.map((s) => getLocalizedService(s, lang));

  const filteredServices = localizedServices.filter((s) => {
    const matchesCat = selectedCategory === 'all' || s.category === selectedCategory;
    const orig = services.find((raw) => raw.id === s.id);
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      s.title.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      (orig ? orig.title.toLowerCase().includes(q) || orig.description.toLowerCase().includes(q) : false);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-3xl space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span className="text-indigo-600 dark:text-cyan-400 font-bold">
              {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ · ಸೇವೆಗಳು', 'Sandhya Enterprises · Services Directory')}
            </span>
            <span aria-hidden="true">·</span>
            <span>{t('ಆನ್‌ಲೈನ್ ಸೇವೆಗಳು ಮತ್ತು ಡಿಜಿಟಲ್ ಪರಿಹಾರಗಳು', 'Online Services & Digital Solutions')}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight text-balance">
            {t('ನಮ್ಮ ಅಧಿಕೃತ ಆನ್‌ಲೈನ್ ಮತ್ತು ಡಿಜಿಟಲ್ ಸೇವೆಗಳು', 'Official Online & Digital Services')}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            {t(
              'ಪ್ಯಾನ್, ಆಧಾರ್, ಪ್ರಮಾಣಪತ್ರ, ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ದಾಖಲೆ ಸೇವೆಗಳಿಂದ ಹಿಡಿದು ವೆಬ್‌ಸೈಟ್, ಲೋಗೋ, ಪೋಸ್ಟರ್ ಮತ್ತು ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಪ್ರೊಫೈಲ್ ಸೆಟಪ್‌ವರೆಗೆ ಎಲ್ಲಾ ಸೇವೆಗಳನ್ನು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ ವಿನಂತಿಸಿ.',
              'Browse our complete range of Online Services and Digital Services. Click Apply Now on any service to submit your request with document upload.'
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {!user && (
            <button
              type="button"
              onClick={() => onOpenAuthModal('login')}
              className="px-4 py-2.5 text-xs font-bold text-indigo-700 dark:text-cyan-300 bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 border border-indigo-200 dark:border-indigo-800 rounded-xl transition-all flex items-center gap-2 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{t('ದರ ಪಟ್ಟಿ ನೋಡಲು ಲಾಗಿನ್ ಮಾಡಿ', 'Sign In to View Rates')}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => handleApply('Online Applications')}
            className="px-5 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-sm"
          >
            <span>{t('ಸೇವಾ ವಿನಂತಿ ಫಾರ್ಮ್', 'Open Service Request Form')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* SECTION 1: ONLINE SERVICES (7 ITEMS) */}
      <section className="space-y-6">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {t('1. ಆನ್‌ಲೈನ್ ಸೇವೆಗಳು (Online Services)', '1. Online Services')}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {t('ದಾಖಲೆ ತಯಾರಿ, ಅರ್ಜಿ ಭರ್ತಿ ಮತ್ತು ಆನ್‌ಲೈನ್ ಸೇವಾ ಸಹಾಯ', 'Document preparation, verification & online application assistance')}
            </p>
          </div>
          <span className="text-xs font-mono text-indigo-600 dark:text-cyan-400 font-semibold">
            7 {t('ವಿಭಾಗಗಳು', 'Categories')}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {onlineServices.map((srv) => (
            <div
              key={srv.id}
              className="p-6 rounded-3xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-5 shadow-sm hover:border-indigo-500/50 transition-colors"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-cyan-400 flex items-center justify-center">
                  <srv.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{srv.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{srv.desc}</p>
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
                  <strong className="text-slate-700 dark:text-slate-300">{t('ಸಾಮಾನ್ಯ ದಾಖಲೆಗಳು:', 'Typical Docs:')}</strong>{' '}
                  {srv.docs}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleApply(srv.id)}
                className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <span>{t('ಈಗಲೇ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ', 'Apply Now')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: DIGITAL SERVICES (5 ITEMS) */}
      <section className="space-y-6">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {t('2. ಡಿಜಿಟಲ್ ಸೇವೆಗಳು (Digital Services)', '2. Digital Services')}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {t('ವ್ಯಾಪಾರ ಬ್ರ್ಯಾಂಡಿಂಗ್, ವೆಬ್ ವಿನ್ಯಾಸ ಮತ್ತು ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಬೆಂಬಲ', 'Business branding, web design, promotional graphics & digital presence')}
            </p>
          </div>
          <span className="text-xs font-mono text-indigo-600 dark:text-cyan-400 font-semibold">
            5 {t('ವಿಭಾಗಗಳು', 'Categories')}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {digitalServices.map((srv) => (
            <div
              key={srv.id}
              className="p-6 rounded-3xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-5 shadow-sm hover:border-cyan-500/50 transition-colors"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
                  <srv.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{srv.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{srv.desc}</p>
              </div>

              <button
                type="button"
                onClick={() => handleApply(srv.id)}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-900 dark:bg-cyan-600 hover:bg-slate-800 dark:hover:bg-cyan-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <span>{t('ಸೇವೆ ವಿನಂತಿಸಿ', 'Request Service')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: DETAILED PACKAGE CATALOG (MEMBER PRICING LOCKED BEHIND LOGIN) */}
      <section className="space-y-6 pt-4">
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {t('ವಿವರವಾದ ಪ್ರಾಜೆಕ್ಟ್ ಪ್ಯಾಕೇಜ್‌ಗಳು', 'Detailed Project Packages')}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t(
              'ಲಾಗಿನ್ ಆದ ಗ್ರಾಹಕರು ಪ್ಯಾಕೇಜ್ ದರಗಳು ಮತ್ತು ಮುಂಗಡ ಪಾವತಿ ವಿವರಗಳನ್ನು ನೇರವಾಗಿ ನೋಡಬಹುದು.',
              'Signed-in customers can inspect itemized package rates and submit direct orders.'
            )}
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-2 rounded-2xl bg-slate-100 dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-1 overflow-x-auto p-1">
            {categories.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-xl whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory === tab.id
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="px-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={t('ಹುಡುಕಿ (ಉದಾ: ವೆಬ್‌ಸೈಟ್, ಪೋಸ್ಟರ್, ಲೋಗೋ)...', 'Filter by keyword (e.g. Website, Poster, Logo)...')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-64 pl-8 pr-3 py-1.5 text-xs rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="p-6 rounded-3xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover:border-indigo-500/50 hover:shadow-lg transition-all group shadow-sm"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-indigo-600 dark:text-cyan-400">
                    {getCategoryDisplayLabel(service.category)}
                  </span>
                  <span className="font-mono font-semibold flex items-center gap-1 text-[11px] tabular-nums">
                    <Clock className="w-3 h-3" />
                    <span>{service.turnaroundDays} {t('ದಿನಗಳು', 'Days')}</span>
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                  <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                    {t('ಒಳಗೊಂಡಿರುವ ಸೌಲಭ್ಯಗಳು:', 'Included Deliverables:')}
                  </div>
                  {service.deliverables.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                {user ? (
                  <div>
                    <div className="text-[10px] text-slate-400">
                      {service.id === 'free-consultation'
                        ? t('ಉಚಿತ ಸಮಾಲೋಚನೆ', 'Complimentary Session')
                        : service.basePrice === 0
                        ? t('ವಿಶೇಷ ಪ್ರಾಜೆಕ್ಟ್ ವ್ಯಾಪ್ತಿ', 'Custom Scope')
                        : t('ಆರಂಭಿಕ ದರ', 'Starting from')}
                    </div>
                    <div className="text-xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums">
                      {service.id === 'free-consultation'
                        ? t('ಉಚಿತ (₹0)', 'Free (₹0)')
                        : service.basePrice === 0
                        ? t('ಕಸ್ಟಮ್ ದರ', 'Custom Quote')
                        : `₹${service.basePrice.toLocaleString('en-IN')}`}
                    </div>
                    <div className="text-[10px] text-indigo-600 dark:text-indigo-400 font-medium">
                      {service.basePrice === 0
                        ? t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಪರಿಶೀಲಿತ', 'Reviewed by Sandhya Enterprises')
                        : `${t('50% ಮುಂಗಡ:', '50% Advance:')} ₹${Math.round(service.basePrice * 0.5).toLocaleString('en-IN')}`}
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenAuthModal('login')}
                    className="text-left group/rate cursor-pointer"
                  >
                    <div className="text-[10px] text-slate-400">{t('ಸದಸ್ಯ ದರ', 'Member Pricing')}</div>
                    <div className="text-xs font-bold text-indigo-600 dark:text-cyan-400 flex items-center gap-1 group-hover/rate:underline mt-0.5">
                      <Lock className="w-3 h-3 shrink-0" />
                      <span>{t('ಲಾಗಿನ್ ನಂತರ ದರ ನೋಡಿ', 'Sign in to view rate')}</span>
                    </div>
                  </button>
                )}

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedDetailService(service)}
                    className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-xs hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    {t('ವಿವರ', 'Scope')}
                  </button>
                  <button
                    onClick={() => onOpenOrderModal(service.id)}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <span>{t('ಆರ್ಡರ್', 'Order')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Scope Details Modal */}
      {selectedDetailService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
          <div className="bg-white dark:bg-[#0c1222] w-full max-w-xl rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 space-y-6 max-h-[85vh] overflow-y-auto text-xs">
            <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <span className="text-[10px] uppercase font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  {getCategoryDisplayLabel(selectedDetailService.category)}
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                  {selectedDetailService.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedDetailService(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              {selectedDetailService.description}
            </p>

            <div className="space-y-2">
              <div className="font-bold text-slate-900 dark:text-white text-xs">{t('ಮುಖ್ಯ ವೈಶಿಷ್ಟ್ಯಗಳು:', 'Key Features:')}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedDetailService.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 dark:bg-[#141c33]/50">
                    <Check className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="font-bold text-slate-900 dark:text-white text-xs">{t('ಖಚಿತ ವಿತರಣಾ ಸೌಲಭ್ಯಗಳು:', 'Deliverables:')}</div>
              <div className="space-y-1.5">
                {selectedDetailService.deliverables.map((del, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>{del}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 flex flex-wrap items-center justify-between gap-3">
              {user ? (
                <div>
                  <div className="text-[10px] text-slate-400">{t('ಪ್ರಾಜೆಕ್ಟ್ ದರ', 'Project Rate')}</div>
                  <div className="text-xl font-extrabold text-slate-900 dark:text-white font-mono tabular-nums">
                    {selectedDetailService.id === 'free-consultation'
                      ? t('ಉಚಿತ (₹0)', 'Free (₹0)')
                      : selectedDetailService.basePrice === 0
                      ? t('ಕಸ್ಟಮ್ ದರ', 'Custom Quote')
                      : `₹${selectedDetailService.basePrice.toLocaleString('en-IN')}`}
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDetailService(null);
                    onOpenAuthModal('login');
                  }}
                  className="text-left cursor-pointer hover:underline"
                >
                  <div className="text-[10px] text-slate-400">{t('ಅಧಿಕೃತ ಸದಸ್ಯ ದರ', 'Official Member Pricing')}</div>
                  <div className="text-xs font-bold text-indigo-600 dark:text-cyan-400 flex items-center gap-1.5 mt-0.5">
                    <Lock className="w-3.5 h-3.5" />
                    <span>{t('ದರವನ್ನು ನೋಡಲು ಲಾಗಿನ್ ಮಾಡಿ', 'Sign in to view project rate')}</span>
                  </div>
                </button>
              )}

              <button
                onClick={() => {
                  const id = selectedDetailService.id;
                  setSelectedDetailService(null);
                  onOpenOrderModal(id);
                }}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span>{t('ಈಗಲೇ ವಿನಂತಿಸಿ', 'Request Now')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
