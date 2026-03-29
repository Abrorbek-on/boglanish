import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import SocialMedia from './socialmedia'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SocialMedia />} />
      </Routes>
    </BrowserRouter>


  )
}

export default App