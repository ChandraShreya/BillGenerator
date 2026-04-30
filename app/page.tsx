"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { calculateTotal } from "@/utils/calculateTotal"
import InvoiceForm from "@/component/invoiceForm"
import ItemList from "@/component/itemList"
import InvoicePreview from "@/component/invoicePreview"
import { useAppSelector } from "@/redux/hooks"
import { useAuth } from "@/hooks/useAuth"

import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined'
import { Container, Box, Paper, Typography, Divider, Button, AppBar, Toolbar, Snackbar, Alert } from "@mui/material"

export default function Home() {
  const { user, logout, saveInvoice, isInitializing } = useAuth()
  const router = useRouter()
  const invoice = useAppSelector((state) => state.invoice)
  const items = useAppSelector((state) => state.items.items)
  const totals = calculateTotal(items)
  const [toast, setToast] = useState<{ open: boolean; message: string; severity: "success" | "error" }>({
    open: false,
    message: "",
    severity: "success",
  })

  useEffect(() => {
    if (!isInitializing && !user) {
      router.push("/auth/signin")
    }
  }, [isInitializing, user, router])

  const handleSaveInvoice = () => {
    const result = saveInvoice({
      invoiceNo: invoice.invoiceNo,
      date: invoice.date,
      clientName: invoice.clientName,
      address: invoice.address,
      items,
    })

    if (result.success) {
      setToast({ open: true, message: "Invoice saved successfully!", severity: "success" })
    } else {
      setToast({ open: true, message: result.message, severity: "error" })
    }
  }

  if (isInitializing || !user) {
    return null
  }

  return (
    <>
      <AppBar position="static" sx={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 700, fontSize: "1.5rem", display: 'flex', alignItems: 'center', gap: 1 }}>
            <DescriptionOutlinedIcon fontSize="small" />
            Invoice Generator
          </Typography>
          <Typography variant="body2" sx={{ mr: 3, opacity: 0.9 }}>
            Welcome, <strong>{user.name}</strong>
          </Typography>
          <Button 
            color="inherit" 
            onClick={() => router.push("/invoices")}
            sx={{ "&:hover": { backgroundColor: "rgba(255,255,255,0.2)" } }}
          >
            My Invoices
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
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4 }}>
          <Paper sx={{ 
            p: 4, 
            borderRadius: 2, 
            flex: 1,
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            border: "1px solid rgba(0,0,0,0.05)"
          }}>
            <InvoiceForm />
            <Divider sx={{ my: 3 }} />
            <ItemList />
            <Box sx={{ mt: 3 }}>
              <Button
                variant="contained"
                size="large"
                sx={{
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  fontWeight: 600,
                  "&:hover": {
                    background: "linear-gradient(135deg, #5568d3 0%, #65399b 100%)",
                  }
                }}
                onClick={handleSaveInvoice}
                disabled={!invoice.invoiceNo || items.length === 0}
                fullWidth
              >
                Save Invoice
              </Button>
            </Box>
          </Paper>

          <Paper sx={{ 
            p: 4, 
            borderRadius: 2, 
            flex: 1,
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            border: "1px solid rgba(0,0,0,0.05)",
            background: "#fafafa"
          }}>
            <InvoicePreview invoice={invoice} items={items} totals={totals} />
          </Paper>
        </Box>
      </Container>
      <Snackbar
        open={toast.open}
        autoHideDuration={4000}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setToast((prev) => ({ ...prev, open: false }))}
          severity={toast.severity}
          sx={{ width: "100%" }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </>
  )
}