import React from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Link from '@mui/material/Link'
import Box from '@mui/material/Box'

export default function CompanyCard({ company }) {
  return (
    <Card elevation={3} className="transform hover:-translate-y-1 transition">
      <CardContent>
        <Box className="flex items-start justify-between">
          <div>
            <Typography variant="h6" component="div" sx={{ fontWeight: 700 }}>
              {company.name}
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>
              📍 {company.country} • 🏢 {company.industry}
            </Typography>
          </div>

          <div className="text-right">
            <Typography variant="subtitle2" sx={{ color: company.employees > 1000000 ? 'error.main' : 'text.secondary', fontWeight: 700 }}>
              {company.employees.toLocaleString()}
              <span style={{ color: 'inherit', fontWeight: 500 }}> employees</span>
            </Typography>

            {company.website && (
              <Link href={company.website} target="_blank" rel="noreferrer" underline="hover" sx={{ display: 'block', mt:1 }}>
                Website
              </Link>
            )}
          </div>
        </Box>
      </CardContent>
    </Card>
  )
}
