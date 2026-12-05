import './App.css'
import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import { FaHtml5, FaCss3Alt, FaReact, FaGitAlt, FaFigma, FaGithub, FaLinkedin } from 'react-icons/fa'
import {
  SiJavascript,
  SiTailwindcss,
  SiTypescript,
  SiAngular,
  SiSupabase,
  SiLaravel,
  SiPostgresql,
  SiMysql,
} from 'react-icons/si'
import type { IconType } from 'react-icons'

/* ---------- Content (edit here, not in the JSX) ---------- */

const devSkills: { name: string; icon: IconType }[] = [
  { name: 'React', icon: FaReact },
  { name: 'Angular', icon: SiAngular },
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'JavaScript', icon: SiJavascript },
  { name: 'Tailwind', icon: SiTailwindcss },
  { name: 'HTML', icon: FaHtml5 },
  { name: 'CSS', icon: FaCss3Alt },
  { name: 'Laravel', icon: SiLaravel },
  { name: 'Supabase', icon: SiSupabase },
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'MySQL', icon: SiMysql },
  { name: 'Git', icon: FaGitAlt },
]

const designTools = ['Figma', 'Photoshop', 'Illustrator', 'After Effects', 'InDesign', 'Lightroom', 'Canva']

const experience = [
  {
    role: 'Software Development Intern',
    place: 'Infinite Computer Solutions',
    date: 'Sep – Dec 2026',
    text: 'Rebuilt an internal Power Apps tool as an Angular + Supabase app for the Communications team: dashboard, approvals, workflow board, role-based access and the data model behind it.',
  },
  {
    role: 'Multimedia Design Assistant',
    place: 'University of Costa Rica',
    date: 'Sep – Dec 2025',
    text: 'Designed visual material for university courses in Figma, Photoshop and Illustrator.',
  },
  {
    role: 'Technical Support Assistant',
    place: 'University of Costa Rica',
    date: 'Jun 2024 – Jun 2025',
    text: 'Managed equipment loans and kept the IT inventory up to date.',
  },
]

type Project = {
  title: string
  img: string
  text: string
  stack: string[]
  github?: string
  demo?: string
  note?: string
}

const projects: Project[] = [
  {
    title: 'Puramente',
    img: '/img/project1.png',
    text: 'Learning games for elementary school students in Costa Rica. Teachers edit the questions in each game and follow their students’ progress. Credentials: User:estudiante@gmail.com Password:Puramente2025!',
    stack: ['React', 'TypeScript', 'Tailwind', 'Laravel'],
    github: 'https://github.com/tallermulti2025-PM/PuraMente---Producci-n.git',
    demo: 'https://puramente-cloudfare.alecfer1204.workers.dev',
    
  },
  {
    title: 'FemSafe',
    img: '/img/project2.png',
    text: 'A mobile-first map where women mark safe and unsafe places and find nearby support resources.',
    stack: ['React', 'TypeScript', 'Google Maps API', 'Laravel'],
    github: 'https://github.com/tamib0ke/FemSafe.git',
    note: 'Best viewed on mobile.',
  },
  {
    title: "Min's Way",
    img: '/img/project3.png',
    text: 'A maze game in Java with traps and shortcuts. My first programming project, and where all of this started.',
    stack: ['Java'],
    github: 'https://github.com/tamib0ke/Min-sWay.git',
  },
]

// Put your images in /public/img/designs/ and update this list
const designs = [
  { src: '/img/designs/puramente.png', title: 'Web Page Puramente', tool: 'Illustrator' },
  { src: '/img/designs/dulce.jpeg', title: 'Logo Dulce Canela', tool: 'Photoshop' },
  { src: '/img/designs/ham1.png', title: 'Videogame Home', tool: 'Figma' },
  { src: '/img/designs/image1.png', title: 'Puramente Home', tool: 'Illustrator' },
  { src: '/img/designs/ham2.png', title: 'Videogame Login', tool: 'Figma' },
  { src: '/img/designs/muu.png', title: 'App Logo and Login', tool: 'Figma' },
]

// Put the video in /public/video/
const adVideo = {
  src: '/video/anuncio.mp4',
  poster: '/img/anuncio-poster.png',
  title: 'Animated ad',
  text: 'Concept, illustration and animation, made in Illustrator and After Effects.',
}

const contact = {
  email: 'bonillaatami@gmail.com',
  linkedin: 'https://www.linkedin.com/in/tamara-bonilla-b45157316',
  github: 'https://github.com/tamib0ke',
}

/* ---------- Small pieces ---------- */

