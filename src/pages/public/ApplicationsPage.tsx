import React, { useState, useEffect } from 'react';
import {
  Globe,
  Layers,
  Image as ImageIcon,
  FileText,
  CreditCard,
  Share2,
  PenTool,
  Video,
  Briefcase,
  Calculator,
  ArrowRight,
  ShieldCheck,
  Clock,
  Lock,
  CheckCircle2,
  X,
  Upload,
  Paperclip,
  MessageSquare,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { BrandLogo } from '../../components/common/BrandLogo';
import { resolveAssetPath } from '../../utils/assets';
import {
  CYBER_POSTER_ASSETS,
  OFFICIAL_TAGLINE_KN,
  OFFICIAL_TAGLINE_EN,
  WHATSAPP_LINK,
} from '../../data/googlePostsData';

interface ApplicationsPageProps {
  initialService?: string;
  onNavigateToDashboard: () => void;
  onNavigateToPay: () => void;
  onOpenAuthModal?: (mode?: 'login' | 'register') => void;
}

interface ServiceBriefPreset {
  id: string;
  serviceId: string;
  title: string;
  tagline: string;
  priceLabel: string;
  basePrice: number;
  category: 'Design & Branding' | 'Web & Tech' | 'Content & Video' | 'Career & Business';
  icon: React.FC<{ className?: string }>;
  accentClass: string;
  fields: Array<{
    key: string;
    label: string;
    placeholder: string;
    type?: 'text' | 'textarea' | 'select';
    options?: string[];
  }>;
}

const ONLINE_SERVICE_OPTIONS = [
  'PAN Card Assistance',
  'Aadhaar Related Services',
  'Government Forms',
  'Certificate Applications',
  'Scholarship Applications',
  'Online Applications',
  'Document Services',
];

const DIGITAL_SERVICE_OPTIONS = [
  'Website Design',
  'Logo Design',
  'Poster & Banner Design',
  'Google Business Profile Setup',
  'Digital Support Services',
];

const SERVICE_BRIEF_PRESETS: ServiceBriefPreset[] = [
  {
    id: 'req-website',
    serviceId: 'landing-page',
    title: 'Website Design Brief',
    tagline: 'Responsive landing page & business site layouts built around your goals.',
    priceLabel: 'From ₹499',
    basePrice: 499,
    category: 'Web & Tech',
    icon: Globe,
    accentClass: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20',
    fields: [
      { key: 'brandName', label: 'Business / Website Name', placeholder: 'e.g. Sri Lakshmi Traders' },
      { key: 'industry', label: 'Business Category', placeholder: 'e.g. Retail Store, Healthcare, Consultancy' },
      { key: 'sections', label: 'Key Pages or Sections Required', placeholder: 'e.g. Home, Services, Contact, Google Reviews, WhatsApp Link', type: 'textarea' },
    ],
  },
  {
    id: 'req-logo',
    serviceId: 'logo-design',
    title: 'Logo Design Brief',
    tagline: 'Clean vector brand marks, monograms & business typography.',
    priceLabel: 'From ₹199',
    basePrice: 199,
    category: 'Design & Branding',
    icon: Layers,
    accentClass: 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20',
    fields: [
      { key: 'brandName', label: 'Brand / Business Name', placeholder: 'e.g. Kaveri Organics' },
      { key: 'style', label: 'Logo Style', placeholder: 'Select style', type: 'select', options: ['Minimalist Geometric', 'Modern Emblem', 'Bold Wordmark', 'Classic Seal'] },
      { key: 'colors', label: 'Color & Symbol Preferences', placeholder: 'e.g. Deep blue and gold, clean typography', type: 'textarea' },
    ],
  },
  {
    id: 'req-poster',
    serviceId: 'posters',
    title: 'Poster & Banner Brief',
    tagline: 'Promotional flyers, festival greetings & business announcement posters.',
    priceLabel: 'From ₹99',
    basePrice: 99,
    category: 'Design & Branding',
    icon: ImageIcon,
    accentClass: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    fields: [
      { key: 'headline', label: 'Main Headline / Announcement', placeholder: 'e.g. Grand Opening - Special Discounts' },
      { key: 'format', label: 'Format / Size', placeholder: 'Select format', type: 'select', options: ['WhatsApp / Instagram Square', 'WhatsApp Status Vertical', 'A4 Print Poster', 'Shop Banner'] },
      { key: 'details', label: 'Text, Dates & Phone Number', placeholder: 'Enter contact number, address, and details to display on the poster', type: 'textarea' },
    ],
  },
  {
    id: 'req-resume',
    serviceId: 'resume-design',
    title: 'Resume & Bio-Data Request',
    tagline: 'Clean, structured resumes formatted clearly for job applications.',
    priceLabel: 'From ₹199',
    basePrice: 199,
    category: 'Career & Business',
    icon: FileText,
    accentClass: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
    fields: [
      { key: 'targetRole', label: 'Target Job Role', placeholder: 'e.g. Office Administrator, Accounts Executive' },
      { key: 'experience', label: 'Experience Level', placeholder: 'e.g. Fresher / 3 Years' },
      { key: 'highlights', label: 'Education, Skills & Career Summary', placeholder: 'List your qualifications and work history', type: 'textarea' },
    ],
  },
  {
    id: 'req-business-card',
    serviceId: 'business-card',
    title: 'Visiting / Business Card Request',
    tagline: 'Double-sided print & WhatsApp-shareable digital visiting cards.',
    priceLabel: 'From ₹199',
    basePrice: 199,
    category: 'Design & Branding',
    icon: CreditCard,
    accentClass: 'text-violet-500 bg-violet-500/10 border-violet-500/20',
    fields: [
      { key: 'fullName', label: 'Name & Business Title', placeholder: 'e.g. Ramesh Kumar — Proprietor' },
      { key: 'contact', label: 'Phone, Email & Address', placeholder: 'Enter mobile number, email and shop address' },
      { key: 'theme', label: 'Preferred Colors & Notes', placeholder: 'e.g. Navy & gold theme with WhatsApp QR code', type: 'textarea' },
    ],
  },
  {
    id: 'req-social-post',
    serviceId: 'social-media-design',
    title: 'Social Media Graphics Brief',
    tagline: 'Consistent business posts for Instagram, Facebook & WhatsApp.',
    priceLabel: 'From ₹299',
    basePrice: 299,
    category: 'Design & Branding',
    icon: Share2,
    accentClass: 'text-pink-500 bg-pink-500/10 border-pink-500/20',
    fields: [
      { key: 'platform', label: 'Target Platform', placeholder: 'Select platform', type: 'select', options: ['Instagram & WhatsApp', 'Facebook Page', 'LinkedIn Business', 'Multi-Platform Pack'] },
      { key: 'topic', label: 'Service or Offer Topic', placeholder: 'e.g. New service launch or festival wishes' },
      { key: 'tone', label: 'Caption & Call-to-Action', placeholder: 'Share key text and contact details', type: 'textarea' },
    ],
  },
  {
    id: 'req-content-writer',
    serviceId: 'video-content-creation',
    title: 'Business Profile & Copy Request',
    tagline: 'Clear Kannada & English website copy, brochures & product descriptions.',
    priceLabel: 'From ₹299',
    basePrice: 299,
    category: 'Content & Video',
    icon: PenTool,
    accentClass: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    fields: [
      { key: 'contentType', label: 'Document / Copy Format', placeholder: 'Select type', type: 'select', options: ['Website Page Copy', 'Company Profile / Brochure', 'Product Descriptions', 'Official Business Letters'] },
      { key: 'keywords', label: 'Topic / Business Type', placeholder: 'e.g. Online services & local consulting' },
      { key: 'audience', label: 'Key Points to Include', placeholder: 'Describe what customers should know', type: 'textarea' },
    ],
  },
  {
    id: 'req-video-script',
    serviceId: 'video-content-creation',
    title: 'Promo Video & Reel Script',
    tagline: 'Structured voiceover scripts and slide scenes for promotional videos.',
    priceLabel: 'From ₹299',
    basePrice: 299,
    category: 'Content & Video',
    icon: Video,
    accentClass: 'text-rose-500 bg-rose-500/10 border-rose-500/20',
    fields: [
      { key: 'videoType', label: 'Video Duration & Type', placeholder: 'Select format', type: 'select', options: ['WhatsApp / Reel Short (30-60s)', 'Explainer Promo Video (90s)', 'Business Overview Video'] },
      { key: 'concept', label: 'Key Message', placeholder: 'e.g. Services overview and contact info' },
      { key: 'cta', label: 'Closing Contact Call-to-Action', placeholder: 'Include phone, WhatsApp, or website link', type: 'textarea' },
    ],
  },
  {
    id: 'req-google-profile',
    serviceId: 'custom-advanced',
    title: 'Google Business Profile Setup',
    tagline: 'Complete listing setup, categories, business description & service updates.',
    priceLabel: 'Custom Quote',
    basePrice: 0,
    category: 'Career & Business',
    icon: Briefcase,
    accentClass: 'text-teal-500 bg-teal-500/10 border-teal-500/20',
    fields: [
      { key: 'businessName', label: 'Official Shop / Business Name', placeholder: 'Enter exact business name' },
      { key: 'location', label: 'City / Area & Working Hours', placeholder: 'e.g. Karnataka · Mon–Sat 9 AM – 8 PM' },
      { key: 'details', label: 'Services & Verification Notes', placeholder: 'List main services, phone number, and website link', type: 'textarea' },
    ],
  },
  {
    id: 'req-quote-gen',
    serviceId: 'free-consultation',
    title: 'Free Project Consultation',
    tagline: 'Discuss your requirements and get a clear scope and estimated timeline.',
    priceLabel: 'Free Estimate (₹0)',
    basePrice: 0,
    category: 'Career & Business',
    icon: Calculator,
    accentClass: 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20',
    fields: [
      { key: 'projectScope', label: 'Service or Project Type', placeholder: 'e.g. Website + Google Profile + Posters bundle' },
      { key: 'timeline', label: 'Preferred Timeline', placeholder: 'e.g. This week / Within 2 weeks' },
      { key: 'details', label: 'Detailed Requirements', placeholder: 'Share your exact needs so our team can prepare an estimate', type: 'textarea' },
    ],
  },
];

const PRESET_KN_MAP: Record<string, { title: string; tagline: string; priceLabel: string; category: string }> = {
  'req-website': { title: 'ವೆಬ್‌ಸೈಟ್ ವಿನ್ಯಾಸ ವಿನಂತಿ', tagline: 'ನಿಮ್ಮ ವ್ಯಾಪಾರಕ್ಕೆ ತಕ್ಕಂತೆ ಮೊಬೈಲ್-ಸ್ನೇಹಿ ವೆಬ್‌ಸೈಟ್ ವಿನ್ಯಾಸ.', priceLabel: '₹499 ರಿಂದ', category: 'ವೆಬ್ ಮತ್ತು ತಂತ್ರಜ್ಞಾನ' },
  'req-logo': { title: 'ಲೋಗೋ ವಿನ್ಯಾಸ ವಿನಂತಿ', tagline: 'ಸ್ಪಷ್ಟ ವೆಕ್ಟರ್ ಲೋಗೋ, ಮೊನೊಗ್ರಾಮ್ ಮತ್ತು ಬ್ರ್ಯಾಂಡ್ ಗುರುತು.', priceLabel: '₹199 ರಿಂದ', category: 'ವಿನ್ಯಾಸ ಮತ್ತು ಬ್ರ್ಯಾಂಡಿಂಗ್' },
  'req-poster': { title: 'ಪೋಸ್ಟರ್ ಮತ್ತು ಬ್ಯಾನರ್ ವಿನಂತಿ', tagline: 'ಆಕರ್ಷಕ ಪ್ರಚಾರದ ಪೋಸ್ಟರ್‌ಗಳು, ಹಬ್ಬದ ಬ್ಯಾನರ್‌ಗಳು ಮತ್ತು ಫ್ಲೈಯರ್‌ಗಳು.', priceLabel: '₹99 ರಿಂದ', category: 'ವಿನ್ಯಾಸ ಮತ್ತು ಬ್ರ್ಯಾಂಡಿಂಗ್' },
  'req-resume': { title: 'ರೆಸ್ಯೂಮ್ ಮತ್ತು ಬಯೋಡೇಟಾ ವಿನಂತಿ', tagline: 'ಉದ್ಯೋಗ ಅರ್ಜಿಗಳಿಗೆ ಸ್ಪಷ್ಟ ಮತ್ತು ವೃತ್ತಿಪರ ರೆಸ್ಯೂಮ್ ವಿನ್ಯಾಸ.', priceLabel: '₹199 ರಿಂದ', category: 'ಉದ್ಯೋಗ ಮತ್ತು ವ್ಯಾಪಾರ' },
  'req-business-card': { title: 'ವಿಸಿಟಿಂಗ್ / ಬ್ಯುಸಿನೆಸ್ ಕಾರ್ಡ್ ವಿನಂತಿ', tagline: 'QR ಕೋಡ್ ಸಹಿತ ಪ್ರಿಂಟ್ ಮತ್ತು ಡಿಜಿಟಲ್ ವಿಸಿಟಿಂಗ್ ಕಾರ್ಡ್‌ಗಳು.', priceLabel: '₹199 ರಿಂದ', category: 'ವಿನ್ಯಾಸ ಮತ್ತು ಬ್ರ್ಯಾಂಡಿಂಗ್' },
  'req-social-post': { title: 'ಸೋಷಿಯಲ್ ಮೀಡಿಯಾ ಪೋಸ್ಟ್ ವಿನಂತಿ', tagline: 'Instagram, Facebook ಮತ್ತು WhatsApp ಗಾಗಿ ವ್ಯಾಪಾರ ಪೋಸ್ಟ್‌ಗಳು.', priceLabel: '₹299 ರಿಂದ', category: 'ವಿನ್ಯಾಸ ಮತ್ತು ಬ್ರ್ಯಾಂಡಿಂಗ್' },
  'req-content-writer': { title: 'ಕಂಟೆಂಟ್ ಮತ್ತು ಬರಹ ವಿನಂತಿ', tagline: 'ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ವೆಬ್‌ಸೈಟ್ ಬರಹ, ಬ್ರೋಷರ್ ಮತ್ತು ಪ್ರೊಫೈಲ್.', priceLabel: '₹299 ರಿಂದ', category: 'ಕಂಟೆಂಟ್ ಮತ್ತು ವಿಡಿಯೋ' },
  'req-video-script': { title: 'ಪ್ರೋಮೋ ವಿಡಿಯೋ ಮತ್ತು ರೀಲ್ ಸ್ಕ್ರಿಪ್ಟ್', tagline: 'ರೀಲ್ಸ್ ಮತ್ತು ಪ್ರಚಾರ ವಿಡಿಯೋಗಳಿಗಾಗಿ ಸ್ಪಷ್ಟ ಸ್ಕ್ರಿಪ್ಟ್ ತಯಾರಿ.', priceLabel: '₹299 ರಿಂದ', category: 'ಕಂಟೆಂಟ್ ಮತ್ತು ವಿಡಿಯೋ' },
  'req-google-profile': { title: 'ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಪ್ರೊಫೈಲ್ ಸೆಟಪ್', tagline: 'ಗೂಗಲ್ ನಕ್ಷೆ ಮತ್ತು ಹುಡುಕಾಟದಲ್ಲಿ ನಿಮ್ಮ ವ್ಯಾಪಾರದ ಪಟ್ಟಿ ಸೆಟಪ್.', priceLabel: 'ಕಸ್ಟಮ್ ದರ', category: 'ಉದ್ಯೋಗ ಮತ್ತು ವ್ಯಾಪಾರ' },
  'req-quote-gen': { title: 'ಉಚಿತ ಪ್ರಾಜೆಕ್ಟ್ ಸಮಾಲೋಚನೆ', tagline: 'ನಿಮ್ಮ ಅಗತ್ಯವನ್ನು ಹಂಚಿಕೊಂಡು ಸ್ಪಷ್ಟ ದರ ಮತ್ತು ಸಮಯ ಅಂದಾಜು ಪಡೆಯಿರಿ.', priceLabel: 'ಉಚಿತ (₹0)', category: 'ಉದ್ಯೋಗ ಮತ್ತು ವ್ಯಾಪಾರ' },
};

const CAT_KN_MAP: Record<string, string> = {
  All: 'ಎಲ್ಲಾ ಸೇವಾ ವಿಭಾಗಗಳು',
  'Web & Tech': 'ವೆಬ್ ಮತ್ತು ತಂತ್ರಜ್ಞಾನ',
  'Design & Branding': 'ವಿನ್ಯಾಸ ಮತ್ತು ಬ್ರ್ಯಾಂಡಿಂಗ್',
  'Content & Video': 'ಕಂಟೆಂಟ್ ಮತ್ತು ವಿಡಿಯೋ',
  'Career & Business': 'ಉದ್ಯೋಗ ಮತ್ತು ವ್ಯಾಪಾರ',
};

export const ApplicationsPage: React.FC<ApplicationsPageProps> = ({
  initialService,
  onNavigateToDashboard,
  onNavigateToPay,
  onOpenAuthModal,
}) => {
  const { createOrder, uploadOrderFile } = useData();
  const { user } = useAuth();
  const { lang, t } = useLanguage();

  // Main Service Request Form state (Prompt section 4: Name, Mobile Number, Email, Select Service, Message, Document Upload)
  const [reqName, setReqName] = useState(user?.name || '');
  const [reqPhone, setReqPhone] = useState(user?.phone || '');
  const [reqEmail, setReqEmail] = useState(user?.email || '');
  const [reqService, setReqService] = useState(initialService || 'PAN Card Assistance');
  const [reqMessage, setReqMessage] = useState('');
  const [attachedFile, setAttachedFile] = useState<{ name: string; size: string; type: string } | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [mainSubmitting, setMainSubmitting] = useState(false);
  const [mainSubmittedOrder, setMainSubmittedOrder] = useState<{
    orderNumber: string;
    serviceName: string;
    fileName?: string;
  } | null>(null);
  const [mainError, setMainError] = useState<string | null>(null);

  // Quick brief presets grid & modal state
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activePreset, setActivePreset] = useState<ServiceBriefPreset | null>(null);
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [customerName, setCustomerName] = useState(user?.name || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '+91 ');
  const [submitting, setSubmitting] = useState(false);
  const [createdResult, setCreatedResult] = useState<{ orderNumber: string; title: string } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (initialService) {
      setReqService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    if (user) {
      setReqName((prev) => prev || user.name || '');
      setReqPhone((prev) => prev || user.phone || '');
      setReqEmail((prev) => prev || user.email || '');
    }
  }, [user]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    const file = e.target.files?.[0];
    if (!file) {
      setAttachedFile(null);
      return;
    }
    const maxBytes = 5 * 1024 * 1024;
    if (file.size > maxBytes) {
      setFileError(
        t(
          'ಫೈಲ್ ಗಾತ್ರ 5MB ಗಿಂತ ಕಡಿಮೆ ಇರಬೇಕು.',
          'File size must be under 5 MB. Please upload a smaller PDF or image.'
        )
      );
      setAttachedFile(null);
      return;
    }
    const formattedSize =
      file.size >= 1024 * 1024
        ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
        : `${Math.max(1, Math.round(file.size / 1024))} KB`;

    setAttachedFile({
      name: file.name,
      size: formattedSize,
      type: file.type || 'application/octet-stream',
    });
  };

  const handleMainRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMainError(null);

    const digits = reqPhone.replace(/\D/g, '');
    if (digits.length < 10) {
      setMainError(
        t('ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ 10-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.', 'Please enter a valid 10-digit mobile number.')
      );
      return;
    }

    setMainSubmitting(true);
    try {
      const isOnline = ONLINE_SERVICE_OPTIONS.includes(reqService);
      const serviceSlugMap: Record<string, string> = {
        'Website Design': 'landing-page',
        'Logo Design': 'logo-design',
        'Poster & Banner Design': 'posters',
        'Google Business Profile Setup': 'custom-advanced',
        'Digital Support Services': 'custom-advanced',
        'Document Services': 'resume-design',
      };
      const serviceId = isOnline
        ? `cyber-${reqService.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
        : serviceSlugMap[reqService] || 'custom-advanced';

      const order = await createOrder({
        serviceId,
        serviceTitle: reqService,
        customerId: user?.id || 'user-demo-customer',
        customerName: reqName.trim(),
        customerEmail: reqEmail.trim(),
        customerPhone: reqPhone.trim(),
        totalAmount: 0,
        requirements: `[Service Request: ${reqService}]\nCustomer Message: ${reqMessage.trim()}${
          attachedFile ? `\nUploaded Document: ${attachedFile.name} (${attachedFile.size})` : ''
        }`,
        collectedAssets: {
          requestedService: reqService,
          attachedDocument: attachedFile?.name || 'None',
        },
      });

      if (attachedFile && order?.id) {
        await uploadOrderFile(order.id, {
          name: attachedFile.name,
          size: attachedFile.size,
          type: attachedFile.type,
          uploadedBy: 'customer',
        });
      }

      setMainSubmittedOrder({
        orderNumber: order.orderNumber,
        serviceName: reqService,
        fileName: attachedFile?.name,
      });
    } catch (err: any) {
      setMainError(err.message || t('ವಿನಂತಿ ಸಲ್ಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.', 'Unable to submit request. Please try again.'));
    } finally {
      setMainSubmitting(false);
    }
  };

  const categories = ['All', 'Web & Tech', 'Design & Branding', 'Content & Video', 'Career & Business'];

  const filteredPresets =
    selectedCategory === 'All'
      ? SERVICE_BRIEF_PRESETS
      : SERVICE_BRIEF_PRESETS.filter((preset) => preset.category === selectedCategory);

  const getPresetDisplay = (preset: ServiceBriefPreset) => {
    if (lang === 'en') return preset;
    const tr = PRESET_KN_MAP[preset.id];
    return tr ? { ...preset, title: tr.title, tagline: tr.tagline, priceLabel: tr.priceLabel, category: tr.category as any } : preset;
  };

  const openPresetModal = (preset: ServiceBriefPreset) => {
    setActivePreset(preset);
    setCreatedResult(null);
    setErrorMsg(null);
    const defaults: Record<string, string> = {};
    preset.fields.forEach((f) => {
      defaults[f.key] = f.type === 'select' && f.options?.length ? f.options[0] : '';
    });
    setFormValues(defaults);
    setCustomerName(user?.name || '');
    setCustomerEmail(user?.email || '');
    setCustomerPhone(user?.phone || '+91 ');
  };

  const handlePresetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePreset) return;
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const structuredBrief = activePreset.fields
        .map((f) => `${f.label}: ${formValues[f.key] || 'Standard default'}`)
        .join('\n');

      const order = await createOrder({
        serviceId: activePreset.serviceId,
        serviceTitle: activePreset.title,
        customerId: user?.id || 'user-demo-customer',
        customerName: customerName.trim() || 'Valued Client',
        customerEmail: customerEmail.trim() || 'customer@example.com',
        customerPhone: customerPhone.trim() || '+91 8073407706',
        totalAmount: activePreset.basePrice,
        requirements: `[Service Brief: ${activePreset.title}]\n${structuredBrief}`,
        collectedAssets: {
          presetUsed: activePreset.title,
          ...formValues,
        },
      });

      setCreatedResult({
        orderNumber: order.orderNumber,
        title: activePreset.title,
      });
    } catch (err: any) {
      setErrorMsg(err.message || 'Unable to submit request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <span className="text-indigo-600 dark:text-cyan-400 font-bold">Sandhya Enterprises</span>
          <span aria-hidden="true">·</span>
          <span>{t('ಸೇವಾ ವಿನಂತಿ ಪುಟ', 'Service Request Page')}</span>
          <span aria-hidden="true">·</span>
          <span>{t(OFFICIAL_TAGLINE_KN, OFFICIAL_TAGLINE_EN)}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight text-balance">
          {t('ಆನ್‌ಲೈನ್ ಸೇವಾ ವಿನಂತಿ ಸಲ್ಲಿಸಿ', 'Submit Your Service Request')}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          {t(
            'ನಿಮಗೆ ಬೇಕಾದ ಸೇವೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ, ನಿಮ್ಮ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ ಮತ್ತು ಅಗತ್ಯ ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ. ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ತಂಡವು ಶೀಘ್ರದಲ್ಲೇ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತದೆ.',
            'Fill out the request form below, choose an Online or Digital service, and upload any supporting documents securely.'
          )}
        </p>
      </div>

      {/* PRIMARY CUSTOMER SERVICE REQUEST FORM */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 shadow-sm">
          {mainSubmittedOrder ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div className="space-y-1.5">
                <div className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  {t(`ವಿನಂತಿ ಸಂಖ್ಯೆ #${mainSubmittedOrder.orderNumber}`, `Request #${mainSubmittedOrder.orderNumber} Confirmed`)}
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {t('ನಿಮ್ಮ ಸೇವಾ ವಿನಂತಿ ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಕೆಯಾಗಿದೆ!', 'Your Service Request Has Been Submitted')}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                  {t(
                    `ಸೇವೆ: ${mainSubmittedOrder.serviceName}. ನಮ್ಮ ತಂಡ ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಗ್ರಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಮತ್ತು ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಅಪ್‌ಡೇಟ್ ನೀಡುತ್ತದೆ.`,
                    `Service: ${mainSubmittedOrder.serviceName}. Our team will review your details and update your status in the Customer Dashboard and via WhatsApp.`
                  )}
                </p>
                {mainSubmittedOrder.fileName && (
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-cyan-400 pt-1">
                    <Paperclip className="w-3.5 h-3.5" />
                    <span>{t('ದಾಖಲೆ ಲಗತ್ತಿಸಲಾಗಿದೆ:', 'Attached Document:')} {mainSubmittedOrder.fileName}</span>
                  </div>
                )}
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onNavigateToDashboard}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
                >
                  {t('ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ', 'Track in Customer Dashboard')}
                </button>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{t('ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಚಾಟ್ ಮಾಡಿ', 'Chat on WhatsApp')}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMainSubmittedOrder(null);
                    setReqMessage('');
                    setAttachedFile(null);
                  }}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold cursor-pointer"
                >
                  {t('ಮತ್ತೊಂದು ವಿನಂತಿ ಸಲ್ಲಿಸಿ', 'Submit Another Request')}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleMainRequestSubmit} className="space-y-4 text-xs">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {t('ಗ್ರಾಹಕ ಸೇವಾ ವಿನಂತಿ ಫಾರ್ಮ್', 'Customer Service Request Form')}
                </h2>
                <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                  {t('ಎಲ್ಲಾ ಪ್ರಮುಖ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ ಸಲ್ಲಿಸಿ.', 'Complete the details below and attach required documents if available.')}
                </p>
              </div>

              {mainError && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 font-medium">
                  {mainError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    {t('ಹೆಸರು *', 'Name *')}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={t('ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು', 'Enter your full name')}
                    value={reqName}
                    onChange={(e) => setReqName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    {t('ಮೊಬೈಲ್ ಸಂಖ್ಯೆ *', 'Mobile Number *')}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 9XXXXXXXXX"
                    value={reqPhone}
                    onChange={(e) => setReqPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    {t('ಇಮೇಲ್ ವಿಳಾಸ *', 'Email *')}
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={reqEmail}
                    onChange={(e) => setReqEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    {t('ಸೇವೆ ಆಯ್ಕೆಮಾಡಿ *', 'Select Service *')}
                  </label>
                  <select
                    value={reqService}
                    onChange={(e) => setReqService(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                  >
                    <optgroup label={t('ಆನ್‌ಲೈನ್ ಸೇವೆಗಳು (Online Services)', 'Online Services')}>
                      {ONLINE_SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label={t('ಡಿಜಿಟಲ್ ಸೇವೆಗಳು (Digital Services)', 'Digital Services')}>
                      {DIGITAL_SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </optgroup>
                    <option value="Other Service Request">{t('ಇತರೆ ಸೇವಾ ವಿನಂತಿ', 'Other Service Request')}</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  {t('ಸಂದೇಶ / ವಿವರಗಳು *', 'Message *')}
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder={t(
                    'ನಿಮಗೆ ಯಾವ ಸೇವೆ ಬೇಕು, ಅಗತ್ಯ ವಿವರಗಳು ಮತ್ತು ಸಮಯದ ಬಗ್ಗೆ ತಿಳಿಸಿ...',
                    'Describe what service you need, preferred language/design details, or questions...'
                  )}
                  value={reqMessage}
                  onChange={(e) => setReqMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                />
              </div>

              {/* Document Upload */}
              <div className="space-y-1.5">
                <label className="block font-semibold text-slate-700 dark:text-slate-300">
                  {t('ದಾಖಲೆ ಅಪ್‌ಲೋಡ್ (ಐಚ್ಛಿಕ - PDF, JPG, PNG, DOC)', 'Document Upload (Optional - PDF, JPG, PNG, DOC up to 5 MB)')}
                </label>
                <div className="flex flex-wrap items-center gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-dashed border-slate-300 dark:border-slate-700">
                  <label className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white font-bold inline-flex items-center gap-1.5 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700">
                    <Upload className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{t('ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ', 'Choose Document')}</span>
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                  {attachedFile ? (
                    <div className="flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                      <Paperclip className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate max-w-[220px]">{attachedFile.name}</span>
                      <span className="text-slate-400 font-mono">({attachedFile.size})</span>
                      <button
                        type="button"
                        onClick={() => setAttachedFile(null)}
                        className="p-1 text-slate-400 hover:text-rose-500 cursor-pointer"
                        aria-label="Remove file"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {t('ಯಾವುದೇ ದಾಖಲೆ ಆಯ್ಕೆಯಾಗಿಲ್ಲ (ನಂತರ ಪೋರ್ಟಲ್‌ನಲ್ಲೂ ಅಪ್‌ಲೋಡ್ ಮಾಡಬಹುದು)', 'No file chosen (you can also upload later in dashboard)')}
                    </span>
                  )}
                </div>
                {fileError && <p className="text-[11px] text-rose-500 font-semibold">{fileError}</p>}
              </div>

              <button
                type="submit"
                disabled={mainSubmitting}
                className="w-full py-3.5 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {mainSubmitting ? (
                  <>
                    <Clock className="w-4 h-4 animate-spin" />
                    <span>{t('ವಿನಂತಿ ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...', 'Submitting Service Request...')}</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>{t('ಸೇವಾ ವಿನಂತಿ ಸಲ್ಲಿಸಿ', 'Submit Service Request')}</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Right Side: Scoped Cyber Services Poster Gallery */}
        <div className="lg:col-span-5 space-y-5">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
              <BrandLogo variant="cyber" size="md" />
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಆನ್‌ಲೈನ್ ಸೇವೆಗಳು', 'Online & Cyber Services Guide')}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t('ಆಯ್ಕೆ ಮಾಡಲು ಪೋಸ್ಟರ್ ಕ್ಲಿಕ್ ಮಾಡಿ', 'Click any poster to pre-select service')}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {CYBER_POSTER_ASSETS.map((poster) => (
                <button
                  key={poster.id}
                  type="button"
                  onClick={() => setReqService(poster.serviceTarget)}
                  className="w-full p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500/60 flex items-center gap-3 text-left cursor-pointer transition-colors"
                >
                  <img
                    src={resolveAssetPath(poster.image)}
                    alt={poster.title}
                    className="w-16 h-16 rounded-xl object-cover shrink-0 border border-slate-200 dark:border-slate-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {t(poster.titleKn, poster.title)}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5">
                      {t(poster.subtitleKn, poster.subtitle)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STRUCTURED DIGITAL SERVICE REQUEST TEMPLATES */}
      <section className="space-y-6 pt-4">
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {t('ಡಿಜಿಟಲ್ ಪ್ರಾಜೆಕ್ಟ್ ವಿನಂತಿ ಟೆಂಪ್ಲೇಟ್‌ಗಳು', 'Structured Digital Project Request Forms')}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t(
              'ವೆಬ್‌ಸೈಟ್, ಲೋಗೋ, ಪೋಸ್ಟರ್, ರೆಸ್ಯೂಮ್ ಮತ್ತು ಗೂಗಲ್ ಪ್ರೊಫೈಲ್‌ಗಾಗಿ ನಿರ್ದಿಷ್ಟ ವಿವರಗಳನ್ನು ಸಲ್ಲಿಸಿ.',
              'Choose a specific project brief form below for Website, Logo, Poster, Resume, or Google Business Profile requests.'
            )}
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                  : 'bg-white dark:bg-[#0c1222] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              {lang === 'kn' ? CAT_KN_MAP[cat] || cat : cat}
            </button>
          ))}
        </div>

        {/* 10 Request Forms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPresets.map((preset, index) => {
            const IconComponent = preset.icon;
            const displayPreset = getPresetDisplay(preset);
            return (
              <div
                key={preset.id}
                onClick={() => openPresetModal(preset)}
                className="group p-6 rounded-3xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 hover:border-indigo-500/60 dark:hover:border-cyan-500/50 transition-all cursor-pointer flex flex-col justify-between space-y-6 shadow-sm"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${preset.accentClass}`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                      {String(index + 1).padStart(2, '0')} · {user ? displayPreset.priceLabel : t('ಲಾಗಿನ್ ನಂತರ ದರ', 'Login for Rate')}
                    </span>
                  </div>

                  <div>
                    <div className="text-[11px] font-medium text-slate-400 mb-1">
                      {displayPreset.category}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-400 transition-colors">
                      {displayPreset.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                      {displayPreset.tagline}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-500 dark:text-slate-400">{t('ತಜ್ಞರ ಪರಿಶೀಲಿತ ಸೇವೆ', 'Sandhya Enterprises Reviewed')}</span>
                  <span className="text-indigo-600 dark:text-cyan-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>{t('ಫಾರ್ಮ್ ತೆರೆಯಿರಿ', 'Open Form')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Preset Brief Intake Modal */}
      {activePreset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="relative w-full max-w-xl bg-white dark:bg-[#0c1222] border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-6">
            <button
              onClick={() => setActivePreset(null)}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-start gap-3 pr-8">
              <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${activePreset.accentClass}`}>
                <activePreset.icon className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {getPresetDisplay(activePreset).title}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {user ? (
                    <span>{getPresetDisplay(activePreset).priceLabel} · </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setActivePreset(null);
                        onOpenAuthModal?.('login');
                      }}
                      className="text-indigo-600 dark:text-cyan-400 font-semibold hover:underline mr-1 cursor-pointer"
                    >
                      <Lock className="w-3 h-3 inline mr-1" />
                      {t('ದರ ನೋಡಲು ಲಾಗಿನ್ ಮಾಡಿ ·', 'Sign in to view rate ·')}
                    </button>
                  )}
                  {t('ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ತಂಡದಿಂದ ಪರಿಶೀಲಿತ', 'Prepared and reviewed by Sandhya Enterprises')}
                </p>
              </div>
            </div>

            {createdResult ? (
              <div className="p-6 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/60 text-center space-y-4">
                <div className="w-12 h-12 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    {t(`ಆರ್ಡರ್ #${createdResult.orderNumber} ರಚಿಸಲಾಗಿದೆ`, `Order #${createdResult.orderNumber} Created`)}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {t('ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ತಂಡಕ್ಕೆ ಕಳುಹಿಸಲಾಗಿದೆ', 'Request Sent to Sandhya Enterprises Team')}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    onClick={() => {
                      setActivePreset(null);
                      onNavigateToDashboard();
                    }}
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow cursor-pointer"
                  >
                    {t('ಗ್ರಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ', 'Track in Customer Dashboard')}
                  </button>
                  {activePreset.basePrice > 0 && user && (
                    <button
                      onClick={() => {
                        setActivePreset(null);
                        onNavigateToPay();
                      }}
                      className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow cursor-pointer"
                    >
                      {t('UPI ಮೂಲಕ ಮುಂಗಡ ಪಾವತಿಸಿ', 'Pay Advance via UPI')}
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <form onSubmit={handlePresetSubmit} className="space-y-4 text-xs">
                {errorMsg && (
                  <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300">
                    {errorMsg}
                  </div>
                )}

                {activePreset.fields.map((field) => (
                  <div key={field.key}>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      {field.label}
                    </label>
                    {field.type === 'textarea' ? (
                      <textarea
                        required
                        rows={3}
                        placeholder={field.placeholder}
                        value={formValues[field.key] || ''}
                        onChange={(e) => setFormValues({ ...formValues, [field.key]: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                      />
                    ) : field.type === 'select' ? (
                      <select
                        value={formValues[field.key] || ''}
                        onChange={(e) => setFormValues({ ...formValues, [field.key]: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                      >
                        {field.options?.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type="text"
                        required
                        placeholder={field.placeholder}
                        value={formValues[field.key] || ''}
                        onChange={(e) => setFormValues({ ...formValues, [field.key]: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                      />
                    )}
                  </div>
                ))}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t('ನಿಮ್ಮ ಹೆಸರು *', 'Your Name *')}
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t('ಇಮೇಲ್ *', 'Email *')}
                    </label>
                    <input
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      {t('ಫೋನ್ / ವಾಟ್ಸಾಪ್ *', 'Phone / WhatsApp *')}
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-mono"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <Clock className="w-4 h-4 animate-spin" />
                        <span>{t('ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ...', 'Submitting Brief...')}</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" />
                        <span>{t('ವಿವರ ಸಲ್ಲಿಸಿ', 'Submit Project Brief')}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
