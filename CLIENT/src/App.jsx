import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/home'
import MentalHealthAuth from './pages/auth'
import ConsultantPage from './pages/ConsultantPage'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/auth" element={<MentalHealthAuth />} />
      <Route path="/consultant" element={<ConsultantPage />} />
    </Routes>
  )
}

export default App