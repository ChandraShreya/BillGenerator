"use client"

import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import {
  TextField,
  Button,
  Stack,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Typography,
  TableContainer,
} from "@mui/material"
import { useAppDispatch, useAppSelector } from "@/redux/hooks"
import { addItem, deleteItem } from "@/redux/itemsSlice"

type ItemFormValues = {
  name: string
  qty: string
  price: string
}

const itemSchema = yup.object({
  name: yup.string().required("Item name is required"),
  qty: yup.number().required("Quantity is required").min(1, "Quantity must be at least 1").typeError("Quantity must be a number"),
  price: yup.number().required("Price is required").min(0, "Price must be at least 0").typeError("Price must be a number"),
})

export default function ItemList() {
  const dispatch = useAppDispatch()
  const items = useAppSelector((state) => state.items.items)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ItemFormValues>({
    resolver: yupResolver(itemSchema),
    defaultValues: { name: "", qty: "1", price: "0" },
  })

  const onSubmit = (data: ItemFormValues) => {
    dispatch(addItem({
      name: data.name,
      qty: Number(data.qty),
      price: Number(data.price)
    }))
    reset({ name: "", qty: "1", price: "0" })
  }

  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: "#333" }}>
          Add Items
        </Typography>
        <Stack spacing={2.5} component="form" onSubmit={handleSubmit(onSubmit)}>
          <TextField
            label="Item Name"
            fullWidth
            {...register("name")}
            error={!!errors.name}
            helperText={errors.name?.message}
            size="small"
            variant="outlined"
          />
          <Stack direction="row" spacing={2}>
            <TextField
              label="Quantity"
              type="number"
              {...register("qty")}
              error={!!errors.qty}
              helperText={errors.qty?.message}
              size="small"
              variant="outlined"
              sx={{ flex: 1 }}
            />
            <TextField
              label="Price (₹)"
              type="number"
              {...register("price")}
              error={!!errors.price}
              helperText={errors.price?.message}
              size="small"
              variant="outlined"
              sx={{ flex: 1 }}
            />
          </Stack>

          <Button 
            type="submit" 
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
          >
            + Add Item
          </Button>
        </Stack>
      </div>

      {items && items.length > 0 && (
        <div>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: "#333" }}>
            Items List ({items.length})
          </Typography>
          <TableContainer sx={{ borderRadius: 1, border: "1px solid #e0e0e0" }}>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                  <TableCell sx={{ fontWeight: 700, color: "#333" }}>Name</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, color: "#333" }}>Qty</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, color: "#333" }}>Price (₹)</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, color: "#333" }}>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {items.map((item) => (
                  <TableRow key={item.id} sx={{ "&:hover": { backgroundColor: "#fafafa" } }}>
                    <TableCell>{item.name}</TableCell>
                    <TableCell align="right">{item.qty}</TableCell>
                    <TableCell align="right">{item.price.toFixed(2)}</TableCell>
                    <TableCell align="right">
                      <Button 
                        size="small"
                        color="error" 
                        onClick={() => dispatch(deleteItem(item.id))}
                        sx={{ textTransform: "none" }}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
      )}
    </Stack>
  )
}