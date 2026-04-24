import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from '../component/Navbar'
import View from '../component/View'
import Add from '../component/Add'
import { Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Routes>
        <Route path='/' element={<View/>}/>
        <Route path='/Add' element={<Add/>}/>
      </Routes>
    </>
  )
}

export default App
