import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthRequest extends Request {
  adminId?: string;
  adminEmail?: string;
}

const getJwtSecret = (): string => {
  return process.env.JWT_SECRET || 'dev-insecure-portfolio-jwt-secret-change-in-prod';
};

export function signAdminToken(adminId: string, email: string): string {
  return jwt.sign({ sub: adminId, email }, getJwtSecret(), { expiresIn: '24h' });
}

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }

  const token = header.slice('Bearer '.length).trim();
  try {
    const decoded = jwt.verify(token, getJwtSecret()) as { sub: string; email: string };
    req.adminId = decoded.sub;
    req.adminEmail = decoded.email;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}
