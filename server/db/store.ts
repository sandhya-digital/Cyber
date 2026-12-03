import { User, Service, Order, Invoice, SupportTicket, Notification } from '../../src/types';
import { SERVICES_LIST } from '../../src/data/servicesData';
import { INITIAL_USERS, INITIAL_ORDERS, INITIAL_INVOICES, INITIAL_TICKETS, INITIAL_NOTIFICATIONS } from '../../src/data/initialData';
import { 
  CustomerProfileEntity, 
  PaymentEntity, 
  FileEntity, 
  ReviewEntity, 
  DatabaseSchemaInfo 
} from './schema.js';
import { 
  INITIAL_CUSTOMERS, 
  INITIAL_PAYMENTS, 
  INITIAL_FILES, 
  INITIAL_REVIEWS 
} from './initialData.js';

export interface DbUser extends User {
  passwordHash: string;
}

class DatabaseStore {
  // Core 8 Database Collections
  public users: DbUser[];
  public customers: CustomerProfileEntity[];
  public services: Service[];
  public orders: Order[];
  public payments: PaymentEntity[];
  public files: FileEntity[];
  public reviews: ReviewEntity[];
  public notifications: Notification[];

  // Supporting Collections
  public invoices: Invoice[];
  public tickets: SupportTicket[];

  constructor() {
    this.users = INITIAL_USERS.map((u) => ({
      ...u,
      passwordHash: 'senvix2026secure',
    }));
    this.customers = [...INITIAL_CUSTOMERS];
    this.services = [...SERVICES_LIST];
    this.orders = [...INITIAL_ORDERS];
    this.payments = [...INITIAL_PAYMENTS];
    this.files = [...INITIAL_FILES];
    this.reviews = [...INITIAL_REVIEWS];
    this.notifications = [...INITIAL_NOTIFICATIONS];
    this.invoices = [...INITIAL_INVOICES];
    this.tickets = [...INITIAL_TICKETS];
  }

  // ==========================================
  // 1. USERS COLLECTION
  // ==========================================
  public findUserByEmail(email: string): DbUser | undefined {
    return this.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  }

  public findUserById(id: string): DbUser | undefined {
    return this.users.find((u) => u.id === id);
  }

  public createUser(user: DbUser): DbUser {
    this.users.unshift(user);
    // Automatically generate customer profile if customer role
    if (user.role === 'customer') {
      const existingProfile = this.customers.find((c) => c.user_id === user.id);
      if (!existingProfile) {
        this.customers.unshift({
          id: `cust-${Date.now()}`,
          user_id: user.id,
          company_name: user.company || 'Enterprise Business',
          billing_address: 'Registered Business Address, India',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001',
          total_spent: 0,
          orders_count: 0,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });
      }
    }
    return user;
  }

  // ==========================================
  // 2. CUSTOMERS COLLECTION
  // ==========================================
  public getCustomers(): CustomerProfileEntity[] {
    return this.customers;
  }

  public findCustomerById(id: string): CustomerProfileEntity | undefined {
    return this.customers.find((c) => c.id === id || c.user_id === id);
  }

  public findCustomerByUserId(userId: string): CustomerProfileEntity | undefined {
    return this.customers.find((c) => c.user_id === userId);
  }

  public createCustomerProfile(profile: CustomerProfileEntity): CustomerProfileEntity {
    this.customers.unshift(profile);
    return profile;
  }

  public updateCustomerProfile(id: string, data: Partial<CustomerProfileEntity>): CustomerProfileEntity | null {
    const idx = this.customers.findIndex((c) => c.id === id || c.user_id === id);
    if (idx === -1) return null;
    this.customers[idx] = { ...this.customers[idx], ...data, updated_at: new Date().toISOString() };
    return this.customers[idx];
  }

  // ==========================================
  // 3. SERVICES COLLECTION
  // ==========================================
  public getServices(): Service[] {
    return this.services;
  }

  public findServiceById(id: string): Service | undefined {
    return this.services.find((s) => s.id === id || s.slug === id);
  }

  public updateService(id: string, data: Partial<Service>): Service | null {
    const idx = this.services.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    this.services[idx] = { ...this.services[idx], ...data };
    return this.services[idx];
  }

  public createService(data: Service): Service {
    this.services.push(data);
    return data;
  }

  // ==========================================
  // 4. ORDERS COLLECTION
  // ==========================================
  public getOrders(customerId?: string): Order[] {
    if (customerId) {
      return this.orders.filter((o) => o.customerId === customerId);
    }
    return this.orders;
  }

  public findOrderById(id: string): Order | undefined {
    return this.orders.find((o) => o.id === id || o.orderNumber === id);
  }

  public createOrder(order: Order): Order {
    this.orders.unshift(order);
    
    // Update customer stats
    const customer = this.findCustomerByUserId(order.customerId);
    if (customer) {
      customer.orders_count += 1;
      this.updateCustomerProfile(customer.id, customer);
    }

    return order;
  }

