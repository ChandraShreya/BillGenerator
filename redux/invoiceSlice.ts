import { createSlice, PayloadAction } from "@reduxjs/toolkit"

type InvoiceState = {
  invoiceNo: string
  date: string
  clientName: string
  address: string
}

const initialState: InvoiceState = {
  invoiceNo: "",
  date: "",
  clientName: "",
  address: "",
}

const invoiceSlice = createSlice({
  name: "invoice",
  initialState,
  reducers: {
    updateInvoice(state, action: PayloadAction<Partial<InvoiceState>>) {
      return { ...state, ...action.payload }
    },
    resetInvoice: () => initialState,
  },
})

export const { updateInvoice, resetInvoice } = invoiceSlice.actions
export default invoiceSlice.reducer
