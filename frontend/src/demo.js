// Demo-mode fallback data for menu/cart only.
//
// The full system runs on the Express + MongoDB backend in /backend.
// If that API is not reachable, the frontend falls back to this local
// demo menu so browsing and cart can still be tried in the browser.
// Demo orders are stored only in this browser's localStorage — nothing
// is sent to a real restaurant or server.
//
// There is intentionally NO demo admin login: the Admin panel always
// requires real JWT auth against the backend.

// Same 10 items as backend/seed.js
export const DEMO_MENU = [
  ['Zinger Burger', 'Crispy chicken, cheese, house sauce', 450, 'Burger', 4.8],
  ['Beef Smash Burger', 'Double smashed beef, cheddar', 650, 'Burger', 4.9],
  ['Chicken Tikka Pizza', 'Smoky tikka, onions, mozzarella', 1200, 'Pizza', 4.9],
  ['Fajita Pizza', 'Chicken fajita, capsicum, olives', 1400, 'Pizza', 4.7],
  ['Mint Margarita', 'Fresh mint, lemon, soda', 200, 'Drinks', 4.6],
  ['Cold Drink 1.5L', 'Chilled soft drink', 180, 'Drinks', 4.5],
  ['Chicken Karahi', 'Desi ghee karahi, serves 2-3', 1800, 'Desi', 4.9],
  ['Chicken Biryani', 'Sindhi style, raita included', 350, 'Desi', 4.8],
  ['Seekh Kebab (4 pc)', 'Charcoal grilled beef kebab', 600, 'BBQ', 4.8],
  ['Gulab Jamun (4 pc)', 'Warm, with syrup', 250, 'Dessert', 4.7],
].map(([name, description, price, category, rating], i) => ({
  _id: 'demo-' + (i + 1), name, description, price, category, rating,
}));

const ORDERS_KEY = 'demoOrders';

function read(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}

export function getDemoMenu() {
  return DEMO_MENU;
}

export function addDemoOrder(customer, cartItems, total) {
  const order = {
    _id: 'demo-order-' + Date.now(),
    customer,
    items: cartItems.map(i => ({ name: i.name, quantity: i.quantity, price: i.price })),
    total,
    status: 'Pending',
  };
  const saved = read(ORDERS_KEY);
  const orders = Array.isArray(saved) ? saved : [];
  localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...orders]));
  return order;
}

export function filterDemoMenu(category, search) {
  return getDemoMenu().filter(i =>
    (!category || category === 'All' || i.category === category) &&
    (!search || (i.name + ' ' + i.description).toLowerCase().includes(search.toLowerCase())));
}
