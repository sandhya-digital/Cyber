import { Service, PortfolioItem, BlogPost, FAQItem } from '../types';
import {
  PORTFOLIO_SAAS_URL,
  PORTFOLIO_BRAND_URL,
  HERO_DIGITAL_URL,
  POSTER_ALL_CYBER_URL,
} from '../utils/assets';

export const SERVICES_LIST: Service[] = [
  {
    id: 'free-consultation',
    title: 'Free Strategy Consultation',
    slug: 'free-strategy-consultation',
    category: 'consulting',
    shortDescription: '1-on-1 strategy call to scope your digital needs, web solutions, and business growth plan.',
    description: 'Get clarity before spending a rupee. Speak with our senior digital solutions strategist to map out your website architecture, branding vision, or online business workflow.',
    features: ['30-Min Strategy Call', 'Project Feasibility Check', 'Digital Tool Recommendations', 'Custom Cost Roadmap', 'Zero Obligation'],
    deliverables: ['Custom Project Scope Document', 'Architecture & Cost Estimate PDF'],
    basePrice: 0,
    advancePercentage: 0,
    turnaroundDays: 1,
    popular: true,
    iconName: 'HelpCircle'
  },
  {
    id: 'posters',
    title: 'Digital Promotional Poster',
    slug: 'digital-promotional-poster',
    category: 'design',
    shortDescription: 'Eye-catching posters and flyers for promotions, sales, events, and festival offers.',
    description: 'Ultra-affordable, high-converting digital posters tailored for your store, festival offers, product launches, and announcements. Fast 24-hour turnaround.',
    features: ['High-Impact Visual Design', 'Optimized for Print & WhatsApp', 'Brand Colors & Typography', 'Fast 24h Delivery', 'Full Commercial Rights'],
    deliverables: ['High-Resolution 300DPI Print PDF', 'Web-Ready 1080x1080 & 1080x1920 PNG/JPG'],
    basePrice: 99,
    advancePercentage: 50,
    turnaroundDays: 1,
    popular: true,
    iconName: 'Image'
  },
  {
    id: 'logo-design',
    title: 'Logo Design & Brand Identity',
    slug: 'logo-design-brand-identity',
    category: 'design',
    shortDescription: 'Creative vector logo designs crafted with modern typography and visual precision.',
    description: 'Distinctive brand identity systems that establish instant credibility. Custom vector logomark delivered with transparent backgrounds and vector master files.',
    features: ['Multiple Logo Concepts', 'Clean Vector Geometry', 'Transparent Background PNGs', 'Favicon & Social Media Icons', 'Full Commercial Ownership'],
    deliverables: ['Scalable Vector SVG, EPS & High-Res PNG', 'Color Palette & Typography Presets', 'Source Design Files'],
    basePrice: 199,
    advancePercentage: 50,
    turnaroundDays: 2,
    popular: true,
    iconName: 'Sparkles'
  },
  {
    id: 'resume-design',
    title: 'ATS-Friendly Resume & CV',
    slug: 'ats-resume-cv-design',
    category: 'document',
    shortDescription: 'Modern, ATS-compliant resumes formatted for recruiters, tech roles, and executives.',
    description: 'Engineered to pass automated Applicant Tracking Systems (ATS) while impressing hiring managers. Modern typography hierarchy, clean column layouts, and keyword structure.',
    features: ['100% ATS Parser Compliant', 'Executive Modern Layouts', 'Editable Word & Vector PDF', 'LinkedIn Optimization Tips', 'Quick Turnaround'],
    deliverables: ['Editable Word (.docx) Master', 'High-Res Print-Ready PDF', 'ATS Compatibility Scorecard'],
    basePrice: 199,
    advancePercentage: 50,
    turnaroundDays: 1,
    popular: true,
    iconName: 'FileCheck'
  },
  {
    id: 'business-card',
    title: 'Business Card Design',
    slug: 'business-card-design',
    category: 'design',
    shortDescription: 'Modern double-sided digital and print-ready business cards with QR codes.',
    description: 'Make an unforgettable first impression. Elegant double-sided business card layout with custom QR code linking directly to your website, WhatsApp, or vCard.',
    features: ['Double-Sided Design', 'Dynamic QR Code Integration', 'Standard 3.5" x 2" Print-Ready with Bleeds', 'Digital NFC-Ready Card Asset'],
    deliverables: ['Print-Ready CMYK 300 DPI PDF', 'Digital vCard PNG Asset', 'Vector Source Files'],
    basePrice: 199,
    advancePercentage: 50,
    turnaroundDays: 1,
    popular: false,
    iconName: 'Briefcase'
  },
  {
    id: 'social-media-design',
    title: 'Social Media Design Package',
    slug: 'social-media-design-package',
    category: 'design',
    shortDescription: 'Creative posts, story templates, and banners for Instagram, Facebook, and LinkedIn.',
    description: 'Elevate your online presence with stunning social creatives. Designed for maximum engagement, brand cohesion, and mobile feed visibility.',
    features: ['Feed Post & Story Layouts', 'Brand Color & Typography Harmony', 'Engagement-Driven Call to Actions', 'Ready-to-Publish Formats'],
    deliverables: ['1080x1080 Square Feed Creatives', '1080x1920 Story/Reels Covers', 'High-Res PNG & JPG Assets'],
    basePrice: 299,
    advancePercentage: 50,
    turnaroundDays: 2,
    popular: true,
    iconName: 'Layers'
  },
  {
    id: 'landing-page',
    title: 'Landing Page Website',
    slug: 'landing-page-website',
    category: 'development',
    shortDescription: 'High-speed, conversion-focused single page landing website with WhatsApp integration.',
    description: 'The ultimate launchpad for Indian small businesses, freelancers, and retail stores. Blazing fast, fully responsive across phones and tablets, with lead capture form and instant WhatsApp button.',
    features: ['Responsive Single Page Layout', 'Instant WhatsApp Click-to-Chat', 'Lead Generation Contact Form', 'Mobile-First Viewport Tuning', 'Free Deployment Assistance'],
    deliverables: ['Live Deployed Web Page', 'Clean Production Source Code', 'Domain Connecting Guide'],
    basePrice: 499,
    advancePercentage: 50,
    turnaroundDays: 3,
    popular: true,
    iconName: 'Globe'
  },
  {
    id: 'one-page-business',
    title: 'One Page Business Website',
    slug: 'one-page-business-website',
    category: 'development',
    shortDescription: 'Complete single-page business website with services, about, gallery, and contact map.',
    description: 'Everything your business needs on one sleek, high-performing page. Includes interactive navigation, services cards, image gallery or portfolio, testimonials, and Google Maps pin embed.',
    features: ['Complete Business Overview', 'Interactive Navigation Sections', 'Services & Pricing Showcase', 'Customer Testimonials Block', 'Google Maps Location Embed', 'WhatsApp & Phone CTAs'],
    deliverables: ['Full Web Platform Deployment', 'Complete Source Repository', 'Setup & Maintenance Guide'],
    basePrice: 999,
    advancePercentage: 50,
    turnaroundDays: 4,
    popular: true,
    iconName: 'Sparkles'
  },
  {
    id: 'video-content-creation',
    title: 'Video & Content Creation',
    slug: 'video-content-creation',
    category: 'marketing',
    shortDescription: 'Promotional video scripts, reels editing blueprints, ad copywriting & blog content.',
    description: 'High-retention promotional scripts, Instagram Reels/YouTube Shorts concepts, and persuasive brand copywriting tailored for your business growth.',
    features: ['Engaging Reels & Promo Scripts', 'SEO Blog & Sales Copy', 'Storyboard & Visual Cues', 'Creative Team + Human Reviewed', 'Ready-to-Publish Formats'],
    deliverables: ['Complete Script & Scene Blueprint', 'Caption & Hashtag Pack', 'Commercial Copy Rights'],
    basePrice: 299,
    advancePercentage: 50,
    turnaroundDays: 2,
    popular: true,
    iconName: 'Video'
  },
  {
    id: 'custom-advanced',
    title: 'Advanced Custom Project (Custom Quote)',
    slug: 'advanced-custom-project',
    category: 'ai',
    shortDescription: 'Multi-page web platforms, custom business workflows, mobile apps & enterprise software.',
    description: 'Tailored end-to-end engineering for complex digital systems. Full-stack React/Next.js platforms, custom business workflow integrations, dashboards, and specialized databases.',
    features: ['Custom Full-Stack Architecture', 'Multi-Page Dynamic Interfaces', 'Business Workflow Automation', 'Payment Gateway Integration', 'Dedicated Sprint Lead & Priority SLA'],
    deliverables: ['Enterprise Source Code Repo', 'Cloud Hosting Architecture', 'Technical Documentation & Handover'],
    basePrice: 0,
    advancePercentage: 50,
    turnaroundDays: 14,
    popular: false,
    iconName: 'Bot'
  }
];

