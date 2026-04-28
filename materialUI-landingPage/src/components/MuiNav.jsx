import React, { useState } from 'react'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
// import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import PersonOutlineIcon from '@mui/icons-material/PersonOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';


const navLinks = ["Home", "Shop", "About us", "Services", "Blog", "Contact us"];


export default function MuiNav() {
    const [active, setActive] = useState('Home');
  return (
    <AppBar position="sticky" elevation={0} sx={{
        bgcolor: 'white', borderBottom: '1px solid #e8e4de'
    }}>
        <Toolbar sx={{maxWidth: 1200, width: '100%', mx:'auto', px: {xs: 2, md: 3}, minHeight: '68px !important'}}>
            <Typography variant='h5' sx={{
                mr: 6, 
                display: {xs: 'none', md: 'flex'},
                fontFamily: '"Playfair Display", serif',
                fontWeight: 700,
                color: 'primary.main',
                flexGrow: 0
            }} >
                Furni<Box component='span' sx={{ color: 'secondary.main' }}>.</Box>
            </Typography>
            <Box sx={{ display: {xs: 'none', md: 'flex' }, gap: 1, flexGrow: 1}}>
                {navLinks.map((link) => (
                    <Button key={link} onClick={() => setActive(link)} sx={{
                        color: active === link ? 600 : 400,
                        fontWeight: active === link ? 600 : 400,
                        fontSize: '14px',
                        '&:hover': { color: 'primary.main', bgcolor: 'transparent' },
                    }}
                    >
                        {link}
                    </Button>
                ))}
            </Box>
            <Box sx={{ display: 'flex', gap: 0.5}}>
                <IconButton sx={{ color: 'text.secondary' }}><PersonOutlineIcon /></IconButton>
                <IconButton sx={{ color: 'text.secondary' }}><ShoppingCartOutlinedIcon /></IconButton>
            </Box>
        </Toolbar>

    </AppBar>
  )
}
