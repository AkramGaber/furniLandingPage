import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import MuiNav from './components/MuiNav'
import Hero from './components/Hero.jsx';
import Crafted from './components/Crafted.jsx';
import WhyUs from './components/WhyUS.jsx';
import Help from './components/Help.jsx';
import Samples from './components/Samples.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <MuiNav />
      <Hero />
      <Crafted />
      <WhyUs />
      <Help />
      <Samples />
    </>
  )
}

export default App
