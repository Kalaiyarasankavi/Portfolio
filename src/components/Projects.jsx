import './Projects.css'

function Projects() {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'This e-commerce website is built with a responsive and user-friendly design, ensuring a fast and secure shopping experience.',
      image: '🛒',
      technologies: ['React', 'Vite', 'JavaScript','CSS3'],
      link: '#'
    },
    // {
    //   id: 2,
    //   title: 'Task Management App',
    //   description: 'Collaborative task management tool with real-time updates, team collaboration features, and analytics.',
    //   image: '✓',
    //   technologies: ['React', 'Firebase', 'Tailwind CSS'],
    //   link: '#'
    // },
    // {
    //   id: 3,
    //   title: 'Social Media Dashboard',
    //   description: 'Analytics dashboard for managing multiple social media accounts with real-time data visualization.',
    //   image: '📊',
    //   technologies: ['React', 'D3.js', 'Express.js', 'PostgreSQL'],
    //   link: '#'
    // },
    // {
    //   id: 4,
    //   title: 'Weather App',
    //   description: 'Real-time weather application with geolocation, forecasting, and beautiful UI animations.',
    //   image: '🌤️',
    //   technologies: ['React', 'OpenWeather API', 'CSS Animations'],
    //   link: '#'
    // },
    {
      id: 5,
      title: 'Travel Platform',
      description: 'This travel booking platform features a responsive and user-friendly interface that helps users search, plan, and book their trips with ease.',
      image: '📝',
      technologies: ['React', 'Vite', 'CSS3'], 
      link: 'https://kalaiyarasankavi.github.io/MakeMyTrip/'
    },
    {
      id: 6,
      title: 'Portfolio Website',
      description: 'Personal portfolio website showcasing projects and skills with modern design and smooth animations.',
      image: '💼',
      technologies: ['React', 'Vite', 'CSS3'],
      link: '#'
    }
  ]

  return (
    <section className="projects" id="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">Some of my recent work and side projects</p>

        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <span className="project-emoji">{project.image}</span>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-badge">{tech}</span>
                  ))}
                </div>
              </div>
              <div className="project-footer">
                <a href={project.link} className="project-link">
                  View Project →
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="view-more">
          <button>View All Projects</button>
        </div>
      </div>
    </section>
  )
}

export default Projects
