function ProjectCard({ title, description, tech, github, homepage }) {
  return (

    <div className="group rounded-[2rem] border border-zinc-800 bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.14),transparent_35%),linear-gradient(180deg,#111827_0%,#0f172a_100%)] shadow-[0_30px_80px_rgba(0,0,0,0.25)] overflow-hidden transition duration-300 hover:-translate-y-1">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-slate-900/0 opacity-0 transition duration-300 group-hover:opacity-100" />
        <div className="h-56 bg-zinc-900 flex items-center justify-center text-gray-400 text-sm uppercase tracking-[0.2em]">
          {title}
        </div>
      </div>

      <div className="p-6">

        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h3 className="text-2xl font-bold text-white">{title}</h3>
          {homepage && (
            <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Live
            </span>
          )}
        </div>

        <p className="text-gray-300 mb-6 leading-7">{description}</p>

        <div className="flex flex-wrap gap-3 mb-6">
          {tech.map((item, index) => (
            <span
              key={index}
              className="rounded-full bg-zinc-800 px-3 py-2 text-xs uppercase tracking-[0.15em] text-gray-300"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-2xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-black transition hover:bg-cyan-400"
          >
            GitHub
          </a>
          {homepage && (
            <a
              href={homepage}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-2xl border border-zinc-700 bg-zinc-900 px-5 py-3 text-sm font-semibold text-gray-200 transition hover:border-cyan-500 hover:text-white"
            >
              Live Demo
            </a>
          )}
        </div>

      </div>

    </div>

  )
}

export default ProjectCard