import type { Product } from '../contexts/CartContext';

const API_URL = 'http://localhost:5000/api';

const FALLBACK_IMAGES = [
  'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=800&fit=crop',
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop',
  'https://images.unsplash.com/photo-1514432324607-2e2be2dba3cd?w=800&h=800&fit=crop',
  'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=800&fit=crop',
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop',
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop'
];

export async function fetchProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${API_URL}/products`);
    const data = await res.json();
    if (!Array.isArray(data)) return getDefaultProducts();

    // Ensure each product has an image
    return data.map((p: any, idx: number) => ({
      id: p.id ?? `p${idx + 1}`,
      title: p.title ?? p.name ?? 'Untitled',
      price: typeof p.price === 'number' ? p.price : Number(p.price) || 0,
      image: p.image || FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length] || 'https://via.placeholder.com/400'
    }));
  } catch {
    return getDefaultProducts();
  }
}

function getDefaultProducts(): Product[] {
  return [
    { id: 'p1', title: 'Classic T-Shirt', price: 19.99, image: FALLBACK_IMAGES[0] },
    { id: 'p2', title: 'Running Shoes', price: 79.99, image: FALLBACK_IMAGES[1] },
    { id: 'p3', title: 'Coffee Mug', price: 9.5, image: FALLBACK_IMAGES[2] },
    { id: 'p4', title: 'Backpack', price: 49.99, image: FALLBACK_IMAGES[3] },
    { id: 'p5', title: 'Wireless Headphones', price: 89.99, image: FALLBACK_IMAGES[4] },
    { id: 'p6', title: 'Smartwatch', price: 199.99, image: FALLBACK_IMAGES[5] }
  ];
}

export async function fetchProductById(productId: string): Promise<Product | null> {
  try {
    const res = await fetch(`${API_URL}/products/${productId}`);
    return res.json();
  } catch {
    return null;
  }
}

export async function registerUser(email: string, password: string) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return res.json();
}

export async function loginUser(email: string, password: string) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  if (data.token) localStorage.setItem('token', data.token);
  return data;
}

export function logoutUser() {
  localStorage.removeItem('token');
}
