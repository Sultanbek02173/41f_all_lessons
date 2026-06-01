import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Detail from './pages/Detail'

export default function App() {
  return (
    <BrowserRouter>
        <header>
            <NavLink to='/'>Home</NavLink>
            <NavLink to='/about'>About</NavLink>
        </header>
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<About />} />
            <Route path='/detail/:id' element={<Detail />} />
        </Routes>
    </BrowserRouter>
  )
}
