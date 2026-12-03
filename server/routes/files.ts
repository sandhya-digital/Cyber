import { Router, Response } from 'express';
import { db } from '../db/store.js';
import { AuthRequest } from '../middleware/auth.js';

const router = Router();

// Store for uploaded file metadata and payload references
interface FileRecord {
  id: string;
  name: string;
  size: string;
  type: string;
  uploadedAt: string;
  uploadedBy: 'customer' | 'admin';
  orderId?: string;
  url: string;
  dataBase64?: string;
}

const fileRegistry: FileRecord[] = [
  {
    id: 'f-sample-brief-1',
    name: 'SaaS_Architecture_Requirements_v2.pdf',
    size: '2.4 MB',
    type: 'application/pdf',
    uploadedAt: '2026-10-15',
    uploadedBy: 'customer',
    orderId: 'ord-1',
    url: '/api/files/download/f-sample-brief-1',
  },
  {
    id: 'f-sample-deliverable-1',
    name: 'ApexTech_Enterprise_Master_Source_v1.zip',
    size: '42.8 MB',
    type: 'application/zip',
    uploadedAt: '2026-10-24',
    uploadedBy: 'admin',
    orderId: 'ord-1',
    url: '/api/files/download/f-sample-deliverable-1',
  },
];

// POST /api/files/upload - Upload file to order or general repository
router.post('/upload', (req: AuthRequest, res: Response) => {
  try {
    const { name, size, type = 'application/octet-stream', orderId, uploadedBy = 'customer', dataBase64 } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'File name is required' });
    }

    const fileId = `f-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const newFile: FileRecord = {
      id: fileId,
      name: name.trim(),
      size: size || '1.5 MB',
      type,
      uploadedAt: new Date().toISOString().split('T')[0],
      uploadedBy: req.user?.role === 'admin' ? 'admin' : uploadedBy,
      orderId,
      url: `/api/files/download/${fileId}`,
      dataBase64,
    };

    fileRegistry.push(newFile);

    // If orderId provided, append file to order files
    if (orderId) {
      const order = db.findOrderById(orderId);
      if (order) {
        if (newFile.uploadedBy === 'admin') {
          order.deliverables.push({
            id: newFile.id,
            name: newFile.name,
            size: newFile.size,
            uploadedAt: newFile.uploadedAt,
            uploadedBy: 'admin',
            url: newFile.url,
            type: newFile.type,
          });
        } else {
          order.files.push({
            id: newFile.id,
            name: newFile.name,
            size: newFile.size,
            uploadedAt: newFile.uploadedAt,
            uploadedBy: 'customer',
            url: newFile.url,
            type: newFile.type,
          });
        }
        order.updatedAt = new Date().toISOString();
        db.updateOrder(order.id, order);
      }
    }

    res.status(201).json({
      message: 'File uploaded successfully',
      file: {
        id: newFile.id,
        name: newFile.name,
        size: newFile.size,
        type: newFile.type,
        uploadedAt: newFile.uploadedAt,
        uploadedBy: newFile.uploadedBy,
        url: newFile.url,
      },
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'File upload failed' });
  }
});

// GET /api/files/download/:id - Download file stream / payload
router.get('/download/:id', (req: AuthRequest, res: Response) => {
  const file = fileRegistry.find((f) => f.id === req.params.id);
  const orderWithFile = db.orders.find((o) => 
    o.files.some((f) => f.id === req.params.id) || o.deliverables.some((d) => d.id === req.params.id)
  );

  const matchedFile = file || 
    orderWithFile?.files.find((f) => f.id === req.params.id) || 
    orderWithFile?.deliverables.find((d) => d.id === req.params.id);

  if (!matchedFile) {
    return res.status(404).json({ error: 'File not found' });
  }

  // Set file download headers
  res.setHeader('Content-Disposition', `attachment; filename="${matchedFile.name}"`);
  res.setHeader('Content-Type', matchedFile.type || 'application/octet-stream');
  
  // Return downloadable content confirmation or buffer
  const fileContent = `==========================================================
SANDHYA ENTERPRISES DIGITAL ASSET DELIVERY
Provider: Sandhya Enterprises
Helpline: +91 8073407706
Asset: ${matchedFile.name}
Asset ID: ${matchedFile.id}
Generated: ${new Date().toISOString()}
License: Full Commercial Rights Granted under Sandhya Enterprises Terms.
==========================================================`;

  res.send(Buffer.from(fileContent, 'utf-8'));
});

// GET /api/files/order/:orderId - List files for an order
router.get('/order/:orderId', (req: AuthRequest, res: Response) => {
  const order = db.findOrderById(req.params.orderId);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json({
    orderId: order.id,
    customerUploads: order.files,
    adminDeliverables: order.deliverables,
    isDeliverablesUnlocked: order.isBalancePaid,
  });
});

export default router;
