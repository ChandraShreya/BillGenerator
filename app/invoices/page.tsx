"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/useAuth"
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong'
import InboxOutlinedIcon from '@mui/icons-material/InboxOutlined'
import {
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  AppBar,
  Toolbar,
  Box,
} from "@mui/material"

interface Invoice {
  id: string
  invoiceNo: string
  date: string
  clientName: string
  address: string
  items: Array<{
    id: string
    name: string
    qty: number
    price: number
  }>
  createdAt: string
}

export default function Invoices() {
  const { user, invoices, logout, isInitializing } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isInitializing && !user) {
      router.push("/auth/signin")
    }
  }, [isInitializing, user, router])

  const calculateTotal = (items: Invoice['items']) => {
    return items.reduce((total, item) => total + (item.qty * item.price), 0)
  }

  if (isInitializing || !user) {
    return null
  }

  return (
    <>
      <AppBar position="static" sx={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 700, fontSize: "1.5rem", display: 'flex', alignItems: 'center', gap: 1 }}>
            <ReceiptLongIcon fontSize="small" />
            My Invoices
          </Typography>
          <Typography variant="body2" sx={{ mr: 3, opacity: 0.9 }}>
            Welcome, <strong>{user.name}</strong>
          </Typography>
          <Button 
            color="inherit" 
            onClick={() => router.push("/")}
            sx={{ "&:hover": { backgroundColor: "rgba(255,255,255,0.2)" } }}
          >
            Back
          </Button>
          <Button 
            color="inherit" 
            onClick={logout}
            sx={{ "&:hover": { backgroundColor: "rgba(255,255,255,0.2)" } }}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 5, mb: 5 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 4, color: "#333" }}>
          Invoice History
        </Typography>

        {invoices.length === 0 ? (
          <Paper sx={{ 
            p: 5, 
            textAlign: "center",
            borderRadius: 2,
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
          }}>
            <Typography variant="h6" color="textSecondary" sx={{ mb: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
              <InboxOutlinedIcon fontSize="small" />
              No invoices found
            </Typography>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
              Create your first invoice to get started
            </Typography>
            <Button
              variant="contained"
              sx={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                fontWeight: 600,
                textTransform: "none",
                fontSize: "1rem",
                "&:hover": {
                  background: "linear-gradient(135deg, #5568d3 0%, #65399b 100%)",
                }
              }}
              onClick={() => router.push("/")}
            >
              Create Invoice
            </Button>
          </Paper>
        ) : (
          <TableContainer component={Paper} sx={{ 
            borderRadius: 2,
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)"
          }}>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                  <TableCell sx={{ fontWeight: 700, color: "#333" }}>Invoice No</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#333" }}>Date</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#333" }}>Client</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#333" }}>Items</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, color: "#333" }}>Total</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {invoices.map((invoice) => (
                  <TableRow key={invoice.id} sx={{ "&:hover": { backgroundColor: "#fafafa" } }}>
                    <TableCell sx={{ fontWeight: 600, color: "#667eea" }}>{invoice.invoiceNo}</TableCell>
                    <TableCell>{invoice.date}</TableCell>
                    <TableCell>{invoice.clientName}</TableCell>
                    <TableCell>
                      <Box sx={{ 
                        display: "inline-block",
                        backgroundColor: "#f0f4ff",
                        color: "#667eea",
                        px: 1.5,
                        py: 0.5,
                        borderRadius: 1,
                        fontWeight: 600,
                        fontSize: "0.875rem"
                      }}>
                        {invoice.items.length} items
                      </Box>
                    </TableCell>
                    <TableCell align="right" sx={{ fontWeight: 700, color: "#667eea" }}>
                      ₹{calculateTotal(invoice.items).toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Container>
    </>
  )
}