import './Experience.css'

function Experience() {
  const experiences = [
    {
      id: 1,
      position: 'Senior Full Stack Developer',
      company: 'Tech Innovations Inc.',
      duration: 'Jan 2022 - Present',
      description: 'Leading a team of 5 developers in building scalable web applications. Architected microservices infrastructure and improved performance by 40%.',
      achievements: [
        'Led migration from monolithic to microservices architecture',
        'Reduced API response time by 40%',
        'Mentored 3 junior developers',
        'Implemented CI/CD pipelines reducing deployment time by 60%'
      ]
    },
    {
      id: 2,
      position: 'Full Stack Developer',
      company: 'Digital Solutions Ltd.',
      duration: 'Jun 2020 - Dec 2021',
      description: 'Developed and maintained 15+ web applications using React and Node.js. Improved code quality through implementation of testing strategies.',
      achievements: [
        'Built 5 full-stack applications from scratch',
        'Increased test coverage from 40% to 85%',
        'Optimized database queries reducing load times by 50%',
        'Collaborated with UX team to improve user experience'
      ]
    },
    {
      id: 3,
      position: 'Junior Web Developer',
      company: 'StartUp Studio',
      duration: 'Jan 2019 - May 2020',
      description: 'Started my professional journey building responsive web applications. Learned best practices in clean code and agile development.',
      achievements: [
        'Built responsive websites for 20+ clients',
        'Learned React, Node.js, and modern web development practices',
        'Contributed to open-source projects',
        'Improved performance of legacy applications'
      ]
    }
  ]

  return (
    <section className="experience" id="experience">
      <div className="container">
        <h2 className="section-title">Professional Experience</h2>
        <p className="section-subtitle">My journey in the tech industry</p>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div key={exp.id} className="timeline-item">
              <div className="timeline-marker">
                <div className="timeline-dot"></div>
                {index !== experiences.length - 1 && <div className="timeline-line"></div>}
              </div>
              <div className="timeline-content">
                <div className="experience-header">
                  <h3 className="position">{exp.position}</h3>
                  <span className="duration">{exp.duration}</span>
                </div>
                <p className="company">{exp.company}</p>
                <p className="experience-description">{exp.description}</p>
                <div className="achievements">
                  <h4>Key Achievements:</h4>
                  <ul>
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