  public updateOrder(id: string, data: Partial<Order>): Order | null {
    const idx = this.orders.findIndex((o) => o.id === id);
    if (idx === -1) return null;
    this.orders[idx] = { ...this.orders[idx], ...data, updatedAt: new Date().toISOString() };
    return this.orders[idx];
  }

  // ==========================================
  // 5. PAYMENTS COLLECTION
  // ==========================================
  public getPayments(filter?: { orderId?: string; customerId?: string }): PaymentEntity[] {
    let result = this.payments;
    if (filter?.orderId) {
      result = result.filter((p) => p.order_id === filter.orderId);
    }
    if (filter?.customerId) {
      result = result.filter((p) => p.customer_id === filter.customerId);
    }
    return result;
  }

  public findPaymentById(id: string): PaymentEntity | undefined {
    return this.payments.find((p) => p.id === id || p.payment_number === id);
  }

  public recordPayment(payment: PaymentEntity): PaymentEntity {
    this.payments.unshift(payment);

    // Update customer total spend
    const customer = this.findCustomerByUserId(payment.customer_id);
    if (customer) {
      customer.total_spent += payment.amount;
      this.updateCustomerProfile(customer.id, customer);
    }

    return payment;
  }

  // ==========================================
  // 6. FILES COLLECTION
  // ==========================================
  public getFiles(orderId?: string): FileEntity[] {
    if (orderId) {
      return this.files.filter((f) => f.order_id === orderId);
    }
    return this.files;
  }

  public findFileById(id: string): FileEntity | undefined {
    return this.files.find((f) => f.id === id);
  }

  public createFileRecord(file: FileEntity): FileEntity {
    this.files.push(file);
    return file;
  }

  public unlockOrderDeliverables(orderId: string): void {
    this.files.forEach((f) => {
      if (f.order_id === orderId && f.uploaded_by === 'admin') {
        f.is_locked = false;
      }
    });
  }

  // ==========================================
  // 7. REVIEWS COLLECTION
  // ==========================================
  public getReviews(filter?: { serviceId?: string; customerId?: string }): ReviewEntity[] {
    let result = this.reviews.filter((r) => r.is_published);
    if (filter?.serviceId) {
      result = result.filter((r) => r.service_id === filter.serviceId);
    }
    if (filter?.customerId) {
      result = result.filter((r) => r.customer_id === filter.customerId);
    }
    return result;
  }

  public findReviewByOrderId(orderId: string): ReviewEntity | undefined {
    return this.reviews.find((r) => r.order_id === orderId);
  }

  public createReview(review: ReviewEntity): ReviewEntity {
    // Check if order already has review
    const existing = this.reviews.findIndex((r) => r.order_id === review.order_id);
    if (existing !== -1) {
      this.reviews[existing] = review;
    } else {
      this.reviews.unshift(review);
    }
    return review;
  }

  public addReviewAdminResponse(reviewId: string, responseText: string): ReviewEntity | null {
    const rev = this.reviews.find((r) => r.id === reviewId);
    if (!rev) return null;
    rev.admin_response = responseText;
    rev.updated_at = new Date().toISOString();
    return rev;
  }

  public getServiceRatingSummary(serviceId: string) {
    const matching = this.reviews.filter((r) => r.service_id === serviceId);
    if (matching.length === 0) {
      return { averageRating: 4.9, count: 18, verifiedReviewsCount: 18 };
    }
    const sum = matching.reduce((s, r) => s + r.rating, 0);
    return {
      averageRating: Number((sum / matching.length).toFixed(1)),
      count: matching.length,
      verifiedReviewsCount: matching.filter((r) => r.is_verified_order).length,
    };
  }

  // ==========================================
  // 8. NOTIFICATIONS COLLECTION
  // ==========================================
  public getNotifications(userId?: string): Notification[] {
    if (userId) {
      return this.notifications.filter((n) => n.userId === userId || n.userId === 'all');
    }
    return this.notifications;
  }

  public createNotification(notif: Notification): Notification {
    this.notifications.unshift(notif);
    return notif;
  }

  public markNotificationAsRead(id: string): boolean {
    const found = this.notifications.find((n) => n.id === id);
    if (found) {
      found.read = true;
      return true;
    }
    return false;
  }

  public markAllNotificationsAsRead(userId?: string): void {
    this.notifications.forEach((n) => {
      if (!userId || n.userId === userId || n.userId === 'all') {
        n.read = true;
      }
    });
  }

  // ==========================================
  // INVOICES & TICKETS SUPPORT
  // ==========================================
  public getInvoices(): Invoice[] {
    return this.invoices;
  }

  public findInvoiceById(id: string): Invoice | undefined {
    return this.invoices.find((i) => i.id === id || i.orderId === id || i.invoiceNumber === id);
  }

  public createInvoice(invoice: Invoice): Invoice {
    this.invoices.unshift(invoice);
    return invoice;
  }

