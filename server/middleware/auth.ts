import { Request, Response, NextFunction } from 'express';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    name: string;
    role: 'customer' | 'admin';
  };
}

// In-memory token store for sessions
export const tokenStore = new Map<string, { id: string; email: string; name: string; role: 'customer' | 'admin' }>();

export function generateToken(user: { id: string; email: string; name: string; role: 'customer' | 'admin' }): string {
  const token = `snv_${Buffer.from(`${user.id}_${Date.now()}_${Math.random()}`).toString('base64url')}`;
  tokenStore.set(token, user);
  return token;
}

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return next();
  }

  const token = authHeader.replace(/^Bearer\s+/i, '').trim();
  const session = tokenStore.get(token);
  if (session) {
    req.user = session;
  }
  next();
}

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required. Please log in.' });
  }
  next();
}

export function requireAdmin(req: AuthRequest, res: Response, next: NextFunction) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Access forbidden. Administrative privileges required.' });
  }
  next();
}
