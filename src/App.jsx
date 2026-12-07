import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'

import Home from './pages/Home'
import Projects from './pages/Projects'
import Services from './pages/Services'
import About from './pages/About'
import Contact from './pages/Contact'
import UrbanKey from './pages/UrbanKey'
import Realestatein from './pages/Realestatein'
import Savio from './pages/Savio'
import Nav from './components/Nav'

const App = () => {
  return (
    <>
      <Nav />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/urbankey" element={<UrbanKey />} />
        <Route path="/projects/realestatein" element={<Realestatein />} />
        <Route path="/projects/savio" element={<Savio />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default App
