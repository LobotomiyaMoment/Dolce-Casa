import { pool } from '../config/db.js'

async function migrate(){
  await pool.query(`CREATE TABLE IF NOT EXISTS users (id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY, first_name VARCHAR(100) NOT NULL, last_name VARCHAR(100) NULL, email VARCHAR(160) NOT NULL UNIQUE, phone VARCHAR(40) NULL, password_hash VARCHAR(255) NOT NULL, city VARCHAR(100) NULL, created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP)`)
  await pool.query(`CREATE TABLE IF NOT EXISTS user_favorites (user_id BIGINT UNSIGNED NOT NULL, product_id INT UNSIGNED NOT NULL, created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY (user_id, product_id), CONSTRAINT fk_favorites_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE, CONSTRAINT fk_favorites_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE)`)
  try { await pool.query('ALTER TABLE orders ADD COLUMN user_id BIGINT UNSIGNED NULL') } catch (error:any) { if (!String(error.message).includes('Duplicate column')) throw error }
  try { await pool.query('ALTER TABLE orders ADD CONSTRAINT fk_orders_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL') } catch (error:any) { if (!String(error.message).includes('Duplicate')) throw error }
  console.log('Міграція користувачів виконана')
  await pool.end()
}
migrate().catch(error=>{console.error(error);process.exit(1)})
