const router=require('express').Router(),Order=require('../models/Order'),MenuItem=require('../models/MenuItem'),auth=require('../middleware/auth');
// Public checkout - prices recalculated server-side, never trust client total
router.post('/',async(req,res)=>{
 try{
  const {customer,items}=req.body;
  if(!customer?.name||!customer?.phone||!customer?.address||!items?.length)
    return res.status(400).json({message:'Name, phone, address and items required'});
  let total=0;const lines=[];
  for(const it of items){
    const m=await MenuItem.findById(it.menuItem);
    if(!m||!m.available) return res.status(400).json({message:'Item unavailable'});
    const qty=Math.max(1,parseInt(it.quantity)||1);
    total+=m.price*qty;lines.push({menuItem:m._id,name:m.name,price:m.price,quantity:qty});
  }
  res.status(201).json(await Order.create({customer,items:lines,total}));
 }catch(e){res.status(500).json({message:e.message});}
});
router.get('/',auth,async(req,res)=>res.json(await Order.find().sort({createdAt:-1})));
router.patch('/:id/status',auth,async(req,res)=>res.json(await Order.findByIdAndUpdate(req.params.id,{status:req.body.status},{new:true})));
module.exports=router;
