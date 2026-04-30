import ReceiptLongIcon from '@mui/icons-material/ReceiptLong'
import DownloadIcon from '@mui/icons-material/Download'
import PrintIcon from '@mui/icons-material/Print'
import { Button, Typography, Divider, Table, TableHead, TableRow, TableCell, TableBody, TableContainer, Stack, Box } from "@mui/material"
import { generatePDF } from "@/utils/generatePdf"

export default function InvoicePreview({ invoice, items, totals }: any) {
  return (
    <div id="invoice-preview" style={{ padding: "20px", backgroundColor: "#fff" }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight="bold" sx={{ mb: 3, color: "#333", display: 'flex', alignItems: 'center', gap: 1 }}>
          <ReceiptLongIcon fontSize="small" />
          Invoice Preview
        </Typography>

        <Box sx={{ backgroundColor: "#f9f9f9", p: 2, borderRadius: 1, mb: 2 }}>
          <Typography sx={{ mb: 1 }}>
            <strong>Invoice No:</strong> <span style={{ fontSize: "1.1em", color: "#667eea" }}>{invoice.invoiceNo || "—"}</span>
          </Typography>
          <Typography sx={{ mb: 1 }}>
            <strong>Date:</strong> {invoice.date || "—"}
          </Typography>
          <Typography sx={{ mb: 1 }}>
            <strong>Client:</strong> {invoice.clientName || "—"}
          </Typography>
          <Typography>
            <strong>Address:</strong> {invoice.address || "—"}
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ my: 3 }} />

      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: "#333" }}>
        Items
      </Typography>

      {items && items.length > 0 ? (
        <TableContainer sx={{ mb: 3, borderRadius: 1, border: "1px solid #e0e0e0" }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                <TableCell sx={{ fontWeight: 700, color: "#333" }}>Item Name</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700, color: "#333" }}>Qty</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700, color: "#333" }}>Price</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700, color: "#333" }}>Total</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {items.map((item: any) => (
                <TableRow key={item.id} sx={{ "&:hover": { backgroundColor: "#fafafa" } }}>
                  <TableCell>{item.name}</TableCell>
                  <TableCell align="right">{item.qty}</TableCell>
                  <TableCell align="right">₹{item.price.toFixed(2)}</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>₹{(item.qty * item.price).toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <Typography color="textSecondary" sx={{ mb: 3, fontStyle: "italic" }}>
          No items added yet
        </Typography>
      )}

      <Divider sx={{ my: 3 }} />

      <Box sx={{ backgroundColor: "#f0f4ff", p: 2, borderRadius: 1, mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, color: "#667eea" }}>
          Grand Total: ₹{totals?.total?.toFixed(2) || "0.00"}
        </Typography>
      </Box>

      <Stack direction="row" spacing={1} sx={{ justifyContent: "center" }}>
        <Button
          variant="contained"
          sx={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            fontWeight: 600,
            textTransform: "none",
            "&:hover": {
              background: "linear-gradient(135deg, #5568d3 0%, #65399b 100%)",
            }
          }}
          onClick={() => generatePDF("invoice-preview")}
        >
          <DownloadIcon sx={{ mr: 1 }} />
          Download PDF
        </Button>

        <Button 
          variant="outlined"
          sx={{
            borderColor: "#667eea",
            color: "#667eea",
            fontWeight: 600,
            textTransform: "none",
            "&:hover": {
              borderColor: "#5568d3",
              backgroundColor: "rgba(102, 126, 234, 0.05)",
            }
          }}
          onClick={() => window.print()}
        >
          <PrintIcon sx={{ mr: 1 }} />
          Print
        </Button>
      </Stack>
    </div>
  )
}