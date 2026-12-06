import { pool } from '../config/db.js'

export async function createUser(data: { firstName:string; lastName?:string; email:string; phone?:string; passwordHash:string }) {
  const [result] = await pool.query('INSERT INTO users (first_name,last_name,email,phone,password_hash) VALUES (?,?,?,?,?)', [data.firstName, data.lastName || null, data.email, data.phone || null, data.passwordHash])
  return getUserById((result as { insertId:number }).insertId)
}
export async function getUserByEmail(email:string) { const [rows] = await pool.query('SELECT * FROM users WHERE email=? LIMIT 1',[email]); return (rows as any[])[0] || null }
export async function getUserById(id:number) { const [rows] = await pool.query('SELECT id,first_name AS firstName,last_name AS lastName,email,phone,city,created_at AS createdAt FROM users WHERE id=? LIMIT 1',[id]); return (rows as any[])[0] || null }
export async function getFavoriteIds(userId:number) { const [rows] = await pool.query('SELECT product_id AS productId FROM user_favorites WHERE user_id=? ORDER BY created_at DESC',[userId]); return (rows as {productId:number}[]).map(row=>row.productId) }
export async function setFavorite(userId:number, productId:number, favorite:boolean) { if (favorite) await pool.query('INSERT IGNORE INTO user_favorites (user_id,product_id) VALUES (?,?)',[userId,productId]); else await pool.query('DELETE FROM user_favorites WHERE user_id=? AND product_id=?',[userId,productId]); return getFavoriteIds(userId) }
export async function getUserOrders(userId:number) { const [rows] = await pool.query('SELECT id,total,status,delivery_method AS deliveryMethod,delivery_date AS deliveryDate,created_at AS createdAt FROM orders WHERE user_id=? ORDER BY created_at DESC',[userId]); return rows }
