import './App.css'

const projects = [
  {
    title: 'MiniBank: Docker Lab',
    description:
      'Ran, debugged and documented a six-service banking app (Python, Node.js, Nginx, PostgreSQL, Redis) with Docker Compose. Traced failures through the logs, wrote up two deliberately induced outages, and built a GitHub Actions pipeline that builds and publishes the service images to Docker Hub on every code change.',
    tags: ['Docker', 'Docker Compose', 'GitHub Actions', 'CI/CD', 'Troubleshooting'],
    links: [
      {
        label: 'Write-up and notes',
        url: 'https://github.com/KudiratOlaide20/minibank/blob/main/MY-NOTES.md',
      },
      { label: 'Source', url: 'https://github.com/KudiratOlaide20/minibank' },
      { label: 'Images on Docker Hub', url: 'https://hub.docker.com/u/kudirat' },
    ],
  },
  {
    title: 'Terraform Docker Lab',
    description:
      'First Infrastructure as Code project. Used Terraform to create, change and destroy a container, reading each plan before applying it, and documented the problems I hit, including a provider blocked on Windows and Docker integration in WSL.',
    tags: ['Terraform', 'Infrastructure as Code', 'Docker', 'WSL 2'],
    links: [
      {
        label: 'Source on GitHub',
        url: 'https://github.com/KudiratOlaide20/terraform-docker-lab',
      },
    ],
  },
  {
    title: 'This Site: CI/CD with GitHub Actions',
    description:
      'React and Vite portfolio deployed to GitHub Pages by a GitHub Actions workflow on every push to main, including diagnosing a failed deployment from the pipeline logs.',
    tags: ['React', 'Vite', 'GitHub Actions', 'GitHub Pages'],
    links: [
      {
        label: 'Source on GitHub',
        url: 'https://github.com/KudiratOlaide20/KudiratOlaide20.github.io',
      },
    ],
  },
]

const experience = [
  {
    role: 'Junior DevOps and Infrastructure Engineer (Intern)',
    org: 'Errandy',
    period: 'Sep 2026 to present · Remote',
    summary:
      'Hands-on work in containerised application delivery, automation and troubleshooting: running and debugging a multi-service Docker Compose application, publishing images, and building CI/CD pipelines with GitHub Actions.',
  },
  {
    role: 'Technical Support, cloud environments',
    org: 'Managed cloud services',
    period: 'Current',
    summary:
      'Handling and reporting on support tickets across multiple client environments.',
  },
]

const skills = [
  {
    group: 'Containers and CI/CD',
    items: ['Docker', 'Docker Compose', 'GitHub Actions', 'Git and GitHub'],
  },
  {
    group: 'Infrastructure and services',
    items: ['Terraform (basics)', 'Nginx', 'PostgreSQL', 'Redis'],
  },
  {
    group: 'Practice',
    items: [
      'Log-based troubleshooting',
      'Incident write-ups',
      'Container security basics',
    ],
  },
]

function App() {
  return (
    <main className="page">
      <header className="hero">
        <p className="eyebrow">DevOps Intern · Technical Support</p>
        <h1>Kudirat</h1>
        <p className="lead">
          Reliability, automation and security for cloud applications.
        </p>
        <div className="actions">
          <a className="button" href="https://github.com/KudiratOlaide20">
            GitHub
          </a>
          <a className="button" href="https://www.linkedin.com/in/kudirat-jimoh/">
            LinkedIn
          </a>
          <a className="button" href="mailto:kudiratzubair2020@gmail.com">
            Email
          </a>
        </div>
      </header>

      <section className="section">
        <h2>About</h2>
        <p>
          I work in technical support for cloud environments, handling and
          reporting on tickets across multiple client environments, and I'm
          moving into DevOps with reliability and security as my long-term
          focus. In my DevOps internship I run and troubleshoot containerised
          applications and build automated delivery pipelines. I'm open to
          DevOps, cloud engineering, and cloud or technical support roles.
        </p>
      </section>

      <section className="section">
        <h2>Projects</h2>
        <div className="stack">
          {projects.map((project) => (
            <article className="card" key={project.title}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <div className="links">
                {project.links.map((link) => (
                  <a key={link.url} href={link.url}>
                    {link.label} →
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Experience</h2>
        <div className="stack">
          {experience.map((job) => (
            <article className="card" key={job.role}>
              <h3>{job.role}</h3>
              <p className="meta">
                {job.org} · {job.period}
              </p>
              <p>{job.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Skills</h2>
        <div className="skills">
          {skills.map((skill) => (
            <div key={skill.group}>
              <h3>{skill.group}</h3>
              <ul className="tags">
                {skill.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="meta">
          Currently learning: Linux, networking, Bash, AWS and Kubernetes.
        </p>
      </section>

      <footer className="footer">
        <p>Built with React and Vite. Deployed with GitHub Actions to GitHub Pages.</p>
      </footer>
    </main>
  )
}

export default App