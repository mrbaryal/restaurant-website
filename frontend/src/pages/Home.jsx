import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api.js';
import { useCart } from '../context/CartContext.jsx';
import { getDemoMenu } from '../demo.js';

export default function Home() {
  const [best, setBest] = useState([]);
  const [demo, setDemo] = useState(false);
  const [loading, setLoading] = useState(true);
  const { add } = useCart();

  useEffect(() => {
    api.get('/menu')
      .then(r => setBest(r.data.slice(0, 3)))
      .catch(() => { setDemo(true); setBest(getDemoMenu().slice(0, 3)); })
      .finally(() => setLoading(false));
  }, []);

  return (
    <main>
      <section className="bg-gradient-to-r from-red-900 to-stone-900 text-white text-center py-24 px-6">
        <h1 className="text-5xl font-bold">Alam &amp; Al-Safdar Hotel &amp; Restaurant</h1>
        <p className="mt-4 text-lg">Fresh, hot and made to order — burgers, pizza, desi and BBQ.</p>
        <Link to="/menu" className="inline-block mt-8 bg-gold px-8 py-3 rounded-full font-bold">Order Now</Link>
      </section>
      <section className="max-w-6xl mx-auto p-8">
        <h2 className="text-3xl font-bold mb-6">Best Dishes</h2>
        {loading && <p className="mb-4 bg-amber-100 p-3 rounded">Loading menu...</p>}
        {demo && <p className="mb-4 bg-amber-100 p-3 rounded">Demo mode: backend API is not connected here, showing demo menu data. Orders are saved only in your browser.</p>}
        <div className="grid md:grid-cols-3 gap-6">
          {best.map(i => (
            <div key={i._id} className="border rounded-xl p-5 shadow">
              <h3 className="font-bold text-xl">{i.name}</h3>
              <p className="text-gray-600">{i.description}</p>
              <p className="mt-2">⭐ {i.rating} · <b>Rs {i.price}</b></p>
              <button onClick={() => add(i)} className="mt-4 bg-brand text-white px-5 py-2 rounded">Add to Cart</button>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-amber-50 p-8 text-center">
        <h2 className="text-3xl font-bold mb-4">Customer Reviews</h2>
        <p>"Best zinger in town, delivery was fast!" — Ahmed</p>
        <p className="mt-2">"Karahi tastes like home." — Fatima</p>
      </section>
    </main>
  );
}
