import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { findUserByUsername } from '../models/User';

export interface AuthRequest extends Request {
  user?: any;
}

export function authenticateToken(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (token == null) return res.sendStatus(401);

  jwt.verify(token, process.env.JWT_SECRET || 'secret', async (err: any, user: any) => {
    if (err) return res.sendStatus(403);
    const fullUser = await findUserByUsername(user.username);
    req.user = fullUser;
    next();
  });
}

export function authorizeRoles(...roles: string[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).send('Forbidden');
    }
    next();
  };
}
