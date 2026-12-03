import { Order, Invoice, SupportTicket, Notification, User } from '../types';
import { PORTFOLIO_SAAS_URL, PORTFOLIO_BRAND_URL } from '../utils/assets';

export const INITIAL_USERS: User[] = [
  {
    id: 'user-demo-customer',
    name: 'Rohan Sharma',
    email: 'rohan.sharma@apextech.in',
    phone: '+91 98201 54321',
    company: 'Apex Digital Solutions Bengaluru',
    role: 'customer',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    createdAt: '2026-09-15T10:00:00.000Z',
    isEmailVerified: true
  },
  {
    id: 'user-demo-admin',
    name: 'Sandhya Enterprises Admin',
    email: 'admin@sandhyaenterprises.in',
    phone: '+91 8073407706',
    company: 'Sandhya Enterprises Operations',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    createdAt: '2026-01-01T08:00:00.000Z',
    isEmailVerified: true
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-101',
    orderNumber: 'SNV-2026-1042',
    serviceId: 'web-dev',
    serviceTitle: 'Website Development',
    customerId: 'user-demo-customer',
    customerName: 'Rohan Sharma',
    customerEmail: 'rohan.sharma@apextech.in',
    customerPhone: '+91 98201 54321',
    requirements: 'Modern corporate SaaS web application with dark/light mode, responsive tablet and mobile views, contact inquiry API, and high-performance loading for our Bengaluru branch.',
    totalAmount: 24999,
    advanceAmount: 12499.5,
    remainingAmount: 12499.5,
    isAdvancePaid: true,
    isBalancePaid: false,
    status: 'in_progress',
    progressPercentage: 65,
    milestones: [
      { id: 'm-1', title: 'Requirements & Architecture Plan', status: 'completed', date: '2026-10-24', description: 'Technical scope, wireframes, and design system approved.' },
      { id: 'm-2', title: '50% Advance Escrow Settlement', status: 'completed', date: '2026-10-25', description: 'Advance payment of ₹12,500 settled via UPI (Ref: UPI-983210).' },
      { id: 'm-3', title: 'Frontend UI & Responsive Build', status: 'active', date: '2026-10-29', description: 'React component tree, styling, and animations currently being wired.' },
      { id: 'm-4', title: 'QA Audit & Client Preview', status: 'pending', description: 'Cross-browser testing, Core Web Vitals audit, and live preview review.' },
      { id: 'm-5', title: 'Final Settlement & Production Handover', status: 'pending', description: 'Remaining balance payment unlocks full git repository & domain DNS switch.' }
    ],
    files: [
      {
        id: 'f-1',
        name: 'Apex_Brand_Guidelines_2026.pdf',
        size: '2.4 MB',
        uploadedAt: '2026-10-24',
        uploadedBy: 'customer',
        url: '#',
        type: 'application/pdf'
      },
      {
        id: 'f-2',
        name: 'Sitemap_Requirements.docx',
        size: '450 KB',
        uploadedAt: '2026-10-24',
        uploadedBy: 'customer',
        url: '#',
        type: 'document'
      }
    ],
    deliverables: [],
    aiDrafts: [
      {
        id: 'draft-101-v1',
        version: 1,
        generatedAt: '2026-10-29T14:30:00.000Z',
        title: 'Draft v1: Corporate SaaS Architecture & Mobile Layout',
        summary: 'Initial responsive web prototype prepared by our studio team. Sent strictly to Sandhya Enterprises Admin Dashboard for internal QA and validation.',
        content: `SANDHYA ENTERPRISES INTERNAL QA DRAFT v1
--------------------------------------------------
Project: Website Development
Client: Rohan Sharma (Apex Digital Solutions Bengaluru)
Target: Enterprise Responsive SaaS

1. FRONTEND ARCHITECTURE:
- Modern React 19 SPA framework with Tailwind CSS design tokens
- Sub-second dynamic hydration, responsive navigation, dark/light theme persistence
- Dedicated Indian Business WhatsApp quick-chat & GST tax invoice billing hooks

2. COMPONENT BLUEPRINT:
- Hero Module: High-conversion headline, verifiable trust anchors, instant action buttons
- Solutions Grid: Responsive 3-card layout with hover micro-interactions
- Protected Staging Preview Pipeline: Low-res review layer with watermarked security

3. INTERNAL QA CHECKPOINTS (Admin Review Required):
[ ] Test mobile viewport at 375px and 414px
[ ] Validate contact form validation schemas
[ ] Verify watermark overlay before releasing preview to client`,
        previewImageUrl: PORTFOLIO_SAAS_URL,
        lowResQualityNotice: 'Low-Resolution 480p Watermarked Preview — Confidential Review Draft',
        adminStatus: 'pending_review',
      }
    ],
    activeDraftVersion: 1,
    previewUnlockedForCustomer: false,
    invoiceId: 'inv-101',
    createdAt: '2026-10-24T11:20:00.000Z',
    updatedAt: '2026-10-29T16:45:00.000Z'
  },
  {
    id: 'ord-102',
    orderNumber: 'SNV-2026-1038',
    serviceId: 'ui-ux',
    serviceTitle: 'UI/UX Design',
    customerId: 'user-demo-customer',
    customerName: 'Rohan Sharma',
    customerEmail: 'rohan.sharma@apextech.in',
    customerPhone: '+91 98201 54321',
    requirements: 'Figma high-fidelity prototype for mobile delivery tracker and dispatch agent console.',
    totalAmount: 18999,
    advanceAmount: 9499.5,
    remainingAmount: 9499.5,
    isAdvancePaid: true,
    isBalancePaid: false,
    status: 'preview_ready',
    progressPercentage: 75,
    milestones: [
      { id: 'm-21', title: 'Discovery & User Journey Maps', status: 'completed', date: '2026-10-18', description: 'User personas and dispatch flow mapped out.' },
      { id: 'm-22', title: 'Advance Payment Received', status: 'completed', date: '2026-10-19', description: '₹9,500 advance settled.' },
      { id: 'm-23', title: 'Initial Draft Prepared & Admin QA Approved', status: 'completed', date: '2026-10-27', description: 'Admin verified initial draft and approved watermarked preview for customer.' },
      { id: 'm-24', title: 'Customer Preview & Revisions Review', status: 'active', date: '2026-10-29', description: 'Watermarked preview ready for customer approval or revision requests.' },
      { id: 'm-25', title: 'Balance Settlement & Production Release', status: 'pending', description: 'Pay remaining ₹9,499.50 after preview approval to unlock unwatermarked master assets.' }
    ],
    files: [
      {
        id: 'f-21',
        name: 'Wireframe_Sketches.png',
        size: '1.8 MB',
        uploadedAt: '2026-10-18',
        uploadedBy: 'customer',
        url: '#',
        type: 'image/png'
      }
    ],
    aiDrafts: [
      {
        id: 'draft-102-v1',
        version: 1,
        generatedAt: '2026-10-27T10:00:00.000Z',
        title: 'Draft v1: Mobile Delivery Tracker & Dispatch Console Wireframes',
        summary: 'Admin-approved initial UI/UX prototype. Watermarked preview published for client evaluation.',
        content: `SANDHYA ENTERPRISES UI/UX SPECIFICATION & WIREFRAME
--------------------------------------------------
Project: UI/UX Design System
Client: Rohan Sharma
Deliverable: Figma Design System & Prototype

1. DISPATCH AGENT WORKFLOW:
- Real-time map viewport with route optimization overlay
- Package scan and OTP delivery verification modal
- Offline-first cache sync with automated reconnect

2. CLIENT REVIEW INSTRUCTIONS:
- Review the layout and screen progression below.
- You can either Approve this preview to proceed to final settlement, or Request Revisions if you need adjustments.`,
        previewImageUrl: PORTFOLIO_BRAND_URL,
        lowResQualityNotice: 'Low-Resolution 480p Watermarked Preview — Confidential Review Draft',
        adminStatus: 'approved',
        adminNotes: 'QA audit passed: layout and mobile interaction tokens meet Sandhya Enterprises standards. Released watermarked preview to client.',
        adminApprovedAt: '2026-10-28T09:00:00.000Z',
      }
    ],
    activeDraftVersion: 1,
    previewUnlockedForCustomer: true,
    deliverables: [
      {
        id: 'del-1',
        name: 'Sandhya_Enterprises_Figma_Handoff_Master_v2.fig',
        size: '48.2 MB',
        uploadedAt: '2026-10-29',
        uploadedBy: 'admin',
        url: '#',
        type: 'application/octet-stream'
      },
      {
        id: 'del-2',
        name: 'Design_Tokens_And_SVG_Export.zip',
        size: '12.4 MB',
        uploadedAt: '2026-10-29',
        uploadedBy: 'admin',
        url: '#',
        type: 'application/zip'
      }
    ],
    invoiceId: 'inv-102',
    createdAt: '2026-10-18T09:15:00.000Z',
    updatedAt: '2026-10-29T18:00:00.000Z'
  },
  {
    id: 'ord-103',
    orderNumber: 'SNV-2026-0985',
    serviceId: 'logo-branding',
    serviceTitle: 'Logo & Brand Identity',
    customerId: 'user-demo-customer',
    customerName: 'Rohan Sharma',
    customerEmail: 'rohan.sharma@apextech.in',
    customerPhone: '+91 98201 54321',
    requirements: 'Minimalist logo mark and brand identity guide for an architectural and interiors brand in Bengaluru.',
    totalAmount: 9999,
    advanceAmount: 4999.5,
    remainingAmount: 0,
    isAdvancePaid: true,
    isBalancePaid: true,
    status: 'completed',
    progressPercentage: 100,
    milestones: [
      { id: 'm-31', title: 'Creative Brief & Concept Moodboard', status: 'completed', date: '2026-10-02', description: 'Brand values aligned.' },
      { id: 'm-32', title: 'Advance Escrow Paid', status: 'completed', date: '2026-10-03', description: '₹5,000 advance received.' },
      { id: 'm-33', title: 'Concept Presentation & Selection', status: 'completed', date: '2026-10-06', description: 'Option B selected with geometric monogram.' },
      { id: 'm-34', title: 'Final Balance Settlement', status: 'completed', date: '2026-10-08', description: '₹4,999.50 paid in full.' },
      { id: 'm-35', title: 'Master Assets & Copyright Released', status: 'completed', date: '2026-10-08', description: 'All AI, EPS, SVG vector formats delivered.' }
    ],
    files: [],
    deliverables: [
      {
        id: 'del-31',
        name: 'FORMA_Brand_Identity_Master_Package.zip',
        size: '64.8 MB',
        uploadedAt: '2026-10-08',
        uploadedBy: 'admin',
        url: '#',
        type: 'application/zip'
      },
      {
        id: 'del-32',
        name: 'Brand_Guidelines_Book_2026.pdf',
        size: '14.1 MB',
        uploadedAt: '2026-10-08',
        uploadedBy: 'admin',
        url: '#',
        type: 'application/pdf'
      }
    ],
    invoiceId: 'inv-103',
    createdAt: '2026-10-02T14:30:00.000Z',
    updatedAt: '2026-10-08T11:00:00.000Z'
  }
];

