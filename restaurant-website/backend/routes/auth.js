const router=require('express').Router(),bcrypt=require('bcryptjs'),jwt=require('jsonwebtoken'),Admin=require('../models/Admin');
router.post('/login',async(req,res)=>{
 const a=await Admin.findOne({email:req.body.email});
 if(!a||!(await bcrypt.compare(req.body.password||'',a.password)))
   return res.status(401).json({message:'Invalid email or password'});
 res.json({token:jwt.sign({id:a._id,email:a.email},process.env.JWT_SECRET,{expiresIn:'7d'})});
});
module.exports=router;
