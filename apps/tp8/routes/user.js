const express = require('express')
const router = express.Router()
router.get('/users',(req,res)=>res.send('Liste des utilisateurs'))
router.post('/users',(req,res)=>{
  const {name,email,age} = req.body || {}
  if(typeof name!=='string'||!name.trim()||typeof email!=='string'||!/^\S+@\S+\.\S+$/.test(email)||!Number.isInteger(age)||age<0||age>130){
    return res.status(400).json({error:'Provide name, a valid email, and integer age between 0 and 130'})
  }
  res.status(201).json({message:'Utilisateur reçu',user:{name:name.trim(),email:email.trim(),age}})
})
module.exports=router
