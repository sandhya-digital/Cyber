import { Router, Response } from 'express';
import { db } from '../db/store.js';
import { AuthRequest } from '../middleware/auth.js';

const router = Router();

// GET /api/database/schema - Inspect active database architecture, tables, and record counts
router.get('/schema', (req: AuthRequest, res: Response) => {
  const metadata = db.getSchemaMetadata();
  res.json(metadata);
});

// GET /api/database/export - Export full database backup with all 8 entities
router.get('/export', (req: AuthRequest, res: Response) => {
  const fullBackup = db.exportFullDatabase();
  res.json(fullBackup);
});

// GET /api/database/orders/:id/relations - Introspect complete relational tree for an order
router.get('/orders/:id/relations', (req: AuthRequest, res: Response) => {
  const relations = db.getOrderWithFullRelations(req.params.id);
  if (!relations) return res.status(404).json({ error: 'Order not found' });
  res.json(relations);
});

export default router;
