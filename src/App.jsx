
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from "./Common/Pages/Home"
import Login from "./Common/Pages/Login"
import Register from "./Common/Pages/Register"
import Contact from "./Common/Pages/Contact"

function App() {

  return (
    <>
      <Routes>
        {/* Common */}
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/contact' element={<Contact />} />
        {/* User */}

        {/* Company */}

        {/* Admin */}
      </Routes>
    </>
  )
}

export default App
