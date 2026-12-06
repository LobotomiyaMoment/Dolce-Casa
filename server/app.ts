import express from 'express'
import cors from 'cors'
import productRoutes from './routes/product.routes.js'
import authRoutes from './routes/auth.routes.js'
import orderRoutes from './routes/order.routes.js'

export const app = express()
app.use(cors())
app.use(express.json())
app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'dolce-casa-api' }))
app.use('/api/products', productRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/orders', orderRoutes)
app.use((_req, res) => res.status(404).json({ message: 'Маршрут не знайдено' }))
