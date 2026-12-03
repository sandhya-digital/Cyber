import { Router, Request, Response } from 'express';
import { db } from '../db/store.js';
import { Service } from '../../src/types';

const router = Router();

// GET /api/services - List all digital services
router.get('/', (req: Request, res: Response) => {
  const category = req.query.category as string;
  let services = db.getServices();

  if (category && category !== 'all') {
    services = services.filter((s) => s.category === category);
  }

  res.json(services);
});

// GET /api/services/:id - Get single service
router.get('/:id', (req: Request, res: Response) => {
  const service = db.findServiceById(req.params.id) || db.services.find((s) => s.slug === req.params.id);
  if (!service) {
    return res.status(404).json({ error: 'Service not found' });
  }
  res.json(service);
});

// POST /api/services - Admin creates new service
router.post('/', (req: Request, res: Response) => {
  const {
    title,
    category = 'development',
    shortDescription,
    description,
    features = [],
    deliverables = [],
    basePrice = 19999,
    advancePercentage = 50,
    turnaroundDays = 7,
    popular = false,
  } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'Service title is required' });
  }

  const newService: Service = {
    id: `srv-${Date.now()}`,
    slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    title,
    category,
    shortDescription: shortDescription || 'High-performance digital service delivered by Sandhya Enterprises experts.',
    description: description || 'Complete end-to-end service execution with staging reviews and guaranteed milestone releases.',
    features: features.length > 0 ? features : ['Milestone Escrow Protection', 'Priority Technical Lead', 'GST Compliant Invoicing'],
    deliverables: deliverables.length > 0 ? deliverables : ['Production Source Files', 'Commercial Rights License'],
    basePrice: Number(basePrice),
    advancePercentage: Number(advancePercentage),
    turnaroundDays: Number(turnaroundDays),
    popular: Boolean(popular),
    iconName: 'Sparkles',
  };

  db.createService(newService);
  res.status(201).json(newService);
});

// PUT /api/services/:id - Admin updates service
router.put('/:id', (req: Request, res: Response) => {
  const updated = db.updateService(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({ error: 'Service not found' });
  }
  res.json(updated);
});

export default router;
