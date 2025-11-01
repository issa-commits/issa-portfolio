import React from 'react'

export default function Nav(){
  return (
    <nav className="fixed top-0 w-full bg-white shadow z-10">
      <div className="max-w-5xl mx-auto flex justify-between items-center px-4 py-3">
        <h1 className="font-bold text-lg">Issa Cyiza</h1>
        <div className="space-x-4">
          <a href="#hero" className="hover:text-blue-600">Home</a>
          <a href="#about" className="hover:text-blue-600">About</a>
          <a href="#skills" className="hover:text-blue-600">Skills</a>
          <a href="#gallery" className="hover:text-blue-600">Gallery</a>
          <a href="#contact" className="hover:text-blue-600">Contact</a>
        </div>
      </div>
    </nav>
  )
}
