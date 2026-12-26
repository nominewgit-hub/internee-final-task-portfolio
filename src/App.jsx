import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  CheckCircle2,
  Clock,
  Code2,
  Cpu,
  GraduationCap,
  Mail,
  MapPin,
  Network,
  ScanEye,
  Terminal,
} from 'lucide-react'
import Navbar from './components/Navbar'
import Carousel from './components/Carousel'
import DataGrid from './components/DataGrid'
import Certificates from './components/Certificates'
import ContactForm from './components/ContactForm'
import Reveal from './components/Reveal'
import SectionHeading from './components/SectionHeading'
import CopyButton from './components/CopyButton'
import BackToTop from './components/BackToTop'
import { GitHubIcon, LinkedInIcon } from './components/BrandIcons'
import profileImage from './assets/profile.jpg'

const CURRENT_YEAR = new Date().getFullYear()

const CONTACT_EMAIL = 'nomanmarwat1028@gmail.com'
const UNIVERSITY_EMAIL = 'FA23-BCE-094@cuiatd.edu.pk'
const GITHUB_URL = 'https://github.com/nominewgit-hub'
const LINKEDIN_URL = 'https://www.linkedin.com/in/muhammad-noman-638934335/'

const SOCIAL_LINKS = [
  { label: 'GitHub', href: GITHUB_URL, icon: GitHubIcon },
  { label: 'LinkedIn', href: LINKEDIN_URL, icon: LinkedInIcon },
]

const HERO_FACTS = [
  { value: '2027', label: 'Graduating' },
  { value: 'CCNA', label: 'In progress' },
  { value: '6', label: 'Certificates in 2026' },
]

const ABOUT_CARDS = [
  {
    icon: GraduationCap,
    title: 'COMSATS University Islamabad, Abbottabad Campus',
    text: 'Computer Engineering, 2023 – 2027. Currently in 7th semester.',
  },
  {
    icon: ScanEye,
    title: 'Final year project',
    text: 'Computer vision: following moving objects in video. Details when it is complete.',
    status: 'In progress',
  },
  {
    icon: Network,
    title: 'CCNA preparation',
    text: 'Online classes with Saylani Welfare, after three Cisco Networking Academy certificates.',
    status: 'In progress',
  },
  {
    icon: Code2,
    title: 'Internee.pk frontend internship, 2026',
    text: 'Introduction page, weather app and image picker done. This site is the final task.',
  },
]

const SKILL_GROUPS = [
  { title: 'Web development', icon: Code2, items: ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Vite'] },
  { title: 'Networking', icon: Network, items: ['Cisco Packet Tracer', 'Data communications', 'IoT basics', 'CCNA (in progress)'] },
  { title: 'Programming', icon: Terminal, items: ['Python', 'C++', 'JavaScript'] },
  { title: 'Vision and data', icon: ScanEye, items: ['OpenCV', 'NumPy', 'pandas', 'scikit-learn'] },
  { title: 'Hardware', icon: Cpu, items: ['Arduino', 'MPU6050', 'Flex sensor'] },
]

const LEARNING_PATH = [
  { topic: 'Data Communications and Computer Networks', stage: 'Studied at university', state: 'done' },
  { topic: 'Principles of Communication Systems', stage: 'Studied at university', state: 'done' },
  { topic: 'Cisco Packet Tracer, IoT basics', stage: 'Cisco certificates, 2026', state: 'done' },
  { topic: 'CCNA', stage: 'In progress', state: 'current' },
  { topic: 'Wireless Communications', stage: 'Next semester', state: 'next' },
]

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
]

function StatusChip({ children }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-sage/15 px-2.5 py-1 text-xs font-medium text-sage">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sage" aria-hidden="true" />
      {children}
    </span>
  )
}

