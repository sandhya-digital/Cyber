import { Router, Response } from 'express';
import { db } from '../db/store.js';
import { AuthRequest } from '../middleware/auth.js';
import { SupportTicket } from '../../src/types';

const router = Router();

// GET /api/tickets - List support tickets
router.get('/', (req: AuthRequest, res: Response) => {
  const customerId = (req.query.customerId as string) || (req.user?.role === 'customer' ? req.user.id : undefined);
  let tickets = db.tickets;

  if (customerId) {
    tickets = tickets.filter((t) => t.customerId === customerId);
  }

  res.json(tickets);
});

// POST /api/tickets - Create new support ticket
router.post('/', (req: AuthRequest, res: Response) => {
  const { customerId, customerName, customerEmail, subject, category, priority = 'medium', initialMessage } = req.body;

  if (!subject) {
    return res.status(400).json({ error: 'Subject is required' });
  }

  const effectiveId = customerId || req.user?.id || 'user-demo-customer';
  const effectiveName = customerName || req.user?.name || 'Rohan Sharma';
  const effectiveEmail = customerEmail || req.user?.email || 'rohan.sharma@apextech.in';

  const ticketNumber = `TCK-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
  const newTicket: SupportTicket = {
    id: `tkt-${Date.now()}`,
    ticketNumber,
    customerId: effectiveId,
    customerName: effectiveName,
    customerEmail: effectiveEmail,
    subject,
    category: category || 'Support',
    priority,
    status: 'open',
    messages: [
      {
        id: `msg-${Date.now()}`,
        sender: 'customer',
        senderName: effectiveName,
        text: initialMessage || 'I need assistance regarding my digital project with Sandhya Enterprises.',
        timestamp: new Date().toISOString(),
      },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  db.tickets.unshift(newTicket);
  res.status(201).json(newTicket);
});

// POST /api/tickets/:id/messages - Reply to ticket
router.post('/:id/messages', (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { text, sender = 'customer', senderName } = req.body;

  if (!text) {
    return res.status(400).json({ error: 'Message text is required' });
  }

  const ticket = db.tickets.find((t) => t.id === id);
  if (!ticket) {
    return res.status(404).json({ error: 'Ticket not found' });
  }

  const effectiveSender = req.user?.role === 'admin' ? 'admin' : sender;
  const effectiveSenderName = senderName || (effectiveSender === 'admin' ? 'Sandhya Enterprises Support' : req.user?.name || 'Client');

  const newMsg = {
    id: `msg-${Date.now()}`,
    sender: effectiveSender as 'customer' | 'admin',
    senderName: effectiveSenderName,
    text,
    timestamp: new Date().toISOString(),
  };

  ticket.messages.push(newMsg);
  ticket.updatedAt = new Date().toISOString();

  res.status(201).json(newMsg);
});

// PUT /api/tickets/:id/status - Update ticket status
router.put('/:id/status', (req: AuthRequest, res: Response) => {
  const { status } = req.body;
  const ticket = db.tickets.find((t) => t.id === req.params.id);
  if (!ticket) return res.status(404).json({ error: 'Ticket not found' });

  ticket.status = status || ticket.status;
  ticket.updatedAt = new Date().toISOString();
  res.json({ success: true, ticket });
});

export default router;
