import { Router, Response } from 'express';
import { db } from '../db/store.js';
import { AuthRequest } from '../middleware/auth.js';
import { Order, Invoice } from '../../src/types';
import { generateAIDraft } from '../services/aiDraftGenerator.js';

const router = Router();

// GET /api/orders - List orders (with role/customer filtering)
router.get('/', (req: AuthRequest, res: Response) => {
  const customerId = (req.query.customerId as string) || (req.user?.role === 'customer' ? req.user.id : undefined);
  const status = req.query.status as string;

  let result = db.getOrders(customerId);
  if (status) {
    result = result.filter((o) => o.status === status);
  }
  res.json(result);
});

// GET /api/orders/:id - Get specific order details
router.get('/:id', (req: AuthRequest, res: Response) => {
  const order = db.findOrderById(req.params.id);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  // Find linked invoice
  const invoice = db.findInvoiceById(order.id);
  res.json({ ...order, invoice });
});

// POST /api/orders - Create new service order
router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const {
      serviceId,
      serviceTitle,
      customerId,
      customerName,
      customerEmail,
      customerPhone,
      requirements,
      totalAmount,
      advancePercentage = 50,
      files = [],
    } = req.body;

    const matchedService = db.findServiceById(serviceId);
    const finalTitle = matchedService ? matchedService.title : serviceTitle || 'Custom Digital Service';
    const finalTotal =
      totalAmount !== undefined && totalAmount !== null
        ? Number(totalAmount)
        : matchedService
          ? matchedService.basePrice
          : 24999;
    const advPercent =
      advancePercentage !== undefined && advancePercentage !== null ? Number(advancePercentage) : 50;
    const isCyberRequest = String(serviceId || '').startsWith('cyber-') || finalTotal === 0;
    const advanceAmount = Math.round(finalTotal * (advPercent / 100));
    const remainingAmount = finalTotal - advanceAmount;

    const orderNumber = `SE-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const orderId = `ord-${Date.now()}`;
    const invoiceId = `inv-${Date.now()}`;

    const effectiveCustomerId = customerId || req.user?.id || 'user-demo-customer';
    const effectiveCustomerName = customerName || req.user?.name || 'Rohan Sharma';
    const effectiveCustomerEmail = customerEmail || req.user?.email || 'rohan.sharma@apextech.in';
    const effectiveCustomerPhone = customerPhone || '+91 8073407706';
    const effectiveReqs = requirements || 'Service specifications submitted through Sandhya Enterprises portal.';

    // Initial internal brief draft routed ONLY to Admin Dashboard
    const initialDraft = await generateAIDraft({
      serviceTitle: finalTitle,
      requirements: effectiveReqs,
      customerName: effectiveCustomerName,
      version: 1,
    });

    const newOrder: Order = {
      id: orderId,
      orderNumber,
      serviceId: serviceId || 'srv-custom',
      serviceTitle: finalTitle,
      customerId: effectiveCustomerId,
      customerName: effectiveCustomerName,
      customerEmail: effectiveCustomerEmail,
      customerPhone: effectiveCustomerPhone,
      requirements: effectiveReqs,
      totalAmount: finalTotal,
      advanceAmount,
      remainingAmount,
      isAdvancePaid: isCyberRequest ? true : false,
      isBalancePaid: false,
      status: isCyberRequest ? 'admin_review' : 'pending_advance',
      progressPercentage: isCyberRequest ? 35 : 15,
      milestones: isCyberRequest
        ? [
            {
              id: `m-${Date.now()}-1`,
              title: 'Service Request Submitted',
              status: 'completed',
              date: new Date().toISOString().split('T')[0],
              description: 'Online assistance request & document checklist submitted by customer.',
            },
            {
              id: `m-${Date.now()}-2`,
              title: 'Admin Receives Request',
              status: 'completed',
              date: new Date().toISOString().split('T')[0],
              description: 'Request logged in Sandhya Enterprises Operations Desk.',
            },
            {
              id: `m-${Date.now()}-3`,
              title: 'Admin Reviews Documents & Requirements',
              status: 'active',
              description: 'Sandhya Enterprises specialist verifies uploaded document readiness and request details.',
            },
            {
              id: `m-${Date.now()}-4`,
              title: 'Customer Gets Update',
              status: 'pending',
              description: 'Status update, preparation guidance, or acknowledgement notice sent to customer.',
            },
            {
              id: `m-${Date.now()}-5`,
              title: 'Service Completed',
              status: 'pending',
              description: 'Online assistance completed and final acknowledgement archived.',
            },
          ]
        : [
            {
              id: `m-${Date.now()}-1`,
              title: 'Scope Brief & Asset Verification',
              status: 'completed',
              date: new Date().toISOString().split('T')[0],
              description: 'Client specifications and creative brief validated by operations desk.',
            },
            {
              id: `m-${Date.now()}-2`,
              title: `${advPercent}% Advance Escrow Milestone`,
              status: 'active',
              description: `Advance payment of ₹${advanceAmount.toLocaleString('en-IN')} locks project sprint and commences work.`,
            },
            {
              id: `m-${Date.now()}-3`,
              title: 'Project Drafting & Admin QA',
              status: 'pending',
              description: 'Initial draft sent strictly to Sandhya Enterprises Admin Dashboard for QA verification.',
            },
            {
              id: `m-${Date.now()}-4`,
              title: 'Watermarked Client Preview & Revisions',
              status: 'pending',
              description: 'After Admin approval, watermarked preview is released for client approval or revisions.',
            },
            {
              id: `m-${Date.now()}-5`,
              title: 'Final Settlement & Production Handover',
              status: 'pending',
              description: 'Remaining settlement unlocks high-res production exports and commercial deliverables.',
            },
          ],
      files: files.map((f: any, idx: number) => ({
        id: `f-${Date.now()}-${idx}`,
        name: f.name || 'Project_Brief.pdf',
        size: f.size || '1.8 MB',
        uploadedAt: new Date().toISOString().split('T')[0],
        uploadedBy: 'customer',
        url: '#',
        type: f.type || 'application/pdf',
      })),
      deliverables: [],
      aiDrafts: [initialDraft],
      activeDraftVersion: 1,
      previewUnlockedForCustomer: false,
      collectedAssets: req.body.collectedAssets || undefined,
      workflowStage: 'Admin Review',
      invoiceId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.createOrder(newOrder);

    // Create Initial Pending Invoice
    const newInvoice: Invoice = {
      id: invoiceId,
      invoiceNumber: `INV-${orderNumber}`,
      orderId: newOrder.id,
      orderNumber,
      customerName: newOrder.customerName,
      customerEmail: newOrder.customerEmail,
      customerPhone: newOrder.customerPhone,
      customerAddress: 'Client Billing Address, India',
      serviceTitle: isCyberRequest ? finalTitle : `${finalTitle} (${advPercent}% Advance Escrow)`,
      totalAmount: finalTotal,
      advancePaid: 0,
      balancePaid: 0,
      taxGst: Math.round(finalTotal * 0.18),
      paymentMethod: isCyberRequest ? 'Service Assistance Fee Quote' : 'Pending Payment Initiation',
      paymentStatus: 'pending',
      issuedAt: new Date().toISOString(),
    };
    db.createInvoice(newInvoice);

    // Push notification to user for Order Creation
    db.createNotification({
      id: `notif-${Date.now()}-ord`,
      userId: newOrder.customerId,
      title: isCyberRequest ? 'Service Request Received' : 'Order Created Successfully',
      message: isCyberRequest
        ? `Request #${orderNumber} for "${finalTitle}" has been received. Status: Admin Review.`
        : `Order #${orderNumber} for "${finalTitle}" is registered. Status: Pending Advance.`,
      type: 'order',
      read: false,
      createdAt: new Date().toISOString(),
      link: 'orders',
    });

    // Push notification to user for Invoice Generation
    db.createNotification({
      id: `notif-${Date.now()}-inv`,
      userId: newOrder.customerId,
      title: `Invoice Generated: ${newInvoice.invoiceNumber}`,
      message:
        finalTotal > 0
          ? `GST Tax Invoice ${newInvoice.invoiceNumber} (GSTIN: 29CJXPR4809J1Z6) for Order #${orderNumber} (₹${finalTotal.toLocaleString('en-IN')}) has been generated.`
          : `Service Quote Invoice ${newInvoice.invoiceNumber} (GSTIN: 29CJXPR4809J1Z6) for Request #${orderNumber} has been generated.`,
      type: 'payment',
      read: false,
      createdAt: new Date().toISOString(),
      link: 'invoices',
    });

    // Push notification to Admin
    db.createNotification({
      id: `notif-admin-${Date.now()}`,
      userId: 'user-demo-admin',
      title: isCyberRequest ? `New Online Cyber Service Request #${orderNumber}` : `New Order & Draft v1 Ready: #${orderNumber}`,
      message: isCyberRequest
        ? `Customer ${effectiveCustomerName} requested "${finalTitle}". Review required in Admin Dashboard.`
        : `Order #${orderNumber} (${finalTitle}) & Draft v1 are queued in Admin Dashboard. Invoice ${newInvoice.invoiceNumber} issued.`,
      type: 'order',
      read: false,
      createdAt: new Date().toISOString(),
      link: 'orders',
    });

    res.status(201).json({ order: newOrder, invoice: newInvoice });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Failed to create order' });
  }
});

