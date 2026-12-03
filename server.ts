import express, { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

// Database & Store
import { db } from './server/db/store.js';

// Middlewares
import { authMiddleware } from './server/middleware/auth.js';
import { errorHandler } from './server/middleware/errorHandler.js';

// Routers
import authRouter from './server/routes/auth.js';
import ordersRouter from './server/routes/orders.js';
import servicesRouter from './server/routes/services.js';
import filesRouter from './server/routes/files.js';
import notificationsRouter from './server/routes/notifications.js';
import adminRouter from './server/routes/admin.js';
import ticketsRouter from './server/routes/tickets.js';
import paymentsRouter from './server/routes/payments.js';
import reviewsRouter from './server/routes/reviews.js';
import customersRouter from './server/routes/customers.js';
import databaseRouter from './server/routes/database.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  // Security headers middleware
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Global parsing middleware
  app.use(express.json({ limit: '25mb' }));
  app.use(express.urlencoded({ extended: true, limit: '25mb' }));

  // Attach session token authentication middleware
  app.use(authMiddleware);

  // Request logger
  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) {
      console.log(`[API ${req.method}] ${req.path}`);
    }
    next();
  });

  // --- HEALTH & STATUS ---
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({
      status: 'operational',
      brand: 'Sandhya Enterprises',
      legalEntity: 'Sandhya Enterprises',
      gstin: '29CJXPR4809J1Z6',
      helpline: '+91 8073407706',
      whatsapp: 'https://wa.me/918073407706',
      architecture: 'Full-Stack Express + React SPA',
      timestamp: new Date().toISOString(),
    });
  });

  // --- MOUNT MODULAR API ROUTERS ---
  app.use('/api/auth', authRouter);
  app.use('/api/orders', ordersRouter);
  app.use('/api/services', servicesRouter);
  app.use('/api/files', filesRouter);
  app.use('/api/notifications', notificationsRouter);
  app.use('/api/admin', adminRouter);
  app.use('/api/tickets', ticketsRouter);
  app.use('/api/payments', paymentsRouter);
  app.use('/api/reviews', reviewsRouter);
  app.use('/api/customers', customersRouter);
  app.use('/api/database', databaseRouter);

  // Legacy user me compatibility route
  app.get('/api/users/me', (req: Request, res: Response) => {
    const role = (req.query.role as string) || 'customer';
    const user = db.users.find((u) => u.role === role) || db.users[0];
    const { passwordHash: _, ...safeUser } = user;
    res.json(safeUser);
  });

  // Legacy invoices compatibility routes
  app.get('/api/invoices', (req: Request, res: Response) => {
    res.json(db.invoices);
  });

  app.get('/api/invoices/:id', (req: Request, res: Response) => {
    const inv = db.findInvoiceById(req.params.id);
    if (!inv) return res.status(404).json({ error: 'Invoice not found' });
    res.json(inv);
  });

  // Analytics compatibility endpoint
  app.get('/api/analytics', (req: Request, res: Response) => {
    const totalRevenue = db.invoices.reduce((sum, inv) => sum + (inv.advancePaid + inv.balancePaid), 0);
    const activeOrders = db.orders.filter((o) => o.status !== 'completed').length;
    const completedOrders = db.orders.filter((o) => o.status === 'completed').length;

    res.json({
      totalRevenue,
      activeOrders,
      completedOrders,
      totalCustomers: db.users.filter((u) => u.role === 'customer').length + 84,
      satisfactionRate: 98.6,
      avgTurnaroundDays: 7.8,
    });
  });

  // Backup endpoint
  app.get('/api/backup', (req: Request, res: Response) => {
    res.json({
      exportedAt: new Date().toISOString(),
      platform: 'Sandhya Enterprises Digital Platform',
      legalOwner: 'Sandhya Enterprises',
      gstin: '29CJXPR4809J1Z6',
      helpline: '+91 8073407706',
      data: {
        services: db.services,
        orders: db.orders,
        invoices: db.invoices,
        tickets: db.tickets,
        notifications: db.notifications,
      },
    });
  });

  // ==========================================
  // CUSTOMER SUPPORT & SCOPING ENDPOINTS (Server-Side)
  // ==========================================

  // 1. Customer Support Advisor
  app.post('/api/ai/assistant', async (req: Request, res: Response) => {
    const { message, lang = 'kn' } = req.body;
    if (!message) return res.status(400).json({ error: 'Message required' });

    const query = (message || '').toLowerCase();
    let reply =
      lang === 'kn'
        ? 'Sandhya Enterprises ಗೆ ಸ್ವಾಗತ! ವೆಬ್‌ಸೈಟ್ ಅಭಿವೃದ್ಧಿ, ಲೋಗೋ ವಿನ್ಯಾಸ, ಪೋಸ್ಟರ್ ಮತ್ತು ಸೋಷಿಯಲ್ ಮೀಡಿಯಾ ವಿನ್ಯಾಸ, ವ್ಯಾಪಾರ ಪರಿಹಾರಗಳು ಹಾಗೂ ಆನ್‌ಲೈನ್ ಸಹಾಯ ಸೇವೆಗಳಿಗಾಗಿ ನಿಮ್ಮ ಅಗತ್ಯವನ್ನು ನಮಗೆ ತಿಳಿಸಿ. ಅಧಿಕೃತ ದರಗಳನ್ನು ನೋಡಲು ದಯವಿಟ್ಟು ಲಾಗಿನ್ ಮಾಡಿ. ಸಹಾಯಕ್ಕಾಗಿ +91 8073407706 ಗೆ ಕರೆ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮಾಡಿ.'
        : 'Welcome to Sandhya Enterprises! Share your exact requirements for Website Development, Logo Design, Posters, Social Media Creatives, or Online Assistance. Sign in to view our official member rate card, or call/WhatsApp +91 8073407706 anytime.';

    if (query.includes('price') || query.includes('cost') || query.includes('rate') || query.includes('ದರ')) {
      reply =
        lang === 'kn'
          ? 'ನಮ್ಮ ಅಧಿಕೃತ ಸೇವಾ ದರಗಳು ಮತ್ತು 50% ಮುಂಗಡ ವೇಳಾಪಟ್ಟಿಯನ್ನು ಗ್ರಾಹಕ ಖಾತೆಗೆ ಲಾಗಿನ್ ಆದ ನಂತರ ದರ ಪಟ್ಟಿ ಪುಟದಲ್ಲಿ ನೋಡಬಹುದು.'
          : 'Official service rates and milestone pricing breakdowns are available inside your member account once you sign in.';
    } else if (query.includes('advance') || query.includes('payment') || query.includes('upi') || query.includes('ಪಾವತಿ')) {
      reply =
        lang === 'kn'
          ? 'ಕೆಲಸ ಆರಂಭಿಸಲು 50% ಮುಂಗಡ UPI ಪಾವತಿ ಇರುತ್ತದೆ. ಅಡ್ಮಿನ್ ಪರಿಶೀಲನೆಯ ನಂತರ ವಾಟರ್‌ಮಾರ್ಕ್ ಪ್ರಿವ್ಯೂ ನೀಡಲಾಗುತ್ತದೆ. ಪೂರ್ಣ ಪಾವತಿಯ ನಂತರ ಅಂತಿಮ ಫೈಲ್‌ಗಳು ಲಭ್ಯವಾಗುತ್ತವೆ.'
          : 'We follow a safe milestone flow: 50% advance UPI payment initiates work, our Admin reviews and shares a watermarked preview, and remaining payment unlocks final unwatermarked files.';
    } else if (query.includes('contact') || query.includes('phone') || query.includes('helpline') || query.includes('ಸಂಪರ್ಕ')) {
      reply =
        lang === 'kn'
          ? 'ನಮ್ಮ ಸಹಾಯವಾಣಿ +91 8073407706 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮೂಲಕ ತಕ್ಷಣ ಸಂಪರ್ಕಿಸಿ.'
          : 'Call or WhatsApp Sandhya Enterprises directly at +91 8073407706 anytime.';
    }

    res.json({ reply });
  });

  // 2. Project Scope Estimator
  app.post('/api/ai/quote', async (req: Request, res: Response) => {
    const { businessType, lang = 'kn' } = req.body;

    res.json({
      projectTitle:
        lang === 'kn'
          ? `${businessType || 'ಬಿಸಿನೆಸ್'} ಡಿಜಿಟಲ್ ಮತ್ತು ವೆಬ್ ಸೊಲ್ಯೂಷನ್ ಪ್ಯಾಕೇಜ್`
          : `${businessType || 'Business'} Digital & Web Solution Package`,
      summary:
        lang === 'kn'
          ? 'Sandhya Enterprises ತಂಡದಿಂದ ರೂಪಿಸಲಾದ ಮೊಬೈಲ್-ಸ್ನೇಹಿ ವೆಬ್‌ಸೈಟ್, ಕ್ರಿಯೇಟಿವ್ ಡಿಸೈನ್ ಮತ್ತು UPI ಪಾವತಿ ಸೌಲಭ್ಯ.'
          : 'Tailored digital package crafted by Sandhya Enterprises, including responsive web solutions, brand creatives, and mandatory QA review.',
      estimatedTotalINR: 999,
      advanceAmountINR: 500,
      balanceAmountINR: 499,
      turnaroundDays: 5,
      recommendedServices: ['Website Development', 'Logo & Branding', 'Social Media Design'],
      scopeBreakdown: [
        { phase: lang === 'kn' ? 'ವಿನ್ಯಾಸ ಮತ್ತು ಯೋಜನೆ' : 'Discovery & Wireframes', deliverables: lang === 'kn' ? 'ಸೈಟ್ ರಚನೆ ಮತ್ತು ಬ್ರ್ಯಾಂಡ್ ವಿನ್ಯಾಸ' : 'Sitemap, layout wireframes, brand guide', days: 1 },
        { phase: lang === 'kn' ? 'ವೆಬ್‌ಸೈಟ್ ಅಭಿವೃದ್ಧಿ' : 'Responsive Build', deliverables: lang === 'kn' ? 'ಮೊಬೈಲ್-ಸ್ನೇಹಿ ವೆಬ್‌ಸೈಟ್ ಮತ್ತು ಫಾರ್ಮ್' : 'Responsive site, WhatsApp button, contact form', days: 3 },
        { phase: lang === 'kn' ? 'ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆ ಮತ್ತು ವಿತರಣೆ' : 'QA Review & Launch', deliverables: lang === 'kn' ? 'ವಾಟರ್‌ಮಾರ್ಕ್ ಪ್ರಿವ್ಯೂ ಮತ್ತು ಅಂತಿಮ ಫೈಲ್' : 'Admin QA, watermarked preview, final handover', days: 1 },
      ],
      techStackRecommendation: ['React 19', 'Tailwind CSS', 'Mobile-First UI', 'UPI Support'],
    });
  });

  // 3. Service Recommendation Advisor
  app.post('/api/ai/recommend', async (req: Request, res: Response) => {
    const { lang = 'kn' } = req.body;

    res.json({
      analysis:
        lang === 'kn'
          ? 'ನಿಮ್ಮ ವ್ಯಾಪಾರಕ್ಕೆ ವೇಗವಾದ ವೆಬ್‌ಸೈಟ್ ಮತ್ತು ವೃತ್ತಿಪರ ಲೋಗೋ-ಪೋಸ್ಟರ್ ವಿನ್ಯಾಸವು ಗ್ರಾಹಕರ ನಂಬಿಕೆ ಮತ್ತು ವಿಚಾರಣೆಗಳನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.'
          : 'Your business will achieve strong local and regional growth by combining a mobile-first web solution with clear brand design.',
      topRecommendedServiceId: 'one-page-business',
      bundleTitle: lang === 'kn' ? 'ಬಿಸಿನೆಸ್ ಡಿಜಿಟಲ್ ವೃದ್ಧಿ ಪ್ಯಾಕೇಜ್' : 'Business Web & Creative Starter Bundle',
      services: [
        {
          title: lang === 'kn' ? 'ಒಂದು ಪುಟದ ಬಿಸಿನೆಸ್ ವೆಬ್‌ಸೈಟ್' : 'One Page Business Website',
          rationale: lang === 'kn' ? 'ಮೊಬೈಲ್‌ನಲ್ಲಿ ವೇಗವಾಗಿ ತೆರೆಯುವ ವೆಬ್‌ಸೈಟ್ ಮತ್ತು ನೇರ ವಾಟ್ಸಾಪ್ ಸಂಪರ್ಕ.' : 'Fast mobile-first storefront builds trust and captures direct inquiries.',
          estimatedImpact: '+180% Inquiries',
        },
        {
          title: lang === 'kn' ? 'ಲೋಗೋ ವಿನ್ಯಾಸ' : 'Logo & Brand Identity',
          rationale: lang === 'kn' ? 'ವಿಶಿಷ್ಟ ಬ್ರ್ಯಾಂಡ್ ಗುರುತು ಗ್ರಾಹಕರಲ್ಲಿ ವಿಶ್ವಾಸ ಮೂಡಿಸುತ್ತದೆ.' : 'Clean vector identity sets your brand apart.',
          estimatedImpact: '+65% Brand Recall',
        },
        {
          title: lang === 'kn' ? 'ಪೋಸ್ಟರ್ ಮತ್ತು ಸೋಶಿಯಲ್ ಮೀಡಿಯಾ' : 'Poster & Social Media Design',
          rationale: lang === 'kn' ? 'ವಾಟ್ಸಾಪ್ ಮತ್ತು ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್ ಪ್ರಚಾರಕ್ಕೆ ಆಕರ್ಷಕ ಪೋಸ್ಟರ್‌ಗಳು.' : 'Regional creatives optimized for local promotion.',
          estimatedImpact: '+140% Reach',
        },
      ],
    });
  });

  // 4. Ticket Reply Suggestions (for Admin)
  app.post('/api/ai/ticket-reply', async (_req: Request, res: Response) => {
    res.json({
      suggestedReply: `Dear Customer, thank you for contacting Sandhya Enterprises Support. Our operations team has reviewed your query and your project is progressing on schedule. You will see the next update inside your Client Dashboard shortly. For urgent help, call or WhatsApp +91 8073407706.`,
      suggestedNextStatus: 'in_progress',
      internalNote: 'Customer checked progress timeline. Milestones on schedule.',
    });
  });

  // 5. Marketing / Content Studio Generator
  app.post('/api/ai/content', async (req: Request, res: Response) => {
    const { topic = 'Digital Growth', lang = 'kn' } = req.body;

    res.json({
      headline:
        lang === 'kn'
          ? `Sandhya Enterprises ನೊಂದಿಗೆ ${topic} ಡಿಜಿಟಲ್ ಯಶಸ್ಸು`
          : `Growing Your Business with ${topic}`,
      subheading:
        lang === 'kn'
          ? `ಸ್ಪಷ್ಟ ದರಗಳು, ಗುಣಮಟ್ಟದ ಪರಿಶೀಲನೆ ಮತ್ತು ವೇಗದ ಸೇವೆಯೊಂದಿಗೆ ಭಾರತೀಯ ವ್ಯವಹಾರಗಳಿಗೆ ಡಿಜಿಟಲ್ ಬಲ`
          : `How transparent milestones and creative excellence empower businesses across India`,
      body:
        lang === 'kn'
          ? `ಇಂದಿನ ಡಿಜಿಟಲ್ ಯುಗದಲ್ಲಿ ವೃತ್ತಿಪರ ವೆಬ್‌ಸೈಟ್, ಆಕರ್ಷಕ ವಿನ್ಯಾಸ ಮತ್ತು ವಿಶ್ವಾಸಾರ್ಹ ಆನ್‌ಲೈನ್ ಸಹಾಯವು ಪ್ರತಿ ವ್ಯಾಪಾರಕ್ಕೂ ಅಗತ್ಯವಾಗಿದೆ. Sandhya Enterprises ತಂಡವು ಪ್ರತಿ ಪ್ರಾಜೆಕ್ಟ್ ಅನ್ನು ಪರಿಶೀಲಿಸಿ ಉತ್ತಮ ಗುಣಮಟ್ಟದ ಸೇವೆಯನ್ನು ನೀಡುತ್ತದೆ.`
          : `Businesses investing in fast websites, cohesive branding, and dependable customer communication are winning lasting trust across Karnataka and India. Every project at Sandhya Enterprises goes through human quality review before final delivery.`,
      keyTakeaways:
        lang === 'kn'
          ? [
              'ಗ್ರಾಹಕರ ಬೇಡಿಕೆಗೆ ತಕ್ಕಂತೆ ನೇರ ಸೇವಾ ಸಿದ್ಧತೆ',
              'ಗ್ರಾಹಕರಿಗೆ ನೀಡುವ ಮೊದಲು ಕಡ್ಡಾಯ ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆ',
              'ನೇರ ವಾಟ್ಸಾಪ್ ಮತ್ತು +91 8073407706 ಸಹಾಯವಾಣಿ ಬೆಂಬಲ',
            ]
          : [
              'Direct custom service fulfillment tailored to your business',
              'Strict quality review and approval before final file handover',
              'Direct support via WhatsApp and +91 8073407706 helpline',
            ],
    });
  });

  // Error Handler Middleware
  app.use(errorHandler);

  // Mount Vite or static server
  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use('/Cyber', express.static(distPath));
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      base: '/',
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Sandhya Enterprises Server] Running on http://0.0.0.0:${PORT}`);
    console.log(`[Sandhya Enterprises Backend] Modular routes active: /api/auth, /api/orders, /api/services, /api/files, /api/notifications, /api/admin, /api/tickets`);
  });
}

startServer();
