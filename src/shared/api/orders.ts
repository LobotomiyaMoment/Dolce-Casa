const headers = () => ({ 'Content-Type':'application/json', Authorization:`Bearer ${localStorage.getItem('dolce-token') || ''}` })
export async function createOrder(payload:Record<string, unknown>){const r=await fetch('/api/orders',{method:'POST',headers:headers(),body:JSON.stringify(payload)});const data=await r.json();if(!r.ok)throw new Error(data.message);return data}
export async function getMyOrders(){const r=await fetch('/api/orders/mine',{headers:headers()});if(!r.ok)throw new Error('Не вдалося завантажити замовлення');return r.json()}
