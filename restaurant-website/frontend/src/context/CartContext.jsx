import {createContext,useContext,useState} from 'react';
const Ctx=createContext();
export const useCart=()=>useContext(Ctx);
export function CartProvider({children}){
 const [items,setItems]=useState([]);
 const add=item=>setItems(p=>{const f=p.find(i=>i._id===item._id);return f?p.map(i=>i._id===item._id?{...i,quantity:i.quantity+1}:i):[...p,{...item,quantity:1}];});
 const setQty=(id,q)=>setItems(p=>q<1?p.filter(i=>i._id!==id):p.map(i=>i._id===id?{...i,quantity:q}:i));
 const total=items.reduce((s,i)=>s+i.price*i.quantity,0);
 return <Ctx.Provider value={{items,add,setQty,total,clear:()=>setItems([])}}>{children}</Ctx.Provider>;
}
