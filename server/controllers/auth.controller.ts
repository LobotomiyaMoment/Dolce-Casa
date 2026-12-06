import { Request, Response } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { createUser, getFavoriteIds, getUserByEmail, getUserById, setFavorite } from '../models/user.model.js'
import type { AuthRequest } from '../middleware/auth.js'

const tokenFor = (userId:number) => jwt.sign({ userId }, process.env.JWT_SECRET || 'change_this_local_secret', { expiresIn: '30d' })
const publicUser = (user:any, token:string, favorites:number[]) => ({ token, user, favorites })

export async function register(req:Request,res:Response){
  try { const {firstName,lastName,email,phone,password}=req.body; if(!firstName||!email||!password||password.length<6)return res.status(400).json({message:'Вкажіть ім’я, email і пароль від 6 символів'}); if(await getUserByEmail(email))return res.status(409).json({message:'Користувач з таким email вже існує'}); const user=await createUser({firstName,lastName,email,phone,passwordHash:await bcrypt.hash(password,12)}); const token=tokenFor(user.id); res.status(201).json(publicUser(user,token,[])) } catch(error){ console.error(error); res.status(500).json({message:'Не вдалося створити акаунт'}) }
}
export async function login(req:Request,res:Response){ try { const {email,password}=req.body; const record=await getUserByEmail(email); if(!record||!(await bcrypt.compare(password,record.password_hash)))return res.status(401).json({message:'Неправильний email або пароль'}); const user=await getUserById(record.id); res.json(publicUser(user,tokenFor(record.id),await getFavoriteIds(record.id))) } catch(error){ console.error(error); res.status(500).json({message:'Не вдалося виконати вхід'}) } }
export async function me(req:AuthRequest,res:Response){ const user=await getUserById(req.userId!); res.json({user,favorites:await getFavoriteIds(req.userId!)}) }
export async function favorite(req:AuthRequest,res:Response){ res.json({favorites:await setFavorite(req.userId!,Number(req.params.productId),req.body.favorite !== false)}) }
