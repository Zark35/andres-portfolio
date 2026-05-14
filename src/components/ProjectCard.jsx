function ProjectCard({ title, description, tech, github }) {
  return (

    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden hover:border-cyan-500 transition duration-300">

      <div className="h-56 bg-zinc-800 flex items-center justify-center text-gray-500">
        Project Image
      </div>

      <div className="p-6">

        <h3 className="text-2xl font-bold mb-4 text-white">
          {title}
        </h3>

        <p className="text-gray-400 mb-6 leading-7">
          {description}
        </p>

        <div className="flex flex-wrap gap-3 mb-6">

          {tech.map((item, index) => (
            <span
              key={index}
              className="bg-zinc-800 px-3 py-2 rounded-full text-sm text-gray-300"
            >
              {item}
            </span>
          ))}

        </div>

        <a
          href={github}
          target="_blank"
          className="inline-block bg-cyan-500 text-black px-5 py-3 rounded-xl font-semibold hover:bg-cyan-400 transition"
        >
          GitHub Repository
        </a>

      </div>

    </div>

  )
}

export default ProjectCard