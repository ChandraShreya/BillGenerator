type LocalUser = {
  id: string
  name: string
  email: string
  password: string
}

type InvoiceItem = {
  id: string
  name: string
  qty: number
  price: number
}

type LocalInvoice = {
  id: string
  invoiceNo: string
  date: string
  clientName: string
  address: string
  userEmail: string
  items: InvoiceItem[]
  createdAt: string
}

const USER_KEY = "invoiceAppUsers"
const SESSION_KEY = "invoiceAppSession"
const INVOICE_KEY = "invoiceAppInvoices"

function safeParse<T>(value: string | null, fallback: T): T {
  if (!value) return fallback
  try {
    return JSON.parse(value) as T
  } catch {
    return fallback
  }
}

export function getStoredUsers(): LocalUser[] {
  return safeParse<LocalUser[]>(window.localStorage.getItem(USER_KEY), [])
}

export function saveStoredUsers(users: LocalUser[]) {
  window.localStorage.setItem(USER_KEY, JSON.stringify(users))
}

export function getCurrentUser(): LocalUser | null {
  const email = window.localStorage.getItem(SESSION_KEY)
  if (!email) return null
  return getStoredUsers().find((user) => user.email === email) ?? null
}

export function registerUser(name: string, email: string, password: string) {
  const users = getStoredUsers()
  if (users.some((user) => user.email.toLowerCase() === email.toLowerCase())) {
    return { success: false, message: "Email is already registered" }
  }
  const newUser: LocalUser = {
    id: crypto.randomUUID?.() ?? `${Date.now()}`,
    name,
    email,
    password,
  }
  users.push(newUser)
  saveStoredUsers(users)
  window.localStorage.setItem(SESSION_KEY, email)
  return { success: true, user: newUser }
}

export function loginUser(email: string, password: string) {
  const user = getStoredUsers().find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  )

  if (!user) {
    return { success: false, message: "Invalid email or password" }
  }

  window.localStorage.setItem(SESSION_KEY, user.email)
  return { success: true, user }
}

export function logoutUser() {
  window.localStorage.removeItem(SESSION_KEY)
}

export function getStoredInvoices(): LocalInvoice[] {
  return safeParse<LocalInvoice[]>(window.localStorage.getItem(INVOICE_KEY), [])
}

export function saveInvoiceForUser(userEmail: string, invoice: Omit<LocalInvoice, "id" | "createdAt" | "userEmail">) {
  const invoices = getStoredInvoices()
  const storedInvoice: LocalInvoice = {
    ...invoice,
    id: crypto.randomUUID?.() ?? `${Date.now()}`,
    userEmail,
    createdAt: new Date().toISOString(),
  }
  invoices.push(storedInvoice)
  window.localStorage.setItem(INVOICE_KEY, JSON.stringify(invoices))
  return storedInvoice
}

export function getUserInvoices(userEmail: string) {
  return getStoredInvoices().filter((invoice) => invoice.userEmail === userEmail)
}