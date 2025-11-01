import React from 'react'

const skills = ['Python', 'JavaScript', 'PHP', 'React', 'Databases', 'Blockchain']

export default function Skills(){
  return (
    <section id="skills" className="bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl font-bold mb-6">Skills</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {skills.map((skill) => (
            <div key={skill} className="bg-white border rounded-lg p-4 shadow-sm hover:shadow-md transition">
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
