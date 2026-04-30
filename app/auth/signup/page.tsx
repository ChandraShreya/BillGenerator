"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/hooks/useAuth"
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'
import {
  TextField,
  Button,
  Paper,
  Typography,
  Container,
  Alert,
  Box,
} from "@mui/material"

export default function SignUp() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const { register } = useAuth()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    if (password !== confirmPassword) {
      setError("Passwords do not match")
      setLoading(false)
      return
    }

    const result = register(name, email, password)
    if (!result.success) {
      setError(result.message || "Registration failed")
      setLoading(false)
      return
    }

    router.push("/")
  }

  return (
    <Box sx={{
      minHeight: "100vh",
      background: "linear-gradient(180deg, #87cefa 0%, #b0e0e6 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      py: 2
    }}>
      <Container component="main" maxWidth="sm">
        <Paper elevation={8} sx={{ 
          p: 4, 
          borderRadius: 2,
          boxShadow: "0 20px 60px rgba(0,0,0,0.3)"
        }}>
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography variant="h4" sx={{ fontWeight: 700, color: "#333", mb: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
              <AutoAwesomeIcon fontSize="small" />
              Create Account
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Join us to start creating invoices
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 1 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="name"
              label="Full Name"
              name="name"
              autoComplete="name"
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              size="small"
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 1,
                },
              }}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Email Address"
              name="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              size="small"
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 1,
                },
              }}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              id="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              size="small"
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 1,
                },
              }}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="confirmPassword"
              label="Confirm Password"
              type="password"
              id="confirmPassword"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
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
              fullWidth
              variant="contained"
              sx={{ 
                mt: 3, 
                mb: 2,
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                fontWeight: 600,
                textTransform: "none",
                fontSize: "1rem",
                py: 1.2,
                "&:hover": {
                  background: "linear-gradient(135deg, #5568d3 0%, #65399b 100%)",
                }
              }}
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Sign Up"}
            </Button>
            <Box sx={{ textAlign: "center" }}>
              <Link href="/auth/signin" style={{ textDecoration: "none" }}>
                <Typography variant="body2" sx={{ color: "#667eea", fontWeight: 500, cursor: "pointer", "&:hover": { textDecoration: "underline" } }}>
                  Already have an account? Sign In
                </Typography>
              </Link>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  )
}