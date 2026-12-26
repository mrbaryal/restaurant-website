# Alam & Al-Safdar Hotel & Restaurant
Restaurant website + online order system. React + Tailwind (Vite) frontend, Node + Express + MongoDB backend.

## Live system
- Frontend (GitHub Pages): https://mrbaryal.github.io/restaurant-website/
  - Admin: https://mrbaryal.github.io/restaurant-website/admin
- Backend API (Render): https://alam-alsafdar-api.onrender.com
  - Health: https://alam-alsafdar-api.onrender.com/api/health
- Database: MongoDB Atlas (free M0 cluster)

The frontend is built with `VITE_API_URL` pointing at the Render API, so
menu, orders and admin are real shared data from Atlas — not browser demo
data. If the API is ever unreachable, the menu/cart fall back to clearly
labelled local demo data in your own browser. There is **no demo admin
login**: the Admin panel always requires the real admin account.

Admin credentials are private and are **not** in this repo. After first
login, change the admin password from the Admin panel
("Change Admin Password" form at the bottom of the page).

- Vercel deployment is pending account phone verification; `frontend/vercel.json`
  is ready for it.

## Features
- Home: hero, best dishes, reviews
- Menu: categories (Burger, Pizza, Drinks, Desi, BBQ, Dessert) + search
- Cart: add to cart, quantity +/-, live total
- Checkout: name, phone, address, place order (prices recalculated on server)
- Admin: JWT login, view orders, change status Pending -> Preparing -> On the way -> Delivered, add/delete menu items (CRUD), change admin password
- REST API: /api/menu, /api/orders, /api/auth/login, PATCH /api/auth/change-password, /api/health
- Demo fallback: if the API is unreachable, menu/cart work locally in demo mode (admin does not)

## Run locally (full system)
Prerequisite: MongoDB running locally, or set MONGO_URI to MongoDB Atlas.
Copy `backend/.env.example` to `backend/.env` and set real values for
`JWT_SECRET`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` (there are no default
credentials; seeding refuses to run without them).
```bash
cd backend && cp .env.example .env && npm install && npm run seed && npm run dev
cd frontend && npm install && npm run dev
```
Frontend: http://localhost:5173 · API: http://localhost:5000
Admin login is the `ADMIN_EMAIL` / `ADMIN_PASSWORD` you set in `.env`.

## Dynamic deployment (Render + MongoDB Atlas)
GitHub Pages is static hosting only — it cannot run the backend or connect to
a database. The dynamic system is: Pages frontend -> Render API -> Atlas.

1. **Database — MongoDB Atlas:** create a free (M0) cluster, add a database
   user, allow network access for the backend host, and copy the
   `mongodb+srv://...` connection string. Never commit it to GitHub.
2. **Backend — Render:** New -> Web Service -> connect this repo.
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment variables (set in Render, never in code):
     `MONGO_URI` (Atlas connection string), `JWT_SECRET` (long random value),
     `ADMIN_EMAIL` and `ADMIN_PASSWORD` (your real admin login).
     Render provides `PORT` automatically.
   - On first connect to an empty database the server auto-seeds the 10
     starter menu items. The initial admin is created **only** if
     `ADMIN_EMAIL` and `ADMIN_PASSWORD` are set — there is no default
     admin password. Existing admins are never overwritten on restart;
     change the password from the Admin panel instead.
   - Check `https://<your-service>.onrender.com/` and `/api/health`.
3. **Frontend:** build with `VITE_API_URL` pointing at the backend API, e.g.
   `VITE_API_URL=https://alam-alsafdar-api.onrender.com/api`. Without it the
   frontend calls same-origin `/api` (local dev proxy) and falls back to
   demo menu/cart when no API answers. For GitHub Pages, `VITE_API_URL` is
   set in the workflow build env; for Vercel, set it in project env vars.

### Render free-tier sleep
Render free services sleep after inactivity to preserve free instance
hours. The next visitor request wakes the API automatically; the first
menu load after a break can take ~50 seconds and shows a simple
"Loading menu..." message.

## Deployment notes
- GitHub Pages: `.github/workflows/deploy-pages.yml` builds `frontend/` with
  `VITE_BASE=/restaurant-website/` and
  `VITE_API_URL=https://alam-alsafdar-api.onrender.com/api`, and copies
  `index.html` to `404.html` so SPA routes like `/admin` work. In repo
  Settings -> Pages, source must be "GitHub Actions".
- Local/Vercel root builds use the default base `/`.

## Tech / CV points
React, Tailwind CSS, React Router, Context API cart, Node.js, Express, MongoDB + Mongoose, JWT auth, bcrypt, REST API, CRUD, admin panel.
