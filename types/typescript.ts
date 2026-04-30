// /types/invoice.ts

export interface Item {
  id: number
  name: string
  qty: number
  price: number
}

export interface Invoice {
  invoiceNo: string
  date: string
  clientName: string
  address: string
  items: Item[]
}