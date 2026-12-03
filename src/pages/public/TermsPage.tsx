import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

export const TermsPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <span className="text-cyan-500 font-bold">{t('ಸೇವಾ ನಿಯಮಗಳು', 'Terms of Service')}</span>
          <span aria-hidden="true">·</span>
          <span>{t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಆಡಳಿತ', 'Sandhya Enterprises Governance')}</span>
          <span aria-hidden="true">·</span>
          <span>{t('ಜಾರಿ 2026', 'Effective 2026')}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {t('ಸೇವಾ ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು', 'Terms & Conditions of Service')}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {t(
            'ಪ್ರಾಜೆಕ್ಟ್ ವಿವರಗಳ ಸ್ವೀಕೃತಿ, ಸ್ಟುಡಿಯೋ ಡ್ರಾಫ್ಟ್ ಸಿದ್ಧತೆ, ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಕಡ್ಡಾಯ ಪರಿಶೀಲನೆ, ವಾಟರ್‌ಮಾರ್ಕ್ ಪೂರ್ವವೀಕ್ಷಣೆ, ತಿದ್ದುಪಡಿ ವಿನಂತಿಗಳು ಮತ್ತು ಅಂತಿಮ ಫೈಲ್ ವಿತರಣೆಯನ್ನು ನಿಯಂತ್ರಿಸುವ ವಾಣಿಜ್ಯ ಮತ್ತು ಕಾರ್ಯಾಚರಣೆಯ ನಿಯಮಗಳು.',
            'Commercial and operational terms governing project intake, studio drafting, mandatory review by Sandhya Enterprises, watermarked previews, revision requests, and final file delivery.'
          )}
        </p>
      </div>

      <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 space-y-8 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
        
        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t('1. ಒಪ್ಪಂದದ ಪಕ್ಷಗಳು', '1. Contractual Parties')}
          </h2>
          <p>
            {t(
              'ಈ ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು ಗ್ರಾಹಕರು (ವ್ಯಕ್ತಿ ಅಥವಾ ವ್ಯವಹಾರ ಸಂಸ್ಥೆ) ಮತ್ತು ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ (Sandhya Enterprises) ನಡುವಿನ ಕಾನೂನುಬದ್ಧ ಒಪ್ಪಂದವಾಗಿದೆ.',
              'These Terms & Conditions constitute a binding agreement between the customer (individual or business entity) and Sandhya Enterprises (herein referred to as "Sandhya Enterprises", "we", or "us").'
            )}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t('2. ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಗುಣಮಟ್ಟ ಮತ್ತು ಪರಿಶೀಲನಾ ಪ್ರಕ್ರಿಯೆ', '2. The Sandhya Enterprises Quality & Review Workflow')}
          </h2>
          <p>
            {t(
              'ಪ್ರತಿಯೊಂದು ಡಿಜಿಟಲ್ ಸೇವಾ ಪ್ರಾಜೆಕ್ಟ್ ಅನ್ನು ಅಂತಿಮ ವಿತರಣೆಯ ಮೊದಲು ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ವೃತ್ತಿಪರವಾಗಿ ಸಿದ್ಧಪಡಿಸುತ್ತದೆ, ಪರಿಶೀಲಿಸುತ್ತದೆ ಮತ್ತು ಅನುಮೋದಿಸುತ್ತದೆ:',
              'Every digital service project is professionally prepared, reviewed, and approved by Sandhya Enterprises before final delivery:'
            )}
          </p>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong>{t('ವಿವರಗಳ ಸ್ವೀಕೃತಿ:', 'Requirement Received:')}</strong>{' '}
              {t('ಗ್ರಾಹಕರು ಸೇವೆಯನ್ನು (ವೆಬ್‌ಸೈಟ್ ಅಭಿವೃದ್ಧಿ, ಲೋಗೋ ವಿನ್ಯಾಸ, ಪೋಸ್ಟರ್ ಮತ್ತು ಸೋಶಿಯಲ್ ಮೀಡಿಯಾ ವಿನ್ಯಾಸ, ವ್ಯವಹಾರ ಪರಿಹಾರಗಳು, ಕ್ರಿಯೇಟಿವ್ ಸೇವೆಗಳು ಅಥವಾ ಆನ್‌ಲೈನ್ ಸಹಾಯ) ಆಯ್ಕೆ ಮಾಡಿ ವಿವರಗಳನ್ನು ನೀಡುತ್ತಾರೆ.', 'The customer selects a service (Website Development, Logo Design, Poster & Social Media Design, Business Solutions, Creative Services, or Online Assistance) and provides specifications.')}
            </li>
            <li>
              <strong>{t('ಸ್ಟುಡಿಯೋ ಸಿದ್ಧತೆ:', 'Studio Preparation:')}</strong>{' '}
              {t('ನಿಮ್ಮ ಪ್ರಾಜೆಕ್ಟ್ ವಿವರಗಳ ಆಧಾರದ ಮೇಲೆ ನಮ್ಮ ತಂಡವು ಆರಂಭಿಕ ಡ್ರಾಫ್ಟ್ ಅನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತದೆ.', 'Our production team prepares an initial structured draft based on your project brief.')}
            </li>
            <li>
              <strong>{t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಅಡ್ಮಿನ್ ಪರಿಶೀಲನೆ:', 'Sandhya Enterprises Admin Review:')}</strong>{' '}
              {t('ಪ್ರತಿ ಆರಂಭಿಕ ಡ್ರಾಫ್ಟ್ ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆ ಮತ್ತು ಅನುಮೋದನೆಗಾಗಿ ಕಡ್ಡಾಯವಾಗಿ ನಮ್ಮ ಆಂತರಿಕ ಅಡ್ಮಿನ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹೋಗುತ್ತದೆ.', 'Every initial draft is quarantined strictly in our internal Admin Dashboard for human review and quality approval.')}
            </li>
            <li>
              <strong>{t('ವಾಟರ್‌ಮಾರ್ಕ್ ಪೂರ್ವವೀಕ್ಷಣೆ ರವಾನೆ:', 'Watermarked Preview Sent:')}</strong>{' '}
              {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಅನುಮೋದಿಸಿದ ನಂತರ, ಸುರಕ್ಷಿತ ವಾಟರ್‌ಮಾರ್ಕ್ ಪೂರ್ವವೀಕ್ಷಣೆಯನ್ನು ನಿಮ್ಮ ಗ್ರಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.', 'Once reviewed and approved by Sandhya Enterprises, a protected watermarked preview is released to your Customer Dashboard.')}
            </li>
            <li>
              <strong>{t('ತಿದ್ದುಪಡಿ ಪ್ರಕ್ರಿಯೆ:', 'Revision Loop:')}</strong>{' '}
              {t('ಗ್ರಾಹಕರು ತಿದ್ದುಪಡಿಗಳನ್ನು ವಿನಂತಿಸಬಹುದು, ಅವುಗಳು ಮತ್ತೆ ಅದೇ ಅಡ್ಮಿನ್ ಅನುಮೋದನೆ ಪ್ರಕ್ರಿಯೆಯ ಮೂಲಕ ನವೀಕರಿಸಲ್ಪಡುತ್ತವೆ.', 'Customers can request revisions, which regenerate drafts through the same mandatory Admin approval gate.')}
            </li>
            <li>
              <strong>{t('ಪಾವತಿ ಪರಿಶೀಲನೆ ಮತ್ತು ಅಂತಿಮ ವಿತರಣೆ:', 'Payment Verification & Final Delivery:')}</strong>{' '}
              {t('ಗ್ರಾಹಕರು UPI (sandhya@ybl, sandhya@ibl) ಅಥವಾ QR ಕೋಡ್ ಮೂಲಕ ಪಾವತಿ ಮಾಡುತ್ತಾರೆ. ಅಡ್ಮಿನ್ UTR ಸಂಖ್ಯೆಯನ್ನು ಪರಿಶೀಲಿಸಿದ ನಂತರವೇ ವಾಟರ್‌ಮಾರ್ಕ್ ರಹಿತ ಅಂತಿಮ ಫೈಲ್‌ಗಳನ್ನು ಬಿಡುಗಡೆ ಮಾಡಲಾಗುತ್ತದೆ.', 'Customers settle payment via UPI (sandhya@ybl, sandhya@ibl) or QR code. Only after Admin verifies the transaction reference / UTR number are the unwatermarked final files released.')}
            </li>
          </ol>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t('3. ಬೌದ್ಧಿಕ ಆಸ್ತಿ ಹಕ್ಕುಗಳು ಮತ್ತು ವಾಟರ್‌ಮಾರ್ಕಿಂಗ್', '3. Intellectual Property Rights & Watermarking')}
          </h2>
          <p>
            {t(
              'ತಯಾರಿಕಾ ಹಂತದಲ್ಲಿ ನೀಡಲಾಗುವ ಪೂರ್ವವೀಕ್ಷಣೆಗಳು ವಾಟರ್‌ಮಾರ್ಕ್ ಹೊಂದಿರುತ್ತವೆ ಮತ್ತು ಕೇವಲ ಪರಿಶೀಲನೆಗಾಗಿ ಮಾತ್ರ. ಪರಿಶೀಲಿಸಿದ ಪಾವತಿಯ ನಂತರ ಅಂತಿಮ ಫೈಲ್‌ಗಳು ಬಿಡುಗಡೆಯಾದಾಗ ಸಂಪೂರ್ಣ ವಾಣಿಜ್ಯ ಹಕ್ಕುಗಳು, ಸೋರ್ಸ್ ಕೋಡ್ ಮತ್ತು ಹೈ-ರೆಸಲ್ಯೂಶನ್ ಫೈಲ್‌ಗಳು ಗ್ರಾಹಕರಿಗೆ ವರ್ಗಾವಣೆಯಾಗುತ್ತವೆ.',
              'Previews provided during production are watermarked and intended solely for review. Full commercial rights, source code, vector SVGs, and unwatermarked high-resolution exports transfer unconditionally to the customer upon final file release following verified payment.'
            )}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t('4. ತಿದ್ದುಪಡಿಗಳು ಮತ್ತು ತೃಪ್ತಿ ಖಾತರಿ', '4. Revisions & Satisfaction Guarantee')}
          </h2>
          <p>
            {t(
              'ಗ್ರಾಹಕರು ತಮ್ಮ ಗ್ರಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ನೇರವಾಗಿ ತಿದ್ದುಪಡಿಗಳನ್ನು ವಿನಂತಿಸಬಹುದು. ನವೀಕರಿಸಿದ ಪೂರ್ವವೀಕ್ಷಣೆಯನ್ನು ನೀಡುವ ಮೊದಲು ನಮ್ಮ ತಂಡವು ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ತ್ವರಿತವಾಗಿ ಪರಿಶೀಲಿಸುತ್ತದೆ.',
              'Customers may request revision iterations directly inside their Customer Dashboard. Feedback is addressed promptly and verified by our team before issuing an updated preview.'
            )}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t('5. ಪಾರದರ್ಶಕ UPI ಪಾವತಿಗಳು ಮತ್ತು ಇನ್‌ವಾಯ್ಸ್', '5. Transparent UPI Payments & Invoicing')}
          </h2>
          <p>
            {t(
              'ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಮ್ಯಾನುಯಲ್ UPI ಪಾವತಿ ವ್ಯವಸ್ಥೆಯನ್ನು (sandhya@ybl, sandhya@ibl, ಮತ್ತು QR ಕೋಡ್) ನಿರ್ವಹಿಸುತ್ತದೆ. ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು ಕೇವಲ ಪೂರಕ ಪುರಾವೆಯಾಗಿರುತ್ತವೆ; ಪಾವತಿ ದೃಢೀಕರಿಸಲು ಮತ್ತು ಕೆಲಸ ಪ್ರಾರಂಭಿಸಲು ಅಡ್ಮಿನ್ ಬ್ಯಾಂಕ್ ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ. ನಿಮ್ಮ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ Sandhya Enterprises (GSTIN: 29CJXPR4809J1Z6) ಅಡಿಯಲ್ಲಿ ಅಧಿಕೃತ GST ಡಿಜಿಟಲ್ ಇನ್‌ವಾಯ್ಸ್‌ಗಳು ಲಭ್ಯವಿರುತ್ತವೆ.',
              'Sandhya Enterprises operates a manual UPI payment system (sandhya@ybl, sandhya@ibl, and QR code scan). Screenshots serve only as supporting proof; Admin bank verification is required to mark payments confirmed and start work. Official GST digital invoices under Sandhya Enterprises (GSTIN: 29CJXPR4809J1Z6) are generated in your dashboard.'
            )}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t('6. ವಿವಾದ ಪರಿಹಾರ ಮತ್ತು ಸಹಾಯವಾಣಿ', '6. Dispute Resolution & Helpline')}
          </h2>
          <p>
            {t(
              'ಸಂಪೂರ್ಣ ಗ್ರಾಹಕ ನಂಬಿಕೆ ಮತ್ತು ಪಾರದರ್ಶಕತೆಗೆ ನಾವು ಬದ್ಧರಾಗಿದ್ದೇವೆ. ಯಾವುದೇ ಸಮಸ್ಯೆಗಳನ್ನು ನಮ್ಮ ಮೀಸಲಾದ ಬೆಂಬಲ ವಿಭಾಗದ ಮೂಲಕ ತ್ವರಿತವಾಗಿ ಪರಿಹರಿಸಲಾಗುತ್ತದೆ.',
              'We are committed to complete customer trust and transparency. Any concerns are handled promptly through our dedicated support desk.'
            )}
          </p>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 text-xs text-slate-700 dark:text-slate-300 font-mono">
            {t('ಸಹಾಯವಾಣಿ: +91 8073407706 · sandhyaenterprises.gas@yahoo.com · GSTIN: 29CJXPR4809J1Z6', 'Support Desk: +91 8073407706 · sandhyaenterprises.gas@yahoo.com · GSTIN: 29CJXPR4809J1Z6')}
          </div>
        </section>

      </div>

    </div>
  );
};
