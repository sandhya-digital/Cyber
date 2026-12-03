/**
 * Sandhya Enterprises Database Architecture & Schema Specification
 * Legal Entity: Sandhya Enterprises
 * Platform: Sandhya Enterprises – Smart Digital Solutions for Everyone
 * 
 * Scalable relational schema supporting Users, Customers, Services, Orders,
 * Payments, Files, Reviews, and Notifications with referential integrity.
 */

export type UserRole = 'customer' | 'admin' | 'staff';
export type UserStatus = 'active' | 'suspended' | 'unverified';
export type ServiceCategory = 'development' | 'design' | 'ai' | 'marketing' | 'document' | 'consulting';
export type OrderStatus = 'pending_advance' | 'pending_verification' | 'in_progress' | 'qa_review' | 'pending_balance' | 'completed' | 'cancelled';
export type PaymentType = 'advance' | 'balance' | 'full';
export type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'wallet';
export type PaymentStatus = 'pending' | 'pending_verification' | 'success' | 'failed' | 'refunded';
export type FileCategory = 'requirement_brief' | 'design_asset' | 'staging_preview' | 'production_master' | 'invoice_pdf';
export type NotificationType = 'order' | 'payment' | 'delivery' | 'support' | 'system' | 'review';

// 1. Users Table
export interface UserEntity {
  id: string; // e.g. usr_101
  email: string;
  password_hash: string;
  name: string;
  phone: string;
  role: UserRole;
  status: UserStatus;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

// 2. Customers Table (Profile & Business details linked 1:1 with User)
export interface CustomerProfileEntity {
  id: string; // e.g. cust_101
  user_id: string; // Foreign Key -> users.id
  company_name: string;
  gstin?: string; // 15-character Indian Goods & Services Tax ID
  billing_address: string;
  city: string;
  state: string; // e.g. Karnataka, Maharashtra, Delhi NCR
  pincode: string;
  total_spent: number; // in INR
  orders_count: number;
  verified_at?: string;
  created_at: string;
  updated_at: string;
}

// 3. Services Table
export interface ServiceEntity {
  id: string; // e.g. srv_web_dev
  slug: string;
  title: string;
  category: ServiceCategory;
  short_description: string;
  description: string;
  features: string[];
  deliverables: string[];
  base_price: number; // in INR
  advance_percentage: number; // default 50%
  turnaround_days: number;
  popular: boolean;
  icon_name: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// 4. Orders Table
export interface OrderMilestoneEntity {
  id: string;
  title: string;
  status: 'pending' | 'active' | 'completed';
  date?: string;
  description: string;
}

export interface OrderEntity {
  id: string; // e.g. ord_101
  order_number: string; // e.g. SNV-2026-1042
  customer_id: string; // Foreign Key -> customers.id or users.id
  service_id: string; // Foreign Key -> services.id
  service_title: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  requirements: string;
  total_amount: number;
  advance_amount: number;
  remaining_amount: number;
  is_advance_paid: boolean;
  is_balance_paid: boolean;
  status: OrderStatus;
  progress_percentage: number;
  milestones: OrderMilestoneEntity[];
  invoice_id?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

// 5. Payments Table (Escrow, Advance & Balance Ledger)
export interface PaymentEntity {
  id: string; // e.g. pay_101
  payment_number: string; // e.g. PAY-SNV-2026-8941
  order_id: string; // Foreign Key -> orders.id
  invoice_id?: string; // Foreign Key -> invoices.id
  customer_id: string; // Foreign Key -> users.id
  customer_name?: string;
  customer_email?: string;
  customer_phone?: string;
  amount: number; // in INR
  currency: 'INR';
  payment_type: PaymentType;
  payment_method: PaymentMethod;
  transaction_reference: string; // e.g. UPI RRN or Bank Auth Code
  utr_number?: string;
  status: PaymentStatus;
  gateway: string; // e.g. 'Manual UPI Transfer', 'UPI Instant Escrow'
  screenshot_url?: string;
  screenshot_name?: string;
  receipt_url?: string;
  verification_notes?: string;
  verified_by?: string;
  verified_at?: string;
  paid_at: string;
  created_at: string;
}

// 6. Files Table (Requirements, Staging & Master Deliverables)
export interface FileEntity {
  id: string; // e.g. fil_101
  order_id: string; // Foreign Key -> orders.id
  user_id: string; // Foreign Key -> users.id
  file_name: string;
  file_size: string; // Human readable, e.g. "42.5 MB"
  file_size_bytes: number;
  mime_type: string;
  file_category: FileCategory;
  storage_path: string;
  download_url: string;
  checksum: string;
  uploaded_by: 'customer' | 'admin';
  is_locked: boolean; // Locked until full balance payment
  created_at: string;
}

// 7. Reviews Table (Ratings & Verified Client Feedback)
export interface ReviewEntity {
  id: string; // e.g. rev_101
  order_id: string; // Foreign Key -> orders.id (1:1 per order)
  service_id: string; // Foreign Key -> services.id
  customer_id: string; // Foreign Key -> users.id
  customer_name: string;
  customer_company?: string;
  rating: number; // 1 to 5 stars
  headline: string;
  review_text: string;
  admin_response?: string | null;
  is_verified_order: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

// 8. Notifications Table
export interface NotificationEntity {
  id: string; // e.g. notif_101
  user_id: string; // Foreign Key -> users.id or 'all'
  title: string;
  message: string;
  type: NotificationType;
  read: boolean;
  action_url?: string;
  metadata?: Record<string, any>;
  created_at: string;
}

// Database Schema Metadata
export interface DatabaseSchemaInfo {
  version: string;
  dialect: 'PostgreSQL' | 'Relational Memory Engine';
  legalEntity: string;
  helpline: string;
  tables: {
    name: string;
    description: string;
    primaryKey: string;
    foreignKeys: string[];
    indexes: string[];
    recordCount: number;
  }[];
}
