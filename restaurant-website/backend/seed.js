require('dotenv').config();
const mongoose=require('mongoose'),bcrypt=require('bcryptjs');
const MenuItem=require('./models/MenuItem'),Admin=require('./models/Admin');
const items=[
 ['Zinger Burger','Crispy chicken, cheese, house sauce',450,'Burger',4.8],
 ['Beef Smash Burger','Double smashed beef, cheddar',650,'Burger',4.9],
 ['Chicken Tikka Pizza','Smoky tikka, onions, mozzarella',1200,'Pizza',4.9],
 ['Fajita Pizza','Chicken fajita, capsicum, olives',1400,'Pizza',4.7],
 ['Mint Margarita','Fresh mint, lemon, soda',200,'Drinks',4.6],
 ['Cold Drink 1.5L','Chilled soft drink',180,'Drinks',4.5],
 ['Chicken Karahi','Desi ghee karahi, serves 2-3',1800,'Desi',4.9],
 ['Chicken Biryani','Sindhi style, raita included',350,'Desi',4.8],
 ['Seekh Kebab (4 pc)','Charcoal grilled beef kebab',600,'BBQ',4.8],
 ['Gulab Jamun (4 pc)','Warm, with syrup',250,'Dessert',4.7],
].map(([name,description,price,category,rating])=>({name,description,price,category,rating}));
(async()=>{
 await mongoose.connect(process.env.MONGO_URI);
 await MenuItem.deleteMany({});await MenuItem.insertMany(items);
 const email=process.env.ADMIN_EMAIL||'admin@alamalsafdar.com';
 await Admin.findOneAndUpdate({email},{email,password:await bcrypt.hash(process.env.ADMIN_PASSWORD||'admin123',10)},{upsert:true});
 console.log('Seeded',items.length,'items. Admin:',email);process.exit(0);
})();
