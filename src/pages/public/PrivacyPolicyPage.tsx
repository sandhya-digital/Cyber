import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

export const PrivacyPolicyPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <span className="text-cyan-500 font-bold">{t('ಗೌಪ್ಯತೆ ಮತ್ತು ಭದ್ರತೆ', 'Privacy & Security')}</span>
          <span aria-hidden="true">·</span>
          <span>{t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಅನುಸರಣೆ', 'Sandhya Enterprises Compliance')}</span>
          <span aria-hidden="true">·</span>
          <span>{t('ನವೀಕರಿಸಲಾಗಿದೆ 2026', 'Updated 2026')}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {t('ಗೌಪ್ಯತಾ ನೀತಿ (Privacy Policy)', 'Privacy Policy')}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {t(
            'ಭಾರತೀಯ ಮಾಹಿತಿ ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ದತ್ತಾಂಶ ರಕ್ಷಣಾ ನಿಯಮಗಳಿಗೆ ಅನುಸಾರವಾಗಿ ನಮ್ಮ ಡಿಜಿಟಲ್ ಸೇವೆಗಳ ವೇದಿಕೆಯಲ್ಲಿ ಗ್ರಾಹಕರ ಮಾಹಿತಿಯನ್ನು ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಹೇಗೆ ಸಂಗ್ರಹಿಸುತ್ತದೆ, ಪ್ರಕ್ರಿಯೆಗೊಳಿಸುತ್ತದೆ ಮತ್ತು ರಕ್ಷಿಸುತ್ತದೆ ಎಂಬುದರ ವಿವರ.',
            'How Sandhya Enterprises collects, processes, and safeguards client information across our digital services platform in compliance with Indian Information Technology and Data Protection frameworks.'
          )}
        </p>
      </div>

      <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 space-y-8 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
        
        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t('1. ವ್ಯವಹಾರದ ಗುರುತು ಮತ್ತು ದತ್ತಾಂಶ ನಿಯಂತ್ರಕರು', '1. Business Identity & Data Controller')}
          </h2>
          <p>
            {t(
              'ಈ ಗೌಪ್ಯತಾ ನೀತಿಯು ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ (Sandhya Enterprises — ಧ್ಯೇಯವಾಕ್ಯ: ನಿಮ್ಮ ಎಲ್ಲಾ ಆನ್‌ಲೈನ್ ಸೇವೆಗಳಿಗೆ ನಂಬಿಕೆಯ ಸ್ಥಳ) ಕಾರ್ಯನಿರ್ವಹಣೆಯನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ. ಗ್ರಾಹಕರ ಮಾಹಿತಿ, ವ್ಯವಹಾರದ ವಿವರಗಳು ಮತ್ತು ದಾಖಲೆಗಳ ಗೌಪ್ಯತೆ ಹಾಗೂ ಸುರಕ್ಷತೆಯನ್ನು ಕಾಪಾಡಲು ನಾವು ಬದ್ಧರಾಗಿದ್ದೇವೆ.',
              'This Privacy Policy governs the operations of Sandhya Enterprises (Tagline: A Trusted Place for All Your Online Services). We are committed to upholding the confidentiality, security, and integrity of customer data, proprietary business requirements, and uploaded deliverables.'
            )}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t('2. ನಾವು ಸಂಗ್ರಹಿಸುವ ಮಾಹಿತಿ', '2. Data We Collect')}
          </h2>
          <p>
            {t(
              'ನೀವು ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್‌ನೊಂದಿಗೆ ಸಂಪರ್ಕಿಸಿದಾಗ ನಾವು ಈ ಕೆಳಗಿನ ಮಾಹಿತಿಯನ್ನು ಸಂಗ್ರಹಿಸುತ್ತೇವೆ ಮತ್ತು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸುತ್ತೇವೆ:',
              'We collect and process the following categories of information when you interact with Sandhya Enterprises:'
            )}
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>{t('ಖಾತೆ ಮತ್ತು ಗುರುತಿನ ಮಾಹಿತಿ:', 'Account & Identity Data:')}</strong>{' '}
              {t('ಪೂರ್ಣ ಹೆಸರು, ಪರಿಶೀಲಿಸಿದ ಇಮೇಲ್ ವಿಳಾಸ, ದೂರವಾಣಿ ಸಂಖ್ಯೆ (+91) ಮತ್ತು ವ್ಯವಹಾರದ ಹೆಸರು.', 'Full name, verified email address, contact telephone number (+91), and business name.')}
            </li>
            <li>
              <strong>{t('ಪ್ರಾಜೆಕ್ಟ್ ಫೈಲ್‌ಗಳು ಮತ್ತು ವಿವರಗಳು:', 'Project Files & Requirements:')}</strong>{' '}
              {t('ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ವಿವರಗಳು, ಲೋಗೋಗಳು, ಮಾಧ್ಯಮ ಫೈಲ್‌ಗಳು, ಪಠ್ಯ ವಿಷಯ ಮತ್ತು ಆರ್ಡರ್ ಫಾರ್ಮ್ ಮಾಹಿತಿ.', 'Uploaded briefs, logos, media assets, Figma links, text copies, and requirement answers gathered by our project intake forms.')}
            </li>
            <li>
              <strong>{t('ಪಾವತಿ ದಾಖಲೆಗಳು:', 'Transaction Records:')}</strong>{' '}
              {t('ಪಾವತಿ ರೆಫರೆನ್ಸ್ ಸಂಖ್ಯೆಗಳು (UPI ವಹಿವಾಟು ID, UTR ಸಂಖ್ಯೆಗಳು ಮತ್ತು ರಸೀದಿ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು). ನಾವು ಕ್ರೆಡಿಟ್/ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಸಂಖ್ಯೆಗಳನ್ನು ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ.', 'Payment reference numbers (UPI transaction IDs, UTR numbers, and receipt screenshots). We do not store credit/debit card numbers.')}
            </li>
            <li>
              <strong>{t('ಸಂವಹನ ಮತ್ತು ಸಹಾಯ:', 'Communications & Support:')}</strong>{' '}
              {t('ಚಾಟ್ ವಿವರಗಳು, ಸಪೋರ್ಟ್ ಟಿಕೆಟ್‌ಗಳು ಮತ್ತು ಸಹಾಯವಾಣಿ +91 8073407706 ಮೂಲಕ ನಡೆದ WhatsApp / ಕರೆ ಸಂವಹನಗಳು.', 'Chat transcripts, support tickets, and direct WhatsApp / telephony correspondence logged via our helpline +91 8073407706.')}
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t('3. ಮಾಹಿತಿ ಬಳಕೆಯ ಉದ್ದೇಶ', '3. Purpose of Data Processing')}
          </h2>
          <p>
            {t(
              'ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ಕೇವಲ ನೀವು ಆರ್ಡರ್ ಮಾಡಿದ ಡಿಜಿಟಲ್ ಸೇವೆಗಳನ್ನು ನಿರ್ವಹಿಸಲು, ಆರಂಭಿಕ ಡ್ರಾಫ್ಟ್ ಸಿದ್ಧಪಡಿಸಲು, ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಪರಿಶೀಲನೆ ಮತ್ತು ಅನುಮೋದನೆಗಾಗಿ, ವಾಟರ್‌ಮಾರ್ಕ್ ಪೂರ್ವವೀಕ್ಷಣೆ ಕಳುಹಿಸಲು, UPI ಪಾವತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಮತ್ತು ಅಂತಿಮ ಫೈಲ್‌ಗಳನ್ನು ವಿತರಿಸಲು ಮಾತ್ರ ಬಳಸಲಾಗುತ್ತದೆ.',
              'Your information is utilized solely for executing ordered digital services, preparing initial project drafts, facilitating mandatory review and approval by Sandhya Enterprises, communicating watermarked previews, verifying UPI payments, and delivering production deliverables.'
            )}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t('4. ಗ್ರಾಹಕರ ಬೌದ್ಧಿಕ ಆಸ್ತಿಯ ಗೌಪ್ಯತೆ', '4. Confidentiality of Client Intellectual Property')}
          </h2>
          <p>
            {t(
              'ಗ್ರಾಹಕರಿಗಾಗಿ ರಚಿಸಲಾದ ಎಲ್ಲಾ ವಿನ್ಯಾಸಗಳು, ವೆಬ್‌ಸೈಟ್ ಕೋಡ್‌ಗಳು, ವೀಡಿಯೊಗಳು ಮತ್ತು ದಾಖಲೆಗಳು ಸಂಪೂರ್ಣವಾಗಿ ಗೌಪ್ಯವಾಗಿರುತ್ತವೆ. ಗ್ರಾಹಕರ ಫೈಲ್‌ಗಳನ್ನು ಎಂದಿಗೂ ಮಾರಾಟ ಮಾಡಲಾಗುವುದಿಲ್ಲ ಅಥವಾ ಬಾಹ್ಯ ಸಾರ್ವಜನಿಕ ವ್ಯವಸ್ಥೆಗಳಿಗೆ ಹಂಚಿಕೊಳ್ಳಲಾಗುವುದಿಲ್ಲ.',
              'All custom designs, codebases, videos, and media assets created for clients remain strictly confidential. Client assets are never sold, leased, or shared with unauthorized external systems.'
            )}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t('5. ಮಾಹಿತಿ ಸಂಗ್ರಹಣೆ ಮತ್ತು ಅಳಿಸುವಿಕೆ', '5. Data Retention & Erasure')}
          </h2>
          <p>
            {t(
              'ಪ್ರಾಜೆಕ್ಟ್ ಪೂರ್ಣಗೊಂಡ ನಂತರ ಗ್ರಾಹಕರ ಬ್ಯಾಕಪ್‌ಗಾಗಿ ಫೈಲ್‌ಗಳನ್ನು ಕನಿಷ್ಠ 90 ದಿನಗಳವರೆಗೆ ಸುರಕ್ಷಿತವಾಗಿ ಸಂಗ್ರಹಿಸಲಾಗುತ್ತದೆ. ಸಂಪೂರ್ಣ ದತ್ತಾಂಶ ಅಳಿಸುವಿಕೆಗಾಗಿ ',
              'Project files and completed deliverables are maintained in secure cloud storage for a minimum of 90 days following project completion to allow client backup retrieval. Clients may request full data deletion by contacting '
            )}
            <span className="font-mono text-indigo-600 dark:text-cyan-400">sandhyaenterprises.gas@yahoo.com</span>
            {t(' ಇಮೇಲ್ ಅನ್ನು ಸಂಪರ್ಕಿಸಬಹುದು.', '.')}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t('6. ದೂರು ಅಧಿಕಾರಿ ಮತ್ತು ಸಂಪರ್ಕ ವಿವರ', '6. Grievance Officer & Contact')}
          </h2>
          <p>
            {t(
              'ದತ್ತಾಂಶ ಪ್ರಕ್ರಿಯೆಗೆ ಸಂಬಂಧಿಸಿದ ಯಾವುದೇ ಪ್ರಶ್ನೆಗಳು ಅಥವಾ ದೂರುಗಳಿಗಾಗಿ ನೀವು ನಮ್ಮ ದೂರು ವಿಭಾಗವನ್ನು ಸಂಪರ್ಕಿಸಬಹುದು:',
              'For any inquiries or grievances regarding data processing, you may contact our Grievance Desk:'
            )}
          </p>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 text-xs text-slate-700 dark:text-slate-300 space-y-1 font-mono">
            <div>{t('ಅಧಿಕಾರಿ: ದತ್ತಾಂಶ ರಕ್ಷಣಾ ವಿಭಾಗ, ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್', 'Officer: Data Protection Desk, Sandhya Enterprises')}</div>
            <div>{t('ಸಹಾಯವಾಣಿ: +91 8073407706', 'Helpline: +91 8073407706')}</div>
            <div>{t('ಇಮೇಲ್: sandhyaenterprises.gas@yahoo.com', 'Email: sandhyaenterprises.gas@yahoo.com')}</div>
          </div>
        </section>

      </div>

    </div>
  );
};
