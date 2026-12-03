require('dotenv').config()
const express=require('express')
const cors=require('cors')
const mongoose=require('mongoose')
const User=require('./models/User')
const Product=require('./models/Product')
const buildRouter=require('./routes/crud')
const app=express()
const port=Number(process.env.PORT||5001)
const origin=process.env.CORS_ORIGIN||'http://localhost:5173'
app.use(cors({origin:origin.split(',').map(x=>x.trim())}))
app.use(express.json({limit:'30kb'}))
app.get('/api/mern/health',(req,res)=>res.json({status:mongoose.connection.readyState===1?'ok':'disconnected'}))
app.use('/api/mern/users',buildRouter(User,['name','img','age','email','isAdmin']))
app.use('/api/mern/products',buildRouter(Product,['nameproduct','price']))
app.use((req,res)=>res.status(404).json({error:'Route not found'}))
app.use((err,req,res,next)=>res.status(err.status||500).json({error:err.type==='entity.parse.failed'?'Invalid JSON':'Request failed'}))
async function start(){
 if(!process.env.MONGODB_URI)throw new Error('Set MONGODB_URI in apps/mern-server/.env')
 await mongoose.connect(process.env.MONGODB_URI,{serverSelectionTimeoutMS:10000})
 return app.listen(port,()=>console.log(`MERN API running at http://localhost:${port}`))
}
if(require.main===module)start().catch(err=>{console.error(err.message);process.exitCode=1})
module.exports={app,start}
