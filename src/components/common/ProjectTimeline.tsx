import React from 'react';
import {
  FileText,
  Sparkles,
  ShieldCheck,
  Eye,
  RotateCcw,
  ThumbsUp,
  CreditCard,
  PackageCheck,
  Check,
  Clock,
  Lock,
} from 'lucide-react';
import { Order, WorkflowTimelineStatus } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

export const WORKFLOW_STAGES: {
  id: WorkflowTimelineStatus;
  label: string;
  labelKn: string;
  shortLabel: string;
  shortLabelKn: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  descriptionKn: string;
  securityNote: string;
  securityNoteKn: string;
}[] = [
  {
    id: 'Requirement Received',
    label: 'Request Submitted',
    labelKn: 'ವಿನಂತಿ ಸಲ್ಲಿಸಲಾಗಿದೆ',
    shortLabel: 'Submitted',
    shortLabelKn: 'ಸಲ್ಲಿಕೆ',
    icon: FileText,
    description: 'Service selected, requirements checklist completed, and supporting files uploaded.',
    descriptionKn: 'ಸೇವೆ ಆಯ್ಕೆಮಾಡಿ, ಅಗತ್ಯ ವಿವರಗಳು ಮತ್ತು ದಾಖಲೆಗಳನ್ನು ಸಲ್ಲಿಸಲಾಗಿದೆ.',
    securityNote: 'Client request recorded in Sandhya Enterprises secure operations database.',
    securityNoteKn: 'ಗ್ರಾಹಕರ ವಿನಂತಿಯನ್ನು ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಸುರಕ್ಷಿತ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ದಾಖಲಿಸಲಾಗಿದೆ.',
  },
  {
    id: 'AI Processing',
    label: 'Request Processing',
    labelKn: 'ಪ್ರಕ್ರಿಯೆ ಪ್ರಗತಿಯಲ್ಲಿದೆ',
    shortLabel: 'Processing',
    shortLabelKn: 'ಪ್ರಕ್ರಿಯೆ',
    icon: Sparkles,
    description: 'Operations team prepares initial project brief, layout draft, or portal verification steps.',
    descriptionKn: 'ತಂಡವು ಮೊದಲ ಪ್ರಾಜೆಕ್ಟ್ ಡ್ರಾಫ್ಟ್ ಅಥವಾ ದಾಖಲೆ ಪರಿಶೀಲನೆಯನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತಿದೆ.',
    securityNote: 'Initial draft is routed to Admin Dashboard for internal verification before customer release.',
    securityNoteKn: 'ಗ್ರಾಹಕರಿಗೆ ಕಳುಹಿಸುವ ಮುನ್ನ ಮೊದಲ ಡ್ರಾಫ್ಟ್ ಅಡ್ಮಿನ್ ಪರಿಶೀಲನೆಗೆ ಹೋಗುತ್ತದೆ.',
  },
  {
    id: 'Admin Review',
    label: 'Admin Reviews',
    labelKn: 'ಅಡ್ಮಿನ್ ಪರಿಶೀಲನೆ',
    shortLabel: 'Admin QA',
    shortLabelKn: 'ಪರಿಶೀಲನೆ',
    icon: ShieldCheck,
    description: 'Admin manually inspects project output, verifies documents, and checks quality specifications.',
    descriptionKn: 'ಅಡ್ಮಿನ್ ತಂಡವು ಪ್ರಾಜೆಕ್ಟ್ ಗುಣಮಟ್ಟ ಮತ್ತು ದಾಖಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದೆ.',
    securityNote: 'Quality Assurance gate: Only Admin approves preview or sends customer updates.',
    securityNoteKn: 'ಗುಣಮಟ್ಟ ನಿಯಂತ್ರಣ: ಅಡ್ಮಿನ್ ಅನುಮೋದನೆಯ ನಂತರವೇ ಪ್ರಿವ್ಯೂ ಅಥವಾ ಅಪ್‌ಡೇಟ್ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.',
  },
  {
    id: 'Preview Sent',
    label: 'Preview / Update Sent',
    labelKn: 'ಪ್ರಿವ್ಯೂ / ಮಾಹಿತಿ ಕಳುಹಿಸಲಾಗಿದೆ',
    shortLabel: 'Preview',
    shortLabelKn: 'ಪ್ರಿವ್ಯೂ',
    icon: Eye,
    description: 'Admin approves draft or posts update; watermarked preview or guidance is shared with customer.',
    descriptionKn: 'ಅಡ್ಮಿನ್ ಅನುಮೋದಿತ ವಾಟರ್‌ಮಾರ್ಕ್ ಪ್ರಿವ್ಯೂ ಅಥವಾ ಮಾರ್ಗದರ್ಶನ ಗ್ರಾಹಕರಿಗೆ ಲಭ್ಯವಿದೆ.',
    securityNote: 'Protected watermarked preview active. Raw final source files stay locked until completion.',
    securityNoteKn: 'ಸುರಕ್ಷಿತ ವಾಟರ್‌ಮಾರ್ಕ್ ಪ್ರಿವ್ಯೂ ಸಕ್ರಿಯವಾಗಿದೆ. ಅಂತಿಮ ಫೈಲ್‌ಗಳು ಪಾವತಿಯ ನಂತರ ಅನ್‌ಲಾಕ್ ಆಗುತ್ತವೆ.',
  },
  {
    id: 'Revision',
    label: 'Revision',
    labelKn: 'ತಿದ್ದುಪಡಿ ಹಂತ',
    shortLabel: 'Revision',
    shortLabelKn: 'ತಿದ್ದುಪಡಿ',
    icon: RotateCcw,
    description: 'Customer requests changes; studio team updates draft and routes back to Admin QA.',
    descriptionKn: 'ಗ್ರಾಹಕರು ಕೇಳಿದ ಬದಲಾವಣೆಗಳನ್ನು ತಂಡವು ಸರಿಪಡಿಸಿ ಮತ್ತೆ ಅಡ್ಮಿನ್ ಪರಿಶೀಲನೆಗೆ ಕಳುಹಿಸುತ್ತದೆ.',
    securityNote: 'Revision loop: Updated drafts always undergo Admin QA approval before preview update.',
    securityNoteKn: 'ಪ್ರತಿ ತಿದ್ದುಪಡಿಯೂ ಅಡ್ಮಿನ್ ಪರಿಶೀಲನೆಯ ನಂತರವೇ ಪ್ರಿವ್ಯೂಗೆ ಬರುತ್ತದೆ.',
  },
  {
    id: 'Approved',
    label: 'Approved',
    labelKn: 'ಅನುಮೋದಿಸಲಾಗಿದೆ',
    shortLabel: 'Approved',
    shortLabelKn: 'ಅನುಮೋದನೆ',
    icon: ThumbsUp,
    description: 'Customer approves preview direction. Order moves to final verification or balance settlement.',
    descriptionKn: 'ಗ್ರಾಹಕರು ಪ್ರಿವ್ಯೂ ಅನ್ನು ಒಪ್ಪಿಕೊಂಡಿದ್ದಾರೆ. ಅಂತಿಮ ಪಾವತಿ ಮತ್ತು ಬಿಡುಗಡೆ ಹಂತ.',
    securityNote: 'Customer signoff confirmed. Final settlement unlocks unwatermarked deliverables.',
    securityNoteKn: 'ಗ್ರಾಹಕರ ಒಪ್ಪಿಗೆ ದೃಢಪಟ್ಟಿದೆ. ಅಂತಿಮ ಪಾವತಿಯ ನಂತರ ಪೂರ್ಣ ಫೈಲ್‌ಗಳು ಲಭ್ಯವಾಗುತ್ತವೆ.',
  },
  {
    id: 'Payment Verified',
    label: 'Payment Verified',
    labelKn: 'ಪಾವತಿ ದೃಢಪಟ್ಟಿದೆ',
    shortLabel: 'Payment',
    shortLabelKn: 'ಪಾವತಿ',
    icon: CreditCard,
    description: 'Payment / UTR submission verified by Sandhya Enterprises Admin against bank records.',
    descriptionKn: 'ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಅಡ್ಮಿನ್ ಪಾವತಿ / UTR ವಿವರಗಳನ್ನು ದೃಢೀಕರಿಸಿದ್ದಾರೆ.',
    securityNote: 'Only Admin verifies payment settlement records.',
    securityNoteKn: 'ಪಾವತಿ ದೃಢೀಕರಣವನ್ನು ಅಡ್ಮಿನ್ ಮಾತ್ರ ನಿರ್ವಹಿಸುತ್ತಾರೆ.',
  },
  {
    id: 'Final Delivery',
    label: 'Service Completed',
    labelKn: 'ಸೇವೆ ಪೂರ್ಣಗೊಂಡಿದೆ',
    shortLabel: 'Completed',
    shortLabelKn: 'ಪೂರ್ಣ',
    icon: PackageCheck,
    description: 'Final files or service completion acknowledgement released inside Client Portal.',
    descriptionKn: 'ಅಂತಿಮ ಫೈಲ್‌ಗಳು ಮತ್ತು ಸೇವಾ ಪೂರ್ಣಗೊಳಿಸುವಿಕೆ ಪ್ರಮಾಣಪತ್ರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಲಭ್ಯವಿದೆ.',
    securityNote: 'Final deliverables, guidance notes, and receipts unlocked for download.',
    securityNoteKn: 'ಅಂತಿಮ ಫೈಲ್‌ಗಳು ಮತ್ತು ರಸೀದಿಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಬಹುದು.',
  },
];

