import React from 'react'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Box from '@mui/material/Box'

const industries = ['All','Technology','IT Services','E-commerce','Ed-Tech','Automobile']

export default function Filters({ search, setSearch, industry, setIndustry }) {
  return (
    <Box className="w-full flex flex-col md:flex-row gap-4 items-center">
      <TextField
        label="Search companies"
        variant="outlined"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        fullWidth
        size="small"
      />
      <TextField
        select
        label="Industry"
        value={industry}
        onChange={(e) => setIndustry(e.target.value)}
        size="small"
        sx={{ minWidth: 180 }}
      >
        {industries.map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
      </TextField>
    </Box>
  )
}
