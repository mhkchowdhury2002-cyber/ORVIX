 "use client";

import { useMemo, useState } from "react";
import { Search, ShoppingBag, Heart, ArrowRight, Truck, ShieldCheck, Headphones, Star } from "lucide-react";

const categories = ["All", "Electronics", "Fashion", "Home & Living", "Beauty", "Sports"];
const products = [
  { id: 1, name: "Wireless Bluetooth Headphones", category: "Electronics", price: 2490, old: 3290, rating: 4.8, emoji: "🎧", color: "lavender" },
  { id: 2, name: "Everyday Classic Sneakers", category: "Fashion", price: 3190, old: 3990, rating: 4.7, emoji: "👟", color: "sand" },
  { id: 3, name: "Minimal Desk Lamp", category: "Home & Living", price: 1590, old: 1990, rating: 4.6, emoji: "💡", color: "mint" },
  { id: 4, name: "Smart Fitness Watch", category: "Electronics", price: 4290, old: 5490, rating: 4.9, emoji: "⌚", color: "blue" },
  { id: 5, name: "Daily Care Skincare Set", category: "Beauty", price: 1890, old: 2390, rating: 4.5, emoji: "🧴", color: "pink" },
  { id: 6, name: "Training Yoga Mat", category: "Sports", price: 990, old: 1290, rating: 4.5, emoji: "🧘", color: "lavender" }
];
const taka = (value: number) => "৳" + value.toLocaleString("en-BD");

export default function Home() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<number[]>([]);
  const [saved, setSaved] = useState<number[]>([]);
  const [bangla, setBangla] = useState(false);
  const visible = useMemo(() => products.filter(p => (category === "All" || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase())), [category, query]);

  return <main>
    <div className="topline">{bangla ? "বাংলাদেশজুড়ে কেনাকাটা • ক্যাশ অন ডেলিভারি" : "Discover your everyday favourites • Delivery across Bangladesh"}</div>
    <header className="header">
      <a className="brand" href="#"><span>O</span>RVIX<b>.</b></a>
      <nav><a href="#shop">{bangla ? "কেনাকাটা" : "Shop"}</a><a href="#categories">{bangla ? "ক্যাটাগরি" : "Categories"}</a><a href="#about">{bangla ? "আমাদের সম্পর্কে" : "About"}</a></nav>
      <div className="actions"><button onClick={() => setBangla(!bangla)}>{bangla ? "English" : "বাংলা"}</button><span><Heart size={19}/>{saved.length}</span><span><ShoppingBag size={19}/>{cart.length}</span></div>
    </header>
    <section className="hero">
      <div><div className="eyebrow">THE EVERYDAY DISCOVERY STORE</div><h1>{bangla ? <>আপনার প্রয়োজন,<br/><em>এক জায়গায়।</em></> : <>Everything you need,<br/><em>all in one place.</em></>}</h1><p>{bangla ? "দারুণ সব পণ্য, সাশ্রয়ী দাম এবং নির্ভরযোগ্য ডেলিভারি—সব এক ঠিকানায়।" : "Discover everyday essentials, fresh finds and thoughtful favourites at prices you'll love."}</p><a className="cta" href="#shop">{bangla ? "কেনাকাটা শুরু করুন" : "Explore the collection"} <ArrowRight size={18}/></a><small className="promise">✓ Easy shopping　 ✓ Secure checkout</small></div>
      <div className="hero-visual"><div className="orbit"></div><div className="bag-art">🛍️</div><div className="float f1">✦ Curated for you</div><div className="float f2">৳ Great value</div></div>
    </section>
    <section className="benefits" id="about"><div><Truck/><b>Nationwide delivery</b><small>Across Bangladesh</small></div><div><ShieldCheck/><b>Secure shopping</b><small>Safer checkout</small></div><div><Star/><b>Quality picks</b><small>Everyday favourites</small></div><div><Headphones/><b>Customer support</b><small>Here to help</small></div></section>
    <section className="shop" id="shop"><div className="shop-head"><div><div className="eyebrow">THE COLLECTION</div><h2>{bangla ? "পছন্দের পণ্য খুঁজুন" : "Find your next favourite."}</h2><p>A little something for every part of your day.</p></div><label className="search"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products..."/></label></div>
      <div className="categories" id="categories">{categories.map(c => <button key={c} className={category === c ? "selected" : ""} onClick={() => setCategory(c)}>{c}</button>)}</div>
      <div className="grid">{visible.map(p => <article className="product" key={p.id}><div className={"product-image " + p.color}><button className="heart" onClick={() => setSaved(s => s.includes(p.id) ? s.filter(x => x !== p.id) : [...s, p.id])}><Heart size={18} fill={saved.includes(p.id) ? "currentColor" : "none"}/></button><span>{p.emoji}</span></div><div className="product-details"><small>{p.category}</small><h3>{p.name}</h3><div className="rating">★ {p.rating} <span>Customer favourite</span></div><div className="price"><b>{taka(p.price)}</b><del>{taka(p.old)}</del><button onClick={() => setCart(c => [...c, p.id])}>+</button></div></div></article>)}</div>
      {visible.length === 0 && <p className="empty">No products found. Try another search.</p>}
      <p className="sample-note">Preview catalogue with sample products. Real inventory, checkout and payments will be connected in a later stage.</p>
    </section>
    <footer><a className="brand light" href="#"><span>O</span>RVIX<b>.</b></a><p>Everything You Need, One Place.</p><small>© {new Date().getFullYear()} ORVIX. Made for Bangladesh 🇧🇩</small></footer>
  </main>;
}