import type { Product } from '../../entities/product/model/types'
import { apiUrl } from './client'

export async function loadProducts(): Promise<Product[]> {
  const response = await fetch(apiUrl('/api/products'))
  if (!response.ok) throw new Error(`Products API error: ${response.status}`)

  const data = await response.json()
  return data.map((product: Product & { oldPrice: string | null; price: string | number }) => ({
    ...product,
    price: Number(product.price),
    oldPrice: product.oldPrice ? Number(product.oldPrice) : undefined,
  }))
}
