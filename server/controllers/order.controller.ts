import { Request, Response } from 'express'
import { pool } from '../config/db.js'
import type { AuthRequest } from '../middleware/auth.js'
import { getUserOrders } from '../models/user.model.js'

export async function createOrder(req:AuthRequest,res:Response){
  const {items=[],customerName,phone,email,city,deliveryMethod='Доставка кур’єром',deliveryDate,comment,paymentMethod='Картка'}=req.body
  if(!items.length||!customerName||!phone||!city)return res.status(400).json({message:'Заповніть обов’язкові поля замовлення'})
  const connection=await pool.getConnection()
  try { await connection.beginTransaction(); let total=0; const prepared:any[]=[]; for(const item of items){ const [rows]=await connection.query('SELECT id,name,price FROM products WHERE id=? AND is_active=TRUE LIMIT 1',[item.productId]); const product=(rows as any[])[0]; if(!product)continue; const quantity=Math.max(1,Number(item.quantity)||1); total+=Number(product.price)*quantity; prepared.push({product,quantity}) } if(!prepared.length)return res.status(400).json({message:'Товари замовлення не знайдені'}); const [order]=await connection.query('INSERT INTO orders (user_id,customer_name,phone,email,city,delivery_method,delivery_date,comment,payment_method,total) VALUES (?,?,?,?,?,?,?,?,?,?)',[req.userId||null,customerName,phone,email||null,city,deliveryMethod,deliveryDate||null,comment||null,paymentMethod,total]); const orderId=(order as any).insertId; for(const item of prepared)await connection.query('INSERT INTO order_items (order_id,product_id,product_name,quantity,unit_price) VALUES (?,?,?,?,?)',[orderId,item.product.id,item.product.name,item.quantity,item.product.price]); await connection.commit(); res.status(201).json({id:orderId,total}) } catch(error){ await connection.rollback(); console.error(error); res.status(500).json({message:'Не вдалося зберегти замовлення'}) } finally { connection.release() }
}
export async function myOrders(req:AuthRequest,res:Response){ res.json(await getUserOrders(req.userId!)) }
