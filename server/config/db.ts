import 'dotenv/config'
import mysql from 'mysql2/promise'

export const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  database: process.env.DB_NAME || 'dolce_casa',
  user: process.env.DB_USER || 'dolce',
  password: process.env.DB_PASSWORD || 'dolce_secret',
  allowPublicKeyRetrieval: true,
  waitForConnections: true,
  connectionLimit: 10,
})
