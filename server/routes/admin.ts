import { Router, Response } from 'express';
import { db } from '../db/store.js';
import { AuthRequest } from '../middleware/auth.js';

const router = Router();

// GET /api/admin/metrics - Comprehensive platform analytics
router.get('/metrics', (req: AuthRequest, res: Response) => {
  const totalRevenue = db.invoices.reduce((sum, inv) => sum + (inv.advancePaid + inv.balancePaid), 0);
  const activeOrders = db.orders.filter((o) => o.status !== 'completed').length;
  const completedOrders = db.orders.filter((o) => o.status === 'completed').length;
  const pendingAdvanceCount = db.orders.filter((o) => o.status === 'pending_advance').length;
  const inProgressCount = db.orders.filter((o) => o.status === 'in_progress').length;
  const pendingBalanceCount = db.orders.filter((o) => o.status === 'pending_balance').length;

  const totalAdvanceEscrow = db.orders
    .filter((o) => o.isAdvancePaid && !o.isBalancePaid)
    .reduce((sum, o) => sum + o.advanceAmount, 0);

  const pendingReceivableBalance = db.orders
    .filter((o) => o.isAdvancePaid && !o.isBalancePaid)
    .reduce((sum, o) => sum + o.remainingAmount, 0);

  res.json({
    totalRevenue,
    totalAdvanceEscrow,
    pendingReceivableBalance,
    activeOrders,
    completedOrders,
    totalCustomers: db.users.filter((u) => u.role === 'customer').length,
    stage: 'Growing Startup',
    coverage: 'Serving Businesses Across India',
    avgTurnaroundDays: 4.5,
    ordersByStatus: {
      pending_advance: pendingAdvanceCount,
      in_progress: inProgressCount,
      pending_balance: pendingBalanceCount,
      completed: completedOrders,
    },
    regionalDistribution: [
      { state: 'Karnataka (Bengaluru Tech Hub)', percentage: 32, revenue: Math.round(totalRevenue * 0.32) },
      { state: 'Maharashtra (Mumbai / Pune)', percentage: 26, revenue: Math.round(totalRevenue * 0.26) },
      { state: 'Delhi NCR (Gurugram / Noida)', percentage: 20, revenue: Math.round(totalRevenue * 0.20) },
      { state: 'Telangana (Hyderabad)', percentage: 12, revenue: Math.round(totalRevenue * 0.12) },
      { state: 'Tamil Nadu (Chennai)', percentage: 6, revenue: Math.round(totalRevenue * 0.06) },
      { state: 'Other States & UTs', percentage: 4, revenue: Math.round(totalRevenue * 0.04) },
    ],
    servicePerformance: [
      { title: 'Website Development', active: 14, completed: 48, revenue: 1420000 },
      { title: 'UI/UX Design Systems', active: 9, completed: 32, revenue: 780000 },
      { title: 'Brand Identity & Logo', active: 5, completed: 24, revenue: 360000 },
      { title: 'Business Solutions & Content', active: 6, completed: 18, revenue: 420000 },
      { title: 'SEO & Growth Marketing', active: 8, completed: 22, revenue: 390000 },
    ],
  });
});

// GET /api/admin/customers - All registered business customers
router.get('/customers', (req: AuthRequest, res: Response) => {
  const customers = db.users
    .filter((u) => u.role === 'customer')
    .map((c) => {
      const userOrders = db.orders.filter((o) => o.customerId === c.id);
      const userInvoices = db.invoices.filter((i) => i.customerEmail === c.email);
      const totalSpent = userInvoices.reduce((s, inv) => s + (inv.advancePaid + inv.balancePaid), 0);
      const activeCount = userOrders.filter((o) => o.status !== 'completed').length;

      const { passwordHash: _, ...safeUser } = c;
      return {
        ...safeUser,
        ordersCount: userOrders.length,
        activeOrdersCount: activeCount,
        totalSpent,
        status: 'active',
        lastActive: new Date().toISOString(),
      };
    });

  res.json(customers);
});

// GET /api/admin/invoices - All tax invoices
router.get('/invoices', (req: AuthRequest, res: Response) => {
  res.json(db.invoices);
});

export default router;
