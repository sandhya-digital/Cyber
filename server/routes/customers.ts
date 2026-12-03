import { Router, Response } from 'express';
import { db } from '../db/store.js';
import { AuthRequest } from '../middleware/auth.js';

const router = Router();

// GET /api/customers - List all customer profiles
router.get('/', (req: AuthRequest, res: Response) => {
  const customers = db.getCustomers();
  res.json(customers);
});

// GET /api/customers/me - Get current authenticated customer profile
router.get('/me', (req: AuthRequest, res: Response) => {
  const userId = req.user?.id || (req.query.userId as string) || 'user-demo-customer';
  const profile = db.findCustomerByUserId(userId);
  if (!profile) {
    // Auto provision default profile if none exists
    const user = db.findUserById(userId);
    const newProfile = db.createCustomerProfile({
      id: `cust-${Date.now()}`,
      user_id: userId,
      company_name: user?.company || 'Enterprise Client',
      billing_address: 'Registered Business Address, India',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      total_spent: 0,
      orders_count: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });
    return res.json(newProfile);
  }
  res.json(profile);
});

// GET /api/customers/:id - Get specific customer profile
router.get('/:id', (req: AuthRequest, res: Response) => {
  const customer = db.findCustomerById(req.params.id) || db.findCustomerByUserId(req.params.id);
  if (!customer) return res.status(404).json({ error: 'Customer profile not found' });
  res.json(customer);
});

// PUT /api/customers/:id - Update customer billing & GSTIN details
router.put('/:id', (req: AuthRequest, res: Response) => {
  const updated = db.updateCustomerProfile(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Customer profile not found' });
  res.json({ success: true, customer: updated });
});

export default router;
