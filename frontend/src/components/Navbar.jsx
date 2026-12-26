import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Navbar() {
  const { items } = useCart();
  const n = items.reduce((s, i) => s + i.quantity, 0);
  const [open, setOpen] = useState(false);
  const links = [
    { to: '/', label: 'Home' },
    { to: '/menu', label: 'Menu' },
    { to: '/cart', label: <>Cart (<span key={n} className={n ? 'cart-bounce' : ''}>{n}</span>)</> },
  ];
  return (
    <nav className="bg-stone-900 text-white px-6 py-4 sticky top-0 z-10">
      <div className="flex justify-between items-center">
        <Link to="/" className="font-bold text-lg" onClick={() => setOpen(false)}>
          Alam <span className="text-gold">&amp;</span> Al-Safdar
        </Link>
        <div className="hidden md:flex gap-5">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="nav-link">{l.label}</Link>
          ))}
        </div>
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col justify-center gap-1.5 p-2"
        >
          <span className="block w-6 h-0.5 bg-white"></span>
          <span className="block w-6 h-0.5 bg-white"></span>
          <span className="block w-6 h-0.5 bg-white"></span>
        </button>
      </div>
      {open && (
        <div className="md:hidden flex flex-col gap-3 pt-4">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="nav-link">{l.label}</Link>
          ))}
        </div>
      )}
    </nav>
  );
}
