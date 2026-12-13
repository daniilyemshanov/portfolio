import React, { Suspense, lazy, useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'

import Home from './pages/Home'
import Nav from './components/Nav'
import SeoMeta from './components/SeoMeta'

const Projects = lazy(() => import('./pages/Projects'))
const Services = lazy(() => import('./pages/Services'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const UrbanKey = lazy(() => import('./pages/UrbanKey'))
const Realestatein = lazy(() => import('./pages/Realestatein'))
const Savio = lazy(() => import('./pages/Savio'))
const ApexGym = lazy(() => import('./pages/ApexGym'))

const ScrollToTop = () => {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

const App = () => {
  return (
    <MotionConfig reducedMotion="user">
      <SeoMeta />
      <ScrollToTop />
      <Nav />

      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/urbankey" element={<UrbanKey />} />
          <Route path="/projects/realestatein" element={<Realestatein />} />
          <Route path="/projects/savio" element={<Savio />} />
          <Route path="/projects/apex-gym" element={<ApexGym />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </MotionConfig>
  )
}

export default App
