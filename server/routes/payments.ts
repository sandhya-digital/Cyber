import { Router, Response, Request } from 'express';
import { db } from '../db/store.js';
import { AuthRequest } from '../middleware/auth.js';
import { PaymentEntity } from '../db/schema.js';
import { paymentGateway } from '../services/paymentGateway.js';

const router = Router();

// GET /api/payments - List payments (filtered by customer or order)
router.get('/', (req: AuthRequest, res: Response) => {
  const customerId = (req.query.customerId as string) || (req.user?.role === 'customer' ? req.user.id : undefined);
  const orderId = req.query.orderId as string;

  const payments = db.getPayments({ customerId, orderId });
  res.json(payments);
});

// GET /api/payments/:id - Get payment details
router.get('/:id', (req: AuthRequest, res: Response) => {
  const payment = db.findPaymentById(req.params.id);
  if (!payment) return res.status(404).json({ error: 'Payment record not found' });
  res.json(payment);
});

// POST /api/payments/create-gateway-order - Prepare secure payment gateway order (Razorpay / Cashfree / UPI)
router.post('/create-gateway-order', async (req: AuthRequest, res: Response) => {
  try {
    const { orderId, paymentType = 'advance' } = req.body;
    if (!orderId) {
      return res.status(400).json({ error: 'orderId is required' });
    }

    const order = db.findOrderById(orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const amount = paymentType === 'advance' ? order.advanceAmount : order.remainingAmount;

    const gatewayOrder = await paymentGateway.createGatewayOrder({
      orderId: order.id,
      orderNumber: order.orderNumber,
      amount,
      paymentType,
      customerName: order.customerName,
      customerEmail: order.customerEmail,
      customerPhone: order.customerPhone,
      serviceTitle: order.serviceTitle,
    });

    res.json({
      success: true,
      orderId: order.id,
      orderNumber: order.orderNumber,
      amount,
      ...gatewayOrder,
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Failed to initialize gateway order' });
  }
});

// POST /api/payments/verify-signature - Authenticate gateway signature and finalize milestone
router.post('/verify-signature', async (req: AuthRequest, res: Response) => {
  try {
    const {
      orderId,
      paymentType,
      gatewayOrderId,
      gatewayPaymentId,
      gatewaySignature,
      paymentMethod = 'UPI Instant Escrow',
    } = req.body;

    if (!orderId || !gatewayOrderId || !gatewayPaymentId) {
      return res.status(400).json({ error: 'Missing payment signature verification parameters' });
    }

    const order = db.findOrderById(orderId);
    if (!order) return res.status(404).json({ error: 'Associated order not found' });

    const isValid = paymentGateway.verifySignature({
      gatewayOrderId,
      gatewayPaymentId,
      gatewaySignature: gatewaySignature || 'sig_sim_valid',
    });

    if (!isValid) {
      return res.status(400).json({ error: 'Invalid cryptographic payment signature' });
    }

    const amount = paymentType === 'advance' ? order.advanceAmount : order.remainingAmount;
    const upiRrn = paymentGateway.generateUpiRrn();
    const paymentNumber = `PAY-${order.orderNumber}-${paymentType === 'advance' ? 'ADV' : 'BAL'}`;

    // Record in ledger
    const newPayment: PaymentEntity = {
      id: `pay-${Date.now()}`,
      payment_number: paymentNumber,
      order_id: order.id,
      invoice_id: order.invoiceId,
      customer_id: order.customerId,
      amount,
      currency: 'INR',
      payment_type: paymentType as any,
      payment_method: paymentMethod.toLowerCase().includes('card') ? 'card' : paymentMethod.toLowerCase().includes('net') ? 'netbanking' : 'upi',
      transaction_reference: `UPI/${upiRrn}/SENVIX`,
      status: 'success',
      gateway: paymentMethod,
      receipt_url: `/api/invoices/${order.invoiceId}`,
      paid_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
    };

    db.recordPayment(newPayment);

    // Update Order & Invoice state according to milestone
    if (paymentType === 'advance') {
      order.isAdvancePaid = true;
      order.status = 'in_progress';
      order.progressPercentage = 45;
      if (order.milestones[1]) order.milestones[1].status = 'completed';
      if (order.milestones[2]) order.milestones[2].status = 'active';
    } else {
      order.isBalancePaid = true;
      order.remainingAmount = 0;
      order.status = 'completed';
      order.progressPercentage = 100;
      order.milestones.forEach((m) => (m.status = 'completed'));
      db.unlockOrderDeliverables(order.id);
    }
    order.updatedAt = new Date().toISOString();
    db.updateOrder(order.id, order);

    const invoice = order.invoiceId ? db.findInvoiceById(order.invoiceId) : undefined;
    if (invoice) {
      if (paymentType === 'advance') {
        invoice.advancePaid = order.advanceAmount;
        invoice.paymentStatus = 'advance_paid';
      } else {
        invoice.balancePaid = order.totalAmount - order.advanceAmount;
        invoice.paymentStatus = 'fully_paid';
      }
      invoice.paymentMethod = paymentMethod;
      invoice.paidAt = new Date().toISOString();
      db.updateInvoice(invoice.id, invoice);
    }

    db.createNotification({
      id: `notif-${Date.now()}-ord`,
      userId: order.customerId,
      title:
        paymentType === 'advance'
          ? `Order #${order.orderNumber} Status: In Progress`
          : `Order #${order.orderNumber} Status: Completed`,
      message:
        paymentType === 'advance'
          ? `Advance payment of ₹${amount.toLocaleString('en-IN')} verified. Work started on #${order.orderNumber}.`
          : `Final balance of ₹${amount.toLocaleString('en-IN')} verified. Order #${order.orderNumber} is now Completed.`,
      type: paymentType === 'advance' ? 'order' : 'delivery',
      read: false,
      createdAt: new Date().toISOString(),
      link: 'orders',
    });

    if (invoice) {
      db.createNotification({
        id: `notif-${Date.now()}-inv`,
        userId: order.customerId,
        title: `Invoice Updated: ${invoice.invoiceNumber}`,
        message: `Tax Invoice ${invoice.invoiceNumber} status updated to ${
          paymentType === 'advance' ? 'Advance Paid' : 'Fully Paid'
        }.`,
        type: 'payment',
        read: false,
        createdAt: new Date().toISOString(),
        link: 'invoices',
      });
    }

    res.json({
      success: true,
      verified: true,
      payment: newPayment,
      order,
      invoice,
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Signature verification failed' });
  }
});

// POST /api/payments/webhook - External Webhook receiver for Razorpay / Cashfree events
router.post('/webhook', (req: Request, res: Response) => {
  const signature = req.headers['x-razorpay-signature'] || req.headers['x-cashfree-signature'];
  const event = req.body?.event;

  // Webhook event received
  res.status(200).json({ status: 'ok', received: true, event });
});

// POST /api/payments - Direct record payment transaction fallback
router.post('/', (req: AuthRequest, res: Response) => {
  try {
    const {
      orderId,
      invoiceId,
      customerId,
      amount,
      paymentType = 'advance',
      paymentMethod = 'upi',
      transactionReference,
      gateway = 'UPI Instant Escrow',
    } = req.body;

    if (!orderId || !amount) {
      return res.status(400).json({ error: 'Order ID and amount are required' });
    }

    const order = db.findOrderById(orderId);
    if (!order) return res.status(404).json({ error: 'Associated order not found' });

    const upiRrn = paymentGateway.generateUpiRrn();
    const paymentNumber = `PAY-SNV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newPayment: PaymentEntity = {
      id: `pay-${Date.now()}`,
      payment_number: paymentNumber,
      order_id: orderId,
      invoice_id: invoiceId || order.invoiceId,
      customer_id: customerId || order.customerId,
      amount: Number(amount),
      currency: 'INR',
      payment_type: paymentType,
      payment_method: paymentMethod,
      transaction_reference: transactionReference || `UPI/${upiRrn}/SENVIX`,
      status: 'success',
      gateway,
      receipt_url: `/api/invoices/${invoiceId || order.invoiceId}`,
      paid_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
    };

    db.recordPayment(newPayment);

    // Notify customer
    db.createNotification({
      id: `notif-${Date.now()}`,
      userId: newPayment.customer_id,
      title: 'Payment Recorded',
      message: `Payment of ₹${newPayment.amount.toLocaleString('en-IN')} recorded for order #${order.orderNumber} (Ref: ${newPayment.transaction_reference}).`,
      type: 'payment',
      read: false,
      createdAt: new Date().toISOString(),
      link: 'orders',
    });

    res.status(201).json(newPayment);
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Payment recording failed' });
  }
});

// POST /api/payments/submit-manual-upi - Customer submits manual UPI payment proof (UTR + optional screenshot)
router.post('/submit-manual-upi', async (req: AuthRequest, res: Response) => {
  try {
    const {
      orderId,
      customerName,
      customerEmail,
      customerPhone,
      utrNumber,
      amount,
      paymentType = 'advance',
      upiIdUsed = 'senvix@ybl',
      screenshotUrl,
      screenshotName,
    } = req.body;

    if (!orderId || !utrNumber || !customerName) {
      return res.status(400).json({ error: 'Order ID, Customer Name, and Transaction UTR Number are required.' });
    }

    const order = db.findOrderById(orderId) || db.orders.find((o) => o.orderNumber === orderId);
    if (!order) {
      return res.status(404).json({ error: `Order '${orderId}' not found in active records.` });
    }

    const payableAmount = Number(amount) || (paymentType === 'advance' ? order.advanceAmount : order.remainingAmount);
    const paymentId = `pay-upi-${Date.now()}`;
    const paymentNumber = `PAY-${order.orderNumber}-${paymentType === 'advance' ? 'ADV' : 'BAL'}-UPI`;

    const newPayment: PaymentEntity = {
      id: paymentId,
      payment_number: paymentNumber,
      order_id: order.id,
      invoice_id: order.invoiceId,
      customer_id: order.customerId,
      customer_name: customerName,
      customer_email: customerEmail || order.customerEmail,
      customer_phone: customerPhone || order.customerPhone,
      amount: payableAmount,
      currency: 'INR',
      payment_type: paymentType as any,
      payment_method: 'upi',
      transaction_reference: utrNumber.trim(),
      utr_number: utrNumber.trim(),
      status: 'pending_verification',
      gateway: `Manual UPI (${upiIdUsed})`,
      screenshot_url: screenshotUrl || undefined,
      screenshot_name: screenshotName || undefined,
      receipt_url: `/api/invoices/${order.invoiceId}`,
      paid_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
    };

    db.recordPayment(newPayment);

    // Update Order workflow: Pending Payment -> Admin Verification
    order.status = 'pending_verification';
    order.paymentSubmission = {
      id: paymentId,
      type: paymentType as 'advance' | 'balance',
      utrNumber: utrNumber.trim(),
      customerName: customerName.trim(),
      customerEmail: (customerEmail || order.customerEmail).trim(),
      customerPhone: (customerPhone || order.customerPhone).trim(),
      amount: payableAmount,
      upiIdUsed,
      screenshotUrl,
      screenshotName,
      submittedAt: new Date().toISOString(),
      status: 'pending_verification',
    };

    if (order.milestones[1]) {
      order.milestones[1].description = `Customer submitted UPI UTR #${utrNumber}. Awaiting Admin manual verification.`;
    }

    order.updatedAt = new Date().toISOString();
    db.updateOrder(order.id, order);

    // Alert Admin Dashboard: Mandatory manual verification
    db.createNotification({
      id: `notif-admin-${Date.now()}`,
      userId: 'user-demo-admin',
      title: `UPI Payment Awaiting Verification: #${order.orderNumber}`,
      message: `${customerName} submitted UPI UTR ${utrNumber} for ₹${payableAmount.toLocaleString('en-IN')} via ${upiIdUsed}. Admin bank verification required before work starts.`,
      type: 'payment',
      read: false,
      createdAt: new Date().toISOString(),
      link: 'payments',
    });

    // Notify Customer
    db.createNotification({
      id: `notif-cust-${Date.now()}`,
      userId: order.customerId,
      title: 'Payment Details Submitted: Pending Verification',
      message: `Your payment details (UTR: ${utrNumber}) for Order #${order.orderNumber} have been submitted. Sandhya Enterprises Admin will verify against bank records before work starts.`,
      type: 'payment',
      read: false,
      createdAt: new Date().toISOString(),
      link: 'orders',
    });

    res.status(201).json({
      success: true,
      message: 'Payment details submitted successfully for Admin verification.',
      payment: newPayment,
      order,
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Failed to submit payment details' });
  }
});

// POST /api/payments/:id/verify-approve - Admin manually verifies & confirms UPI payment -> WORK STARTED
router.post('/:id/verify-approve', (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { adminNotes } = req.body;

  const payment = db.findPaymentById(id);
  if (!payment) {
    return res.status(404).json({ error: 'Payment record not found' });
  }

  const order = db.findOrderById(payment.order_id);
  if (!order) {
    return res.status(404).json({ error: 'Associated order not found' });
  }

  // Mark payment as confirmed
  payment.status = 'success';
  payment.verified_by = 'admin';
  payment.verified_at = new Date().toISOString();
  payment.verification_notes = adminNotes || 'Manually verified by Sandhya Enterprises Operations against HDFC/PhonePe merchant ledger.';
  payment.paid_at = new Date().toISOString();

  // Workflow: Payment Confirmed -> Work Started!
  if (payment.payment_type === 'advance') {
    order.isAdvancePaid = true;
    order.status = 'in_progress';
    order.progressPercentage = 45;
    if (order.milestones[1]) {
      order.milestones[1].status = 'completed';
      order.milestones[1].date = new Date().toISOString().split('T')[0];
      order.milestones[1].description = `Advance payment of ₹${payment.amount.toLocaleString('en-IN')} verified & confirmed by Admin (UTR: ${payment.utr_number || payment.transaction_reference}).`;
    }
    if (order.milestones[2]) {
      order.milestones[2].status = 'active';
    }

    const invoice = order.invoiceId ? db.findInvoiceById(order.invoiceId) : undefined;
    if (invoice) {
      invoice.advancePaid = payment.amount;
      invoice.paymentStatus = 'advance_paid';
      invoice.paymentMethod = payment.gateway;
      invoice.paidAt = new Date().toISOString();
      db.updateInvoice(invoice.id, invoice);
    }

    db.createNotification({
      id: `notif-${Date.now()}-ord`,
      userId: order.customerId,
      title: `Order #${order.orderNumber} Status: In Progress`,
      message: `Advance payment of ₹${payment.amount.toLocaleString('en-IN')} for #${order.orderNumber} is confirmed by Admin. Sprint work has officially started!`,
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
        message: `Tax Invoice ${invoice.invoiceNumber} updated to Advance Paid (₹${payment.amount.toLocaleString('en-IN')} verified).`,
        type: 'payment',
        read: false,
        createdAt: new Date().toISOString(),
        link: 'invoices',
      });
    }
  } else {
    // Balance payment
    order.isBalancePaid = true;
    order.remainingAmount = 0;
    order.status = 'completed';
    order.progressPercentage = 100;
    order.milestones.forEach((m) => {
      m.status = 'completed';
      if (!m.date) m.date = new Date().toISOString().split('T')[0];
    });
    db.unlockOrderDeliverables(order.id);

    const invoice = order.invoiceId ? db.findInvoiceById(order.invoiceId) : undefined;
    if (invoice) {
      invoice.balancePaid = payment.amount;
      invoice.paymentStatus = 'fully_paid';
      invoice.paymentMethod = payment.gateway;
      invoice.paidAt = new Date().toISOString();
      db.updateInvoice(invoice.id, invoice);
    }

    db.createNotification({
      id: `notif-${Date.now()}-del`,
      userId: order.customerId,
      title: `Order #${order.orderNumber} Completed & Files Released`,
      message: `Final payment settled and verified. All deliverables and licenses for #${order.orderNumber} are now unlocked!`,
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
        message: `Invoice ${invoice.invoiceNumber} is now Fully Paid. Ready to view & print.`,
        type: 'payment',
        read: false,
        createdAt: new Date().toISOString(),
        link: 'invoices',
      });
    }
  }

  if (order.paymentSubmission) {
    order.paymentSubmission.status = 'verified';
    order.paymentSubmission.verifiedAt = new Date().toISOString();
    order.paymentSubmission.adminNotes = payment.verification_notes;
  }

  order.updatedAt = new Date().toISOString();
  db.updateOrder(order.id, order);

  res.json({ success: true, payment, order });
});

// POST /api/payments/:id/verify-reject - Admin rejects unverified payment proof
router.post('/:id/verify-reject', (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { reason = 'UTR reference not reflected in merchant bank account' } = req.body;

  const payment = db.findPaymentById(id);
  if (!payment) {
    return res.status(404).json({ error: 'Payment record not found' });
  }

  const order = db.findOrderById(payment.order_id);
  if (!order) {
    return res.status(404).json({ error: 'Associated order not found' });
  }

  payment.status = 'failed';
  payment.verification_notes = `Rejected by Admin: ${reason}`;
  payment.verified_by = 'admin';
  payment.verified_at = new Date().toISOString();

  // Revert order status to pending payment
  order.status = payment.payment_type === 'advance' ? 'pending_advance' : 'pending_balance';
  if (order.paymentSubmission) {
    order.paymentSubmission.status = 'rejected';
    order.paymentSubmission.adminNotes = reason;
  }
  order.updatedAt = new Date().toISOString();
  db.updateOrder(order.id, order);

  db.createNotification({
    id: `notif-${Date.now()}`,
    userId: order.customerId,
    title: 'Payment Verification Notice',
    message: `Payment proof for Order #${order.orderNumber} could not be confirmed: ${reason}. Please re-submit your valid 12-digit UTR or contact helpline +91 8073407706.`,
    type: 'payment',
    read: false,
    createdAt: new Date().toISOString(),
    link: 'orders',
  });

  res.json({ success: true, payment, order });
});

export default router;
