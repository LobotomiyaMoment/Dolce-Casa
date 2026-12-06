import { Router } from 'express'
import { favorite, login, me, register } from '../controllers/auth.controller.js'
import { requireAuth } from '../middleware/auth.js'
const router=Router()
router.post('/register',register); router.post('/login',login); router.get('/me',requireAuth,me); router.patch('/favorites/:productId',requireAuth,favorite)
export default router
