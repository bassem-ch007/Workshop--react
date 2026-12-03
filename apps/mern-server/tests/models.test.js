const {test}=require('node:test')
const assert=require('node:assert/strict')
const User=require('../models/User')
const Product=require('../models/Product')

test('user model accepts the professor fields',async()=>{
 const user=new User({name:'Ahmed',email:'ahmed@example.com',age:22,isAdmin:false,img:''})
 await user.validate()
 assert.equal(user.name,'Ahmed')
})
test('user validation rejects missing email',async()=>{
 const user=new User({name:'Ahmed',age:22})
 await assert.rejects(user.validate(),/email/)
})
test('product model validates price',async()=>{
 await new Product({nameproduct:'Laptop',price:90}).validate()
 await assert.rejects(new Product({nameproduct:'Laptop',price:-1}).validate(),/price/)
})
