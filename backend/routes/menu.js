const router=require('express').Router(),MenuItem=require('../models/MenuItem'),auth=require('../middleware/auth');
// Public: list + search + category filter
router.get('/',async(req,res)=>{
 const q={available:true};
 if(req.query.category)q.category=req.query.category;
 if(req.query.search)q.name={$regex:req.query.search,$options:'i'};
 res.json(await MenuItem.find(q).sort({category:1,name:1}));
});
router.get('/:id',async(req,res)=>{const i=await MenuItem.findById(req.params.id);i?res.json(i):res.status(404).json({message:'Not found'});});
// Admin CRUD
router.post('/',auth,async(req,res)=>res.status(201).json(await MenuItem.create(req.body)));
router.put('/:id',auth,async(req,res)=>res.json(await MenuItem.findByIdAndUpdate(req.params.id,req.body,{new:true})));
router.delete('/:id',auth,async(req,res)=>{await MenuItem.findByIdAndDelete(req.params.id);res.json({message:'Deleted'});});
module.exports=router;
