import {Routes,Route} from 'react-router-dom';import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';import Menu from './pages/Menu.jsx';import Cart from './pages/Cart.jsx';import Admin from './pages/Admin.jsx';
export default function App(){return <><Navbar/><Routes>
 <Route path="/" element={<Home/>}/><Route path="/menu" element={<Menu/>}/>
 <Route path="/cart" element={<Cart/>}/><Route path="/admin" element={<Admin/>}/></Routes>
 <footer className="bg-stone-900 text-white text-center py-6 mt-12">Alam & Al-Safdar Hotel & Restaurant</footer></>;}