export const INITIAL_INVOICES: Invoice[] = [
  {
    id: 'inv-101',
    invoiceNumber: 'INV-SNV-2026-1042',
    orderId: 'ord-101',
    orderNumber: 'SNV-2026-1042',
    customerName: 'Rohan Sharma',
    customerEmail: 'rohan.sharma@apextech.in',
    customerPhone: '+91 98201 54321',
    customerAddress: '402, MG Road Tech Plaza, Indiranagar, Bengaluru, KA 560038',
    serviceTitle: 'Website Development (50% Advance)',
    totalAmount: 24999,
    advancePaid: 12499.5,
    balancePaid: 0,
    taxGst: 3813.4,
    paymentMethod: 'UPI (GPay - Ref: UPI-983210)',
    paymentStatus: 'advance_paid',
    issuedAt: '2026-10-25T11:00:00.000Z',
    paidAt: '2026-10-25T11:05:00.000Z'
  },
  {
    id: 'inv-102',
    invoiceNumber: 'INV-SNV-2026-1038',
    orderId: 'ord-102',
    orderNumber: 'SNV-2026-1038',
    customerName: 'Rohan Sharma',
    customerEmail: 'rohan.sharma@apextech.in',
    customerPhone: '+91 98201 54321',
    customerAddress: '402, MG Road Tech Plaza, Indiranagar, Bengaluru, KA 560038',
    serviceTitle: 'UI/UX Design (50% Advance)',
    totalAmount: 18999,
    advancePaid: 9499.5,
    balancePaid: 0,
    taxGst: 2898.15,
    paymentMethod: 'Net Banking (HDFC Bank - Ref: HDFC-44129)',
    paymentStatus: 'advance_paid',
    issuedAt: '2026-10-19T09:30:00.000Z',
    paidAt: '2026-10-19T09:35:00.000Z'
  },
  {
    id: 'inv-103',
    invoiceNumber: 'INV-SNV-2026-0985',
    orderId: 'ord-103',
    orderNumber: 'SNV-2026-0985',
    customerName: 'Rohan Sharma',
    customerEmail: 'rohan.sharma@apextech.in',
    customerPhone: '+91 98201 54321',
    customerAddress: '402, MG Road Tech Plaza, Indiranagar, Bengaluru, KA 560038',
    serviceTitle: 'Logo & Brand Identity (Fully Paid)',
    totalAmount: 9999,
    advancePaid: 4999.5,
    balancePaid: 4999.5,
    taxGst: 1525.27,
    paymentMethod: 'RuPay Corporate Card',
    paymentStatus: 'fully_paid',
    issuedAt: '2026-10-03T10:00:00.000Z',
    paidAt: '2026-10-08T11:00:00.000Z'
  }
];

