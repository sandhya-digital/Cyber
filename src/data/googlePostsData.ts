import {
  POSTER_ALL_CYBER_URL,
  POSTER_PASSPORT_URL,
  POSTER_SCHOLARSHIP_URL,
  HERO_DIGITAL_URL,
} from '../utils/assets';

export type GoogleBusinessPostCategory =
  | 'latest_updates'
  | 'new_services'
  | 'customer_info'
  | 'special_offers';

export interface GoogleBusinessPost {
  id: string;
  category: GoogleBusinessPostCategory;
  image: string;
  title: string;
  titleKn: string;
  description: string;
  descriptionKn: string;
  date: string;
  buttonLabel: string;
  buttonLabelKn: string;
  buttonLink: string; // Supports internal route prefixes like 'tab:applications', 'tab:services', 'tab:contact', or external URLs
}

export interface CyberPosterAsset {
  id: string;
  image: string;
  title: string;
  titleKn: string;
  subtitle: string;
  subtitleKn: string;
  serviceTarget: string;
}

export const GOOGLE_REVIEW_LINK = 'https://share.google/VupX9dac9wkStvDRN';
export const GOOGLE_BUSINESS_PROFILE_LINK = 'https://share.google/Agmw0sBjsbBI8dZ41';
export const OFFICIAL_EMAIL = 'sandhyaenterprises.gas@yahoo.com';
export const OFFICIAL_PHONE = '+91 8073407706';
export const WHATSAPP_LINK =
  'https://wa.me/918073407706?text=Namaste%20Sandhya%20Enterprises%2C%20I%20would%20like%20assistance%20with%20your%20online%20services.';
export const OFFICIAL_GSTIN = '29CJXPR4809J1Z6';
export const OFFICIAL_TAGLINE_KN = 'ನಿಮ್ಮ ಎಲ್ಲಾ ಆನ್‌ಲೈನ್ ಸೇವೆಗಳಿಗೆ ನಂಬಿಕೆಯ ಸ್ಥಳ';
export const OFFICIAL_TAGLINE_EN = 'A Trusted Place for All Your Online Services';

export const CYBER_POSTER_ASSETS: CyberPosterAsset[] = [
  {
    id: 'poster-all-cyber',
    image: POSTER_ALL_CYBER_URL,
    title: 'All Online Cyber Services',
    titleKn: 'ಎಲ್ಲಾ ಆನ್‌ಲೈನ್ ಸೈಬರ್ ಸೇವೆಗಳು',
    subtitle: 'Aadhaar, PAN, Voter ID, Ration Card, Caste & Income Certificate, Passport, Scholarships & Exam Forms.',
    subtitleKn: 'ಆಧಾರ್, ಪ್ಯಾನ್, ವೋಟರ್ ಐಡಿ, ರೇಷನ್ ಕಾರ್ಡ್, ಜಾತಿ-ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ, ಪಾಸ್‌ಪೋರ್ಟ್ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ ಸಹಾಯ.',
    serviceTarget: 'PAN Card Assistance',
  },
  {
    id: 'poster-passport-id',
    image: POSTER_PASSPORT_URL,
    title: 'Passport & Document Assistance',
    titleKn: 'ಪಾಸ್‌ಪೋರ್ಟ್ ಮತ್ತು ದಾಖಲೆ ಸಹಾಯ',
    subtitle: 'Complete online application filing & document formatting guidance without visiting in person.',
    subtitleKn: 'ಮನೆಯಿಂದಲೇ ಸಂಪೂರ್ಣ ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಲ್ಲಿಕೆ ಮತ್ತು ದಾಖಲೆ ಮಾರ್ಗದರ್ಶನ ಸೇವೆ.',
    serviceTarget: 'Document Services',
  },
  {
    id: 'poster-exam-scholarship',
    image: POSTER_SCHOLARSHIP_URL,
    title: 'Scholarship & Exam Online Applications',
    titleKn: 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಪರೀಕ್ಷಾ ಆನ್‌ಲೈನ್ ಅರ್ಜಿಗಳು',
    subtitle: 'Accurate form filling assistance for state/central scholarships, college admissions & exam registrations.',
    subtitleKn: 'ವಿದ್ಯಾರ್ಥಿವೇತನ, ಕಾಲೇಜು ಪ್ರವೇಶ ಮತ್ತು ಪರೀಕ್ಷಾ ಅರ್ಜಿಗಳ ನಿಖರ ಆನ್‌ಲೈನ್ ಸೇವೆ.',
    serviceTarget: 'Scholarship Applications',
  },
];

