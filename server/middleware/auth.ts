import { NextFunction, Request, Response } from 'express'
import jwt from 'jsonwebtoken'

export type AuthRequest = Request & { userId?: number }

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace('Bearer ', '')
  if (!token) return res.status(401).json({ message: 'Потрібна авторизація' })
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'change_this_local_secret') as { userId: number }
    req.userId = payload.userId
    next()
  } catch { res.status(401).json({ message: 'Сесія завершилась, увійдіть знову' }) }
}
