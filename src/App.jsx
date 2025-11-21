import React, { useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import Filters from './components/Filters'
import CompanyCard from './components/CompanyCard'
import companiesData from './data/companies'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Box from '@mui/material/Box'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'

export default function App() {
  const [search, setSearch] = useState('')
  const [industry, setIndustry] = useState('All')
  const [dark, setDark] = useState(false)

  const theme = useMemo(() => createTheme({
    palette: {
      mode: dark ? 'dark' : 'light',
      primary: { main: '#1565c0' },
      background: { default: dark ? '#081226' : '#f3f4f6' }
    },
    typography: { fontFamily: 'Inter, Roboto, Arial, sans-serif' }
  }), [dark])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return companiesData.filter(c => {
      if (industry !== 'All' && c.industry !== industry) return false
      if (!q) return true
      return c.name.toLowerCase().includes(q) || c.industry.toLowerCase().includes(q) || c.country.toLowerCase().includes(q)
    })
  }, [search, industry])

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <Navbar dark={dark} onToggle={() => setDark(d => !d)} />
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Box sx={{ mb: 3 }}>
            <Filters search={search} setSearch={setSearch} industry={industry} setIndustry={setIndustry} />
          </Box>

          <Grid container spacing={3}>
            {filtered.map(c => (
              <Grid key={c.id} item xs={12} sm={6} md={4}>
                <CompanyCard company={c} />
              </Grid>
            ))}

            {filtered.length === 0 && (
              <Grid item xs={12}>
                <Box sx={{ py: 8, textAlign: 'center', color: 'text.secondary' }}>
                  No companies match your filters.
                </Box>
              </Grid>
            )}
          </Grid>
        </Container>
      </Box>
    </ThemeProvider>
  )
}
