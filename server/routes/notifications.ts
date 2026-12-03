import { Router, Response } from 'express';
import { db } from '../db/store.js';
import { AuthRequest } from '../middleware/auth.js';

const router = Router();

// GET /api/notifications - List user or all notifications
router.get('/', (req: AuthRequest, res: Response) => {
  const userId = (req.query.userId as string) || req.user?.id;
  const notifs = db.getNotifications(userId);
  res.json(notifs);
});

// PUT /api/notifications/:id/read - Mark notification read
router.put('/:id/read', (req: AuthRequest, res: Response) => {
  const success = db.markNotificationAsRead(req.params.id);
  if (!success) return res.status(404).json({ error: 'Notification not found' });
  res.json({ success: true, id: req.params.id });
});

// PUT /api/notifications/read-all - Mark all read
router.put('/read-all', (req: AuthRequest, res: Response) => {
  const userId = (req.query.userId as string) || req.user?.id;
  db.markAllNotificationsAsRead(userId);
  res.json({ success: true });
});

// POST /api/notifications - Dispatch new notification
router.post('/', (req: AuthRequest, res: Response) => {
  const { userId, title, message, type = 'system', link } = req.body;

  if (!title || !message) {
    return res.status(400).json({ error: 'Title and message are required' });
  }

  const newNotif = db.createNotification({
    id: `notif-${Date.now()}`,
    userId: userId || 'all',
    title,
    message,
    type,
    read: false,
    createdAt: new Date().toISOString(),
    link,
  });

  res.status(201).json(newNotif);
});

export default router;
