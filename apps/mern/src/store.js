import {configureStore,createAsyncThunk,createSlice} from '@reduxjs/toolkit'
import api from './api.js'
const entity=(name,endpoint)=>{
 const load=createAsyncThunk(name+'/load',async()=>{const {data}=await api.get(endpoint);return data.items})
 const add=createAsyncThunk(name+'/add',async value=>{const {data}=await api.post(endpoint,value);return data.item})
 const edit=createAsyncThunk(name+'/edit',async ({id,values})=>{const {data}=await api.put(endpoint+'/'+id,values);return data.item})
 const remove=createAsyncThunk(name+'/remove',async id=>{await api.delete(endpoint+'/'+id);return id})
 const slice=createSlice({name,initialState:{items:[],status:'idle',error:null},reducers:{},extraReducers:b=>{b.addCase(load.pending,s=>{s.status='loading';s.error=null}).addCase(load.fulfilled,(s,a)=>{s.items=a.payload;s.status='succeeded'}).addCase(load.rejected,(s,a)=>{s.status='failed';s.error=a.error.message}).addCase(add.fulfilled,(s,a)=>{s.items.unshift(a.payload)}).addCase(edit.fulfilled,(s,a)=>{const i=s.items.findIndex(x=>x._id===a.payload._id);if(i>=0)s.items[i]=a.payload}).addCase(remove.fulfilled,(s,a)=>{s.items=s.items.filter(x=>x._id!==a.payload)})}})
 return {load,add,edit,remove,reducer:slice.reducer}
}
export const users=entity('users','/users')
export const products=entity('products','/products')
export const store=configureStore({reducer:{users:users.reducer,products:products.reducer}})
