import { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import api from '../api.js';
import { addDemoOrder } from '../demo.js';

export default function Cart() {
  const { items, setQty, total, clear } = useCart();
  const [form, setForm] = useState({ name: '', phone: '', address: '' });
  const [msg, setMsg] = useState('');

  const place = async e => {
    e.preventDefault();
    // Demo menu items have no backend record, so order locally in demo mode.
    if (items.some(i => String(i._id).startsWith('demo-'))) {
      const order = addDemoOrder(form, items, total);
      setMsg('Demo mode: order saved in your browser only (no backend connected). Total Rs ' + order.total + ' · Status: ' + order.status + '. View it in Admin with the demo login.');
      clear();
      return;
    }
    try {
      const r = await api.post('/orders', {
        customer: form,
        items: items.map(i => ({ menuItem: i._id, quantity: i.quantity })),
      });
      setMsg('Order placed! Total Rs ' + r.data.total + ' · Status: ' + r.data.status);
      clear();
    } catch (err) {
      if (err.response && ![404, 405].includes(err.response.status)) {
        // Backend answered and rejected the order — show its message.
        // (404/405 means no API on this static host, so fall through to demo.)
        setMsg(err.response.data?.message || 'Order failed');
      } else {
        // No backend reachable (static demo): save locally, clearly labelled.
        const order = addDemoOrder(form, items, total);
        setMsg('Demo mode: order saved in your browser only (no backend connected). Total Rs ' + order.total + ' · Status: ' + order.status + '. View it in Admin with the demo login.');
        clear();
      }
    }
  };

  return (
    <main className="max-w-3xl mx-auto p-8">
      <h1 className="text-4xl font-bold">Cart &amp; Checkout</h1>
      {items.map(i => (
        <div key={i._id} className="flex justify-between border-b py-4">
          <span>{i.name} — Rs {i.price}</span>
          <span>
            <button onClick={() => setQty(i._id, i.quantity - 1)} className="px-2 border">-</button>
            {' '}{i.quantity}{' '}
            <button onClick={() => setQty(i._id, i.quantity + 1)} className="px-2 border">+</button>
          </span>
          <b>Rs {i.price * i.quantity}</b>
        </div>
      ))}
      <p className="text-xl font-bold mt-4">Total: Rs {total}</p>
      <form onSubmit={place} className="grid gap-3 mt-6">
        {['name', 'phone', 'address'].map(f => (
          <input key={f} required placeholder={f[0].toUpperCase() + f.slice(1)} value={form[f]}
            onChange={e => setForm({ ...form, [f]: e.target.value })} className="border rounded px-4 py-2" />
        ))}
        <button disabled={!items.length} className="bg-brand text-white py-3 rounded font-bold disabled:opacity-50">Place Order</button>
      </form>
      {msg && <p className="mt-4 bg-green-100 p-3 rounded">{msg}</p>}
    </main>
  );
}
