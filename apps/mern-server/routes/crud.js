const express=require('express')
const mongoose=require('mongoose')
function buildRouter(Model,fields) {
 const router=express.Router()
 const validateId=(req,res,next)=>mongoose.isValidObjectId(req.params.id)?next():res.status(400).json({error:'Invalid ID'})
 const pick=body=>Object.fromEntries(fields.filter(field=>Object.hasOwn(body||{},field)).map(field=>[field,body[field]]))
 const handle=(err,res)=>{
   if(err?.code===11000)return res.status(409).json({error:'Duplicate unique value'})
   if(err?.name==='ValidationError')return res.status(400).json({error:err.message})
   console.error(err)
   res.status(500).json({error:'Database operation failed'})
 }
 router.get('/',async(req,res)=>{try{res.json({items:await Model.find().sort({_id:-1}).lean()})}catch(err){handle(err,res)}})
 router.get('/:id',validateId,async(req,res)=>{try{const item=await Model.findById(req.params.id).lean();if(!item)return res.status(404).json({error:'Not found'});res.json({item})}catch(err){handle(err,res)}})
 router.post('/',async(req,res)=>{try{res.status(201).json({item:await Model.create(pick(req.body))})}catch(err){handle(err,res)}})
 router.put('/:id',validateId,async(req,res)=>{try{
   const update=pick(req.body)
   const item=await Model.findByIdAndUpdate(req.params.id,{$set:update},{returnDocument:'after',runValidators:true})
   if(!item)return res.status(404).json({error:'Not found'})
   res.json({item})
 }catch(err){handle(err,res)}})
 router.delete('/:id',validateId,async(req,res)=>{try{const item=await Model.findByIdAndDelete(req.params.id);if(!item)return res.status(404).json({error:'Not found'});res.json({deleted:true})}catch(err){handle(err,res)}})
 return router
}
module.exports=buildRouter
