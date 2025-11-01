import React from 'react'

export default function Contact(){
  return (
    <section id="contact" className="max-w-3xl mx-auto my-16 p-4">
      <h2 className="text-2xl font-bold mb-4">Contact</h2>
      <p className="mb-2">📞 Phone: <a href="tel:+250781651085" className="text-blue-600">+250 781 651 085</a></p>
      <p className="mb-4">✉️ Email: <a href="mailto:jennettmutt@gmail.com" className="text-blue-600">jennettmutt@gmail.com</a></p>
      <form className="space-y-3">
        <input placeholder="Name" className="w-full border p-2 rounded" />
        <input placeholder="Email" className="w-full border p-2 rounded" />
        <textarea placeholder="Message" rows="4" className="w-full border p-2 rounded"></textarea>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Send</button>
      </form>
    </section>
  )
}
