import './App.css'

const projects = [
  {
    title: 'Portfolio Site: CI/CD with GitHub Actions',
    description:
      'This site. Built with React and Vite and deployed automatically to GitHub Pages by a GitHub Actions pipeline on every push to main.',
    links: [
      {
        label: 'Source on GitHub',
        url: 'https://github.com/KudiratOlaide20/KudiratOlaide20.github.io',
      },
    ],
  },
  {
    title: 'MiniBank: Docker Lab',
    description:
      'Ran, debugged and documented a six-service banking app with Docker Compose, and built a GitHub Actions pipeline that builds and publishes its images to Docker Hub.',
    links: [
      {
        label: 'Write-up and notes',
        url: 'https://github.com/KudiratOlaide20/minibank/blob/main/MY-NOTES.md',
      },
      { label: 'Images on Docker Hub', url: 'https://hub.docker.com/u/kudirat' },
    ],
  },
]

function App() {
  return (
    <main className="page">
      <header>
        <h1>Kudirat</h1>
        <p className="tagline">Learning DevOps: Docker, CI/CD, Terraform and AWS.</p>
      </header>

      <section>
        <h2>About</h2>
        <p>
          I work in cloud support, handling and reporting on support tickets
          across multiple client environments. I'm building hands-on DevOps
          skills, starting with Docker and moving on to CI/CD, Terraform and
          AWS, and I share what I build here as I go. I'm open to cloud and
          DevOps roles.
        </p>
      </section>

      <section>
        <h2>Projects</h2>
        {projects.map((project) => (
          <div className="card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            {project.links.map((link) => (
              <a key={link.url} href={link.url}>
                {link.label}
              </a>
            ))}
          </div>
        ))}
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          <a href="https://github.com/KudiratOlaide20">GitHub</a>
          {' · '}
          <a href="mailto:kudiratzubair2020@gmail.com">
            kudiratzubair2020@gmail.com
          </a>
        </p>
      </section>
    </main>
  )
}

export default App