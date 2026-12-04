import { configureStore, createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import api from './api.js'

// Shared CRUD logic for the two MongoDB collections.
function collection(name) {
  const load = createAsyncThunk(name + '/load', async () => {
    const { data } = await api.get('/' + name)
    return data.items
  })
  const add = createAsyncThunk(name + '/add', async values => {
    const { data } = await api.post('/' + name, values)
    return data.item
  })
  const edit = createAsyncThunk(name + '/edit', async ({ id, values }) => {
    const { data } = await api.put('/' + name + '/' + id, values)
    return data.item
  })
  const remove = createAsyncThunk(name + '/remove', async id => {
    await api.delete('/' + name + '/' + id)
    return id
  })

  const slice = createSlice({
    name,
    initialState: { items: [], status: 'idle', error: null },
    reducers: {},
    extraReducers(builder) {
      builder
        .addCase(load.pending, state => { state.status = 'loading'; state.error = null })
        .addCase(load.fulfilled, (state, action) => {
          state.items = action.payload
          state.status = 'succeeded'
        })
        .addCase(load.rejected, (state, action) => {
          state.status = 'failed'
          state.error = action.error.message
        })
        .addCase(add.fulfilled, (state, action) => { state.items.unshift(action.payload) })
        .addCase(edit.fulfilled, (state, action) => {
          const index = state.items.findIndex(item => item._id === action.payload._id)
          if (index !== -1) state.items[index] = action.payload
        })
        .addCase(remove.fulfilled, (state, action) => {
          state.items = state.items.filter(item => item._id !== action.payload)
        })
    }
  })

  return { load, add, edit, remove, reducer: slice.reducer }
}

export const trees = collection('trees')
export const techniques = collection('techniques')

export const store = configureStore({
  reducer: { trees: trees.reducer, techniques: techniques.reducer }
})
