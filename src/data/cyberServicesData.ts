import { Language } from '../context/LanguageContext';

export interface CyberServiceItem {
  id: string;
  orderIndex: number;
  name: string;
  nameKn: string;
  category: 'Identity & Citizen' | 'Certificates & Welfare' | 'Forms & Digital Docs';
  categoryKn: string;
  description: string;
  descriptionKn: string;
  requiredDocuments: string[];
  requiredDocumentsKn: string[];
  estimatedTimeline: string;
  estimatedTimelineKn: string;
  assistanceFeeNote: string;
  assistanceFeeNoteKn: string;
}

export const CYBER_SERVICES_LEGAL_NOTE =
  'Sandhya Enterprises provides private online assistance, form preparation, and document formatting guidance based on customer requests. We are not a government department.';

export const CYBER_SERVICES_LEGAL_NOTE_KN =
  'ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಗ್ರಾಹಕರ ವಿನಂತಿಯ ಆಧಾರದಲ್ಲಿ ಖಾಸಗಿ ಆನ್‌ಲೈನ್ ಸಹಾಯ, ಅರ್ಜಿ ಸಿದ್ಧತೆ ಮತ್ತು ದಾಖಲೆ ಮಾರ್ಗದರ್ಶನವನ್ನು ಮಾತ್ರ ನೀಡುತ್ತದೆ. ನಾವು ಯಾವುದೇ ಸರ್ಕಾರಿ ಇಲಾಖೆಯಲ್ಲ.';

export const CYBER_WORKFLOW_STEPS = [
  { step: 1, title: 'Customer Login', titleKn: 'ಗ್ರಾಹಕ ಲಾಗಿನ್', detail: 'Authenticated client access', detailKn: 'ಸುರಕ್ಷಿತ ಖಾತೆ ಪ್ರವೇಶ' },
  { step: 2, title: 'Select Service', titleKn: 'ಸೇವೆ ಆಯ್ಕೆಮಾಡಿ', detail: 'Choose assistance category', detailKn: 'ಅಗತ್ಯವಿರುವ ಸೇವೆ ಆರಿಸಿ' },
  { step: 3, title: 'Submit Request', titleKn: 'ವಿನಂತಿ ಸಲ್ಲಿಸಿ', detail: 'Share checklist & details', detailKn: 'ದಾಖಲೆ ವಿವರ ಸಲ್ಲಿಸಿ' },
  { step: 4, title: 'Admin Receives Request', titleKn: 'ನಿರ್ವಾಹಕರಿಗೆ ಸ್ವೀಕೃತಿ', detail: 'Logged in operations desk', detailKn: 'ಕಚೇರಿ ಡೆಸ್ಕ್‌ನಲ್ಲಿ ದಾಖಲು' },
  { step: 5, title: 'Admin Reviews', titleKn: 'ನಿರ್ವಾಹಕರ ಪರಿಶೀಲನೆ', detail: 'Document & request verification', detailKn: 'ದಾಖಲೆ ಮತ್ತು ವಿವರ ತಪಾಸಣೆ' },
  { step: 6, title: 'Customer Gets Update', titleKn: 'ಗ್ರಾಹಕರಿಗೆ ಮಾಹಿತಿ', detail: 'Guidance & status alerts', detailKn: 'ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಅಪ್‌ಡೇಟ್' },
  { step: 7, title: 'Service Completed', titleKn: 'ಸೇವೆ ಪೂರ್ಣಗೊಂಡಿದೆ', detail: 'Acknowledgement & closure', detailKn: 'ಸ್ವೀಕೃತಿ ಮತ್ತು ಮುಕ್ತಾಯ' },
];

