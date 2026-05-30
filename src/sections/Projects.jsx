import { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

import ProjectCard from '../components/ProjectCard'

function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await fetch(
          'https://api.github.com/users/Zark35/repos?sort=updated&per_page=8'
        )
        const data = await response.json()

        const filtered = Array.isArray(data)
          ? data
              .filter(repo => !repo.fork && repo.visibility === 'public')
              .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
              .slice(0, 6)
              .map(repo => ({
                title: repo.name
                  .replace(/[-_]/g, ' ')
                  .replace(/\b\w/g, char => char.toUpperCase()),
                description:
                  repo.description ||
                  'A public GitHub project built with active development.',
                tech: repo.language ? [repo.language] : ['GitHub'],
                github: repo.html_url,
                homepage: repo.homepage || '',
              }))
          : []

        setProjects(filtered)
      } catch (error) {
        console.error('Error loading GitHub repos', error)
      } finally {
        setLoading(false)
      }
    }

    fetchRepos()
  }, [])

  return (
    <section
      id="projects"
      className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.16),transparent_20%),linear-gradient(180deg,#020617_0%,#000_100%)] text-white px-6 py-24"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-cyan-400 uppercase tracking-[0.4em] text-sm mb-4">
            Portfolios
          </p>
          <h2 className="text-5xl font-bold">Selected Work</h2>
          <p className="max-w-3xl text-gray-400 mt-4">
            Projects loaded directly from GitHub so the portfolio always shows
            repositories that exist and are actively maintained.
          </p>
        </div>

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2">
            {[1, 2].map(index => (
              <div
                key={index}
                className="h-96 rounded-3xl bg-zinc-900/80 border border-zinc-800 animate-pulse"
              />
            ))}
          </div>
        ) : projects.length === 0 ? (
          <div className="rounded-3xl bg-zinc-900/80 border border-zinc-800 p-12 text-center text-gray-300">
            No repositories are available at the moment. Revisa tu usuario de
            GitHub o intenta nuevamente en unos minutos.
          </div>
        ) : (
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            centeredSlides
            grabCursor
            loop
            pagination={{ clickable: true }}
            autoplay={{ delay: 4500, disableOnInteraction: true }}
            breakpoints={{
              640: { slidesPerView: 1.15 },
              1024: { slidesPerView: 2.05 },
            }}
          >
            {projects.map((project, index) => (
              <SwiperSlide key={index}>
                <ProjectCard {...project} />
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>

    </section>
  )
}

export default Projects