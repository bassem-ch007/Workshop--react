const mongoose=require('mongoose')
const userSchema=new mongoose.Schema({
 name:{type:String,required:true,trim:true,maxlength:100},
 img:{type:String,default:''},
 age:{type:Number,required:true,min:0,max:130},
 email:{type:String,required:true,unique:true,lowercase:true,trim:true},
 isAdmin:{type:Boolean,default:false}
},{timestamps:true})
module.exports=mongoose.model('User',userSchema)
