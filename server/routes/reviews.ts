import { Router, Response } from 'express';
import { db } from '../db/store.js';
import { AuthRequest } from '../middleware/auth.js';
import { ReviewEntity } from '../db/schema.js';

const router = Router();

// GET /api/reviews - List published reviews
router.get('/', (req: AuthRequest, res: Response) => {
  const serviceId = req.query.serviceId as string;
  const customerId = req.query.customerId as string;

  const reviews = db.getReviews({ serviceId, customerId });
  res.json(reviews);
});

// GET /api/reviews/summary/:serviceId - Get average rating and stats
router.get('/summary/:serviceId', (req: AuthRequest, res: Response) => {
  const summary = db.getServiceRatingSummary(req.params.serviceId);
  res.json(summary);
});

// POST /api/reviews - Customer submits review for completed order
router.post('/', (req: AuthRequest, res: Response) => {
  try {
    const { orderId, serviceId, customerId, customerName, customerCompany, rating, headline, reviewText } = req.body;

    if (!orderId || !rating || !reviewText) {
      return res.status(400).json({ error: 'Order ID, rating (1-5), and review text are required' });
    }

    const order = db.findOrderById(orderId);
    if (!order) return res.status(404).json({ error: 'Associated order not found' });

    // Ensure order is completed or has advance paid
    const isVerifiedOrder = order.isBalancePaid || order.status === 'completed';

    const newReview: ReviewEntity = {
      id: `rev-${Date.now()}`,
      order_id: orderId,
      service_id: serviceId || order.serviceId,
      customer_id: customerId || order.customerId,
      customer_name: customerName || order.customerName,
      customer_company: customerCompany || 'Verified Client',
      rating: Math.min(5, Math.max(1, Number(rating))),
      headline: headline || 'Outstanding Digital Delivery by Sandhya Enterprises',
      review_text: reviewText.trim(),
      admin_response: null,
      is_verified_order: isVerifiedOrder,
      is_published: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    db.createReview(newReview);

    // Notify Admin of new review
    db.createNotification({
      id: `notif-${Date.now()}`,
      userId: 'user-demo-admin',
      title: 'New Client Review Received',
      message: `${newReview.customer_name} left a ${newReview.rating}-star review for #${order.orderNumber}.`,
      type: 'review',
      read: false,
      createdAt: new Date().toISOString(),
      link: 'reviews',
    });

    res.status(201).json(newReview);
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Review submission failed' });
  }
});

// PUT /api/reviews/:id/response - Admin posts response
router.put('/:id/response', (req: AuthRequest, res: Response) => {
  const { responseText } = req.body;
  if (!responseText) return res.status(400).json({ error: 'Response text required' });

  const updated = db.addReviewAdminResponse(req.params.id, responseText);
  if (!updated) return res.status(404).json({ error: 'Review not found' });

  res.json({ success: true, review: updated });
});

export default router;
