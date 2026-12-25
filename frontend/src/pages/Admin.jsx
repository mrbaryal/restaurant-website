import {useEffect,useState} from 'react';import api from '../api.js';
export default function Admin(){const [token,setToken]=useState(localStorage.getItem('token')),[email,setEmail]=useState(''),[password,setPassword]=useState('');
 const [orders,setOrders]=useState([]),[menu,setMenu]=useState([]),[form,setForm]=useState({name:'',description:'',price:'',category:'Burger'}),[err,setErr]=useState('');
 const load=()=>{api.get('/orders').then(r=>setOrders(r.data));api.get('/menu').then(r=>setMenu(r.data));};
 useEffect(()=>{if(token)load();},[token]);
 const login=async e=>{e.preventDefault();try{const r=await api.post('/auth/login',{email,password});localStorage.setItem('token',r.data.token);setToken(r.data.token);}catch{setErr('Invalid login');}};
 if(!token)return <main className="max-w-md mx-auto p-8"><h1 className="text-3xl font-bold">Admin Login</h1>
  <form onSubmit={login} className="grid gap-3 mt-6"><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} className="border rounded px-4 py-2"/>
  <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} className="border rounded px-4 py-2"/>
  <button className="bg-brand text-white py-3 rounded font-bold">Login</button>{err&&<p className="text-red-600">{err}</p>}</form></main>;
 return <main className="max-w-6xl mx-auto p-8"><div className="flex justify-between"><h1 className="text-4xl font-bold">Admin Panel</h1>
  <button onClick={()=>{localStorage.removeItem('token');setToken(null);}} className="border px-4 rounded">Logout</button></div>
  <h2 className="text-2xl font-bold mt-8">Orders</h2>
  {orders.map(o=><div key={o._id} className="border rounded p-4 mt-3"><b>{o.customer.name}</b> · {o.customer.phone} · {o.customer.address}
   <p>{o.items.map(i=>`${i.name} x${i.quantity}`).join(', ')} — <b>Rs {o.total}</b></p>
   <select value={o.status} onChange={e=>api.patch('/orders/'+o._id+'/status',{status:e.target.value}).then(load)} className="border rounded px-2 py-1 mt-2">
   {['Pending','Preparing','On the way','Delivered','Cancelled'].map(s=><option key={s}>{s}</option>)}</select></div>)}
  <h2 className="text-2xl font-bold mt-10">Add Menu Item</h2>
  <form onSubmit={async e=>{e.preventDefault();await api.post('/menu',{...form,price:+form.price});setForm({name:'',description:'',price:'',category:'Burger'});load();}} className="grid md:grid-cols-4 gap-3 mt-4">
   <input required placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="border rounded px-3 py-2"/>
   <input placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} className="border rounded px-3 py-2"/>
   <input required type="number" placeholder="Price" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} className="border rounded px-3 py-2"/>
   <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})} className="border rounded px-3 py-2">{['Burger','Pizza','Drinks','Desi','BBQ','Dessert'].map(c=><option key={c}>{c}</option>)}</select>
   <button className="bg-brand text-white py-2 rounded font-bold">Add Item</button></form>
  <h2 className="text-2xl font-bold mt-10">Menu Items</h2>
  {menu.map(i=><div key={i._id} className="flex justify-between border-b py-3"><span>{i.name} ({i.category}) — Rs {i.price}</span>
   <button onClick={()=>api.delete('/menu/'+i._id).then(load)} className="text-red-600">Delete</button></div>)}</main>;}
