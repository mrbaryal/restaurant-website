import { useEffect, useState } from 'react';
import api from '../api.js';
import {
  DEMO_ADMIN, DEMO_TOKEN, getDemoMenu, saveDemoMenu, getDemoOrders, saveDemoOrders,
} from '../demo.js';

const STATUSES = ['Pending', 'Preparing', 'On the way', 'Delivered', 'Cancelled'];
const CATEGORIES = ['Burger', 'Pizza', 'Drinks', 'Desi', 'BBQ', 'Dessert'];

export default function Admin() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [orders, setOrders] = useState([]);
  const [menu, setMenu] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: '', category: 'Burger' });
  const [err, setErr] = useState('');
  const demo = token === DEMO_TOKEN;

  const load = () => {
    if (demo) {
      setOrders(getDemoOrders());
      setMenu(getDemoMenu());
    } else {
      api.get('/orders').then(r => setOrders(r.data)).catch(() => setErr('Could not load orders from backend.'));
      api.get('/menu').then(r => setMenu(r.data)).catch(() => {});
    }
  };

  useEffect(() => { if (token) load(); }, [token]);

  const login = async e => {
    e.preventDefault();
    setErr('');
    try {
      const r = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', r.data.token);
      setToken(r.data.token);
    } catch {
      // Backend unreachable (static demo): allow local demo mode only with
      // the public seeded demo credentials from the README. This gives no
      // access to any real server data.
      if (email.trim().toLowerCase() === DEMO_ADMIN.email && password === DEMO_ADMIN.password) {
        localStorage.setItem('token', DEMO_TOKEN);
        setToken(DEMO_TOKEN);
      } else {
        setErr('Invalid login');
      }
    }
  };

  const changeStatus = (order, status) => {
    if (demo) {
      const updated = orders.map(o => (o._id === order._id ? { ...o, status } : o));
      saveDemoOrders(updated);
      setOrders(updated);
    } else {
      api.patch('/orders/' + order._id + '/status', { status }).then(load);
    }
  };

  const addItem = async e => {
    e.preventDefault();
    const item = { ...form, price: +form.price };
    if (demo) {
      const updated = [...menu, { ...item, _id: 'demo-' + Date.now(), rating: 4.5 }];
      saveDemoMenu(updated);
      setMenu(updated);
    } else {
      await api.post('/menu', item);
      load();
    }
    setForm({ name: '', description: '', price: '', category: 'Burger' });
  };

  const deleteItem = item => {
    if (demo) {
      const updated = menu.filter(i => i._id !== item._id);
      saveDemoMenu(updated);
      setMenu(updated);
    } else {
      api.delete('/menu/' + item._id).then(load);
    }
  };

  if (!token) {
    return (
      <main className="max-w-md mx-auto p-8">
        <h1 className="text-3xl font-bold">Admin Login</h1>
        <form onSubmit={login} className="grid gap-3 mt-6">
          <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="border rounded px-4 py-2" />
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="border rounded px-4 py-2" />
          <button className="bg-brand text-white py-3 rounded font-bold">Login</button>
          {err && <p className="text-red-600">{err}</p>}
        </form>
        <p className="mt-4 bg-amber-100 p-3 rounded text-sm">
          Static demo (no backend): use the public demo login from the README —
          {DEMO_ADMIN.email} / {DEMO_ADMIN.password}. Demo changes stay in your browser only.
        </p>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto p-8">
      <div className="flex justify-between">
        <h1 className="text-4xl font-bold">Admin Panel</h1>
        <button onClick={() => { localStorage.removeItem('token'); setToken(null); }} className="border px-4 rounded">Logout</button>
      </div>
      {demo && <p className="mt-4 bg-amber-100 p-3 rounded">Demo mode: backend API is not connected here. Orders and menu changes are stored only in your browser.</p>}
      {err && <p className="mt-4 text-red-600">{err}</p>}

      <h2 className="text-2xl font-bold mt-8">Orders</h2>
      {!orders.length && <p className="mt-3">No orders yet.</p>}
      {orders.map(o => (
        <div key={o._id} className="border rounded p-4 mt-3">
          <b>{o.customer.name}</b> · {o.customer.phone} · {o.customer.address}
          <p>{o.items.map(i => `${i.name} x${i.quantity}`).join(', ')} — <b>Rs {o.total}</b></p>
          <select value={o.status} onChange={e => changeStatus(o, e.target.value)} className="border rounded px-2 py-1 mt-2">
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
      ))}

      <h2 className="text-2xl font-bold mt-10">Add Menu Item</h2>
      <form onSubmit={addItem} className="grid md:grid-cols-4 gap-3 mt-4">
        <input required placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="border rounded px-3 py-2" />
        <input placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="border rounded px-3 py-2" />
        <input required type="number" placeholder="Price" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} className="border rounded px-3 py-2" />
        <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="border rounded px-3 py-2">
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <button className="bg-brand text-white py-2 rounded font-bold">Add Item</button>
      </form>

      <h2 className="text-2xl font-bold mt-10">Menu Items</h2>
      {menu.map(i => (
        <div key={i._id} className="flex justify-between border-b py-3">
          <span>{i.name} ({i.category}) — Rs {i.price}</span>
          <button onClick={() => deleteItem(i)} className="text-red-600">Delete</button>
        </div>
      ))}
    </main>
  );
}
