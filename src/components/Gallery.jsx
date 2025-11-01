import React from 'react'

export default function Gallery(){
  const images = ['img1.jpg','img2.jpg','img3.jpg','img4.jpg','img5.jpg']
  return (
    <section id="gallery" className="py-12 max-w-6xl mx-auto px-4">
      <h2 className="text-2xl font-bold text-center mb-6">Gallery</h2>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {images.map((img,i)=>(
          <img key={i} src={`/images/${img}`} alt={`Gallery ${i+1}`} className="rounded-lg shadow-md object-cover w-full h-60" />
        ))}
      </div>
    </section>
  )
}
