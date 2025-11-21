import React from 'react'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import Brightness4Icon from '@mui/icons-material/Brightness4'
import Brightness7Icon from '@mui/icons-material/Brightness7'

export default function Navbar({ dark, onToggle }) {
  return (
    <AppBar position="static" color="primary" elevation={3}>
      <Toolbar className="max-w-7xl mx-auto w-full">
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 700 }}>
          Company Explorer
        </Typography>

        <div className="hidden sm:flex items-center gap-2">
          <IconButton color="inherit" onClick={onToggle} aria-label="toggle theme">
            {dark ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>
        </div>
      </Toolbar>
    </AppBar>
  )
}
