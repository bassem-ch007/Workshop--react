import { createSlice } from '@reduxjs/toolkit'

const initialGames = [
  { id: 'g1', title: 'Cyberpunk 2077', genre: 'RPG', platform: 'PC', price: 59.99, image: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co7497.webp' },
  { id: 'g2', title: 'Elden Ring', genre: 'Action RPG', platform: 'PlayStation 5', price: 59.99, image: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co4jni.webp' },
  { id: 'g3', title: 'Hollow Knight', genre: 'Adventure', platform: 'Nintendo Switch', price: 14.99, image: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co1rgi.webp' },
  { id: 'g4', title: 'Stardew Valley', genre: 'Simulation', platform: 'PC', price: 14.99, image: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co2gf7.webp' },
  { id: 'g5', title: 'The Witcher 3', genre: 'RPG', platform: 'Xbox Series X', price: 39.99, image: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co1wyy.webp' },
  { id: 'g6', title: 'Celeste', genre: 'Platformer', platform: 'PC', price: 19.99, image: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co1vcd.webp' },
]

const gamesSlice = createSlice({
  name: 'games',
  initialState: { items: initialGames },
  reducers: {
    addGame: (state, action) => { state.items.unshift(action.payload) },
    deleteGame: (state, action) => { state.items = state.items.filter(game => game.id !== action.payload) },
    updateGame: (state, action) => {
      const index = state.items.findIndex(game => game.id === action.payload.id)
      if (index !== -1) state.items[index] = action.payload
    },
  },
})

export const { addGame, deleteGame, updateGame } = gamesSlice.actions
export const selectGames = state => state.games.items
export default gamesSlice.reducer
