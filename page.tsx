"use client";

import { useMemo, useState } from "react";

type Product = { id: string; name: string; price: number; image: string; badge?: string; category: string; description?: string; };
type CartItem = { product: Product; qty: number };

const CATALOG: Product[] = [
  { id: "lux-kit-01", name: "Luxury Wellness Starter Kit", price: 89.0, image: "https://images.unsplash.com/photo-1585386959984-a41552231658?q=80&w=1600&auto=format&fit=crop", badge: "Nieuw", category: "Wellness", description: "Premium startersset met discreet design en hoogwaardige materialen." },
  { id: "spa-oil-02", name: "Aromatische Spa Olie", price: 24.5, image: "https://images.unsplash.com/photo-1505576042941-3f1259f53a5d?q=80&w=1600&auto=format&fit=crop", badge: "Bestseller", category: "Oliën", description: "Kalmerende mix voor ontspanning en massage." },
  { id: "silk-mask-03", name: "Zijden Slaapmasker", price: 19.95, image: "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d4?q=80&w=1600&auto=format&fit=crop", category: "Accessoires", description: "100% zijde. Zacht, ademend en luxe." },
  { id: "candle-04", name: "Geurkaars – Amber & Musk", price: 14.95, image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1600&auto=format&fit=crop", category: "Ambience", description: "Lang brandend met subtiele, discrete geur." },
  { id: "box-05", name: "Mystery Box (M)", price: 59.0, image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop", badge: "Limited", category: "Bundles", description: "Curated selectie. Discrete verzending." }
];

const fmt = (n: number) => new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" }).format(n);

export default function Page() {
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return CATALOG;
    return CATALOG.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || (p.description?.toLowerCase().includes(q) ?? false));
  }, [query]);

  const subtotal = useMemo(() => cart.reduce((s, i) => s + i.product.price * i.qty, 0), [cart]);

  function addToCart(product: Product, qty = 1) {
    setCart(prev => {
      const idx = prev.findIndex(i => i.product.id === product.id);
      if (idx >= 0) { const next = [...prev]; next[idx] = { ...next[idx], qty: next[idx].qty + qty }; return next; }
      return [...prev, { product, qty }];
    });
  }

  function setQty(id: string, qty: number) {
    setCart(prev => prev.map(i => i.product.id === id ? { ...i, qty: Math.max(1, qty) } : i).filter(i => i.qty > 0));
  }

  function removeFromCart(id: string) {
    setCart(prev => prev.filter(i => i.product.id !== id));
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>MysteryToys Webshop</h1>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Zoek producten…" />
      <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))" }}>
        {filtered.map((p) => (
          <div key={p.id} style={{ border: "1px solid #e5e7eb", borderRadius: 12, padding: 12 }}>
            <img src={p.image} alt={p.name} style={{ width: "100%", height: 180, objectFit: "cover", borderRadius: 8 }} />
            <h2>{p.name}</h2>
            <p>{p.description}</p>
            <p><b>{fmt(p.price)}</b></p>
            <button onClick={() => addToCart(p)}>In winkelwagen</button>
            {cart.find(i => i.product.id === p.id) && (
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <button onClick={() => setQty(p.id, (cart.find(i => i.product.id === p.id)?.qty ?? 1) - 1)}>−</button>
                <div>{cart.find(i => i.product.id === p.id)?.qty ?? 1}</div>
                <button onClick={() => setQty(p.id, (cart.find(i => i.product.id === p.id)?.qty ?? 1) + 1)}>+</button>
                <button onClick={() => removeFromCart(p.id)} style={{ marginLeft: "auto" }}>✕</button>
              </div>
            )}
          </div>
        ))}
      </div>
      <h2>Winkelwagen</h2>
      {cart.map((i) => (<div key={i.product.id}>{i.product.name} × {i.qty} = {fmt(i.product.price * i.qty)}</div>))}
      <p><b>Subtotaal:</b> {fmt(subtotal)}</p>
    </div>
  );
}