export const CYBER_SERVICES_LIST: CyberServiceItem[] = [
  {
    id: 'cyber-aadhaar',
    orderIndex: 1,
    name: 'Aadhaar Assistance',
    nameKn: 'ಆಧಾರ್ ಸಹಾಯ ಸೇವೆ',
    category: 'Identity & Citizen',
    categoryKn: 'ಗುರುತು ಮತ್ತು ನಾಗರಿಕ ಸೇವೆಗಳು',
    description:
      'Step-by-step online assistance for demographic detail update forms, address correction checklists, PVC card request preparation, and slot scheduling guidance.',
    descriptionKn:
      'ಹೆಸರು ಮತ್ತು ವಿಳಾಸ ತಿದ್ದುಪಡಿ ಮಾರ್ಗದರ್ಶನ, ಪಿವಿಸಿ ಕಾರ್ಡ್ ವಿನಂತಿ ಸಿದ್ಧತೆ ಮತ್ತು ಅಪಾಯಿಂಟ್‌ಮೆಟ್ ಬುಕಿಂಗ್‌ಗೆ ಹಂತ-ಹಂತದ ಆನ್‌ಲೈನ್ ಸಹಾಯ.',
    requiredDocuments: [
      'Existing Aadhaar Number & Linked Mobile Number',
      'Valid Proof of Address (Passport, Voter ID, Electricity/Water Bill, or Bank Passbook)',
      'Valid Proof of Identity / Date of Birth Document (where applicable)',
    ],
    requiredDocumentsKn: [
      'ಪ್ರಸ್ತುತ ಆಧಾರ್ ಸಂಖ್ಯೆ ಮತ್ತು ಲಿಂಕ್ ಆಗಿರುವ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
      'ಮಾನ್ಯ ವಿಳಾಸ ಪುರಾವೆ (ಪಾಸ್‌ಪೋರ್ಟ್, ವೋಟರ್ ಐಡಿ, ವಿದ್ಯುತ್/ನೀರಿನ ಬಿಲ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್)',
      'ಗುರುತಿನ ಪುರಾವೆ / ಜನ್ಮ ದಿನಾಂಕ ದಾಖಲೆ (ಅಗತ್ಯವಿದ್ದಲ್ಲಿ)',
    ],
    estimatedTimeline: '1 – 2 Working Days (Submission)',
    estimatedTimelineKn: '1 – 2 ಕೆಲಸದ ದಿನಗಳು (ಸಲ್ಲಿಕೆ)',
    assistanceFeeNote: 'Service Assistance Fee Confirmed Upon Review',
    assistanceFeeNoteKn: 'ಪರಿಶೀಲನೆಯ ನಂತರ ಸೇವಾ ಶುಲ್ಕ ತಿಳಿಸಲಾಗುವುದು',
  },
  {
    id: 'cyber-pan',
    orderIndex: 2,
    name: 'PAN Card Assistance',
    nameKn: 'ಪ್ಯಾನ್ ಕಾರ್ಡ್ ಸಹಾಯ ಸೇವೆ',
    category: 'Identity & Citizen',
    categoryKn: 'ಗುರುತು ಮತ್ತು ನಾಗರಿಕ ಸೇವೆಗಳು',
    description:
      'Online form preparation and document formatting assistance for New PAN applications, PAN detail corrections, reprint requests, and Aadhaar-PAN linking guidance.',
    descriptionKn:
      'ಹೊಸ ಪ್ಯಾನ್ ಅರ್ಜಿ, ಪ್ಯಾನ್ ವಿವರ ತಿದ್ದುಪಡಿ, ಮರುಮುದ್ರಣ ವಿನಂತಿ ಮತ್ತು ಆಧಾರ್-ಪ್ಯಾನ್ ಲಿಂಕ್ ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ಆನ್‌ಲೈನ್ ಫಾರ್ಮ್ ಮತ್ತು ದಾಖಲೆ ಸಿದ್ಧತಾ ಸಹಾಯ.',
    requiredDocuments: [
      'Aadhaar Card Copy',
      '2 Recent Passport-Size Color Photographs',
      'Signature on White Paper (Scanned)',
      'Existing PAN Copy (for Correction / Reprint)',
    ],
    requiredDocumentsKn: [
      'ಆಧಾರ್ ಕಾರ್ಡ್ ಪ್ರತಿ',
      '2 ಇತ್ತೀಚಿನ ಪಾಸ್‌ಪೋರ್ಟ್ ಅಳತೆಯ ಬಣ್ಣದ ಫೋಟೋಗಳು',
      'ಬಿಳಿ ಕಾಗದದ ಮೇಲೆ ಸಹಿ (ಸ್ಕ್ಯಾನ್ ಮಾಡಿದ ಪ್ರತಿ)',
      'ಹಳೆಯ ಪ್ಯಾನ್ ಪ್ರತಿ (ತಿದ್ದುಪಡಿ / ಮರುಮುದ್ರಣಕ್ಕಾಗಿ)',
    ],
    estimatedTimeline: '1 – 2 Working Days (Submission)',
    estimatedTimelineKn: '1 – 2 ಕೆಲಸದ ದಿನಗಳು (ಸಲ್ಲಿಕೆ)',
    assistanceFeeNote: 'Service Assistance Fee Confirmed Upon Review',
    assistanceFeeNoteKn: 'ಪರಿಶೀಲನೆಯ ನಂತರ ಸೇವಾ ಶುಲ್ಕ ತಿಳಿಸಲಾಗುವುದು',
  },
  {
    id: 'cyber-voter-id',
    orderIndex: 3,
    name: 'Voter ID Assistance',
    nameKn: 'ವೋಟರ್ ಐಡಿ ಸಹಾಯ ಸೇವೆ',
    category: 'Identity & Citizen',
    categoryKn: 'ಗುರುತು ಮತ್ತು ನಾಗರಿಕ ಸೇವೆಗಳು',
    description:
      'Guidance and online application preparation for new voter registration (Form 6), constituency transfer, EPIC correction (Form 8), and digital card support.',
    descriptionKn:
      'ಹೊಸ ಮತದಾರರ ನೋಂದಣಿ (ಫಾರ್ಮ್ 6), ಕ್ಷೇತ್ರ ಬದಲಾವಣೆ, ವಿವರ ತಿದ್ದುಪಡಿ (ಫಾರ್ಮ್ 8) ಮತ್ತು ಡಿಜಿಟಲ್ ಕಾರ್ಡ್ ಸಹಾಯಕ್ಕೆ ಆನ್‌ಲೈನ್ ಮಾರ್ಗದರ್ಶನ.',
    requiredDocuments: [
      'Passport-Size Photograph',
      'Age Proof (Birth Certificate, SSLC Marks Card, PAN, or Aadhaar)',
      'Address Proof (Utility Bill, Rent Agreement, or Bank Passbook)',
      'Existing EPIC Number (for Corrections / Transfer)',
    ],
    requiredDocumentsKn: [
      'ಪಾಸ್‌ಪೋರ್ಟ್ ಅಳತೆಯ ಭಾವಚಿತ್ರ',
      'ವಯಸ್ಸಿನ ಪುರಾವೆ (ಜನನ ಪ್ರಮಾಣಪತ್ರ, ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ ಅಂಕಪಟ್ಟಿ, ಪ್ಯಾನ್ ಅಥವಾ ಆಧಾರ್)',
      'ವಿಳಾಸ ಪುರಾವೆ (ಬಿಲ್, ಬಾಡಿಗೆ ಒಪ್ಪಂದ ಅಥವಾ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್)',
      'ಪ್ರಸ್ತುತ ಎಪಿಕ್ ಸಂಖ್ಯೆ (ತಿದ್ದುಪಡಿ / ವರ್ಗಾವಣೆಗಾಗಿ)',
    ],
    estimatedTimeline: '1 – 2 Working Days (Submission)',
    estimatedTimelineKn: '1 – 2 ಕೆಲಸದ ದಿನಗಳು (ಸಲ್ಲಿಕೆ)',
    assistanceFeeNote: 'Service Assistance Fee Confirmed Upon Review',
    assistanceFeeNoteKn: 'ಪರಿಶೀಲನೆಯ ನಂತರ ಸೇವಾ ಶುಲ್ಕ ತಿಳಿಸಲಾಗುವುದು',
  },
  {
    id: 'cyber-passport',
    orderIndex: 4,
    name: 'Passport Assistance',
    nameKn: 'ಪಾಸ್‌ಪೋರ್ಟ್ ಸಹಾಯ ಸೇವೆ',
    category: 'Identity & Citizen',
    categoryKn: 'ಗುರುತು ಮತ್ತು ನಾಗರಿಕ ಸೇವೆಗಳು',
    description:
      'Online application filing support for Fresh Passport, Passport Re-issue, Tatkal guidance, document checklist verification, and PSK appointment scheduling.',
    descriptionKn:
      'ಹೊಸ ಪಾಸ್‌ಪೋರ್ಟ್, ಪಾಸ್‌ಪೋರ್ಟ್ ನವೀಕರಣ, ತತ್ಕಾಲ್ ಮಾರ್ಗದರ್ಶನ, ದಾಖಲೆ ಪರಿಶೀಲನೆ ಮತ್ತು ಪಾಸ್‌ಪೋರ್ಟ್ ಸೇವಾ ಕೇಂದ್ರದ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬುಕಿಂಗ್ ಸಹಾಯ.',
    requiredDocuments: [
      'Aadhaar Card & PAN Card',
      'Date of Birth Proof (Birth Certificate / 10th Marks Card)',
      'Current Address Proof (Bank Statement / Utility Bill / Rental Agreement)',
      'Old Passport Copy (for Re-issue / Renewal)',
    ],
    requiredDocumentsKn: [
      'ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು ಪ್ಯಾನ್ ಕಾರ್ಡ್',
      'ಜನ್ಮ ದಿನಾಂಕ ಪುರಾವೆ (ಜನನ ಪ್ರಮಾಣಪತ್ರ / 10ನೇ ತರಗತಿ ಅಂಕಪಟ್ಟಿ)',
      'ಪ್ರಸ್ತುತ ವಿಳಾಸ ಪುರಾವೆ (ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್ / ಬಿಲ್ / ಬಾಡಿಗೆ ಒಪ್ಪಂದ)',
      'ಹಳೆಯ ಪಾಸ್‌ಪೋರ್ಟ್ ಪ್ರತಿ (ನವೀಕರಣಕ್ಕಾಗಿ)',
    ],
    estimatedTimeline: '1 – 3 Working Days (Booking & Filing)',
    estimatedTimelineKn: '1 – 3 ಕೆಲಸದ ದಿನಗಳು (ಬುಕಿಂಗ್ ಮತ್ತು ಅರ್ಜಿ)',
    assistanceFeeNote: 'Service Assistance Fee Confirmed Upon Review',
    assistanceFeeNoteKn: 'ಪರಿಶೀಲನೆಯ ನಂತರ ಸೇವಾ ಶುಲ್ಕ ತಿಳಿಸಲಾಗುವುದು',
  },
  {
    id: 'cyber-income-cert',
    orderIndex: 5,
    name: 'Income Certificate Assistance',
    nameKn: 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಸಹಾಯ',
    category: 'Certificates & Welfare',
    categoryKn: 'ಪ್ರಮಾಣಪತ್ರಗಳು ಮತ್ತು ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು',
    description:
      'Assistance with compiling household income affidavits, verifying state documentation requirements, scanning supporting records, and preparing certificate applications.',
    descriptionKn:
      'ಕುಟುಂಬದ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರಕ್ಕಾಗಿ ಅಫಿಡವಿಟ್ ಸಿದ್ಧತೆ, ದಾಖಲೆಗಳ ಪರಿಶೀಲನೆ, ಸ್ಕ್ಯಾನಿಂಗ್ ಮತ್ತು ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಲ್ಲಿಕೆ ಸಹಾಯ.',
    requiredDocuments: [
      'Applicant & Parent Aadhaar Cards',
      'Ration Card / Residence Proof',
      'Self-Declaration / Income Proof or Salary Slip',
      'Passport-Size Photograph',
    ],
    requiredDocumentsKn: [
      'ಅರ್ಜಿದಾರರು ಮತ್ತು ಪೋಷಕರ ಆಧಾರ್ ಕಾರ್ಡ್‌ಗಳು',
      'ಪಡಿತರ ಚೀಟಿ (ರೇಷನ್ ಕಾರ್ಡ್) / ವಾಸಸ್ಥಳ ಪುರಾವೆ',
      'ಸ್ವಯಂ ಘೋಷಣೆ ಪತ್ರ / ಆದಾಯ ಪುರಾವೆ ಅಥವಾ ವೇತನ ಚೀಟಿ',
      'ಪಾಸ್‌ಪೋರ್ಟ್ ಅಳತೆಯ ಭಾವಚಿತ್ರ',
    ],
    estimatedTimeline: '2 – 3 Working Days (Filing Support)',
    estimatedTimelineKn: '2 – 3 ಕೆಲಸದ ದಿನಗಳು (ಅರ್ಜಿ ಸಹಾಯ)',
    assistanceFeeNote: 'Service Assistance Fee Confirmed Upon Review',
    assistanceFeeNoteKn: 'ಪರಿಶೀಲನೆಯ ನಂತರ ಸೇವಾ ಶುಲ್ಕ ತಿಳಿಸಲಾಗುವುದು',
  },
  {
    id: 'cyber-caste-cert',
    orderIndex: 6,
    name: 'Caste Certificate Assistance',
    nameKn: 'ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ ಸಹಾಯ',
    category: 'Certificates & Welfare',
    categoryKn: 'ಪ್ರಮಾಣಪತ್ರಗಳು ಮತ್ತು ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು',
    description:
      'Guided online application preparation for Caste / Category certificates including ancestor proof formatting, school leaving verification, and submission support.',
    descriptionKn:
      'ಜಾತಿ ಮತ್ತು ವರ್ಗ ಪ್ರಮಾಣಪತ್ರ ಅರ್ಜಿ ಸಲ್ಲಿಕೆ, ಶಾಲಾ ದಾಖಲೆಗಳ ಪರಿಶೀಲನೆ ಮತ್ತು ಪೋಷಕರ ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ ಉಲ್ಲೇಖದೊಂದಿಗೆ ಆನ್‌ಲೈನ್ ಸಲ್ಲಿಕೆ ಸಹಾಯ.',
    requiredDocuments: [
      'Applicant Aadhaar Card & Ration Card',
      'School Transfer Certificate / Study Certificate Showing Category',
      'Parent or Relative Caste Certificate Reference (if available)',
      'Residence Proof & Photograph',
    ],
    requiredDocumentsKn: [
      'ಅರ್ಜಿದಾರರ ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು ರೇಷನ್ ಕಾರ್ಡ್',
      'ವರ್ಗವನ್ನು ತೋರಿಸುವ ಶಾಲಾ ವರ್ಗಾವಣೆ ಪತ್ರ (TC) / ವ್ಯಾಸಂಗ ಪ್ರಮಾಣಪತ್ರ',
      'ಪೋಷಕರು ಅಥವಾ ಸಂಬಂಧಿಕರ ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ (ಲಭ್ಯವಿದ್ದರೆ)',
      'ವಾಸಸ್ಥಳ ಪುರಾವೆ ಮತ್ತು ಭಾವಚಿತ್ರ',
    ],
    estimatedTimeline: '2 – 3 Working Days (Filing Support)',
    estimatedTimelineKn: '2 – 3 ಕೆಲಸದ ದಿನಗಳು (ಅರ್ಜಿ ಸಹಾಯ)',
    assistanceFeeNote: 'Service Assistance Fee Confirmed Upon Review',
    assistanceFeeNoteKn: 'ಪರಿಶೀಲನೆಯ ನಂತರ ಸೇವಾ ಶುಲ್ಕ ತಿಳಿಸಲಾಗುವುದು',
  },
  {
    id: 'cyber-scholarship',
    orderIndex: 7,
    name: 'Scholarship Application Assistance',
    nameKn: 'ವಿದ್ಯಾರ್ಥಿವೇತನ (ಸ್ಕಾಲರ್‌ಶಿಪ್) ಅರ್ಜಿ ಸಹಾಯ',
    category: 'Certificates & Welfare',
    categoryKn: 'ಪ್ರಮಾಣಪತ್ರಗಳು ಮತ್ತು ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು',
    description:
      'End-to-end online assistance for student scholarship applications, OTR registration support, bonafide document formatting, and renewal tracking.',
    descriptionKn:
      'ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿಗಳು, OTR ನೋಂದಣಿ, ಕಾಲೇಜು ಬೊನಾಫೈಡ್ ದಾಖಲೆ ಸಿದ್ಧತೆ ಮತ್ತು ನವೀಕರಣ ಟ್ರ್ಯಾಕಿಂಗ್‌ಗೆ ಸಂಪೂರ್ಣ ಆನ್‌ಲೈನ್ ಸಹಾಯ.',
    requiredDocuments: [
      'Student Aadhaar Card & Active Bank Passbook (DBT Seeded)',
      'Previous Year Marks Card & Institute Fee Receipt',
      'Bonafide Student Certificate from Institution',
      'Valid Income & Caste Certificates (where applicable)',
    ],
    requiredDocumentsKn: [
      'ವಿದ್ಯಾರ್ಥಿಯ ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು DBT ಸಕ್ರಿಯ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್',
      'ಹಿಂದಿನ ವರ್ಷದ ಅಂಕಪಟ್ಟಿ ಮತ್ತು ಶುಲ್ಕ ಪಾವತಿ ರಸೀದಿ',
      'ಶಿಕ್ಷಣ ಸಂಸ್ಥೆಯಿಂದ ಬೊನಾಫೈಡ್ ವಿದ್ಯಾರ್ಥಿ ಪ್ರಮಾಣಪತ್ರ',
      'ಮಾನ್ಯ ಆದಾಯ ಮತ್ತು ಜಾತಿ ಪ್ರಮಾಣಪತ್ರಗಳು (ಅಗತ್ಯವಿದ್ದಲ್ಲಿ)',
    ],
    estimatedTimeline: '1 – 2 Working Days (Submission)',
    estimatedTimelineKn: '1 – 2 ಕೆಲಸದ ದಿನಗಳು (ಸಲ್ಲಿಕೆ)',
    assistanceFeeNote: 'Service Assistance Fee Confirmed Upon Review',
    assistanceFeeNoteKn: 'ಪರಿಶೀಲನೆಯ ನಂತರ ಸೇವಾ ಶುಲ್ಕ ತಿಳಿಸಲಾಗುವುದು',
  },
  {
    id: 'cyber-govt-scheme',
    orderIndex: 8,
    name: 'Welfare & Citizen Scheme Assistance',
    nameKn: 'ನಾಗರಿಕ ಮತ್ತು ಕಲ್ಯಾಣ ಯೋಜನೆ ಅರ್ಜಿ ಸಹಾಯ',
    category: 'Certificates & Welfare',
    categoryKn: 'ಪ್ರಮಾಣಪತ್ರಗಳು ಮತ್ತು ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು',
    description:
      'Eligibility check guidance and online application assistance for citizen welfare, MSME, pension, health, and financial benefit schemes.',
    descriptionKn:
      'ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು, MSME, ಪಿಂಚಣಿ, ಆರೋಗ್ಯ ಮತ್ತು ನಾಗರಿಕ ಸೌಲಭ್ಯ ಯೋಜನೆಗಳಿಗೆ ಅರ್ಹತೆ ಪರಿಶೀಲನೆ ಮತ್ತು ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಿದ್ಧತೆ ಸಹಾಯ.',
    requiredDocuments: [
      'Aadhaar Card & Active Mobile Number for OTP',
      'Bank Account Passbook Copy',
      'Income / Residence / Category Proof (as per Scheme Criteria)',
      'Scheme-Specific Supporting Certificates',
    ],
    requiredDocumentsKn: [
      'ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು OTP ಗಾಗಿ ಸಕ್ರಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
      'ಬ್ಯಾಂಕ್ ಖಾತೆ ಪಾಸ್‌ಬುಕ್ ಪ್ರತಿ',
      'ಯೋಜನೆಯ ನಿಯಮದಂತೆ ಆದಾಯ / ವಾಸಸ್ಥಳ / ವರ್ಗ ಪುರಾವೆ',
      'ಯೋಜನೆಗೆ ಸಂಬಂಧಿಸಿದ ಇತರ ಪೂರಕ ದಾಖಲೆಗಳು',
    ],
    estimatedTimeline: '1 – 3 Working Days (Filing Support)',
    estimatedTimelineKn: '1 – 3 ಕೆಲಸದ ದಿನಗಳು (ಅರ್ಜಿ ಸಹಾಯ)',
    assistanceFeeNote: 'Service Assistance Fee Confirmed Upon Review',
    assistanceFeeNoteKn: 'ಪರಿಶೀಲನೆಯ ನಂತರ ಸೇವಾ ಶುಲ್ಕ ತಿಳಿಸಲಾಗುವುದು',
  },
  {
    id: 'cyber-online-form',
    orderIndex: 9,
    name: 'Online Form Filling',
    nameKn: 'ಆನ್‌ಲೈನ್ ಫಾರ್ಮ್ ಭರ್ತಿ ಸೇವೆ',
    category: 'Forms & Digital Docs',
    categoryKn: 'ಫಾರ್ಮ್‌ಗಳು ಮತ್ತು ಡಿಜಿಟಲ್ ದಾಖಲೆಗಳು',
    description:
      'Accurate online form filling assistance for college admissions, university exams, competitive recruitments, employment applications, and institutional registrations.',
    descriptionKn:
      'ಕಾಲೇಜು ಪ್ರವೇಶ, ವಿಶ್ವವಿದ್ಯಾಲಯ ಪರೀಕ್ಷೆಗಳು, ಸ್ಪರ್ಧಾತ್ಮಕ ನೇಮಕಾತಿ ಪರೀಕ್ಷೆಗಳು, ಉದ್ಯೋಗ ಅರ್ಜಿ ಮತ್ತು ನೋಂದಣಿಗಳಿಗೆ ನಿಖರವಾದ ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಭರ್ತಿ ಸಹಾಯ.',
    requiredDocuments: [
      'Applicant Educational Certificates (10th / 12th / Degree Marks Cards)',
      'Recent Passport Photograph & Signature (Scanned)',
      'ID Proof (Aadhaar / PAN / Voter ID)',
      'Notification Details & Registration Credentials',
    ],
    requiredDocumentsKn: [
      'ಶೈಕ್ಷಣಿಕ ಅಂಕಪಟ್ಟಿಗಳು (10ನೇ / 12ನೇ / ಪದವಿ)',
      'ಇತ್ತೀಚಿನ ಪಾಸ್‌ಪೋರ್ಟ್ ಫೋಟೋ ಮತ್ತು ಸಹಿ (ಸ್ಕ್ಯಾನ್)',
      'ಗುರುತಿನ ಚೀಟಿ (ಆಧಾರ್ / ಪ್ಯಾನ್ / ವೋಟರ್ ಐಡಿ)',
      'ಅಧಿಸೂಚನೆ ಮತ್ತು ನೋಂದಣಿ ವಿವರಗಳು',
    ],
    estimatedTimeline: 'Same Day – 24 Hours',
    estimatedTimelineKn: 'ಅದೇ ದಿನ – 24 ಗಂಟೆಗಳಲ್ಲಿ',
    assistanceFeeNote: 'Service Assistance Fee Confirmed Upon Review',
    assistanceFeeNoteKn: 'ಪರಿಶೀಲನೆಯ ನಂತರ ಸೇವಾ ಶುಲ್ಕ ತಿಳಿಸಲಾಗುವುದು',
  },
  {
    id: 'cyber-doc-upload',
    orderIndex: 10,
    name: 'Document Upload Assistance',
    nameKn: 'ದಾಖಲೆ ಅಪ್‌ಲೋಡ್ ಸಹಾಯ',
    category: 'Forms & Digital Docs',
    categoryKn: 'ಫಾರ್ಮ್‌ಗಳು ಮತ್ತು ಡಿಜಿಟಲ್ ದಾಖಲೆಗಳು',
    description:
      'Precision scanning, DPI calibration, KB/MB file resizing, PDF merging, and photo/signature dimension formatting to meet strict application upload specifications.',
    descriptionKn:
      'ಅರ್ಜಿ ನಿಯಮಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ನಿಖರ ಸ್ಕ್ಯಾನಿಂಗ್, DPI ಹೊಂದಾಣಿಕೆ, KB/MB ಗಾತ್ರ ಕಡಿತ, PDF ಜೋಡಣೆ ಮತ್ತು ಫೋಟೋ/ಸಹಿ ಅಳತೆ ಸರಿಪಡಿಸುವ ಸಹಾಯ.',
    requiredDocuments: [
      'Original Clear Scans or Photos of Required Documents',
      'Target Upload Size / Dimension Instructions (DPI, KB limit, PDF/JPG)',
      'Signature on Plain White Paper (if photo/sign formatting needed)',
    ],
    requiredDocumentsKn: [
      'ಅಗತ್ಯ ದಾಖಲೆಗಳ ಸ್ಪಷ್ಟ ಮೂಲ ಸ್ಕ್ಯಾನ್ ಅಥವಾ ಫೋಟೋಗಳು',
      'ಅಪ್‌ಲೋಡ್ ಗಾತ್ರ / ಅಳತೆ ವಿವರ (DPI, KB ಮಿತಿ, PDF/JPG)',
      'ಬಿಳಿ ಕಾಗದದ ಮೇಲೆ ಸಹಿ (ಫೋಟೋ/ಸಹಿ ಹೊಂದಾಣಿಕೆ ಬೇಕಿದ್ದರೆ)',
    ],
    estimatedTimeline: 'Same Day – Within Hours',
    estimatedTimelineKn: 'ಅದೇ ದಿನ – ಕೆಲವೇ ಗಂಟೆಗಳಲ್ಲಿ',
    assistanceFeeNote: 'Service Assistance Fee Confirmed Upon Review',
    assistanceFeeNoteKn: 'ಪರಿಶೀಲನೆಯ ನಂತರ ಸೇವಾ ಶುಲ್ಕ ತಿಳಿಸಲಾಗುವುದು',
  },
  {
    id: 'cyber-digital-doc',
    orderIndex: 11,
    name: 'Digital Document Services',
    nameKn: 'ಡಿಜಿಟಲ್ ದಾಖಲೆ ಸೇವೆಗಳು',
    category: 'Forms & Digital Docs',
    categoryKn: 'ಫಾರ್ಮ್‌ಗಳು ಮತ್ತು ಡಿಜಿಟಲ್ ದಾಖಲೆಗಳು',
    description:
      'Professional formatting for digital affidavits, resume-to-PDF packages, KYC bundle preparation, digital record retrieval guidance, and printable layouts.',
    descriptionKn:
      'ಡಿಜಿಟಲ್ ಅಫಿಡವಿಟ್‌ಗಳು, PDF ದಾಖಲೆ ಪ್ಯಾಕೇಜ್‌ಗಳು, KYC ಬಂಡಲ್ ಸಿದ್ಧತೆ, ಡಿಜಿಟಲ್ ದಾಖಲೆ ಪಡೆಯುವ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಪ್ರಿಂಟ್ ಸಿದ್ಧ ದಾಖಲೆ ವಿನ್ಯಾಸ.',
    requiredDocuments: [
      'Source Documents or Draft Content to Digitally Format',
      'ID / Registered Mobile Access (for Guidance)',
      'Specific Output Layout or Print Size Requirements',
    ],
    requiredDocumentsKn: [
      'ಡಿಜಿಟಲ್ ವಿನ್ಯಾಸಗೊಳಿಸಬೇಕಾದ ಮೂಲ ದಾಖಲೆಗಳು ಅಥವಾ ಮಾಹಿತಿ',
      'ಗುರುತಿನ ಚೀಟಿ / ನೋಂದಾಯಿತ ಮೊಬೈಲ್ (ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ)',
      'ಅಗತ್ಯವಿರುವ ಔಟ್‌ಪುಟ್ ಅಥವಾ ಪ್ರಿಂಟ್ ಗಾತ್ರದ ವಿವರ',
    ],
    estimatedTimeline: 'Same Day – 24 Hours',
    estimatedTimelineKn: 'ಅದೇ ದಿನ – 24 ಗಂಟೆಗಳಲ್ಲಿ',
    assistanceFeeNote: 'Service Assistance Fee Confirmed Upon Review',
    assistanceFeeNoteKn: 'ಪರಿಶೀಲನೆಯ ನಂತರ ಸೇವಾ ಶುಲ್ಕ ತಿಳಿಸಲಾಗುವುದು',
  },
];

export function getLocalizedCyberService(item: CyberServiceItem, lang: Language) {
  if (lang === 'en') {
    return item;
  }
  return {
    ...item,
    displayName: item.nameKn,
    displayCategory: item.categoryKn,
    displayDescription: item.descriptionKn,
    displayRequiredDocuments: item.requiredDocumentsKn,
    displayEstimatedTimeline: item.estimatedTimelineKn,
    displayAssistanceFeeNote: item.assistanceFeeNoteKn,
  };
}