// POST /api/orders/:id/pay-advance - Process 50% Advance Escrow Payment
router.post('/:id/pay-advance', (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { paymentMethod = 'UPI Escrow (Instant)' } = req.body;

  const order = db.findOrderById(id);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  // Update order state
  order.isAdvancePaid = true;
  order.status = 'in_progress';
  order.progressPercentage = 45;
  order.updatedAt = new Date().toISOString();

  // Update milestone progression
  if (order.milestones[1]) {
    order.milestones[1].status = 'completed';
    order.milestones[1].date = new Date().toISOString().split('T')[0];
  }
  if (order.milestones[2]) {
    order.milestones[2].status = 'active';
  }

  db.updateOrder(order.id, order);

  // Update linked invoice
  const invoice = db.findInvoiceById(order.id) || (order.invoiceId ? db.findInvoiceById(order.invoiceId) : undefined);
  if (invoice) {
    invoice.advancePaid = order.advanceAmount;
    invoice.paymentStatus = 'advance_paid';
    invoice.paymentMethod = paymentMethod;
    invoice.paidAt = new Date().toISOString();
    db.updateInvoice(invoice.id, invoice);
  }

  // Record in payments ledger
  db.recordPayment({
    id: `pay-${Date.now()}`,
    payment_number: `PAY-${order.orderNumber}-ADV`,
    order_id: order.id,
    invoice_id: invoice?.id || order.invoiceId,
    customer_id: order.customerId,
    amount: order.advanceAmount,
    currency: 'INR',
    payment_type: 'advance',
    payment_method: (paymentMethod.toLowerCase().includes('card') ? 'card' : paymentMethod.toLowerCase().includes('net') ? 'netbanking' : 'upi') as any,
    transaction_reference: `UPI/${Math.floor(100000000000 + Math.random() * 900000000000)}/SENVIX`,
    status: 'success',
    gateway: paymentMethod,
    receipt_url: `/api/invoices/${invoice?.id || order.invoiceId}`,
    paid_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
  });

  // Send Notifications (Order status change + Invoice updated)
  db.createNotification({
    id: `notif-${Date.now()}-adv`,
    userId: order.customerId,
    title: `Order #${order.orderNumber} Status: In Progress`,
    message: `Advance payment of ₹${order.advanceAmount.toLocaleString('en-IN')} confirmed. Work has started on #${order.orderNumber}!`,
    type: 'order',
    read: false,
    createdAt: new Date().toISOString(),
    link: 'orders',
  });

  if (invoice) {
    db.createNotification({
      id: `notif-${Date.now()}-inv`,
      userId: order.customerId,
      title: `Invoice Updated: ${invoice.invoiceNumber}`,
      message: `Invoice ${invoice.invoiceNumber} updated to Advance Paid (₹${order.advanceAmount.toLocaleString('en-IN')} credited).`,
      type: 'payment',
      read: false,
      createdAt: new Date().toISOString(),
      link: 'invoices',
    });
  }

  res.json({ success: true, order, invoice });
});

