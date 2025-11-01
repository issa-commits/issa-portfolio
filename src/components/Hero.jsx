import React from 'react'

export default function Hero(){
  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center items-center text-center px-6">
      <img src="/images/profile.jpg" alt="Issa" className="w-40 h-40 rounded-full mb-4 shadow-lg object-cover" />
      <h1 className="text-4xl font-bold mb-2">Hi, I'm Issa Cyiza</h1>
      <p className="text-gray-600">Software Developer • Kigali, Rwanda</p>
    </section>
  )
}
