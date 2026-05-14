function Skills() {

  const skillCategories = [
    {
      title: 'Backend',
      skills: ['Python', 'Django', 'FastAPI', 'Java']
    },
    {
      title: 'Frontend',
      skills: ['React', 'TailwindCSS', 'JavaScript']
    },
    {
      title: 'Databases',
      skills: ['MySQL', 'PostgreSQL', 'MongoDB']
    },
    {
      title: 'AI / ML',
      skills: ['TensorFlow', 'Scikit-learn', 'Pandas']
    },
    {
      title: 'Cloud & Tools',
      skills: ['AWS', 'Azure', 'Docker', 'Git']
    }
  ]

  return (
    <section
      id="skills"
      className="min-h-screen bg-black text-white px-6 py-24"
    >

      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold mb-16">
          Skills
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {skillCategories.map((category, index) => (

            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-cyan-500 transition duration-300"
            >

              <h3 className="text-2xl font-semibold mb-6">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">

                {category.skills.map((skill, idx) => (

                  <span
                    key={idx}
                    className="bg-zinc-800 text-gray-300 px-4 py-2 rounded-full text-sm hover:bg-cyan-500 hover:text-black transition"
                  >
                    {skill}
                  </span>

                ))}

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Skills