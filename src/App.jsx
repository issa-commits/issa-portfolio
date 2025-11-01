import React from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Gallery from './components/Gallery.jsx'
import Contact from './components/Contact.jsx'

export default function App(){
  return (
    <div className="font-sans">
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Gallery />
      <Contact />
      <footer className="py-4 text-center text-gray-600 bg-gray-50">Made with ❤️ by Issa Cyiza</footer>
    </div>
  )
}
