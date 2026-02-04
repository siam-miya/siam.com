import React from 'react'
import Home from './pages/Home'
import MainLayout from './layout/MainLayout'
import About from './pages/About'
import Contact from './pages/Contact'
import Skills from './pages/Skills'
import Service from './pages/Service'
import { BrowserRouter, Route, Routes } from 'react-router'
import Projects from './pages/Projects'

const App = () => {
  return (
    <BrowserRouter>
    <Routes>
     <Route path="/" element={<MainLayout />}>
     <Route index={true} element={<Home />} />
     <Route path="/about" element={<About />} />
     <Route path="/contact" element={<Contact />} />
     <Route path="/skills" element={<Skills />} />
     <Route path="/service" element={<Service />} />
     <Route path="/projects" element={<Projects />} />
     </Route>
     <Route path="*" element={<Error />} />
    </Routes>
  </BrowserRouter>
  )
}

export default App
