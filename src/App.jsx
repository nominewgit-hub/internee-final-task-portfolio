import {
  ArrowRight,
  Braces,
  Code2,
  Mail,
  UserCircle,
} from 'lucide-react'
import Navbar from './components/Navbar'
import Carousel from './components/Carousel'
import DataGrid from './components/DataGrid'
import ContactForm from './components/ContactForm'
import Reveal from './components/Reveal'
import profileImage from './assets/profile.jpg'

const CURRENT_YEAR = new Date().getFullYear()

const SKILL_GROUPS = [
  {
    title: 'Web development',
    items: ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Vite'],
  },
  {
    title: 'Other learning areas',
    items: ['Python', 'C++', 'Databases', 'Embedded systems', 'Computer vision'],
  },
]

const PROFILE_LINKS = [
  { label: 'GitHub', href: 'https://github.com/nominewgit-hub', icon: Code2 },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/muhammad-noman-638934335/', icon: UserCircle },
]

function App() {
  return (
    <div className="min-h-screen bg-ink font-body text-paper">
      <Navbar />

      <section id="home" className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 sm:pt-40 lg:pt-48">
        <Reveal>
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="text-sm font-medium text-sage">Muhammad Noman <span className="text-paper/60" aria-hidden="true">/</span> Computer Engineering student</p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.1] text-paper sm:text-5xl lg:text-6xl">
              Building for the web and exploring how objects move.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/65 sm:text-lg">
              I’m a Computer Engineering student learning web development and software through
              hands-on projects. My interests include Python, C++, databases, embedded systems
              and computer vision.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-cobalt px-6 py-3 text-sm font-semibold text-paper transition-colors duration-200 hover:bg-cobalt-dim"
              >
                View projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-sm font-semibold text-paper transition-colors duration-200 hover:border-cobalt hover:text-cobalt-light"
              >
                Contact me
              </a>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-line bg-ink-soft p-5 sm:p-7">
            <img
              src={profileImage}
              alt="Muhammad Noman's GitHub profile photo"
              className="mx-auto aspect-square w-full max-w-[18rem] rounded-xl object-cover"
            />
            <figcaption className="mt-3 border-t border-line pt-4">
              <p className="text-xs font-medium uppercase tracking-wide text-sage">Computer Engineering student</p>
              <p className="mt-2 font-display text-lg font-semibold leading-snug text-paper">
                Muhammad Noman
              </p>
            </figcaption>
          </figure>
        </div>
        </Reveal>
      </section>

      <section id="about" className="border-y border-line bg-ink-soft/45 px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <div>
              <p className="text-sm font-medium text-sage">About me</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-paper sm:text-4xl">A student of computing and engineering.</h2>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-paper/70">
              <p>
                I’m Muhammad Noman, currently studying Computer Engineering. I’m interested in
                software development and computer vision, and I’m using this portfolio to share
                my academic work and frontend practice.
              </p>
              <div className="border-l-2 border-cobalt pl-5">
                <h3 className="font-display text-lg font-semibold text-paper">Education</h3>
                <p className="mt-1">Computer Engineering student</p>
                <p className="mt-1 text-sm text-paper/50">University and expected graduation date to be added.</p>
              </div>
            </div>
          </div>
        </div>
        </Reveal>
      </section>

      <section id="skills" className="px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-sage">Skills & technologies</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-paper sm:text-4xl">Tools I’ve used and topics I’m exploring.</h2>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title} className="border-t border-line pt-5">
                <h3 className="font-display text-lg font-semibold text-paper">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="rounded-full border border-line px-3.5 py-2 text-sm text-paper/75">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        </Reveal>
      </section>

      <section id="current" className="border-y border-line bg-ink-soft/45 px-5 py-16 sm:px-8 sm:py-20">
        <Reveal>
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <div>
            <p className="text-sm font-medium text-sage">Currently</p>
            <h2 className="mt-3 font-display text-2xl font-semibold text-paper sm:text-3xl">Final Year Project</h2>
          </div>
          <div>
            <p className="font-display text-xl font-medium leading-snug text-paper sm:text-2xl">
              Real-Time Vision-Based Trajectory Prediction of Moving Objects
            </p>
            <p className="mt-3 text-sm leading-relaxed text-paper/55">
              The proposal describes tracking a ping-pong ball with a camera in a controlled 2D
              environment, then comparing linear extrapolation, polynomial curve fitting and
              Kalman filtering. Planned evaluation includes predicted-path overlays, position
              error and processing time; implementation status is not stated here.
            </p>
          </div>
        </div>
        </Reveal>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <Reveal>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-display text-3xl font-semibold text-paper sm:text-4xl">Project notes</h2>
          <div className="mt-9">
            <Carousel />
          </div>
        </div>
        </Reveal>
      </section>

      <section id="projects" className="px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-sage">Selected work</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-paper sm:text-4xl">Projects</h2>
            <p className="mt-4 text-base leading-relaxed text-paper/65">
              Academic work and the frontend project behind this portfolio.
            </p>
          </div>
          <div className="mt-10">
            <DataGrid />
          </div>
        </div>
        </Reveal>
      </section>

      <section id="contact" className="border-t border-line px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="text-sm font-medium text-sage">Contact</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-paper sm:text-4xl">Get in touch.</h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-paper/65">
              Have a question about my work? Send a message using the form.
            </p>

            <div className="mt-8 border-t border-line pt-5">
              <h3 className="font-display text-lg font-semibold text-paper">Profiles</h3>
              <ul className="mt-4 space-y-3">
                {PROFILE_LINKS.map((profile) => {
                  const Icon = profile.icon
                  return (
                    <li key={profile.label} className="flex items-center gap-3 text-sm">
                      <Icon className="h-4 w-4 text-cobalt" aria-hidden="true" />
                      <a
                        href={profile.href}
                        target="_blank"
                        rel="noreferrer"
                        className="font-medium text-paper/75 transition-colors hover:text-paper focus-visible:outline"
                      >
                        {profile.label}
                      </a>
                    </li>
                  )
                })}
              </ul>
              <a
                href="mailto:FA23-BCE-094@cuiatd.edu.pk"
                className="mt-4 flex items-center gap-3 text-sm text-paper/60 transition-colors hover:text-paper"
              >
                <Mail className="h-4 w-4 text-cobalt" aria-hidden="true" />
                FA23-BCE-094@cuiatd.edu.pk
              </a>
            </div>
          </div>

          <ContactForm />
        </div>
        </Reveal>
      </section>

      <footer className="border-t border-line px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <a href="#home" className="flex items-center gap-2 font-display text-base font-semibold text-paper">
            <Braces className="h-4 w-4 text-cobalt" aria-hidden="true" />
            Muhammad Noman
          </a>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-paper/60">
              <li><a href="#about" className="transition-colors hover:text-paper">About</a></li>
              <li><a href="#skills" className="transition-colors hover:text-paper">Skills</a></li>
              <li><a href="#current" className="transition-colors hover:text-paper">Currently</a></li>
              <li><a href="#projects" className="transition-colors hover:text-paper">Projects</a></li>
              <li><a href="#contact" className="transition-colors hover:text-paper">Contact</a></li>
            </ul>
          </nav>
          <p className="text-xs text-paper/60">© {CURRENT_YEAR} Muhammad Noman</p>
        </div>
      </footer>
    </div>
  )
}

export default App