function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="mb-14 animate-item fade-up">
      <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-400 mb-3">{kicker}</p>
      <h2 className="relative inline-block text-4xl md:text-5xl font-bold text-fuchsia-100 pb-4">
        {title}
        <span className="absolute bottom-0 left-0 w-24 h-1.5 bg-fuchsia-900" />
      </h2>
    </div>
  )
}

/* ---------- Page ---------- */

function App() {
  const [openDesign, setOpenDesign] = useState<number | null>(null)

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    const items = document.querySelectorAll('.animate-item')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-visible', entry.isIntersecting)
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -15% 0px' }
    )
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  // Close the lightbox with Escape, move with arrow keys
  useEffect(() => {
    if (openDesign === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenDesign(null)
      if (e.key === 'ArrowRight') setOpenDesign((i) => (i === null ? i : (i + 1) % designs.length))
      if (e.key === 'ArrowLeft') setOpenDesign((i) => (i === null ? i : (i - 1 + designs.length) % designs.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openDesign])

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section
        id="hero"
        className="hero-bg relative min-h-screen w-full flex items-center justify-center text-white px-4 animate-item fade-up"
      >
        <div className="floating-balls absolute inset-0 pointer-events-none">
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} className={`floating-ball ball-${i + 1}`} />
          ))}
        </div>

        <div className="container mx-auto text-center relative z-10 animate-item fade-up">
          <p className="text-fuchsia-300 text-lg md:text-xl mb-4">Hi, I'm Tamara Bonilla</p>
          <h1 className="text-5xl md:text-7xl font-bold text-fuchsia-100 leading-tight">
            Full-stack developer
            <br />
            <span className="text-fuchsia-300">&amp; designer</span>
          </h1>
          <p className="max-w-xl mx-auto mt-6 text-lg text-fuchsia-200/80">
            I build web apps from the database to the interface, and I design the visuals that go with them.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="cta relative inline-flex text-xl items-center justify-center px-6 py-3 border border-fuchsia-400 text-fuchsia-200 overflow-visible"
            >
              <span className="relative z-20">View my work 🡫</span>
              <span aria-hidden className="pulse pulse-1" />
              <span aria-hidden className="pulse pulse-2" />
              <span aria-hidden className="pulse pulse-3" />
            </button>
            <a
              href="/Docs/Tamara_Bonilla_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex text-xl items-center px-6 py-3 text-fuchsia-200 hover:text-fuchsia-100 underline-offset-8 hover:underline"
            >
              Resume ↗
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="about-section min-h-screen flex items-center px-4 py-24 text-white">
        <div className="container mx-auto max-w-6xl">
          <SectionTitle kicker="About" title="A bit about me" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div className="animate-item slide-left">
              <p className="text-lg text-fuchsia-200 leading-relaxed">
                I studied Informatics and Multimedia Technology at the University of Costa Rica, which means I spent
                half my time writing code and the other half in Illustrator and After Effects. I still work that way.
              </p>
              <p className="text-lg text-fuchsia-200 leading-relaxed mt-4">
                Most recently I was a software development intern at Infinite Computer Solutions, where I helped turn
                an internal Power Apps tool into a full Angular and Supabase app, from the data model to the screens
                people use every day.
              </p>

              <ol className="mt-10 border-l border-fuchsia-900 space-y-8">
                {experience.map((job) => (
                  <li key={job.role} className="pl-6 relative">
                    <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-fuchsia-400" />
                    <p className="text-sm text-fuchsia-400">{job.date}</p>
                    <h3 className="text-xl font-semibold text-fuchsia-100">{job.role}</h3>
                    <p className="text-fuchsia-300">{job.place}</p>
                    <p className="text-fuchsia-200/80 mt-2">{job.text}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="animate-item slide-right">
              <h3 className="text-sm uppercase tracking-[0.3em] text-fuchsia-400 mb-6">Development</h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                {devSkills.map(({ name, icon: Icon }) => (
                  <div key={name} className="skill-card">
                    <Icon className="skill-icon" />
                    <p className="mt-2 text-center text-sm">{name}</p>
                  </div>
                ))}
              </div>

              <h3 className="text-sm uppercase tracking-[0.3em] text-fuchsia-400 mt-12 mb-6 flex items-center gap-2">
                <FaFigma /> Design
              </h3>
              <div className="flex flex-wrap gap-3">
                {designTools.map((tool) => (
                  <span
                    key={tool}
                    className="px-4 py-2 border border-fuchsia-900/70 bg-black/40 text-fuchsia-200 rounded-full text-sm"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="projects-section px-4 py-24 text-white">
        <div className="container mx-auto max-w-6xl">
          <SectionTitle kicker="Development" title="Web projects" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {projects.map((p, i) => (
              <article
                key={p.title}
                className={`project-card group bg-black/50 backdrop-blur-md border border-fuchsia-900/50 rounded-lg overflow-hidden flex flex-col h-full transition-colors hover:border-fuchsia-500/70 animate-item ${
                  i % 2 === 0 ? 'slide-left' : 'slide-right'
                }`}
              >
                <div className="overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-2xl font-bold text-fuchsia-100 mb-3">{p.title}</h3>
                  <p className="text-fuchsia-200/90">{p.text}</p>
                  {p.note && <p className="text-sm text-fuchsia-400 mt-2">{p.note}</p>}

                  <ul className="flex flex-wrap gap-2 mt-4">
                    {p.stack.map((s) => (
                      <li key={s} className="text-xs px-2.5 py-1 rounded bg-fuchsia-950/60 text-fuchsia-300">
                        {s}
                      </li>
                    ))}
                  </ul>

                  <div className="flex gap-3 mt-auto pt-6">
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-fuchsia-100 border border-fuchsia-900/50 px-3 py-2 rounded-lg hover:bg-fuchsia-400/10"
                      >
                        <FaGithub /> Code
                      </a>
                    )}
                    {p.demo && (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-fuchsia-100 border border-fuchsia-900/50 px-3 py-2 rounded-lg hover:bg-fuchsia-400/10"
                      >
                        Live demo ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DESIGN */}
      <section id="design" className="projects-section px-4 py-24 text-white">
        <div className="container mx-auto max-w-6xl">
          <SectionTitle kicker="Design" title="Visual work" />

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 [&>*]:mb-5">
            {designs.map((d, i) => (
              <button
                key={d.src}
                type="button"
                onClick={() => setOpenDesign(i)}
                className="group relative block w-full overflow-hidden rounded-lg border border-fuchsia-900/50 break-inside-avoid animate-item fade-up"
              >
                <img
                  src={d.src}
                  alt={d.title}
                  loading="lazy"
                  className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-4 text-left bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="font-semibold text-fuchsia-100">{d.title}</p>
                  <p className="text-sm text-fuchsia-300">{d.tool}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Video */}
          <div className="mt-24 grid grid-cols-1 lg:grid-cols-5 gap-10 items-center">
            <div className="lg:col-span-3 animate-item slide-left">
              <div className="rounded-xl overflow-hidden border border-fuchsia-900/60 bg-black shadow-[0_0_60px_-15px_rgba(217,70,239,0.45)]">
                <video
                  src= '/img/anuncioP.mp4'
                  poster={adVideo.poster}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full aspect-video"
                />
              </div>
            </div>
            <div className="lg:col-span-2 animate-item slide-right">
              <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-400 mb-3">Motion</p>
              <h3 className="text-3xl font-bold text-fuchsia-100 mb-4">{adVideo.title}</h3>
              <p className="text-lg text-fuchsia-200/90">{adVideo.text}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <footer id="contact" className="px-4 py-24 text-white border-t border-fuchsia-900/40">
        <div className="container mx-auto max-w-6xl text-center animate-item fade-up">
          <h2 className="text-4xl md:text-5xl font-bold text-fuchsia-100">Let's work together</h2>
          <p className="text-fuchsia-200/80 mt-4">Based in Alajuela, Costa Rica. Open to on-site, hybrid or remote roles.</p>
          <a
            href={`mailto:${contact.email}`}
            className="inline-block mt-8 text-xl md:text-2xl text-fuchsia-300 hover:text-fuchsia-100 underline underline-offset-8 decoration-fuchsia-800"
          >
            {contact.email}
          </a>
          <div className="flex justify-center gap-6 mt-8 text-2xl text-fuchsia-300">
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-fuchsia-100">
              <FaLinkedin />
            </a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-fuchsia-100">
              <FaGithub />
            </a>
          </div>
          <p className="text-sm text-fuchsia-200/40 mt-16">© {new Date().getFullYear()} Tamara Bonilla</p>
        </div>
      </footer>

      {/* LIGHTBOX */}
      {openDesign !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setOpenDesign(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
        >
          <figure onClick={(e) => e.stopPropagation()} className="max-w-5xl w-full">
            <img
              src={designs[openDesign].src}
              alt={designs[openDesign].title}
              className="max-h-[80vh] w-auto mx-auto rounded-lg"
            />
            <figcaption className="text-center mt-4 text-fuchsia-200">
              {designs[openDesign].title} <span className="text-fuchsia-400">· {designs[openDesign].tool}</span>
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={() => setOpenDesign(null)}
            aria-label="Close"
            className="absolute top-6 right-6 text-3xl text-fuchsia-200 hover:text-white"
          >
            ×
          </button>
        </div>
      )}
    </>
  )
}

export default App