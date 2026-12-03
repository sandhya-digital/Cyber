import React from 'react';
import { Phone, Mail, MapPin, MessageSquare, ArrowUpRight, ShieldCheck, Star } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { BrandLogo } from './BrandLogo';
import {
  GOOGLE_REVIEW_LINK,
  GOOGLE_BUSINESS_PROFILE_LINK,
  OFFICIAL_EMAIL,
  OFFICIAL_PHONE,
  WHATSAPP_LINK,
  OFFICIAL_GSTIN,
  OFFICIAL_TAGLINE_KN,
  OFFICIAL_TAGLINE_EN,
} from '../../data/googlePostsData';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentTab }) => {
  const { t } = useLanguage();

  const handleNav = (tab: string) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full border-t border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#060913] text-slate-600 dark:text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <BrandLogo size="md" />
              <div>
                <div className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white leading-tight">
                  Sandhya Enterprises
                </div>
                <div className="text-xs font-semibold text-indigo-600 dark:text-cyan-400">
                  {t('ಆನ್‌ಲೈನ್ ಸೇವೆಗಳು ಮತ್ತು ಡಿಜಿಟಲ್ ಪರಿಹಾರಗಳು', 'Online Services & Digital Solutions')}
                </div>
              </div>
            </div>

            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed max-w-sm">
              <strong className="text-slate-900 dark:text-white font-semibold block mb-1">
                &ldquo;{t(OFFICIAL_TAGLINE_KN, OFFICIAL_TAGLINE_EN)}&rdquo;
              </strong>
              {t(
                'ಪ್ಯಾನ್ ಕಾರ್ಡ್, ಆಧಾರ್, ಪ್ರಮಾಣಪತ್ರ, ವಿದ್ಯಾರ್ಥಿವೇತನ, ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಹಾಯ ಹಾಗೂ ವೆಬ್‌ಸೈಟ್, ಲೋಗೋ, ಪೋಸ್ಟರ್ ಮತ್ತು ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಪ್ರೊಫೈಲ್ ಸೇವೆಗಳ ನಂಬಿಕಾರ್ಹ ಸಂಸ್ಥೆ.',
                'Official trusted partner for PAN & Aadhaar assistance, certificate & scholarship applications, online document support, Website Design, Logo Design, Posters, and Google Business Profile Setup.'
              )}
            </p>

            <div className="pt-2 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <Phone className="w-4 h-4 text-indigo-500 shrink-0" />
                <span>
                  {t('ಸಹಾಯವಾಣಿ:', 'Helpline:')}{' '}
                  <a href="tel:+918073407706" className="font-mono font-bold tabular-nums hover:underline text-slate-900 dark:text-white">
                    {OFFICIAL_PHONE}
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <MessageSquare className="w-4 h-4 text-emerald-500 shrink-0" />
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold"
                >
                  <span>{t('ವಾಟ್ಸಾಪ್ ಸಂಪರ್ಕ (+91 8073407706)', 'WhatsApp Contact (+91 8073407706)')}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <Mail className="w-4 h-4 text-indigo-500 shrink-0" />
                <a href={`mailto:${OFFICIAL_EMAIL}`} className="font-mono hover:underline">
                  {OFFICIAL_EMAIL}
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <MapPin className="w-4 h-4 text-indigo-500 shrink-0" />
                <span>
                  {t('ಕರ್ನಾಟಕ, ಭಾರತ · ಆನ್‌ಲೈನ್ ಸೇವಾ ವಿತರಣೆ', 'Karnataka, India · Online Service Delivery')}
                </span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <ShieldCheck className="w-4 h-4 text-cyan-500 shrink-0" />
                <span>
                  GSTIN: <strong className="font-mono text-slate-900 dark:text-white">{OFFICIAL_GSTIN}</strong>
                </span>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={GOOGLE_REVIEW_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400 font-bold hover:underline"
                >
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{t('ಗೂಗಲ್ ವಿಮರ್ಶೆ ನೀಡಿ', 'Give Google Review')}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href={GOOGLE_BUSINESS_PROFILE_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-indigo-600 dark:text-cyan-400 font-semibold hover:underline"
                >
                  <span>{t('ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಪ್ರೊಫೈಲ್', 'Google Business Profile')}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Online Services Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              {t('ಆನ್‌ಲೈನ್ ಸೇವೆಗಳು', 'Online Services')}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => handleNav('services')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-left cursor-pointer">
                  {t('ಪ್ಯಾನ್ ಕಾರ್ಡ್ ಸಹಾಯ', 'PAN Card Assistance')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('services')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-left cursor-pointer">
                  {t('ಆಧಾರ್ ಸಂಬಂಧಿತ ಸೇವೆಗಳು', 'Aadhaar Related Services')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('services')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-left cursor-pointer">
                  {t('ಪ್ರಮಾಣಪತ್ರ ಅರ್ಜಿಗಳು', 'Certificate Applications')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('services')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-left cursor-pointer">
                  {t('ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿಗಳು', 'Scholarship Applications')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('services')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-left cursor-pointer">
                  {t('ಸರ್ಕಾರಿ ಫಾರ್ಮ್ ಮತ್ತು ಆನ್‌ಲೈನ್ ಅರ್ಜಿ', 'Government Forms & Online Apps')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('services')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-left cursor-pointer">
                  {t('ದಾಖಲೆ ಸೇವೆಗಳು', 'Document Services')}
                </button>
              </li>
            </ul>
          </div>

          {/* Digital Services Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              {t('ಡಿಜಿಟಲ್ ಸೇವೆಗಳು', 'Digital Services')}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => handleNav('applications')} className="hover:text-cyan-500 transition-colors text-left cursor-pointer">
                  {t('ವೆಬ್‌ಸೈಟ್ ವಿನ್ಯಾಸ', 'Website Design')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('applications')} className="hover:text-cyan-500 transition-colors text-left cursor-pointer">
                  {t('ಲೋಗೋ ವಿನ್ಯಾಸ', 'Logo Design')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('applications')} className="hover:text-cyan-500 transition-colors text-left cursor-pointer">
                  {t('ಪೋಸ್ಟರ್ ಮತ್ತು ಬ್ಯಾನರ್ ವಿನ್ಯಾಸ', 'Poster & Banner Design')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('applications')} className="hover:text-cyan-500 transition-colors text-left cursor-pointer">
                  {t('ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಪ್ರೊಫೈಲ್ ಸೆಟಪ್', 'Google Business Profile Setup')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('applications')} className="hover:text-cyan-500 transition-colors text-left cursor-pointer">
                  {t('ಡಿಜಿಟಲ್ ಬೆಂಬಲ ಸೇವೆಗಳು', 'Digital Support Services')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('applications')} className="hover:text-cyan-500 transition-colors text-left cursor-pointer font-semibold text-indigo-600 dark:text-cyan-400">
                  {t('ಸೇವಾ ವಿನಂತಿ ಸಲ್ಲಿಸಿ →', 'Submit Service Request →')}
                </button>
              </li>
            </ul>
          </div>

          {/* Platform & Portals Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              {t('ಸಂಸ್ಥೆ ಮತ್ತು ಪೋರ್ಟಲ್‌ಗಳು', 'Company & Portals')}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => handleNav('about')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-left cursor-pointer">
                  {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಬಗ್ಗೆ', 'About Sandhya Enterprises')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('contact')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-left cursor-pointer">
                  {t('ಸಂಪರ್ಕ ಪುಟ', 'Contact Us')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('dashboard')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-left font-semibold text-slate-800 dark:text-slate-200 cursor-pointer">
                  {t('ಗ್ರಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್', 'Customer Dashboard')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('pay')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-left font-semibold text-cyan-600 dark:text-cyan-400 cursor-pointer">
                  {t('UPI ಪಾವತಿ ಡೆಸ್ಕ್', 'UPI Payment Desk')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('admin')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-left text-amber-600 dark:text-amber-400 font-medium cursor-pointer">
                  {t('ಅಡ್ಮಿನ್ ಕನ್ಸೋಲ್', 'Admin Console')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('privacy')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-left cursor-pointer">
                  {t('ಗೌಪ್ಯತಾ ನೀತಿ', 'Privacy Policy')}
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('terms')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-left cursor-pointer">
                  {t('ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು', 'Terms & Conditions')}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} <strong className="font-semibold text-slate-700 dark:text-slate-300">Sandhya Enterprises</strong> ·{' '}
            <span className="font-mono">GSTIN: {OFFICIAL_GSTIN}</span>.{' '}
            {t(OFFICIAL_TAGLINE_KN, OFFICIAL_TAGLINE_EN)}.
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-500" />
              <span>
                {t(
                  'ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಪರಿಶೀಲಿಸಿದ ಅಧಿಕೃತ ಸೇವೆಗಳು',
                  'Verified Official Services by Sandhya Enterprises'
                )}
              </span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