// POST /api/orders/:id/pay-balance - Settle Remaining Balance & Release Master Files
router.post('/:id/pay-balance', (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { paymentMethod = 'UPI / NetBanking' } = req.body;

  const order = db.findOrderById(id);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  order.isBalancePaid = true;
  order.remainingAmount = 0;
  order.status = 'completed';
  order.progressPercentage = 100;
  order.updatedAt = new Date().toISOString();

  // Complete all milestones
  order.milestones.forEach((m) => {
    m.status = 'completed';
    if (!m.date) m.date = new Date().toISOString().split('T')[0];
  });

  // Ensure deliverables are populated and unlocked
  if (order.deliverables.length === 0) {
    order.deliverables = [
      {
        id: `del-${Date.now()}-1`,
        name: `${order.serviceTitle.replace(/\s+/g, '_')}_Master_Production_Package.zip`,
        size: '48.6 MB',
        uploadedAt: new Date().toISOString().split('T')[0],
        uploadedBy: 'admin',
        url: '#',
        type: 'application/zip',
      },
      {
        id: `del-${Date.now()}-2`,
        name: 'Handover_Specification_And_Commercial_License.pdf',
        size: '2.4 MB',
        uploadedAt: new Date().toISOString().split('T')[0],
        uploadedBy: 'admin',
        url: '#',
        type: 'application/pdf',
      },
    ];
  }

  db.updateOrder(order.id, order);

  // Update invoice to fully paid
  const invoice = db.findInvoiceById(order.id) || (order.invoiceId ? db.findInvoiceById(order.invoiceId) : undefined);
  if (invoice) {
    invoice.balancePaid = order.totalAmount - order.advanceAmount;
    invoice.paymentStatus = 'fully_paid';
    invoice.paymentMethod = paymentMethod;
    invoice.paidAt = new Date().toISOString();
    db.updateInvoice(invoice.id, invoice);
  }

  // Unlock deliverables in files collection
  db.unlockOrderDeliverables(order.id);

  // Record balance payment in ledger
  const balancePaidAmount = order.totalAmount - order.advanceAmount;
  db.recordPayment({
    id: `pay-${Date.now()}`,
    payment_number: `PAY-${order.orderNumber}-BAL`,
    order_id: order.id,
    invoice_id: invoice?.id || order.invoiceId,
    customer_id: order.customerId,
    amount: balancePaidAmount,
    currency: 'INR',
    payment_type: 'balance',
    payment_method: (paymentMethod.toLowerCase().includes('card') ? 'card' : paymentMethod.toLowerCase().includes('net') ? 'netbanking' : 'upi') as any,
    transaction_reference: `UPI/${Math.floor(100000000000 + Math.random() * 900000000000)}/SENVIX_SETTLED`,
    status: 'success',
    gateway: paymentMethod,
    receipt_url: `/api/invoices/${invoice?.id || order.invoiceId}`,
    paid_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
  });

  db.createNotification({
    id: `notif-${Date.now()}-bal`,
    userId: order.customerId,
    title: `Order #${order.orderNumber} Completed & Files Released`,
    message: `Full payment settled! All final high-resolution assets and licenses for #${order.orderNumber} are now unlocked for immediate download.`,
    type: 'delivery',
    read: false,
    createdAt: new Date().toISOString(),
    link: 'orders',
  });

  if (invoice) {
    db.createNotification({
      id: `notif-${Date.now()}-inv`,
      userId: order.customerId,
      title: `Final Tax Invoice Settled: ${invoice.invoiceNumber}`,
      message: `Invoice ${invoice.invoiceNumber} (GSTIN: 29CJXPR4809J1Z6) is marked Fully Paid. Download your GST tax invoice receipt anytime.`,
      type: 'payment',
      read: false,
      createdAt: new Date().toISOString(),
      link: 'invoices',
    });
  }

  res.json({ success: true, order, invoice });
});

