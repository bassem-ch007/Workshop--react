import {useEffect,useState} from 'react'
import {Link,NavLink,Route,Routes} from 'react-router-dom'
import {useDispatch,useSelector} from 'react-redux'
import {users,products} from './store.js'

const definitions={
 users:{title:'People',subtitle:'Your team and contacts, beautifully organized.',columns:['Name','Email','Age','Admin'],fields:[['name','Full name','text'],['email','Email address','email'],['age','Age','number'],['img','Avatar URL (optional)','url']],initial:{name:'',email:'',age:'',img:'',isAdmin:false}},
 products:{title:'Products',subtitle:'Manage your catalog and product pricing.',columns:['Product','Price'],fields:[['nameproduct','Product name','text'],['price','Price','number']],initial:{nameproduct:'',price:''}}
}
const emptyDemo={
 users:[{_id:'demo-u1',name:'Sarah Connor',email:'sarah@example.com',age:29,img:'',isAdmin:false},{_id:'demo-u2',name:'Adam Lee',email:'adam@example.com',age:35,img:'',isAdmin:true}],
 products:[{_id:'demo-p1',nameproduct:'Studio headphones',price:129},{_id:'demo-p2',nameproduct:'Desk lamp',price:49}]
}
function EntityPage({kind,demo,demoItems,onDemoSave,onDemoDelete}){
 const dispatch=useDispatch()
 const state=useSelector(s=>s[kind])
 const service=kind==='users'?users:products
 const cfg=definitions[kind]
 const [editing,setEditing]=useState(null)
 const [form,setForm]=useState(cfg.initial)
 const [busy,setBusy]=useState(false)
 const [actionError,setActionError]=useState('')
 const items=demo?demoItems:state.items
 useEffect(()=>{if(!demo)dispatch(service.load())},[demo,dispatch,service.load])
 function open(item){setEditing(item||{});setActionError('');setForm(item?{...item}:cfg.initial)}
 async function save(e){
   e.preventDefault();setBusy(true);setActionError('')
   try{
     const values={...form}
     delete values._id
     if(kind==='users')values.age=Number(values.age)
     if(kind==='products')values.price=Number(values.price)
     if(demo)onDemoSave(kind,editing?._id,values)
     else await dispatch(editing?._id?service.edit({id:editing._id,values}):service.add(values)).unwrap()
     setEditing(null)
   }catch(err){setActionError(err.message||'Could not save changes')}finally{setBusy(false)}
 }
 async function remove(item){
   if(!window.confirm(`Delete ${item.name||item.nameproduct}?`))return
   try{if(demo)onDemoDelete(kind,item._id);else await dispatch(service.remove(item._id)).unwrap()}catch(err){setActionError(err.message)}
 }
 return <section className="page"><div className="page-top"><div><span className="eyebrow">WORKSPACE / {kind.toUpperCase()}</span><h1>{cfg.title}<span>.</span></h1><p>{cfg.subtitle}</p></div><button className="primary" onClick={()=>open(null)}>＋ Add {kind==='users'?'person':'product'}</button></div>
 {!demo&&state.status==='loading'&&<div className="alertbox" role="status">Loading {kind}…</div>}
 {!demo&&state.status==='failed'&&<div className="alertbox error" role="alert">Cannot reach the MERN API. Configure VITE_API_URL and the MongoDB backend. <button onClick={()=>dispatch(service.load())}>Retry</button></div>}
 {actionError&&<div className="alertbox error" role="alert">{actionError}</div>}
 <div className="data-card"><table><thead><tr>{cfg.columns.map(c=><th key={c}>{c}</th>)}<th>Actions</th></tr></thead><tbody>{items.map(item=><tr key={item._id}>{kind==='users'?<><td><span className="table-avatar">{item.name?.charAt(0)||'U'}</span><strong>{item.name}</strong></td><td>{item.email}</td><td>{item.age}</td><td><span className={item.isAdmin?'chip admin':'chip'}>{item.isAdmin?'Admin':'Member'}</span></td></>:<><td><strong>{item.nameproduct}</strong></td><td>${Number(item.price).toFixed(2)}</td></>}<td className="row-actions"><button onClick={()=>open(item)}>Edit</button><button className="delete" onClick={()=>remove(item)}>Delete</button></td></tr>)}</tbody></table>{!items.length&&state.status!=='loading'&&<div className="no-items">No {kind} yet. Add your first {kind==='users'?'person':'product'}.</div>}</div>
 {editing!==null&&<div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setEditing(null)}}><div className="editor" role="dialog" aria-modal="true" aria-labelledby="edit-heading"><div className="editor-top"><h2 id="edit-heading">{editing._id?'Edit':'Add'} {kind==='users'?'person':'product'}</h2><button aria-label="Close" onClick={()=>setEditing(null)}>×</button></div><form onSubmit={save}>{cfg.fields.map(([name,label,type])=><label key={name}>{label}<input type={type} required={!['img'].includes(name)} min={type==='number'?0:undefined} value={form[name]??''} onChange={e=>setForm(prev=>({...prev,[name]:e.target.value}))}/></label>)}{kind==='users'&&<label className="check"><input type="checkbox" checked={Boolean(form.isAdmin)} onChange={e=>setForm(prev=>({...prev,isAdmin:e.target.checked}))}/> Administrator</label>}<div className="editor-actions"><button type="button" onClick={()=>setEditing(null)}>Cancel</button><button type="submit" className="primary" disabled={busy}>{busy?'Saving…':'Save changes'}</button></div></form></div></div>}
 </section>
}
function About(){return <section className="page about"><span className="eyebrow">BUILT WITH THE MERN STACK</span><h1>One connected workspace.</h1><p>Northstar is a teaching-oriented implementation of the professor's MERN example. React and React Router provide the interface. Redux Toolkit handles data state. Axios connects to Express, and Mongoose persists people and products in MongoDB.</p><p>The public preview opens in demo mode with simulated in-memory data. A configured API runs real CRUD operations against MongoDB.</p><Link to="/">Go to dashboard →</Link></section>}
export default function App(){
 const [demo,setDemo]=useState(!import.meta.env.VITE_API_URL)
 const [data,setData]=useState(emptyDemo)
 const counts=useSelector(s=>({users:s.users.items.length,products:s.products.items.length}))
 function demoSave(kind,id,values){setData(prev=>({...prev,[kind]:id?prev[kind].map(x=>x._id===id?{...x,...values}:x):[{_id:crypto.randomUUID(),...values},...prev[kind]]}))}
 function demoDelete(kind,id){setData(prev=>({...prev,[kind]:prev[kind].filter(x=>x._id!==id)}))}
 return <div className="mern-app"><header className="topbar"><div className="inner"><Link to="/" className="logo">✦ Northstar<span>.</span></Link><nav><NavLink to="/" exact="true">Dashboard</NavLink><NavLink to="/users">People</NavLink><NavLink to="/products">Products</NavLink><NavLink to="/about">About</NavLink></nav><div className="mode"><span className={demo?'demo-dot':'live-dot'}></span>{demo?'Demo mode':'Connected mode'}</div></div></header>
 <main className="inner"><Routes><Route path="/" element={<section className="dashboard"><div className="dashboard-hero"><span className="eyebrow">MERN WORKSHOP / FIGL3</span><h1>Your workspace,<br/><em>reimagined.</em></h1><p>Manage the people and products behind your next big idea, all in one place.</p><div><Link to="/users" className="primary">Manage people ↗</Link><Link to="/products" className="outline">Browse products →</Link></div></div><div className="stats"><article><span>TEAM MEMBERS</span><strong>{demo?data.users.length:counts.users}</strong><p>People in the directory</p></article><article><span>PRODUCTS</span><strong>{demo?data.products.length:counts.products}</strong><p>Items in your catalog</p></article><article><span>STACK</span><strong>4</strong><p>Mongo · Express · React · Node</p></article></div><section className="dashboard-intro"><h2>Everything in its place.</h2><div><Link to="/users"><strong>People directory</strong><span>Manage user profiles, age and role ↗</span></Link><Link to="/products"><strong>Product catalog</strong><span>Create and update your products ↗</span></Link></div></section></section>}/><Route path="/users" element={<EntityPage kind="users" demo={demo} demoItems={data.users} onDemoSave={demoSave} onDemoDelete={demoDelete}/>}/><Route path="/products" element={<EntityPage kind="products" demo={demo} demoItems={data.products} onDemoSave={demoSave} onDemoDelete={demoDelete}/>}/><Route path="/about" element={<About/>}/></Routes>
 {import.meta.env.VITE_API_URL&&<div className="mode-switch"><button onClick={()=>setDemo(d=>!d)}>{demo?'Switch to backend':'Try demo mode'}</button></div>}
 </main><footer><div className="inner"><strong>✦ Northstar.</strong><span>FIGL3 · MERN Workshop · Educational project</span></div></footer></div>
}