export const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: 'tkt-1',
    ticketNumber: 'TCK-2026-041',
    customerId: 'user-demo-customer',
    customerName: 'Rohan Sharma',
    customerEmail: 'rohan.sharma@apextech.in',
    subject: 'Requesting staging link for Website Development project',
    category: 'Website Development',
    priority: 'medium',
    status: 'in_progress',
    messages: [
      {
        id: 'msg-1',
        sender: 'customer',
        senderName: 'Rohan Sharma',
        text: 'Hi Sandhya Enterprises team, could you please provide the preview link for our frontend build so our stakeholders can review the typography and mobile layout?',
        timestamp: '2026-10-28T14:10:00.000Z'
      },
      {
        id: 'msg-2',
        sender: 'admin',
        senderName: 'Sandhya Enterprises Tech Lead',
        text: 'Hello Rohan! The responsive build is currently undergoing QA cross-browser checks. We will provide the staging URL along with Milestone 4 by tomorrow afternoon.',
        timestamp: '2026-10-28T15:30:00.000Z'
      }
    ],
    createdAt: '2026-10-28T14:10:00.000Z',
    updatedAt: '2026-10-28T15:30:00.000Z'
  }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif-1',
    userId: 'user-demo-customer',
    title: 'Milestone 3 in Progress',
    message: 'Frontend UI & Responsive Build is underway for order SNV-2026-1042.',
    type: 'order',
    read: false,
    createdAt: '2026-10-29T10:00:00.000Z',
    link: 'orders'
  },
  {
    id: 'notif-2',
    userId: 'user-demo-customer',
    title: 'Deliverables Ready for Review',
    message: 'UI/UX Design package for SNV-2026-1038 is ready. Pay the remaining balance to download the master Figma files.',
    type: 'delivery',
    read: false,
    createdAt: '2026-10-29T18:00:00.000Z',
    link: 'orders'
  },
  {
    id: 'notif-3',
    userId: 'user-demo-customer',
    title: 'Advance Payment Confirmed',
    message: 'Your payment of ₹12,499.50 for Website Development has been credited.',
    type: 'payment',
    read: true,
    createdAt: '2026-10-25T11:05:00.000Z',
    link: 'invoices'
  }
];
