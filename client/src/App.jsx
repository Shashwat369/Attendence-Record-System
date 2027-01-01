
import React from 'react'
import { Routes, Route} from 'react-router-dom'
// components
import NotFound from './components/NotFound'
// Pages
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'



const App = () => {
  return (
    <div>
      <Routes>
        <Route path="*" element={<NotFound/>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element= {<Register/>}/>
      </Routes>
    </div>
  )
}

export default App