function LearningStep({ step, index }) {
  const styles = {
    done: { icon: CheckCircle2, color: 'text-sage', border: 'border-line' },
    current: { icon: null, color: 'text-cobalt-light', border: 'border-cobalt/60 shadow-[0_18px_40px_-24px_rgba(61,90,255,0.8)]' },
    next: { icon: Clock, color: 'text-paper/60', border: 'border-dashed border-line' },
  }[step.state]
  const Icon = styles.icon

  return (
    <li className={`relative flex flex-col rounded-xl border bg-ink-soft p-5 ${styles.border}`}>
      <div className="flex items-center justify-between">
        <span className="font-display text-sm font-semibold text-paper/60">{String(index + 1).padStart(2, '0')}</span>
        {Icon ? (
          <Icon className={`h-5 w-5 ${styles.color}`} aria-hidden="true" />
        ) : (
          <span className="relative flex h-3 w-3" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cobalt opacity-60" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-cobalt" />
          </span>
        )}
      </div>
      <p className="mt-4 flex-1 text-sm font-semibold leading-snug text-paper">{step.topic}</p>
      <p className={`mt-3 text-xs font-medium ${styles.color}`}>{step.stage}</p>
    </li>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-ink font-body text-paper">
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-cobalt px-4 py-2 text-sm font-semibold text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />

      <main id="main">
        {/* ---------- Hero ---------- */}
        <section id="home" className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 sm:pt-40 lg:pb-28 lg:pt-44">
          <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-48 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-cobalt/20 blur-[120px] lg:left-[72%]"
          />

          <div className="relative mx-auto grid max-w-6xl items-center gap-14 grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-soft/70 px-3.5 py-1.5 text-xs font-medium text-paper/80 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-sage" aria-hidden="true" />
                Computer Engineering · Class of 2027
              </p>
              <h1 className="mt-6 text-balance font-display text-4xl font-semibold leading-[1.08] tracking-tight text-paper sm:text-5xl lg:text-6xl">
                I study how networks connect things, and{' '}
                <span className="bg-linear-to-r from-cobalt-light to-sage bg-clip-text text-transparent">I build for the web.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/70 sm:text-lg">
                I’m Muhammad Noman, a Computer Engineering student at COMSATS University Islamabad,
                Abbottabad Campus. I focus on networking and communication systems, build web
                frontends, and explore AI and computer vision.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#projects"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-cobalt px-6 py-3 text-sm font-semibold text-paper transition-all duration-200 hover:bg-cobalt-dim hover:shadow-[0_12px_30px_-12px_rgba(61,90,255,0.9)]"
                >
                  View projects
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-sm font-semibold text-paper transition-colors duration-200 hover:border-cobalt hover:text-cobalt-light"
                >
                  Contact me
                </a>
                <div className="flex items-center justify-center gap-2 sm:ml-2">
                  {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${label} profile (opens in a new tab)`}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-paper/75 transition-colors duration-200 hover:border-cobalt hover:text-paper"
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </a>
                  ))}
                </div>
              </div>

              <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
                {/* dt comes first in the markup for screen readers; flex-col-reverse shows the value on top */}
                {HERO_FACTS.map((fact) => (
                  <div key={fact.label} className="flex flex-col-reverse justify-end">
                    <dt className="mt-1 text-xs text-paper/60 sm:text-sm">{fact.label}</dt>
                    <dd className="font-display text-2xl font-semibold text-paper sm:text-3xl">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={150}>
              <figure className="relative mx-auto w-full max-w-sm">
                <div
                  aria-hidden="true"
                  className="absolute -inset-px rounded-[1.1rem] bg-linear-to-br from-cobalt/60 via-line to-sage/40"
                />
                <div className="relative rounded-2xl bg-ink-soft p-5 sm:p-6">
                  <img
                    src={profileImage}
                    alt="Portrait of Muhammad Noman"
                    width="288"
                    height="288"
                    className="mx-auto aspect-square w-full rounded-xl object-cover"
                  />
                  <figcaption className="mt-5 flex items-end justify-between gap-3">
                    <div>
                      <p className="font-display text-lg font-semibold leading-snug text-paper">Muhammad Noman</p>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-paper/60">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        Abbottabad, Pakistan
                      </p>
                    </div>
                    <span className="rounded-full border border-line px-2.5 py-1 text-xs font-medium text-paper/70">7th semester</span>
                  </figcaption>
                </div>
                <div className="float absolute -left-3 top-8 hidden items-center gap-2 rounded-xl border border-line bg-ink/90 px-3 py-2 text-xs font-medium text-paper shadow-xl backdrop-blur sm:flex">
                  <ScanEye className="h-4 w-4 text-cobalt-light" aria-hidden="true" />
                  FYP: computer vision
                </div>
              </figure>
            </Reveal>
          </div>
        </section>

        {/* ---------- About ---------- */}
        <section id="about" className="border-y border-line bg-ink-soft/40 px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <Reveal>
              <SectionHeading eyebrow="About me" title="A computer engineer in the making." />
            </Reveal>
            <Reveal delay={100} className="space-y-5 text-base leading-relaxed text-paper/70">
              <p>
                I’m in my 7th semester of Computer Engineering at COMSATS University Islamabad,
                Abbottabad Campus, graduating in 2027. My main direction is computer networking
                and communication systems: I’ve studied data communications and communication
                systems at university, and I’m now preparing for the CCNA.
              </p>
              <p>
                Alongside networking I build web interfaces, and I’m interested in AI, machine
                learning and digital image processing, which is where my final year project in
                computer vision comes from.
              </p>
              <ul className="grid gap-4 pt-3 sm:grid-cols-2">
                {ABOUT_CARDS.map(({ icon: Icon, title, text, status }) => (
                  <li key={title} className="rounded-xl border border-line bg-ink p-5 transition-colors duration-300 hover:border-cobalt/50">
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-cobalt/15 text-cobalt-light">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      {status && <StatusChip>{status}</StatusChip>}
                    </div>
                    <h3 className="mt-4 font-display text-base font-semibold leading-snug text-paper">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-paper/65">{text}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ---------- Skills ---------- */}
        <section id="skills" className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <SectionHeading
                eyebrow="Skills & tools"
                title="What I work with."
                description="Tools from my coursework, projects and certificates."
              />
            </Reveal>

            {/* Six-column track on desktop: two wide cards on top, three below, so five groups leave no gap */}
            <Reveal as="ul" delay={100} className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
              {SKILL_GROUPS.map(({ title, icon: Icon, items }, index) => (
                <li
                  key={title}
                  className={`group rounded-xl border border-line bg-ink-soft p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-cobalt/50 ${
                    index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'
                  } ${index === SKILL_GROUPS.length - 1 ? 'sm:col-span-2 lg:col-span-2' : ''}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-cobalt/15 text-cobalt-light transition-colors duration-300 group-hover:bg-cobalt group-hover:text-paper">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-paper">{title}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {items.map((item) => (
                      <li key={item} className="rounded-full border border-line px-3 py-1.5 text-sm text-paper/75">
                        {item}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </Reveal>

            <Reveal delay={150} className="mt-16">
              <h3 className="font-display text-xl font-semibold text-paper">Networking learning path</h3>
              <p className="mt-2 text-sm text-paper/60">Where I am on the way to networking and communication systems.</p>
              <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {LEARNING_PATH.map((step, index) => (
                  <LearningStep key={step.topic} step={step} index={index} />
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* ---------- Highlights (slider) ---------- */}
        <section id="highlights" className="border-y border-line bg-ink-soft/40 px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-10 grid-cols-1 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="Highlights"
                title="A few things I’m proud of."
                description="Use the arrows, swipe on a phone, or let the slides play."
              />
            </Reveal>
            <Reveal delay={100}>
              <Carousel />
            </Reveal>
          </div>
        </section>

        {/* ---------- Projects ---------- */}
        <section id="projects" className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionHeading
                eyebrow="Selected work"
                title="Projects"
                description="University, internship and personal projects. Most web projects have a live demo."
              />
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-cobalt-light transition-colors hover:text-paper"
              >
                <GitHubIcon className="h-4 w-4" />
                Everything on GitHub
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>
            <Reveal delay={100} className="mt-10">
              <DataGrid />
            </Reveal>
          </div>
        </section>

        {/* ---------- Certificates ---------- */}
        <section id="certificates" className="border-y border-line bg-ink-soft/40 px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <SectionHeading
                eyebrow="Certificates"
                title="Courses I’ve completed."
                description="Six certificates earned in 2026, mostly from Cisco Networking Academy and Coursera."
              />
            </Reveal>
            <Reveal delay={100} className="mt-10">
              <Certificates />
            </Reveal>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-cobalt/15 blur-[110px]"
          />
          <div className="relative mx-auto grid max-w-6xl gap-12 grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="Contact"
                title="Let’s talk."
                description="A question about my work, an internship or a project? Send a message with the form or email me directly."
              />

              <ul className="mt-8 space-y-3">
                <li className="flex items-center gap-3 rounded-xl border border-line bg-ink-soft p-4">
                  <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cobalt/15 text-cobalt-light min-[400px]:inline-flex">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-paper/60">Email</p>
                    <a href={`mailto:${CONTACT_EMAIL}`} className="block truncate text-sm font-semibold text-paper transition-colors hover:text-cobalt-light">
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                  <CopyButton text={CONTACT_EMAIL} label="email address" />
                </li>
                <li className="flex items-center gap-3 rounded-xl border border-line bg-ink-soft p-4">
                  <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cobalt/15 text-cobalt-light min-[400px]:inline-flex">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-paper/60">University email</p>
                    <a href={`mailto:${UNIVERSITY_EMAIL}`} className="block truncate text-sm font-semibold text-paper transition-colors hover:text-cobalt-light">
                      {UNIVERSITY_EMAIL}
                    </a>
                  </div>
                </li>
                <li className="grid gap-3 sm:grid-cols-2">
                  {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-line bg-ink-soft p-4 text-sm font-semibold text-paper transition-colors duration-200 hover:border-cobalt/60"
                    >
                      <Icon className="h-5 w-5 text-cobalt-light" />
                      {label}
                      <ArrowUpRight className="ml-auto h-4 w-4 text-paper/60" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ))}
                </li>
              </ul>
              <p className="mt-5 inline-flex items-center gap-2 text-sm text-paper/60">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Abbottabad, Pakistan
              </p>
            </Reveal>

            <Reveal delay={100}>
              <ContactForm recipient={CONTACT_EMAIL} />
            </Reveal>
          </div>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="border-t border-line px-5 py-10 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <a href="#home" className="inline-flex items-center gap-2 font-display text-base font-semibold text-paper">
                <Braces className="h-4 w-4 text-cobalt" aria-hidden="true" />
                Muhammad Noman
              </a>
              <p className="mt-1 text-sm text-paper/60">Computer Engineering student · Abbottabad, Pakistan</p>
            </div>
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-paper/65">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="transition-colors hover:text-paper">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex gap-2">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${label} profile (opens in a new tab)`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-paper/70 transition-colors hover:border-cobalt hover:text-paper"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-2 border-t border-line pt-6 text-xs text-paper/60 sm:flex-row sm:justify-between">
            <p>© {CURRENT_YEAR} Muhammad Noman</p>
            <p>Built with React, Vite and Tailwind CSS for the Internee.pk frontend internship.</p>
          </div>
        </div>
      </footer>

      <BackToTop />
    </div>
  )
}

export default App
