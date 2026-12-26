require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const MenuItem = require('./models/MenuItem');
const Admin = require('./models/Admin');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) =>
  res.json({ name: 'Alam & Al-Safdar Hotel & Restaurant API', status: 'running' })
);
app.get('/api/health', (req, res) =>
  res.json({ status: 'ok', db: mongoose.connection.readyState === 1 ? 'connected' : 'not connected' })
);
app.use('/api/menu', require('./routes/menu'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/auth', require('./routes/auth'));

// Same starter menu as seed.js, inserted only when the collection is empty
// (first deploy on a fresh Atlas database). Existing data is never touched.
const starterItems = [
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
].map(([name, description, price, category, rating]) => ({ name, description, price, category, rating }));

async function seedIfEmpty() {
  if ((await MenuItem.countDocuments()) === 0) {
    await MenuItem.insertMany(starterItems);
    console.log(`Seeded ${starterItems.length} starter menu items`);
  }
  if ((await Admin.countDocuments()) === 0) {
    // No default admin password: the initial admin is created only when
    // ADMIN_EMAIL and ADMIN_PASSWORD are set in the environment (e.g.
    // Render environment variables). Existing admins are never touched;
    // change the password from the Admin panel after first login.
    const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
      console.warn('WARNING: ADMIN_EMAIL/ADMIN_PASSWORD not set; no admin account created.');
    } else {
      await Admin.create({
        email: ADMIN_EMAIL,
        password: await bcrypt.hash(ADMIN_PASSWORD, 10),
      });
      console.log('Created initial admin account');
    }
  }
}

async function connectDb() {
  if (!process.env.MONGO_URI) {
    console.error('MONGO_URI is not set; API is running without a database connection.');
    return;
  }
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
    await seedIfEmpty();
  } catch (e) {
    // Keep listening so health checks still answer and logs show the problem.
    console.error('MongoDB connection/seed error:', e.message);
  }
}

connectDb();
const port = process.env.PORT || 5000;
app.listen(port, () => console.log('API on port', port));
