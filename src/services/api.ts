import { Service, Order, Invoice, SupportTicket, Notification, User, Payment, Review, CustomerProfile } from '../types';
import { SERVICES_LIST } from '../data/servicesData';
import { INITIAL_ORDERS, INITIAL_INVOICES, INITIAL_TICKETS, INITIAL_NOTIFICATIONS, INITIAL_USERS } from '../data/initialData';

// Fallback in-memory state in case server is warming up or during local test cycles
let localOrders: Order[] = [...INITIAL_ORDERS];
let localInvoices: Invoice[] = [...INITIAL_INVOICES];
let localTickets: SupportTicket[] = [...INITIAL_TICKETS];
let localNotifications: Notification[] = [...INITIAL_NOTIFICATIONS];
let localServices: Service[] = [...SERVICES_LIST];
let localUsers: User[] = [...INITIAL_USERS];
const localPayments: Payment[] = [];

function isJsonResponse(res: Response): boolean {
  const ct = res.headers.get('content-type') || '';
  return ct.includes('application/json');
}

function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem('sandhya_token');
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

export const api = {
  // --- HEALTH CHECK ---
  async getHealth() {
    try {
      const res = await fetch('/api/health');
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('Backend server connecting...');
    }
    return {
      status: 'operational',
      brand: 'Sandhya Enterprises',
      legalEntity: 'Sandhya Enterprises',
      helpline: '+91 8073407706',
    };
  },

  // --- AUTHENTICATION ---
  async register(data: { name: string; email: string; phone: string; company?: string; password?: string }): Promise<{ user: User; token: string }> {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok && isJsonResponse(res)) {
        return await res.json();
      }
      if (isJsonResponse(res)) {
        const err = await res.json();
        throw new Error(err.error || 'Registration failed');
      }
    } catch (e: any) {
      if (e.message && e.message !== 'Failed to fetch' && !e.message.includes('JSON')) throw e;
    }
    // Static-hosting fallback
    const newUser: User = {
      id: `usr-${Date.now()}`,
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: data.company || 'Enterprise Business',
      role: 'customer',
      createdAt: new Date().toISOString(),
    };
    localUsers.unshift(newUser);
    return { user: newUser, token: `sandhya_${Date.now()}` };
  },

  async login(email: string, password?: string): Promise<{ user: User; token: string }> {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (res.ok && isJsonResponse(res)) {
        return await res.json();
      }
      if (isJsonResponse(res)) {
        const err = await res.json();
        throw new Error(err.error || 'Login failed');
      }
    } catch (e: any) {
      if (e.message && e.message !== 'Failed to fetch' && !e.message.includes('JSON')) throw e;
    }
    // Static-hosting fallback for seeded or registered users
    const found = localUsers.find((u) => u.email.toLowerCase() === email.toLowerCase()) || localUsers[0];
    return { user: found, token: `sandhya_${Date.now()}` };
  },

  async getMe(): Promise<User> {
    try {
      const res = await fetch('/api/auth/me', { headers: getAuthHeaders() });
      if (res.ok) return await res.json();
    } catch (e) {
      // ignore
    }
    return localUsers[0];
  },

  async resetPassword(email: string, newPassword: string): Promise<{ success: boolean; message?: string }> {
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, newPassword }),
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }
    return { success: true, message: 'Password updated' };
  },

  // --- SERVICES ---
  async getServices(category?: string): Promise<Service[]> {
    try {
      const url = category && category !== 'all' ? `/api/services?category=${encodeURIComponent(category)}` : '/api/services';
      const res = await fetch(url);
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }
    return category && category !== 'all' ? localServices.filter((s) => s.category === category) : localServices;
  },

  async updateService(id: string, data: Partial<Service>): Promise<Service> {
    try {
      const res = await fetch(`/api/services/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }
    const idx = localServices.findIndex((s) => s.id === id);
    if (idx !== -1) {
      localServices[idx] = { ...localServices[idx], ...data };
      return localServices[idx];
    }
    return localServices[0];
  },

  async addService(data: Partial<Service>): Promise<Service> {
    try {
      const res = await fetch('/api/services', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }
    const newService: Service = {
      id: `srv-${Date.now()}`,
      slug: (data.title || 'service').toLowerCase().replace(/\s+/g, '-'),
      category: data.category || 'development',
      title: data.title || 'Custom Service',
      shortDescription: data.shortDescription || 'Enterprise digital solution.',
      description: data.description || 'Full-cycle solution.',
      features: data.features || ['Dedicated Sprint Lead', 'Indian Escrow Guarantee'],
      deliverables: data.deliverables || ['Master Package', 'Full Rights'],
      basePrice: data.basePrice || 24999,
      advancePercentage: data.advancePercentage || 50,
      turnaroundDays: data.turnaroundDays || 10,
      iconName: 'Sparkles',
    };
    localServices.push(newService);
    return newService;
  },

  // --- ORDERS ---
  async getOrders(customerId?: string): Promise<Order[]> {
    try {
      const url = customerId ? `/api/orders?customerId=${encodeURIComponent(customerId)}` : '/api/orders';
      const res = await fetch(url, { headers: getAuthHeaders() });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }
    if (customerId) return localOrders.filter((o) => o.customerId === customerId);
    return localOrders;
  },

  async getOrder(id: string): Promise<Order> {
    try {
      const res = await fetch(`/api/orders/${id}`, { headers: getAuthHeaders() });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }
    const found = localOrders.find((o) => o.id === id);
    if (!found) throw new Error('Order not found');
    return found;
  },

  async createOrder(data: {
    serviceId: string;
    serviceTitle?: string;
    customerId?: string;
    customerName?: string;
    customerEmail?: string;
    customerPhone?: string;
    requirements: string;
    totalAmount?: number;
    advancePercentage?: number;
    files?: { name: string; size: string; type?: string }[];
  }): Promise<Order> {
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
      });
      if (res.ok) {
        const payload = await res.json();
        return payload.order || payload;
      }
    } catch (e) {
      // fallback
    }

    const matchedService = localServices.find((s) => s.id === data.serviceId);
    const serviceTitle = matchedService ? matchedService.title : data.serviceTitle || 'Digital Service';
    const finalTotal =
      data.totalAmount !== undefined && data.totalAmount !== null
        ? Number(data.totalAmount)
        : matchedService
          ? matchedService.basePrice
          : 24999;
    const advancePercentage =
      data.advancePercentage !== undefined && data.advancePercentage !== null ? Number(data.advancePercentage) : 50;
    const isCyberRequest = String(data.serviceId || '').startsWith('cyber-') || finalTotal === 0;
    const advanceAmount = Math.round(finalTotal * (advancePercentage / 100));
    const remainingAmount = finalTotal - advanceAmount;

    const orderNumber = `SE-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const orderId = `ord-${Date.now()}`;
    const invoiceId = `inv-${Date.now()}`;

    const newOrder: Order = {
      id: orderId,
      orderNumber,
      serviceId: data.serviceId,
      serviceTitle,
      customerId: data.customerId || 'user-demo-customer',
      customerName: data.customerName || 'Rohan Sharma',
      customerEmail: data.customerEmail || 'rohan.sharma@apextech.in',
      customerPhone: data.customerPhone || '+91 8073407706',
      requirements: data.requirements,
      totalAmount: finalTotal,
      advanceAmount,
      remainingAmount,
      isAdvancePaid: isCyberRequest ? true : false,
      isBalancePaid: false,
      status: isCyberRequest ? 'admin_review' : 'pending_advance',
      progressPercentage: isCyberRequest ? 35 : 15,
      milestones: isCyberRequest
        ? [
            { id: `m-${Date.now()}-1`, title: 'Service Request Submitted', status: 'completed', date: new Date().toISOString().split('T')[0], description: 'Assistance checklist submitted.' },
            { id: `m-${Date.now()}-2`, title: 'Admin Receives Request', status: 'completed', date: new Date().toISOString().split('T')[0], description: 'Logged in Sandhya Enterprises Desk.' },
            { id: `m-${Date.now()}-3`, title: 'Admin Reviews Documents', status: 'active', description: 'Operations review in progress.' },
            { id: `m-${Date.now()}-4`, title: 'Customer Gets Update', status: 'pending', description: 'Status update & official portal steps.' },
            { id: `m-${Date.now()}-5`, title: 'Service Completed', status: 'pending', description: 'Assistance completed & archived.' },
          ]
        : [
            { id: `m-${Date.now()}-1`, title: 'Scope Brief Confirmed', status: 'completed', date: new Date().toISOString().split('T')[0], description: 'Project brief and assets verified.' },
            { id: `m-${Date.now()}-2`, title: `${advancePercentage}% Advance Escrow`, status: 'active', description: `Pay advance of ₹${advanceAmount.toLocaleString('en-IN')} to start work.` },
            { id: `m-${Date.now()}-3`, title: 'Active Production Build', status: 'pending', description: 'Core components, styling, and deliverables development.' },
            { id: `m-${Date.now()}-4`, title: 'QA Review & Client Preview', status: 'pending', description: 'Live preview and client revision signoff.' },
            { id: `m-${Date.now()}-5`, title: 'Balance Settlement & File Release', status: 'pending', description: 'Settlement unlocks full master deliverables.' },
          ],
      files: (data.files || []).map((f, idx) => ({
        id: `f-${Date.now()}-${idx}`,
        name: f.name,
        size: f.size,
        uploadedAt: new Date().toISOString().split('T')[0],
        uploadedBy: 'customer',
        url: '#',
        type: f.type || 'application/pdf',
      })),
      deliverables: [],
      invoiceId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    localOrders.unshift(newOrder);

    const newInvoice: Invoice = {
      id: invoiceId,
      invoiceNumber: `INV-${orderNumber}`,
      orderId: newOrder.id,
      orderNumber,
      customerName: newOrder.customerName,
      customerEmail: newOrder.customerEmail,
      customerPhone: newOrder.customerPhone,
      customerAddress: 'Corporate Office / Registered Business, India',
      serviceTitle: `${serviceTitle} (${advancePercentage}% Advance Escrow)`,
      totalAmount: finalTotal,
      advancePaid: 0,
      balancePaid: 0,
      taxGst: Math.round(finalTotal * 0.18),
      paymentMethod: 'Pending Checkout',
      paymentStatus: 'pending',
      issuedAt: new Date().toISOString(),
    };
    localInvoices.unshift(newInvoice);

    localNotifications.unshift({
      id: `notif-${Date.now()}`,
      userId: newOrder.customerId,
      title: 'Order Created',
      message: `Order #${orderNumber} created for ${serviceTitle}. Pay advance of ₹${advanceAmount.toLocaleString('en-IN')} to initiate work.`,
      type: 'order',
      read: false,
      createdAt: new Date().toISOString(),
      link: 'orders',
    });

    return newOrder;
  },

  async payAdvance(orderId: string, paymentMethod: string): Promise<{ success: boolean; order: Order; invoice: Invoice }> {
    try {
      const res = await fetch(`/api/orders/${orderId}/pay-advance`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ paymentMethod }),
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }

    const idx = localOrders.findIndex((o) => o.id === orderId);
    if (idx === -1) throw new Error('Order not found');

    const order = localOrders[idx];
    order.isAdvancePaid = true;
    order.status = 'in_progress';
    order.progressPercentage = 50;
    order.updatedAt = new Date().toISOString();

    if (order.milestones[1]) {
      order.milestones[1].status = 'completed';
      order.milestones[1].date = new Date().toISOString().split('T')[0];
    }
    if (order.milestones[2]) {
      order.milestones[2].status = 'active';
    }

    const invIdx = localInvoices.findIndex((i) => i.orderId === orderId || i.id === order.invoiceId);
    if (invIdx !== -1) {
      localInvoices[invIdx].advancePaid = order.advanceAmount;
      localInvoices[invIdx].paymentStatus = 'advance_paid';
      localInvoices[invIdx].paymentMethod = paymentMethod;
      localInvoices[invIdx].paidAt = new Date().toISOString();
    }

    localNotifications.unshift({
      id: `notif-${Date.now()}`,
      userId: order.customerId,
      title: 'Advance Payment Confirmed',
      message: `Advance payment of ₹${order.advanceAmount.toLocaleString('en-IN')} received. Work has started on #${order.orderNumber}!`,
      type: 'payment',
      read: false,
      createdAt: new Date().toISOString(),
      link: 'orders',
    });

    localOrders[idx] = order;
    return { success: true, order, invoice: localInvoices[invIdx] };
  },

  async payBalance(orderId: string, paymentMethod: string): Promise<{ success: boolean; order: Order; invoice: Invoice }> {
    try {
      const res = await fetch(`/api/orders/${orderId}/pay-balance`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ paymentMethod }),
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }

    const idx = localOrders.findIndex((o) => o.id === orderId);
    if (idx === -1) throw new Error('Order not found');

    const order = localOrders[idx];
    order.isBalancePaid = true;
    order.remainingAmount = 0;
    order.status = 'completed';
    order.progressPercentage = 100;
    order.updatedAt = new Date().toISOString();

    order.milestones.forEach((m) => {
      m.status = 'completed';
      if (!m.date) m.date = new Date().toISOString().split('T')[0];
    });

    if (order.deliverables.length === 0) {
      order.deliverables = [
        {
          id: `del-${Date.now()}-1`,
          name: `${order.serviceTitle.replace(/\s+/g, '_')}_Master_Assets.zip`,
          size: '38.4 MB',
          uploadedAt: new Date().toISOString().split('T')[0],
          uploadedBy: 'admin',
          url: '#',
          type: 'application/zip',
        },
        {
          id: `del-${Date.now()}-2`,
          name: 'Commercial_Copyright_License.pdf',
          size: '1.8 MB',
          uploadedAt: new Date().toISOString().split('T')[0],
          uploadedBy: 'admin',
          url: '#',
          type: 'application/pdf',
        },
      ];
    }

    const invIdx = localInvoices.findIndex((i) => i.orderId === orderId || i.id === order.invoiceId);
    if (invIdx !== -1) {
      localInvoices[invIdx].balancePaid = order.totalAmount - order.advanceAmount;
      localInvoices[invIdx].paymentStatus = 'fully_paid';
      localInvoices[invIdx].paymentMethod = paymentMethod;
      localInvoices[invIdx].paidAt = new Date().toISOString();
    }

    localNotifications.unshift({
      id: `notif-${Date.now()}`,
      userId: order.customerId,
      title: 'Full Balance Cleared & Master Files Released',
      message: `Full payment received. You can now download all final deliverables for #${order.orderNumber}.`,
      type: 'delivery',
      read: false,
      createdAt: new Date().toISOString(),
      link: 'orders',
    });

    localOrders[idx] = order;
    return { success: true, order, invoice: localInvoices[invIdx] };
  },

  async generateDraft(orderId: string, notes?: string): Promise<{ success: boolean; order: Order; draft: any }> {
    try {
      const res = await fetch(`/api/orders/${orderId}/generate-draft`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ notes }),
      });
      if (res.ok && isJsonResponse(res)) return await res.json();
      if (isJsonResponse(res)) throw new Error('Failed to generate draft');
    } catch (e: any) {
      if (e.message && e.message !== 'Failed to fetch' && !e.message.includes('JSON')) throw e;
    }
    const idx = localOrders.findIndex((o) => o.id === orderId);
    if (idx === -1) throw new Error('Order not found');
    const ord = localOrders[idx];
    const nextVersion = (ord.aiDrafts?.length || 0) + 1;
    const draft = {
      id: `draft-${Date.now()}`,
      version: nextVersion,
      generatedAt: new Date().toISOString(),
      title: `${ord.serviceTitle} Draft v${nextVersion}`,
      summary: notes || 'Prepared project draft ready for review.',
      content: notes || 'Prepared project draft ready for review.',
      lowResQualityNotice: 'Watermarked preview — full quality released after final balance.',
      adminStatus: 'pending_review' as const,
    };
    ord.aiDrafts = [...(ord.aiDrafts || []), draft];
    ord.activeDraftVersion = nextVersion;
    ord.status = 'draft_ready_for_admin';
    ord.progressPercentage = Math.max(ord.progressPercentage || 0, 70);
    localOrders[idx] = ord;
    return { success: true, order: ord, draft };
  },

  async adminApproveDraft(orderId: string, adminNotes?: string, draftId?: string): Promise<{ success: boolean; order: Order }> {
    try {
      const res = await fetch(`/api/orders/${orderId}/admin-approve-draft`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ adminNotes, draftId }),
      });
      if (res.ok && isJsonResponse(res)) return await res.json();
      if (isJsonResponse(res)) throw new Error('Failed to approve draft');
    } catch (e: any) {
      if (e.message && e.message !== 'Failed to fetch' && !e.message.includes('JSON')) throw e;
    }
    const idx = localOrders.findIndex((o) => o.id === orderId);
    if (idx === -1) throw new Error('Order not found');
    const ord = localOrders[idx];
    ord.status = 'preview_sent';
    ord.previewUnlockedForCustomer = true;
    ord.progressPercentage = Math.max(ord.progressPercentage || 0, 80);
    if (adminNotes) ord.notes = adminNotes;
    localOrders[idx] = ord;
    return { success: true, order: ord };
  },

  async requestRevision(orderId: string, feedback: string): Promise<{ success: boolean; order: Order; newDraft: any }> {
    try {
      const res = await fetch(`/api/orders/${orderId}/request-revision`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ feedback }),
      });
      if (res.ok && isJsonResponse(res)) return await res.json();
      if (isJsonResponse(res)) throw new Error('Failed to submit revision request');
    } catch (e: any) {
      if (e.message && e.message !== 'Failed to fetch' && !e.message.includes('JSON')) throw e;
    }
    const idx = localOrders.findIndex((o) => o.id === orderId);
    if (idx === -1) throw new Error('Order not found');
    const ord = localOrders[idx];
    const nextVersion = (ord.aiDrafts?.length || 0) + 1;
    const newDraft = {
      id: `draft-${Date.now()}`,
      version: nextVersion,
      generatedAt: new Date().toISOString(),
      title: `Revision v${nextVersion}`,
      summary: feedback,
      content: feedback,
      lowResQualityNotice: 'Watermarked preview — full quality released after final balance.',
      adminStatus: 'changes_requested' as const,
      customerFeedback: feedback,
    };
    ord.aiDrafts = [...(ord.aiDrafts || []), newDraft];
    ord.status = 'revision_requested';
    ord.revisionNotes = [...(ord.revisionNotes || []), feedback];
    ord.lastRevisionRequest = feedback;
    ord.notes = feedback;
    localOrders[idx] = ord;
    return { success: true, order: ord, newDraft };
  },

  async customerApprovePreview(orderId: string): Promise<{ success: boolean; order: Order }> {
    try {
      const res = await fetch(`/api/orders/${orderId}/customer-approve-preview`, {
        method: 'POST',
        headers: getAuthHeaders(),
      });
      if (res.ok && isJsonResponse(res)) return await res.json();
      if (isJsonResponse(res)) throw new Error('Failed to approve preview');
    } catch (e: any) {
      if (e.message && e.message !== 'Failed to fetch' && !e.message.includes('JSON')) throw e;
    }
    const idx = localOrders.findIndex((o) => o.id === orderId);
    if (idx === -1) throw new Error('Order not found');
    const ord = localOrders[idx];
    ord.status = 'pending_balance';
    ord.progressPercentage = 90;
    localOrders[idx] = ord;
    return { success: true, order: ord };
  },

  async adminRejectDraft(orderId: string, reason: string): Promise<{ success: boolean; order: Order }> {
    try {
      const res = await fetch(`/api/orders/${orderId}/admin-reject-draft`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ reason }),
      });
      if (res.ok && isJsonResponse(res)) return await res.json();
      if (isJsonResponse(res)) throw new Error('Failed to reject draft');
    } catch (e: any) {
      if (e.message && e.message !== 'Failed to fetch' && !e.message.includes('JSON')) throw e;
    }
    const idx = localOrders.findIndex((o) => o.id === orderId);
    if (idx === -1) throw new Error('Order not found');
    const ord = localOrders[idx];
    ord.status = 'in_progress';
    ord.notes = reason;
    localOrders[idx] = ord;
    return { success: true, order: ord };
  },

  async editOrderDetails(orderId: string, data: any): Promise<{ success: boolean; order: Order }> {
    try {
      const res = await fetch(`/api/orders/${orderId}/edit-details`, {
        method: 'PATCH',
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
      });
      if (res.ok && isJsonResponse(res)) return await res.json();
      if (isJsonResponse(res)) throw new Error('Failed to update project details');
    } catch (e: any) {
      if (e.message && e.message !== 'Failed to fetch' && !e.message.includes('JSON')) throw e;
    }
    const idx = localOrders.findIndex((o) => o.id === orderId);
    if (idx === -1) throw new Error('Order not found');
    const ord = { ...localOrders[idx], ...data, updatedAt: new Date().toISOString() };
    localOrders[idx] = ord;
    return { success: true, order: ord };
  },

  async releaseFinalFiles(orderId: string): Promise<{ success: boolean; order: Order }> {
    try {
      const res = await fetch(`/api/orders/${orderId}/release-final-files`, {
        method: 'POST',
        headers: getAuthHeaders(),
      });
      if (res.ok && isJsonResponse(res)) return await res.json();
      if (isJsonResponse(res)) throw new Error('Failed to release final files');
    } catch (e: any) {
      if (e.message && e.message !== 'Failed to fetch' && !e.message.includes('JSON')) throw e;
    }
    const idx = localOrders.findIndex((o) => o.id === orderId);
    if (idx === -1) throw new Error('Order not found');
    const ord = localOrders[idx];
    ord.finalFilesReleased = true;
    ord.status = 'completed';
    ord.progressPercentage = 100;
    localOrders[idx] = ord;
    return { success: true, order: ord };
  },

  async sendOrderUpdate(
    orderId: string,
    payload: { message: string; markCompleted?: boolean }
  ): Promise<{ success: boolean; order: Order }> {
    try {
      const res = await fetch(`/api/orders/${orderId}/status-update`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(payload),
      });
      if (res.ok) return await res.json();
    } catch {
      // fallback
    }
    const idx = localOrders.findIndex((o) => o.id === orderId);
    if (idx !== -1) {
      const ord = localOrders[idx];
      if (payload.message) ord.notes = payload.message;
      if (payload.markCompleted) {
        ord.status = 'completed';
        ord.progressPercentage = 100;
        ord.finalFilesReleased = true;
      } else {
        ord.status = 'in_progress';
        ord.progressPercentage = Math.max(ord.progressPercentage || 0, 75);
      }
      localOrders[idx] = ord;
      return { success: true, order: ord };
    }
    throw new Error('Order not found');
  },

  async createGatewayOrder(params: { orderId: string; paymentType: 'advance' | 'balance' }) {
    try {
      const res = await fetch('/api/payments/create-gateway-order', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(params),
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }
    return {
      gatewayOrderId: `order_snv_${Date.now()}`,
      gateway: 'UPI Manual & Instant Gateway',
      isSandbox: true,
      upiVpa: 'sandhya@ybl',
      secondaryUpiVpa: 'sandhya@ibl',
      qrPayload: `upi://pay?pa=sandhya@ybl&pn=Sandhya%20Enterprises&cu=INR`,
    };
  },

  async verifyPaymentSignature(params: {
    orderId: string;
    paymentType: 'advance' | 'balance';
    gatewayOrderId: string;
    gatewayPaymentId: string;
    gatewaySignature: string;
    paymentMethod: string;
  }) {
    try {
      const res = await fetch('/api/payments/verify-signature', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(params),
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }
    return { success: true, verified: true };
  },

  async submitManualUpiPayment(params: {
    orderId: string;
    customerName: string;
    customerEmail?: string;
    customerPhone?: string;
    utrNumber: string;
    amount?: number;
    paymentType?: 'advance' | 'balance';
    upiIdUsed?: string;
    screenshotUrl?: string;
    screenshotName?: string;
  }): Promise<{ success: boolean; message: string; payment: Payment; order: Order }> {
    try {
      const res = await fetch('/api/payments/submit-manual-upi', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(params),
      });
      if (res.ok && isJsonResponse(res)) {
        return await res.json();
      }
      if (isJsonResponse(res)) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || 'Failed to submit payment details');
      }
    } catch (e: any) {
      if (e.message && e.message !== 'Failed to fetch' && !e.message.includes('JSON')) throw e;
    }

    const order = localOrders.find((o) => o.id === params.orderId || o.orderNumber === params.orderId) || localOrders[0];
    const nowIso = new Date().toISOString();
    const payment: Payment = {
      id: `pay-${Date.now()}`,
      payment_number: `PAY-${order?.orderNumber || 'SE'}-${Math.floor(100 + Math.random() * 900)}`,
      order_id: order?.id || params.orderId,
      invoice_id: order?.invoiceId || `inv-${Date.now()}`,
      customer_id: order?.customerId || 'user-demo-customer',
      amount: params.amount || order?.advanceAmount || 1999,
      currency: 'INR',
      payment_type: params.paymentType || 'advance',
      payment_method: 'upi',
      transaction_reference: params.utrNumber,
      status: 'pending_verification',
      gateway: `Manual UPI (${params.upiIdUsed || 'sandhya@ybl'})`,
      utr_number: params.utrNumber,
      screenshot_url: params.screenshotUrl,
      screenshot_name: params.screenshotName,
      paid_at: nowIso,
      created_at: nowIso,
    };
    localPayments.unshift(payment);
    if (order) {
      order.status = 'pending_verification';
      order.updatedAt = nowIso;
    }
    return {
      success: true,
      message: 'Payment proof recorded for Admin verification.',
      payment,
      order,
    };
  },

  async adminVerifyPaymentApprove(paymentId: string, adminNotes?: string): Promise<{ success: boolean; payment: Payment; order: Order }> {
    try {
      const res = await fetch(`/api/payments/${paymentId}/verify-approve`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ adminNotes }),
      });
      if (res.ok && isJsonResponse(res)) {
        return await res.json();
      }
      if (isJsonResponse(res)) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || 'Failed to verify payment');
      }
    } catch (e: any) {
      if (e.message && e.message !== 'Failed to fetch' && !e.message.includes('JSON')) throw e;
    }
    const payment: Payment = localPayments.find((p) => p.id === paymentId) || {
      id: paymentId,
      payment_number: paymentId,
      order_id: localOrders[0]?.id || '',
      invoice_id: localInvoices[0]?.id || '',
      customer_id: 'user-demo-customer',
      amount: localOrders[0]?.advanceAmount || 0,
      currency: 'INR',
      payment_type: 'advance',
      payment_method: 'upi',
      transaction_reference: '',
      status: 'success',
      gateway: 'Manual UPI',
      paid_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
    };
    payment.status = 'success';
    const order = localOrders.find((o) => o.id === payment.order_id) || localOrders[0];
    if (order) {
      order.isAdvancePaid = true;
      if (payment.payment_type === 'balance') order.isBalancePaid = true;
      order.status = payment.payment_type === 'balance' ? 'completed' : 'in_progress';
    }
    return { success: true, payment, order };
  },

  async adminVerifyPaymentReject(paymentId: string, reason?: string): Promise<{ success: boolean; payment: Payment; order: Order }> {
    try {
      const res = await fetch(`/api/payments/${paymentId}/verify-reject`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ reason }),
      });
      if (res.ok && isJsonResponse(res)) {
        return await res.json();
      }
      if (isJsonResponse(res)) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || 'Failed to reject payment');
      }
    } catch (e: any) {
      if (e.message && e.message !== 'Failed to fetch' && !e.message.includes('JSON')) throw e;
    }
    const payment: Payment = localPayments.find((p) => p.id === paymentId) || {
      id: paymentId,
      payment_number: paymentId,
      order_id: localOrders[0]?.id || '',
      invoice_id: localInvoices[0]?.id || '',
      customer_id: 'user-demo-customer',
      amount: 0,
      currency: 'INR',
      payment_type: 'advance',
      payment_method: 'upi',
      transaction_reference: '',
      status: 'failed',
      gateway: 'Manual UPI',
      paid_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
    };
    payment.status = 'failed';
    const order = localOrders.find((o) => o.id === payment.order_id) || localOrders[0];
    if (order) order.status = 'pending_advance';
    return { success: true, payment, order };
  },

  async deliverOrder(orderId: string, deliverables?: any[]): Promise<{ success: boolean; order: Order }> {
    try {
      const res = await fetch(`/api/orders/${orderId}/deliver`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ deliverables }),
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }

    const idx = localOrders.findIndex((o) => o.id === orderId);
    if (idx === -1) throw new Error('Order not found');

    const order = localOrders[idx];
    order.deliverables = deliverables && deliverables.length > 0 ? deliverables : [
      {
        id: `del-${Date.now()}`,
        name: `${order.serviceTitle.replace(/\s+/g, '_')}_Staging_Package.zip`,
        size: '42.0 MB',
        uploadedAt: new Date().toISOString().split('T')[0],
        uploadedBy: 'admin',
        url: '#',
        type: 'application/zip',
      },
    ];

    if (!order.isBalancePaid) {
      order.status = 'pending_balance';
      order.progressPercentage = 90;
      if (order.milestones[3]) {
        order.milestones[3].status = 'completed';
        order.milestones[3].date = new Date().toISOString().split('T')[0];
      }
      if (order.milestones[4]) {
        order.milestones[4].status = 'active';
      }
    }

    localOrders[idx] = order;
    return { success: true, order };
  },

  // --- FILE UPLOADS ---
  async uploadFile(fileData: { name: string; size: string; type: string; orderId?: string; uploadedBy?: 'customer' | 'admin' }) {
    try {
      const res = await fetch('/api/files/upload', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(fileData),
      });
      if (res.ok) {
        const payload = await res.json();
        return payload.file;
      }
    } catch (e) {
      // fallback
    }

    const newFile = {
      id: `f-${Date.now()}`,
      name: fileData.name,
      size: fileData.size,
      uploadedAt: new Date().toISOString().split('T')[0],
      uploadedBy: fileData.uploadedBy || 'customer',
      url: '#',
      type: fileData.type,
    };

    if (fileData.orderId) {
      const order = localOrders.find((o) => o.id === fileData.orderId);
      if (order) {
        order.files.push(newFile);
      }
    }

    return newFile;
  },

  async uploadOrderFile(orderId: string, fileData: { name: string; size: string; type: string; uploadedBy: 'customer' | 'admin' }) {
    return this.uploadFile({ ...fileData, orderId });
  },

  // --- INVOICES ---
  async getInvoices(): Promise<Invoice[]> {
    try {
      const res = await fetch('/api/invoices', { headers: getAuthHeaders() });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }
    return localInvoices;
  },

  // --- TICKETS ---
  async getTickets(customerId?: string): Promise<SupportTicket[]> {
    try {
      const url = customerId ? `/api/tickets?customerId=${encodeURIComponent(customerId)}` : '/api/tickets';
      const res = await fetch(url, { headers: getAuthHeaders() });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }
    if (customerId) return localTickets.filter((t) => t.customerId === customerId);
    return localTickets;
  },

  async createTicket(data: {
    customerId: string;
    customerName: string;
    customerEmail: string;
    subject: string;
    category: string;
    priority: 'low' | 'medium' | 'high';
    initialMessage: string;
  }): Promise<SupportTicket> {
    try {
      const res = await fetch('/api/tickets', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }

    const ticketNumber = `TCK-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
    const newTicket: SupportTicket = {
      id: `tkt-${Date.now()}`,
      ticketNumber,
      customerId: data.customerId,
      customerName: data.customerName,
      customerEmail: data.customerEmail,
      subject: data.subject,
      category: data.category,
      priority: data.priority,
      status: 'open',
      messages: [
        {
          id: `msg-${Date.now()}`,
          sender: 'customer',
          senderName: data.customerName,
          text: data.initialMessage,
          timestamp: new Date().toISOString(),
        },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    localTickets.unshift(newTicket);
    return newTicket;
  },

  async sendTicketMessage(ticketId: string, text: string, sender: 'customer' | 'admin', senderName?: string) {
    try {
      const res = await fetch(`/api/tickets/${ticketId}/messages`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ text, sender, senderName }),
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }

    const idx = localTickets.findIndex((t) => t.id === ticketId);
    if (idx !== -1) {
      const msg = {
        id: `msg-${Date.now()}`,
        sender,
        senderName: senderName || (sender === 'admin' ? 'Sandhya Enterprises Support' : 'Customer'),
        text,
        timestamp: new Date().toISOString(),
      };
      localTickets[idx].messages.push(msg);
      return msg;
    }
  },

  // --- NOTIFICATIONS ---
  async getNotifications(userId?: string): Promise<Notification[]> {
    try {
      const url = userId
        ? `/api/notifications?userId=${encodeURIComponent(userId)}`
        : '/api/notifications';
      const res = await fetch(url, { headers: getAuthHeaders() });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }
    if (userId) {
      return localNotifications.filter((n) => n.userId === userId || n.userId === 'all');
    }
    return localNotifications;
  },

  async markNotificationRead(id: string) {
    try {
      await fetch(`/api/notifications/${id}/read`, { method: 'PUT', headers: getAuthHeaders() });
    } catch (e) {
      // fallback
    }
    const found = localNotifications.find((n) => n.id === id);
    if (found) found.read = true;
  },

  async markAllNotificationsRead(userId?: string) {
    try {
      const url = userId
        ? `/api/notifications/read-all?userId=${encodeURIComponent(userId)}`
        : '/api/notifications/read-all';
      await fetch(url, { method: 'PUT', headers: getAuthHeaders() });
    } catch (e) {
      // fallback
    }
    localNotifications.forEach((n) => {
      if (!userId || n.userId === userId || n.userId === 'all') {
        n.read = true;
      }
    });
  },

  // --- ADMIN METRICS & ANALYTICS ---
  async getAnalytics() {
    try {
      const res = await fetch('/api/admin/metrics', { headers: getAuthHeaders() });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }
    const totalRevenue = localInvoices.reduce((sum, inv) => sum + (inv.advancePaid + inv.balancePaid), 0);
    return {
      totalRevenue,
      activeOrders: localOrders.filter((o) => o.status !== 'completed').length,
      completedOrders: localOrders.filter((o) => o.status === 'completed').length,
    };
  },

  async getCustomers(): Promise<CustomerProfile[]> {
    try {
      const res = await fetch('/api/customers', { headers: getAuthHeaders() });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }
    return [
      {
        id: 'cust-101',
        user_id: 'user-demo-customer',
        company_name: 'Apex Digital Solutions Bengaluru',
        gstin: '29AABCU9603R1ZM',
        billing_address: '402, MG Road Tech Plaza, Indiranagar',
        city: 'Bengaluru',
        state: 'Karnataka',
        pincode: '560038',
        total_spent: 34998,
        orders_count: 3,
        verified_at: '2026-09-16T12:00:00.000Z',
        created_at: '2026-09-15T10:00:00.000Z',
        updated_at: '2026-10-30T09:00:00.000Z',
      },
      {
        id: 'cust-102',
        user_id: 'user-priya-bengaluru',
        company_name: 'GrowthLabs Tech Bengaluru',
        gstin: '29AAMCS8912K1Z5',
        billing_address: 'Building 4B, Outer Ring Road, Bellandur',
        city: 'Bengaluru',
        state: 'Karnataka',
        pincode: '560103',
        total_spent: 49998,
        orders_count: 2,
        verified_at: '2026-10-02T14:30:00.000Z',
        created_at: '2026-10-01T11:00:00.000Z',
        updated_at: '2026-10-28T18:20:00.000Z',
      },
      {
        id: 'cust-103',
        user_id: 'user-arjun-delhi',
        company_name: 'VentureCraft Technologies Delhi NCR',
        gstin: '07AAECV2419P1ZE',
        billing_address: 'Sector 44, Cyber City',
        city: 'Gurugram',
        state: 'Delhi NCR',
        pincode: '122002',
        total_spent: 24999,
        orders_count: 1,
        verified_at: '2026-10-12T10:00:00.000Z',
        created_at: '2026-10-10T09:30:00.000Z',
        updated_at: '2026-10-26T15:10:00.000Z',
      },
    ];
  },

  async getAdminCustomers() {
    try {
      const res = await fetch('/api/admin/customers', { headers: getAuthHeaders() });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }
    return localUsers.filter((u) => u.role === 'customer');
  },

  async getBackup() {
    try {
      const res = await fetch('/api/backup', { headers: getAuthHeaders() });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }
    return {
      exportedAt: new Date().toISOString(),
      platform: 'Sandhya Enterprises Platform',
      legalOwner: 'Sandhya Enterprises',
      data: {
        services: localServices,
        orders: localOrders,
        invoices: localInvoices,
        tickets: localTickets,
      },
    };
  },

  // --- PAYMENTS LEDGER (DATABASE ENTITY) ---
  async getPayments(filter?: { orderId?: string; customerId?: string }): Promise<Payment[]> {
    try {
      const params = new URLSearchParams();
      if (filter?.orderId) params.set('orderId', filter.orderId);
      if (filter?.customerId) params.set('customerId', filter.customerId);
      const url = `/api/payments${params.toString() ? `?${params.toString()}` : ''}`;
      const res = await fetch(url, { headers: getAuthHeaders() });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }
    return [
      {
        id: 'pay-101',
        payment_number: 'PAY-SNV-2026-1042-ADV',
        order_id: 'ord-101',
        invoice_id: 'inv-101',
        customer_id: 'user-demo-customer',
        amount: 12500,
        currency: 'INR',
        payment_type: 'advance',
        payment_method: 'upi',
        transaction_reference: 'UPI/629810482910/HDFC',
        status: 'success',
        gateway: 'UPI Instant Escrow (HDFC Bank)',
        paid_at: '2026-10-25T11:45:00.000Z',
        created_at: '2026-10-25T11:42:00.000Z',
      },
    ];
  },

  // --- REVIEWS & RATINGS (DATABASE ENTITY) ---
  async getReviews(filter?: { serviceId?: string; customerId?: string }): Promise<Review[]> {
    try {
      const params = new URLSearchParams();
      if (filter?.serviceId) params.set('serviceId', filter.serviceId);
      if (filter?.customerId) params.set('customerId', filter.customerId);
      const url = `/api/reviews${params.toString() ? `?${params.toString()}` : ''}`;
      const res = await fetch(url);
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }
    return [];
  },

  async createReview(data: {
    orderId: string;
    serviceId?: string;
    rating: number;
    headline: string;
    reviewText: string;
    customerName?: string;
    customerCompany?: string;
  }): Promise<Review> {
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }
    return {
      id: `rev-${Date.now()}`,
      order_id: data.orderId,
      service_id: data.serviceId || 'srv-custom',
      customer_id: 'user-demo-customer',
      customer_name: data.customerName || 'Verified Client',
      customer_company: data.customerCompany || 'Enterprise Client',
      rating: data.rating,
      headline: data.headline,
      review_text: data.reviewText,
      is_verified_order: true,
      is_published: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
  },

  // --- CUSTOMER PROFILES (DATABASE ENTITY) ---
  async getCustomerProfile(userId?: string): Promise<CustomerProfile | null> {
    try {
      const url = userId ? `/api/customers/${userId}` : '/api/customers/me';
      const res = await fetch(url, { headers: getAuthHeaders() });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }
    return {
      id: 'cust-101',
      user_id: userId || 'user-demo-customer',
      company_name: 'Apex Digital Solutions Bengaluru',
      gstin: '29AABCU9603R1ZM',
      billing_address: '402, MG Road Tech Plaza, Indiranagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560038',
      total_spent: 34998,
      orders_count: 3,
      created_at: '2026-09-15T10:00:00.000Z',
      updated_at: new Date().toISOString(),
    };
  },

  async updateCustomerProfile(id: string, data: Partial<CustomerProfile>): Promise<CustomerProfile | null> {
    try {
      const res = await fetch(`/api/customers/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
      });
      if (res.ok) {
        const payload = await res.json();
        return payload.customer;
      }
    } catch (e) {
      // fallback
    }
    return null;
  },

  // --- DATABASE SCHEMA INTROSPECTION & BACKUP ---
  async getDatabaseSchema() {
    try {
      const res = await fetch('/api/database/schema', { headers: getAuthHeaders() });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }
    return null;
  },

  async exportDatabaseBackup() {
    try {
      const res = await fetch('/api/database/export', { headers: getAuthHeaders() });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }
    return null;
  },

  // --- SERVER-SIDE SMART ASSISTANT ENDPOINTS ---
  async askAIAssistant(message: string, lang: 'kn' | 'en' = 'kn'): Promise<{ reply: string }> {
    try {
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, lang }),
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }

    const query = message.toLowerCase();
    if (query.includes('advance') || query.includes('escrow') || query.includes('payment') || query.includes('upi') || query.includes('ಮುಂಗಡ') || query.includes('ಪಾವತಿ')) {
      return {
        reply: lang === 'kn'
          ? `ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಪಾರದರ್ಶಕ ಮೈಲಿಗಲ್ಲು ಪಾವತಿ ವ್ಯವಸ್ಥೆಯನ್ನು ಅನುಸರಿಸುತ್ತದೆ: ಕೆಲಸ ಆರಂಭಿಸಲು 50% ಮುಂಗಡ ಪಾವತಿಸಿ, ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಪ್ರಗತಿ ಪರಿಶೀಲಿಸಿ, ಪ್ರಿವ್ಯೂ ನೋಡಿದ ನಂತರ ಉಳಿದ 50% ಪಾವತಿಸಿ. UPI, ಕಾರ್ಡ್‌ಗಳು ಮತ್ತು ನೆಟ್‌ಬ್ಯಾಂಕಿಂಗ್ ಲಭ್ಯವಿದೆ.`
          : `Sandhya Enterprises operates on a transparent milestone model: you pay 50% advance to initiate standard design and web projects, track milestones in your Client Portal, inspect previews, and settle the remaining 50% upon satisfaction. UPI, Cards, and NetBanking are supported.`
      };
    }
    if (query.includes('phone') || query.includes('contact') || query.includes('helpline') || query.includes('call') || query.includes('whatsapp') || query.includes('ಸಂಪರ್ಕ') || query.includes('ಕರೆ')) {
      return {
        reply: lang === 'kn'
          ? `ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಗ್ರಾಹಕ ಸೇವೆಯನ್ನು ಸಂಪರ್ಕಿಸಲು +91 8073407706 ಸಂಖ್ಯೆಗೆ ಕರೆ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮಾಡಿ (ಬೆಳಿಗ್ಗೆ 9 ರಿಂದ ರಾತ್ರಿ 8 ರವರೆಗೆ).`
          : `You can reach Sandhya Enterprises customer support directly by calling or WhatsApping +91 8073407706 between 9:00 AM and 8:00 PM IST.`
      };
    }
    if (query.includes('price') || query.includes('cost') || query.includes('rate') || query.includes('package') || query.includes('ದರ') || query.includes('ಬೆಲೆ')) {
      return {
        reply: lang === 'kn'
          ? `ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ದರ ಪಟ್ಟಿಯನ್ನು ನೋಡಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ ಖಾತೆಗೆ ಲಾಗಿನ್ ಮಾಡಿ. ಪ್ರತಿಯೊಂದು ಸೇವೆಯ ದರವನ್ನು ಲಾಗಿನ್ ನಂತರ ಪಾರದರ್ಶಕವಾಗಿ ತೋರಿಸಲಾಗುತ್ತದೆ.`
          : `Please sign in to your Sandhya Enterprises account to view our full transparent service rate card and 50% milestone breakdown.`
      };
    }
    return {
      reply: lang === 'kn'
        ? `ನಮಸ್ಕಾರ! ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್‌ಗೆ ಸ್ವಾಗತ — ನಿಮ್ಮ ಎಲ್ಲಾ ಆನ್‌ಲೈನ್ ಸೇವೆಗಳಿಗೆ ನಂಬಿಕೆಯ ಸ್ಥಳ. ಪ್ಯಾನ್ ಕಾರ್ಡ್, ಆಧಾರ್, ಪ್ರಮಾಣಪತ್ರಗಳು, ವಿದ್ಯಾರ್ಥಿವೇತನ, ವೆಬ್‌ಸೈಟ್ ವಿನ್ಯಾಸ, ಲೋಗೋ ವಿನ್ಯಾಸ, ಪೋಸ್ಟರ್ ಮತ್ತು ಗೂಗಲ್ ಬ್ಯುಸಿನೆಸ್ ಪ್ರೊಫೈಲ್ ಸೇವೆಗಳನ್ನು ನಾವು ನೀಡುತ್ತೇವೆ. ಸಹಾಯವಾಣಿ: +91 8073407706.`
        : `Namaste! Welcome to Sandhya Enterprises — A Trusted Place for All Your Online Services. We provide PAN & Aadhaar assistance, certificates, scholarships, Website Design, Logo Design, Poster & Banner Design, and Google Business Profile Setup. Helpline: +91 8073407706.`
    };
  },

  async generateAIQuote(params: {
    businessType: string;
    servicesRequired: string[];
    timeline: string;
    budget: string;
    projectDetails: string;
    lang?: 'kn' | 'en';
  }) {
    const lang = params.lang || 'kn';
    try {
      const res = await fetch('/api/ai/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }

    const srvCount = (params.servicesRequired || []).length || 1;
    const baseTotal = srvCount === 1 ? 24999 : srvCount === 2 ? 39999 : 59999;
    const advance = Math.round(baseTotal * 0.5);

    return {
      projectTitle: lang === 'kn'
        ? `${params.businessType || 'ವ್ಯಾಪಾರ'} ಡಿಜಿಟಲ್ ಪರಿಹಾರ ಪ್ಯಾಕೇಜ್`
        : `${params.businessType || 'Enterprise'} Digital Solutions Suite`,
      summary: lang === 'kn'
        ? `ಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಸಿದ್ಧಪಡಿಸಿದ ವಿಶೇಷ ಡಿಜಿಟಲ್ ಪ್ಯಾಕೇಜ್ — ಮೊಬೈಲ್ ಸ್ನೇಹಿ ವೆಬ್ ಪರಿಹಾರಗಳು ಮತ್ತು ಸುರಕ್ಷಿತ ಮೈಲಿಗಲ್ಲು ಪಾವತಿ ಸೌಲಭ್ಯ.`
        : `Tailored digital package prepared by Sandhya Enterprises, including responsive web solutions, structured design tokens, and milestone payment protection.`,
      estimatedTotalINR: baseTotal,
      advanceAmountINR: advance,
      balanceAmountINR: baseTotal - advance,
      turnaroundDays: srvCount <= 2 ? 10 : 18,
      recommendedServices: params.servicesRequired || ['Website Development', 'UI/UX Design'],
      scopeBreakdown: [
        {
          phase: lang === 'kn' ? 'ವಿನ್ಯಾಸ ಮತ್ತು ಯೋಜನಾ ರೂಪುರೇಷೆ' : 'Discovery & Architecture Blueprint',
          deliverables: lang === 'kn' ? 'ಸೈಟ್‌ಮ್ಯಾಪ್, ವೈರ್‌ಫ್ರೇಮ್ ಮತ್ತು ವಿನ್ಯಾಸ ಪದ್ಧತಿ' : 'Sitemap, wireframes, and design token system',
          days: 3,
        },
        {
          phase: lang === 'kn' ? 'ಸಂಪೂರ್ಣ ಅಭಿವೃದ್ಧಿ ಕಾರ್ಯ' : 'Full-Stack Implementation',
          deliverables: lang === 'kn' ? 'ರಿಯಾಕ್ಟ್ ಘಟಕಗಳು, ರೆಸ್ಪಾನ್ಸಿವ್ ಪುಟಗಳು' : 'React components, responsive layouts, API wiring',
          days: 8,
        },
        {
          phase: lang === 'kn' ? 'ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆ ಮತ್ತು ಪ್ರಿವ್ಯೂ' : 'QA Audit & Client Preview',
          deliverables: lang === 'kn' ? 'ಪರಿಶೀಲನೆ, ವೇಗ ತಪಾಸಣೆ, ಗ್ರಾಹಕ ಪ್ರಿವ್ಯೂ' : 'Cross-browser testing, Core Web Vitals audit, client review',
          days: 2,
        },
        {
          phase: lang === 'kn' ? 'ಅಂತಿಮ ವಿತರಣೆ ಮತ್ತು ಹಸ್ತಾಂತರ' : 'Master Release & DNS Handover',
          deliverables: lang === 'kn' ? 'ಮೂಲ ಕೋಡ್, ವೆಕ್ಟರ್ ಫೈಲ್‌ಗಳು ಮತ್ತು ರಸೀದಿ' : 'Production source code, vector assets, invoice',
          days: 1,
        },
      ],
      techStackRecommendation: ['React 19', 'Tailwind CSS', 'TypeScript', 'Node.js / Express'],
    };
  },

  async getAIRecommendation(params: { businessNiche: string; primaryGoal: string; currentChallenge: string; lang?: 'kn' | 'en' }) {
    const lang = params.lang || 'kn';
    try {
      const res = await fetch('/api/ai/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }

    return {
      analysis: lang === 'kn'
        ? 'ಮೊಬೈಲ್-ಸ್ನೇಹಿ ವೆಬ್ ಪರಿಹಾರ ಮತ್ತು ಸ್ಪಷ್ಟ ಬ್ರ್ಯಾಂಡ್ ವಿನ್ಯಾಸವನ್ನು ಒಟ್ಟಿಗೆ ಬಳಸುವುದರಿಂದ ನಿಮ್ಮ ವ್ಯಾಪಾರದಲ್ಲಿ ಹೆಚ್ಚಿನ ಗ್ರಾಹಕರು ದೊರೆಯುತ್ತಾರೆ.'
        : 'Your business will achieve higher conversion velocity by pairing a mobile-first web solution with clear brand design.',
      topRecommendedServiceId: 'one-page-business',
      bundleTitle: lang === 'kn' ? 'ವ್ಯಾಪಾರ ಬೆಳವಣಿಗೆಯ ಪ್ಯಾಕೇಜ್' : 'Commercial Growth Accelerator',
      services: [
        {
          title: lang === 'kn' ? 'ವೆಬ್‌ಸೈಟ್ ಅಭಿವೃದ್ಧಿ' : 'Website Development',
          rationale: lang === 'kn' ? 'ವೇಗವಾದ ಮೊಬೈಲ್ ವೆಬ್‌ಸೈಟ್ ಗ್ರಾಹಕರ ನಂಬಿಕೆ ಹೆಚ್ಚಿಸುತ್ತದೆ.' : 'Fast mobile-first storefront builds customer trust.',
          estimatedImpact: lang === 'kn' ? '+180% ಗ್ರಾಹಕ ಸಂಪರ್ಕ' : '+180% Engagement',
        },
        {
          title: lang === 'kn' ? 'ಲೋಗೋ ಮತ್ತು ಬ್ರ್ಯಾಂಡ್ ಗುರುತು' : 'Logo & Brand Identity',
          rationale: lang === 'kn' ? 'ಸ್ಥಳೀಯ ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ನಿಮ್ಮ ಬ್ರ್ಯಾಂಡ್ ಗುರುತನ್ನು ಬಲಪಡಿಸುತ್ತದೆ.' : 'Elevates visual authority above local competitors.',
          estimatedImpact: lang === 'kn' ? '+65% ಬ್ರ್ಯಾಂಡ್ ಗುರುತು' : '+65% Brand Recall',
        },
      ],
    };
  },

  async getAITicketReply(params: { ticketSubject: string; customerMessage: string; orderStatus?: string }) {
    try {
      const res = await fetch('/api/ai/ticket-reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }

    return {
      suggestedReply: `Dear Customer, thank you for contacting Sandhya Enterprises Support. Our operations team has reviewed your request and will post the next update inside your Client Dashboard shortly. For urgent help, call +91 8073407706.`,
      suggestedNextStatus: 'in_progress',
    };
  },

  async generateAIContent(params: { topic: string; format: string; tone?: string; lang?: 'kn' | 'en' }) {
    const lang = params.lang || 'kn';
    try {
      const res = await fetch('/api/ai/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      if (res.ok) return await res.json();
    } catch (e) {
      // fallback
    }

    return lang === 'kn'
      ? {
          headline: `${params.topic} — ನಿಮ್ಮ ವ್ಯಾಪಾರದ ಡಿಜಿಟಲ್ ಬೆಳವಣಿಗೆ`,
          subheading: `ಆಧುನಿಕ ವೆಬ್ ಪರಿಹಾರಗಳು ಮತ್ತು ಕ್ರಿಯೇಟಿವ್ ವಿನ್ಯಾಸದ ಮೂಲಕ ಕರ್ನಾಟಕದ ವ್ಯಾಪಾರಗಳಿಗೆ ಹೊಸ ವೇಗ`,
          body: `ಇಂದಿನ ಡಿಜಿಟಲ್ ಯುಗದಲ್ಲಿ ವೃತ್ತಿಪರ ವೆಬ್‌ಸೈಟ್, ಆಕರ್ಷಕ ವಿನ್ಯಾಸ ಮತ್ತು ಸ್ಪಷ್ಟ ಗ್ರಾಹಕ ಸಂವಹನವು ವ್ಯಾಪಾರದ ನಂಬಿಕೆಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.\n\nಸಂಧ್ಯ ಎಂಟರ್‌ಪ್ರೈಸಸ್ ಪ್ರತಿಯೊಂದು ಪ್ರಾಜೆಕ್ಟ್‌ನಲ್ಲೂ ಅಂತಿಮ ವಿತರಣೆಗೆ ಮುನ್ನ ಸಂಪೂರ್ಣ ಮಾನವ ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆಯನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ.`,
          keyTakeaways: [
            'ಪಾರದರ್ಶಕ ಮೈಲಿಗಲ್ಲು ಪಾವತಿ ವ್ಯವಸ್ಥೆ ಮತ್ತು ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ವಿತರಣೆ.',
            'ವೇಗದ ಮೊಬೈಲ್-ಸ್ನೇಹಿ ವಿನ್ಯಾಸದಿಂದ ಹೆಚ್ಚಿನ ಗ್ರಾಹಕರ ಆಕರ್ಷಣೆ.',
            'ನೇರ ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಬೆಂಬಲ ಸೇವೆ.',
          ],
        }
      : {
          headline: `Accelerating Business Growth with ${params.topic}`,
          subheading: `How modern web solutions and creative design transform digital operations in India`,
          body: `Indian businesses are rapidly expanding online. Companies investing in professional web development, high-fidelity UI/UX, and clear customer communication are earning lasting market trust across metropolitan and regional markets alike.\n\nSandhya Enterprises provides guaranteed execution standards with verifiable deliverables and mandatory human review before final delivery.`,
          keyTakeaways: [
            'Milestone-driven escrow creates accountability between client and studio team.',
            'High-speed mobile optimization directly improves customer conversion.',
            'Direct customer support lines ensure clear feedback and fast updates.',
          ],
        };
  },
};