// POST /api/orders/:id/deliver - Admin Uploads Staging Deliverables
router.post('/:id/deliver', (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { deliverables = [], markForBalance = true } = req.body;

  const order = db.findOrderById(id);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  order.deliverables = deliverables.length > 0 ? deliverables : [
    {
      id: `del-${Date.now()}`,
      name: `${order.serviceTitle.replace(/\s+/g, '_')}_Staging_Deliverables_v1.zip`,
      size: '38.2 MB',
      uploadedAt: new Date().toISOString().split('T')[0],
      uploadedBy: 'admin',
      url: '#',
      type: 'application/zip',
    },
  ];

  if (markForBalance && !order.isBalancePaid) {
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

  order.updatedAt = new Date().toISOString();
  db.updateOrder(order.id, order);

  db.createNotification({
    id: `notif-${Date.now()}`,
    userId: order.customerId,
    title: 'Deliverables Ready for Review',
    message: `The Sandhya Enterprises team has uploaded production assets for #${order.orderNumber}. Complete remaining balance settlement to unlock master files.`,
    type: 'delivery',
    read: false,
    createdAt: new Date().toISOString(),
    link: 'orders',
  });

  res.json({ success: true, order });
});

// POST /api/orders/:id/generate-draft - Admin triggers draft generation/regeneration
router.post('/:id/generate-draft', async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { notes, customPrompt } = req.body;

  const order = db.findOrderById(id);
  if (!order) return res.status(404).json({ error: 'Order not found' });

  const nextVersion = (order.activeDraftVersion || (order.aiDrafts?.length || 0)) + 1;
  const draft = await generateAIDraft({
    serviceTitle: order.serviceTitle,
    requirements: order.requirements,
    customerName: order.customerName,
    version: nextVersion,
    customerFeedback: notes || customPrompt,
  });

  order.aiDrafts = [...(order.aiDrafts || []), draft];
  order.activeDraftVersion = nextVersion;
  // CRITICAL RULE: AI must never deliver final work directly to customers!
  order.previewUnlockedForCustomer = false; 
  order.status = 'admin_review';
  order.progressPercentage = 55;
  order.updatedAt = new Date().toISOString();

  db.updateOrder(order.id, order);

  db.createNotification({
    id: `notif-admin-${Date.now()}`,
    userId: 'user-demo-admin',
    title: `Project Draft v${nextVersion} Prepared`,
    message: `Draft v${nextVersion} for #${order.orderNumber} is ready in the Admin Review Queue.`,
    type: 'order',
    read: false,
    createdAt: new Date().toISOString(),
    link: 'orders',
  });

  res.json({ success: true, order, draft });
});