export const PORTFOLIO_LIST: PortfolioItem[] = [
  {
    id: 'port-1',
    title: 'Aura Retail - One Page Business Website',
    client: 'Aura Lifestyle & Fashion',
    category: 'Website Development',
    description: 'Modern mobile-first storefront website with direct WhatsApp inquiry integration, service overview, and Google Maps link. Prepared and reviewed by Sandhya Enterprises.',
    metrics: 'Responsive Mobile UI · Direct WhatsApp Inquiry Integration',
    image: PORTFOLIO_SAAS_URL,
    deliverables: ['Responsive Business Site', 'WhatsApp Order Integration', 'Google Maps Embed', 'Source Code Package'],
  },
  {
    id: 'port-2',
    title: 'Vanguard Tech - Minimalist Vector Identity',
    client: 'Vanguard Digital Labs',
    category: 'Branding & Logo Design',
    description: 'Precision vector geometric brand identity crafted with clean typography, high-contrast palettes, and multi-format exports.',
    metrics: 'Scalable Vector SVG & EPS · Web & Print Ready',
    image: PORTFOLIO_BRAND_URL,
    deliverables: ['Primary Vector SVG', 'High-Res PNG Pack', 'Brand Color Palette', 'Commercial Ownership'],
  },
  {
    id: 'port-3',
    title: 'QuickBite - Promotional Creative Pack',
    client: 'QuickBite Foods',
    category: 'Poster & Social Media',
    description: 'Vibrant promotional offer poster and social banner layout formatted specifically for WhatsApp status and Instagram feed announcements.',
    metrics: 'Print-Ready 300 DPI PDF · Social Media Aspect Ratios',
    image: HERO_DIGITAL_URL,
    deliverables: ['1080x1080 Instagram Post', '1080x1920 WhatsApp Story', '300 DPI Print PDF', 'Editable Master Layout'],
  },
  {
    id: 'port-4',
    title: 'Online Digital Services & Document Support Kit',
    client: 'Student & Citizen Assistance Desk',
    category: 'Creative & Content Services',
    description: 'Structured document preparation, PDF formatting, scholarship guidance, and resume layout formatting reviewed personally by Sandhya Enterprises.',
    metrics: 'Checklist-Verified Formatting · Fast Online Support',
    image: POSTER_ALL_CYBER_URL,
    deliverables: ['Formatted PDF Package', 'Clean Document Resizing', 'Application Checklist Review', 'Portal Guidance'],
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Why Every Indian Business Needs a Fast Digital Presence in 2026',
    slug: 'fast-digital-presence-india-2026',
    excerpt: 'How affordable websites and automated WhatsApp integrations help regional startups compete on equal footing with industry giants.',
    category: 'Digital Growth',
    readTime: '4 min read',
    publishedAt: 'November 2026',
    author: 'Sandhya Enterprises Team',
    content: 'India is experiencing an unprecedented surge in digital service consumption. From regional trade centers to metropolitan commercial districts, consumers check online credibility before making a purchasing decision. Affordable landing pages with direct WhatsApp integration remove friction and capture leads before competitors can react.'
  },
  {
    id: 'blog-2',
    title: 'The Power of Modern Creative Services for Small Businesses',
    slug: 'power-of-modern-creative-services-small-businesses',
    excerpt: 'How streamlined workflows and human curation by Sandhya Enterprises bring enterprise-level logos, posters, and web solutions within reach of micro-budgets.',
    category: 'Creative Services',
    readTime: '5 min read',
    publishedAt: 'October 2026',
    author: 'Sandhya Enterprises Creative Studio',
    content: 'Historically, professional brand design cost tens of thousands of rupees. Today, Sandhya Enterprises combines structured digital workflows with strict human quality review to deliver world-class logos, posters, and modern websites starting under ₹1,000.'
  },
  {
    id: 'blog-3',
    title: 'Why Human Review Matters in Professional Digital Services',
    slug: 'human-review-in-digital-services',
    excerpt: 'Every design, web solution, and business asset is reviewed and approved by Sandhya Enterprises before final delivery.',
    category: 'Trust & Governance',
    readTime: '4 min read',
    publishedAt: 'October 2026',
    author: 'Sandhya Enterprises Operations',
    content: 'At Sandhya Enterprises, speed never replaces accountability. Every initial project draft is routed into our internal Admin Dashboard for human inspection. Only after strict verification is a watermarked preview sent to the client, ensuring complete quality before final files are released.'
  }
];

