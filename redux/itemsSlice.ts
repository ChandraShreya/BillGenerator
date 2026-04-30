import { createSlice, PayloadAction } from "@reduxjs/toolkit"

type Item = {
  id: string
  name: string
  qty: number
  price: number
}

type ItemsState = {
  items: Item[]
}

const initialState: ItemsState = {
  items: [],
}

const itemsSlice = createSlice({
  name: "items",
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<Omit<Item, "id">>) {
      state.items.push({ ...action.payload, id: `${Date.now()}-${Math.random()}` })
    },
    deleteItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    resetItems: () => initialState,
  },
})

export const { addItem, deleteItem, resetItems } = itemsSlice.actions
export default itemsSlice.reducer