// POST /api/orders/:id/admin-approve-draft - Admin reviews & approves draft -> releases watermarked preview to customer
router.post('/:id/admin-approve-draft', (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { adminNotes, draftId } = req.body;

  const order = db.findOrderById(id);
  if (!order) return res.status(404).json({ error: 'Order not found' });

  // Update target draft status to approved
  if (order.aiDrafts && order.aiDrafts.length > 0) {
    const targetDraft = draftId 
      ? order.aiDrafts.find((d) => d.id === draftId) 
      : order.aiDrafts[order.aiDrafts.length - 1];
    
    if (targetDraft) {
      targetDraft.adminStatus = 'approved';
      targetDraft.adminNotes = adminNotes || 'Admin QA verification passed. High standards confirmed.';
      targetDraft.adminApprovedAt = new Date().toISOString();
    }
  }

  // Publish watermarked preview to customer
  order.previewUnlockedForCustomer = true;
  order.status = 'preview_ready';
  order.progressPercentage = 75;
  order.updatedAt = new Date().toISOString();

  if (order.milestones[2]) {
    order.milestones[2].status = 'completed';
    order.milestones[2].date = new Date().toISOString().split('T')[0];
  }
  if (order.milestones[3]) {
    order.milestones[3].status = 'active';
  }

  db.updateOrder(order.id, order);

  // Notify customer that watermarked preview is ready
  db.createNotification({
    id: `notif-${Date.now()}`,
    userId: order.customerId,
    title: 'Preview & Update Ready for Review',
    message: `Sandhya Enterprises Admin approved Draft Review for #${order.orderNumber} (${order.serviceTitle}). Inspect your preview and confirm approval or request changes.`,
    type: 'delivery',
    read: false,
    createdAt: new Date().toISOString(),
    link: 'orders',
  });

  res.json({ success: true, order });
});

