import {Link} from 'react-router-dom';import {useCart} from '../context/CartContext.jsx';
export default function Navbar(){const {items}=useCart();const n=items.reduce((s,i)=>s+i.quantity,0);
 return <nav className="bg-stone-900 text-white px-6 py-4 flex justify-between sticky top-0 z-10">
  <Link to="/" className="font-bold text-lg">Alam <span className="text-gold">&</span> Al-Safdar</Link>
  <div className="flex gap-5"><Link to="/">Home</Link><Link to="/menu">Menu</Link><Link to="/cart">Cart ({n})</Link><Link to="/admin">Admin</Link></div></nav>;}
