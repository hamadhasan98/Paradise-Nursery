import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // each item: { id, name, image, price, quantity }
  },
  reducers: {
    addItem: (state, action) => {
      const { id, name, image, price } = action.payload
      const existing = state.items.find((item) => item.id === id)
      if (existing) {
        existing.quantity += 1
      } else {
        state.items.push({ id, name, image, price, quantity: 1 })
      }
    },
    removeItem: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    // Setting a quantity below 1 removes the plant from the cart.
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload
      if (quantity < 1) {
        state.items = state.items.filter((item) => item.id !== id)
        return
      }
      const item = state.items.find((entry) => entry.id === id)
      if (item) item.quantity = quantity
    },
  },
})

export const { addItem, removeItem, updateQuantity } = cartSlice.actions

export const selectCartItems = (state) => state.cart.items
export const selectTotalQuantity = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0)
export const selectTotalCost = (state) =>
  state.cart.items.reduce((total, item) => total + item.price * item.quantity, 0)

export default cartSlice.reducer