// POST /api/orders/:id/request-revision - Customer requests revisions (sent ONLY to Admin QA)
router.post('/:id/request-revision', async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { feedback } = req.body;

  if (!feedback || !feedback.trim()) {
    return res.status(400).json({ error: 'Revision feedback instructions are required' });
  }

  const order = db.findOrderById(id);
  if (!order) return res.status(404).json({ error: 'Order not found' });

  const currentVersion = order.activeDraftVersion || order.aiDrafts?.length || 1;
  const nextVersion = currentVersion + 1;

  const newDraft = await generateAIDraft({
    serviceTitle: order.serviceTitle,
    requirements: order.requirements,
    customerName: order.customerName,
    version: nextVersion,
    customerFeedback: feedback.trim(),
  });

  order.aiDrafts = [...(order.aiDrafts || []), newDraft];
  order.activeDraftVersion = nextVersion;
  order.revisionNotes = [...(order.revisionNotes || []), feedback.trim()];
  order.lastRevisionRequest = feedback.trim();
  
  order.previewUnlockedForCustomer = false;
  order.status = 'revision_requested';
  order.progressPercentage = 60;
  order.updatedAt = new Date().toISOString();

  db.updateOrder(order.id, order);

  db.createNotification({
    id: `notif-admin-${Date.now()}`,
    userId: 'user-demo-admin',
    title: `Revision Requested on #${order.orderNumber}`,
    message: `Customer requested revisions: "${feedback.trim().slice(0, 80)}...". Draft v${nextVersion} prepared for Admin QA review.`,
    type: 'order',
    read: false,
    createdAt: new Date().toISOString(),
    link: 'orders',
  });

  db.createNotification({
    id: `notif-cust-${Date.now()}`,
    userId: order.customerId,
    title: `Revision Submitted to Operations Desk`,
    message: `Your revision instructions for #${order.orderNumber} were received. Draft v${nextVersion} is undergoing Sandhya Enterprises QA review before preview release.`,
    type: 'order',
    read: false,
    createdAt: new Date().toISOString(),
    link: 'orders',
  });

  res.json({ success: true, order, newDraft });
});

// POST /api/orders/:id/customer-approve-preview - Customer approves preview -> collect final payment
router.post('/:id/customer-approve-preview', (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  const order = db.findOrderById(id);
  if (!order) return res.status(404).json({ error: 'Order not found' });

  // Mark current draft approved by customer
  if (order.aiDrafts && order.aiDrafts.length > 0) {
    const active = order.aiDrafts[order.aiDrafts.length - 1];
    active.customerApproved = true;
    active.customerApprovedAt = new Date().toISOString();
  }

  // Move to pending final balance payment
  order.status = 'pending_balance';
  order.progressPercentage = 90;
  if (order.milestones[3]) {
    order.milestones[3].status = 'completed';
    order.milestones[3].date = new Date().toISOString().split('T')[0];
  }
  if (order.milestones[4]) {
    order.milestones[4].status = 'active';
  }
  order.updatedAt = new Date().toISOString();

  db.updateOrder(order.id, order);

  // Notify Customer
  db.createNotification({
    id: `notif-${Date.now()}-cust`,
    userId: order.customerId,
    title: `Order #${order.orderNumber}: Preview Approved`,
    message: `You approved the preview for #${order.orderNumber}! Please complete the final balance payment of ₹${order.remainingAmount.toLocaleString('en-IN')} to release unwatermarked production files.`,
    type: 'payment',
    read: false,
    createdAt: new Date().toISOString(),
    link: 'orders',
  });

  // Notify Admin
  db.createNotification({
    id: `notif-${Date.now()}-adm`,
    userId: 'user-demo-admin',
    title: `Client Approved Preview: #${order.orderNumber}`,
    message: `${order.customerName} approved preview for #${order.orderNumber}. Status moved to Pending Balance.`,
    type: 'order',
    read: false,
    createdAt: new Date().toISOString(),
    link: 'orders',
  });

  res.json({ success: true, order });
});

