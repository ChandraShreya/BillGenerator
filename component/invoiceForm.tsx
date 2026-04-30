"use client"

import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { TextField, Stack, Button, Typography } from "@mui/material"
import { useAppDispatch, useAppSelector } from "@/redux/hooks"
import { updateInvoice } from "@/redux/invoiceSlice"

type InvoiceFormValues = {
  invoiceNo: string
  date: string
  clientName: string
  address: string
}

const invoiceSchema = yup.object({
  invoiceNo: yup.string().required("Invoice number is required"),
  date: yup.string().required("Date is required"),
  clientName: yup.string().required("Client name is required"),
  address: yup.string().required("Address is required"),
})

export default function InvoiceForm() {
  const dispatch = useAppDispatch()
  const invoice = useAppSelector((state) => state.invoice)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<InvoiceFormValues>({
    resolver: yupResolver(invoiceSchema),
    defaultValues: invoice,
    mode:"onChange"
  })

  useEffect(() => {
    reset(invoice)
  }, [invoice, reset])

  const onSubmit = (data: InvoiceFormValues) => {
    dispatch(updateInvoice(data))
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: "#333" }}>
        Invoice Details
      </Typography>
      <Stack spacing={2.5} mb={3}>
        <TextField
          label="Invoice No"
          fullWidth
          {...register("invoiceNo")}
          error={!!errors.invoiceNo}
          helperText={errors.invoiceNo?.message}
          size="small"
          variant="outlined"
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 1,
            },
          }}
        />

        <TextField
          // label="Date"
          type="date"
          fullWidth
          {...register("date")}
          error={!!errors.date}
          helperText={errors.date?.message}
          size="small"
          inputlabelprops={{ shrink: true }}
          variant="outlined"
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 1,
            },
          }}
        />

        <TextField
          label="Client Name"
          fullWidth
          {...register("clientName")}
          error={!!errors.clientName}
          helperText={errors.clientName?.message}
          size="small"
          variant="outlined"
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 1,
            },
          }}
        />

        <TextField
          label="Address"
          fullWidth
          multiline
          rows={2}
          {...register("address")}
          error={!!errors.address}
          helperText={errors.address?.message}
          size="small"
          variant="outlined"
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 1,
            },
          }}
        />

        <Button 
          type="submit" 
          variant="contained"
          sx={{
            mt: 1,
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            fontWeight: 600,
            textTransform: "none",
            fontSize: "1rem",
            "&:hover": {
              background: "linear-gradient(135deg, #5568d3 0%, #65399b 100%)",
            }
          }}
        >
          Update Invoice
        </Button>
      </Stack>
    </form>
  )
}