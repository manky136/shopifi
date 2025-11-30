import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../services/api';
import type { Product } from '../contexts/CartContext';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts().then((data) => {
      console.log('fetched products:', data); // <-- debug
      setProducts(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <section>
        <div className="section-header">
          <div className="spinner" style={{ margin: '2rem auto' }}></div>
          <h2 style={{ marginTop: '2rem' }}>Loading products...</h2>
          <p>Please wait while we fetch amazing products for you</p>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="section-header">
        <h2>✨ Featured Products</h2>
        <p>Discover our amazing collection</p>
      </div>
      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}