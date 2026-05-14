import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'

import ProjectCard from '../components/ProjectCard'

function Projects() {

  const projects = [
    {
      title: 'Django Habit Tracker API',
      description:
        'Backend API built with Django for habit tracking and management.',
      tech: ['Django', 'Python', 'REST API', 'PostgreSQL'],
      github: 'https://github.com/Zark35/django-habit-tracker-api',
    },

    {
      title: 'Seismic Multi-Label Classification',
      description:
        'Machine learning project for seismic signal classification using raw seismic data.',
      tech: ['Python', 'TensorFlow', 'Scikit-learn', 'Pandas'],
      github: '#',
    },

    {
      title: 'JavaFX + MySQL Management System',
      description:
        'Desktop application developed with JavaFX connected to MySQL database.',
      tech: ['JavaFX', 'Java', 'MySQL'],
      github: '#',
    },

    {
      title: 'Banker Algorithm in Python',
      description:
        'Implementation of the Banker Algorithm with Docker integration.',
      tech: ['Python', 'Docker'],
      github: '#',
    },
  ]

  return (
    <section
      id="projects"
      className="min-h-screen bg-black text-white px-6 py-24"
    >

      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold mb-16">
          Projects
        </h2>

        <Swiper
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
          }}
        >

          {projects.map((project, index) => (

            <SwiperSlide key={index}>

              <ProjectCard
                title={project.title}
                description={project.description}
                tech={project.tech}
                github={project.github}
              />

            </SwiperSlide>

          ))}

        </Swiper>

      </div>

    </section>
  )
}

export default Projects