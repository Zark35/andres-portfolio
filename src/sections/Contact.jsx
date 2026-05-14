function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-24"
    >

      <div className="max-w-4xl w-full text-center">

        <h2 className="text-4xl font-bold mb-8">
          Contact
        </h2>

        <p className="text-gray-400 text-lg mb-12">
          Feel free to reach out for collaborations, projects or opportunities.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-6">

          <a
            href="https://github.com/Zark35"
            target="_blank"
            className="bg-zinc-900 border border-zinc-800 px-8 py-4 rounded-2xl hover:border-cyan-500 transition duration-300"
          >
            GitHub
          </a>

          <a
            href="www.linkedin.com/in/andrés-bohórquez-5b2a55340"
            target="_blank"
            className="bg-zinc-900 border border-zinc-800 px-8 py-4 rounded-2xl hover:border-cyan-500 transition duration-300"
          >
            LinkedIn
          </a>

          <a
            href="mailto:andresbohorquezp22@gmail.com"
            className="bg-zinc-900 border border-zinc-800 px-8 py-4 rounded-2xl hover:border-cyan-500 transition duration-300"
          >
            Email
          </a>

        </div>

      </div>

    </section>
  )
}

export default Contact