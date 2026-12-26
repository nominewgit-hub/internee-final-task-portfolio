import { ArrowUpRight, Bot, CloudSun, Code2, Cpu, FileUp, FileUser, Gamepad2, MessageCircle } from 'lucide-react'

const PROJECTS = [
  {
    id: 1,
    title: 'Real-Time Vision-Based Trajectory Prediction of Moving Objects',
    category: 'Final Year Project proposal',
    description: 'A proposed camera-based study of ping-pong ball motion in a controlled 2D environment, comparing linear extrapolation, polynomial fitting and Kalman filtering. Implementation status has not been confirmed.',
    topics: ['Computer vision', 'Motion prediction'],
    icon: Cpu,
  },
  {
    id: 2,
    title: 'Flex Sensor + MPU6050 Orientation Tracking',
    category: 'Embedded systems',
    description: 'Arduino motion-tracking project using a flex sensor for bend angle and an MPU6050 for roll, pitch and yaw, with complementary-filter sensor fusion and gyro drift compensation.',
    topics: ['C++', 'Arduino', 'MPU6050'],
    url: 'https://github.com/nominewgit-hub/Flex-Sensor-MPU6050-Orientation-Tracking-System',
    icon: Cpu,
  },
  {
    id: 3,
    title: 'Weather App',
    category: 'Web development',
    description: 'Weather lookup by city with current conditions, geolocation support, loading and error states, and a background that responds to the weather.',
    topics: ['JavaScript', 'Weather API'],
    url: 'https://github.com/nominewgit-hub/Weather-App',
    icon: CloudSun,
  },
  {
    id: 4,
    title: 'Drag & Drop File Uploader',
    category: 'Web development',
    description: 'A browser-based uploader with drag-and-drop input, image preview, file validation and localStorage persistence.',
    topics: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://github.com/nominewgit-hub/Drag-Drop-File-Uploader',
    icon: FileUp,
  },
  {
    id: 5,
    title: 'SMS Spam Classifier',
    category: 'Machine learning',
    description: 'A Jupyter Notebook project described as a text classifier for identifying spam SMS messages.',
    topics: ['Jupyter Notebook', 'Text classification'],
    url: 'https://github.com/nominewgit-hub/Identify-Spam-SMS-Messages-Using-Artificial-Intelligence-AI-',
    icon: Bot,
  },
  {
    id: 6,
    title: 'CV Builder',
    category: 'Web development',
    description: 'A client-side resume builder with a guided flow, live preview, automatic saving and multiple templates.',
    topics: ['JavaScript', 'HTML', 'CSS'],
    url: 'https://github.com/nominewgit-hub/Professional-CV-Builder-Interactive-Resume-Generator',
    icon: FileUser,
  },
  {
    id: 7,
    title: 'Real-time Chat Frontend',
    category: 'Web development',
    description: 'A frontend-only chat interface with localStorage persistence and a rule-based chatbot; it does not use a live chat server.',
    topics: ['JavaScript', 'localStorage'],
    url: 'https://github.com/nominewgit-hub/Real-time-Chat-Frontend',
    icon: MessageCircle,
  },
  {
    id: 8,
    title: 'Tic-Tac-Toe',
    category: 'C++ project',
    description: 'A C++ implementation of the classic two-player game on a 3-by-3 board.',
    topics: ['C++'],
    url: 'https://github.com/nominewgit-hub/-Tic-Tac-Toe-C-',
    icon: Gamepad2,
  },
  {
    id: 9,
    title: 'Personal Introduction Page',
    category: 'Internship project',
    description: 'A responsive HTML, CSS and JavaScript introduction page with About Me, tech interests and hobbies sections.',
    topics: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://github.com/nominewgit-hub/internee-task-1-Introduce-Yourself',
    icon: Code2,
  },
]

function DataGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {PROJECTS.map((project) => {
        const Icon = project.icon
        return (
          <article
            key={project.id}
            className="group flex h-full flex-col rounded-xl border border-line bg-ink-soft p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/60"
          >
            <div className="flex items-start justify-between">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cobalt/15 text-cobalt">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                  className="rounded-sm text-paper/60 transition-colors hover:text-cobalt-light focus-visible:outline"
                >
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </a>
              ) : (
                <ArrowUpRight className="h-5 w-5 text-paper/30" aria-hidden="true" />
              )}
            </div>

            <p className="mt-5 text-xs font-medium text-sage">{project.category}</p>
            <h3 className="mt-1 font-display text-xl font-semibold text-paper">{project.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-paper/65">{project.description}</p>

            {project.topics.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.topics.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-full border border-line px-3 py-1 text-xs font-medium text-paper/70"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            )}
          </article>
        )
      })}
    </div>
  )
}

export default DataGrid