export function getOrderWorkflowStage(order: Order): {
  currentStage: WorkflowTimelineStatus;
  stageIndex: number;
} {
  if (order.finalFilesReleased || (order.status === 'completed' && order.isBalancePaid)) {
    return { currentStage: 'Final Delivery', stageIndex: 7 };
  }

  if (
    order.isBalancePaid ||
    order.status === 'payment_verified' ||
    (order.paymentSubmission?.status === 'verified' && order.paymentSubmission.type === 'balance')
  ) {
    return { currentStage: 'Payment Verified', stageIndex: 6 };
  }

  if (
    order.status === 'pending_balance' ||
    order.status === 'approved' ||
    order.aiDrafts?.some((d) => d.customerApproved)
  ) {
    return { currentStage: 'Approved', stageIndex: 5 };
  }

  if (
    order.status === 'revision' ||
    order.status === 'revision_requested' ||
    (order.lastRevisionRequest && !order.previewUnlockedForCustomer)
  ) {
    return { currentStage: 'Revision', stageIndex: 4 };
  }

  if (
    order.status === 'preview_ready' ||
    order.status === 'preview_sent' ||
    order.previewUnlockedForCustomer
  ) {
    return { currentStage: 'Preview Sent', stageIndex: 3 };
  }

  if (
    order.status === 'admin_review' ||
    order.status === 'draft_ready_for_admin' ||
    (order.aiDrafts && order.aiDrafts.length > 0 && !order.previewUnlockedForCustomer)
  ) {
    return { currentStage: 'Admin Review', stageIndex: 2 };
  }

  if (order.status === 'ai_processing') {
    return { currentStage: 'AI Processing', stageIndex: 1 };
  }

  return { currentStage: 'Requirement Received', stageIndex: 0 };
}

