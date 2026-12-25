# Alam & Al-Safdar Hotel & Restaurant
Restaurant website + online order system. React + Tailwind (Vite) frontend, Node + Express + MongoDB backend.

## Features
- Home: hero, best dishes, reviews
- Menu: categories (Burger, Pizza, Drinks, Desi, BBQ, Dessert) + search
- Cart: add, quantity +/-, live total
- Checkout: name, phone, address, place order (prices recalculated on server)
- Admin: JWT login, view orders, change status Pending -> Preparing -> On the way -> Delivered, add/delete menu items (CRUD)
- REST API: /api/menu, /api/orders, /api/auth/login

## Run locally
Prerequisite: MongoDB running locally, or set MONGO_URI to MongoDB Atlas.
```bash
cd backend && cp .env.example .env && npm install && npm run seed && npm run dev
cd frontend && npm install && npm run dev
```
Frontend: http://localhost:5173 · API: http://localhost:5000
Default admin (change in .env): admin@alamalsafdar.com / admin123

## Tech / CV points
React, Tailwind CSS, React Router, Context API cart, Node.js, Express, MongoDB + Mongoose, JWT auth, bcrypt, REST API, CRUD, admin panel.
