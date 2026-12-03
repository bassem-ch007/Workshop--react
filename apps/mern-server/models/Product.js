const mongoose=require('mongoose')
const productSchema=new mongoose.Schema({
 nameproduct:{type:String,required:true,trim:true,maxlength:120},
 price:{type:Number,required:true,min:0}
},{timestamps:true})
module.exports=mongoose.model('Product',productSchema)
