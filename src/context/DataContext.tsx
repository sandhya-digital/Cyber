import React, { createContext, useContext, useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { Service, Order, Invoice, SupportTicket, Notification } from '../types';
import { SERVICES_LIST } from '../data/servicesData';
import {
  GoogleBusinessPost,
  INITIAL_GOOGLE_BUSINESS_POSTS,
} from '../data/googlePostsData';
import { 
  INITIAL_ORDERS, 
  INITIAL_INVOICES, 
  INITIAL_TICKETS, 
  INITIAL_NOTIFICATIONS 
} from '../data/initialData';
import { api } from '../services/api';
import { useAuth } from './AuthContext';
import { PORTFOLIO_SAAS_URL, resolveAssetPath } from '../utils/assets';

const GOOGLE_POSTS_STORAGE_KEY = 'sandhya_google_business_posts_v1';

interface DataContextType {
  services: Service[];
  orders: Order[];
  invoices: Invoice[];
  tickets: SupportTicket[];
  googlePosts: GoogleBusinessPost[];
  addGooglePost: (post: Omit<GoogleBusinessPost, 'id'>) => GoogleBusinessPost;
  deleteGooglePost: (id: string) => void;
  resetGooglePosts: () => void;
  notifications: Notification[];
  unreadNotificationsCount: number;
  latestNotification: Notification | null;
  dismissLatestNotification: () => void;
  loading: boolean;
  refreshData: () => Promise<void>;
  createOrder: (orderData: any) => Promise<Order>;
  payAdvance: (orderId: string, paymentMethod?: string) => Promise<void>;
  payBalance: (orderId: string, paymentMethod?: string) => Promise<void>;
  deliverOrder: (orderId: string, deliverables?: any[]) => Promise<void>;
  uploadOrderFile: (orderId: string, fileData: any) => Promise<void>;
  createTicket: (ticketData: any) => Promise<SupportTicket>;
  sendTicketMessage: (ticketId: string, text: string, sender: 'customer' | 'admin', senderName?: string) => Promise<void>;
  markNotificationRead: (id: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  updateServicePrice: (id: string, basePrice: number, advancePercentage?: number) => Promise<void>;
  addCustomService: (data: Partial<Service>) => Promise<Service>;
  adminApproveDraft: (orderId: string, adminNotes?: string, draftId?: string) => Promise<void>;
  requestRevision: (orderId: string, feedback: string) => Promise<void>;
  customerApprovePreview: (orderId: string) => Promise<void>;
  generateDraft: (orderId: string, notes?: string) => Promise<void>;
  submitManualUpiPayment: (params: {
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
  }) => Promise<{ success: boolean; message: string; payment: any; order: any }>;
  adminVerifyPaymentApprove: (paymentId: string, adminNotes?: string) => Promise<void>;
  adminVerifyPaymentReject: (paymentId: string, reason?: string) => Promise<void>;
  adminRejectDraft: (orderId: string, reason: string) => Promise<void>;
  editOrderDetails: (orderId: string, data: any) => Promise<void>;
  releaseFinalFiles: (orderId: string) => Promise<void>;
  sendOrderUpdate: (orderId: string, message: string, markCompleted?: boolean) => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [services, setServices] = useState<Service[]>(SERVICES_LIST);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [invoices, setInvoices] = useState<Invoice[]>(INITIAL_INVOICES);
  const [tickets, setTickets] = useState<SupportTicket[]>(INITIAL_TICKETS);
  const [googlePosts, setGooglePosts] = useState<GoogleBusinessPost[]>(() => {
    try {
      const saved = typeof window !== 'undefined' ? window.localStorage.getItem(GOOGLE_POSTS_STORAGE_KEY) : null;
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((p: GoogleBusinessPost) => ({
            ...p,
            image: resolveAssetPath(p.image),
          }));
        }
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_GOOGLE_BUSINESS_POSTS;
  });
  const [rawNotifications, setRawNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [latestNotification, setLatestNotification] = useState<Notification | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const sessionStartRef = useRef<string>(new Date().toISOString());
  const hasHydratedRef = useRef<boolean>(false);
  const seenNotifIdsRef = useRef<Set<string>>(new Set());

  const activeNotifTargetId = user?.role === 'admin' ? 'user-demo-admin' : user?.id;

  const notifications = useMemo(() => {
    if (user) {
      if (user.role === 'admin') {
        return rawNotifications.filter(
          (n) => n.userId === user.id || n.userId === 'user-demo-admin' || n.userId === 'all'
        );
      }
      return rawNotifications.filter((n) => n.userId === user.id || n.userId === 'all');
    }
    // Guest session: show broadcast alerts or order/invoice notifications triggered during this session
    return rawNotifications.filter(
      (n) => n.userId === 'all' || (n.userId !== 'user-demo-admin' && n.createdAt >= sessionStartRef.current)
    );
  }, [rawNotifications, user]);

  const unreadNotificationsCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const dismissLatestNotification = useCallback(() => {
    setLatestNotification(null);
  }, []);

  // Detect brand-new unread notifications arriving after initial load
  useEffect(() => {
    if (!hasHydratedRef.current) {
      notifications.forEach((n) => seenNotifIdsRef.current.add(n.id));
      return;
    }

    const unseen = notifications.find((n) => !n.read && !seenNotifIdsRef.current.has(n.id));
    notifications.forEach((n) => seenNotifIdsRef.current.add(n.id));
    if (unseen) {
      setLatestNotification(unseen);
    }
  }, [notifications]);

  // Reset seen baseline when switching user roles/accounts so existing unread items don't false-toast
  useEffect(() => {
    hasHydratedRef.current = false;
    seenNotifIdsRef.current = new Set();
    setLatestNotification(null);
  }, [user?.id, user?.role]);

  const refreshData = useCallback(async () => {
    try {
      const [fetchedServices, fetchedOrders, fetchedInvoices, fetchedTickets, fetchedNotifs] = await Promise.all([
        api.getServices().catch(() => SERVICES_LIST),
        api.getOrders().catch(() => INITIAL_ORDERS),
        api.getInvoices().catch(() => INITIAL_INVOICES),
        api.getTickets().catch(() => INITIAL_TICKETS),
        api.getNotifications(activeNotifTargetId).catch(() => INITIAL_NOTIFICATIONS),
      ]);

      if (Array.isArray(fetchedServices) && fetchedServices.length > 0) setServices(fetchedServices);
      if (Array.isArray(fetchedOrders)) setOrders(fetchedOrders);
      if (Array.isArray(fetchedInvoices)) setInvoices(fetchedInvoices);
      if (Array.isArray(fetchedTickets)) setTickets(fetchedTickets);
      if (Array.isArray(fetchedNotifs)) setRawNotifications(fetchedNotifs);
    } catch (err) {
      console.warn('Backend sync warning, using local state:', err);
    } finally {
      setLoading(false);
      setTimeout(() => {
        hasHydratedRef.current = true;
      }, 0);
    }
  }, [activeNotifTargetId]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  // Periodic background sync (every 15s while visible) for live order status & invoice alerts
  useEffect(() => {
    const interval = setInterval(() => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        refreshData();
      }
    }, 15000);
    return () => clearInterval(interval);
  }, [refreshData]);

  const createOrder = async (orderData: any): Promise<Order> => {
    try {
      const created = await api.createOrder(orderData);
      setOrders((prev) => [created, ...prev]);
      await refreshData();
      return created;
    } catch (err) {
      // Local optimistic fallback
      const matched = services.find((s) => s.id === orderData.serviceId);
      const totalAmount =
        orderData.totalAmount !== undefined && orderData.totalAmount !== null
          ? Number(orderData.totalAmount)
          : matched
            ? matched.basePrice
            : 15000;
      const isCyberRequest = String(orderData.serviceId || '').startsWith('cyber-') || totalAmount === 0;
      const advancePercentage =
        orderData.advancePercentage !== undefined && orderData.advancePercentage !== null
          ? Number(orderData.advancePercentage)
          : 50;
      const advanceAmount = Math.round(totalAmount * (advancePercentage / 100));
      const orderNumber = `SE-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

      const newOrder: Order = {
        id: `ord-${Date.now()}`,
        orderNumber,
        serviceId: orderData.serviceId,
        serviceTitle: matched ? matched.title : orderData.serviceTitle || 'Digital Service',
        customerId: orderData.customerId || 'user-demo-customer',
        customerName: orderData.customerName || 'Valued Client',
        customerEmail: orderData.customerEmail || 'client@sandhyaenterprises.in',
        customerPhone: orderData.customerPhone || '+91 8073407706',
        requirements: orderData.requirements,
        totalAmount,
        advanceAmount,
        remainingAmount: totalAmount - advanceAmount,
        isAdvancePaid: isCyberRequest ? true : false,
        isBalancePaid: false,
        status: isCyberRequest ? 'admin_review' : 'pending_advance',
        progressPercentage: isCyberRequest ? 35 : 15,
        milestones: isCyberRequest
          ? [
              { id: 'm-1', title: 'Service Request Submitted', status: 'completed', date: new Date().toISOString().split('T')[0], description: 'Assistance checklist submitted.' },
              { id: 'm-2', title: 'Admin Receives Request', status: 'completed', date: new Date().toISOString().split('T')[0], description: 'Logged in operations desk.' },
              { id: 'm-3', title: 'Admin Reviews Documents', status: 'active', description: 'Specialist verification underway.' },
              { id: 'm-4', title: 'Customer Gets Update', status: 'pending', description: 'Portal guidance and update notice.' },
              { id: 'm-5', title: 'Service Completed', status: 'pending', description: 'Request closed and archived.' },
            ]
          : [
              { id: 'm-1', title: 'Requirement Scope Confirmed', status: 'completed', date: new Date().toISOString().split('T')[0], description: 'Detailed brief received.' },
              { id: 'm-2', title: `${advancePercentage}% Advance Milestone Escrow`, status: 'active', description: 'Advance payment required to start work.' },
              { id: 'm-3', title: 'Active Production & Design', status: 'pending', description: 'Execution phase.' },
              { id: 'm-4', title: 'QA Review & Client Preview', status: 'pending', description: 'Review watermarked preview.' },
              { id: 'm-5', title: 'Final Balance Settlement & Release', status: 'pending', description: 'Unlock deliverables.' },
            ],
        files: orderData.files || [],
        deliverables: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setOrders((prev) => [newOrder, ...prev]);
      const nowIso = new Date().toISOString();
      const targetCustomer = newOrder.customerId;
      const newInvoice: Invoice = {
        id: `inv-${Date.now()}`,
        invoiceNumber: `INV-${orderNumber}`,
        orderId: newOrder.id,
        orderNumber,
        customerName: newOrder.customerName,
        customerEmail: newOrder.customerEmail,
        customerPhone: newOrder.customerPhone,
        serviceTitle: newOrder.serviceTitle,
        totalAmount,
        advancePaid: 0,
        balancePaid: 0,
        taxGst: Math.round(totalAmount * 0.18),
        paymentMethod: isCyberRequest ? 'Service Assistance Fee Quote' : 'Pending Payment Initiation',
        paymentStatus: 'pending',
        issuedAt: nowIso,
      };
      setInvoices((prev) => [newInvoice, ...prev]);
      setRawNotifications((prev) => [
        {
          id: `notif-${Date.now()}-inv`,
          userId: targetCustomer,
          title: `Invoice Generated: ${newInvoice.invoiceNumber}`,
          message: `Invoice ${newInvoice.invoiceNumber} for Order #${orderNumber} has been generated.`,
          type: 'payment',
          read: false,
          createdAt: nowIso,
          link: 'invoices',
        },
        {
          id: `notif-${Date.now()}-ord`,
          userId: targetCustomer,
          title: `Order Created: #${orderNumber}`,
          message: `Order #${orderNumber} (${newOrder.serviceTitle}) is registered.`,
          type: 'order',
          read: false,
          createdAt: nowIso,
          link: 'orders',
        },
        ...prev,
      ]);
      return newOrder;
    }
  };

  const payAdvance = async (orderId: string, paymentMethod = 'UPI (Instant Escrow)') => {
    try {
      await api.payAdvance(orderId, paymentMethod);
      await refreshData();
    } catch {
      // Optimistic update
      setOrders((prev) =>
        prev.map((o) => {
          if (o.id === orderId) {
            const updated = { ...o, isAdvancePaid: true, status: 'in_progress' as const, progressPercentage: 50 };
            if (updated.milestones[1]) updated.milestones[1].status = 'completed';
            if (updated.milestones[2]) updated.milestones[2].status = 'active';
            return updated;
          }
          return o;
        })
      );
    }
  };

  const payBalance = async (orderId: string, paymentMethod = 'UPI / NetBanking') => {
    try {
      await api.payBalance(orderId, paymentMethod);
      await refreshData();
    } catch {
      setOrders((prev) =>
        prev.map((o) => {
          if (o.id === orderId) {
            const updated = {
              ...o,
              isBalancePaid: true,
              remainingAmount: 0,
              status: 'completed' as const,
              progressPercentage: 100,
            };
            updated.milestones.forEach((m) => (m.status = 'completed'));
            return updated;
          }
          return o;
        })
      );
    }
  };

  const deliverOrder = async (orderId: string, deliverables?: any[]) => {
    try {
      await api.deliverOrder(orderId, deliverables);
      await refreshData();
    } catch {
      setOrders((prev) =>
        prev.map((o) => {
          if (o.id === orderId) {
            return {
              ...o,
              status: 'pending_balance' as const,
              progressPercentage: 90,
              deliverables: [
                {
                  id: `del-${Date.now()}`,
                  name: `${o.serviceTitle.replace(/\s+/g, '_')}_Final_Deliverables.zip`,
                  size: '38.4 MB',
                  uploadedAt: new Date().toISOString().split('T')[0],
                  uploadedBy: 'admin',
                  url: '#',
                  type: 'application/zip',
                },
              ],
            };
          }
          return o;
        })
      );
    }
  };

  const uploadOrderFile = async (orderId: string, fileData: any) => {
    try {
      await api.uploadOrderFile(orderId, fileData);
      await refreshData();
    } catch {
      setOrders((prev) =>
        prev.map((o) => {
          if (o.id === orderId) {
            return {
              ...o,
              files: [...o.files, { ...fileData, id: `f-${Date.now()}`, uploadedAt: new Date().toISOString().split('T')[0] }],
            };
          }
          return o;
        })
      );
    }
  };

  const createTicket = async (ticketData: any): Promise<SupportTicket> => {
    try {
      const created = await api.createTicket(ticketData);
      setTickets((prev) => [created, ...prev]);
      return created;
    } catch {
      const newTicket: SupportTicket = {
        id: `tkt-${Date.now()}`,
        ticketNumber: `TCK-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
        customerId: ticketData.customerId || 'user-demo-customer',
        customerName: ticketData.customerName || 'Rohan Sharma',
        customerEmail: ticketData.customerEmail || 'rohan.sharma@apextech.in',
        subject: ticketData.subject,
        category: ticketData.category || 'General',
        priority: ticketData.priority || 'medium',
        status: 'open',
        messages: [
          {
            id: `msg-${Date.now()}`,
            sender: 'customer',
            senderName: ticketData.customerName || 'Rohan Sharma',
            text: ticketData.initialMessage,
            timestamp: new Date().toISOString(),
          },
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setTickets((prev) => [newTicket, ...prev]);
      return newTicket;
    }
  };

  const sendTicketMessage = async (ticketId: string, text: string, sender: 'customer' | 'admin', senderName?: string) => {
    try {
      await api.sendTicketMessage(ticketId, text, sender, senderName);
      await refreshData();
    } catch {
      setTickets((prev) =>
        prev.map((t) => {
          if (t.id === ticketId) {
            return {
              ...t,
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender,
                  senderName: senderName || (sender === 'admin' ? 'Sandhya Enterprises Support' : 'Customer'),
                  text,
                  timestamp: new Date().toISOString(),
                },
              ],
            };
          }
          return t;
        })
      );
    }
  };

  const markNotificationRead = async (id: string) => {
    setRawNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
    if (latestNotification?.id === id) {
      setLatestNotification(null);
    }
    try {
      await api.markNotificationRead(id);
    } catch {}
  };

  const markAllNotificationsRead = async () => {
    const visibleIds = new Set(notifications.map((n) => n.id));
    setRawNotifications((prev) =>
      prev.map((n) => (visibleIds.has(n.id) ? { ...n, read: true } : n))
    );
    setLatestNotification(null);
    try {
      await api.markAllNotificationsRead(activeNotifTargetId);
    } catch {}
  };

  const updateServicePrice = async (id: string, basePrice: number, advancePercentage = 50) => {
    try {
      await api.updateService(id, { basePrice, advancePercentage });
      await refreshData();
    } catch {
      setServices((prev) => prev.map((s) => (s.id === id ? { ...s, basePrice, advancePercentage } : s)));
    }
  };

  const addCustomService = async (data: Partial<Service>): Promise<Service> => {
    try {
      const created = await api.addService(data);
      setServices((prev) => [...prev, created]);
      return created;
    } catch {
      const newService: Service = {
        id: `srv-${Date.now()}`,
        slug: (data.title || 'service').toLowerCase().replace(/\s+/g, '-'),
        category: data.category || 'development',
        title: data.title || 'Custom Enterprise Solution',
        shortDescription: data.shortDescription || 'Tailored digital service.',
        description: data.description || 'Full-cycle enterprise service.',
        features: data.features || ['Dedicated Project Manager', 'SLA Support'],
        deliverables: data.deliverables || ['Master Assets', 'Source Code'],
        basePrice: data.basePrice || 20000,
        advancePercentage: data.advancePercentage || 50,
        turnaroundDays: data.turnaroundDays || 10,
        iconName: 'Sparkles',
      };
      setServices((prev) => [...prev, newService]);
      return newService;
    }
  };

  const adminApproveDraft = async (orderId: string, adminNotes?: string, draftId?: string) => {
    try {
      await api.adminApproveDraft(orderId, adminNotes, draftId);
      await refreshData();
    } catch {
      setOrders((prev) =>
        prev.map((o) => {
          if (o.id === orderId) {
            const updatedDrafts = o.aiDrafts ? [...o.aiDrafts] : [];
            if (updatedDrafts.length > 0) {
              const last = updatedDrafts[updatedDrafts.length - 1];
              last.adminStatus = 'approved';
              last.adminNotes = adminNotes || 'Admin approved.';
              last.adminApprovedAt = new Date().toISOString();
            }
            return {
              ...o,
              previewUnlockedForCustomer: true,
              status: 'preview_ready',
              progressPercentage: 75,
              aiDrafts: updatedDrafts,
            };
          }
          return o;
        })
      );
    }
  };

  const requestRevision = async (orderId: string, feedback: string) => {
    try {
      await api.requestRevision(orderId, feedback);
      await refreshData();
    } catch {
      setOrders((prev) =>
        prev.map((o) => {
          if (o.id === orderId) {
            const nextVersion = (o.activeDraftVersion || o.aiDrafts?.length || 1) + 1;
            const newDraft = {
              id: `draft-${Date.now()}-v${nextVersion}`,
              version: nextVersion,
              generatedAt: new Date().toISOString(),
              title: `Draft v${nextVersion} (Revised per Customer Feedback): ${o.serviceTitle}`,
              summary: `Revised draft prepared incorporating feedback: "${feedback.slice(0, 80)}"`,
              content: `SANDHYA ENTERPRISES REVISED SPECIFICATION (v${nextVersion})\nClient Notes: ${feedback}\nStatus: Sent strictly to Admin for QA verification.`,
              previewImageUrl: PORTFOLIO_SAAS_URL,
              lowResQualityNotice: 'Low-Resolution 480p Watermarked Preview — Confidential Review Draft',
              adminStatus: 'pending_review' as const,
              customerFeedback: feedback,
            };
            return {
              ...o,
              previewUnlockedForCustomer: false, // Hidden from customer until Admin approves
              status: 'revision_requested',
              progressPercentage: 60,
              activeDraftVersion: nextVersion,
              aiDrafts: [...(o.aiDrafts || []), newDraft],
              revisionNotes: [...(o.revisionNotes || []), feedback],
              lastRevisionRequest: feedback,
            };
          }
          return o;
        })
      );
    }
  };

  const customerApprovePreview = async (orderId: string) => {
    try {
      await api.customerApprovePreview(orderId);
      await refreshData();
    } catch {
      setOrders((prev) =>
        prev.map((o) => {
          if (o.id === orderId) {
            return {
              ...o,
              status: 'pending_balance',
              progressPercentage: 90,
            };
          }
          return o;
        })
      );
    }
  };

  const generateDraft = async (orderId: string, notes?: string) => {
    try {
      await api.generateDraft(orderId, notes);
      await refreshData();
    } catch {
      await refreshData();
    }
  };

  const submitManualUpiPayment = async (params: any) => {
    const res = await api.submitManualUpiPayment(params);
    await refreshData();
    return res;
  };

  const adminVerifyPaymentApprove = async (paymentId: string, adminNotes?: string) => {
    await api.adminVerifyPaymentApprove(paymentId, adminNotes);
    await refreshData();
  };

  const adminVerifyPaymentReject = async (paymentId: string, reason?: string) => {
    await api.adminVerifyPaymentReject(paymentId, reason);
    await refreshData();
  };

  const adminRejectDraft = async (orderId: string, reason: string) => {
    await api.adminRejectDraft(orderId, reason);
    await refreshData();
  };

  const editOrderDetails = async (orderId: string, data: any) => {
    await api.editOrderDetails(orderId, data);
    await refreshData();
  };

  const releaseFinalFiles = async (orderId: string) => {
    await api.releaseFinalFiles(orderId);
    await refreshData();
  };

  const sendOrderUpdate = async (orderId: string, message: string, markCompleted = false) => {
    await api.sendOrderUpdate(orderId, { message, markCompleted });
    await refreshData();
  };

  const addGooglePost = useCallback((post: Omit<GoogleBusinessPost, 'id'>): GoogleBusinessPost => {
    const created: GoogleBusinessPost = {
      ...post,
      id: `gbp-${Date.now()}`,
    };
    setGooglePosts((prev) => {
      const updated = [created, ...prev];
      try {
        window.localStorage.setItem(GOOGLE_POSTS_STORAGE_KEY, JSON.stringify(updated));
      } catch {}
      return updated;
    });
    return created;
  }, []);

  const deleteGooglePost = useCallback((id: string) => {
    setGooglePosts((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      try {
        window.localStorage.setItem(GOOGLE_POSTS_STORAGE_KEY, JSON.stringify(updated));
      } catch {}
      return updated;
    });
  }, []);

  const resetGooglePosts = useCallback(() => {
    setGooglePosts(INITIAL_GOOGLE_BUSINESS_POSTS);
    try {
      window.localStorage.setItem(GOOGLE_POSTS_STORAGE_KEY, JSON.stringify(INITIAL_GOOGLE_BUSINESS_POSTS));
    } catch {}
  }, []);

  return (
    <DataContext.Provider
      value={{
        services,
        orders,
        invoices,
        tickets,
        googlePosts,
        addGooglePost,
        deleteGooglePost,
        resetGooglePosts,
        notifications,
        unreadNotificationsCount,
        latestNotification,
        dismissLatestNotification,
        loading,
        refreshData,
        createOrder,
        payAdvance,
        payBalance,
        deliverOrder,
        uploadOrderFile,
        createTicket,
        sendTicketMessage,
        markNotificationRead,
        markAllNotificationsRead,
        updateServicePrice,
        addCustomService,
        adminApproveDraft,
        requestRevision,
        customerApprovePreview,
        generateDraft,
        submitManualUpiPayment,
        adminVerifyPaymentApprove,
        adminVerifyPaymentReject,
        adminRejectDraft,
        editOrderDetails,
        releaseFinalFiles,
        sendOrderUpdate,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