interface ProjectTimelineProps {
  order: Order;
  className?: string;
  compact?: boolean;
}

export const ProjectTimeline: React.FC<ProjectTimelineProps> = ({
  order,
  className = '',
  compact = false,
}) => {
  const { lang, t } = useLanguage();
  const { stageIndex } = getOrderWorkflowStage(order);
  const activeMeta = WORKFLOW_STAGES[stageIndex];

  return (
    <div className={`p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm transition-all ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-100 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-600" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              {t('ಲೈವ್ ಪ್ರಾಜೆಕ್ಟ್ ಹಂತಗಳು · ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್', 'Live Project Workflow · Sandhya Enterprises Governance')}
            </span>
          </div>
          <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white mt-0.5 flex items-center gap-2">
            <span>
              {t(
                `ಹಂತ ${stageIndex + 1} / 8: ${activeMeta.labelKn}`,
                `Stage ${stageIndex + 1} of 8: ${activeMeta.label}`
              )}
            </span>
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
            {Math.round(((stageIndex + 1) / 8) * 100)}% {t('ಪೂರ್ಣಗೊಂಡಿದೆ', 'Completed')}
          </span>
          {order.previewUnlockedForCustomer && stageIndex < 7 && (
            <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 flex items-center gap-1">
              <Lock className="w-3 h-3" />
              <span>{t('ವಾಟರ್‌ಮಾರ್ಕ್ ಪ್ರಿವ್ಯೂ', 'Watermarked Preview')}</span>
            </span>
          )}
        </div>
      </div>

      <div className="py-6">
        {/* Desktop Stepper */}
        <div className="hidden md:block relative">
          <div className="absolute top-5 left-6 right-6 h-1 bg-slate-100 dark:bg-slate-800 rounded-full -z-0" />
          <div
            className="absolute top-5 left-6 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 rounded-full transition-all duration-700 -z-0"
            style={{ width: `${(stageIndex / (WORKFLOW_STAGES.length - 1)) * 92}%` }}
          />

          <div className="grid grid-cols-8 gap-1 relative z-10">
            {WORKFLOW_STAGES.map((st, idx) => {
              const isPassed = idx < stageIndex;
              const isCurrent = idx === stageIndex;
              const Icon = st.icon;

              return (
                <div key={st.id} className="flex flex-col items-center text-center group cursor-default">
                  <div
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                      isPassed
                        ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20 ring-4 ring-emerald-50 dark:ring-emerald-950/50'
                        : isCurrent
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 ring-4 ring-indigo-100 dark:ring-indigo-950 scale-105'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-400 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {isPassed ? <Check className="w-5 h-5 stroke-[2.5]" /> : <Icon className="w-4 h-4" />}
                  </div>

                  <div className="mt-2.5 space-y-0.5">
                    <span
                      className={`block text-[11px] font-bold leading-tight ${
                        isCurrent
                          ? 'text-indigo-600 dark:text-indigo-400 font-extrabold'
                          : isPassed
                          ? 'text-slate-800 dark:text-slate-200'
                          : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {lang === 'kn' ? st.shortLabelKn : st.shortLabel}
                    </span>
                    <span className="block text-[9px] font-mono text-slate-400 uppercase">
                      {isCurrent ? t('ಸಕ್ರಿಯ', 'Active') : isPassed ? t('ಮುಗಿದಿದೆ', 'Done') : `${t('ಹಂತ', 'Step')} ${idx + 1}`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Stepper */}
        <div className="md:hidden space-y-3">
          {WORKFLOW_STAGES.map((st, idx) => {
            const isPassed = idx < stageIndex;
            const isCurrent = idx === stageIndex;
            const Icon = st.icon;

            return (
              <div
                key={st.id}
                className={`p-3 rounded-2xl border transition-all flex items-start gap-3 ${
                  isCurrent
                    ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 shadow-sm'
                    : isPassed
                    ? 'border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/30 dark:bg-emerald-950/20'
                    : 'border-slate-100 dark:border-slate-800/80 bg-slate-50/40 dark:bg-slate-900/40 opacity-60'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 mt-0.5 text-xs ${
                    isPassed
                      ? 'bg-emerald-500 text-white'
                      : isCurrent
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-400'
                  }`}
                >
                  {isPassed ? <Check className="w-4 h-4" /> : <Icon className="w-3.5 h-3.5" />}
                </div>

                <div className="flex-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className={`font-bold ${isCurrent ? 'text-indigo-700 dark:text-indigo-300' : 'text-slate-900 dark:text-white'}`}>
                      {idx + 1}. {lang === 'kn' ? st.labelKn : st.label}
                    </span>
                    <span className="text-[10px] font-mono uppercase font-bold text-slate-400">
                      {isCurrent ? t('ಸಕ್ರಿಯ', 'Active') : isPassed ? t('ಪೂರ್ಣ', 'Completed') : t('ಮುಂದಿನದು', 'Upcoming')}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {lang === 'kn' ? st.descriptionKn : st.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {!compact && (
        <div className="mt-2 p-4 rounded-2xl bg-gradient-to-r from-indigo-50/70 via-purple-50/40 to-slate-50 dark:from-indigo-950/30 dark:via-purple-950/20 dark:to-slate-900 border border-indigo-100 dark:border-indigo-900/50 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-indigo-900 dark:text-indigo-200">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>
                {t('ಪ್ರಸ್ತುತ ಸ್ಥಿತಿ:', 'Current Status:')}{' '}
                {lang === 'kn' ? activeMeta.labelKn : activeMeta.label}
              </span>
            </span>
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              #{order.orderNumber}
            </span>
          </div>

          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            {lang === 'kn' ? activeMeta.descriptionKn : activeMeta.description}
          </p>

          <div className="pt-1.5 flex items-center gap-2 text-[11px] text-indigo-700 dark:text-indigo-300 font-semibold border-t border-indigo-100/80 dark:border-indigo-900/40">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
            <span>{lang === 'kn' ? activeMeta.securityNoteKn : activeMeta.securityNote}</span>
          </div>
        </div>
      )}
    </div>
  );
};