export const FAQ_LIST: FAQItem[] = [
  {
    question: 'Who is Sandhya Enterprises?',
    answer: 'Sandhya Enterprises ("ನಿಮ್ಮ ಎಲ್ಲಾ ಆನ್‌ಲೈನ್ ಸೇವೆಗಳಿಗೆ ನಂಬಿಕೆಯ ಸ್ಥಳ" — Online Services & Digital Solutions) is a trusted service provider offering PAN Card Assistance, Aadhaar Related Services, Certificate & Scholarship Applications, Document Services, Website Design, Logo Design, Poster & Banner Design, and Google Business Profile Setup.',
    category: 'General'
  },
  {
    question: 'How does the project workflow work?',
    answer: 'Submit your service request with any supporting documents or details. Our team reviews your request carefully, updates you inside your Customer Dashboard, and shares previews for digital projects before final file release.',
    category: 'Workflow'
  },
  {
    question: 'Are there any hidden costs or surprise fees?',
    answer: 'None whatsoever. Member pricing is clearly visible after signing into your customer portal, and custom quotes are confirmed transparently before any work begins.',
    category: 'Pricing'
  },
  {
    question: 'What payment methods can I use?',
    answer: 'We support all UPI apps (PhonePe, Google Pay, Paytm, BHIM) using our verified UPI IDs (sandhya@ybl, sandhya@ibl) and PhonePe QR code, verified cleanly through Admin UTR confirmation.',
    category: 'Payments'
  },
  {
    question: 'Can I request changes or revisions if I need adjustments?',
    answer: 'Yes! For design and website projects, you can request revisions directly from your Customer Dashboard before final delivery.',
    category: 'Revisions'
  },
  {
    question: 'How do I receive my completed documents or files?',
    answer: 'Once your request or project is reviewed and confirmed, completed documents and unwatermarked digital files are made available securely inside your Customer Dashboard.',
    category: 'Delivery'
  },
  {
    question: 'What is the official helpline, WhatsApp, and email?',
    answer: 'You can reach Sandhya Enterprises by phone or WhatsApp at +91 8073407706 or via email at sandhyaenterprises.gas@yahoo.com.',
    category: 'Support'
  }
];

export const SERVICE_KN_MAP: Record<
  string,
  {
    title: string;
    shortDescription: string;
    description: string;
    features: string[];
    deliverables: string[];
  }