// PATCH /api/orders/:id/edit-details - Admin edits project parameters
router.patch('/:id/edit-details', (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { serviceTitle, totalAmount, advanceAmount, requirements, notes } = req.body;

  const order = db.findOrderById(id);
  if (!order) return res.status(404).json({ error: 'Order not found' });

  if (serviceTitle) order.serviceTitle = serviceTitle;
  if (totalAmount !== undefined) {
    order.totalAmount = Number(totalAmount);
    if (order.isAdvancePaid) {
      order.remainingAmount = Math.max(0, order.totalAmount - order.advanceAmount);
    } else {
      const advPct = 50;
      order.advanceAmount = Math.round(order.totalAmount * (advPct / 100));
      order.remainingAmount = order.totalAmount - order.advanceAmount;
    }
  }
  if (advanceAmount !== undefined) order.advanceAmount = Number(advanceAmount);
  if (requirements) order.requirements = requirements;
  if (notes !== undefined) order.notes = notes;
  order.updatedAt = new Date().toISOString();

  db.updateOrder(order.id, order);

  res.json({ success: true, order });
});

// POST /api/orders/:id/admin-reject-draft - Admin rejects draft and triggers AI regeneration
router.post('/:id/admin-reject-draft', async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { reason, regenerateNow = true } = req.body;

  const order = db.findOrderById(id);
  if (!order) return res.status(404).json({ error: 'Order not found' });

  if (order.aiDrafts && order.aiDrafts.length > 0) {
    const active = order.aiDrafts[order.aiDrafts.length - 1];
    active.adminStatus = 'changes_requested';
    active.adminNotes = reason || 'Admin requested adjustments prior to client preview.';
  }

  // Ensure preview is locked
  order.previewUnlockedForCustomer = false;
  order.status = 'admin_review';

  if (regenerateNow) {
    const nextVersion = (order.activeDraftVersion || (order.aiDrafts?.length || 1)) + 1;
    const newDraft = await generateAIDraft({
      serviceTitle: order.serviceTitle,
      requirements: order.requirements,
      customerName: order.customerName,
      version: nextVersion,
      customerFeedback: reason,
    });
    order.aiDrafts = [...(order.aiDrafts || []), newDraft];
    order.activeDraftVersion = nextVersion;
  }

  order.updatedAt = new Date().toISOString();
  db.updateOrder(order.id, order);

  db.createNotification({
    id: `notif-${Date.now()}-rej`,
    userId: order.customerId,
    title: `Order #${order.orderNumber} Status: QA Revision`,
    message: `Sandhya Enterprises QA requested internal refinements on #${order.orderNumber} before customer preview release.`,
    type: 'order',
    read: false,
    createdAt: new Date().toISOString(),
    link: 'orders',
  });

  res.json({ success: true, order });
});

