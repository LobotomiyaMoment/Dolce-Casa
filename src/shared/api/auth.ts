import { apiUrl } from './client'

export type User = { id:number; firstName:string; lastName?:string; email:string; phone?:string; city?:string; createdAt?:string }
export type AuthResponse = { token:string; user:User; favorites:number[] }
const authHeaders = () => ({ 'Content-Type':'application/json', ...(localStorage.getItem('dolce-token') ? { Authorization:`Bearer ${localStorage.getItem('dolce-token')}` } : {}) })
export async function login(email:string,password:string):Promise<AuthResponse>{const r=await fetch(apiUrl('/api/auth/login'),{method:'POST',headers:authHeaders(),body:JSON.stringify({email,password})});const data=await r.json();if(!r.ok)throw new Error(data.message);localStorage.setItem('dolce-token',data.token);return data}
export async function register(payload:Record<string,string>):Promise<AuthResponse>{const r=await fetch(apiUrl('/api/auth/register'),{method:'POST',headers:authHeaders(),body:JSON.stringify(payload)});const data=await r.json();if(!r.ok)throw new Error(data.message);localStorage.setItem('dolce-token',data.token);return data}
export async function getMe(){const r=await fetch(apiUrl('/api/auth/me'),{headers:authHeaders()});if(!r.ok)throw new Error('unauthorized');return r.json() as Promise<{user:User;favorites:number[]}>}
export async function updateFavorite(productId:number,favorite:boolean){const r=await fetch(apiUrl(`/api/auth/favorites/${productId}`),{method:'PATCH',headers:authHeaders(),body:JSON.stringify({favorite})});if(!r.ok)throw new Error('favorite update failed');return r.json() as Promise<{favorites:number[]}>}
