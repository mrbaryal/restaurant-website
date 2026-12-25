const mongoose=require('mongoose');
const item=new mongoose.Schema({menuItem:{type:mongoose.Schema.Types.ObjectId,ref:'MenuItem'},name:String,price:Number,quantity:Number},{_id:false});
module.exports=mongoose.model('Order',new mongoose.Schema({
 customer:{name:{type:String,required:true},phone:{type:String,required:true},address:{type:String,required:true}},
 items:[item],total:{type:Number,required:true},
 status:{type:String,enum:['Pending','Preparing','On the way','Delivered','Cancelled'],default:'Pending'}
},{timestamps:true}));