> = {
  'free-consultation': {
    title: 'ಉಚಿತ ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ವ್ಯಾಪಾರ ಸಮಾಲೋಚನೆ',
    shortDescription: 'ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಅಗತ್ಯಗಳು, ವೆಬ್ ಪರಿಹಾರಗಳು ಮತ್ತು ವ್ಯಾಪಾರ ಬೆಳವಣಿಗೆಯ ಯೋಜನೆಗೆ 1-ಆನ್-1 ಸಮಾಲೋಚನೆ.',
    description: 'ಒಂದು ರೂಪಾಯಿ ಖರ್ಚು ಮಾಡುವ ಮುನ್ನ ಸ್ಪಷ್ಟತೆ ಪಡೆಯಿರಿ. ನಿಮ್ಮ ವೆಬ್‌ಸೈಟ್ ವಿನ್ಯಾಸ, ಬ್ರ್ಯಾಂಡಿಂಗ್ ಅಥವಾ ಆನ್‌ಲೈನ್ ವ್ಯಾಪಾರ ಯೋಜನೆಗಾಗಿ ನಮ್ಮ ತಜ್ಞರೊಂದಿಗೆ ಮಾತನಾಡಿ.',
    features: ['30 ನಿಮಿಷಗಳ ಸಮಾಲೋಚನೆ', 'ಪ್ರಾಜೆಕ್ಟ್ ಸಾಧ್ಯತಾ ಪರಿಶೀಲನೆ', 'ಸರಿಯಾದ ಡಿಜಿಟಲ್ ಸಲಹೆ', 'ವೆಚ್ಚದ ಸ್ಪಷ್ಟ ರೂಪುರೇಷೆ', 'ಯಾವುದೇ ಶುಲ್ಕವಿಲ್ಲ'],
    deliverables: ['ಪ್ರಾಜೆಕ್ಟ್ ಯೋಜನಾ ಪಟ್ಟಿ', 'ವೆಚ್ಚ ಮತ್ತು ಸಮಯದ ಅಂದಾಜು PDF'],
  },
  posters: {
    title: 'ಡಿಜಿಟಲ್ ಪ್ರಚಾರ ಪೋಸ್ಟರ್ ವಿನ್ಯಾಸ',
    shortDescription: 'ವ್ಯಾಪಾರ ಪ್ರಚಾರ, ಆಫರ್‌ಗಳು, ಹಬ್ಬಗಳು ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಆಕರ್ಷಕ ಪೋಸ್ಟರ್ ಮತ್ತು ಫ್ಲೈಯರ್‌ಗಳು.',
    description: 'ನಿಮ್ಮ ಅಂಗಡಿ, ಹಬ್ಬದ ಆಫರ್‌ಗಳು, ಹೊಸ ಉತ್ಪನ್ನಗಳ ಬಿಡುಗಡೆ ಮತ್ತು ಪ್ರಕಟಣೆಗಳಿಗೆ ಕಡಿಮೆ ವೆಚ್ಚದಲ್ಲಿ ಆಕರ್ಷಕ ಡಿಜಿಟಲ್ ಪೋಸ್ಟರ್‌ಗಳು. 24 ಗಂಟೆಗಳಲ್ಲಿ ವಿತರಣೆ.',
    features: ['ಆಕರ್ಷಕ ದೃಶ್ಯ ವಿನ್ಯಾಸ', 'ಪ್ರಿಂಟ್ ಮತ್ತು ವಾಟ್ಸಾಪ್‌ಗೆ ಸೂಕ್ತ', 'ಬ್ರ್ಯಾಂಡ್ ಬಣ್ಣ ಮತ್ತು ಅಕ್ಷರ ಶೈಲಿ', '24 ಗಂಟೆಗಳಲ್ಲಿ ವೇಗದ ವಿತರಣೆ', 'ಸಂಪೂರ್ಣ ವಾಣಿಜ್ಯ ಹಕ್ಕುಗಳು'],
    deliverables: ['ಉತ್ತಮ ಗುಣಮಟ್ಟದ 300DPI ಪ್ರಿಂಟ್ PDF', 'ವಾಟ್ಸಾಪ್ ಮತ್ತು ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್ PNG/JPG'],
  },
  'logo-design': {
    title: 'ಲೋಗೋ ವಿನ್ಯಾಸ ಮತ್ತು ಬ್ರ್ಯಾಂಡ್ ಗುರುತು',
    shortDescription: 'ಆಧುನಿಕ ಅಕ್ಷರ ಶೈಲಿ ಮತ್ತು ಸ್ಪಷ್ಟ ವಿನ್ಯಾಸದೊಂದಿಗೆ ವೃತ್ತಿಪರ ವೆಕ್ಟರ್ ಲೋಗೋ ವಿನ್ಯಾಸ.',
    description: 'ನಿಮ್ಮ ವ್ಯಾಪಾರಕ್ಕೆ ತಕ್ಷಣ ನಂಬಿಕೆ ತರುವ ವಿಶಿಷ್ಟ ಬ್ರ್ಯಾಂಡ್ ಗುರುತು. ಪಾರದರ್ಶಕ ಹಿನ್ನೆಲೆ ಮತ್ತು ವೆಕ್ಟರ್ ಮಾಸ್ಟರ್ ಫೈಲ್‌ಗಳೊಂದಿಗೆ ಕಸ್ಟಮ್ ಲೋಗೋ.',
    features: ['ಹಲವು ಲೋಗೋ ಆಯ್ಕೆಗಳು', 'ಸ್ಪಷ್ಟ ವೆಕ್ಟರ್ ವಿನ್ಯಾಸ', 'ಪಾರದರ್ಶಕ ಹಿನ್ನೆಲೆ PNG', 'ಸೋಷಿಯಲ್ ಮೀಡಿಯಾ ಐಕಾನ್‌ಗಳು', '100% ವಾಣಿಜ್ಯ ಹಕ್ಕುಸ್ವಾಮ್ಯ'],
    deliverables: ['SVG, EPS ಮತ್ತು ಹೈ-ರೆಸ್ PNG', 'ಬಣ್ಣ ಮತ್ತು ಫಾಂಟ್ ಮಾರ್ಗದರ್ಶಿ', 'ವಾಣಿಜ್ಯ ಪರವಾನಗಿ ಪ್ರಮಾಣಪತ್ರ'],
  },
  'resume-design': {
    title: 'ATS-ಸ್ನೇಹಿ ರೆಸ್ಯೂಮ್ ಮತ್ತು CV ವಿನ್ಯಾಸ',
    shortDescription: 'ಉದ್ಯೋಗದಾತರು ಮತ್ತು ಟೆಕ್ ಕಂಪನಿಗಳಿಗೆ ಸೂಕ್ತವಾದ ಆಧುನಿಕ ATS-ಸ್ನೇಹಿ ರೆಸ್ಯೂಮ್ ವಿನ್ಯಾಸ.',
    description: 'ಸ್ವಯಂಚಾಲಿತ ರೆಸ್ಯೂಮ್ ಪರಿಶೀಲನಾ ವ್ಯವಸ್ಥೆಗಳನ್ನು (ATS) ಸುಲಭವಾಗಿ ದಾಟುವ ಮತ್ತು ಸಂದರ್ಶಕರ ಗಮನ ಸೆಳೆಯುವ ವೃತ್ತಿಪರ ರೆಸ್ಯೂಮ್.',
    features: ['100% ATS ಅನುಗುಣ ವಿನ್ಯಾಸ', 'ವೃತ್ತಿಪರ ಆಧುನಿಕ ಲೇಔಟ್', 'ಎಡಿಟ್ ಮಾಡಬಹುದಾದ Word ಮತ್ತು PDF', 'ಲಿಂಕ್ಡ್‌ಇನ್ ಸುಧಾರಣೆ ಸಲಹೆಗಳು', 'ತ್ವರಿತ ವಿತರಣೆ'],
    deliverables: ['ಎಡಿಟ್ ಮಾಡಬಹುದಾದ Word (.docx)', 'ಪ್ರಿಂಟ್-ಸಿದ್ಧ PDF', 'ATS ಗುಣಮಟ್ಟದ ಪರಿಶೀಲನೆ'],
  },
  'business-card': {
    title: 'ಬ್ಯುಸಿನೆಸ್ ಕಾರ್ಡ್ (ವಿಸಿಟಿಂಗ್ ಕಾರ್ಡ್) ವಿನ್ಯಾಸ',
    shortDescription: 'QR ಕೋಡ್ ಸಹಿತ ಆಧುನಿಕ ಎರಡು ಬದಿಯ ಡಿಜಿಟಲ್ ಮತ್ತು ಪ್ರಿಂಟ್-ಸಿದ್ಧ ವಿಸಿಟಿಂಗ್ ಕಾರ್ಡ್‌ಗಳು.',
    description: 'ಮೊದಲ ಭೇಟಿಯಲ್ಲೇ ಉತ್ತಮ ಅಭಿಪ್ರಾಯ ಮೂಡಿಸಿ. ನಿಮ್ಮ ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ವಾಟ್ಸಾಪ್‌ಗೆ ಸಂಪರ್ಕಿಸುವ QR ಕೋಡ್ ಸಹಿತ ವೃತ್ತಿಪರ ಬ್ಯುಸಿನೆಸ್ ಕಾರ್ಡ್.',
    features: ['ಎರಡು ಬದಿಯ ವಿನ್ಯಾಸ', 'QR ಕೋಡ್ ಸೇರ್ಪಡೆ', '3.5" x 2" ಪ್ರಿಂಟ್-ಸಿದ್ಧ ಅಳತೆ', 'ಡಿಜಿಟಲ್ ಶೇರ್ ಮಾಡಬಹುದಾದ ಕಾರ್ಡ್'],
    deliverables: ['ಪ್ರಿಂಟ್-ಸಿದ್ಧ CMYK 300 DPI PDF', 'ಡಿಜಿಟಲ್ vCard PNG', 'ಮೂಲ ವೆಕ್ಟರ್ ಫೈಲ್‌ಗಳು'],
  },
  'social-media-design': {
    title: 'ಸೋಷಿಯಲ್ ಮೀಡಿಯಾ ವಿನ್ಯಾಸ ಪ್ಯಾಕೇಜ್',
    shortDescription: 'ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್, ಫೇಸ್‌ಬುಕ್ ಮತ್ತು ಲಿಂಕ್ಡ್‌ಇನ್‌ಗಾಗಿ ಆಕರ್ಷಕ ಪೋಸ್ಟ್‌ಗಳು ಮತ್ತು ಸ್ಟೋರಿ ಬ್ಯಾನರ್‌ಗಳು.',
    description: 'ನಿಮ್ಮ ಆನ್‌ಲೈನ್ ಉಪಸ್ಥಿತಿಯನ್ನು ವೃತ್ತಿಪರ ಸೋಷಿಯಲ್ ಮೀಡಿಯಾ ಪೋಸ್ಟ್‌ಗಳೊಂದಿಗೆ ಬಲಪಡಿಸಿ. ಹೆಚ್ಚಿನ ಗ್ರಾಹಕರನ್ನು ತಲುಪಲು ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ.',
    features: ['ಫೀಡ್ ಪೋಸ್ಟ್ ಮತ್ತು ಸ್ಟೋರಿ ವಿನ್ಯಾಸ', 'ಬ್ರ್ಯಾಂಡ್ ಬಣ್ಣಗಳ ಸಮನ್ವಯ', 'ಗ್ರಾಹಕರನ್ನು ಆಕರ್ಷಿಸುವ ಶೀರ್ಷಿಕೆಗಳು', 'ತಕ್ಷಣ ಪ್ರಕಟಿಸಲು ಸಿದ್ಧ'],
    deliverables: ['1080x1080 ಚೌಕ ಪೋಸ್ಟ್‌ಗಳು', '1080x1920 ಸ್ಟೋರಿ/ರೀಲ್ಸ್ ಕವರ್', 'ಹೈ-ರೆಸ್ PNG ಮತ್ತು JPG ಫೈಲ್‌ಗಳು'],
  },
  'landing-page': {
    title: 'ಲ್ಯಾಂಡಿಂಗ್ ಪೇಜ್ ವೆಬ್‌ಸೈಟ್',
    shortDescription: 'ವಾಟ್ಸಾಪ್ ಸಂಪರ್ಕದೊಂದಿಗೆ ವೇಗವಾದ ಮತ್ತು ಗ್ರಾಹಕರನ್ನು ಆಕರ್ಷಿಸುವ ಸಿಂಗಲ್ ಪೇಜ್ ವೆಬ್‌ಸೈಟ್.',
    description: 'ಕರ್ನಾಟಕ ಮತ್ತು ಭಾರತದ ಸಣ್ಣ ವ್ಯಾಪಾರಗಳು ಹಾಗೂ ಅಂಗಡಿಗಳಿಗೆ ಸೂಕ್ತ ವೆಬ್‌ಸೈಟ್. ಮೊಬೈಲ್ ಸ್ನೇಹಿ ವಿನ್ಯಾಸ ಮತ್ತು ನೇರ ವಾಟ್ಸಾಪ್ ಬಟನ್.',
    features: ['ಮೊಬೈಲ್ ಸ್ನೇಹಿ ಸಿಂಗಲ್ ಪೇಜ್', 'ತಕ್ಷಣದ ವಾಟ್ಸಾಪ್ ಚಾಟ್ ಬಟನ್', 'ಗ್ರಾಹಕ ಸಂಪರ್ಕ ಫಾರ್ಮ್', 'ವೇಗದ ಲೋಡಿಂಗ್', 'ಉಚಿತ ಲೈವ್ ಸೆಟಪ್ ಸಹಾಯ'],
    deliverables: ['ಲೈವ್ ವೆಬ್ ಪುಟ', 'ಸಂಪೂರ್ಣ ಮೂಲ ಕೋಡ್', 'ಡೊಮೇನ್ ಜೋಡಣೆ ಮಾರ್ಗದರ್ಶಿ'],
  },
  'one-page-business': {
    title: 'ಒನ್ ಪೇಜ್ ಬ್ಯುಸಿನೆಸ್ ವೆಬ್‌ಸೈಟ್',
    shortDescription: 'ಸೇವೆಗಳು, ನಮ್ಮ ಬಗ್ಗೆ, ಗ್ಯಾಲರಿ ಮತ್ತು ಗೂಗಲ್ ಮ್ಯಾಪ್ ಸಹಿತ ಸಂಪೂರ್ಣ ಬ್ಯುಸಿನೆಸ್ ವೆಬ್‌ಸೈಟ್.',
    description: 'ನಿಮ್ಮ ವ್ಯಾಪಾರಕ್ಕೆ ಅಗತ್ಯವಿರುವ ಎಲ್ಲಾ ಮಾಹಿತಿ ಒಂದೇ ಸುಂದರ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ. ಸೇವೆಗಳ ವಿವರ, ಫೋಟೋ ಗ್ಯಾಲರಿ, ಗ್ರಾಹಕರ ವಿಮರ್ಶೆ ಮತ್ತು ಮ್ಯಾಪ್ ಒಳಗೊಂಡಿದೆ.',
    features: ['ಸಂಪೂರ್ಣ ವ್ಯಾಪಾರ ಪರಿಚಯ', 'ಸೇವೆ ಮತ್ತು ದರ ಪಟ್ಟಿ ವಿಭಾಗ', 'ಗ್ರಾಹಕರ ವಿಮರ್ಶೆಗಳ ವಿಭಾಗ', 'ಗೂಗಲ್ ಮ್ಯಾಪ್ ಸ್ಥಳ', 'ವಾಟ್ಸಾಪ್ ಮತ್ತು ಕರೆ ಬಟನ್‌ಗಳು'],
    deliverables: ['ಸಂಪೂರ್ಣ ವೆಬ್‌ಸೈಟ್ ಪ್ರಕಟಣೆ', 'ಸಂಪೂರ್ಣ ಸೋರ್ಸ್ ಕೋಡ್', 'ನಿರ್ವಹಣಾ ಮಾರ್ಗದರ್ಶಿ'],
  },
  'video-content-creation': {
    title: 'ವಿಡಿಯೋ ಮತ್ತು ಕಂಟೆಂಟ್ ರಚನೆ',
    shortDescription: 'ಪ್ರಚಾರ ವಿಡಿಯೋ ಸ್ಕ್ರಿಪ್ಟ್‌ಗಳು, ರೀಲ್ಸ್ ಯೋಜನೆ, ಜಾಹೀರಾತು ಬರವಣಿಗೆ ಮತ್ತು ಬ್ಲಾಗ್ ಕಂಟೆಂಟ್.',
    description: 'ನಿಮ್ಮ ವ್ಯಾಪಾರದ ಬೆಳವಣಿಗೆಗಾಗಿ ಆಕರ್ಷಕ ಪ್ರಚಾರ ಸ್ಕ್ರಿಪ್ಟ್‌ಗಳು, ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್ ರೀಲ್ಸ್/ಯೂಟ್ಯೂಬ್ ಶಾರ್ಟ್ಸ್ ಪರಿಕಲ್ಪನೆಗಳು ಮತ್ತು ಬರವಣಿಗೆ.',
    features: ['ಆಕರ್ಷಕ ರೀಲ್ಸ್ ಮತ್ತು ಪ್ರೋಮೋ ಸ್ಕ್ರಿಪ್ಟ್', 'SEO ಬ್ಲಾಗ್ ಮತ್ತು ಸೇಲ್ಸ್ ಕಾಪಿ', 'ದೃಶ್ಯ ವಿವರಣೆ ಮಾರ್ಗದರ್ಶಿ', 'ತಜ್ಞರ ಪರಿಶೀಲನೆ ಸಹಿತ', 'ತಕ್ಷಣ ಬಳಕೆಗೆ ಸಿದ್ಧ'],
    deliverables: ['ಸಂಪೂರ್ಣ ಸ್ಕ್ರಿಪ್ಟ್ ಮತ್ತು ದೃಶ್ಯ ಯೋಜನೆ', 'ಕ್ಯಾಪ್ಷನ್ ಮತ್ತು ಹ್ಯಾಶ್‌ಟ್ಯಾಗ್ ಪ್ಯಾಕ್', 'ವಾಣಿಜ್ಯ ಬಳಕೆ ಹಕ್ಕು'],
  },
  'custom-advanced': {
    title: 'ಸುಧಾರಿತ ಕಸ್ಟಮ್ ಪ್ರಾಜೆಕ್ಟ್ (ಕಸ್ಟಮ್ ದರ)',
    shortDescription: 'ಬಹು-ಪುಟ ವೆಬ್ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್‌ಗಳು, ಕಸ್ಟಮ್ ವ್ಯಾಪಾರ ಸಾಫ್ಟ್‌ವೇರ್ ಮತ್ತು ಎಂಟರ್‌ಪ್ರೈಸ್ ಸಿಸ್ಟಮ್‌ಗಳು.',
    description: 'ಸಂಕೀರ್ಣ ಡಿಜಿಟಲ್ ವ್ಯವಸ್ಥೆಗಳಿಗೆ ಸಂಪೂರ್ಣ ಕಸ್ಟಮ್ ಎಂಜಿನಿಯರಿಂಗ್. ರಿಯಾಕ್ಟ್ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್‌ಗಳು, ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗಳು ಮತ್ತು ಪೇಮೆಂಟ್ ಗೇಟ್‌ವೇ ಸೌಲಭ್ಯ.',
    features: ['ಕಸ್ಟಮ್ ಫುಲ್-ಸ್ಟ್ಯಾಕ್ ವಿನ್ಯಾಸ', 'ಬಹು-ಪುಟ ವೆಬ್ ವ್ಯವಸ್ಥೆ', 'ವ್ಯಾಪಾರ ಪ್ರಕ್ರಿಯೆ ಆಟೋಮೇಷನ್', 'ಪೇಮೆಂಟ್ ಗೇಟ್‌ವೇ ಸೇರ್ಪಡೆ', 'ಮೀಸಲಾದ ತಾಂತ್ರಿಕ ಬೆಂಬಲ'],
    deliverables: ['ಸಂಪೂರ್ಣ ಮೂಲ ಕೋಡ್ ರೆಪೊಸಿಟರಿ', 'ಕ್ಲೌಡ್ ಹೋಸ್ಟಿಂಗ್ ವಿನ್ಯಾಸ', 'ತಾಂತ್ರಿಕ ದಾಖಲೆಗಳು'],
  },
};

