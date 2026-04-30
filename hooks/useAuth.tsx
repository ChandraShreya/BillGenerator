"use client"

import { createContext, useContext, useEffect, useMemo, useState } from "react"
import {
  getCurrentUser,
  getUserInvoices,
  loginUser,
  logoutUser,
  registerUser,
  saveInvoiceForUser,
} from "@/lib/localAuth"

type User = {
  id: string
  name: string
  email: string
}

type InvoiceItem = {
  id: string
  name: string
  qty: number
  price: number
}

type Invoice = {
  id: string
  invoiceNo: string
  date: string
  clientName: string
  address: string
  items: InvoiceItem[]
  createdAt: string
}

type AuthContextValue = {
  user: User | null
  invoices: Invoice[]
  isInitializing: boolean
  login: (email: string, password: string) => { success: boolean; message?: string }
  register: (name: string, email: string, password: string) => { success: boolean; message?: string }
  logout: () => void
  saveInvoice: (invoice: Omit<Invoice, "id" | "createdAt">) => { success: boolean; message?: string }
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [isInitializing, setIsInitializing] = useState(true)

  useEffect(() => {
    if (typeof window === "undefined") return
    const currentUser = getCurrentUser()
    if (currentUser) {
      setUser({ id: currentUser.id, name: currentUser.name, email: currentUser.email })
      setInvoices(getUserInvoices(currentUser.email))
    }
    setIsInitializing(false)
  }, [])

  const login = (email: string, password: string) => {
    const result = loginUser(email, password)
    if (result.success && result.user) {
      setUser({ id: result.user.id, name: result.user.name, email: result.user.email })
      setInvoices(getUserInvoices(result.user.email))
    }
    return result
  }

  const register = (name: string, email: string, password: string) => {
    const result = registerUser(name, email, password)
    if (result.success && result.user) {
      setUser({ id: result.user.id, name: result.user.name, email: result.user.email })
      setInvoices(getUserInvoices(result.user.email))
    }
    return result
  }

  const logout = () => {
    logoutUser()
    setUser(null)
    setInvoices([])
  }

  const saveInvoice = (invoice: Omit<Invoice, "id" | "createdAt">) => {
    if (!user) {
      return { success: false, message: "You must be signed in to save invoices." }
    }
    const saved = saveInvoiceForUser(user.email, invoice)
    setInvoices(getUserInvoices(user.email))
    return { success: true, message: "Invoice saved." }
  }

  const value = useMemo(
    () => ({ user, invoices, isInitializing, login, register, logout, saveInvoice }),
    [user, invoices, isInitializing]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
