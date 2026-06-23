import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HeaderPersonalizado from './components/headerPersonalizado'
import Home from './pages/Home'
import Jogo from './pages/Jogo'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <HeaderPersonalizado />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jogo" element={<Jogo />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
