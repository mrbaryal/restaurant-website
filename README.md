# Alam & Al-Safdar Hotel & Restaurant
Restaurant website + online order system. React + Tailwind (Vite) frontend, Node + Express + MongoDB backend.

## Live demo
- GitHub Pages (interim): https://mrbaryal.github.io/restaurant-website/
  - This is a static frontend demo. The Express/MongoDB backend is not hosted
    there, so the site runs in clearly-labelled **demo mode**: demo menu data,
    and orders/admin changes are saved only in your own browser (localStorage).
  - Demo admin login (public seeded credentials below): `admin@alamalsafdar.com` / `admin123`
    — open https://mrbaryal.github.io/restaurant-website/admin
- Vercel deployment is pending account phone verification; `frontend/vercel.json`
  is ready for it. For a fully live system, host the backend + MongoDB and
  point the frontend `/api` calls at it.

## Features
- Home: hero, best dishes, reviews
- Menu: categories (Burger, Pizza, Drinks, Desi, BBQ, Dessert) + search
- Cart: add to cart, quantity +/-, live total
- Checkout: name, phone, address, place order (prices recalculated on server)
- Admin: JWT login, view orders, change status Pending -> Preparing -> On the way -> Delivered, add/delete menu items (CRUD)
- REST API: /api/menu, /api/orders, /api/auth/login
- Demo fallback: if the API is unreachable, menu/checkout/admin work locally in demo mode

## Run locally (full system)
Prerequisite: MongoDB running locally, or set MONGO_URI to MongoDB Atlas.
```bash
cd backend && cp .env.example .env && npm install && npm run seed && npm run dev
cd frontend && npm install && npm run dev
```
Frontend: http://localhost:5173 · API: http://localhost:5000
Default admin (change in .env): admin@alamalsafdar.com / admin123

## Deployment notes
- GitHub Pages: `.github/workflows/deploy-pages.yml` builds `frontend/` with
  `VITE_BASE=/restaurant-website/` and copies `index.html` to `404.html` so SPA
  routes like `/admin` work. In repo Settings -> Pages, source must be
  "GitHub Actions".
- Local/Vercel root builds use the default base `/`.

## Tech / CV points
React, Tailwind CSS, React Router, Context API cart, Node.js, Express, MongoDB + Mongoose, JWT auth, bcrypt, REST API, CRUD, admin panel.
