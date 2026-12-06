import { pool } from '../config/db.js'

export type ProductRow = {
  id:number; name:string; category:string; weight:string; price:number; oldPrice?:number; badge?:string; image:string; description:string; ingredients:string; allergens:string
}

export async function findProducts(category?: string): Promise<ProductRow[]> {
  const params: string[] = []
  let sql = 'SELECT id, name, category, weight, price, old_price AS oldPrice, badge, image, description, ingredients, allergens FROM products WHERE is_active = TRUE'
  if (category && category !== 'Всі') { sql += ' AND category = ?'; params.push(category) }
  sql += ' ORDER BY created_at DESC, id DESC'
  const [rows] = await pool.query(sql, params)
  return rows as ProductRow[]
}

export async function findProductById(id: number): Promise<ProductRow | null> {
  const [rows] = await pool.query('SELECT id, name, category, weight, price, old_price AS oldPrice, badge, image, description, ingredients, allergens FROM products WHERE id = ? AND is_active = TRUE LIMIT 1', [id])
  return (rows as ProductRow[])[0] || null
}