// POST /api/orders/:id/release-final-files - Admin clicks "Release Final Files"
// Requirements: Customer approves preview -> payment verified -> Admin clicks "Release Final Files" -> Customer downloads
router.post('/:id/release-final-files', (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  const order = db.findOrderById(id);
  if (!order) return res.status(404).json({ error: 'Order not found' });

  order.status = 'completed';
  order.progressPercentage = 100;
  order.finalFilesReleased = true;
  order.finalFilesReleasedAt = new Date().toISOString();
  order.isBalancePaid = true;
  order.remainingAmount = 0;
  order.updatedAt = new Date().toISOString();

  // Complete milestones
  order.milestones.forEach((m) => {
    m.status = 'completed';
    if (!m.date) m.date = new Date().toISOString().split('T')[0];
  });

  // Ensure production master deliverables are ready for client download
  if (!order.deliverables || order.deliverables.length === 0) {
    order.deliverables = [
      {
        id: `del-${Date.now()}-1`,
        name: `${order.serviceTitle.replace(/\s+/g, '_')}_Production_Master_Package.zip`,
        size: '48.6 MB',
        uploadedAt: new Date().toISOString().split('T')[0],
        uploadedBy: 'admin',
        url: '#',
        type: 'application/zip',
      },
      {
        id: `del-${Date.now()}-2`,
        name: 'Handover_Specification_And_Commercial_License.pdf',
        size: '2.4 MB',
        uploadedAt: new Date().toISOString().split('T')[0],
        uploadedBy: 'admin',
        url: '#',
        type: 'application/pdf',
      },
    ];
  }

  db.updateOrder(order.id, order);

  // Unlock in file database
  db.unlockOrderDeliverables(order.id);

  // Update invoice
  const invoice = db.findInvoiceById(order.id) || (order.invoiceId ? db.findInvoiceById(order.invoiceId) : undefined);
  if (invoice) {
    invoice.balancePaid = order.totalAmount - order.advanceAmount;
    invoice.paymentStatus = 'fully_paid';
    invoice.paidAt = new Date().toISOString();
    db.updateInvoice(invoice.id, invoice);
  }

  // Notify Customer that final files are released for download
  db.createNotification({
    id: `notif-${Date.now()}-rel`,
    userId: order.customerId,
    title: `Order #${order.orderNumber} Completed: Final Files Released`,
    message: `Admin has verified full settlement and released all production source files and licenses for #${order.orderNumber}.`,
    type: 'delivery',
    read: false,
    createdAt: new Date().toISOString(),
    link: 'orders',
  });

  if (invoice) {
    db.createNotification({
      id: `notif-${Date.now()}-inv`,
      userId: order.customerId,
      title: `Final Tax Invoice Paid: ${invoice.invoiceNumber}`,
      message: `Tax Invoice ${invoice.invoiceNumber} (GSTIN: 29CJXPR4809J1Z6) for #${order.orderNumber} has been marked Fully Paid.`,
      type: 'payment',
      read: false,
      createdAt: new Date().toISOString(),
      link: 'invoices',
    });
  }

  res.json({ success: true, order });
});

// POST /api/orders/:id/status-update - Admin posts progress update or marks Cyber Service completed
router.post('/:id/status-update', (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { message, markCompleted = false } = req.body;

  const order = db.findOrderById(id);
  if (!order) return res.status(404).json({ error: 'Order not found' });

  const today = new Date().toISOString().split('T')[0];
  if (message && message.trim()) {
    order.notes = message.trim();
  }

  if (markCompleted) {
    order.status = 'completed';
    order.progressPercentage = 100;
    order.finalFilesReleased = true;
    order.finalFilesReleasedAt = new Date().toISOString();
    order.isBalancePaid = true;
    order.remainingAmount = 0;
    order.milestones.forEach((m) => {
      m.status = 'completed';
      if (!m.date) m.date = today;
    });
  } else {
    order.status = 'in_progress';
    order.progressPercentage = Math.max(order.progressPercentage || 0, 75);
    if (order.milestones[2]) {
      order.milestones[2].status = 'completed';
      if (!order.milestones[2].date) order.milestones[2].date = today;
    }
    if (order.milestones[3]) {
      order.milestones[3].status = 'active';
    }
  }

  order.updatedAt = new Date().toISOString();
  db.updateOrder(order.id, order);

  db.createNotification({
    id: `notif-${Date.now()}`,
    userId: order.customerId,
    title: markCompleted
      ? `Service Completed: #${order.orderNumber}`
      : `Update on Application #${order.orderNumber}`,
    message:
      (message && message.trim()) ||
      (markCompleted
        ? `Your service request #${order.orderNumber} (${order.serviceTitle}) has been marked Completed by Sandhya Enterprises.`
        : `Sandhya Enterprises team updated status for #${order.orderNumber} (${order.serviceTitle}).`),
    type: markCompleted ? 'delivery' : 'order',
    read: false,
    createdAt: new Date().toISOString(),
    link: 'orders',
  });

  res.json({ success: true, order });
});

export default router;
