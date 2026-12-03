export type Role = 'customer' | 'admin' | 'guest';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  role: Role;
  avatar?: string;
  createdAt: string;
  isEmailVerified?: boolean;
}

export type ServiceCategory = 
  | 'development' 
  | 'design' 
  | 'ai' 
  | 'marketing' 
  | 'document' 
  | 'consulting';

export interface Service {
  id: string;
  title: string;
  slug: string;
  category: ServiceCategory;
  shortDescription: string;
  description: string;
  features: string[];
  deliverables: string[];
  basePrice: number; // in INR
  advancePercentage: number; // default 40 or 50%
  turnaroundDays: number;
  popular?: boolean;
  iconName: string;
}

export type WorkflowTimelineStatus = 
  | 'Requirement Received'
  | 'AI Processing'
  | 'Admin Review'
  | 'Preview Sent'
  | 'Revision'
  | 'Approved'
  | 'Payment Verified'
  | 'Final Delivery';

export type OrderStatus = 
  | 'requirement_received'
  | 'ai_processing'
  | 'admin_review'
  | 'preview_sent'
  | 'revision'
  | 'approved'
  | 'payment_verified'
  | 'final_delivery'
  | 'pending_advance' 
  | 'pending_verification' 
  | 'requirements_review' 
  | 'in_progress' 
  | 'draft_ready_for_admin' 
  | 'preview_ready' 
  | 'revision_requested' 
  | 'qa_review' 
  | 'pending_balance' 
  | 'completed' 
  | 'cancelled';

export interface PaymentSubmission {
  id: string;
  type: 'advance' | 'balance';
  utrNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  amount: number;
  upiIdUsed: string;
  screenshotUrl?: string;
  screenshotName?: string;
  submittedAt: string;
  status: 'pending_verification' | 'verified' | 'rejected';
  adminNotes?: string;
  verifiedAt?: string;
}

export interface AIDraft {
  id: string;
  version: number;
  generatedAt: string;
  title: string;
  summary: string;
  content: string; // The draft code / copy / layout / specs
  previewImageUrl?: string;
  lowResQualityNotice: string;
  adminStatus: 'pending_review' | 'approved' | 'changes_requested';
  adminNotes?: string;
  adminApprovedAt?: string;
  customerFeedback?: string;
  customerApproved?: boolean;
  customerApprovedAt?: string;
}

export interface OrderFile {
  id: string;
  name: string;
  size: string;
  uploadedAt: string;
  uploadedBy: 'customer' | 'admin';
  url: string;
  type: string;
}

export interface Milestone {
  id: string;
  title: string;
  status: 'pending' | 'active' | 'completed';
  date?: string;
  description: string;
}

export interface Order {
  id: string;
  orderNumber: string; // e.g. SNV-2026-1042
  serviceId: string;
  serviceTitle: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  requirements: string;
  totalAmount: number;
  advanceAmount: number;
  remainingAmount: number;
  isAdvancePaid: boolean;
  isBalancePaid: boolean;
  status: OrderStatus;
  progressPercentage: number;
  milestones: Milestone[];
  files: OrderFile[];
  deliverables: OrderFile[];
  aiDrafts?: AIDraft[];
  activeDraftVersion?: number;
  previewUnlockedForCustomer?: boolean;
  revisionNotes?: string[];
  lastRevisionRequest?: string;
  paymentSubmission?: PaymentSubmission;
  notes?: string;
  invoiceId?: string;
  workflowStage?: WorkflowTimelineStatus;
  adminReviewNotes?: string;
  finalFilesReleased?: boolean;
  finalFilesReleasedAt?: string;
  collectedAssets?: {
    brandName?: string;
    tagline?: string;
    targetAudience?: string;
    colorPalette?: string[];
    logoUploaded?: boolean;
    referenceLinks?: string[];
    serviceSpecificAnswers?: Record<string, string>;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string; // e.g. INV-SNV-2026-089
  orderId: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress?: string;
  serviceTitle: string;
  totalAmount: number;
  advancePaid: number;
  balancePaid: number;
  taxGst: number; // 18% GST in India
  paymentMethod: string;
  paymentStatus: 'advance_paid' | 'fully_paid' | 'pending';
  issuedAt: string;
  paidAt?: string;
}

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  subject: string;
  category: string;
  priority: 'low' | 'medium' | 'high';
  status: 'open' | 'in_progress' | 'resolved';
  messages: {
    id: string;
    sender: 'customer' | 'admin' | 'ai_assistant';
    senderName: string;
    text: string;
    timestamp: string;
  }[];
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'order' | 'payment' | 'delivery' | 'support' | 'system' | 'review';
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  category: string;
  description: string;
  image: string;
  deliverables: string[];
  metrics: string;
  linkText?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  author: string;
  content: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface CustomerProfile {
  id: string;
  user_id: string;
  company_name: string;
  gstin?: string;
  billing_address: string;
  city: string;
  state: string;
  pincode: string;
  total_spent: number;
  orders_count: number;
  verified_at?: string;
  created_at: string;
  updated_at: string;
}

export interface Payment {
  id: string;
  payment_number: string;
  order_id: string;
  invoice_id?: string;
  customer_id: string;
  customer_name?: string;
  customer_email?: string;
  customer_phone?: string;
  amount: number;
  currency: 'INR';
  payment_type: 'advance' | 'balance' | 'full';
  payment_method: 'upi' | 'card' | 'netbanking' | 'wallet';
  transaction_reference: string;
  utr_number?: string;
  status: 'pending' | 'pending_verification' | 'success' | 'failed' | 'refunded';
  gateway: string;
  screenshot_url?: string;
  screenshot_name?: string;
  receipt_url?: string;
  verification_notes?: string;
  verified_by?: string;
  verified_at?: string;
  paid_at: string;
  created_at: string;
}

export interface Review {
  id: string;
  order_id: string;
  service_id: string;
  customer_id: string;
  customer_name: string;
  customer_company?: string;
  rating: number;
  headline: string;
  review_text: string;
  admin_response?: string | null;
  is_verified_order: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

