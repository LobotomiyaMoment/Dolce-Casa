import { Request, Response } from 'express'
import { findProductById, findProducts } from '../models/product.model.js'

export async function getProducts(req: Request, res: Response) {
  try { res.json(await findProducts(typeof req.query.category === 'string' ? req.query.category : undefined)) }
  catch (error) { console.error(error); res.status(500).json({ message: 'Не вдалося завантажити товари' }) }
}

export async function getProduct(req: Request, res: Response) {
  try {
    const product = await findProductById(Number(req.params.id))
    if (!product) return res.status(404).json({ message: 'Товар не знайдено' })
    res.json(product)
  } catch (error) { console.error(error); res.status(500).json({ message: 'Не вдалося завантажити товар' }) }
}
