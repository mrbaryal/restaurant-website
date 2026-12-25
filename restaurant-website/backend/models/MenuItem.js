const mongoose=require('mongoose');
module.exports=mongoose.model('MenuItem',new mongoose.Schema({
 name:{type:String,required:true},description:String,price:{type:Number,required:true},
 category:{type:String,enum:['Burger','Pizza','Drinks','Desi','BBQ','Dessert'],required:true},
 image:String,available:{type:Boolean,default:true},rating:{type:Number,default:4.5}
},{timestamps:true}));
