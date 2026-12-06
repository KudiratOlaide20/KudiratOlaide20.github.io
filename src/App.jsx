import './App.css'

const projects = [
  {
    title: 'MiniBank: Docker Lab',
    description:
      'Ran and debugged a six-service banking app with Docker Compose: APIs, database, queue and frontend. Pushed the images to Docker Hub.',
    link: 'https://hub.docker.com/u/kudirat',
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
        <p>I work in cloud support, handling and reporting on support tickets across multiple client environments. I'm building hands-on DevOps skills, starting with Docker and moving on to CI/CD, Terraform and AWS, and I share what I build here as I go. I'm open to cloud and DevOps roles. Open to questions </p>
      </section>

      <section>
        <h2>Projects</h2>
        {projects.map((project) => (
          <div className="card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link}>Images on docker hub</a>
          </div>
        ))}
      </section>

      <section>
        <h2>Contact</h2>
        <p>https://github.com/KudiratOlaide20 / kudiratzubair2020@gmail.com .</p>
      </section>
    </main>
  )
}

export default App