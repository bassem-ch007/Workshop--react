const express = require('express')
const path = require('node:path')
const userRoutes = require('./routes/user')
const app = express()
const port = Number(process.env.PORT || 5000)
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))
app.use(express.json({ limit: '20kb' }))
app.use(express.static(path.join(__dirname, 'public'), { index: false }))
app.use('/api', userRoutes)
app.get('/', (req,res)=>res.render('home', { title: 'Express Workshop', port }))
app.get('/shop', (req,res)=>{
  // Example store hours evaluated in the server's configured local timezone.
  const hour = new Date().getHours()
  const open = hour > 8 && hour < 18
  res.render(open?'open':'close', { hour, title: 'Shop status' })
})
app.use((req,res)=>res.status(404).json({error:'Route not found'}))
app.use((err,req,res,next)=>{
  console.error(err)
  res.status(err.status || 500).json({error:err.status===400?'Invalid JSON':'Unexpected server error'})
})
if(require.main===module)app.listen(port,()=>console.log(`Express workshop listening on http://localhost:${port}`))
module.exports = app
