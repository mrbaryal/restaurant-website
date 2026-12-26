import { useEffect, useState } from 'react';
import api from '../api.js';
import { useCart } from '../context/CartContext.jsx';
import { filterDemoMenu } from '../demo.js';
import Reveal from '../components/Reveal.jsx';
import SkeletonCards from '../components/SkeletonCards.jsx';

const cats = ['All', 'Burger', 'Pizza', 'Drinks', 'Desi', 'BBQ', 'Dessert'];

export default function Menu() {
  const [items, setItems] = useState([]);
  const [cat, setCat] = useState('All');
  const [search, setSearch] = useState('');
  const [demo, setDemo] = useState(false);
  const [loading, setLoading] = useState(true);
  const { add } = useCart();

  useEffect(() => {
    setLoading(true);
    api.get('/menu', { params: { category: cat === 'All' ? undefined : cat, search: search || undefined } })
      .then(r => { setDemo(false); setItems(r.data); })
      .catch(() => { setDemo(true); setItems(filterDemoMenu(cat, search)); })
      .finally(() => setLoading(false));
  }, [cat, search]);

  return (
    <main className="max-w-6xl mx-auto p-8">
      <h1 className="text-4xl font-bold anim-fade-up">Menu</h1>
      {loading && <div className="mt-8"><SkeletonCards count={6} /></div>}
      {demo && <p className="mt-4 bg-amber-100 p-3 rounded">Demo mode: showing demo menu data (backend API not connected here).</p>}
      <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search dishes..." className="border rounded px-4 py-2 mt-6 w-full" />
      <div className="flex gap-2 mt-4 flex-wrap">
        {cats.map(c => (
          <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 rounded-full btn-anim ${cat === c ? 'bg-brand text-white' : 'bg-gray-200'}`}>{c}</button>
        ))}
      </div>
      <div key={cat} className="grid md:grid-cols-3 gap-6 mt-8 anim-fade-in">
        {items.map((i, idx) => (
          <Reveal key={i._id} delay={(idx % 3) * 80}>
          <div className="border rounded-xl p-5 shadow card-hover h-full">
            <span className="text-xs bg-amber-100 px-2 py-1 rounded">{i.category}</span>
            <h3 className="font-bold text-xl mt-2">{i.name}</h3>
            <p className="text-gray-600">{i.description}</p>
            <p className="mt-2">⭐ {i.rating} · <b>Rs {i.price}</b></p>
            <button onClick={() => add(i)} className="mt-4 bg-brand text-white px-5 py-2 rounded btn-anim">Add to Cart</button>
          </div>
          </Reveal>
        ))}
      </div>
      {!loading && !items.length && <p className="mt-8">No dishes found for this category/search.</p>}
    </main>
  );
}