// Add new Google Business Promotion posts directly here or via the Admin Dashboard > Google Posts tab
export const INITIAL_GOOGLE_BUSINESS_POSTS: GoogleBusinessPost[] = [
  {
    id: 'gbp-update-1',
    category: 'latest_updates',
    image: POSTER_ALL_CYBER_URL,
    title: 'Fast Online Services & Document Support Now Open',
    titleKn: 'ವೇಗದ ಆನ್‌ಲೈನ್ ಸೇವೆಗಳು ಮತ್ತು ದಾಖಲೆ ಸಹಾಯ ಈಗ ಲಭ್ಯ',
    description:
      'Submit your requirements online for PAN Card Assistance, Aadhaar updates guidance, certificates, scholarships, and document formatting directly from home.',
    descriptionKn:
      'ಪ್ಯಾನ್ ಕಾರ್ಡ್ ಸಹಾಯ, ಆಧಾರ್ ಸೇವೆಗಳು, ಪ್ರಮಾಣಪತ್ರಗಳು, ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ದಾಖಲೆ ಸಿದ್ಧತೆಗಾಗಿ ಮನೆಯಿಂದಲೇ ಆನ್‌ಲೈನ್ ಮೂಲಕ ವಿನಂತಿ ಸಲ್ಲಿಸಿ.',
    date: '2026-12-01',
    buttonLabel: 'Apply Now',
    buttonLabelKn: 'ಈಗಲೇ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
    buttonLink: 'tab:applications',
  },
  {
    id: 'gbp-service-1',
    category: 'new_services',
    image: HERO_DIGITAL_URL,
    title: 'Google Business Profile Setup & Digital Branding',
    titleKn: 'ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಪ್ರೊಫೈಲ್ ಸೆಟಪ್ ಮತ್ತು ಡಿಜಿಟಲ್ ಬ್ರ್ಯಾಂಡಿಂಗ್',
    description:
      'Grow your local visibility with custom Website Design, Logo Design, Promotional Posters & Banners, and Google Business Profile Setup by Sandhya Enterprises.',
    descriptionKn:
      'ವೆಬ್‌ಸೈಟ್ ವಿನ್ಯಾಸ, ಲೋಗೋ ವಿನ್ಯಾಸ, ಪೋಸ್ಟರ್ ಮತ್ತು ಬ್ಯಾನರ್ ಹಾಗೂ ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಪ್ರೊಫೈಲ್ ಸೆಟಪ್ ಮೂಲಕ ನಿಮ್ಮ ವ್ಯಾಪಾರವನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ವಿಸ್ತರಿಸಿ.',
    date: '2026-11-28',
    buttonLabel: 'Explore Digital Services',
    buttonLabelKn: 'ಡಿಜಿಟಲ್ ಸೇವೆಗಳನ್ನು ನೋಡಿ',
    buttonLink: 'tab:services',
  },
  {
    id: 'gbp-info-1',
    category: 'customer_info',
    image: POSTER_PASSPORT_URL,
    title: 'Transparent Process & Direct Customer Support',
    titleKn: 'ಪಾರದರ್ಶಕ ಸೇವಾ ವಿಧಾನ ಮತ್ತು ನೇರ ಗ್ರಾಹಕ ಬೆಂಬಲ',
    description:
      'Track your submitted requests inside the Customer Portal, upload required documents securely, and receive verified GST invoices under Sandhya Enterprises.',
    descriptionKn:
      'ನಿಮ್ಮ ಸೇವಾ ವಿನಂತಿಗಳನ್ನು ಗ್ರಾಹಕ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ, ದಾಖಲೆಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ಅಧಿಕೃತ GST ಇನ್‌ವಾಯ್ಸ್ ಪಡೆಯಿರಿ.',
    date: '2026-11-24',
    buttonLabel: 'Contact on WhatsApp',
    buttonLabelKn: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸಂಪರ್ಕಿಸಿ',
    buttonLink: WHATSAPP_LINK,
  },
  {
    id: 'gbp-offer-1',
    category: 'special_offers',
    image: POSTER_SCHOLARSHIP_URL,
    title: 'Student Scholarship & College Application Assistance',
    titleKn: 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಕಾಲೇಜು ಅರ್ಜಿ ಸೇವಾ ಸೌಲಭ್ಯ',
    description:
      'Dedicated document checklist review, PDF/photo resizing, and timely online application assistance for students and families across Karnataka.',
    descriptionKn:
      'ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಅಗತ್ಯ ದಾಖಲೆ ಪರಿಶೀಲನೆ, ಫೋಟೋ/PDF ಸಿದ್ಧತೆ ಮತ್ತು ಸಮಯೋಚಿತ ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಲ್ಲಿಕೆ ಸಹಾಯ.',
    date: '2026-11-20',
    buttonLabel: 'Request Assistance',
    buttonLabelKn: 'ಸೇವೆ ವಿನಂತಿಸಿ',
    buttonLink: 'tab:applications',
  },
];

export const GOOGLE_POST_CATEGORY_LABELS: Record<
  GoogleBusinessPostCategory,
  { en: string; kn: string }
> = {
  latest_updates: { en: 'Latest Updates', kn: 'ಇತ್ತೀಚಿನ ಅಪ್‌ಡೇಟ್‌ಗಳು' },
  new_services: { en: 'New Services', kn: 'ಹೊಸ ಸೇವೆಗಳು' },
  customer_info: { en: 'Customer Information', kn: 'ಗ್ರಾಹಕರ ಮಾಹಿತಿ' },
  special_offers: { en: 'Special Offers', kn: 'ವಿಶೇಷ ಆಫರ್‌ಗಳು' },
};
