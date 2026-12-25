import {useState} from 'react';import {useCart} from '../context/CartContext.jsx';import api from '../api.js';
export default function Cart(){const {items,setQty,total,clear}=useCart();const [form,setForm]=useState({name:'',phone:'',address:''}),[msg,setMsg]=useState('');
 const place=async e=>{e.preventDefault();try{const r=await api.post('/orders',{customer:form,items:items.map(i=>({menuItem:i._id,quantity:i.quantity}))});
  setMsg('Order placed! Total Rs '+r.data.total+' · Status: '+r.data.status);clear();}catch(err){setMsg(err.response?.data?.message||'Order failed');}};
 return <main className="max-w-3xl mx-auto p-8"><h1 className="text-4xl font-bold">Cart & Checkout</h1>
  {items.map(i=><div key={i._id} className="flex justify-between border-b py-4"><span>{i.name} — Rs {i.price}</span>
   <span><button onClick={()=>setQty(i._id,i.quantity-1)} className="px-2 border">-</button> {i.quantity} <button onClick={()=>setQty(i._id,i.quantity+1)} className="px-2 border">+</button></span>
   <b>Rs {i.price*i.quantity}</b></div>)}
  <p className="text-xl font-bold mt-4">Total: Rs {total}</p>
  <form onSubmit={place} className="grid gap-3 mt-6">
   {['name','phone','address'].map(f=><input key={f} required placeholder={f[0].toUpperCase()+f.slice(1)} value={form[f]} onChange={e=>setForm({...form,[f]:e.target.value})} className="border rounded px-4 py-2"/>)}
   <button disabled={!items.length} className="bg-brand text-white py-3 rounded font-bold disabled:opacity-50">Place Order</button></form>
  {msg&&<p className="mt-4 bg-green-100 p-3 rounded">{msg}</p>}</main>;}
