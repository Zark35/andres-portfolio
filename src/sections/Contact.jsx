import { useState } from 'react'

function Contact() {
  const [showEmail, setShowEmail] = useState(false)
  const [copied, setCopied] = useState(false)
  const email = 'andresbohorquezp22@gmail.com'

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Copy failed', err)
    }
  }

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
            rel="noreferrer"
            className="bg-zinc-900 border border-zinc-800 px-8 py-4 rounded-2xl hover:border-cyan-500 transition duration-300"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/andrés-bohórquez-5b2a55340"
            target="_blank"
            rel="noreferrer"
            className="bg-zinc-900 border border-zinc-800 px-8 py-4 rounded-2xl hover:border-cyan-500 transition duration-300"
          >
            LinkedIn
          </a>

          <button
            onClick={() => setShowEmail(true)}
            className="bg-zinc-900 border border-zinc-800 px-8 py-4 rounded-2xl hover:border-cyan-500 transition duration-300"
          >
            Email
          </button>

        </div>

        {showEmail && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
              className="absolute inset-0 bg-black/70"
              onClick={() => setShowEmail(false)}
            />

            <div className="relative z-10 w-full max-w-md rounded-2xl bg-zinc-900 border border-zinc-800 p-6 text-left">
              <h3 className="text-xl font-semibold mb-4">My Email</h3>
              <p className="text-gray-300 mb-6 break-all">{email}</p>

              <div className="flex justify-end gap-3">
                <div className="flex items-center gap-3">
                  <button
                    onClick={copyEmail}
                    className="rounded-2xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-black hover:bg-cyan-400 transition"
                  >
                    Copy
                  </button>

                  {copied && (
                    <span className="text-sm text-emerald-400 font-medium">Copied!</span>
                  )}

                  <button
                    onClick={() => setShowEmail(false)}
                    className="rounded-2xl border border-zinc-700 px-4 py-2 text-sm text-gray-200 hover:border-cyan-500 transition"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

    </section>
  )
}

export default Contact