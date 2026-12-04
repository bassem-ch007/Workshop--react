const {test,after} = require('node:test')
const assert=require('node:assert/strict')
const app=require('../server')
const server=app.listen(0)
after(()=>server.close())
const base=()=>`http://127.0.0.1:${server.address().port}`

test('GET /api/users returns required message',async()=>{
 const response=await fetch(base()+'/api/users')
 assert.equal(response.status,200)
 assert.equal(await response.text(),'Liste des utilisateurs')
})
test('POST /api/users echoes validated JSON user',async()=>{
 const user={name:'Ahmed',email:'ahmed@gmail.com',age:22}
 const res=await fetch(base()+'/api/users',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(user)})
 assert.equal(res.status,201)
 assert.deepEqual((await res.json()).user,user)
})
test('POST rejects malformed user data',async()=>{
 const res=await fetch(base()+'/api/users',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:'',age:-1})})
 assert.equal(res.status,400)
})
test('GET /shop renders conditional EJS page',async()=>{
 const res=await fetch(base()+'/shop')
 assert.equal(res.status,200)
 const html=await res.text()
 assert.match(html,/boutique est actuellement (ouverte|fermée)/)
})

test('GET / renders the EJS landing page',async()=>{
 const response=await fetch(base()+'/')
 assert.equal(response.status,200)
 const html=await response.text()
 assert.match(html,/Express Workshop/i)
})

test('GET /shop renders EJS HTML with the course message',async()=>{
 const response=await fetch(base()+'/shop')
 assert.match(response.headers.get('content-type'),/text\/html/)
 const html=await response.text()
 assert.match(html,/boutique est actuellement (ouverte|fermée)/)
})

test('unknown routes return 404 JSON',async()=>{
 const response=await fetch(base()+'/missing')
 assert.equal(response.status,404)
 assert.equal((await response.json()).error,'Route not found')
})

test('malformed JSON returns 400 without crashing',async()=>{
 const response=await fetch(base()+'/api/users',{
  method:'POST',headers:{'Content-Type':'application/json'},body:'{not-json'
 })
 assert.equal(response.status,400)
 assert.equal((await response.json()).error,'Invalid JSON')
})
