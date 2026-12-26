import { useEffect, useState } from 'react';
import api from '../api.js';

const STATUSES = ['Pending', 'Preparing', 'On the way', 'Delivered', 'Cancelled'];
const CATEGORIES = ['Burger', 'Pizza', 'Drinks', 'Desi', 'BBQ', 'Dessert'];

// Only a real JWT (three dot-separated parts) counts as a login. This
// also clears any old local demo token from before demo admin was removed.
function storedToken() {
  const t = localStorage.getItem('token');
  if (t && t.split('.').length === 3) return t;
  if (t) localStorage.removeItem('token');
  return null;
}

export default function Admin() {
  const [token, setToken] = useState(storedToken);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [orders, setOrders] = useState([]);
  const [menu, setMenu] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: '', category: 'Burger' });
  const [err, setErr] = useState('');
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' });
  const [pwMsg, setPwMsg] = useState('');
  const [pwErr, setPwErr] = useState('');

  const load = () => {
    api.get('/orders').then(r => setOrders(r.data)).catch(() => setErr('Could not load orders from backend.'));
    api.get('/menu').then(r => setMenu(r.data)).catch(() => {});
  };

  useEffect(() => { if (token) load(); }, [token]);

  const login = async e => {
    e.preventDefault();
    setErr('');
    try {
      const r = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', r.data.token);
      setToken(r.data.token);
    } catch (ex) {
      setErr(ex.response?.data?.message ||
        'Backend is not reachable yet. Please wait a few seconds and try again.');
    }
  };

  const changePassword = async e => {
    e.preventDefault();
    setPwMsg('');
    setPwErr('');
    if (pw.next.length < 8) {
      setPwErr('New password must be at least 8 characters.');
      return;
    }
    if (pw.next !== pw.confirm) {
      setPwErr('New password and confirm password do not match.');
      return;
    }
    try {
      const r = await api.patch('/auth/change-password', {
        currentPassword: pw.current,
        newPassword: pw.next,
      });
      setPwMsg(r.data.message || 'Password changed successfully.');
      setPw({ current: '', next: '', confirm: '' });
    } catch (ex) {
      setPwErr(ex.response?.data?.message || 'Could not change password. Please try again.');
    }
  };

  const changeStatus = (order, status) => {
    api.patch('/orders/' + order._id + '/status', { status }).then(load)
      .catch(() => setErr('Could not update order status.'));
  };

  const addItem = async e => {
    e.preventDefault();
    try {
      await api.post('/menu', { ...form, price: +form.price });
      setForm({ name: '', description: '', price: '', category: 'Burger' });
      load();
    } catch {
      setErr('Could not add menu item.');
    }
  };

  const deleteItem = item => {
    api.delete('/menu/' + item._id).then(load)
      .catch(() => setErr('Could not delete menu item.'));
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
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto p-8">
      <div className="flex justify-between">
        <h1 className="text-4xl font-bold">Admin Panel</h1>
        <button onClick={() => { localStorage.removeItem('token'); setToken(null); }} className="border px-4 rounded">Logout</button>
      </div>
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

      <h2 className="text-2xl font-bold mt-10">Change Admin Password</h2>
      <form onSubmit={changePassword} className="grid gap-3 mt-4 max-w-md">
        <input required type="password" placeholder="Current password" value={pw.current}
          onChange={e => setPw({ ...pw, current: e.target.value })} className="border rounded px-4 py-2" />
        <input required type="password" placeholder="New password (at least 8 characters)" value={pw.next}
          onChange={e => setPw({ ...pw, next: e.target.value })} className="border rounded px-4 py-2" />
        <input required type="password" placeholder="Confirm new password" value={pw.confirm}
          onChange={e => setPw({ ...pw, confirm: e.target.value })} className="border rounded px-4 py-2" />
        <button className="bg-brand text-white py-3 rounded font-bold">Change Password</button>
        {pwMsg && <p className="bg-green-100 p-3 rounded">{pwMsg}</p>}
        {pwErr && <p className="text-red-600">{pwErr}</p>}
      </form>
    </main>
  );
}
