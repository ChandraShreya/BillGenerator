import { configureStore } from "@reduxjs/toolkit"
import invoiceReducer from "./invoiceSlice"
import itemsReducer from "./itemsSlice"

export const store = configureStore({
  reducer: {
    invoice: invoiceReducer,
    items: itemsReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