export const PORTFOLIO_KN_MAP: Record<
  string,
  { title: string; category: string; description: string; metrics: string; deliverables: string[] }
> = {
  'port-1': {
    title: 'ಔರಾ ರೀಟೇಲ್ - ಒನ್ ಪೇಜ್ ಬ್ಯುಸಿನೆಸ್ ವೆಬ್‌ಸೈಟ್',
    category: 'ವೆಬ್‌ಸೈಟ್ ಅಭಿವೃದ್ಧಿ',
    description: 'ವಾಟ್ಸಾಪ್ ವಿಚಾರಣೆ ಸೌಲಭ್ಯ, ಸೇವೆಗಳ ಪರಿಚಯ ಮತ್ತು ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್ ಸಂಪರ್ಕದೊಂದಿಗೆ ಆಧುನಿಕ ಮೊಬೈಲ್-ಸ್ನೇಹಿ ವೆಬ್‌ಸೈಟ್.',
    metrics: 'ಮೊಬೈಲ್-ಸ್ನೇಹಿ ವಿನ್ಯಾಸ · ನೇರ ವಾಟ್ಸಾಪ್ ಸಂಪರ್ಕ',
    deliverables: ['ರೆಸ್ಪಾನ್ಸಿವ್ ವ್ಯಾಪಾರ ಸೈಟ್', 'ವಾಟ್ಸಾಪ್ ಆರ್ಡರ್ ಸೌಲಭ್ಯ', 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್', 'ಸೋರ್ಸ್ ಕೋಡ್ ಪ್ಯಾಕೇಜ್'],
  },
  'port-2': {
    title: 'ವ್ಯಾನ್‌ಗಾರ್ಡ್ ಟೆಕ್ - ವೆಕ್ಟರ್ ಲೋಗೋ ಗುರುತು',
    category: 'ಬ್ರ್ಯಾಂಡಿಂಗ್ ಮತ್ತು ಲೋಗೋ ವಿನ್ಯಾಸ',
    description: 'ಆಧುನಿಕ ಅಕ್ಷರ ಶೈಲಿ ಮತ್ತು ಸ್ಪಷ್ಟ ವಿನ್ಯಾಸದೊಂದಿಗೆ ವೃತ್ತಿಪರ ವೆಕ್ಟರ್ ಬ್ರ್ಯಾಂಡ್ ಲೋಗೋ.',
    metrics: 'ವೆಕ್ಟರ್ SVG ಮತ್ತು EPS · ಪ್ರಿಂಟ್ ಮತ್ತು ವೆಬ್ ಸಿದ್ಧ',
    deliverables: ['ಮುಖ್ಯ ವೆಕ್ಟರ್ SVG', 'ಹೈ-ರೆಸ್ PNG ಪ್ಯಾಕ್', 'ಬ್ರ್ಯಾಂಡ್ ಬಣ್ಣದ ಪಟ್ಟಿ', 'ವಾಣಿಜ್ಯ ಬಳಕೆ ಹಕ್ಕು'],
  },
  'port-3': {
    title: 'ಕ್ವಿಕ್‌ಬೈಟ್ - ಪ್ರಚಾರ ಪೋಸ್ಟರ್ ಪ್ಯಾಕ್',
    category: 'ಪೋಸ್ಟರ್ ಮತ್ತು ಸೋಷಿಯಲ್ ಮೀಡಿಯಾ',
    description: 'ವಾಟ್ಸಾಪ್ ಸ್ಟೇಟಸ್ ಮತ್ತು ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್‌ಗಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ಆಕರ್ಷಕ ಆಫರ್ ಪೋಸ್ಟರ್ ಮತ್ತು ಬ್ಯಾನರ್ ಪ್ಯಾಕ್.',
    metrics: '300 DPI ಪ್ರಿಂಟ್ PDF · ಸೋಷಿಯಲ್ ಮೀಡಿಯಾ ಗಾತ್ರಗಳು',
    deliverables: ['1080x1080 ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್ ಪೋಸ್ಟ್', '1080x1920 ವಾಟ್ಸಾಪ್ ಸ್ಟೋರಿ', '300 DPI ಪ್ರಿಂಟ್ PDF', 'ಎಡಿಟ್ ಮಾಡಬಹುದಾದ ವಿನ್ಯಾಸ'],
  },
  'port-4': {
    title: 'ಆನ್‌ಲೈನ್ ಡಿಜಿಟಲ್ ಸೇವೆಗಳು ಮತ್ತು ದಾಖಲೆ ಸಹಾಯ ಕಿಟ್',
    category: 'ಆನ್‌ಲೈನ್ ಮತ್ತು ದಾಖಲೆ ಸೇವೆಗಳು',
    description: 'ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ನಾಗರಿಕರಿಗೆ ದಾಖಲೆ ಸಿದ್ಧತೆ, PDF ಫಾರ್ಮ್ಯಾಟಿಂಗ್ ಮತ್ತು ಅರ್ಜಿ ಮಾರ್ಗದರ್ಶನ.',
    metrics: 'ಪರಿಶೀಲಿತ ದಾಖಲೆ ಫಾರ್ಮ್ಯಾಟಿಂಗ್ · ತ್ವರಿತ ಆನ್‌ಲೈನ್ ಬೆಂಬಲ',
    deliverables: ['PDF ದಾಖಲೆ ಪ್ಯಾಕೇಜ್', 'ಫೋಟೋ/ದಾಖಲೆ ಗಾತ್ರ ಸರಿಪಡಿಸುವಿಕೆ', 'ಅರ್ಜಿ ಪರಿಶೀಲನೆ', 'ಪೋರ್ಟಲ್ ಮಾರ್ಗದರ್ಶನ'],
  },
};

export const BLOG_KN_MAP: Record<
  string,
  { title: string; excerpt: string; category: string; readTime: string; publishedAt: string; content: string }
> = {
  'blog-1': {
    title: 'ಪ್ರತಿಯೊಂದು ಸ್ಥಳೀಯ ವ್ಯಾಪಾರಕ್ಕೂ ವೇಗದ ಡಿಜಿಟಲ್ ಉಪಸ್ಥಿತಿ ಏಕೆ ಬೇಕು?',
    excerpt: 'ವೆಬ್‌ಸೈಟ್‌ಗಳು ಮತ್ತು ವಾಟ್ಸಾಪ್ ಸಂಪರ್ಕವು ಸ್ಥಳೀಯ ವ್ಯಾಪಾರಗಳಿಗೆ ಗ್ರಾಹಕರನ್ನು ಸುಲಭವಾಗಿ ತಲುಪಲು ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ.',
    category: 'ಡಿಜಿಟಲ್ ಬೆಳವಣಿಗೆ',
    readTime: '4 ನಿಮಿಷ ಓದು',
    publishedAt: 'ನವೆಂಬರ್ 2026',
    content: 'ಇಂದು ಗ್ರಾಹಕರು ಯಾವುದೇ ವಸ್ತು ಅಥವಾ ಸೇವೆಯನ್ನು ಪಡೆಯುವ ಮೊದಲು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ವ್ಯಾಪಾರದ ನಂಬಿಕೆಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತಾರೆ. ನೇರ ವಾಟ್ಸಾಪ್ ಸಂಪರ್ಕವಿರುವ ವೇಗದ ವೆಬ್‌ಸೈಟ್ ಮತ್ತು ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಪ್ರೊಫೈಲ್ ಹೊಸ ಗ್ರಾಹಕರನ್ನು ಸುಲಭವಾಗಿ ಆಕರ್ಷಿಸುತ್ತವೆ.',
  },
  'blog-2': {
    title: 'ಸಣ್ಣ ವ್ಯಾಪಾರಗಳಿಗೆ ವೃತ್ತಿಪರ ಲೋಗೋ ಮತ್ತು ಪೋಸ್ಟರ್ ವಿನ್ಯಾಸದ ಮಹತ್ವ',
    excerpt: 'ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್‌ನ ವ್ಯವಸ್ಥಿತ ವಿನ್ಯಾಸ ಮತ್ತು ಪರಿಶೀಲನೆಯು ವ್ಯಾಪಾರಗಳಿಗೆ ಉತ್ತಮ ಲೋಗೋ, ಪೋಸ್ಟರ್ ಮತ್ತು ವೆಬ್‌ಸೈಟ್‌ಗಳನ್ನು ಹೇಗೆ ನೀಡುತ್ತದೆ.',
    category: 'ಕ್ರಿಯೇಟಿವ್ ಸೇವೆಗಳು',
    readTime: '5 ನಿಮಿಷ ಓದು',
    publishedAt: 'ಅಕ್ಟೋಬರ್ 2026',
    content: 'ಉತ್ತಮ ಬ್ರ್ಯಾಂಡ್ ಗುರುತು ಮತ್ತು ಸ್ಪಷ್ಟ ಪ್ರಚಾರ ಪೋಸ್ಟರ್‌ಗಳು ಗ್ರಾಹಕರಲ್ಲಿ ನಂಬಿಕೆ ಮೂಡಿಸುತ್ತವೆ. ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಲೋಗೋ, ಪೋಸ್ಟರ್ ಮತ್ತು ವೆಬ್‌ಸೈಟ್‌ಗಳನ್ನು ನಿಮ್ಮ ಅಗತ್ಯಕ್ಕೆ ತಕ್ಕಂತೆ ಸಿದ್ಧಪಡಿಸುತ್ತದೆ.',
  },
  'blog-3': {
    title: 'ಆನ್‌ಲೈನ್ ಸೇವೆಗಳಲ್ಲಿ ಮಾನವ ಪರಿಶೀಲನೆ ಏಕೆ ಮುಖ್ಯ?',
    excerpt: 'ಅಂತಿಮ ವಿತರಣೆಗೆ ಮುನ್ನ ಪ್ರತಿಯೊಂದು ವಿನ್ಯಾಸ ಮತ್ತು ಸೇವಾ ವಿನಂತಿಯನ್ನು ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಪರಿಶೀಲಿಸಿ ಅನುಮೋದಿಸುತ್ತದೆ.',
    category: 'ನಂಬಿಕೆ ಮತ್ತು ಗುಣಮಟ್ಟ',
    readTime: '4 ನಿಮಿಷ ಓದು',
    publishedAt: 'ಅಕ್ಟೋಬರ್ 2026',
    content: 'ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್‌ನಲ್ಲಿ ಗುಣಮಟ್ಟ ಮತ್ತು ನಂಬಿಕೆಗೆ ಮೊದಲ ಆದ್ಯತೆ. ಪ್ರತಿಯೊಂದು ಸೇವಾ ವಿನಂತಿ ಮತ್ತು ವಿನ್ಯಾಸವನ್ನು ನಮ್ಮ ತಂಡವು ಪರಿಶೀಲಿಸಿದ ನಂತರವೇ ಗ್ರಾಹಕರಿಗೆ ನೀಡಲಾಗುತ್ತದೆ.',
  },
};

export const FAQ_KN_LIST: FAQItem[] = [
  {
    question: 'ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಯಾರು?',
    answer: 'ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ("ನಿಮ್ಮ ಎಲ್ಲಾ ಆನ್‌ಲೈನ್ ಸೇವೆಗಳಿಗೆ ನಂಬಿಕೆಯ ಸ್ಥಳ") ಪ್ಯಾನ್ ಕಾರ್ಡ್ ಸಹಾಯ, ಆಧಾರ್ ಸೇವೆಗಳು, ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿಗಳು, ದಾಖಲೆ ಸೇವೆಗಳು, ವೆಬ್‌ಸೈಟ್ ವಿನ್ಯಾಸ, ಲೋಗೋ ವಿನ್ಯಾಸ, ಪೋಸ್ಟರ್ ವಿನ್ಯಾಸ ಮತ್ತು ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಪ್ರೊಫೈಲ್ ಸೆಟಪ್ ಸೇವೆಗಳನ್ನು ನೀಡುವ ನಂಬಿಕಾರ್ಹ ಸಂಸ್ಥೆಯಾಗಿದೆ.',
    category: 'ಸಾಮಾನ್ಯ',
  },
  {
    question: 'ಸೇವಾ ವಿನಂತಿ ಪ್ರಕ್ರಿಯೆ ಹೇಗೆ ನಡೆಯುತ್ತದೆ?',
    answer: 'ನೀವು ಸೇವಾ ವಿನಂತಿ ಪುಟದಲ್ಲಿ ಅಗತ್ಯ ಸೇವೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ ವಿವರ ಮತ್ತು ದಾಖಲೆಗಳನ್ನು ಸಲ್ಲಿಸಬಹುದು. ನಮ್ಮ ತಂಡವು ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ ಗ್ರಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ನಿಯಮಿತ ಮಾಹಿತಿಯನ್ನು ನೀಡುತ್ತದೆ.',
    category: 'ಪ್ರಕ್ರಿಯೆ',
  },
  {
    question: 'ದರ ಪಟ್ಟಿಯನ್ನು ಎಲ್ಲಿ ನೋಡಬಹುದು?',
    answer: 'ಪಾರದರ್ಶಕ ಸೇವಾ ದರಗಳನ್ನು ನಿಮ್ಮ ಗ್ರಾಹಕ ಖಾತೆಗೆ ಲಾಗಿನ್ ಆದ ನಂತರ ದರ ಪಟ್ಟಿ ಪುಟದಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ನೋಡಬಹುದು.',
    category: 'ದರಗಳು',
  },
  {
    question: 'ನಾನು ಯಾವ ಪಾವತಿ ವಿಧಾನಗಳನ್ನು ಬಳಸಬಹುದು?',
    answer: 'ನೀವು PhonePe, Google Pay, Paytm, BHIM ಮುಂತಾದ ಎಲ್ಲಾ UPI ಆ್ಯಪ್‌ಗಳ ಮೂಲಕ ನಮ್ಮ ಪರಿಶೀಲಿಸಿದ UPI ID (sandhya@ybl, sandhya@ibl) ಅಥವಾ QR ಕೋಡ್ ಬಳಸಿ ಪಾವತಿಸಬಹುದು.',
    category: 'ಪಾವತಿಗಳು',
  },
  {
    question: 'ವಿನ್ಯಾಸದಲ್ಲಿ ಬದಲಾವಣೆಗಳು ಬೇಕಿದ್ದರೆ ಕೇಳಬಹುದೇ?',
    answer: 'ಹೌದು! ವೆಬ್‌ಸೈಟ್ ಮತ್ತು ವಿನ್ಯಾಸ ಪ್ರಾಜೆಕ್ಟ್‌ಗಳಿಗೆ ನಿಮ್ಮ ಗ್ರಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಿಂದಲೇ ಬದಲಾವಣೆಗಳನ್ನು ವಿನಂತಿಸಬಹುದು.',
    category: 'ತಿದ್ದುಪಡಿಗಳು',
  },
  {
    question: 'ಪೂರ್ಣಗೊಂಡ ದಾಖಲೆಗಳು ಮತ್ತು ಫೈಲ್‌ಗಳನ್ನು ಹೇಗೆ ಪಡೆಯುವುದು?',
    answer: 'ಪರಿಶೀಲನೆ ಮತ್ತು ಪಾವತಿ ದೃಢಪಟ್ಟ ನಂತರ ಅಂತಿಮ ಫೈಲ್‌ಗಳನ್ನು ನೇರವಾಗಿ ನಿಮ್ಮ ಗ್ರಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಿಂದ ಡೌನ್‌ಲೋಡ್ ಮಾಡಬಹುದು.',
    category: 'ವಿತರಣೆ',
  },
  {
    question: 'ಅಧಿಕೃತ ಸಹಾಯವಾಣಿ, ವಾಟ್ಸಾಪ್ ಮತ್ತು ಇಮೇಲ್ ಯಾವುದು?',
    answer: 'ನೀವು ನೇರವಾಗಿ +91 8073407706 ಸಂಖ್ಯೆಗೆ ಕರೆ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮಾಡಬಹುದು ಅಥವಾ sandhyaenterprises.gas@yahoo.com ಗೆ ಇಮೇಲ್ ಕಳುಹಿಸಬಹುದು.',
    category: 'ಬೆಂಬಲ',
  },
];

export function getLocalizedService(service: Service, lang: 'kn' | 'en'): Service {
  if (lang === 'en') return service;
  const tr = SERVICE_KN_MAP[service.id];
  if (!tr) return service;
  return {
    ...service,
    title: tr.title,
    shortDescription: tr.shortDescription,
    description: tr.description,
    features: tr.features,
    deliverables: tr.deliverables,
  };
}

export function getLocalizedPortfolio(item: PortfolioItem, lang: 'kn' | 'en'): PortfolioItem {
  if (lang === 'en') return item;
  const tr = PORTFOLIO_KN_MAP[item.id];
  if (!tr) return item;
  return {
    ...item,
    title: tr.title,
    category: tr.category,
    description: tr.description,
    metrics: tr.metrics,
    deliverables: tr.deliverables,
  };
}

export function getLocalizedBlogPost(post: BlogPost, lang: 'kn' | 'en'): BlogPost {
  if (lang === 'en') return post;
  const tr = BLOG_KN_MAP[post.id];
  if (!tr) return post;
  return {
    ...post,
    title: tr.title,
    excerpt: tr.excerpt,
    category: tr.category,
    readTime: tr.readTime,
    publishedAt: tr.publishedAt,
    content: tr.content,
  };
}

export function getLocalizedFaqList(lang: 'kn' | 'en'): FAQItem[] {
  return lang === 'kn' ? FAQ_KN_LIST : FAQ_LIST;
}
