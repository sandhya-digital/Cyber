import React from 'react';
import { ShieldCheck, Target, Phone, CheckCircle2, Star, ArrowRight, MessageSquare } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { BrandLogo } from '../../components/common/BrandLogo';
import { resolveAssetPath } from '../../utils/assets';
import {
  OFFICIAL_EMAIL,
  OFFICIAL_PHONE,
  OFFICIAL_GSTIN,
  OFFICIAL_TAGLINE_KN,
  OFFICIAL_TAGLINE_EN,
  GOOGLE_REVIEW_LINK,
  GOOGLE_BUSINESS_PROFILE_LINK,
  WHATSAPP_LINK,
  CYBER_POSTER_ASSETS,
} from '../../data/googlePostsData';

interface AboutPageProps {
  onOpenOrderModal: () => void;
  setCurrentTab: (tab: string) => void;
  onApplyForService?: (serviceName?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ setCurrentTab, onApplyForService }) => {
  const { t } = useLanguage();

  const handleApply = (serviceName?: string) => {
    if (onApplyForService) {
      onApplyForService(serviceName);
    } else {
      setCurrentTab('applications');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header & Official Brand Introduction */}
      <div className="max-w-3xl space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <BrandLogo size="md" />
          <span className="text-indigo-600 dark:text-cyan-400 font-bold">{t('ನಮ್ಮ ಬಗ್ಗೆ', 'About Us')}</span>
          <span aria-hidden="true">·</span>
          <span>Sandhya Enterprises</span>
          <span aria-hidden="true">·</span>
          <span>{t('ಆನ್‌ಲೈನ್ ಸೇವೆಗಳು ಮತ್ತು ಡಿಜಿಟಲ್ ಪರಿಹಾರಗಳು', 'Online Services & Digital Solutions')}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight text-balance">
          {t(OFFICIAL_TAGLINE_KN, OFFICIAL_TAGLINE_EN)}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          <strong>{t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್', 'Sandhya Enterprises')}</strong>{' '}
          {t(
            'ವ್ಯಕ್ತಿಗಳು, ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಸ್ಥಳೀಯ ವ್ಯಾಪಾರಗಳಿಗೆ ಪ್ಯಾನ್ ಕಾರ್ಡ್ ಸಹಾಯ, ಆಧಾರ್ ಸೇವೆಗಳು, ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿಗಳ ಜೊತೆಗೆ ವೆಬ್‌ಸೈಟ್ ವಿನ್ಯಾಸ, ಲೋಗೋ, ಪೋಸ್ಟರ್ ಮತ್ತು ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಪ್ರೊಫೈಲ್ ಸೆಟಪ್ ಸೇವೆಗಳನ್ನು ಪ್ರಾಮಾಣಿಕವಾಗಿ ನೀಡುವ ಅಧಿಕೃತ ಸಂಸ್ಥೆಯಾಗಿದೆ.',
            'is an official online services and digital solutions provider supporting individuals, students, and businesses across Karnataka & India with PAN & Aadhaar assistance, certificate & scholarship applications, Website Design, Logo Design, Posters, and Google Business Profile Setup.'
          )}
        </p>
      </div>

      {/* Vision & Core Pillars (No fake awards/certificates) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 rounded-3xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-50 dark:bg-cyan-950/60 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
            <Target className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">{t('ನಮ್ಮ ಉದ್ದೇಶ', 'Our Purpose')}</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {t(
              'ಗ್ರಾಹಕರಿಗೆ ಅನಗತ್ಯ ಓಡಾಟವಿಲ್ಲದೆ ಮನೆಯಿಂದಲೇ ಸ್ಪಷ್ಟ, ನಂಬಿಕಾರ್ಹ ಮತ್ತು ಸಮಯೋಚಿತ ಆನ್‌ಲೈನ್ ಸೇವಾ ಸಹಾಯವನ್ನು ಒದಗಿಸುವುದು.',
              'Providing transparent, dependable online application assistance and business digital services directly from home without unnecessary delays.'
            )}
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">{t('ನೇರ ತಂಡದ ಪರಿಶೀಲನೆ', 'Direct Human Review')}</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {t(
              'ಪ್ರತಿಯೊಂದು ಅರ್ಜಿ ಮತ್ತು ವಿನ್ಯಾಸದ ವಿನಂತಿಯನ್ನು ನಮ್ಮ ತಂಡವು ಸ್ವತಃ ಪರಿಶೀಲಿಸಿ, ಗ್ರಾಹಕರೊಂದಿಗೆ ಸಮಾಲೋಚಿಸಿ ಪೂರ್ಣಗೊಳಿಸುತ್ತದೆ.',
              'Every service request, document checklist, and creative layout is carefully handled and verified by our team before delivery.'
            )}
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">{t('ಅಧಿಕೃತ GST ಬಿಲ್ಲಿಂಗ್ ಮತ್ತು ಬೆಂಬಲ', 'GST Billing & Direct Support')}</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {t(
              'GSTIN 29CJXPR4809J1Z6 ಅಡಿಯಲ್ಲಿ ಪಾರದರ್ಶಕ ಬಿಲ್ಲಿಂಗ್, ಗ್ರಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಟ್ರ್ಯಾಕಿಂಗ್ ಮತ್ತು ನೇರ ವಾಟ್ಸಾಪ್/ಫೋನ್ ಸಂಪರ್ಕ.',
              'Transparent GST billing under 29CJXPR4809J1Z6, online order tracking, and responsive phone & WhatsApp support.'
            )}
          </p>
        </div>
      </div>

      {/* Cyber Services Posters Showcase */}
      <div className="p-6 sm:p-10 rounded-3xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3.5">
            <BrandLogo variant="cyber" size="lg" />
            <div>
              <div className="text-xs font-bold text-indigo-600 dark:text-cyan-400">
                {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ · ಆನ್‌ಲೈನ್ ಸೇವೆಗಳು', 'Sandhya Enterprises · Online Cyber Services')}
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {t('ಪ್ರಮುಖ ಆನ್‌ಲೈನ್ ಸೇವಾ ಮಾಹಿತಿ', 'Online & Document Assistance Overview')}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleApply()}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
          >
            <span>{t('ಈಗಲೇ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ', 'Apply Now')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CYBER_POSTER_ASSETS.map((poster) => (
            <div
              key={poster.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 overflow-hidden flex flex-col justify-between"
            >
              <img
                src={resolveAssetPath(poster.image)}
                alt={poster.title}
                className="w-full aspect-[4/3] object-contain bg-white dark:bg-slate-950"
                referrerPolicy="no-referrer"
              />
              <div className="p-4 space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {t(poster.titleKn, poster.title)}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {t(poster.subtitleKn, poster.subtitle)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Real Business Details Overview Card */}
      <div className="p-8 sm:p-12 rounded-3xl bg-slate-50 dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಅಧಿಕೃತ ಮಾಹಿತಿ', 'Official Business Information')}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs text-slate-600 dark:text-slate-400">
          <div className="space-y-3">
            <div className="flex justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="font-semibold text-slate-800 dark:text-slate-200">{t('ಸಂಸ್ಥೆಯ ಹೆಸರು', 'Business Name')}</span>
              <span className="font-bold text-indigo-600 dark:text-cyan-400">Sandhya Enterprises</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="font-semibold text-slate-800 dark:text-slate-200">{t('ಸೇವಾ ವಿಭಾಗ', 'Business Type')}</span>
              <span className="text-slate-900 dark:text-white text-right">Online Services & Digital Solutions</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="font-semibold text-slate-800 dark:text-slate-200">{t('GST ಸಂಖ್ಯೆ (GSTIN)', 'GST Registration')}</span>
              <span className="font-mono font-bold text-slate-900 dark:text-white text-right">{OFFICIAL_GSTIN}</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="font-semibold text-slate-800 dark:text-slate-200">{t('ಧ್ಯೇಯವಾಕ್ಯ', 'Tagline')}</span>
              <span className="text-slate-900 dark:text-white text-right">{t(OFFICIAL_TAGLINE_KN, OFFICIAL_TAGLINE_EN)}</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="font-semibold text-slate-800 dark:text-slate-200">{t('ಸಹಾಯವಾಣಿ / ವಾಟ್ಸಾಪ್', 'Helpline / WhatsApp')}</span>
              <span className="font-mono font-bold text-indigo-600 dark:text-cyan-400">{OFFICIAL_PHONE}</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="font-semibold text-slate-800 dark:text-slate-200">{t('ಅಧಿಕೃತ ಇಮೇಲ್', 'Official Email')}</span>
              <span className="text-slate-900 dark:text-white font-mono text-right">{OFFICIAL_EMAIL}</span>
            </div>
            <div className="flex justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="font-semibold text-slate-800 dark:text-slate-200">{t('ಗೂಗಲ್ ವಿಮರ್ಶೆ ಲಿಂಕ್', 'Google Review Link')}</span>
              <a
                href={GOOGLE_REVIEW_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-600 dark:text-amber-400 font-semibold hover:underline flex items-center gap-1 text-right"
              >
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" /> {t('ಗೂಗಲ್ ವಿಮರ್ಶೆ ನೀಡಿ', 'Give Google Review')}
              </a>
            </div>
            <div className="flex justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="font-semibold text-slate-800 dark:text-slate-200">{t('ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಪ್ರೊಫೈಲ್', 'Google Business Profile')}</span>
              <a
                href={GOOGLE_BUSINESS_PROFILE_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 dark:text-cyan-400 font-semibold hover:underline text-right"
              >
                {t('ಪ್ರೊಫೈಲ್ ತೆರೆಯಿರಿ', 'Open Business Profile')}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-4 flex flex-wrap gap-3">
          <button
            onClick={() => handleApply()}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
          >
            <span>{t('ಸೇವಾ ವಿನಂತಿ ಸಲ್ಲಿಸಿ', 'Submit Service Request')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setCurrentTab('services')}
            className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-white font-semibold text-xs transition-colors cursor-pointer"
          >
            {t('ಎಲ್ಲಾ ಸೇವೆಗಳನ್ನು ನೋಡಿ', 'View Services')}
          </button>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors flex items-center gap-1.5"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{t('ವಾಟ್ಸಾಪ್ ಸಂಪರ್ಕ', 'WhatsApp Contact')}</span>
          </a>
          <a
            href="tel:+918073407706"
            className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-white font-semibold text-xs transition-colors flex items-center gap-2"
          >
            <Phone className="w-3.5 h-3.5 text-indigo-500" />
            <span>{OFFICIAL_PHONE}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
