import React, { useState } from 'react';
import {
  ArrowRight,
  ShieldCheck,
  Check,
  Clock,
  FileText,
  ArrowUpRight,
  Globe,
  Palette,
  MessageSquare,
  Star,
  ExternalLink,
  PenTool,
  Lock,
  Phone,
  CreditCard,
  GraduationCap,
  MapPin,
  Briefcase,
  LayoutGrid,
  Megaphone,
  Calendar,
  X,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { BrandLogo } from '../../components/common/BrandLogo';
import { POSTER_ALL_CYBER_URL, resolveAssetPath } from '../../utils/assets';
import {
  GOOGLE_REVIEW_LINK,
  GOOGLE_BUSINESS_PROFILE_LINK,
  WHATSAPP_LINK,
  OFFICIAL_PHONE,
  OFFICIAL_GSTIN,
  OFFICIAL_TAGLINE_KN,
  OFFICIAL_TAGLINE_EN,
  CYBER_POSTER_ASSETS,
  GOOGLE_POST_CATEGORY_LABELS,
  GoogleBusinessPostCategory,
} from '../../data/googlePostsData';

interface HomePageProps {
  setCurrentTab: (tab: string) => void;
  onOpenOrderModal: (serviceId?: string) => void;
  onOpenAuthModal: (mode?: 'login' | 'register') => void;
  onApplyForService?: (serviceName?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  setCurrentTab,
  onOpenAuthModal,
  onApplyForService,
}) => {
  const { googlePosts } = useData();
  const { user } = useAuth();
  const { lang, t } = useLanguage();

  const [postFilter, setPostFilter] = useState<'all' | GoogleBusinessPostCategory>('all');
  const [selectedPoster, setSelectedPoster] = useState<(typeof CYBER_POSTER_ASSETS)[number] | null>(null);

  const handleApply = (serviceName?: string) => {
    if (onApplyForService) {
      onApplyForService(serviceName);
    } else {
      setCurrentTab('applications');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const onlineServicesList = [
    {
      name: 'PAN Card Assistance',
      title: t('ಪ್ಯಾನ್ ಕಾರ್ಡ್ ಸಹಾಯ', 'PAN Card Assistance'),
      desc: t('ಹೊಸ ಪ್ಯಾನ್ ಅರ್ಜಿ, ತಿದ್ದುಪಡಿ ಮತ್ತು ದಾಖಲೆ ಮಾರ್ಗದರ್ಶನ.', 'New PAN application, corrections, and document guidance.'),
      icon: CreditCard,
    },
    {
      name: 'Aadhaar Related Services',
      title: t('ಆಧಾರ್ ಸಂಬಂಧಿತ ಸೇವೆಗಳು', 'Aadhaar Related Services'),
      desc: t('ಆಧಾರ್ ವಿಳಾಸ ನವೀಕರಣ ಫಾರ್ಮ್, PVC ಕಾರ್ಡ್ ಮತ್ತು ದಾಖಲೆ ಪರಿಶೀಲನೆ.', 'Aadhaar update guidance, PVC request support & verification.'),
      icon: ShieldCheck,
    },
    {
      name: 'Government Forms',
      title: t('ಸರ್ಕಾರಿ ಫಾರ್ಮ್ ಸೇವೆಗಳು', 'Government Forms'),
      desc: t('ವಿವಿಧ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಮತ್ತು ಅಧಿಕೃತ ಅರ್ಜಿ ಫಾರ್ಮ್ ಭರ್ತಿ ಸಹಾಯ.', 'Accurate assistance for public schemes and official application forms.'),
      icon: FileText,
    },
    {
      name: 'Certificate Applications',
      title: t('ಪ್ರಮಾಣಪತ್ರ ಅರ್ಜಿಗಳು', 'Certificate Applications'),
      desc: t('ಜಾತಿ, ಆದಾಯ, ವಾಸಸ್ಥಳ ಮತ್ತು ಇತರೆ ಅಧಿಕೃತ ಪ್ರಮಾಣಪತ್ರ ಅರ್ಜಿಗಳು.', 'Caste, income, domicile, and official certificate application support.'),
      icon: Check,
    },
    {
      name: 'Scholarship Applications',
      title: t('ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿಗಳು', 'Scholarship Applications'),
      desc: t('ರಾಜ್ಯ ಮತ್ತು ಕೇಂದ್ರ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿ ಸಲ್ಲಿಕೆ ಮತ್ತು ದಾಖಲೆ ಸಿದ್ಧತೆ.', 'State & central scholarship form filing and document preparation.'),
      icon: GraduationCap,
    },
    {
      name: 'Online Applications',
      title: t('ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸೇವೆಗಳು', 'Online Applications'),
      desc: t('ಪರೀಕ್ಷೆ, ಕಾಲೇಜು ಪ್ರವೇಶ, ಪಾಸ್‌ಪೋರ್ಟ್ ಮತ್ತು ಉದ್ಯೋಗ ಆನ್‌ಲೈನ್ ಅರ್ಜಿಗಳು.', 'Exam registrations, admissions, passport & online portal applications.'),
      icon: Globe,
    },
    {
      name: 'Document Services',
      title: t('ದಾಖಲೆ ಸೇವೆಗಳು', 'Document Services'),
      desc: t('PDF ಸಿದ್ಧತೆ, ರೆಸ್ಯೂಮ್ ವಿನ್ಯಾಸ, ಸ್ಕ್ಯಾನಿಂಗ್ ಮತ್ತು ಫಾರ್ಮ್ಯಾಟಿಂಗ್ ಸಹಾಯ.', 'PDF compression, resume formatting, typing & document preparation.'),
      icon: Briefcase,
    },
  ];

  const digitalServicesList = [
    {
      name: 'Website Design',
      title: t('ವೆಬ್‌ಸೈಟ್ ವಿನ್ಯಾಸ', 'Website Design'),
      desc: t('ನಿಮ್ಮ ವ್ಯಾಪಾರಕ್ಕಾಗಿ ಮೊಬೈಲ್-ಸ್ನೇಹಿ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ನಿರ್ಮಾಣ.', 'Mobile-friendly official business websites built to represent your brand.'),
      icon: Globe,
    },
    {
      name: 'Logo Design',
      title: t('ಲೋಗೋ ವಿನ್ಯಾಸ', 'Logo Design'),
      desc: t('ನಿಮ್ಮ ಸಂಸ್ಥೆಗೆ ವಿಶಿಷ್ಟ ಗುರುತು ನೀಡುವ ವೃತ್ತಿಪರ ಲೋಗೋ ವಿನ್ಯಾಸ.', 'Custom professional emblems and brand marks crafted for your business.'),
      icon: PenTool,
    },
    {
      name: 'Poster & Banner Design',
      title: t('ಪೋಸ್ಟರ್ ಮತ್ತು ಬ್ಯಾನರ್ ವಿನ್ಯಾಸ', 'Poster & Banner Design'),
      desc: t('ಹಬ್ಬಗಳು, ಆಫರ್‌ಗಳು ಮತ್ತು ಸೋಷಿಯಲ್ ಮೀಡಿಯಾ ಪ್ರಚಾರಕ್ಕೆ ಪೋಸ್ಟರ್‌ಗಳು.', 'Promotional flyers, event banners, and social media graphics.'),
      icon: Palette,
    },
    {
      name: 'Google Business Profile Setup',
      title: t('ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಪ್ರೊಫೈಲ್ ಸೆಟಪ್', 'Google Business Profile Setup'),
      desc: t('ಗೂಗಲ್ ನಕ್ಷೆಯಲ್ಲಿ ನಿಮ್ಮ ವ್ಯಾಪಾರವನ್ನು ಅಧಿಕೃತವಾಗಿ ಪಟ್ಟಿ ಮಾಡಲು ಸಹಾಯ.', 'Get your shop or company listed and discoverable on Google Search & Maps.'),
      icon: MapPin,
    },
    {
      name: 'Digital Support Services',
      title: t('ಡಿಜಿಟಲ್ ಬೆಂಬಲ ಸೇವೆಗಳು', 'Digital Support Services'),
      desc: t('ಡಿಜಿಟಲ್ ವಿಸಿಟಿಂಗ್ ಕಾರ್ಡ್, ಬ್ರ್ಯಾಂಡ್ ಕಿಟ್ ಮತ್ತು ನಿರಂತರ ಆನ್‌ಲೈನ್ ಸಹಾಯ.', 'Digital business cards, branding materials, and ongoing digital support.'),
      icon: LayoutGrid,
    },
  ];

  const filteredPosts =
    postFilter === 'all'
      ? googlePosts
      : googlePosts.filter((p) => p.category === postFilter);

  const handlePostAction = (buttonLink: string) => {
    if (buttonLink.startsWith('tab:')) {
      const targetTab = buttonLink.replace('tab:', '');
      setCurrentTab(targetTab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-20 sm:space-y-28 pb-24 relative overflow-hidden bg-grid-pattern">
      {/* 1. HERO & OFFICIAL BRANDING SECTION */}
      <section className="relative pt-10 sm:pt-16 lg:pt-20 radial-glow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-10 lg:p-12 rounded-3xl bg-white/95 dark:bg-[#0c1222]/95 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Column: Logo, Welcome, Tagline, CTAs */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-4">
                  <BrandLogo
                    size="xl"
                    className="shadow-lg ring-2 ring-indigo-500/20 dark:ring-cyan-400/30 shrink-0"
                  />
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-indigo-600 dark:text-cyan-400">
                      {t('ಅಧಿಕೃತ ಸೇವಾ ಪೋರ್ಟಲ್ · Sandhya Enterprises', 'Official Service Platform · Sandhya Enterprises')}
                    </div>
                    <div className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                      Sandhya Enterprises
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      {t('ಆನ್‌ಲೈನ್ ಸೇವೆಗಳು ಮತ್ತು ಡಿಜಿಟಲ್ ಪರಿಹಾರಗಳು', 'Online Services & Digital Solutions')} ·{' '}
                      <span className="font-mono">GSTIN: {OFFICIAL_GSTIN}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15] text-balance">
                    {t(OFFICIAL_TAGLINE_KN, OFFICIAL_TAGLINE_EN)}
                  </h1>
                  {lang === 'kn' && (
                    <p className="text-sm sm:text-base font-semibold text-indigo-600 dark:text-cyan-400">
                      {OFFICIAL_TAGLINE_EN} — Welcome to Sandhya Enterprises
                    </p>
                  )}
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                    {t(
                      'ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್‌ಗೆ ಸ್ವಾಗತ. ಪ್ಯಾನ್ ಕಾರ್ಡ್, ಆಧಾರ್, ಪ್ರಮಾಣಪತ್ರ, ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಹಾಯದೊಂದಿಗೆ ವೆಬ್‌ಸೈಟ್ ವಿನ್ಯಾಸ, ಲೋಗೋ, ಪೋಸ್ಟರ್ ಮತ್ತು ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಪ್ರೊಫೈಲ್ ಸೇವೆಗಳನ್ನು ಒಂದೇ ನಂಬಿಕಾರ್ಹ ವೇದಿಕೆಯಲ್ಲಿ ಪಡೆಯಿರಿ.',
                      'Welcome to Sandhya Enterprises. Submit your service requests online with confidence—from PAN, Aadhaar guidance, certificates, scholarships, and online application assistance to Website Design, Logo Design, Posters, and Google Business Profile Setup.'
                    )}
                  </p>
                </div>

                {/* Primary Hero Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => handleApply()}
                    className="px-6 py-3.5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all shadow-md shadow-indigo-500/20 flex items-center gap-2 whitespace-nowrap cursor-pointer"
                  >
                    <span>{t('ಈಗಲೇ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ', 'Apply Now')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3.5 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-all shadow-sm flex items-center gap-2 whitespace-nowrap"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{t('ವಾಟ್ಸಾಪ್ ಸಂಪರ್ಕ', 'WhatsApp Contact')}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={GOOGLE_REVIEW_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3.5 text-sm font-bold text-slate-800 dark:text-white bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl transition-all flex items-center gap-2 whitespace-nowrap"
                  >
                    <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
                    <span>{t('ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ವಿಮರ್ಶೆ', 'Google Business Review')}</span>
                  </a>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-6 text-xs text-slate-500 dark:text-slate-400">
                  <button
                    type="button"
                    onClick={() => (user ? setCurrentTab('dashboard') : onOpenAuthModal('login'))}
                    className="inline-flex items-center gap-1.5 font-semibold text-indigo-600 dark:text-cyan-400 hover:underline cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>
                      {user
                        ? t('ಗ್ರಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ತೆರೆಯಿರಿ', 'Open Customer Dashboard')
                        : t('ದರ ಮತ್ತು ಟ್ರ್ಯಾಕಿಂಗ್‌ಗಾಗಿ ಲಾಗಿನ್ ಮಾಡಿ', 'Sign In for Member Rates & Tracking')}
                    </span>
                  </button>
                  <a href="tel:+918073407706" className="inline-flex items-center gap-1.5 font-mono hover:text-slate-800 dark:hover:text-slate-200">
                    <Phone className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{OFFICIAL_PHONE}</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Official Service Overview Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-950 relative">
                    <img
                      src={POSTER_ALL_CYBER_URL}
                      alt="Sandhya Enterprises Online & Digital Services Overview"
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-4 text-white">
                      <div className="text-xs font-bold">
                        {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ · ಆನ್‌ಲೈನ್ ಮತ್ತು ಡಿಜಿಟಲ್ ಸೇವೆಗಳು', 'Sandhya Enterprises · Online & Digital Solutions')}
                      </div>
                      <div className="text-[11px] text-slate-200 mt-0.5">
                        {t('ನೇರ ವಿನಂತಿ · ಪರಿಶೀಲಿತ ದಾಖಲೆ ಸಹಾಯ · GST ಬಿಲ್ಲಿಂಗ್', 'Direct Service Requests · Verified Support · Official GST Billing')}
                      </div>
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between gap-3 text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {t('ದಾಖಲೆ ಅಪ್‌ಲೋಡ್ ಜೊತೆಗೆ ಆನ್‌ಲೈನ್ ಅರ್ಜಿ', 'Request Online with Document Upload')}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleApply()}
                      className="font-bold text-indigo-600 dark:text-cyan-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {t('ಅರ್ಜಿ ಫಾರ್ಮ್ →', 'Request Form →')}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN SERVICES SECTION (NO PUBLIC RATES ON HOME PAGE) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-bold text-indigo-600 dark:text-cyan-400">
              {t('ನಮ್ಮ ಮುಖ್ಯ ಸೇವೆಗಳು', 'Our Main Services')}
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight text-balance">
              {t('ಆನ್‌ಲೈನ್ ಸೇವೆಗಳು ಮತ್ತು ಡಿಜಿಟಲ್ ಪರಿಹಾರಗಳು', 'Online Services & Digital Solutions')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {t(
                'ನಿಮಗೆ ಅಗತ್ಯವಿರುವ ಸೇವೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ ನೇರವಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ. ಅಧಿಕೃತ ಸದಸ್ಯ ದರಗಳನ್ನು ಲಾಗಿನ್ ಆದ ನಂತರ ಗ್ರಾಹಕ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನೋಡಬಹುದು.',
                'Select the service you need and submit your request directly. Transparent service charges are shown inside your account after sign-in.'
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setCurrentTab('services');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-xs font-bold text-indigo-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t('ಸಂಪೂರ್ಣ ಸೇವೆಗಳ ಪುಟ ನೋಡಿ', 'View Full Services Page')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Two Service Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Online Services */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  {t('ಆನ್‌ಲೈನ್ ಸೇವೆಗಳು (Online Services)', 'Online Services')}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {t('ದಾಖಲೆ ತಯಾರಿ ಮತ್ತು ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಲ್ಲಿಕೆ ಸಹಾಯ', 'Citizen documentation and online application assistance')}
                </p>
              </div>
              <span className="text-xs font-mono font-semibold text-indigo-600 dark:text-cyan-400">
                07 {t('ಸೇವೆಗಳು', 'Services')}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {onlineServicesList.map((srv) => (
                <div
                  key={srv.name}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <srv.icon className="w-4 h-4 text-indigo-600 dark:text-cyan-400 shrink-0" />
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">{srv.title}</h4>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{srv.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleApply(srv.name)}
                    className="text-xs font-bold text-indigo-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1 self-start cursor-pointer"
                  >
                    <span>{t('ಈಗಲೇ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ', 'Apply Now')}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Digital Services */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  {t('ಡಿಜಿಟಲ್ ಸೇವೆಗಳು (Digital Services)', 'Digital Services')}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {t('ವ್ಯಾಪಾರ ಬ್ರ್ಯಾಂಡಿಂಗ್ ಮತ್ತು ಆನ್‌ಲೈನ್ ಉಪಸ್ಥಿತಿ', 'Business branding, design & digital visibility')}
                </p>
              </div>
              <span className="text-xs font-mono font-semibold text-indigo-600 dark:text-cyan-400">
                05 {t('ಸೇವೆಗಳು', 'Services')}
              </span>
            </div>

            <div className="space-y-3.5">
              {digitalServicesList.map((srv) => (
                <div
                  key={srv.name}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 flex items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <srv.icon className="w-4 h-4 text-indigo-600 dark:text-cyan-400 shrink-0" />
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">{srv.title}</h4>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{srv.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleApply(srv.name)}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t('ವಿನಂತಿಸಿ', 'Apply')}
                  </button>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/70 dark:border-indigo-900 flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-indigo-900 dark:text-indigo-200">
                <Lock className="w-4 h-4 text-indigo-600 dark:text-cyan-400 shrink-0" />
                <span>
                  {user
                    ? t('ಸದಸ್ಯ ದರ ಪಟ್ಟಿ ಲಭ್ಯವಿದೆ', 'Member pricing unlocked in Pricing & Portal')
                    : t('ಸೇವಾ ದರಗಳನ್ನು ನೋಡಲು ಲಾಗಿನ್ ಮಾಡಿ', 'Sign in to view official member rates')}
                </span>
              </div>
              <button
                type="button"
                onClick={() => (user ? setCurrentTab('pricing') : onOpenAuthModal('login'))}
                className="font-bold text-indigo-600 dark:text-cyan-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                {user ? t('ದರ ನೋಡಿ', 'View Rates') : t('ಲಾಗಿನ್', 'Sign In')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CYBER SERVICES PROMOTIONAL POSTERS SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-10 rounded-3xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
            <div className="flex items-center gap-4">
              <BrandLogo variant="cyber" size="lg" className="shrink-0" />
              <div>
                <div className="text-xs font-bold text-indigo-600 dark:text-cyan-400">
                  {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ · ಆನ್‌ಲೈನ್ ಸೈಬರ್ ಸೇವೆಗಳು', 'Sandhya Enterprises · Online Digital & Cyber Services')}
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {t('ನಮ್ಮ ಆನ್‌ಲೈನ್ ಸೇವಾ ಮಾಹಿತಿ ಪೋಸ್ಟರ್‌ಗಳು', 'Service Information & Cyber Assistance Posters')}
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={() => (user ? setCurrentTab('dashboard') : onOpenAuthModal('login'))}
              className="px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              {user
                ? t('ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸೇವೆ ಆಯ್ಕೆಮಾಡಿ', 'Open Cyber Services in Portal')
                : t('ದಾಖಲೆ ಚೆಕ್‌ಲಿಸ್ಟ್‌ಗಾಗಿ ಲಾಗಿನ್ ಮಾಡಿ', 'Sign In for Document Checklists')}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CYBER_POSTER_ASSETS.map((poster) => (
              <div
                key={poster.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 overflow-hidden flex flex-col justify-between"
              >
                <button
                  type="button"
                  onClick={() => setSelectedPoster(poster)}
                  className="aspect-[4/3] w-full overflow-hidden bg-white dark:bg-slate-950 cursor-pointer group"
                >
                  <img
                    src={resolveAssetPath(poster.image)}
                    alt={poster.title}
                    className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform"
                    referrerPolicy="no-referrer"
                  />
                </button>
                <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {t(poster.titleKn, poster.title)}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                      {t(poster.subtitleKn, poster.subtitle)}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-200/70 dark:border-slate-800 text-xs">
                    <button
                      type="button"
                      onClick={() => setSelectedPoster(poster)}
                      className="font-semibold text-slate-600 dark:text-slate-300 hover:underline cursor-pointer"
                    >
                      {t('ದೊಡ್ಡದಾಗಿ ನೋಡಿ', 'View Poster')}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApply(poster.serviceTarget)}
                      className="font-bold text-indigo-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>{t('ಈಗಲೇ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ', 'Apply Now')}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. GOOGLE BUSINESS PROMOTION & UPDATES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-cyan-400">
              <Megaphone className="w-4 h-4" />
              <span>{t('ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಪ್ರಚಾರ ಮತ್ತು ಪ್ರಕಟಣೆಗಳು', 'Google Business Promotion & Updates')}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t('ಇತ್ತೀಚಿನ ಅಪ್‌ಡೇಟ್‌ಗಳು ಮತ್ತು ಗ್ರಾಹಕ ಮಾಹಿತಿ', 'Latest Updates, Services & Customer Info')}
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs">
            <button
              type="button"
              onClick={() => setPostFilter('all')}
              className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                postFilter === 'all'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {t('ಎಲ್ಲಾ', 'All')}
            </button>
            {(Object.keys(GOOGLE_POST_CATEGORY_LABELS) as GoogleBusinessPostCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setPostFilter(cat)}
                className={`px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  postFilter === cat
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {lang === 'kn' ? GOOGLE_POST_CATEGORY_LABELS[cat].kn : GOOGLE_POST_CATEGORY_LABELS[cat].en}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPosts.map((post) => {
            const isInternal = post.buttonLink.startsWith('tab:');
            const catLabel =
              lang === 'kn'
                ? GOOGLE_POST_CATEGORY_LABELS[post.category].kn
                : GOOGLE_POST_CATEGORY_LABELS[post.category].en;

            return (
              <article
                key={post.id}
                className="rounded-2xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="aspect-[16/10] w-full bg-slate-100 dark:bg-slate-900 overflow-hidden">
                    <img
                      src={resolveAssetPath(post.image)}
                      alt={t(post.titleKn, post.title)}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      <span className="font-bold text-indigo-600 dark:text-cyan-400">{catLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                        <Calendar className="w-3 h-3" />
                        {post.date}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                      {t(post.titleKn, post.title)}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {t(post.descriptionKn, post.description)}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2">
                  {isInternal ? (
                    <button
                      type="button"
                      onClick={() => handlePostAction(post.buttonLink)}
                      className="w-full py-2.5 px-4 rounded-xl bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <span>{t(post.buttonLabelKn, post.buttonLabel)}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <a
                      href={post.buttonLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <span>{t(post.buttonLabelKn, post.buttonLabel)}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. HOW WE SERVE / OFFICIAL PROCESS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 space-y-6">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-bold text-indigo-600 dark:text-cyan-400">
              {t('ಸರಳ ಮತ್ತು ಪಾರದರ್ಶಕ ವಿಧಾನ', 'Simple & Transparent Process')}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಕೆಲಸ ಹೇಗೆ ನಡೆಯುತ್ತದೆ', 'How Your Request Is Handled')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
            {[
              {
                num: '01',
                title: t('ಸೇವಾ ವಿನಂತಿ ಸಲ್ಲಿಸಿ', 'Submit Request & Docs'),
                desc: t(
                  'ಸೇವಾ ವಿನಂತಿ ಫಾರ್ಮ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಹೆಸರು, ಮೊಬೈಲ್, ಸೇವೆ ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ಅಗತ್ಯ ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
                  'Fill in your details, choose your service, add notes, and attach supporting documents online.'
                ),
              },
              {
                num: '02',
                title: t('ತಂಡದ ಪರಿಶೀಲನೆ', 'Direct Team Review'),
                desc: t(
                  'ನಮ್ಮ ತಂಡ ನಿಮ್ಮ ದಾಖಲೆ ಮತ್ತು ಅಗತ್ಯವನ್ನು ಪರಿಶೀಲಿಸಿ, ಗ್ರಾಹಕ ಪೋರ್ಟಲ್ ಮತ್ತು ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಮಾಹಿತಿ ನೀಡುತ್ತದೆ.',
                  'Our team checks your submitted details and confirms next steps via Portal or WhatsApp.'
                ),
              },
              {
                num: '03',
                title: t('ಪಾರದರ್ಶಕ ಅಂದಾಜು ಮತ್ತು UPI', 'Clear Billing & UPI'),
                desc: t(
                  'ಲಾಗಿನ್ ಆದ ನಂತರ ಅಧಿಕೃತ ದರ ಹಾಗೂ GST ಇನ್‌ವಾಯ್ಸ್ ವಿವರವನ್ನು ನೋಡಿ UPI ಮೂಲಕ ಸುರಕ್ಷಿತವಾಗಿ ಪಾವತಿಸಿ.',
                  'Sign in to review official pricing, receive your GST invoice, and complete verified UPI payment.'
                ),
              },
              {
                num: '04',
                title: t('ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ವಿತರಣೆ', 'Verified Delivery'),
                desc: t(
                  'ನಿಮ್ಮ ಆರ್ಡರ್ ಪ್ರಗತಿಯನ್ನು ಗ್ರಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ ಅಂತಿಮ ದಾಖಲೆ ಅಥವಾ ಫೈಲ್ ಪಡೆಯಿರಿ.',
                  'Track your status step-by-step in the Customer Dashboard and receive final completed deliverables.'
                ),
              },
            ].map((step) => (
              <div
                key={step.num}
                className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 space-y-2"
              >
                <div className="text-xs font-mono font-extrabold text-indigo-600 dark:text-cyan-400">
                  {step.num}
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{step.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SHARE YOUR EXPERIENCE SECTION (OFFICIAL GOOGLE REVIEW CTA) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 dark:bg-[#0c1222] border border-slate-800 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-xl">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3">
              <BrandLogo size="sm" />
              <span className="text-xs font-bold text-amber-400">
                {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ · ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್', 'Sandhya Enterprises · Google Business')}
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              {t('ನಿಮ್ಮ ಅನುಭವವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ (Share Your Experience)', 'Share Your Experience')}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              {t(
                'ನೀವು ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಮೂಲಕ ಆನ್‌ಲೈನ್ ಅಥವಾ ಡಿಜಿಟಲ್ ಸೇವೆಗಳನ್ನು ಪಡೆದಿದ್ದರೆ, ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪ್ರಾಮಾಣಿಕ ಅಭಿಪ್ರಾಯವನ್ನು ಗೂಗಲ್‌ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ.',
                'If you have used Sandhya Enterprises for online assistance or digital design services, please share your genuine feedback on our official Google Business listing.'
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={GOOGLE_REVIEW_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm transition-colors flex items-center gap-2 whitespace-nowrap shadow-md"
            >
              <Star className="w-4 h-4 fill-slate-950" />
              <span>{t('ಗೂಗಲ್ ವಿಮರ್ಶೆ ನೀಡಿ (Give Google Review)', 'Give Google Review')}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href={GOOGLE_BUSINESS_PROFILE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{t('ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಪ್ರೊಫೈಲ್', 'Google Business Profile')}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Poster Lightbox Modal */}
      {selectedPoster && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl bg-white dark:bg-[#0c1222] rounded-3xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <BrandLogo variant="cyber" size="sm" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {t(selectedPoster.titleKn, selectedPoster.title)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPoster(null)}
                aria-label="Close poster preview"
                className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
              <img
                src={resolveAssetPath(selectedPoster.image)}
                alt={selectedPoster.title}
                className="w-full max-h-[60vh] object-contain mx-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {t(selectedPoster.subtitleKn, selectedPoster.subtitle)}
              </p>
              <button
                type="button"
                onClick={() => {
                  const target = selectedPoster.serviceTarget;
                  setSelectedPoster(null);
                  handleApply(target);
                }}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <span>{t('ಈಗಲೇ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ', 'Apply Now')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
