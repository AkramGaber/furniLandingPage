import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme.js';
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import MuiNav from './components/MuiNav'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <MuiNav />
    </>
  )
}

export default App