  public updateInvoice(id: string, data: Partial<Invoice>): Invoice | null {
    const idx = this.invoices.findIndex((i) => i.id === id || i.orderId === id);
    if (idx === -1) return null;
    this.invoices[idx] = { ...this.invoices[idx], ...data };
    return this.invoices[idx];
  }

  // ==========================================
  // RELATIONAL JOINS & DATA ACCESS
  // ==========================================
  public getOrderWithFullRelations(orderId: string) {
    const order = this.findOrderById(orderId);
    if (!order) return null;

    const customer = this.findCustomerByUserId(order.customerId);
    const invoice = this.findInvoiceById(order.id) || (order.invoiceId ? this.findInvoiceById(order.invoiceId) : undefined);
    const payments = this.getPayments({ orderId: order.id });
    const files = this.getFiles(order.id);
    const review = this.findReviewByOrderId(order.id);
    const service = this.findServiceById(order.serviceId);

    return {
      order,
      customer,
      service,
      invoice,
      payments,
      files: files.filter((f) => f.uploaded_by === 'customer'),
      deliverables: files.filter((f) => f.uploaded_by === 'admin'),
      review,
    };
  }

  // ==========================================
  // DATABASE SCHEMA METADATA INTROSPECTION
  // ==========================================
  public getSchemaMetadata(): DatabaseSchemaInfo {
    return {
      version: '2.0.0-scalable',
      dialect: 'Relational Memory Engine',
      legalEntity: 'Sandhya Enterprises',
      helpline: '+91 8073407706',
      tables: [
        {
          name: 'users',
          description: 'Core credentials, authentication roles (customer, admin, staff) and account status.',
          primaryKey: 'id',
          foreignKeys: [],
          indexes: ['idx_users_email', 'idx_users_role'],
          recordCount: this.users.length,
        },
        {
          name: 'customers',
          description: 'Verified Indian business profiles, GSTIN registrations, and billing addresses.',
          primaryKey: 'id',
          foreignKeys: ['user_id -> users.id'],
          indexes: ['idx_customers_user_id', 'idx_customers_state'],
          recordCount: this.customers.length,
        },
        {
          name: 'services',
          description: 'Digital service offerings, pricing tiers, milestone advance rates, and deliverables.',
          primaryKey: 'id',
          foreignKeys: [],
          indexes: ['idx_services_slug', 'idx_services_category'],
          recordCount: this.services.length,
        },
        {
          name: 'orders',
          description: 'Digital service engagement lifecycle with 50% advance escrow tracking.',
          primaryKey: 'id',
          foreignKeys: ['customer_id -> users.id', 'service_id -> services.id'],
          indexes: ['idx_orders_customer_id', 'idx_orders_status', 'idx_orders_number'],
          recordCount: this.orders.length,
        },
        {
          name: 'payments',
          description: 'Financial transactions ledger for advance escrows, balance settlements, and UPI references.',
          primaryKey: 'id',
          foreignKeys: ['order_id -> orders.id', 'customer_id -> users.id'],
          indexes: ['idx_payments_order_id', 'idx_payments_customer_id'],
          recordCount: this.payments.length,
        },
        {
          name: 'files',
          description: 'Requirements uploads, staging previews, and copyright-locked deliverables.',
          primaryKey: 'id',
          foreignKeys: ['order_id -> orders.id', 'user_id -> users.id'],
          indexes: ['idx_files_order_id'],
          recordCount: this.files.length,
        },
        {
          name: 'reviews',
          description: 'Verified customer feedback, ratings (1-5 stars), and Sandhya Enterprises responses.',
          primaryKey: 'id',
          foreignKeys: ['order_id -> orders.id', 'service_id -> services.id', 'customer_id -> users.id'],
          indexes: ['idx_reviews_service_id', 'idx_reviews_rating'],
          recordCount: this.reviews.length,
        },
        {
          name: 'notifications',
          description: 'Real-time customer and system alert events.',
          primaryKey: 'id',
          foreignKeys: ['user_id -> users.id'],
          indexes: ['idx_notifications_user_id', 'idx_notifications_read'],
          recordCount: this.notifications.length,
        },
      ],
    };
  }

  // ==========================================
  // FULL DATABASE BACKUP EXPORT
  // ==========================================
  public exportFullDatabase() {
    return {
      version: '2.0.0',
      exportedAt: new Date().toISOString(),
      platform: 'Sandhya Enterprises Digital Platform',
      legalOwner: 'Sandhya Enterprises',
      helpline: '+91 8073407706',
      metadata: this.getSchemaMetadata(),
      data: {
        users: this.users.map(({ passwordHash: _, ...u }) => u),
        customers: this.customers,
        services: this.services,
        orders: this.orders,
        payments: this.payments,
        files: this.files,
        reviews: this.reviews,
        notifications: this.notifications,
        invoices: this.invoices,
        tickets: this.tickets,
      },
    };
  }
}

export const db = new DatabaseStore();
